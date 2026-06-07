(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();var c0={exports:{}},Ic={},u0={exports:{}},be={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fa=Symbol.for("react.element"),P1=Symbol.for("react.portal"),R1=Symbol.for("react.fragment"),D1=Symbol.for("react.strict_mode"),O1=Symbol.for("react.profiler"),V1=Symbol.for("react.provider"),M1=Symbol.for("react.context"),L1=Symbol.for("react.forward_ref"),F1=Symbol.for("react.suspense"),z1=Symbol.for("react.memo"),U1=Symbol.for("react.lazy"),vp=Symbol.iterator;function $1(t){return t===null||typeof t!="object"?null:(t=vp&&t[vp]||t["@@iterator"],typeof t=="function"?t:null)}var d0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},h0=Object.assign,f0={};function Di(t,e,n){this.props=t,this.context=e,this.refs=f0,this.updater=n||d0}Di.prototype.isReactComponent={};Di.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Di.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function m0(){}m0.prototype=Di.prototype;function qh(t,e,n){this.props=t,this.context=e,this.refs=f0,this.updater=n||d0}var Hh=qh.prototype=new m0;Hh.constructor=qh;h0(Hh,Di.prototype);Hh.isPureReactComponent=!0;var xp=Array.isArray,p0=Object.prototype.hasOwnProperty,Wh={current:null},g0={key:!0,ref:!0,__self:!0,__source:!0};function y0(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)p0.call(e,r)&&!g0.hasOwnProperty(r)&&(s[r]=e[r]);var c=arguments.length-2;if(c===1)s.children=n;else if(1<c){for(var u=Array(c),d=0;d<c;d++)u[d]=arguments[d+2];s.children=u}if(t&&t.defaultProps)for(r in c=t.defaultProps,c)s[r]===void 0&&(s[r]=c[r]);return{$$typeof:fa,type:t,key:i,ref:o,props:s,_owner:Wh.current}}function B1(t,e){return{$$typeof:fa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Qh(t){return typeof t=="object"&&t!==null&&t.$$typeof===fa}function q1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var bp=/\/+/g;function Cu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?q1(""+t.key):e.toString(36)}function ml(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case fa:case P1:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+Cu(o,0):r,xp(s)?(n="",t!=null&&(n=t.replace(bp,"$&/")+"/"),ml(s,e,n,"",function(d){return d})):s!=null&&(Qh(s)&&(s=B1(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(bp,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",xp(t))for(var c=0;c<t.length;c++){i=t[c];var u=r+Cu(i,c);o+=ml(i,e,n,u,s)}else if(u=$1(t),typeof u=="function")for(t=u.call(t),c=0;!(i=t.next()).done;)i=i.value,u=r+Cu(i,c++),o+=ml(i,e,n,u,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Ha(t,e,n){if(t==null)return t;var r=[],s=0;return ml(t,r,"","",function(i){return e.call(n,i,s++)}),r}function H1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Lt={current:null},pl={transition:null},W1={ReactCurrentDispatcher:Lt,ReactCurrentBatchConfig:pl,ReactCurrentOwner:Wh};function v0(){throw Error("act(...) is not supported in production builds of React.")}be.Children={map:Ha,forEach:function(t,e,n){Ha(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ha(t,function(){e++}),e},toArray:function(t){return Ha(t,function(e){return e})||[]},only:function(t){if(!Qh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};be.Component=Di;be.Fragment=R1;be.Profiler=O1;be.PureComponent=qh;be.StrictMode=D1;be.Suspense=F1;be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W1;be.act=v0;be.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=h0({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=Wh.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var c=t.type.defaultProps;for(u in e)p0.call(e,u)&&!g0.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&c!==void 0?c[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){c=Array(u);for(var d=0;d<u;d++)c[d]=arguments[d+2];r.children=c}return{$$typeof:fa,type:t.type,key:s,ref:i,props:r,_owner:o}};be.createContext=function(t){return t={$$typeof:M1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:V1,_context:t},t.Consumer=t};be.createElement=y0;be.createFactory=function(t){var e=y0.bind(null,t);return e.type=t,e};be.createRef=function(){return{current:null}};be.forwardRef=function(t){return{$$typeof:L1,render:t}};be.isValidElement=Qh;be.lazy=function(t){return{$$typeof:U1,_payload:{_status:-1,_result:t},_init:H1}};be.memo=function(t,e){return{$$typeof:z1,type:t,compare:e===void 0?null:e}};be.startTransition=function(t){var e=pl.transition;pl.transition={};try{t()}finally{pl.transition=e}};be.unstable_act=v0;be.useCallback=function(t,e){return Lt.current.useCallback(t,e)};be.useContext=function(t){return Lt.current.useContext(t)};be.useDebugValue=function(){};be.useDeferredValue=function(t){return Lt.current.useDeferredValue(t)};be.useEffect=function(t,e){return Lt.current.useEffect(t,e)};be.useId=function(){return Lt.current.useId()};be.useImperativeHandle=function(t,e,n){return Lt.current.useImperativeHandle(t,e,n)};be.useInsertionEffect=function(t,e){return Lt.current.useInsertionEffect(t,e)};be.useLayoutEffect=function(t,e){return Lt.current.useLayoutEffect(t,e)};be.useMemo=function(t,e){return Lt.current.useMemo(t,e)};be.useReducer=function(t,e,n){return Lt.current.useReducer(t,e,n)};be.useRef=function(t){return Lt.current.useRef(t)};be.useState=function(t){return Lt.current.useState(t)};be.useSyncExternalStore=function(t,e,n){return Lt.current.useSyncExternalStore(t,e,n)};be.useTransition=function(){return Lt.current.useTransition()};be.version="18.3.1";u0.exports=be;var F=u0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q1=F,G1=Symbol.for("react.element"),K1=Symbol.for("react.fragment"),Y1=Object.prototype.hasOwnProperty,X1=Q1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,J1={key:!0,ref:!0,__self:!0,__source:!0};function x0(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)Y1.call(e,r)&&!J1.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:G1,type:t,key:i,ref:o,props:s,_owner:X1.current}}Ic.Fragment=K1;Ic.jsx=x0;Ic.jsxs=x0;c0.exports=Ic;var a=c0.exports,b0={exports:{}},nn={},w0={exports:{}},_0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,$){var q=O.length;O.push($);e:for(;0<q;){var Z=q-1>>>1,K=O[Z];if(0<s(K,$))O[Z]=$,O[q]=K,q=Z;else break e}}function n(O){return O.length===0?null:O[0]}function r(O){if(O.length===0)return null;var $=O[0],q=O.pop();if(q!==$){O[0]=q;e:for(var Z=0,K=O.length,ce=K>>>1;Z<ce;){var ne=2*(Z+1)-1,le=O[ne],Y=ne+1,J=O[Y];if(0>s(le,q))Y<K&&0>s(J,le)?(O[Z]=J,O[Y]=q,Z=Y):(O[Z]=le,O[ne]=q,Z=ne);else if(Y<K&&0>s(J,q))O[Z]=J,O[Y]=q,Z=Y;else break e}}return $}function s(O,$){var q=O.sortIndex-$.sortIndex;return q!==0?q:O.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,c=o.now();t.unstable_now=function(){return o.now()-c}}var u=[],d=[],f=1,m=null,g=3,T=!1,N=!1,C=!1,P=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(O){for(var $=n(d);$!==null;){if($.callback===null)r(d);else if($.startTime<=O)r(d),$.sortIndex=$.expirationTime,e(u,$);else break;$=n(d)}}function R(O){if(C=!1,b(O),!N)if(n(u)!==null)N=!0,B(j);else{var $=n(d);$!==null&&ee(R,$.startTime-O)}}function j(O,$){N=!1,C&&(C=!1,w(x),x=-1),T=!0;var q=g;try{for(b($),m=n(u);m!==null&&(!(m.expirationTime>$)||O&&!A());){var Z=m.callback;if(typeof Z=="function"){m.callback=null,g=m.priorityLevel;var K=Z(m.expirationTime<=$);$=t.unstable_now(),typeof K=="function"?m.callback=K:m===n(u)&&r(u),b($)}else r(u);m=n(u)}if(m!==null)var ce=!0;else{var ne=n(d);ne!==null&&ee(R,ne.startTime-$),ce=!1}return ce}finally{m=null,g=q,T=!1}}var M=!1,v=null,x=-1,S=5,k=-1;function A(){return!(t.unstable_now()-k<S)}function E(){if(v!==null){var O=t.unstable_now();k=O;var $=!0;try{$=v(!0,O)}finally{$?y():(M=!1,v=null)}}else M=!1}var y;if(typeof _=="function")y=function(){_(E)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,Q=L.port2;L.port1.onmessage=E,y=function(){Q.postMessage(null)}}else y=function(){P(E,0)};function B(O){v=O,M||(M=!0,y())}function ee(O,$){x=P(function(){O(t.unstable_now())},$)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){N||T||(N=!0,B(j))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(O){switch(g){case 1:case 2:case 3:var $=3;break;default:$=g}var q=g;g=$;try{return O()}finally{g=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,$){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var q=g;g=O;try{return $()}finally{g=q}},t.unstable_scheduleCallback=function(O,$,q){var Z=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?Z+q:Z):q=Z,O){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=q+K,O={id:f++,callback:$,priorityLevel:O,startTime:q,expirationTime:K,sortIndex:-1},q>Z?(O.sortIndex=q,e(d,O),n(u)===null&&O===n(d)&&(C?(w(x),x=-1):C=!0,ee(R,q-Z))):(O.sortIndex=K,e(u,O),N||T||(N=!0,B(j))),O},t.unstable_shouldYield=A,t.unstable_wrapCallback=function(O){var $=g;return function(){var q=g;g=$;try{return O.apply(this,arguments)}finally{g=q}}}})(_0);w0.exports=_0;var Z1=w0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_=F,tn=Z1;function H(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var E0=new Set,Uo={};function Rs(t,e){yi(t,e),yi(t+"Capture",e)}function yi(t,e){for(Uo[t]=e,t=0;t<e.length;t++)E0.add(e[t])}var Kn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vd=Object.prototype.hasOwnProperty,t_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,wp={},_p={};function n_(t){return vd.call(_p,t)?!0:vd.call(wp,t)?!1:t_.test(t)?_p[t]=!0:(wp[t]=!0,!1)}function r_(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function s_(t,e,n,r){if(e===null||typeof e>"u"||r_(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ft(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var _t={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_t[t]=new Ft(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];_t[e]=new Ft(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){_t[t]=new Ft(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_t[t]=new Ft(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_t[t]=new Ft(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){_t[t]=new Ft(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){_t[t]=new Ft(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){_t[t]=new Ft(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){_t[t]=new Ft(t,5,!1,t.toLowerCase(),null,!1,!1)});var Gh=/[\-:]([a-z])/g;function Kh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Gh,Kh);_t[e]=new Ft(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Gh,Kh);_t[e]=new Ft(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Gh,Kh);_t[e]=new Ft(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){_t[t]=new Ft(t,1,!1,t.toLowerCase(),null,!1,!1)});_t.xlinkHref=new Ft("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){_t[t]=new Ft(t,1,!1,t.toLowerCase(),null,!0,!0)});function Yh(t,e,n,r){var s=_t.hasOwnProperty(e)?_t[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(s_(e,n,s,r)&&(n=null),r||s===null?n_(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var ir=e_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wa=Symbol.for("react.element"),Ws=Symbol.for("react.portal"),Qs=Symbol.for("react.fragment"),Xh=Symbol.for("react.strict_mode"),xd=Symbol.for("react.profiler"),S0=Symbol.for("react.provider"),T0=Symbol.for("react.context"),Jh=Symbol.for("react.forward_ref"),bd=Symbol.for("react.suspense"),wd=Symbol.for("react.suspense_list"),Zh=Symbol.for("react.memo"),yr=Symbol.for("react.lazy"),I0=Symbol.for("react.offscreen"),Ep=Symbol.iterator;function oo(t){return t===null||typeof t!="object"?null:(t=Ep&&t[Ep]||t["@@iterator"],typeof t=="function"?t:null)}var Ye=Object.assign,ju;function po(t){if(ju===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ju=e&&e[1]||""}return`
`+ju+t}var Pu=!1;function Ru(t,e){if(!t||Pu)return"";Pu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,c=i.length-1;1<=o&&0<=c&&s[o]!==i[c];)c--;for(;1<=o&&0<=c;o--,c--)if(s[o]!==i[c]){if(o!==1||c!==1)do if(o--,c--,0>c||s[o]!==i[c]){var u=`
`+s[o].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=o&&0<=c);break}}}finally{Pu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?po(t):""}function i_(t){switch(t.tag){case 5:return po(t.type);case 16:return po("Lazy");case 13:return po("Suspense");case 19:return po("SuspenseList");case 0:case 2:case 15:return t=Ru(t.type,!1),t;case 11:return t=Ru(t.type.render,!1),t;case 1:return t=Ru(t.type,!0),t;default:return""}}function _d(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Qs:return"Fragment";case Ws:return"Portal";case xd:return"Profiler";case Xh:return"StrictMode";case bd:return"Suspense";case wd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case T0:return(t.displayName||"Context")+".Consumer";case S0:return(t._context.displayName||"Context")+".Provider";case Jh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Zh:return e=t.displayName||null,e!==null?e:_d(t.type)||"Memo";case yr:e=t._payload,t=t._init;try{return _d(t(e))}catch{}}return null}function o_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _d(e);case 8:return e===Xh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $r(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function N0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function a_(t){var e=N0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Qa(t){t._valueTracker||(t._valueTracker=a_(t))}function k0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=N0(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Ol(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ed(t,e){var n=e.checked;return Ye({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Sp(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=$r(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function A0(t,e){e=e.checked,e!=null&&Yh(t,"checked",e,!1)}function Sd(t,e){A0(t,e);var n=$r(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Td(t,e.type,n):e.hasOwnProperty("defaultValue")&&Td(t,e.type,$r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Tp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Td(t,e,n){(e!=="number"||Ol(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var go=Array.isArray;function oi(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+$r(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Id(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(H(91));return Ye({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ip(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(H(92));if(go(n)){if(1<n.length)throw Error(H(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:$r(n)}}function C0(t,e){var n=$r(e.value),r=$r(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function Np(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function j0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?j0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ga,P0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ga=Ga||document.createElement("div"),Ga.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ga.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function $o(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Eo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},l_=["Webkit","ms","Moz","O"];Object.keys(Eo).forEach(function(t){l_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Eo[e]=Eo[t]})});function R0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Eo.hasOwnProperty(t)&&Eo[t]?(""+e).trim():e+"px"}function D0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=R0(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var c_=Ye({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function kd(t,e){if(e){if(c_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(H(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(H(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(H(61))}if(e.style!=null&&typeof e.style!="object")throw Error(H(62))}}function Ad(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Cd=null;function ef(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var jd=null,ai=null,li=null;function kp(t){if(t=ga(t)){if(typeof jd!="function")throw Error(H(280));var e=t.stateNode;e&&(e=jc(e),jd(t.stateNode,t.type,e))}}function O0(t){ai?li?li.push(t):li=[t]:ai=t}function V0(){if(ai){var t=ai,e=li;if(li=ai=null,kp(t),e)for(t=0;t<e.length;t++)kp(e[t])}}function M0(t,e){return t(e)}function L0(){}var Du=!1;function F0(t,e,n){if(Du)return t(e,n);Du=!0;try{return M0(t,e,n)}finally{Du=!1,(ai!==null||li!==null)&&(L0(),V0())}}function Bo(t,e){var n=t.stateNode;if(n===null)return null;var r=jc(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(H(231,e,typeof n));return n}var Pd=!1;if(Kn)try{var ao={};Object.defineProperty(ao,"passive",{get:function(){Pd=!0}}),window.addEventListener("test",ao,ao),window.removeEventListener("test",ao,ao)}catch{Pd=!1}function u_(t,e,n,r,s,i,o,c,u){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(f){this.onError(f)}}var So=!1,Vl=null,Ml=!1,Rd=null,d_={onError:function(t){So=!0,Vl=t}};function h_(t,e,n,r,s,i,o,c,u){So=!1,Vl=null,u_.apply(d_,arguments)}function f_(t,e,n,r,s,i,o,c,u){if(h_.apply(this,arguments),So){if(So){var d=Vl;So=!1,Vl=null}else throw Error(H(198));Ml||(Ml=!0,Rd=d)}}function Ds(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function z0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ap(t){if(Ds(t)!==t)throw Error(H(188))}function m_(t){var e=t.alternate;if(!e){if(e=Ds(t),e===null)throw Error(H(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return Ap(s),t;if(i===r)return Ap(s),e;i=i.sibling}throw Error(H(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,c=s.child;c;){if(c===n){o=!0,n=s,r=i;break}if(c===r){o=!0,r=s,n=i;break}c=c.sibling}if(!o){for(c=i.child;c;){if(c===n){o=!0,n=i,r=s;break}if(c===r){o=!0,r=i,n=s;break}c=c.sibling}if(!o)throw Error(H(189))}}if(n.alternate!==r)throw Error(H(190))}if(n.tag!==3)throw Error(H(188));return n.stateNode.current===n?t:e}function U0(t){return t=m_(t),t!==null?$0(t):null}function $0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=$0(t);if(e!==null)return e;t=t.sibling}return null}var B0=tn.unstable_scheduleCallback,Cp=tn.unstable_cancelCallback,p_=tn.unstable_shouldYield,g_=tn.unstable_requestPaint,nt=tn.unstable_now,y_=tn.unstable_getCurrentPriorityLevel,tf=tn.unstable_ImmediatePriority,q0=tn.unstable_UserBlockingPriority,Ll=tn.unstable_NormalPriority,v_=tn.unstable_LowPriority,H0=tn.unstable_IdlePriority,Nc=null,jn=null;function x_(t){if(jn&&typeof jn.onCommitFiberRoot=="function")try{jn.onCommitFiberRoot(Nc,t,void 0,(t.current.flags&128)===128)}catch{}}var yn=Math.clz32?Math.clz32:__,b_=Math.log,w_=Math.LN2;function __(t){return t>>>=0,t===0?32:31-(b_(t)/w_|0)|0}var Ka=64,Ya=4194304;function yo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fl(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var c=o&~s;c!==0?r=yo(c):(i&=o,i!==0&&(r=yo(i)))}else o=n&~s,o!==0?r=yo(o):i!==0&&(r=yo(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-yn(e),s=1<<n,r|=t[n],e&=~s;return r}function E_(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function S_(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-yn(i),c=1<<o,u=s[o];u===-1?(!(c&n)||c&r)&&(s[o]=E_(c,e)):u<=e&&(t.expiredLanes|=c),i&=~c}}function Dd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function W0(){var t=Ka;return Ka<<=1,!(Ka&4194240)&&(Ka=64),t}function Ou(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ma(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-yn(e),t[e]=n}function T_(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-yn(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function nf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-yn(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var De=0;function Q0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var G0,rf,K0,Y0,X0,Od=!1,Xa=[],Ar=null,Cr=null,jr=null,qo=new Map,Ho=new Map,xr=[],I_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function jp(t,e){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":jr=null;break;case"pointerover":case"pointerout":qo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(e.pointerId)}}function lo(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=ga(e),e!==null&&rf(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function N_(t,e,n,r,s){switch(e){case"focusin":return Ar=lo(Ar,t,e,n,r,s),!0;case"dragenter":return Cr=lo(Cr,t,e,n,r,s),!0;case"mouseover":return jr=lo(jr,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return qo.set(i,lo(qo.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Ho.set(i,lo(Ho.get(i)||null,t,e,n,r,s)),!0}return!1}function J0(t){var e=ds(t.target);if(e!==null){var n=Ds(e);if(n!==null){if(e=n.tag,e===13){if(e=z0(n),e!==null){t.blockedOn=e,X0(t.priority,function(){K0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function gl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Vd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Cd=r,n.target.dispatchEvent(r),Cd=null}else return e=ga(n),e!==null&&rf(e),t.blockedOn=n,!1;e.shift()}return!0}function Pp(t,e,n){gl(t)&&n.delete(e)}function k_(){Od=!1,Ar!==null&&gl(Ar)&&(Ar=null),Cr!==null&&gl(Cr)&&(Cr=null),jr!==null&&gl(jr)&&(jr=null),qo.forEach(Pp),Ho.forEach(Pp)}function co(t,e){t.blockedOn===e&&(t.blockedOn=null,Od||(Od=!0,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,k_)))}function Wo(t){function e(s){return co(s,t)}if(0<Xa.length){co(Xa[0],t);for(var n=1;n<Xa.length;n++){var r=Xa[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Ar!==null&&co(Ar,t),Cr!==null&&co(Cr,t),jr!==null&&co(jr,t),qo.forEach(e),Ho.forEach(e),n=0;n<xr.length;n++)r=xr[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<xr.length&&(n=xr[0],n.blockedOn===null);)J0(n),n.blockedOn===null&&xr.shift()}var ci=ir.ReactCurrentBatchConfig,zl=!0;function A_(t,e,n,r){var s=De,i=ci.transition;ci.transition=null;try{De=1,sf(t,e,n,r)}finally{De=s,ci.transition=i}}function C_(t,e,n,r){var s=De,i=ci.transition;ci.transition=null;try{De=4,sf(t,e,n,r)}finally{De=s,ci.transition=i}}function sf(t,e,n,r){if(zl){var s=Vd(t,e,n,r);if(s===null)Hu(t,e,r,Ul,n),jp(t,r);else if(N_(s,t,e,n,r))r.stopPropagation();else if(jp(t,r),e&4&&-1<I_.indexOf(t)){for(;s!==null;){var i=ga(s);if(i!==null&&G0(i),i=Vd(t,e,n,r),i===null&&Hu(t,e,r,Ul,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else Hu(t,e,r,null,n)}}var Ul=null;function Vd(t,e,n,r){if(Ul=null,t=ef(r),t=ds(t),t!==null)if(e=Ds(t),e===null)t=null;else if(n=e.tag,n===13){if(t=z0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ul=t,null}function Z0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(y_()){case tf:return 1;case q0:return 4;case Ll:case v_:return 16;case H0:return 536870912;default:return 16}default:return 16}}var Ir=null,of=null,yl=null;function ev(){if(yl)return yl;var t,e=of,n=e.length,r,s="value"in Ir?Ir.value:Ir.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return yl=s.slice(t,1<r?1-r:void 0)}function vl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ja(){return!0}function Rp(){return!1}function rn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(n=t[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ja:Rp,this.isPropagationStopped=Rp,this}return Ye(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ja)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ja)},persist:function(){},isPersistent:Ja}),e}var Oi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},af=rn(Oi),pa=Ye({},Oi,{view:0,detail:0}),j_=rn(pa),Vu,Mu,uo,kc=Ye({},pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==uo&&(uo&&t.type==="mousemove"?(Vu=t.screenX-uo.screenX,Mu=t.screenY-uo.screenY):Mu=Vu=0,uo=t),Vu)},movementY:function(t){return"movementY"in t?t.movementY:Mu}}),Dp=rn(kc),P_=Ye({},kc,{dataTransfer:0}),R_=rn(P_),D_=Ye({},pa,{relatedTarget:0}),Lu=rn(D_),O_=Ye({},Oi,{animationName:0,elapsedTime:0,pseudoElement:0}),V_=rn(O_),M_=Ye({},Oi,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),L_=rn(M_),F_=Ye({},Oi,{data:0}),Op=rn(F_),z_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function B_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=$_[t])?!!e[t]:!1}function lf(){return B_}var q_=Ye({},pa,{key:function(t){if(t.key){var e=z_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=vl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?U_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lf,charCode:function(t){return t.type==="keypress"?vl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?vl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),H_=rn(q_),W_=Ye({},kc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vp=rn(W_),Q_=Ye({},pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lf}),G_=rn(Q_),K_=Ye({},Oi,{propertyName:0,elapsedTime:0,pseudoElement:0}),Y_=rn(K_),X_=Ye({},kc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),J_=rn(X_),Z_=[9,13,27,32],cf=Kn&&"CompositionEvent"in window,To=null;Kn&&"documentMode"in document&&(To=document.documentMode);var eE=Kn&&"TextEvent"in window&&!To,tv=Kn&&(!cf||To&&8<To&&11>=To),Mp=" ",Lp=!1;function nv(t,e){switch(t){case"keyup":return Z_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gs=!1;function tE(t,e){switch(t){case"compositionend":return rv(e);case"keypress":return e.which!==32?null:(Lp=!0,Mp);case"textInput":return t=e.data,t===Mp&&Lp?null:t;default:return null}}function nE(t,e){if(Gs)return t==="compositionend"||!cf&&nv(t,e)?(t=ev(),yl=of=Ir=null,Gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return tv&&e.locale!=="ko"?null:e.data;default:return null}}var rE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!rE[t.type]:e==="textarea"}function sv(t,e,n,r){O0(r),e=$l(e,"onChange"),0<e.length&&(n=new af("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Io=null,Qo=null;function sE(t){pv(t,0)}function Ac(t){var e=Xs(t);if(k0(e))return t}function iE(t,e){if(t==="change")return e}var iv=!1;if(Kn){var Fu;if(Kn){var zu="oninput"in document;if(!zu){var zp=document.createElement("div");zp.setAttribute("oninput","return;"),zu=typeof zp.oninput=="function"}Fu=zu}else Fu=!1;iv=Fu&&(!document.documentMode||9<document.documentMode)}function Up(){Io&&(Io.detachEvent("onpropertychange",ov),Qo=Io=null)}function ov(t){if(t.propertyName==="value"&&Ac(Qo)){var e=[];sv(e,Qo,t,ef(t)),F0(sE,e)}}function oE(t,e,n){t==="focusin"?(Up(),Io=e,Qo=n,Io.attachEvent("onpropertychange",ov)):t==="focusout"&&Up()}function aE(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ac(Qo)}function lE(t,e){if(t==="click")return Ac(e)}function cE(t,e){if(t==="input"||t==="change")return Ac(e)}function uE(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var _n=typeof Object.is=="function"?Object.is:uE;function Go(t,e){if(_n(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!vd.call(e,s)||!_n(t[s],e[s]))return!1}return!0}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bp(t,e){var n=$p(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$p(n)}}function av(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?av(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function lv(){for(var t=window,e=Ol();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ol(t.document)}return e}function uf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function dE(t){var e=lv(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&av(n.ownerDocument.documentElement,n)){if(r!==null&&uf(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Bp(n,i);var o=Bp(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var hE=Kn&&"documentMode"in document&&11>=document.documentMode,Ks=null,Md=null,No=null,Ld=!1;function qp(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ld||Ks==null||Ks!==Ol(r)||(r=Ks,"selectionStart"in r&&uf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Go(No,r)||(No=r,r=$l(Md,"onSelect"),0<r.length&&(e=new af("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Ks)))}function Za(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ys={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionend:Za("Transition","TransitionEnd")},Uu={},cv={};Kn&&(cv=document.createElement("div").style,"AnimationEvent"in window||(delete Ys.animationend.animation,delete Ys.animationiteration.animation,delete Ys.animationstart.animation),"TransitionEvent"in window||delete Ys.transitionend.transition);function Cc(t){if(Uu[t])return Uu[t];if(!Ys[t])return t;var e=Ys[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in cv)return Uu[t]=e[n];return t}var uv=Cc("animationend"),dv=Cc("animationiteration"),hv=Cc("animationstart"),fv=Cc("transitionend"),mv=new Map,Hp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xr(t,e){mv.set(t,e),Rs(e,[t])}for(var $u=0;$u<Hp.length;$u++){var Bu=Hp[$u],fE=Bu.toLowerCase(),mE=Bu[0].toUpperCase()+Bu.slice(1);Xr(fE,"on"+mE)}Xr(uv,"onAnimationEnd");Xr(dv,"onAnimationIteration");Xr(hv,"onAnimationStart");Xr("dblclick","onDoubleClick");Xr("focusin","onFocus");Xr("focusout","onBlur");Xr(fv,"onTransitionEnd");yi("onMouseEnter",["mouseout","mouseover"]);yi("onMouseLeave",["mouseout","mouseover"]);yi("onPointerEnter",["pointerout","pointerover"]);yi("onPointerLeave",["pointerout","pointerover"]);Rs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pE=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function Wp(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,f_(r,e,void 0,t),t.currentTarget=null}function pv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var c=r[o],u=c.instance,d=c.currentTarget;if(c=c.listener,u!==i&&s.isPropagationStopped())break e;Wp(s,c,d),i=u}else for(o=0;o<r.length;o++){if(c=r[o],u=c.instance,d=c.currentTarget,c=c.listener,u!==i&&s.isPropagationStopped())break e;Wp(s,c,d),i=u}}}if(Ml)throw t=Rd,Ml=!1,Rd=null,t}function $e(t,e){var n=e[Bd];n===void 0&&(n=e[Bd]=new Set);var r=t+"__bubble";n.has(r)||(gv(e,t,2,!1),n.add(r))}function qu(t,e,n){var r=0;e&&(r|=4),gv(n,t,r,e)}var el="_reactListening"+Math.random().toString(36).slice(2);function Ko(t){if(!t[el]){t[el]=!0,E0.forEach(function(n){n!=="selectionchange"&&(pE.has(n)||qu(n,!1,t),qu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[el]||(e[el]=!0,qu("selectionchange",!1,e))}}function gv(t,e,n,r){switch(Z0(e)){case 1:var s=A_;break;case 4:s=C_;break;default:s=sf}n=s.bind(null,e,n,t),s=void 0,!Pd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Hu(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===s||c.nodeType===8&&c.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;o=o.return}for(;c!==null;){if(o=ds(c),o===null)return;if(u=o.tag,u===5||u===6){r=i=o;continue e}c=c.parentNode}}r=r.return}F0(function(){var d=i,f=ef(n),m=[];e:{var g=mv.get(t);if(g!==void 0){var T=af,N=t;switch(t){case"keypress":if(vl(n)===0)break e;case"keydown":case"keyup":T=H_;break;case"focusin":N="focus",T=Lu;break;case"focusout":N="blur",T=Lu;break;case"beforeblur":case"afterblur":T=Lu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Dp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=R_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=G_;break;case uv:case dv:case hv:T=V_;break;case fv:T=Y_;break;case"scroll":T=j_;break;case"wheel":T=J_;break;case"copy":case"cut":case"paste":T=L_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Vp}var C=(e&4)!==0,P=!C&&t==="scroll",w=C?g!==null?g+"Capture":null:g;C=[];for(var _=d,b;_!==null;){b=_;var R=b.stateNode;if(b.tag===5&&R!==null&&(b=R,w!==null&&(R=Bo(_,w),R!=null&&C.push(Yo(_,R,b)))),P)break;_=_.return}0<C.length&&(g=new T(g,N,null,n,f),m.push({event:g,listeners:C}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",T=t==="mouseout"||t==="pointerout",g&&n!==Cd&&(N=n.relatedTarget||n.fromElement)&&(ds(N)||N[Yn]))break e;if((T||g)&&(g=f.window===f?f:(g=f.ownerDocument)?g.defaultView||g.parentWindow:window,T?(N=n.relatedTarget||n.toElement,T=d,N=N?ds(N):null,N!==null&&(P=Ds(N),N!==P||N.tag!==5&&N.tag!==6)&&(N=null)):(T=null,N=d),T!==N)){if(C=Dp,R="onMouseLeave",w="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(C=Vp,R="onPointerLeave",w="onPointerEnter",_="pointer"),P=T==null?g:Xs(T),b=N==null?g:Xs(N),g=new C(R,_+"leave",T,n,f),g.target=P,g.relatedTarget=b,R=null,ds(f)===d&&(C=new C(w,_+"enter",N,n,f),C.target=b,C.relatedTarget=P,R=C),P=R,T&&N)t:{for(C=T,w=N,_=0,b=C;b;b=Us(b))_++;for(b=0,R=w;R;R=Us(R))b++;for(;0<_-b;)C=Us(C),_--;for(;0<b-_;)w=Us(w),b--;for(;_--;){if(C===w||w!==null&&C===w.alternate)break t;C=Us(C),w=Us(w)}C=null}else C=null;T!==null&&Qp(m,g,T,C,!1),N!==null&&P!==null&&Qp(m,P,N,C,!0)}}e:{if(g=d?Xs(d):window,T=g.nodeName&&g.nodeName.toLowerCase(),T==="select"||T==="input"&&g.type==="file")var j=iE;else if(Fp(g))if(iv)j=cE;else{j=aE;var M=oE}else(T=g.nodeName)&&T.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(j=lE);if(j&&(j=j(t,d))){sv(m,j,n,f);break e}M&&M(t,g,d),t==="focusout"&&(M=g._wrapperState)&&M.controlled&&g.type==="number"&&Td(g,"number",g.value)}switch(M=d?Xs(d):window,t){case"focusin":(Fp(M)||M.contentEditable==="true")&&(Ks=M,Md=d,No=null);break;case"focusout":No=Md=Ks=null;break;case"mousedown":Ld=!0;break;case"contextmenu":case"mouseup":case"dragend":Ld=!1,qp(m,n,f);break;case"selectionchange":if(hE)break;case"keydown":case"keyup":qp(m,n,f)}var v;if(cf)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else Gs?nv(t,n)&&(x="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(tv&&n.locale!=="ko"&&(Gs||x!=="onCompositionStart"?x==="onCompositionEnd"&&Gs&&(v=ev()):(Ir=f,of="value"in Ir?Ir.value:Ir.textContent,Gs=!0)),M=$l(d,x),0<M.length&&(x=new Op(x,t,null,n,f),m.push({event:x,listeners:M}),v?x.data=v:(v=rv(n),v!==null&&(x.data=v)))),(v=eE?tE(t,n):nE(t,n))&&(d=$l(d,"onBeforeInput"),0<d.length&&(f=new Op("onBeforeInput","beforeinput",null,n,f),m.push({event:f,listeners:d}),f.data=v))}pv(m,e)})}function Yo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function $l(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Bo(t,n),i!=null&&r.unshift(Yo(t,i,s)),i=Bo(t,e),i!=null&&r.push(Yo(t,i,s))),t=t.return}return r}function Us(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Qp(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var c=n,u=c.alternate,d=c.stateNode;if(u!==null&&u===r)break;c.tag===5&&d!==null&&(c=d,s?(u=Bo(n,i),u!=null&&o.unshift(Yo(n,u,c))):s||(u=Bo(n,i),u!=null&&o.push(Yo(n,u,c)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var gE=/\r\n?/g,yE=/\u0000|\uFFFD/g;function Gp(t){return(typeof t=="string"?t:""+t).replace(gE,`
`).replace(yE,"")}function tl(t,e,n){if(e=Gp(e),Gp(t)!==e&&n)throw Error(H(425))}function Bl(){}var Fd=null,zd=null;function Ud(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var $d=typeof setTimeout=="function"?setTimeout:void 0,vE=typeof clearTimeout=="function"?clearTimeout:void 0,Kp=typeof Promise=="function"?Promise:void 0,xE=typeof queueMicrotask=="function"?queueMicrotask:typeof Kp<"u"?function(t){return Kp.resolve(null).then(t).catch(bE)}:$d;function bE(t){setTimeout(function(){throw t})}function Wu(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Wo(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Wo(e)}function Pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Yp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Vi=Math.random().toString(36).slice(2),An="__reactFiber$"+Vi,Xo="__reactProps$"+Vi,Yn="__reactContainer$"+Vi,Bd="__reactEvents$"+Vi,wE="__reactListeners$"+Vi,_E="__reactHandles$"+Vi;function ds(t){var e=t[An];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Yn]||n[An]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Yp(t);t!==null;){if(n=t[An])return n;t=Yp(t)}return e}t=n,n=t.parentNode}return null}function ga(t){return t=t[An]||t[Yn],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Xs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(H(33))}function jc(t){return t[Xo]||null}var qd=[],Js=-1;function Jr(t){return{current:t}}function Be(t){0>Js||(t.current=qd[Js],qd[Js]=null,Js--)}function Fe(t,e){Js++,qd[Js]=t.current,t.current=e}var Br={},At=Jr(Br),qt=Jr(!1),ws=Br;function vi(t,e){var n=t.type.contextTypes;if(!n)return Br;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Ht(t){return t=t.childContextTypes,t!=null}function ql(){Be(qt),Be(At)}function Xp(t,e,n){if(At.current!==Br)throw Error(H(168));Fe(At,e),Fe(qt,n)}function yv(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(H(108,o_(t)||"Unknown",s));return Ye({},n,r)}function Hl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Br,ws=At.current,Fe(At,t),Fe(qt,qt.current),!0}function Jp(t,e,n){var r=t.stateNode;if(!r)throw Error(H(169));n?(t=yv(t,e,ws),r.__reactInternalMemoizedMergedChildContext=t,Be(qt),Be(At),Fe(At,t)):Be(qt),Fe(qt,n)}var zn=null,Pc=!1,Qu=!1;function vv(t){zn===null?zn=[t]:zn.push(t)}function EE(t){Pc=!0,vv(t)}function Zr(){if(!Qu&&zn!==null){Qu=!0;var t=0,e=De;try{var n=zn;for(De=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}zn=null,Pc=!1}catch(s){throw zn!==null&&(zn=zn.slice(t+1)),B0(tf,Zr),s}finally{De=e,Qu=!1}}return null}var Zs=[],ei=0,Wl=null,Ql=0,sn=[],on=0,_s=null,Un=1,$n="";function ls(t,e){Zs[ei++]=Ql,Zs[ei++]=Wl,Wl=t,Ql=e}function xv(t,e,n){sn[on++]=Un,sn[on++]=$n,sn[on++]=_s,_s=t;var r=Un;t=$n;var s=32-yn(r)-1;r&=~(1<<s),n+=1;var i=32-yn(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Un=1<<32-yn(e)+s|n<<s|r,$n=i+t}else Un=1<<i|n<<s|r,$n=t}function df(t){t.return!==null&&(ls(t,1),xv(t,1,0))}function hf(t){for(;t===Wl;)Wl=Zs[--ei],Zs[ei]=null,Ql=Zs[--ei],Zs[ei]=null;for(;t===_s;)_s=sn[--on],sn[on]=null,$n=sn[--on],sn[on]=null,Un=sn[--on],sn[on]=null}var en=null,Jt=null,He=!1,pn=null;function bv(t,e){var n=an(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Zp(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,en=t,Jt=Pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,en=t,Jt=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=_s!==null?{id:Un,overflow:$n}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=an(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,en=t,Jt=null,!0):!1;default:return!1}}function Hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Wd(t){if(He){var e=Jt;if(e){var n=e;if(!Zp(t,e)){if(Hd(t))throw Error(H(418));e=Pr(n.nextSibling);var r=en;e&&Zp(t,e)?bv(r,n):(t.flags=t.flags&-4097|2,He=!1,en=t)}}else{if(Hd(t))throw Error(H(418));t.flags=t.flags&-4097|2,He=!1,en=t}}}function eg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;en=t}function nl(t){if(t!==en)return!1;if(!He)return eg(t),He=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Ud(t.type,t.memoizedProps)),e&&(e=Jt)){if(Hd(t))throw wv(),Error(H(418));for(;e;)bv(t,e),e=Pr(e.nextSibling)}if(eg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(H(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Jt=Pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Jt=null}}else Jt=en?Pr(t.stateNode.nextSibling):null;return!0}function wv(){for(var t=Jt;t;)t=Pr(t.nextSibling)}function xi(){Jt=en=null,He=!1}function ff(t){pn===null?pn=[t]:pn.push(t)}var SE=ir.ReactCurrentBatchConfig;function ho(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(H(309));var r=n.stateNode}if(!r)throw Error(H(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var c=s.refs;o===null?delete c[i]:c[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(H(284));if(!n._owner)throw Error(H(290,t))}return t}function rl(t,e){throw t=Object.prototype.toString.call(e),Error(H(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function tg(t){var e=t._init;return e(t._payload)}function _v(t){function e(w,_){if(t){var b=w.deletions;b===null?(w.deletions=[_],w.flags|=16):b.push(_)}}function n(w,_){if(!t)return null;for(;_!==null;)e(w,_),_=_.sibling;return null}function r(w,_){for(w=new Map;_!==null;)_.key!==null?w.set(_.key,_):w.set(_.index,_),_=_.sibling;return w}function s(w,_){return w=Vr(w,_),w.index=0,w.sibling=null,w}function i(w,_,b){return w.index=b,t?(b=w.alternate,b!==null?(b=b.index,b<_?(w.flags|=2,_):b):(w.flags|=2,_)):(w.flags|=1048576,_)}function o(w){return t&&w.alternate===null&&(w.flags|=2),w}function c(w,_,b,R){return _===null||_.tag!==6?(_=ed(b,w.mode,R),_.return=w,_):(_=s(_,b),_.return=w,_)}function u(w,_,b,R){var j=b.type;return j===Qs?f(w,_,b.props.children,R,b.key):_!==null&&(_.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===yr&&tg(j)===_.type)?(R=s(_,b.props),R.ref=ho(w,_,b),R.return=w,R):(R=Tl(b.type,b.key,b.props,null,w.mode,R),R.ref=ho(w,_,b),R.return=w,R)}function d(w,_,b,R){return _===null||_.tag!==4||_.stateNode.containerInfo!==b.containerInfo||_.stateNode.implementation!==b.implementation?(_=td(b,w.mode,R),_.return=w,_):(_=s(_,b.children||[]),_.return=w,_)}function f(w,_,b,R,j){return _===null||_.tag!==7?(_=gs(b,w.mode,R,j),_.return=w,_):(_=s(_,b),_.return=w,_)}function m(w,_,b){if(typeof _=="string"&&_!==""||typeof _=="number")return _=ed(""+_,w.mode,b),_.return=w,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Wa:return b=Tl(_.type,_.key,_.props,null,w.mode,b),b.ref=ho(w,null,_),b.return=w,b;case Ws:return _=td(_,w.mode,b),_.return=w,_;case yr:var R=_._init;return m(w,R(_._payload),b)}if(go(_)||oo(_))return _=gs(_,w.mode,b,null),_.return=w,_;rl(w,_)}return null}function g(w,_,b,R){var j=_!==null?_.key:null;if(typeof b=="string"&&b!==""||typeof b=="number")return j!==null?null:c(w,_,""+b,R);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Wa:return b.key===j?u(w,_,b,R):null;case Ws:return b.key===j?d(w,_,b,R):null;case yr:return j=b._init,g(w,_,j(b._payload),R)}if(go(b)||oo(b))return j!==null?null:f(w,_,b,R,null);rl(w,b)}return null}function T(w,_,b,R,j){if(typeof R=="string"&&R!==""||typeof R=="number")return w=w.get(b)||null,c(_,w,""+R,j);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case Wa:return w=w.get(R.key===null?b:R.key)||null,u(_,w,R,j);case Ws:return w=w.get(R.key===null?b:R.key)||null,d(_,w,R,j);case yr:var M=R._init;return T(w,_,b,M(R._payload),j)}if(go(R)||oo(R))return w=w.get(b)||null,f(_,w,R,j,null);rl(_,R)}return null}function N(w,_,b,R){for(var j=null,M=null,v=_,x=_=0,S=null;v!==null&&x<b.length;x++){v.index>x?(S=v,v=null):S=v.sibling;var k=g(w,v,b[x],R);if(k===null){v===null&&(v=S);break}t&&v&&k.alternate===null&&e(w,v),_=i(k,_,x),M===null?j=k:M.sibling=k,M=k,v=S}if(x===b.length)return n(w,v),He&&ls(w,x),j;if(v===null){for(;x<b.length;x++)v=m(w,b[x],R),v!==null&&(_=i(v,_,x),M===null?j=v:M.sibling=v,M=v);return He&&ls(w,x),j}for(v=r(w,v);x<b.length;x++)S=T(v,w,x,b[x],R),S!==null&&(t&&S.alternate!==null&&v.delete(S.key===null?x:S.key),_=i(S,_,x),M===null?j=S:M.sibling=S,M=S);return t&&v.forEach(function(A){return e(w,A)}),He&&ls(w,x),j}function C(w,_,b,R){var j=oo(b);if(typeof j!="function")throw Error(H(150));if(b=j.call(b),b==null)throw Error(H(151));for(var M=j=null,v=_,x=_=0,S=null,k=b.next();v!==null&&!k.done;x++,k=b.next()){v.index>x?(S=v,v=null):S=v.sibling;var A=g(w,v,k.value,R);if(A===null){v===null&&(v=S);break}t&&v&&A.alternate===null&&e(w,v),_=i(A,_,x),M===null?j=A:M.sibling=A,M=A,v=S}if(k.done)return n(w,v),He&&ls(w,x),j;if(v===null){for(;!k.done;x++,k=b.next())k=m(w,k.value,R),k!==null&&(_=i(k,_,x),M===null?j=k:M.sibling=k,M=k);return He&&ls(w,x),j}for(v=r(w,v);!k.done;x++,k=b.next())k=T(v,w,x,k.value,R),k!==null&&(t&&k.alternate!==null&&v.delete(k.key===null?x:k.key),_=i(k,_,x),M===null?j=k:M.sibling=k,M=k);return t&&v.forEach(function(E){return e(w,E)}),He&&ls(w,x),j}function P(w,_,b,R){if(typeof b=="object"&&b!==null&&b.type===Qs&&b.key===null&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Wa:e:{for(var j=b.key,M=_;M!==null;){if(M.key===j){if(j=b.type,j===Qs){if(M.tag===7){n(w,M.sibling),_=s(M,b.props.children),_.return=w,w=_;break e}}else if(M.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===yr&&tg(j)===M.type){n(w,M.sibling),_=s(M,b.props),_.ref=ho(w,M,b),_.return=w,w=_;break e}n(w,M);break}else e(w,M);M=M.sibling}b.type===Qs?(_=gs(b.props.children,w.mode,R,b.key),_.return=w,w=_):(R=Tl(b.type,b.key,b.props,null,w.mode,R),R.ref=ho(w,_,b),R.return=w,w=R)}return o(w);case Ws:e:{for(M=b.key;_!==null;){if(_.key===M)if(_.tag===4&&_.stateNode.containerInfo===b.containerInfo&&_.stateNode.implementation===b.implementation){n(w,_.sibling),_=s(_,b.children||[]),_.return=w,w=_;break e}else{n(w,_);break}else e(w,_);_=_.sibling}_=td(b,w.mode,R),_.return=w,w=_}return o(w);case yr:return M=b._init,P(w,_,M(b._payload),R)}if(go(b))return N(w,_,b,R);if(oo(b))return C(w,_,b,R);rl(w,b)}return typeof b=="string"&&b!==""||typeof b=="number"?(b=""+b,_!==null&&_.tag===6?(n(w,_.sibling),_=s(_,b),_.return=w,w=_):(n(w,_),_=ed(b,w.mode,R),_.return=w,w=_),o(w)):n(w,_)}return P}var bi=_v(!0),Ev=_v(!1),Gl=Jr(null),Kl=null,ti=null,mf=null;function pf(){mf=ti=Kl=null}function gf(t){var e=Gl.current;Be(Gl),t._currentValue=e}function Qd(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function ui(t,e){Kl=t,mf=ti=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Bt=!0),t.firstContext=null)}function un(t){var e=t._currentValue;if(mf!==t)if(t={context:t,memoizedValue:e,next:null},ti===null){if(Kl===null)throw Error(H(308));ti=t,Kl.dependencies={lanes:0,firstContext:t}}else ti=ti.next=t;return e}var hs=null;function yf(t){hs===null?hs=[t]:hs.push(t)}function Sv(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,yf(e)):(n.next=s.next,s.next=n),e.interleaved=n,Xn(t,r)}function Xn(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var vr=!1;function vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Tv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Qn(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Rr(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ae&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,Xn(t,n)}return s=r.interleaved,s===null?(e.next=e,yf(r)):(e.next=s.next,s.next=e),r.interleaved=e,Xn(t,n)}function xl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,nf(t,n)}}function ng(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Yl(t,e,n,r){var s=t.updateQueue;vr=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,c=s.shared.pending;if(c!==null){s.shared.pending=null;var u=c,d=u.next;u.next=null,o===null?i=d:o.next=d,o=u;var f=t.alternate;f!==null&&(f=f.updateQueue,c=f.lastBaseUpdate,c!==o&&(c===null?f.firstBaseUpdate=d:c.next=d,f.lastBaseUpdate=u))}if(i!==null){var m=s.baseState;o=0,f=d=u=null,c=i;do{var g=c.lane,T=c.eventTime;if((r&g)===g){f!==null&&(f=f.next={eventTime:T,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var N=t,C=c;switch(g=e,T=n,C.tag){case 1:if(N=C.payload,typeof N=="function"){m=N.call(T,m,g);break e}m=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=C.payload,g=typeof N=="function"?N.call(T,m,g):N,g==null)break e;m=Ye({},m,g);break e;case 2:vr=!0}}c.callback!==null&&c.lane!==0&&(t.flags|=64,g=s.effects,g===null?s.effects=[c]:g.push(c))}else T={eventTime:T,lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},f===null?(d=f=T,u=m):f=f.next=T,o|=g;if(c=c.next,c===null){if(c=s.shared.pending,c===null)break;g=c,c=g.next,g.next=null,s.lastBaseUpdate=g,s.shared.pending=null}}while(!0);if(f===null&&(u=m),s.baseState=u,s.firstBaseUpdate=d,s.lastBaseUpdate=f,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);Ss|=o,t.lanes=o,t.memoizedState=m}}function rg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(H(191,s));s.call(r)}}}var ya={},Pn=Jr(ya),Jo=Jr(ya),Zo=Jr(ya);function fs(t){if(t===ya)throw Error(H(174));return t}function xf(t,e){switch(Fe(Zo,e),Fe(Jo,t),Fe(Pn,ya),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Nd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Nd(e,t)}Be(Pn),Fe(Pn,e)}function wi(){Be(Pn),Be(Jo),Be(Zo)}function Iv(t){fs(Zo.current);var e=fs(Pn.current),n=Nd(e,t.type);e!==n&&(Fe(Jo,t),Fe(Pn,n))}function bf(t){Jo.current===t&&(Be(Pn),Be(Jo))}var Ge=Jr(0);function Xl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Gu=[];function wf(){for(var t=0;t<Gu.length;t++)Gu[t]._workInProgressVersionPrimary=null;Gu.length=0}var bl=ir.ReactCurrentDispatcher,Ku=ir.ReactCurrentBatchConfig,Es=0,Ke=null,ut=null,pt=null,Jl=!1,ko=!1,ea=0,TE=0;function Et(){throw Error(H(321))}function _f(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!_n(t[n],e[n]))return!1;return!0}function Ef(t,e,n,r,s,i){if(Es=i,Ke=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,bl.current=t===null||t.memoizedState===null?AE:CE,t=n(r,s),ko){i=0;do{if(ko=!1,ea=0,25<=i)throw Error(H(301));i+=1,pt=ut=null,e.updateQueue=null,bl.current=jE,t=n(r,s)}while(ko)}if(bl.current=Zl,e=ut!==null&&ut.next!==null,Es=0,pt=ut=Ke=null,Jl=!1,e)throw Error(H(300));return t}function Sf(){var t=ea!==0;return ea=0,t}function Nn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pt===null?Ke.memoizedState=pt=t:pt=pt.next=t,pt}function dn(){if(ut===null){var t=Ke.alternate;t=t!==null?t.memoizedState:null}else t=ut.next;var e=pt===null?Ke.memoizedState:pt.next;if(e!==null)pt=e,ut=t;else{if(t===null)throw Error(H(310));ut=t,t={memoizedState:ut.memoizedState,baseState:ut.baseState,baseQueue:ut.baseQueue,queue:ut.queue,next:null},pt===null?Ke.memoizedState=pt=t:pt=pt.next=t}return pt}function ta(t,e){return typeof e=="function"?e(t):e}function Yu(t){var e=dn(),n=e.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=t;var r=ut,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var c=o=null,u=null,d=i;do{var f=d.lane;if((Es&f)===f)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var m={lane:f,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(c=u=m,o=r):u=u.next=m,Ke.lanes|=f,Ss|=f}d=d.next}while(d!==null&&d!==i);u===null?o=r:u.next=c,_n(r,e.memoizedState)||(Bt=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,Ke.lanes|=i,Ss|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Xu(t){var e=dn(),n=e.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);_n(i,e.memoizedState)||(Bt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function Nv(){}function kv(t,e){var n=Ke,r=dn(),s=e(),i=!_n(r.memoizedState,s);if(i&&(r.memoizedState=s,Bt=!0),r=r.queue,Tf(jv.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||pt!==null&&pt.memoizedState.tag&1){if(n.flags|=2048,na(9,Cv.bind(null,n,r,s,e),void 0,null),yt===null)throw Error(H(349));Es&30||Av(n,e,s)}return s}function Av(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ke.updateQueue,e===null?(e={lastEffect:null,stores:null},Ke.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Cv(t,e,n,r){e.value=n,e.getSnapshot=r,Pv(e)&&Rv(t)}function jv(t,e,n){return n(function(){Pv(e)&&Rv(t)})}function Pv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!_n(t,n)}catch{return!0}}function Rv(t){var e=Xn(t,1);e!==null&&vn(e,t,1,-1)}function sg(t){var e=Nn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:t},e.queue=t,t=t.dispatch=kE.bind(null,Ke,t),[e.memoizedState,t]}function na(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=Ke.updateQueue,e===null?(e={lastEffect:null,stores:null},Ke.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function Dv(){return dn().memoizedState}function wl(t,e,n,r){var s=Nn();Ke.flags|=t,s.memoizedState=na(1|e,n,void 0,r===void 0?null:r)}function Rc(t,e,n,r){var s=dn();r=r===void 0?null:r;var i=void 0;if(ut!==null){var o=ut.memoizedState;if(i=o.destroy,r!==null&&_f(r,o.deps)){s.memoizedState=na(e,n,i,r);return}}Ke.flags|=t,s.memoizedState=na(1|e,n,i,r)}function ig(t,e){return wl(8390656,8,t,e)}function Tf(t,e){return Rc(2048,8,t,e)}function Ov(t,e){return Rc(4,2,t,e)}function Vv(t,e){return Rc(4,4,t,e)}function Mv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Lv(t,e,n){return n=n!=null?n.concat([t]):null,Rc(4,4,Mv.bind(null,e,t),n)}function If(){}function Fv(t,e){var n=dn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&_f(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function zv(t,e){var n=dn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&_f(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function Uv(t,e,n){return Es&21?(_n(n,e)||(n=W0(),Ke.lanes|=n,Ss|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Bt=!0),t.memoizedState=n)}function IE(t,e){var n=De;De=n!==0&&4>n?n:4,t(!0);var r=Ku.transition;Ku.transition={};try{t(!1),e()}finally{De=n,Ku.transition=r}}function $v(){return dn().memoizedState}function NE(t,e,n){var r=Or(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Bv(t))qv(e,n);else if(n=Sv(t,e,n,r),n!==null){var s=Vt();vn(n,t,r,s),Hv(n,e,r)}}function kE(t,e,n){var r=Or(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Bv(t))qv(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,c=i(o,n);if(s.hasEagerState=!0,s.eagerState=c,_n(c,o)){var u=e.interleaved;u===null?(s.next=s,yf(e)):(s.next=u.next,u.next=s),e.interleaved=s;return}}catch{}finally{}n=Sv(t,e,s,r),n!==null&&(s=Vt(),vn(n,t,r,s),Hv(n,e,r))}}function Bv(t){var e=t.alternate;return t===Ke||e!==null&&e===Ke}function qv(t,e){ko=Jl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Hv(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,nf(t,n)}}var Zl={readContext:un,useCallback:Et,useContext:Et,useEffect:Et,useImperativeHandle:Et,useInsertionEffect:Et,useLayoutEffect:Et,useMemo:Et,useReducer:Et,useRef:Et,useState:Et,useDebugValue:Et,useDeferredValue:Et,useTransition:Et,useMutableSource:Et,useSyncExternalStore:Et,useId:Et,unstable_isNewReconciler:!1},AE={readContext:un,useCallback:function(t,e){return Nn().memoizedState=[t,e===void 0?null:e],t},useContext:un,useEffect:ig,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,wl(4194308,4,Mv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return wl(4,2,t,e)},useMemo:function(t,e){var n=Nn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Nn();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=NE.bind(null,Ke,t),[r.memoizedState,t]},useRef:function(t){var e=Nn();return t={current:t},e.memoizedState=t},useState:sg,useDebugValue:If,useDeferredValue:function(t){return Nn().memoizedState=t},useTransition:function(){var t=sg(!1),e=t[0];return t=IE.bind(null,t[1]),Nn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=Ke,s=Nn();if(He){if(n===void 0)throw Error(H(407));n=n()}else{if(n=e(),yt===null)throw Error(H(349));Es&30||Av(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,ig(jv.bind(null,r,i,t),[t]),r.flags|=2048,na(9,Cv.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=Nn(),e=yt.identifierPrefix;if(He){var n=$n,r=Un;n=(r&~(1<<32-yn(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=ea++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=TE++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},CE={readContext:un,useCallback:Fv,useContext:un,useEffect:Tf,useImperativeHandle:Lv,useInsertionEffect:Ov,useLayoutEffect:Vv,useMemo:zv,useReducer:Yu,useRef:Dv,useState:function(){return Yu(ta)},useDebugValue:If,useDeferredValue:function(t){var e=dn();return Uv(e,ut.memoizedState,t)},useTransition:function(){var t=Yu(ta)[0],e=dn().memoizedState;return[t,e]},useMutableSource:Nv,useSyncExternalStore:kv,useId:$v,unstable_isNewReconciler:!1},jE={readContext:un,useCallback:Fv,useContext:un,useEffect:Tf,useImperativeHandle:Lv,useInsertionEffect:Ov,useLayoutEffect:Vv,useMemo:zv,useReducer:Xu,useRef:Dv,useState:function(){return Xu(ta)},useDebugValue:If,useDeferredValue:function(t){var e=dn();return ut===null?e.memoizedState=t:Uv(e,ut.memoizedState,t)},useTransition:function(){var t=Xu(ta)[0],e=dn().memoizedState;return[t,e]},useMutableSource:Nv,useSyncExternalStore:kv,useId:$v,unstable_isNewReconciler:!1};function fn(t,e){if(t&&t.defaultProps){e=Ye({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Gd(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:Ye({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Dc={isMounted:function(t){return(t=t._reactInternals)?Ds(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=Vt(),s=Or(t),i=Qn(r,s);i.payload=e,n!=null&&(i.callback=n),e=Rr(t,i,s),e!==null&&(vn(e,t,s,r),xl(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=Vt(),s=Or(t),i=Qn(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=Rr(t,i,s),e!==null&&(vn(e,t,s,r),xl(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vt(),r=Or(t),s=Qn(n,r);s.tag=2,e!=null&&(s.callback=e),e=Rr(t,s,r),e!==null&&(vn(e,t,r,n),xl(e,t,r))}};function og(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Go(n,r)||!Go(s,i):!0}function Wv(t,e,n){var r=!1,s=Br,i=e.contextType;return typeof i=="object"&&i!==null?i=un(i):(s=Ht(e)?ws:At.current,r=e.contextTypes,i=(r=r!=null)?vi(t,s):Br),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Dc,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function ag(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Dc.enqueueReplaceState(e,e.state,null)}function Kd(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},vf(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=un(i):(i=Ht(e)?ws:At.current,s.context=vi(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Gd(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Dc.enqueueReplaceState(s,s.state,null),Yl(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function _i(t,e){try{var n="",r=e;do n+=i_(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Ju(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Yd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var PE=typeof WeakMap=="function"?WeakMap:Map;function Qv(t,e,n){n=Qn(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){tc||(tc=!0,oh=r),Yd(t,e)},n}function Gv(t,e,n){n=Qn(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){Yd(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Yd(t,e),typeof r!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function lg(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new PE;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=WE.bind(null,t,e,n),e.then(t,t))}function cg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function ug(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Qn(-1,1),e.tag=2,Rr(n,e,1))),n.lanes|=1),t)}var RE=ir.ReactCurrentOwner,Bt=!1;function Ot(t,e,n,r){e.child=t===null?Ev(e,null,n,r):bi(e,t.child,n,r)}function dg(t,e,n,r,s){n=n.render;var i=e.ref;return ui(e,s),r=Ef(t,e,n,r,i,s),n=Sf(),t!==null&&!Bt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Jn(t,e,s)):(He&&n&&df(e),e.flags|=1,Ot(t,e,r,s),e.child)}function hg(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Df(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,Kv(t,e,i,r,s)):(t=Tl(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Go,n(o,r)&&t.ref===e.ref)return Jn(t,e,s)}return e.flags|=1,t=Vr(i,r),t.ref=e.ref,t.return=e,e.child=t}function Kv(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Go(i,r)&&t.ref===e.ref)if(Bt=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(Bt=!0);else return e.lanes=t.lanes,Jn(t,e,s)}return Xd(t,e,n,r,s)}function Yv(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Fe(ri,Yt),Yt|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Fe(ri,Yt),Yt|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Fe(ri,Yt),Yt|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Fe(ri,Yt),Yt|=r;return Ot(t,e,s,n),e.child}function Xv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Xd(t,e,n,r,s){var i=Ht(n)?ws:At.current;return i=vi(e,i),ui(e,s),n=Ef(t,e,n,r,i,s),r=Sf(),t!==null&&!Bt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Jn(t,e,s)):(He&&r&&df(e),e.flags|=1,Ot(t,e,n,s),e.child)}function fg(t,e,n,r,s){if(Ht(n)){var i=!0;Hl(e)}else i=!1;if(ui(e,s),e.stateNode===null)_l(t,e),Wv(e,n,r),Kd(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,c=e.memoizedProps;o.props=c;var u=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=un(d):(d=Ht(n)?ws:At.current,d=vi(e,d));var f=n.getDerivedStateFromProps,m=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(c!==r||u!==d)&&ag(e,o,r,d),vr=!1;var g=e.memoizedState;o.state=g,Yl(e,r,o,s),u=e.memoizedState,c!==r||g!==u||qt.current||vr?(typeof f=="function"&&(Gd(e,n,f,r),u=e.memoizedState),(c=vr||og(e,n,c,r,g,u,d))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),o.props=r,o.state=u,o.context=d,r=c):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,Tv(t,e),c=e.memoizedProps,d=e.type===e.elementType?c:fn(e.type,c),o.props=d,m=e.pendingProps,g=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=un(u):(u=Ht(n)?ws:At.current,u=vi(e,u));var T=n.getDerivedStateFromProps;(f=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(c!==m||g!==u)&&ag(e,o,r,u),vr=!1,g=e.memoizedState,o.state=g,Yl(e,r,o,s);var N=e.memoizedState;c!==m||g!==N||qt.current||vr?(typeof T=="function"&&(Gd(e,n,T,r),N=e.memoizedState),(d=vr||og(e,n,d,r,g,N,u)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,N,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,N,u)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=N),o.props=r,o.state=N,o.context=u,r=d):(typeof o.componentDidUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return Jd(t,e,n,r,i,s)}function Jd(t,e,n,r,s,i){Xv(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&Jp(e,n,!1),Jn(t,e,i);r=e.stateNode,RE.current=e;var c=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=bi(e,t.child,null,i),e.child=bi(e,null,c,i)):Ot(t,e,c,i),e.memoizedState=r.state,s&&Jp(e,n,!0),e.child}function Jv(t){var e=t.stateNode;e.pendingContext?Xp(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Xp(t,e.context,!1),xf(t,e.containerInfo)}function mg(t,e,n,r,s){return xi(),ff(s),e.flags|=256,Ot(t,e,n,r),e.child}var Zd={dehydrated:null,treeContext:null,retryLane:0};function eh(t){return{baseLanes:t,cachePool:null,transitions:null}}function Zv(t,e,n){var r=e.pendingProps,s=Ge.current,i=!1,o=(e.flags&128)!==0,c;if((c=o)||(c=t!==null&&t.memoizedState===null?!1:(s&2)!==0),c?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Fe(Ge,s&1),t===null)return Wd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Mc(o,r,0,null),t=gs(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=eh(n),e.memoizedState=Zd,t):Nf(e,o));if(s=t.memoizedState,s!==null&&(c=s.dehydrated,c!==null))return DE(t,e,o,r,c,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,c=s.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=Vr(s,u),r.subtreeFlags=s.subtreeFlags&14680064),c!==null?i=Vr(c,i):(i=gs(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?eh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=Zd,r}return i=t.child,t=i.sibling,r=Vr(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Nf(t,e){return e=Mc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function sl(t,e,n,r){return r!==null&&ff(r),bi(e,t.child,null,n),t=Nf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function DE(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Ju(Error(H(422))),sl(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Mc({mode:"visible",children:r.children},s,0,null),i=gs(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&bi(e,t.child,null,o),e.child.memoizedState=eh(o),e.memoizedState=Zd,i);if(!(e.mode&1))return sl(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var c=r.dgst;return r=c,i=Error(H(419)),r=Ju(i,r,void 0),sl(t,e,o,r)}if(c=(o&t.childLanes)!==0,Bt||c){if(r=yt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Xn(t,s),vn(r,t,s,-1))}return Rf(),r=Ju(Error(H(421))),sl(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=QE.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Jt=Pr(s.nextSibling),en=e,He=!0,pn=null,t!==null&&(sn[on++]=Un,sn[on++]=$n,sn[on++]=_s,Un=t.id,$n=t.overflow,_s=e),e=Nf(e,r.children),e.flags|=4096,e)}function pg(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Qd(t.return,e,n)}function Zu(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function ex(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(Ot(t,e,r.children,n),r=Ge.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&pg(t,n,e);else if(t.tag===19)pg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Fe(Ge,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Xl(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Zu(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Xl(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Zu(e,!0,n,null,i);break;case"together":Zu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function _l(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Jn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ss|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(H(153));if(e.child!==null){for(t=e.child,n=Vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function OE(t,e,n){switch(e.tag){case 3:Jv(e),xi();break;case 5:Iv(e);break;case 1:Ht(e.type)&&Hl(e);break;case 4:xf(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Fe(Gl,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Fe(Ge,Ge.current&1),e.flags|=128,null):n&e.child.childLanes?Zv(t,e,n):(Fe(Ge,Ge.current&1),t=Jn(t,e,n),t!==null?t.sibling:null);Fe(Ge,Ge.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return ex(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Fe(Ge,Ge.current),r)break;return null;case 22:case 23:return e.lanes=0,Yv(t,e,n)}return Jn(t,e,n)}var tx,th,nx,rx;tx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};th=function(){};nx=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,fs(Pn.current);var i=null;switch(n){case"input":s=Ed(t,s),r=Ed(t,r),i=[];break;case"select":s=Ye({},s,{value:void 0}),r=Ye({},r,{value:void 0}),i=[];break;case"textarea":s=Id(t,s),r=Id(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Bl)}kd(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var c=s[d];for(o in c)c.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Uo.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var u=r[d];if(c=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&u!==c&&(u!=null||c!=null))if(d==="style")if(c){for(o in c)!c.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&c[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(i||(i=[]),i.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,c=c?c.__html:void 0,u!=null&&c!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Uo.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&$e("scroll",t),i||c===u||(i=[])):(i=i||[]).push(d,u))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};rx=function(t,e,n,r){n!==r&&(e.flags|=4)};function fo(t,e){if(!He)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function St(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function VE(t,e,n){var r=e.pendingProps;switch(hf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return St(e),null;case 1:return Ht(e.type)&&ql(),St(e),null;case 3:return r=e.stateNode,wi(),Be(qt),Be(At),wf(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(nl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,pn!==null&&(ch(pn),pn=null))),th(t,e),St(e),null;case 5:bf(e);var s=fs(Zo.current);if(n=e.type,t!==null&&e.stateNode!=null)nx(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(H(166));return St(e),null}if(t=fs(Pn.current),nl(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[An]=e,r[Xo]=i,t=(e.mode&1)!==0,n){case"dialog":$e("cancel",r),$e("close",r);break;case"iframe":case"object":case"embed":$e("load",r);break;case"video":case"audio":for(s=0;s<vo.length;s++)$e(vo[s],r);break;case"source":$e("error",r);break;case"img":case"image":case"link":$e("error",r),$e("load",r);break;case"details":$e("toggle",r);break;case"input":Sp(r,i),$e("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},$e("invalid",r);break;case"textarea":Ip(r,i),$e("invalid",r)}kd(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var c=i[o];o==="children"?typeof c=="string"?r.textContent!==c&&(i.suppressHydrationWarning!==!0&&tl(r.textContent,c,t),s=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(i.suppressHydrationWarning!==!0&&tl(r.textContent,c,t),s=["children",""+c]):Uo.hasOwnProperty(o)&&c!=null&&o==="onScroll"&&$e("scroll",r)}switch(n){case"input":Qa(r),Tp(r,i,!0);break;case"textarea":Qa(r),Np(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Bl)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=j0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[An]=e,t[Xo]=r,tx(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ad(n,r),n){case"dialog":$e("cancel",t),$e("close",t),s=r;break;case"iframe":case"object":case"embed":$e("load",t),s=r;break;case"video":case"audio":for(s=0;s<vo.length;s++)$e(vo[s],t);s=r;break;case"source":$e("error",t),s=r;break;case"img":case"image":case"link":$e("error",t),$e("load",t),s=r;break;case"details":$e("toggle",t),s=r;break;case"input":Sp(t,r),s=Ed(t,r),$e("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=Ye({},r,{value:void 0}),$e("invalid",t);break;case"textarea":Ip(t,r),s=Id(t,r),$e("invalid",t);break;default:s=r}kd(n,s),c=s;for(i in c)if(c.hasOwnProperty(i)){var u=c[i];i==="style"?D0(t,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&P0(t,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&$o(t,u):typeof u=="number"&&$o(t,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Uo.hasOwnProperty(i)?u!=null&&i==="onScroll"&&$e("scroll",t):u!=null&&Yh(t,i,u,o))}switch(n){case"input":Qa(t),Tp(t,r,!1);break;case"textarea":Qa(t),Np(t);break;case"option":r.value!=null&&t.setAttribute("value",""+$r(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?oi(t,!!r.multiple,i,!1):r.defaultValue!=null&&oi(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Bl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return St(e),null;case 6:if(t&&e.stateNode!=null)rx(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(H(166));if(n=fs(Zo.current),fs(Pn.current),nl(e)){if(r=e.stateNode,n=e.memoizedProps,r[An]=e,(i=r.nodeValue!==n)&&(t=en,t!==null))switch(t.tag){case 3:tl(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[An]=e,e.stateNode=r}return St(e),null;case 13:if(Be(Ge),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(He&&Jt!==null&&e.mode&1&&!(e.flags&128))wv(),xi(),e.flags|=98560,i=!1;else if(i=nl(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(H(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(H(317));i[An]=e}else xi(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;St(e),i=!1}else pn!==null&&(ch(pn),pn=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||Ge.current&1?dt===0&&(dt=3):Rf())),e.updateQueue!==null&&(e.flags|=4),St(e),null);case 4:return wi(),th(t,e),t===null&&Ko(e.stateNode.containerInfo),St(e),null;case 10:return gf(e.type._context),St(e),null;case 17:return Ht(e.type)&&ql(),St(e),null;case 19:if(Be(Ge),i=e.memoizedState,i===null)return St(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)fo(i,!1);else{if(dt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Xl(t),o!==null){for(e.flags|=128,fo(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Fe(Ge,Ge.current&1|2),e.child}t=t.sibling}i.tail!==null&&nt()>Ei&&(e.flags|=128,r=!0,fo(i,!1),e.lanes=4194304)}else{if(!r)if(t=Xl(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),fo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!He)return St(e),null}else 2*nt()-i.renderingStartTime>Ei&&n!==1073741824&&(e.flags|=128,r=!0,fo(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=nt(),e.sibling=null,n=Ge.current,Fe(Ge,r?n&1|2:n&1),e):(St(e),null);case 22:case 23:return Pf(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Yt&1073741824&&(St(e),e.subtreeFlags&6&&(e.flags|=8192)):St(e),null;case 24:return null;case 25:return null}throw Error(H(156,e.tag))}function ME(t,e){switch(hf(e),e.tag){case 1:return Ht(e.type)&&ql(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return wi(),Be(qt),Be(At),wf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return bf(e),null;case 13:if(Be(Ge),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(H(340));xi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Be(Ge),null;case 4:return wi(),null;case 10:return gf(e.type._context),null;case 22:case 23:return Pf(),null;case 24:return null;default:return null}}var il=!1,Nt=!1,LE=typeof WeakSet=="function"?WeakSet:Set,ie=null;function ni(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ze(t,e,r)}else n.current=null}function nh(t,e,n){try{n()}catch(r){Ze(t,e,r)}}var gg=!1;function FE(t,e){if(Fd=zl,t=lv(),uf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,c=-1,u=-1,d=0,f=0,m=t,g=null;t:for(;;){for(var T;m!==n||s!==0&&m.nodeType!==3||(c=o+s),m!==i||r!==0&&m.nodeType!==3||(u=o+r),m.nodeType===3&&(o+=m.nodeValue.length),(T=m.firstChild)!==null;)g=m,m=T;for(;;){if(m===t)break t;if(g===n&&++d===s&&(c=o),g===i&&++f===r&&(u=o),(T=m.nextSibling)!==null)break;m=g,g=m.parentNode}m=T}n=c===-1||u===-1?null:{start:c,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(zd={focusedElem:t,selectionRange:n},zl=!1,ie=e;ie!==null;)if(e=ie,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ie=t;else for(;ie!==null;){e=ie;try{var N=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(N!==null){var C=N.memoizedProps,P=N.memoizedState,w=e.stateNode,_=w.getSnapshotBeforeUpdate(e.elementType===e.type?C:fn(e.type,C),P);w.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var b=e.stateNode.containerInfo;b.nodeType===1?b.textContent="":b.nodeType===9&&b.documentElement&&b.removeChild(b.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(H(163))}}catch(R){Ze(e,e.return,R)}if(t=e.sibling,t!==null){t.return=e.return,ie=t;break}ie=e.return}return N=gg,gg=!1,N}function Ao(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&nh(e,n,i)}s=s.next}while(s!==r)}}function Oc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function rh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function sx(t){var e=t.alternate;e!==null&&(t.alternate=null,sx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[An],delete e[Xo],delete e[Bd],delete e[wE],delete e[_E])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ix(t){return t.tag===5||t.tag===3||t.tag===4}function yg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ix(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Bl));else if(r!==4&&(t=t.child,t!==null))for(sh(t,e,n),t=t.sibling;t!==null;)sh(t,e,n),t=t.sibling}function ih(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(ih(t,e,n),t=t.sibling;t!==null;)ih(t,e,n),t=t.sibling}var xt=null,mn=!1;function pr(t,e,n){for(n=n.child;n!==null;)ox(t,e,n),n=n.sibling}function ox(t,e,n){if(jn&&typeof jn.onCommitFiberUnmount=="function")try{jn.onCommitFiberUnmount(Nc,n)}catch{}switch(n.tag){case 5:Nt||ni(n,e);case 6:var r=xt,s=mn;xt=null,pr(t,e,n),xt=r,mn=s,xt!==null&&(mn?(t=xt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):xt.removeChild(n.stateNode));break;case 18:xt!==null&&(mn?(t=xt,n=n.stateNode,t.nodeType===8?Wu(t.parentNode,n):t.nodeType===1&&Wu(t,n),Wo(t)):Wu(xt,n.stateNode));break;case 4:r=xt,s=mn,xt=n.stateNode.containerInfo,mn=!0,pr(t,e,n),xt=r,mn=s;break;case 0:case 11:case 14:case 15:if(!Nt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&nh(n,e,o),s=s.next}while(s!==r)}pr(t,e,n);break;case 1:if(!Nt&&(ni(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){Ze(n,e,c)}pr(t,e,n);break;case 21:pr(t,e,n);break;case 22:n.mode&1?(Nt=(r=Nt)||n.memoizedState!==null,pr(t,e,n),Nt=r):pr(t,e,n);break;default:pr(t,e,n)}}function vg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new LE),e.forEach(function(r){var s=GE.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function hn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,c=o;e:for(;c!==null;){switch(c.tag){case 5:xt=c.stateNode,mn=!1;break e;case 3:xt=c.stateNode.containerInfo,mn=!0;break e;case 4:xt=c.stateNode.containerInfo,mn=!0;break e}c=c.return}if(xt===null)throw Error(H(160));ox(i,o,s),xt=null,mn=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(d){Ze(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ax(e,t),e=e.sibling}function ax(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(hn(e,t),In(t),r&4){try{Ao(3,t,t.return),Oc(3,t)}catch(C){Ze(t,t.return,C)}try{Ao(5,t,t.return)}catch(C){Ze(t,t.return,C)}}break;case 1:hn(e,t),In(t),r&512&&n!==null&&ni(n,n.return);break;case 5:if(hn(e,t),In(t),r&512&&n!==null&&ni(n,n.return),t.flags&32){var s=t.stateNode;try{$o(s,"")}catch(C){Ze(t,t.return,C)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,c=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{c==="input"&&i.type==="radio"&&i.name!=null&&A0(s,i),Ad(c,o);var d=Ad(c,i);for(o=0;o<u.length;o+=2){var f=u[o],m=u[o+1];f==="style"?D0(s,m):f==="dangerouslySetInnerHTML"?P0(s,m):f==="children"?$o(s,m):Yh(s,f,m,d)}switch(c){case"input":Sd(s,i);break;case"textarea":C0(s,i);break;case"select":var g=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var T=i.value;T!=null?oi(s,!!i.multiple,T,!1):g!==!!i.multiple&&(i.defaultValue!=null?oi(s,!!i.multiple,i.defaultValue,!0):oi(s,!!i.multiple,i.multiple?[]:"",!1))}s[Xo]=i}catch(C){Ze(t,t.return,C)}}break;case 6:if(hn(e,t),In(t),r&4){if(t.stateNode===null)throw Error(H(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(C){Ze(t,t.return,C)}}break;case 3:if(hn(e,t),In(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Wo(e.containerInfo)}catch(C){Ze(t,t.return,C)}break;case 4:hn(e,t),In(t);break;case 13:hn(e,t),In(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Cf=nt())),r&4&&vg(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(Nt=(d=Nt)||f,hn(e,t),Nt=d):hn(e,t),In(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!f&&t.mode&1)for(ie=t,f=t.child;f!==null;){for(m=ie=f;ie!==null;){switch(g=ie,T=g.child,g.tag){case 0:case 11:case 14:case 15:Ao(4,g,g.return);break;case 1:ni(g,g.return);var N=g.stateNode;if(typeof N.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,N.props=e.memoizedProps,N.state=e.memoizedState,N.componentWillUnmount()}catch(C){Ze(r,n,C)}}break;case 5:ni(g,g.return);break;case 22:if(g.memoizedState!==null){bg(m);continue}}T!==null?(T.return=g,ie=T):bg(m)}f=f.sibling}e:for(f=null,m=t;;){if(m.tag===5){if(f===null){f=m;try{s=m.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(c=m.stateNode,u=m.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,c.style.display=R0("display",o))}catch(C){Ze(t,t.return,C)}}}else if(m.tag===6){if(f===null)try{m.stateNode.nodeValue=d?"":m.memoizedProps}catch(C){Ze(t,t.return,C)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;f===m&&(f=null),m=m.return}f===m&&(f=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:hn(e,t),In(t),r&4&&vg(t);break;case 21:break;default:hn(e,t),In(t)}}function In(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(ix(n)){var r=n;break e}n=n.return}throw Error(H(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&($o(s,""),r.flags&=-33);var i=yg(t);ih(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,c=yg(t);sh(t,c,o);break;default:throw Error(H(161))}}catch(u){Ze(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function zE(t,e,n){ie=t,lx(t)}function lx(t,e,n){for(var r=(t.mode&1)!==0;ie!==null;){var s=ie,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||il;if(!o){var c=s.alternate,u=c!==null&&c.memoizedState!==null||Nt;c=il;var d=Nt;if(il=o,(Nt=u)&&!d)for(ie=s;ie!==null;)o=ie,u=o.child,o.tag===22&&o.memoizedState!==null?wg(s):u!==null?(u.return=o,ie=u):wg(s);for(;i!==null;)ie=i,lx(i),i=i.sibling;ie=s,il=c,Nt=d}xg(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,ie=i):xg(t)}}function xg(t){for(;ie!==null;){var e=ie;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Nt||Oc(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Nt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:fn(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&rg(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}rg(e,o,n)}break;case 5:var c=e.stateNode;if(n===null&&e.flags&4){n=c;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var f=d.memoizedState;if(f!==null){var m=f.dehydrated;m!==null&&Wo(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(H(163))}Nt||e.flags&512&&rh(e)}catch(g){Ze(e,e.return,g)}}if(e===t){ie=null;break}if(n=e.sibling,n!==null){n.return=e.return,ie=n;break}ie=e.return}}function bg(t){for(;ie!==null;){var e=ie;if(e===t){ie=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ie=n;break}ie=e.return}}function wg(t){for(;ie!==null;){var e=ie;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Oc(4,e)}catch(u){Ze(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(u){Ze(e,s,u)}}var i=e.return;try{rh(e)}catch(u){Ze(e,i,u)}break;case 5:var o=e.return;try{rh(e)}catch(u){Ze(e,o,u)}}}catch(u){Ze(e,e.return,u)}if(e===t){ie=null;break}var c=e.sibling;if(c!==null){c.return=e.return,ie=c;break}ie=e.return}}var UE=Math.ceil,ec=ir.ReactCurrentDispatcher,kf=ir.ReactCurrentOwner,ln=ir.ReactCurrentBatchConfig,Ae=0,yt=null,st=null,wt=0,Yt=0,ri=Jr(0),dt=0,ra=null,Ss=0,Vc=0,Af=0,Co=null,Ut=null,Cf=0,Ei=1/0,Fn=null,tc=!1,oh=null,Dr=null,ol=!1,Nr=null,nc=0,jo=0,ah=null,El=-1,Sl=0;function Vt(){return Ae&6?nt():El!==-1?El:El=nt()}function Or(t){return t.mode&1?Ae&2&&wt!==0?wt&-wt:SE.transition!==null?(Sl===0&&(Sl=W0()),Sl):(t=De,t!==0||(t=window.event,t=t===void 0?16:Z0(t.type)),t):1}function vn(t,e,n,r){if(50<jo)throw jo=0,ah=null,Error(H(185));ma(t,n,r),(!(Ae&2)||t!==yt)&&(t===yt&&(!(Ae&2)&&(Vc|=n),dt===4&&br(t,wt)),Wt(t,r),n===1&&Ae===0&&!(e.mode&1)&&(Ei=nt()+500,Pc&&Zr()))}function Wt(t,e){var n=t.callbackNode;S_(t,e);var r=Fl(t,t===yt?wt:0);if(r===0)n!==null&&Cp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&Cp(n),e===1)t.tag===0?EE(_g.bind(null,t)):vv(_g.bind(null,t)),xE(function(){!(Ae&6)&&Zr()}),n=null;else{switch(Q0(r)){case 1:n=tf;break;case 4:n=q0;break;case 16:n=Ll;break;case 536870912:n=H0;break;default:n=Ll}n=gx(n,cx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function cx(t,e){if(El=-1,Sl=0,Ae&6)throw Error(H(327));var n=t.callbackNode;if(di()&&t.callbackNode!==n)return null;var r=Fl(t,t===yt?wt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=rc(t,r);else{e=r;var s=Ae;Ae|=2;var i=dx();(yt!==t||wt!==e)&&(Fn=null,Ei=nt()+500,ps(t,e));do try{qE();break}catch(c){ux(t,c)}while(!0);pf(),ec.current=i,Ae=s,st!==null?e=0:(yt=null,wt=0,e=dt)}if(e!==0){if(e===2&&(s=Dd(t),s!==0&&(r=s,e=lh(t,s))),e===1)throw n=ra,ps(t,0),br(t,r),Wt(t,nt()),n;if(e===6)br(t,r);else{if(s=t.current.alternate,!(r&30)&&!$E(s)&&(e=rc(t,r),e===2&&(i=Dd(t),i!==0&&(r=i,e=lh(t,i))),e===1))throw n=ra,ps(t,0),br(t,r),Wt(t,nt()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(H(345));case 2:cs(t,Ut,Fn);break;case 3:if(br(t,r),(r&130023424)===r&&(e=Cf+500-nt(),10<e)){if(Fl(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){Vt(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=$d(cs.bind(null,t,Ut,Fn),e);break}cs(t,Ut,Fn);break;case 4:if(br(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-yn(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=nt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*UE(r/1960))-r,10<r){t.timeoutHandle=$d(cs.bind(null,t,Ut,Fn),r);break}cs(t,Ut,Fn);break;case 5:cs(t,Ut,Fn);break;default:throw Error(H(329))}}}return Wt(t,nt()),t.callbackNode===n?cx.bind(null,t):null}function lh(t,e){var n=Co;return t.current.memoizedState.isDehydrated&&(ps(t,e).flags|=256),t=rc(t,e),t!==2&&(e=Ut,Ut=n,e!==null&&ch(e)),t}function ch(t){Ut===null?Ut=t:Ut.push.apply(Ut,t)}function $E(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!_n(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function br(t,e){for(e&=~Af,e&=~Vc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-yn(e),r=1<<n;t[n]=-1,e&=~r}}function _g(t){if(Ae&6)throw Error(H(327));di();var e=Fl(t,0);if(!(e&1))return Wt(t,nt()),null;var n=rc(t,e);if(t.tag!==0&&n===2){var r=Dd(t);r!==0&&(e=r,n=lh(t,r))}if(n===1)throw n=ra,ps(t,0),br(t,e),Wt(t,nt()),n;if(n===6)throw Error(H(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,cs(t,Ut,Fn),Wt(t,nt()),null}function jf(t,e){var n=Ae;Ae|=1;try{return t(e)}finally{Ae=n,Ae===0&&(Ei=nt()+500,Pc&&Zr())}}function Ts(t){Nr!==null&&Nr.tag===0&&!(Ae&6)&&di();var e=Ae;Ae|=1;var n=ln.transition,r=De;try{if(ln.transition=null,De=1,t)return t()}finally{De=r,ln.transition=n,Ae=e,!(Ae&6)&&Zr()}}function Pf(){Yt=ri.current,Be(ri)}function ps(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,vE(n)),st!==null)for(n=st.return;n!==null;){var r=n;switch(hf(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ql();break;case 3:wi(),Be(qt),Be(At),wf();break;case 5:bf(r);break;case 4:wi();break;case 13:Be(Ge);break;case 19:Be(Ge);break;case 10:gf(r.type._context);break;case 22:case 23:Pf()}n=n.return}if(yt=t,st=t=Vr(t.current,null),wt=Yt=e,dt=0,ra=null,Af=Vc=Ss=0,Ut=Co=null,hs!==null){for(e=0;e<hs.length;e++)if(n=hs[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}hs=null}return t}function ux(t,e){do{var n=st;try{if(pf(),bl.current=Zl,Jl){for(var r=Ke.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Jl=!1}if(Es=0,pt=ut=Ke=null,ko=!1,ea=0,kf.current=null,n===null||n.return===null){dt=1,ra=e,st=null;break}e:{var i=t,o=n.return,c=n,u=e;if(e=wt,c.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,f=c,m=f.tag;if(!(f.mode&1)&&(m===0||m===11||m===15)){var g=f.alternate;g?(f.updateQueue=g.updateQueue,f.memoizedState=g.memoizedState,f.lanes=g.lanes):(f.updateQueue=null,f.memoizedState=null)}var T=cg(o);if(T!==null){T.flags&=-257,ug(T,o,c,i,e),T.mode&1&&lg(i,d,e),e=T,u=d;var N=e.updateQueue;if(N===null){var C=new Set;C.add(u),e.updateQueue=C}else N.add(u);break e}else{if(!(e&1)){lg(i,d,e),Rf();break e}u=Error(H(426))}}else if(He&&c.mode&1){var P=cg(o);if(P!==null){!(P.flags&65536)&&(P.flags|=256),ug(P,o,c,i,e),ff(_i(u,c));break e}}i=u=_i(u,c),dt!==4&&(dt=2),Co===null?Co=[i]:Co.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var w=Qv(i,u,e);ng(i,w);break e;case 1:c=u;var _=i.type,b=i.stateNode;if(!(i.flags&128)&&(typeof _.getDerivedStateFromError=="function"||b!==null&&typeof b.componentDidCatch=="function"&&(Dr===null||!Dr.has(b)))){i.flags|=65536,e&=-e,i.lanes|=e;var R=Gv(i,c,e);ng(i,R);break e}}i=i.return}while(i!==null)}fx(n)}catch(j){e=j,st===n&&n!==null&&(st=n=n.return);continue}break}while(!0)}function dx(){var t=ec.current;return ec.current=Zl,t===null?Zl:t}function Rf(){(dt===0||dt===3||dt===2)&&(dt=4),yt===null||!(Ss&268435455)&&!(Vc&268435455)||br(yt,wt)}function rc(t,e){var n=Ae;Ae|=2;var r=dx();(yt!==t||wt!==e)&&(Fn=null,ps(t,e));do try{BE();break}catch(s){ux(t,s)}while(!0);if(pf(),Ae=n,ec.current=r,st!==null)throw Error(H(261));return yt=null,wt=0,dt}function BE(){for(;st!==null;)hx(st)}function qE(){for(;st!==null&&!p_();)hx(st)}function hx(t){var e=px(t.alternate,t,Yt);t.memoizedProps=t.pendingProps,e===null?fx(t):st=e,kf.current=null}function fx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=ME(n,e),n!==null){n.flags&=32767,st=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{dt=6,st=null;return}}else if(n=VE(n,e,Yt),n!==null){st=n;return}if(e=e.sibling,e!==null){st=e;return}st=e=t}while(e!==null);dt===0&&(dt=5)}function cs(t,e,n){var r=De,s=ln.transition;try{ln.transition=null,De=1,HE(t,e,n,r)}finally{ln.transition=s,De=r}return null}function HE(t,e,n,r){do di();while(Nr!==null);if(Ae&6)throw Error(H(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(H(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(T_(t,i),t===yt&&(st=yt=null,wt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ol||(ol=!0,gx(Ll,function(){return di(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=ln.transition,ln.transition=null;var o=De;De=1;var c=Ae;Ae|=4,kf.current=null,FE(t,n),ax(n,t),dE(zd),zl=!!Fd,zd=Fd=null,t.current=n,zE(n),g_(),Ae=c,De=o,ln.transition=i}else t.current=n;if(ol&&(ol=!1,Nr=t,nc=s),i=t.pendingLanes,i===0&&(Dr=null),x_(n.stateNode),Wt(t,nt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(tc)throw tc=!1,t=oh,oh=null,t;return nc&1&&t.tag!==0&&di(),i=t.pendingLanes,i&1?t===ah?jo++:(jo=0,ah=t):jo=0,Zr(),null}function di(){if(Nr!==null){var t=Q0(nc),e=ln.transition,n=De;try{if(ln.transition=null,De=16>t?16:t,Nr===null)var r=!1;else{if(t=Nr,Nr=null,nc=0,Ae&6)throw Error(H(331));var s=Ae;for(Ae|=4,ie=t.current;ie!==null;){var i=ie,o=i.child;if(ie.flags&16){var c=i.deletions;if(c!==null){for(var u=0;u<c.length;u++){var d=c[u];for(ie=d;ie!==null;){var f=ie;switch(f.tag){case 0:case 11:case 15:Ao(8,f,i)}var m=f.child;if(m!==null)m.return=f,ie=m;else for(;ie!==null;){f=ie;var g=f.sibling,T=f.return;if(sx(f),f===d){ie=null;break}if(g!==null){g.return=T,ie=g;break}ie=T}}}var N=i.alternate;if(N!==null){var C=N.child;if(C!==null){N.child=null;do{var P=C.sibling;C.sibling=null,C=P}while(C!==null)}}ie=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,ie=o;else e:for(;ie!==null;){if(i=ie,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Ao(9,i,i.return)}var w=i.sibling;if(w!==null){w.return=i.return,ie=w;break e}ie=i.return}}var _=t.current;for(ie=_;ie!==null;){o=ie;var b=o.child;if(o.subtreeFlags&2064&&b!==null)b.return=o,ie=b;else e:for(o=_;ie!==null;){if(c=ie,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Oc(9,c)}}catch(j){Ze(c,c.return,j)}if(c===o){ie=null;break e}var R=c.sibling;if(R!==null){R.return=c.return,ie=R;break e}ie=c.return}}if(Ae=s,Zr(),jn&&typeof jn.onPostCommitFiberRoot=="function")try{jn.onPostCommitFiberRoot(Nc,t)}catch{}r=!0}return r}finally{De=n,ln.transition=e}}return!1}function Eg(t,e,n){e=_i(n,e),e=Qv(t,e,1),t=Rr(t,e,1),e=Vt(),t!==null&&(ma(t,1,e),Wt(t,e))}function Ze(t,e,n){if(t.tag===3)Eg(t,t,n);else for(;e!==null;){if(e.tag===3){Eg(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dr===null||!Dr.has(r))){t=_i(n,t),t=Gv(e,t,1),e=Rr(e,t,1),t=Vt(),e!==null&&(ma(e,1,t),Wt(e,t));break}}e=e.return}}function WE(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=Vt(),t.pingedLanes|=t.suspendedLanes&n,yt===t&&(wt&n)===n&&(dt===4||dt===3&&(wt&130023424)===wt&&500>nt()-Cf?ps(t,0):Af|=n),Wt(t,e)}function mx(t,e){e===0&&(t.mode&1?(e=Ya,Ya<<=1,!(Ya&130023424)&&(Ya=4194304)):e=1);var n=Vt();t=Xn(t,e),t!==null&&(ma(t,e,n),Wt(t,n))}function QE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),mx(t,n)}function GE(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(H(314))}r!==null&&r.delete(e),mx(t,n)}var px;px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||qt.current)Bt=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Bt=!1,OE(t,e,n);Bt=!!(t.flags&131072)}else Bt=!1,He&&e.flags&1048576&&xv(e,Ql,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;_l(t,e),t=e.pendingProps;var s=vi(e,At.current);ui(e,n),s=Ef(null,e,r,t,s,n);var i=Sf();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Ht(r)?(i=!0,Hl(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,vf(e),s.updater=Dc,e.stateNode=s,s._reactInternals=e,Kd(e,r,t,n),e=Jd(null,e,r,!0,i,n)):(e.tag=0,He&&i&&df(e),Ot(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(_l(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=YE(r),t=fn(r,t),s){case 0:e=Xd(null,e,r,t,n);break e;case 1:e=fg(null,e,r,t,n);break e;case 11:e=dg(null,e,r,t,n);break e;case 14:e=hg(null,e,r,fn(r.type,t),n);break e}throw Error(H(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:fn(r,s),Xd(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:fn(r,s),fg(t,e,r,s,n);case 3:e:{if(Jv(e),t===null)throw Error(H(387));r=e.pendingProps,i=e.memoizedState,s=i.element,Tv(t,e),Yl(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=_i(Error(H(423)),e),e=mg(t,e,r,n,s);break e}else if(r!==s){s=_i(Error(H(424)),e),e=mg(t,e,r,n,s);break e}else for(Jt=Pr(e.stateNode.containerInfo.firstChild),en=e,He=!0,pn=null,n=Ev(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(xi(),r===s){e=Jn(t,e,n);break e}Ot(t,e,r,n)}e=e.child}return e;case 5:return Iv(e),t===null&&Wd(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Ud(r,s)?o=null:i!==null&&Ud(r,i)&&(e.flags|=32),Xv(t,e),Ot(t,e,o,n),e.child;case 6:return t===null&&Wd(e),null;case 13:return Zv(t,e,n);case 4:return xf(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=bi(e,null,r,n):Ot(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:fn(r,s),dg(t,e,r,s,n);case 7:return Ot(t,e,e.pendingProps,n),e.child;case 8:return Ot(t,e,e.pendingProps.children,n),e.child;case 12:return Ot(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,Fe(Gl,r._currentValue),r._currentValue=o,i!==null)if(_n(i.value,o)){if(i.children===s.children&&!qt.current){e=Jn(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var c=i.dependencies;if(c!==null){o=i.child;for(var u=c.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=Qn(-1,n&-n),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var f=d.pending;f===null?u.next=u:(u.next=f.next,f.next=u),d.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Qd(i.return,n,e),c.lanes|=n;break}u=u.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(H(341));o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Qd(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Ot(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,ui(e,n),s=un(s),r=r(s),e.flags|=1,Ot(t,e,r,n),e.child;case 14:return r=e.type,s=fn(r,e.pendingProps),s=fn(r.type,s),hg(t,e,r,s,n);case 15:return Kv(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:fn(r,s),_l(t,e),e.tag=1,Ht(r)?(t=!0,Hl(e)):t=!1,ui(e,n),Wv(e,r,s),Kd(e,r,s,n),Jd(null,e,r,!0,t,n);case 19:return ex(t,e,n);case 22:return Yv(t,e,n)}throw Error(H(156,e.tag))};function gx(t,e){return B0(t,e)}function KE(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function an(t,e,n,r){return new KE(t,e,n,r)}function Df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function YE(t){if(typeof t=="function")return Df(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Jh)return 11;if(t===Zh)return 14}return 2}function Vr(t,e){var n=t.alternate;return n===null?(n=an(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Tl(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Df(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Qs:return gs(n.children,s,i,e);case Xh:o=8,s|=8;break;case xd:return t=an(12,n,e,s|2),t.elementType=xd,t.lanes=i,t;case bd:return t=an(13,n,e,s),t.elementType=bd,t.lanes=i,t;case wd:return t=an(19,n,e,s),t.elementType=wd,t.lanes=i,t;case I0:return Mc(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case S0:o=10;break e;case T0:o=9;break e;case Jh:o=11;break e;case Zh:o=14;break e;case yr:o=16,r=null;break e}throw Error(H(130,t==null?t:typeof t,""))}return e=an(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function gs(t,e,n,r){return t=an(7,t,r,e),t.lanes=n,t}function Mc(t,e,n,r){return t=an(22,t,r,e),t.elementType=I0,t.lanes=n,t.stateNode={isHidden:!1},t}function ed(t,e,n){return t=an(6,t,null,e),t.lanes=n,t}function td(t,e,n){return e=an(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function XE(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ou(0),this.expirationTimes=Ou(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ou(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Of(t,e,n,r,s,i,o,c,u){return t=new XE(t,e,n,c,u),e===1?(e=1,i===!0&&(e|=8)):e=0,i=an(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vf(i),t}function JE(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ws,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function yx(t){if(!t)return Br;t=t._reactInternals;e:{if(Ds(t)!==t||t.tag!==1)throw Error(H(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Ht(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(H(171))}if(t.tag===1){var n=t.type;if(Ht(n))return yv(t,n,e)}return e}function vx(t,e,n,r,s,i,o,c,u){return t=Of(n,r,!0,t,s,i,o,c,u),t.context=yx(null),n=t.current,r=Vt(),s=Or(n),i=Qn(r,s),i.callback=e??null,Rr(n,i,s),t.current.lanes=s,ma(t,s,r),Wt(t,r),t}function Lc(t,e,n,r){var s=e.current,i=Vt(),o=Or(s);return n=yx(n),e.context===null?e.context=n:e.pendingContext=n,e=Qn(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Rr(s,e,o),t!==null&&(vn(t,s,o,i),xl(t,s,o)),o}function sc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Sg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Vf(t,e){Sg(t,e),(t=t.alternate)&&Sg(t,e)}function ZE(){return null}var xx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Mf(t){this._internalRoot=t}Fc.prototype.render=Mf.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(H(409));Lc(t,e,null,null)};Fc.prototype.unmount=Mf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ts(function(){Lc(null,t,null,null)}),e[Yn]=null}};function Fc(t){this._internalRoot=t}Fc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Y0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<xr.length&&e!==0&&e<xr[n].priority;n++);xr.splice(n,0,t),n===0&&J0(t)}};function Lf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function zc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Tg(){}function eS(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=sc(o);i.call(d)}}var o=vx(e,r,t,0,null,!1,!1,"",Tg);return t._reactRootContainer=o,t[Yn]=o.current,Ko(t.nodeType===8?t.parentNode:t),Ts(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var c=r;r=function(){var d=sc(u);c.call(d)}}var u=Of(t,0,!1,null,null,!1,!1,"",Tg);return t._reactRootContainer=u,t[Yn]=u.current,Ko(t.nodeType===8?t.parentNode:t),Ts(function(){Lc(e,u,n,r)}),u}function Uc(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var c=s;s=function(){var u=sc(o);c.call(u)}}Lc(e,o,t,s)}else o=eS(n,e,t,s,r);return sc(o)}G0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=yo(e.pendingLanes);n!==0&&(nf(e,n|1),Wt(e,nt()),!(Ae&6)&&(Ei=nt()+500,Zr()))}break;case 13:Ts(function(){var r=Xn(t,1);if(r!==null){var s=Vt();vn(r,t,1,s)}}),Vf(t,1)}};rf=function(t){if(t.tag===13){var e=Xn(t,134217728);if(e!==null){var n=Vt();vn(e,t,134217728,n)}Vf(t,134217728)}};K0=function(t){if(t.tag===13){var e=Or(t),n=Xn(t,e);if(n!==null){var r=Vt();vn(n,t,e,r)}Vf(t,e)}};Y0=function(){return De};X0=function(t,e){var n=De;try{return De=t,e()}finally{De=n}};jd=function(t,e,n){switch(e){case"input":if(Sd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=jc(r);if(!s)throw Error(H(90));k0(r),Sd(r,s)}}}break;case"textarea":C0(t,n);break;case"select":e=n.value,e!=null&&oi(t,!!n.multiple,e,!1)}};M0=jf;L0=Ts;var tS={usingClientEntryPoint:!1,Events:[ga,Xs,jc,O0,V0,jf]},mo={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},nS={bundleType:mo.bundleType,version:mo.version,rendererPackageName:mo.rendererPackageName,rendererConfig:mo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ir.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=U0(t),t===null?null:t.stateNode},findFiberByHostInstance:mo.findFiberByHostInstance||ZE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Nc=al.inject(nS),jn=al}catch{}}nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tS;nn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lf(e))throw Error(H(200));return JE(t,e,null,n)};nn.createRoot=function(t,e){if(!Lf(t))throw Error(H(299));var n=!1,r="",s=xx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Of(t,1,!1,null,null,n,!1,r,s),t[Yn]=e.current,Ko(t.nodeType===8?t.parentNode:t),new Mf(e)};nn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(H(188)):(t=Object.keys(t).join(","),Error(H(268,t)));return t=U0(e),t=t===null?null:t.stateNode,t};nn.flushSync=function(t){return Ts(t)};nn.hydrate=function(t,e,n){if(!zc(e))throw Error(H(200));return Uc(null,t,e,!0,n)};nn.hydrateRoot=function(t,e,n){if(!Lf(t))throw Error(H(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=xx;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=vx(e,null,t,1,n??null,s,!1,i,o),t[Yn]=e.current,Ko(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Fc(e)};nn.render=function(t,e,n){if(!zc(e))throw Error(H(200));return Uc(null,t,e,!1,n)};nn.unmountComponentAtNode=function(t){if(!zc(t))throw Error(H(40));return t._reactRootContainer?(Ts(function(){Uc(null,null,t,!1,function(){t._reactRootContainer=null,t[Yn]=null})}),!0):!1};nn.unstable_batchedUpdates=jf;nn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!zc(n))throw Error(H(200));if(t==null||t._reactInternals===void 0)throw Error(H(38));return Uc(t,e,n,!1,r)};nn.version="18.3.1-next-f1338f8080-20240426";function bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bx)}catch(t){console.error(t)}}bx(),b0.exports=nn;var rS=b0.exports,wx,Ig=rS;wx=Ig.createRoot,Ig.hydrateRoot;const sS="modulepreload",iS=function(t){return"/"+t},Ng={},si=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(u=>{if(u=iS(u),u in Ng)return;Ng[u]=!0;const d=u.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${f}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":sS,d||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),d)return new Promise((g,T)=>{m.addEventListener("load",g),m.addEventListener("error",()=>T(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return s.then(o=>{for(const c of o||[])c.status==="rejected"&&i(c.reason);return e().catch(i)})};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),Se=(t,e)=>{const n=F.forwardRef(({color:r="currentColor",size:s=24,strokeWidth:i=2,absoluteStrokeWidth:o,className:c="",children:u,...d},f)=>F.createElement("svg",{ref:f,...oS,width:s,height:s,stroke:r,strokeWidth:o?Number(i)*24/Number(s):i,className:["lucide",`lucide-${aS(t)}`,c].join(" "),...d},[...e.map(([m,g])=>F.createElement(m,g)),...Array.isArray(u)?u:[u]]));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Po=Se("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=Se("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=Se("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _x=Se("Award",[["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}],["path",{d:"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11",key:"em7aur"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $c=Se("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bc=Se("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sa=Se("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Se("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=Se("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=Se("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=Se("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qc=Se("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=Se("FileBarChart",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 18v-2",key:"qcmpov"}],["path",{d:"M12 18v-4",key:"q1q25u"}],["path",{d:"M16 18v-6",key:"15y0np"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=Se("FileDown",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=Se("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uh=Se("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=Se("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=Se("LineChart",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"m19 9-5 5-4-4-3 3",key:"2osh9i"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=Se("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=Se("LogIn",[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=Se("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=Se("Pen",[["path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",key:"5qss01"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=Se("PieChart",[["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}],["path",{d:"M22 12A10 10 0 0 0 12 2v10z",key:"1rfc4y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=Se("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=Se("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=Se("Save",[["path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",key:"1owoqh"}],["polyline",{points:"17 21 17 13 7 13 7 21",key:"1md35c"}],["polyline",{points:"7 3 7 8 15 8",key:"8nz8an"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=Se("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hc=Se("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Si=Se("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wr=Se("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ys=Se("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=Se("UserPlus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=Se("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=Se("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=Se("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),TS=()=>{};var kg={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ix=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},IS=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],c=t[n++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Nx={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,c=o?t[s+1]:0,u=s+2<t.length,d=u?t[s+2]:0,f=i>>2,m=(i&3)<<4|c>>4;let g=(c&15)<<2|d>>6,T=d&63;u||(T=64,o||(g=64)),r.push(n[f],n[m],n[g],n[T])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Ix(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):IS(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],c=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const m=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||c==null||d==null||m==null)throw new NS;const g=i<<2|c>>4;if(r.push(g),d!==64){const T=c<<4&240|d>>2;if(r.push(T),m!==64){const N=d<<6&192|m;r.push(N)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class NS extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const kS=function(t){const e=Ix(t);return Nx.encodeByteArray(e,!0)},ic=function(t){return kS(t).replace(/\./g,"")},kx=function(t){try{return Nx.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AS(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CS=()=>AS().__FIREBASE_DEFAULTS__,jS=()=>{if(typeof process>"u"||typeof kg>"u")return;const t=kg.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},PS=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&kx(t[1]);return e&&JSON.parse(e)},Wc=()=>{try{return TS()||CS()||jS()||PS()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Ax=t=>{var e,n;return(n=(e=Wc())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},RS=t=>{const e=Ax(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},Cx=()=>{var t;return(t=Wc())==null?void 0:t.config},jx=t=>{var e;return(e=Wc())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DS{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mi(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Px(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OS(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...t};return[ic(JSON.stringify(n)),ic(JSON.stringify(o)),""].join(".")}const Ro={};function VS(){const t={prod:[],emulator:[]};for(const e of Object.keys(Ro))Ro[e]?t.emulator.push(e):t.prod.push(e);return t}function MS(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Ag=!1;function Rx(t,e){if(typeof window>"u"||typeof document>"u"||!Mi(window.location.host)||Ro[t]===e||Ro[t]||Ag)return;Ro[t]=e;function n(g){return`__firebase__banner__${g}`}const r="__firebase__banner",i=VS().prod.length>0;function o(){const g=document.getElementById(r);g&&g.remove()}function c(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function u(g,T){g.setAttribute("width","24"),g.setAttribute("id",T),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function d(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{Ag=!0,o()},g}function f(g,T){g.setAttribute("id",T),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function m(){const g=MS(r),T=n("text"),N=document.getElementById(T)||document.createElement("span"),C=n("learnmore"),P=document.getElementById(C)||document.createElement("a"),w=n("preprendIcon"),_=document.getElementById(w)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const b=g.element;c(b),f(P,C);const R=d();u(_,w),b.append(_,N,P,R),document.body.appendChild(b)}i?(N.innerText="Preview backend disconnected.",_.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(_.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",T)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",m):m()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ct(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function LS(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ct())}function FS(){var e;const t=(e=Wc())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function zS(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function US(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function $S(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function BS(){const t=Ct();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function qS(){return!FS()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function HS(){try{return typeof indexedDB=="object"}catch{return!1}}function WS(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QS="FirebaseError";class or extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=QS,Object.setPrototypeOf(this,or.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,va.prototype.create)}}class va{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?GS(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new or(s,c,r)}}function GS(t,e){return t.replace(KS,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const KS=/\{\$([^}]+)}/g;function YS(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Is(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(Cg(i)&&Cg(o)){if(!Is(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Cg(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xa(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function XS(t,e){const n=new JS(t,e);return n.subscribe.bind(n)}class JS{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");ZS(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=nd),s.error===void 0&&(s.error=nd),s.complete===void 0&&(s.complete=nd);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function ZS(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function nd(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mt(t){return t&&t._delegate?t._delegate:t}class Ns{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const us="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e2{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new DS;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(n2(e))try{this.getOrInitializeService({instanceIdentifier:us})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=us){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=us){return this.instances.has(e)}getOptions(e=us){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:t2(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=us){return this.component?this.component.multipleInstances?e:us:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function t2(t){return t===us?void 0:t}function n2(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r2{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new e2(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var we;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(we||(we={}));const s2={debug:we.DEBUG,verbose:we.VERBOSE,info:we.INFO,warn:we.WARN,error:we.ERROR,silent:we.SILENT},i2=we.INFO,o2={[we.DEBUG]:"log",[we.VERBOSE]:"log",[we.INFO]:"info",[we.WARN]:"warn",[we.ERROR]:"error"},a2=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=o2[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Ff{constructor(e){this.name=e,this._logLevel=i2,this._logHandler=a2,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in we))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?s2[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,we.DEBUG,...e),this._logHandler(this,we.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,we.VERBOSE,...e),this._logHandler(this,we.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,we.INFO,...e),this._logHandler(this,we.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,we.WARN,...e),this._logHandler(this,we.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,we.ERROR,...e),this._logHandler(this,we.ERROR,...e)}}const l2=(t,e)=>e.some(n=>t instanceof n);let jg,Pg;function c2(){return jg||(jg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function u2(){return Pg||(Pg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Dx=new WeakMap,fh=new WeakMap,Ox=new WeakMap,rd=new WeakMap,zf=new WeakMap;function d2(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Mr(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Dx.set(n,t)}).catch(()=>{}),zf.set(e,t),e}function h2(t){if(fh.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});fh.set(t,e)}let mh={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return fh.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Ox.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Mr(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function f2(t){mh=t(mh)}function m2(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(sd(this),e,...n);return Ox.set(r,e.sort?e.sort():[e]),Mr(r)}:u2().includes(t)?function(...e){return t.apply(sd(this),e),Mr(Dx.get(this))}:function(...e){return Mr(t.apply(sd(this),e))}}function p2(t){return typeof t=="function"?m2(t):(t instanceof IDBTransaction&&h2(t),l2(t,c2())?new Proxy(t,mh):t)}function Mr(t){if(t instanceof IDBRequest)return d2(t);if(rd.has(t))return rd.get(t);const e=p2(t);return e!==t&&(rd.set(t,e),zf.set(e,t)),e}const sd=t=>zf.get(t);function g2(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),c=Mr(o);return r&&o.addEventListener("upgradeneeded",u=>{r(Mr(o.result),u.oldVersion,u.newVersion,Mr(o.transaction),u)}),n&&o.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const y2=["get","getKey","getAll","getAllKeys","count"],v2=["put","add","delete","clear"],id=new Map;function Rg(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(id.get(e))return id.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=v2.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||y2.includes(n)))return;const i=async function(o,...c){const u=this.transaction(o,s?"readwrite":"readonly");let d=u.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[n](...c),s&&u.done]))[0]};return id.set(e,i),i}f2(t=>({...t,get:(e,n,r)=>Rg(e,n)||t.get(e,n,r),has:(e,n)=>!!Rg(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x2{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(b2(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function b2(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const ph="@firebase/app",Dg="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zn=new Ff("@firebase/app"),w2="@firebase/app-compat",_2="@firebase/analytics-compat",E2="@firebase/analytics",S2="@firebase/app-check-compat",T2="@firebase/app-check",I2="@firebase/auth",N2="@firebase/auth-compat",k2="@firebase/database",A2="@firebase/data-connect",C2="@firebase/database-compat",j2="@firebase/functions",P2="@firebase/functions-compat",R2="@firebase/installations",D2="@firebase/installations-compat",O2="@firebase/messaging",V2="@firebase/messaging-compat",M2="@firebase/performance",L2="@firebase/performance-compat",F2="@firebase/remote-config",z2="@firebase/remote-config-compat",U2="@firebase/storage",$2="@firebase/storage-compat",B2="@firebase/firestore",q2="@firebase/ai",H2="@firebase/firestore-compat",W2="firebase",Q2="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gh="[DEFAULT]",G2={[ph]:"fire-core",[w2]:"fire-core-compat",[E2]:"fire-analytics",[_2]:"fire-analytics-compat",[T2]:"fire-app-check",[S2]:"fire-app-check-compat",[I2]:"fire-auth",[N2]:"fire-auth-compat",[k2]:"fire-rtdb",[A2]:"fire-data-connect",[C2]:"fire-rtdb-compat",[j2]:"fire-fn",[P2]:"fire-fn-compat",[R2]:"fire-iid",[D2]:"fire-iid-compat",[O2]:"fire-fcm",[V2]:"fire-fcm-compat",[M2]:"fire-perf",[L2]:"fire-perf-compat",[F2]:"fire-rc",[z2]:"fire-rc-compat",[U2]:"fire-gcs",[$2]:"fire-gcs-compat",[B2]:"fire-fst",[H2]:"fire-fst-compat",[q2]:"fire-vertex","fire-js":"fire-js",[W2]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oc=new Map,K2=new Map,yh=new Map;function Og(t,e){try{t.container.addComponent(e)}catch(n){Zn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ti(t){const e=t.name;if(yh.has(e))return Zn.debug(`There were multiple attempts to register component ${e}.`),!1;yh.set(e,t);for(const n of oc.values())Og(n,t);for(const n of K2.values())Og(n,t);return!0}function Uf(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Cn(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Y2={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Lr=new va("app","Firebase",Y2);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X2{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ns("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Lr.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Li=Q2;function Vx(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:gh,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Lr.create("bad-app-name",{appName:String(s)});if(n||(n=Cx()),!n)throw Lr.create("no-options");const i=oc.get(s);if(i){if(Is(n,i.options)&&Is(r,i.config))return i;throw Lr.create("duplicate-app",{appName:s})}const o=new r2(s);for(const u of yh.values())o.addComponent(u);const c=new X2(n,r,o);return oc.set(s,c),c}function Mx(t=gh){const e=oc.get(t);if(!e&&t===gh&&Cx())return Vx();if(!e)throw Lr.create("no-app",{appName:t});return e}function Fr(t,e,n){let r=G2[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Zn.warn(o.join(" "));return}Ti(new Ns(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J2="firebase-heartbeat-database",Z2=1,ia="firebase-heartbeat-store";let od=null;function Lx(){return od||(od=g2(J2,Z2,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ia)}catch(n){console.warn(n)}}}}).catch(t=>{throw Lr.create("idb-open",{originalErrorMessage:t.message})})),od}async function eT(t){try{const n=(await Lx()).transaction(ia),r=await n.objectStore(ia).get(Fx(t));return await n.done,r}catch(e){if(e instanceof or)Zn.warn(e.message);else{const n=Lr.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Zn.warn(n.message)}}}async function Vg(t,e){try{const r=(await Lx()).transaction(ia,"readwrite");await r.objectStore(ia).put(e,Fx(t)),await r.done}catch(n){if(n instanceof or)Zn.warn(n.message);else{const r=Lr.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Zn.warn(r.message)}}}function Fx(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tT=1024,nT=30;class rT{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new iT(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Mg();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>nT){const o=oT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Zn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Mg(),{heartbeatsToSend:r,unsentEntries:s}=sT(this._heartbeatsCache.heartbeats),i=ic(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return Zn.warn(n),""}}}function Mg(){return new Date().toISOString().substring(0,10)}function sT(t,e=tT){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Lg(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Lg(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class iT{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return HS()?WS().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await eT(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Vg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Vg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Lg(t){return ic(JSON.stringify({version:2,heartbeats:t})).length}function oT(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aT(t){Ti(new Ns("platform-logger",e=>new x2(e),"PRIVATE")),Ti(new Ns("heartbeat",e=>new rT(e),"PRIVATE")),Fr(ph,Dg,t),Fr(ph,Dg,"esm2020"),Fr("fire-js","")}aT("");var lT="firebase",cT="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Fr(lT,cT,"app");var Fg=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var zr,zx;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(v,x){function S(){}S.prototype=x.prototype,v.F=x.prototype,v.prototype=new S,v.prototype.constructor=v,v.D=function(k,A,E){for(var y=Array(arguments.length-2),L=2;L<arguments.length;L++)y[L-2]=arguments[L];return x.prototype[A].apply(k,y)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(v,x,S){S||(S=0);const k=Array(16);if(typeof x=="string")for(var A=0;A<16;++A)k[A]=x.charCodeAt(S++)|x.charCodeAt(S++)<<8|x.charCodeAt(S++)<<16|x.charCodeAt(S++)<<24;else for(A=0;A<16;++A)k[A]=x[S++]|x[S++]<<8|x[S++]<<16|x[S++]<<24;x=v.g[0],S=v.g[1],A=v.g[2];let E=v.g[3],y;y=x+(E^S&(A^E))+k[0]+3614090360&4294967295,x=S+(y<<7&4294967295|y>>>25),y=E+(A^x&(S^A))+k[1]+3905402710&4294967295,E=x+(y<<12&4294967295|y>>>20),y=A+(S^E&(x^S))+k[2]+606105819&4294967295,A=E+(y<<17&4294967295|y>>>15),y=S+(x^A&(E^x))+k[3]+3250441966&4294967295,S=A+(y<<22&4294967295|y>>>10),y=x+(E^S&(A^E))+k[4]+4118548399&4294967295,x=S+(y<<7&4294967295|y>>>25),y=E+(A^x&(S^A))+k[5]+1200080426&4294967295,E=x+(y<<12&4294967295|y>>>20),y=A+(S^E&(x^S))+k[6]+2821735955&4294967295,A=E+(y<<17&4294967295|y>>>15),y=S+(x^A&(E^x))+k[7]+4249261313&4294967295,S=A+(y<<22&4294967295|y>>>10),y=x+(E^S&(A^E))+k[8]+1770035416&4294967295,x=S+(y<<7&4294967295|y>>>25),y=E+(A^x&(S^A))+k[9]+2336552879&4294967295,E=x+(y<<12&4294967295|y>>>20),y=A+(S^E&(x^S))+k[10]+4294925233&4294967295,A=E+(y<<17&4294967295|y>>>15),y=S+(x^A&(E^x))+k[11]+2304563134&4294967295,S=A+(y<<22&4294967295|y>>>10),y=x+(E^S&(A^E))+k[12]+1804603682&4294967295,x=S+(y<<7&4294967295|y>>>25),y=E+(A^x&(S^A))+k[13]+4254626195&4294967295,E=x+(y<<12&4294967295|y>>>20),y=A+(S^E&(x^S))+k[14]+2792965006&4294967295,A=E+(y<<17&4294967295|y>>>15),y=S+(x^A&(E^x))+k[15]+1236535329&4294967295,S=A+(y<<22&4294967295|y>>>10),y=x+(A^E&(S^A))+k[1]+4129170786&4294967295,x=S+(y<<5&4294967295|y>>>27),y=E+(S^A&(x^S))+k[6]+3225465664&4294967295,E=x+(y<<9&4294967295|y>>>23),y=A+(x^S&(E^x))+k[11]+643717713&4294967295,A=E+(y<<14&4294967295|y>>>18),y=S+(E^x&(A^E))+k[0]+3921069994&4294967295,S=A+(y<<20&4294967295|y>>>12),y=x+(A^E&(S^A))+k[5]+3593408605&4294967295,x=S+(y<<5&4294967295|y>>>27),y=E+(S^A&(x^S))+k[10]+38016083&4294967295,E=x+(y<<9&4294967295|y>>>23),y=A+(x^S&(E^x))+k[15]+3634488961&4294967295,A=E+(y<<14&4294967295|y>>>18),y=S+(E^x&(A^E))+k[4]+3889429448&4294967295,S=A+(y<<20&4294967295|y>>>12),y=x+(A^E&(S^A))+k[9]+568446438&4294967295,x=S+(y<<5&4294967295|y>>>27),y=E+(S^A&(x^S))+k[14]+3275163606&4294967295,E=x+(y<<9&4294967295|y>>>23),y=A+(x^S&(E^x))+k[3]+4107603335&4294967295,A=E+(y<<14&4294967295|y>>>18),y=S+(E^x&(A^E))+k[8]+1163531501&4294967295,S=A+(y<<20&4294967295|y>>>12),y=x+(A^E&(S^A))+k[13]+2850285829&4294967295,x=S+(y<<5&4294967295|y>>>27),y=E+(S^A&(x^S))+k[2]+4243563512&4294967295,E=x+(y<<9&4294967295|y>>>23),y=A+(x^S&(E^x))+k[7]+1735328473&4294967295,A=E+(y<<14&4294967295|y>>>18),y=S+(E^x&(A^E))+k[12]+2368359562&4294967295,S=A+(y<<20&4294967295|y>>>12),y=x+(S^A^E)+k[5]+4294588738&4294967295,x=S+(y<<4&4294967295|y>>>28),y=E+(x^S^A)+k[8]+2272392833&4294967295,E=x+(y<<11&4294967295|y>>>21),y=A+(E^x^S)+k[11]+1839030562&4294967295,A=E+(y<<16&4294967295|y>>>16),y=S+(A^E^x)+k[14]+4259657740&4294967295,S=A+(y<<23&4294967295|y>>>9),y=x+(S^A^E)+k[1]+2763975236&4294967295,x=S+(y<<4&4294967295|y>>>28),y=E+(x^S^A)+k[4]+1272893353&4294967295,E=x+(y<<11&4294967295|y>>>21),y=A+(E^x^S)+k[7]+4139469664&4294967295,A=E+(y<<16&4294967295|y>>>16),y=S+(A^E^x)+k[10]+3200236656&4294967295,S=A+(y<<23&4294967295|y>>>9),y=x+(S^A^E)+k[13]+681279174&4294967295,x=S+(y<<4&4294967295|y>>>28),y=E+(x^S^A)+k[0]+3936430074&4294967295,E=x+(y<<11&4294967295|y>>>21),y=A+(E^x^S)+k[3]+3572445317&4294967295,A=E+(y<<16&4294967295|y>>>16),y=S+(A^E^x)+k[6]+76029189&4294967295,S=A+(y<<23&4294967295|y>>>9),y=x+(S^A^E)+k[9]+3654602809&4294967295,x=S+(y<<4&4294967295|y>>>28),y=E+(x^S^A)+k[12]+3873151461&4294967295,E=x+(y<<11&4294967295|y>>>21),y=A+(E^x^S)+k[15]+530742520&4294967295,A=E+(y<<16&4294967295|y>>>16),y=S+(A^E^x)+k[2]+3299628645&4294967295,S=A+(y<<23&4294967295|y>>>9),y=x+(A^(S|~E))+k[0]+4096336452&4294967295,x=S+(y<<6&4294967295|y>>>26),y=E+(S^(x|~A))+k[7]+1126891415&4294967295,E=x+(y<<10&4294967295|y>>>22),y=A+(x^(E|~S))+k[14]+2878612391&4294967295,A=E+(y<<15&4294967295|y>>>17),y=S+(E^(A|~x))+k[5]+4237533241&4294967295,S=A+(y<<21&4294967295|y>>>11),y=x+(A^(S|~E))+k[12]+1700485571&4294967295,x=S+(y<<6&4294967295|y>>>26),y=E+(S^(x|~A))+k[3]+2399980690&4294967295,E=x+(y<<10&4294967295|y>>>22),y=A+(x^(E|~S))+k[10]+4293915773&4294967295,A=E+(y<<15&4294967295|y>>>17),y=S+(E^(A|~x))+k[1]+2240044497&4294967295,S=A+(y<<21&4294967295|y>>>11),y=x+(A^(S|~E))+k[8]+1873313359&4294967295,x=S+(y<<6&4294967295|y>>>26),y=E+(S^(x|~A))+k[15]+4264355552&4294967295,E=x+(y<<10&4294967295|y>>>22),y=A+(x^(E|~S))+k[6]+2734768916&4294967295,A=E+(y<<15&4294967295|y>>>17),y=S+(E^(A|~x))+k[13]+1309151649&4294967295,S=A+(y<<21&4294967295|y>>>11),y=x+(A^(S|~E))+k[4]+4149444226&4294967295,x=S+(y<<6&4294967295|y>>>26),y=E+(S^(x|~A))+k[11]+3174756917&4294967295,E=x+(y<<10&4294967295|y>>>22),y=A+(x^(E|~S))+k[2]+718787259&4294967295,A=E+(y<<15&4294967295|y>>>17),y=S+(E^(A|~x))+k[9]+3951481745&4294967295,v.g[0]=v.g[0]+x&4294967295,v.g[1]=v.g[1]+(A+(y<<21&4294967295|y>>>11))&4294967295,v.g[2]=v.g[2]+A&4294967295,v.g[3]=v.g[3]+E&4294967295}r.prototype.v=function(v,x){x===void 0&&(x=v.length);const S=x-this.blockSize,k=this.C;let A=this.h,E=0;for(;E<x;){if(A==0)for(;E<=S;)s(this,v,E),E+=this.blockSize;if(typeof v=="string"){for(;E<x;)if(k[A++]=v.charCodeAt(E++),A==this.blockSize){s(this,k),A=0;break}}else for(;E<x;)if(k[A++]=v[E++],A==this.blockSize){s(this,k),A=0;break}}this.h=A,this.o+=x},r.prototype.A=function(){var v=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);v[0]=128;for(var x=1;x<v.length-8;++x)v[x]=0;x=this.o*8;for(var S=v.length-8;S<v.length;++S)v[S]=x&255,x/=256;for(this.v(v),v=Array(16),x=0,S=0;S<4;++S)for(let k=0;k<32;k+=8)v[x++]=this.g[S]>>>k&255;return v};function i(v,x){var S=c;return Object.prototype.hasOwnProperty.call(S,v)?S[v]:S[v]=x(v)}function o(v,x){this.h=x;const S=[];let k=!0;for(let A=v.length-1;A>=0;A--){const E=v[A]|0;k&&E==x||(S[A]=E,k=!1)}this.g=S}var c={};function u(v){return-128<=v&&v<128?i(v,function(x){return new o([x|0],x<0?-1:0)}):new o([v|0],v<0?-1:0)}function d(v){if(isNaN(v)||!isFinite(v))return m;if(v<0)return P(d(-v));const x=[];let S=1;for(let k=0;v>=S;k++)x[k]=v/S|0,S*=4294967296;return new o(x,0)}function f(v,x){if(v.length==0)throw Error("number format error: empty string");if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(v.charAt(0)=="-")return P(f(v.substring(1),x));if(v.indexOf("-")>=0)throw Error('number format error: interior "-" character');const S=d(Math.pow(x,8));let k=m;for(let E=0;E<v.length;E+=8){var A=Math.min(8,v.length-E);const y=parseInt(v.substring(E,E+A),x);A<8?(A=d(Math.pow(x,A)),k=k.j(A).add(d(y))):(k=k.j(S),k=k.add(d(y)))}return k}var m=u(0),g=u(1),T=u(16777216);t=o.prototype,t.m=function(){if(C(this))return-P(this).m();let v=0,x=1;for(let S=0;S<this.g.length;S++){const k=this.i(S);v+=(k>=0?k:4294967296+k)*x,x*=4294967296}return v},t.toString=function(v){if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(N(this))return"0";if(C(this))return"-"+P(this).toString(v);const x=d(Math.pow(v,6));var S=this;let k="";for(;;){const A=R(S,x).g;S=w(S,A.j(x));let E=((S.g.length>0?S.g[0]:S.h)>>>0).toString(v);if(S=A,N(S))return E+k;for(;E.length<6;)E="0"+E;k=E+k}},t.i=function(v){return v<0?0:v<this.g.length?this.g[v]:this.h};function N(v){if(v.h!=0)return!1;for(let x=0;x<v.g.length;x++)if(v.g[x]!=0)return!1;return!0}function C(v){return v.h==-1}t.l=function(v){return v=w(this,v),C(v)?-1:N(v)?0:1};function P(v){const x=v.g.length,S=[];for(let k=0;k<x;k++)S[k]=~v.g[k];return new o(S,~v.h).add(g)}t.abs=function(){return C(this)?P(this):this},t.add=function(v){const x=Math.max(this.g.length,v.g.length),S=[];let k=0;for(let A=0;A<=x;A++){let E=k+(this.i(A)&65535)+(v.i(A)&65535),y=(E>>>16)+(this.i(A)>>>16)+(v.i(A)>>>16);k=y>>>16,E&=65535,y&=65535,S[A]=y<<16|E}return new o(S,S[S.length-1]&-2147483648?-1:0)};function w(v,x){return v.add(P(x))}t.j=function(v){if(N(this)||N(v))return m;if(C(this))return C(v)?P(this).j(P(v)):P(P(this).j(v));if(C(v))return P(this.j(P(v)));if(this.l(T)<0&&v.l(T)<0)return d(this.m()*v.m());const x=this.g.length+v.g.length,S=[];for(var k=0;k<2*x;k++)S[k]=0;for(k=0;k<this.g.length;k++)for(let A=0;A<v.g.length;A++){const E=this.i(k)>>>16,y=this.i(k)&65535,L=v.i(A)>>>16,Q=v.i(A)&65535;S[2*k+2*A]+=y*Q,_(S,2*k+2*A),S[2*k+2*A+1]+=E*Q,_(S,2*k+2*A+1),S[2*k+2*A+1]+=y*L,_(S,2*k+2*A+1),S[2*k+2*A+2]+=E*L,_(S,2*k+2*A+2)}for(v=0;v<x;v++)S[v]=S[2*v+1]<<16|S[2*v];for(v=x;v<2*x;v++)S[v]=0;return new o(S,0)};function _(v,x){for(;(v[x]&65535)!=v[x];)v[x+1]+=v[x]>>>16,v[x]&=65535,x++}function b(v,x){this.g=v,this.h=x}function R(v,x){if(N(x))throw Error("division by zero");if(N(v))return new b(m,m);if(C(v))return x=R(P(v),x),new b(P(x.g),P(x.h));if(C(x))return x=R(v,P(x)),new b(P(x.g),x.h);if(v.g.length>30){if(C(v)||C(x))throw Error("slowDivide_ only works with positive integers.");for(var S=g,k=x;k.l(v)<=0;)S=j(S),k=j(k);var A=M(S,1),E=M(k,1);for(k=M(k,2),S=M(S,2);!N(k);){var y=E.add(k);y.l(v)<=0&&(A=A.add(S),E=y),k=M(k,1),S=M(S,1)}return x=w(v,A.j(x)),new b(A,x)}for(A=m;v.l(x)>=0;){for(S=Math.max(1,Math.floor(v.m()/x.m())),k=Math.ceil(Math.log(S)/Math.LN2),k=k<=48?1:Math.pow(2,k-48),E=d(S),y=E.j(x);C(y)||y.l(v)>0;)S-=k,E=d(S),y=E.j(x);N(E)&&(E=g),A=A.add(E),v=w(v,y)}return new b(A,v)}t.B=function(v){return R(this,v).h},t.and=function(v){const x=Math.max(this.g.length,v.g.length),S=[];for(let k=0;k<x;k++)S[k]=this.i(k)&v.i(k);return new o(S,this.h&v.h)},t.or=function(v){const x=Math.max(this.g.length,v.g.length),S=[];for(let k=0;k<x;k++)S[k]=this.i(k)|v.i(k);return new o(S,this.h|v.h)},t.xor=function(v){const x=Math.max(this.g.length,v.g.length),S=[];for(let k=0;k<x;k++)S[k]=this.i(k)^v.i(k);return new o(S,this.h^v.h)};function j(v){const x=v.g.length+1,S=[];for(let k=0;k<x;k++)S[k]=v.i(k)<<1|v.i(k-1)>>>31;return new o(S,v.h)}function M(v,x){const S=x>>5;x%=32;const k=v.g.length-S,A=[];for(let E=0;E<k;E++)A[E]=x>0?v.i(E+S)>>>x|v.i(E+S+1)<<32-x:v.i(E+S);return new o(A,v.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,zx=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,zr=o}).apply(typeof Fg<"u"?Fg:typeof self<"u"?self:typeof window<"u"?window:{});var ll=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ux,xo,$x,Il,vh,Bx,qx,Hx;(function(){var t,e=Object.defineProperty;function n(l){l=[typeof globalThis=="object"&&globalThis,l,typeof window=="object"&&window,typeof self=="object"&&self,typeof ll=="object"&&ll];for(var h=0;h<l.length;++h){var p=l[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=n(this);function s(l,h){if(h)e:{var p=r;l=l.split(".");for(var I=0;I<l.length-1;I++){var D=l[I];if(!(D in p))break e;p=p[D]}l=l[l.length-1],I=p[l],h=h(I),h!=I&&h!=null&&e(p,l,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(l){return l||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(l){return l||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(l){return l||function(h){var p=[],I;for(I in h)Object.prototype.hasOwnProperty.call(h,I)&&p.push([I,h[I]]);return p}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function c(l){var h=typeof l;return h=="object"&&l!=null||h=="function"}function u(l,h,p){return l.call.apply(l.bind,arguments)}function d(l,h,p){return d=u,d.apply(null,arguments)}function f(l,h){var p=Array.prototype.slice.call(arguments,1);return function(){var I=p.slice();return I.push.apply(I,arguments),l.apply(this,I)}}function m(l,h){function p(){}p.prototype=h.prototype,l.Z=h.prototype,l.prototype=new p,l.prototype.constructor=l,l.Ob=function(I,D,V){for(var G=Array(arguments.length-2),ve=2;ve<arguments.length;ve++)G[ve-2]=arguments[ve];return h.prototype[D].apply(I,G)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?l=>l&&AsyncContext.Snapshot.wrap(l):l=>l;function T(l){const h=l.length;if(h>0){const p=Array(h);for(let I=0;I<h;I++)p[I]=l[I];return p}return[]}function N(l,h){for(let I=1;I<arguments.length;I++){const D=arguments[I];var p=typeof D;if(p=p!="object"?p:D?Array.isArray(D)?"array":p:"null",p=="array"||p=="object"&&typeof D.length=="number"){p=l.length||0;const V=D.length||0;l.length=p+V;for(let G=0;G<V;G++)l[p+G]=D[G]}else l.push(D)}}class C{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function P(l){o.setTimeout(()=>{throw l},0)}function w(){var l=v;let h=null;return l.g&&(h=l.g,l.g=l.g.next,l.g||(l.h=null),h.next=null),h}class _{constructor(){this.h=this.g=null}add(h,p){const I=b.get();I.set(h,p),this.h?this.h.next=I:this.g=I,this.h=I}}var b=new C(()=>new R,l=>l.reset());class R{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let j,M=!1,v=new _,x=()=>{const l=Promise.resolve(void 0);j=()=>{l.then(S)}};function S(){for(var l;l=w();){try{l.h.call(l.g)}catch(p){P(p)}var h=b;h.j(l),h.h<100&&(h.h++,l.next=h.g,h.g=l)}M=!1}function k(){this.u=this.u,this.C=this.C}k.prototype.u=!1,k.prototype.dispose=function(){this.u||(this.u=!0,this.N())},k.prototype[Symbol.dispose]=function(){this.dispose()},k.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function A(l,h){this.type=l,this.g=this.target=h,this.defaultPrevented=!1}A.prototype.h=function(){this.defaultPrevented=!0};var E=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var l=!1,h=Object.defineProperty({},"passive",{get:function(){l=!0}});try{const p=()=>{};o.addEventListener("test",p,h),o.removeEventListener("test",p,h)}catch{}return l}();function y(l){return/^[\s\xa0]*$/.test(l)}function L(l,h){A.call(this,l?l.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,l&&this.init(l,h)}m(L,A),L.prototype.init=function(l,h){const p=this.type=l.type,I=l.changedTouches&&l.changedTouches.length?l.changedTouches[0]:null;this.target=l.target||l.srcElement,this.g=h,h=l.relatedTarget,h||(p=="mouseover"?h=l.fromElement:p=="mouseout"&&(h=l.toElement)),this.relatedTarget=h,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=l.clientX!==void 0?l.clientX:l.pageX,this.clientY=l.clientY!==void 0?l.clientY:l.pageY,this.screenX=l.screenX||0,this.screenY=l.screenY||0),this.button=l.button,this.key=l.key||"",this.ctrlKey=l.ctrlKey,this.altKey=l.altKey,this.shiftKey=l.shiftKey,this.metaKey=l.metaKey,this.pointerId=l.pointerId||0,this.pointerType=l.pointerType,this.state=l.state,this.i=l,l.defaultPrevented&&L.Z.h.call(this)},L.prototype.h=function(){L.Z.h.call(this);const l=this.i;l.preventDefault?l.preventDefault():l.returnValue=!1};var Q="closure_listenable_"+(Math.random()*1e6|0),B=0;function ee(l,h,p,I,D){this.listener=l,this.proxy=null,this.src=h,this.type=p,this.capture=!!I,this.ha=D,this.key=++B,this.da=this.fa=!1}function O(l){l.da=!0,l.listener=null,l.proxy=null,l.src=null,l.ha=null}function $(l,h,p){for(const I in l)h.call(p,l[I],I,l)}function q(l,h){for(const p in l)h.call(void 0,l[p],p,l)}function Z(l){const h={};for(const p in l)h[p]=l[p];return h}const K="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function ce(l,h){let p,I;for(let D=1;D<arguments.length;D++){I=arguments[D];for(p in I)l[p]=I[p];for(let V=0;V<K.length;V++)p=K[V],Object.prototype.hasOwnProperty.call(I,p)&&(l[p]=I[p])}}function ne(l){this.src=l,this.g={},this.h=0}ne.prototype.add=function(l,h,p,I,D){const V=l.toString();l=this.g[V],l||(l=this.g[V]=[],this.h++);const G=Y(l,h,I,D);return G>-1?(h=l[G],p||(h.fa=!1)):(h=new ee(h,this.src,V,!!I,D),h.fa=p,l.push(h)),h};function le(l,h){const p=h.type;if(p in l.g){var I=l.g[p],D=Array.prototype.indexOf.call(I,h,void 0),V;(V=D>=0)&&Array.prototype.splice.call(I,D,1),V&&(O(h),l.g[p].length==0&&(delete l.g[p],l.h--))}}function Y(l,h,p,I){for(let D=0;D<l.length;++D){const V=l[D];if(!V.da&&V.listener==h&&V.capture==!!p&&V.ha==I)return D}return-1}var J="closure_lm_"+(Math.random()*1e6|0),xe={};function se(l,h,p,I,D){if(Array.isArray(h)){for(let V=0;V<h.length;V++)se(l,h[V],p,I,D);return null}return p=We(p),l&&l[Q]?l.J(h,p,c(I)?!!I.capture:!!I,D):pe(l,h,p,!1,I,D)}function pe(l,h,p,I,D,V){if(!h)throw Error("Invalid event type");const G=c(D)?!!D.capture:!!D;let ve=qe(l);if(ve||(l[J]=ve=new ne(l)),p=ve.add(h,p,I,G,V),p.proxy)return p;if(I=oe(),p.proxy=I,I.src=l,I.listener=p,l.addEventListener)E||(D=G),D===void 0&&(D=!1),l.addEventListener(h.toString(),I,D);else if(l.attachEvent)l.attachEvent(W(h.toString()),I);else if(l.addListener&&l.removeListener)l.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return p}function oe(){function l(p){return h.call(l.src,l.listener,p)}const h=fe;return l}function jt(l,h,p,I,D){if(Array.isArray(h))for(var V=0;V<h.length;V++)jt(l,h[V],p,I,D);else I=c(I)?!!I.capture:!!I,p=We(p),l&&l[Q]?(l=l.i,V=String(h).toString(),V in l.g&&(h=l.g[V],p=Y(h,p,I,D),p>-1&&(O(h[p]),Array.prototype.splice.call(h,p,1),h.length==0&&(delete l.g[V],l.h--)))):l&&(l=qe(l))&&(h=l.g[h.toString()],l=-1,h&&(l=Y(h,p,I,D)),(p=l>-1?h[l]:null)&&X(p))}function X(l){if(typeof l!="number"&&l&&!l.da){var h=l.src;if(h&&h[Q])le(h.i,l);else{var p=l.type,I=l.proxy;h.removeEventListener?h.removeEventListener(p,I,l.capture):h.detachEvent?h.detachEvent(W(p),I):h.addListener&&h.removeListener&&h.removeListener(I),(p=qe(h))?(le(p,l),p.h==0&&(p.src=null,h[J]=null)):O(l)}}}function W(l){return l in xe?xe[l]:xe[l]="on"+l}function fe(l,h){if(l.da)l=!0;else{h=new L(h,this);const p=l.listener,I=l.ha||l.src;l.fa&&X(l),l=p.call(I,h)}return l}function qe(l){return l=l[J],l instanceof ne?l:null}var ze="__closure_events_fn_"+(Math.random()*1e9>>>0);function We(l){return typeof l=="function"?l:(l[ze]||(l[ze]=function(h){return l.handleEvent(h)}),l[ze])}function Re(){k.call(this),this.i=new ne(this),this.M=this,this.G=null}m(Re,k),Re.prototype[Q]=!0,Re.prototype.removeEventListener=function(l,h,p,I){jt(this,l,h,p,I)};function Te(l,h){var p,I=l.G;if(I)for(p=[];I;I=I.G)p.push(I);if(l=l.M,I=h.type||h,typeof h=="string")h=new A(h,l);else if(h instanceof A)h.target=h.target||l;else{var D=h;h=new A(I,l),ce(h,D)}D=!0;let V,G;if(p)for(G=p.length-1;G>=0;G--)V=h.g=p[G],D=et(V,I,!0,h)&&D;if(V=h.g=l,D=et(V,I,!0,h)&&D,D=et(V,I,!1,h)&&D,p)for(G=0;G<p.length;G++)V=h.g=p[G],D=et(V,I,!1,h)&&D}Re.prototype.N=function(){if(Re.Z.N.call(this),this.i){var l=this.i;for(const h in l.g){const p=l.g[h];for(let I=0;I<p.length;I++)O(p[I]);delete l.g[h],l.h--}}this.G=null},Re.prototype.J=function(l,h,p,I){return this.i.add(String(l),h,!1,p,I)},Re.prototype.K=function(l,h,p,I){return this.i.add(String(l),h,!0,p,I)};function et(l,h,p,I){if(h=l.i.g[String(h)],!h)return!0;h=h.concat();let D=!0;for(let V=0;V<h.length;++V){const G=h[V];if(G&&!G.da&&G.capture==p){const ve=G.listener,ct=G.ha||G.src;G.fa&&le(l.i,G),D=ve.call(ct,I)!==!1&&D}}return D&&!I.defaultPrevented}function Pt(l,h){if(typeof l!="function")if(l&&typeof l.handleEvent=="function")l=d(l.handleEvent,l);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:o.setTimeout(l,h||0)}function Qt(l){l.g=Pt(()=>{l.g=null,l.i&&(l.i=!1,Qt(l))},l.l);const h=l.h;l.h=null,l.m.apply(null,h)}class Ra extends k{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Qt(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ar(l){k.call(this),this.h=l,this.g={}}m(ar,k);var Oe=[];function ke(l){$(l.g,function(h,p){this.g.hasOwnProperty(p)&&X(h)},l),l.g={}}ar.prototype.N=function(){ar.Z.N.call(this),ke(this)},ar.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Qe=o.JSON.stringify,Gt=o.JSON.parse,lr=class{stringify(l){return o.JSON.stringify(l,void 0)}parse(l){return o.JSON.parse(l,void 0)}};function Rt(){}function lt(){}var Hi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function mu(){A.call(this,"d")}m(mu,A);function pu(){A.call(this,"c")}m(pu,A);var rs={},Am=null;function Da(){return Am=Am||new Re}rs.Ia="serverreachability";function Cm(l){A.call(this,rs.Ia,l)}m(Cm,A);function Wi(l){const h=Da();Te(h,new Cm(h))}rs.STAT_EVENT="statevent";function jm(l,h){A.call(this,rs.STAT_EVENT,l),this.stat=h}m(jm,A);function Dt(l){const h=Da();Te(h,new jm(h,l))}rs.Ja="timingevent";function Pm(l,h){A.call(this,rs.Ja,l),this.size=h}m(Pm,A);function Qi(l,h){if(typeof l!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){l()},h)}function Gi(){this.g=!0}Gi.prototype.ua=function(){this.g=!1};function u1(l,h,p,I,D,V){l.info(function(){if(l.g)if(V){var G="",ve=V.split("&");for(let Ve=0;Ve<ve.length;Ve++){var ct=ve[Ve].split("=");if(ct.length>1){const ft=ct[0];ct=ct[1];const Tn=ft.split("_");G=Tn.length>=2&&Tn[1]=="type"?G+(ft+"="+ct+"&"):G+(ft+"=redacted&")}}}else G=null;else G=V;return"XMLHTTP REQ ("+I+") [attempt "+D+"]: "+h+`
`+p+`
`+G})}function d1(l,h,p,I,D,V,G){l.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+D+"]: "+h+`
`+p+`
`+V+" "+G})}function Ls(l,h,p,I){l.info(function(){return"XMLHTTP TEXT ("+h+"): "+f1(l,p)+(I?" "+I:"")})}function h1(l,h){l.info(function(){return"TIMEOUT: "+h})}Gi.prototype.info=function(){};function f1(l,h){if(!l.g)return h;if(!h)return null;try{const V=JSON.parse(h);if(V){for(l=0;l<V.length;l++)if(Array.isArray(V[l])){var p=V[l];if(!(p.length<2)){var I=p[1];if(Array.isArray(I)&&!(I.length<1)){var D=I[0];if(D!="noop"&&D!="stop"&&D!="close")for(let G=1;G<I.length;G++)I[G]=""}}}}return Qe(V)}catch{return h}}var Oa={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Rm={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Dm;function gu(){}m(gu,Rt),gu.prototype.g=function(){return new XMLHttpRequest},Dm=new gu;function Ki(l){return encodeURIComponent(String(l))}function m1(l){var h=1;l=l.split(":");const p=[];for(;h>0&&l.length;)p.push(l.shift()),h--;return l.length&&p.push(l.join(":")),p}function cr(l,h,p,I){this.j=l,this.i=h,this.l=p,this.S=I||1,this.V=new ar(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Om}function Om(){this.i=null,this.g="",this.h=!1}var Vm={},yu={};function vu(l,h,p){l.M=1,l.A=Ma(Sn(h)),l.u=p,l.R=!0,Mm(l,null)}function Mm(l,h){l.F=Date.now(),Va(l),l.B=Sn(l.A);var p=l.B,I=l.S;Array.isArray(I)||(I=[String(I)]),Ym(p.i,"t",I),l.C=0,p=l.j.L,l.h=new Om,l.g=mp(l.j,p?h:null,!l.u),l.P>0&&(l.O=new Ra(d(l.Y,l,l.g),l.P)),h=l.V,p=l.g,I=l.ba;var D="readystatechange";Array.isArray(D)||(D&&(Oe[0]=D.toString()),D=Oe);for(let V=0;V<D.length;V++){const G=se(p,D[V],I||h.handleEvent,!1,h.h||h);if(!G)break;h.g[G.key]=G}h=l.J?Z(l.J):{},l.u?(l.v||(l.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",l.g.ea(l.B,l.v,l.u,h)):(l.v="GET",l.g.ea(l.B,l.v,null,h)),Wi(),u1(l.i,l.v,l.B,l.l,l.S,l.u)}cr.prototype.ba=function(l){l=l.target;const h=this.O;h&&hr(l)==3?h.j():this.Y(l)},cr.prototype.Y=function(l){try{if(l==this.g)e:{const ve=hr(this.g),ct=this.g.ya(),Ve=this.g.ca();if(!(ve<3)&&(ve!=3||this.g&&(this.h.h||this.g.la()||rp(this.g)))){this.K||ve!=4||ct==7||(ct==8||Ve<=0?Wi(3):Wi(2)),xu(this);var h=this.g.ca();this.X=h;var p=p1(this);if(this.o=h==200,d1(this.i,this.v,this.B,this.l,this.S,ve,h),this.o){if(this.U&&!this.L){t:{if(this.g){var I,D=this.g;if((I=D.g?D.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(I)){var V=I;break t}}V=null}if(l=V)Ls(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,bu(this,l);else{this.o=!1,this.m=3,Dt(12),ss(this),Yi(this);break e}}if(this.R){l=!0;let ft;for(;!this.K&&this.C<p.length;)if(ft=g1(this,p),ft==yu){ve==4&&(this.m=4,Dt(14),l=!1),Ls(this.i,this.l,null,"[Incomplete Response]");break}else if(ft==Vm){this.m=4,Dt(15),Ls(this.i,this.l,p,"[Invalid Chunk]"),l=!1;break}else Ls(this.i,this.l,ft,null),bu(this,ft);if(Lm(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ve!=4||p.length!=0||this.h.h||(this.m=1,Dt(16),l=!1),this.o=this.o&&l,!l)Ls(this.i,this.l,p,"[Invalid Chunked Response]"),ss(this),Yi(this);else if(p.length>0&&!this.W){this.W=!0;var G=this.j;G.g==this&&G.aa&&!G.P&&(G.j.info("Great, no buffering proxy detected. Bytes received: "+p.length),ku(G),G.P=!0,Dt(11))}}else Ls(this.i,this.l,p,null),bu(this,p);ve==4&&ss(this),this.o&&!this.K&&(ve==4?up(this.j,this):(this.o=!1,Va(this)))}else C1(this.g),h==400&&p.indexOf("Unknown SID")>0?(this.m=3,Dt(12)):(this.m=0,Dt(13)),ss(this),Yi(this)}}}catch{}finally{}};function p1(l){if(!Lm(l))return l.g.la();const h=rp(l.g);if(h==="")return"";let p="";const I=h.length,D=hr(l.g)==4;if(!l.h.i){if(typeof TextDecoder>"u")return ss(l),Yi(l),"";l.h.i=new o.TextDecoder}for(let V=0;V<I;V++)l.h.h=!0,p+=l.h.i.decode(h[V],{stream:!(D&&V==I-1)});return h.length=0,l.h.g+=p,l.C=0,l.h.g}function Lm(l){return l.g?l.v=="GET"&&l.M!=2&&l.j.Aa:!1}function g1(l,h){var p=l.C,I=h.indexOf(`
`,p);return I==-1?yu:(p=Number(h.substring(p,I)),isNaN(p)?Vm:(I+=1,I+p>h.length?yu:(h=h.slice(I,I+p),l.C=I+p,h)))}cr.prototype.cancel=function(){this.K=!0,ss(this)};function Va(l){l.T=Date.now()+l.H,Fm(l,l.H)}function Fm(l,h){if(l.D!=null)throw Error("WatchDog timer not null");l.D=Qi(d(l.aa,l),h)}function xu(l){l.D&&(o.clearTimeout(l.D),l.D=null)}cr.prototype.aa=function(){this.D=null;const l=Date.now();l-this.T>=0?(h1(this.i,this.B),this.M!=2&&(Wi(),Dt(17)),ss(this),this.m=2,Yi(this)):Fm(this,this.T-l)};function Yi(l){l.j.I==0||l.K||up(l.j,l)}function ss(l){xu(l);var h=l.O;h&&typeof h.dispose=="function"&&h.dispose(),l.O=null,ke(l.V),l.g&&(h=l.g,l.g=null,h.abort(),h.dispose())}function bu(l,h){try{var p=l.j;if(p.I!=0&&(p.g==l||wu(p.h,l))){if(!l.L&&wu(p.h,l)&&p.I==3){try{var I=p.Ba.g.parse(h)}catch{I=null}if(Array.isArray(I)&&I.length==3){var D=I;if(D[0]==0){e:if(!p.v){if(p.g)if(p.g.F+3e3<l.F)$a(p),za(p);else break e;Nu(p),Dt(18)}}else p.xa=D[1],0<p.xa-p.K&&D[2]<37500&&p.F&&p.A==0&&!p.C&&(p.C=Qi(d(p.Va,p),6e3));$m(p.h)<=1&&p.ta&&(p.ta=void 0)}else os(p,11)}else if((l.L||p.g==l)&&$a(p),!y(h))for(D=p.Ba.g.parse(h),h=0;h<D.length;h++){let Ve=D[h];const ft=Ve[0];if(!(ft<=p.K))if(p.K=ft,Ve=Ve[1],p.I==2)if(Ve[0]=="c"){p.M=Ve[1],p.ba=Ve[2];const Tn=Ve[3];Tn!=null&&(p.ka=Tn,p.j.info("VER="+p.ka));const as=Ve[4];as!=null&&(p.za=as,p.j.info("SVER="+p.za));const fr=Ve[5];fr!=null&&typeof fr=="number"&&fr>0&&(I=1.5*fr,p.O=I,p.j.info("backChannelRequestTimeoutMs_="+I)),I=p;const mr=l.g;if(mr){const qa=mr.g?mr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(qa){var V=I.h;V.g||qa.indexOf("spdy")==-1&&qa.indexOf("quic")==-1&&qa.indexOf("h2")==-1||(V.j=V.l,V.g=new Set,V.h&&(_u(V,V.h),V.h=null))}if(I.G){const Au=mr.g?mr.g.getResponseHeader("X-HTTP-Session-Id"):null;Au&&(I.wa=Au,Ue(I.J,I.G,Au))}}p.I=3,p.l&&p.l.ra(),p.aa&&(p.T=Date.now()-l.F,p.j.info("Handshake RTT: "+p.T+"ms")),I=p;var G=l;if(I.na=fp(I,I.L?I.ba:null,I.W),G.L){Bm(I.h,G);var ve=G,ct=I.O;ct&&(ve.H=ct),ve.D&&(xu(ve),Va(ve)),I.g=G}else lp(I);p.i.length>0&&Ua(p)}else Ve[0]!="stop"&&Ve[0]!="close"||os(p,7);else p.I==3&&(Ve[0]=="stop"||Ve[0]=="close"?Ve[0]=="stop"?os(p,7):Iu(p):Ve[0]!="noop"&&p.l&&p.l.qa(Ve),p.A=0)}}Wi(4)}catch{}}var y1=class{constructor(l,h){this.g=l,this.map=h}};function zm(l){this.l=l||10,o.PerformanceNavigationTiming?(l=o.performance.getEntriesByType("navigation"),l=l.length>0&&(l[0].nextHopProtocol=="hq"||l[0].nextHopProtocol=="h2")):l=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=l?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Um(l){return l.h?!0:l.g?l.g.size>=l.j:!1}function $m(l){return l.h?1:l.g?l.g.size:0}function wu(l,h){return l.h?l.h==h:l.g?l.g.has(h):!1}function _u(l,h){l.g?l.g.add(h):l.h=h}function Bm(l,h){l.h&&l.h==h?l.h=null:l.g&&l.g.has(h)&&l.g.delete(h)}zm.prototype.cancel=function(){if(this.i=qm(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const l of this.g.values())l.cancel();this.g.clear()}};function qm(l){if(l.h!=null)return l.i.concat(l.h.G);if(l.g!=null&&l.g.size!==0){let h=l.i;for(const p of l.g.values())h=h.concat(p.G);return h}return T(l.i)}var Hm=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function v1(l,h){if(l){l=l.split("&");for(let p=0;p<l.length;p++){const I=l[p].indexOf("=");let D,V=null;I>=0?(D=l[p].substring(0,I),V=l[p].substring(I+1)):D=l[p],h(D,V?decodeURIComponent(V.replace(/\+/g," ")):"")}}}function ur(l){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;l instanceof ur?(this.l=l.l,Xi(this,l.j),this.o=l.o,this.g=l.g,Ji(this,l.u),this.h=l.h,Eu(this,Xm(l.i)),this.m=l.m):l&&(h=String(l).match(Hm))?(this.l=!1,Xi(this,h[1]||"",!0),this.o=Zi(h[2]||""),this.g=Zi(h[3]||"",!0),Ji(this,h[4]),this.h=Zi(h[5]||"",!0),Eu(this,h[6]||"",!0),this.m=Zi(h[7]||"")):(this.l=!1,this.i=new to(null,this.l))}ur.prototype.toString=function(){const l=[];var h=this.j;h&&l.push(eo(h,Wm,!0),":");var p=this.g;return(p||h=="file")&&(l.push("//"),(h=this.o)&&l.push(eo(h,Wm,!0),"@"),l.push(Ki(p).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.u,p!=null&&l.push(":",String(p))),(p=this.h)&&(this.g&&p.charAt(0)!="/"&&l.push("/"),l.push(eo(p,p.charAt(0)=="/"?w1:b1,!0))),(p=this.i.toString())&&l.push("?",p),(p=this.m)&&l.push("#",eo(p,E1)),l.join("")},ur.prototype.resolve=function(l){const h=Sn(this);let p=!!l.j;p?Xi(h,l.j):p=!!l.o,p?h.o=l.o:p=!!l.g,p?h.g=l.g:p=l.u!=null;var I=l.h;if(p)Ji(h,l.u);else if(p=!!l.h){if(I.charAt(0)!="/")if(this.g&&!this.h)I="/"+I;else{var D=h.h.lastIndexOf("/");D!=-1&&(I=h.h.slice(0,D+1)+I)}if(D=I,D==".."||D==".")I="";else if(D.indexOf("./")!=-1||D.indexOf("/.")!=-1){I=D.lastIndexOf("/",0)==0,D=D.split("/");const V=[];for(let G=0;G<D.length;){const ve=D[G++];ve=="."?I&&G==D.length&&V.push(""):ve==".."?((V.length>1||V.length==1&&V[0]!="")&&V.pop(),I&&G==D.length&&V.push("")):(V.push(ve),I=!0)}I=V.join("/")}else I=D}return p?h.h=I:p=l.i.toString()!=="",p?Eu(h,Xm(l.i)):p=!!l.m,p&&(h.m=l.m),h};function Sn(l){return new ur(l)}function Xi(l,h,p){l.j=p?Zi(h,!0):h,l.j&&(l.j=l.j.replace(/:$/,""))}function Ji(l,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);l.u=h}else l.u=null}function Eu(l,h,p){h instanceof to?(l.i=h,S1(l.i,l.l)):(p||(h=eo(h,_1)),l.i=new to(h,l.l))}function Ue(l,h,p){l.i.set(h,p)}function Ma(l){return Ue(l,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),l}function Zi(l,h){return l?h?decodeURI(l.replace(/%25/g,"%2525")):decodeURIComponent(l):""}function eo(l,h,p){return typeof l=="string"?(l=encodeURI(l).replace(h,x1),p&&(l=l.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l):null}function x1(l){return l=l.charCodeAt(0),"%"+(l>>4&15).toString(16)+(l&15).toString(16)}var Wm=/[#\/\?@]/g,b1=/[#\?:]/g,w1=/[#\?]/g,_1=/[#\?@]/g,E1=/#/g;function to(l,h){this.h=this.g=null,this.i=l||null,this.j=!!h}function is(l){l.g||(l.g=new Map,l.h=0,l.i&&v1(l.i,function(h,p){l.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}t=to.prototype,t.add=function(l,h){is(this),this.i=null,l=Fs(this,l);let p=this.g.get(l);return p||this.g.set(l,p=[]),p.push(h),this.h+=1,this};function Qm(l,h){is(l),h=Fs(l,h),l.g.has(h)&&(l.i=null,l.h-=l.g.get(h).length,l.g.delete(h))}function Gm(l,h){return is(l),h=Fs(l,h),l.g.has(h)}t.forEach=function(l,h){is(this),this.g.forEach(function(p,I){p.forEach(function(D){l.call(h,D,I,this)},this)},this)};function Km(l,h){is(l);let p=[];if(typeof h=="string")Gm(l,h)&&(p=p.concat(l.g.get(Fs(l,h))));else for(l=Array.from(l.g.values()),h=0;h<l.length;h++)p=p.concat(l[h]);return p}t.set=function(l,h){return is(this),this.i=null,l=Fs(this,l),Gm(this,l)&&(this.h-=this.g.get(l).length),this.g.set(l,[h]),this.h+=1,this},t.get=function(l,h){return l?(l=Km(this,l),l.length>0?String(l[0]):h):h};function Ym(l,h,p){Qm(l,h),p.length>0&&(l.i=null,l.g.set(Fs(l,h),T(p)),l.h+=p.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const l=[],h=Array.from(this.g.keys());for(let I=0;I<h.length;I++){var p=h[I];const D=Ki(p);p=Km(this,p);for(let V=0;V<p.length;V++){let G=D;p[V]!==""&&(G+="="+Ki(p[V])),l.push(G)}}return this.i=l.join("&")};function Xm(l){const h=new to;return h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),h}function Fs(l,h){return h=String(h),l.j&&(h=h.toLowerCase()),h}function S1(l,h){h&&!l.j&&(is(l),l.i=null,l.g.forEach(function(p,I){const D=I.toLowerCase();I!=D&&(Qm(this,I),Ym(this,D,p))},l)),l.j=h}function T1(l,h){const p=new Gi;if(o.Image){const I=new Image;I.onload=f(dr,p,"TestLoadImage: loaded",!0,h,I),I.onerror=f(dr,p,"TestLoadImage: error",!1,h,I),I.onabort=f(dr,p,"TestLoadImage: abort",!1,h,I),I.ontimeout=f(dr,p,"TestLoadImage: timeout",!1,h,I),o.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=l}else h(!1)}function I1(l,h){const p=new Gi,I=new AbortController,D=setTimeout(()=>{I.abort(),dr(p,"TestPingServer: timeout",!1,h)},1e4);fetch(l,{signal:I.signal}).then(V=>{clearTimeout(D),V.ok?dr(p,"TestPingServer: ok",!0,h):dr(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(D),dr(p,"TestPingServer: error",!1,h)})}function dr(l,h,p,I,D){try{D&&(D.onload=null,D.onerror=null,D.onabort=null,D.ontimeout=null),I(p)}catch{}}function N1(){this.g=new lr}function Su(l){this.i=l.Sb||null,this.h=l.ab||!1}m(Su,Rt),Su.prototype.g=function(){return new La(this.i,this.h)};function La(l,h){Re.call(this),this.H=l,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}m(La,Re),t=La.prototype,t.open=function(l,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=l,this.D=h,this.readyState=1,ro(this)},t.send=function(l){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};l&&(h.body=l),(this.H||o).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,no(this)),this.readyState=0},t.Pa=function(l){if(this.g&&(this.l=l,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=l.headers,this.readyState=2,ro(this)),this.g&&(this.readyState=3,ro(this),this.g)))if(this.responseType==="arraybuffer")l.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in l){if(this.j=l.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Jm(this)}else l.text().then(this.Oa.bind(this),this.ga.bind(this))};function Jm(l){l.j.read().then(l.Ma.bind(l)).catch(l.ga.bind(l))}t.Ma=function(l){if(this.g){if(this.o&&l.value)this.response.push(l.value);else if(!this.o){var h=l.value?l.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!l.done}))&&(this.response=this.responseText+=h)}l.done?no(this):ro(this),this.readyState==3&&Jm(this)}},t.Oa=function(l){this.g&&(this.response=this.responseText=l,no(this))},t.Na=function(l){this.g&&(this.response=l,no(this))},t.ga=function(){this.g&&no(this)};function no(l){l.readyState=4,l.l=null,l.j=null,l.B=null,ro(l)}t.setRequestHeader=function(l,h){this.A.append(l,h)},t.getResponseHeader=function(l){return this.h&&this.h.get(l.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const l=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,l.push(p[0]+": "+p[1]),p=h.next();return l.join(`\r
`)};function ro(l){l.onreadystatechange&&l.onreadystatechange.call(l)}Object.defineProperty(La.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(l){this.m=l?"include":"same-origin"}});function Zm(l){let h="";return $(l,function(p,I){h+=I,h+=":",h+=p,h+=`\r
`}),h}function Tu(l,h,p){e:{for(I in p){var I=!1;break e}I=!0}I||(p=Zm(p),typeof l=="string"?p!=null&&Ki(p):Ue(l,h,p))}function Je(l){Re.call(this),this.headers=new Map,this.L=l||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}m(Je,Re);var k1=/^https?$/i,A1=["POST","PUT"];t=Je.prototype,t.Fa=function(l){this.H=l},t.ea=function(l,h,p,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+l);h=h?h.toUpperCase():"GET",this.D=l,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Dm.g(),this.g.onreadystatechange=g(d(this.Ca,this));try{this.B=!0,this.g.open(h,String(l),!0),this.B=!1}catch(V){ep(this,V);return}if(l=p||"",p=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var D in I)p.set(D,I[D]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(const V of I.keys())p.set(V,I.get(V));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(p.keys()).find(V=>V.toLowerCase()=="content-type"),D=o.FormData&&l instanceof o.FormData,!(Array.prototype.indexOf.call(A1,h,void 0)>=0)||I||D||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[V,G]of p)this.g.setRequestHeader(V,G);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(l),this.v=!1}catch(V){ep(this,V)}};function ep(l,h){l.h=!1,l.g&&(l.j=!0,l.g.abort(),l.j=!1),l.l=h,l.o=5,tp(l),Fa(l)}function tp(l){l.A||(l.A=!0,Te(l,"complete"),Te(l,"error"))}t.abort=function(l){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=l||7,Te(this,"complete"),Te(this,"abort"),Fa(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Fa(this,!0)),Je.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?np(this):this.Xa())},t.Xa=function(){np(this)};function np(l){if(l.h&&typeof i<"u"){if(l.v&&hr(l)==4)setTimeout(l.Ca.bind(l),0);else if(Te(l,"readystatechange"),hr(l)==4){l.h=!1;try{const V=l.ca();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var I;if(I=V===0){let G=String(l.D).match(Hm)[1]||null;!G&&o.self&&o.self.location&&(G=o.self.location.protocol.slice(0,-1)),I=!k1.test(G?G.toLowerCase():"")}p=I}if(p)Te(l,"complete"),Te(l,"success");else{l.o=6;try{var D=hr(l)>2?l.g.statusText:""}catch{D=""}l.l=D+" ["+l.ca()+"]",tp(l)}}finally{Fa(l)}}}}function Fa(l,h){if(l.g){l.m&&(clearTimeout(l.m),l.m=null);const p=l.g;l.g=null,h||Te(l,"ready");try{p.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function hr(l){return l.g?l.g.readyState:0}t.ca=function(){try{return hr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(l){if(this.g){var h=this.g.responseText;return l&&h.indexOf(l)==0&&(h=h.substring(l.length)),Gt(h)}};function rp(l){try{if(!l.g)return null;if("response"in l.g)return l.g.response;switch(l.F){case"":case"text":return l.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in l.g)return l.g.mozResponseArrayBuffer}return null}catch{return null}}function C1(l){const h={};l=(l.g&&hr(l)>=2&&l.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<l.length;I++){if(y(l[I]))continue;var p=m1(l[I]);const D=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const V=h[D]||[];h[D]=V,V.push(p)}q(h,function(I){return I.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function so(l,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[l]||h}function sp(l){this.za=0,this.i=[],this.j=new Gi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=so("failFast",!1,l),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=so("baseRetryDelayMs",5e3,l),this.Za=so("retryDelaySeedMs",1e4,l),this.Ta=so("forwardChannelMaxRetries",2,l),this.va=so("forwardChannelRequestTimeoutMs",2e4,l),this.ma=l&&l.xmlHttpFactory||void 0,this.Ua=l&&l.Rb||void 0,this.Aa=l&&l.useFetchStreams||!1,this.O=void 0,this.L=l&&l.supportsCrossDomainXhr||!1,this.M="",this.h=new zm(l&&l.concurrentRequestLimit),this.Ba=new N1,this.S=l&&l.fastHandshake||!1,this.R=l&&l.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=l&&l.Pb||!1,l&&l.ua&&this.j.ua(),l&&l.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&l&&l.detectBufferingProxy||!1,this.ia=void 0,l&&l.longPollingTimeout&&l.longPollingTimeout>0&&(this.ia=l.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=sp.prototype,t.ka=8,t.I=1,t.connect=function(l,h,p,I){Dt(0),this.W=l,this.H=h||{},p&&I!==void 0&&(this.H.OSID=p,this.H.OAID=I),this.F=this.X,this.J=fp(this,null,this.W),Ua(this)};function Iu(l){if(ip(l),l.I==3){var h=l.V++,p=Sn(l.J);if(Ue(p,"SID",l.M),Ue(p,"RID",h),Ue(p,"TYPE","terminate"),io(l,p),h=new cr(l,l.j,h),h.M=2,h.A=Ma(Sn(p)),p=!1,o.navigator&&o.navigator.sendBeacon)try{p=o.navigator.sendBeacon(h.A.toString(),"")}catch{}!p&&o.Image&&(new Image().src=h.A,p=!0),p||(h.g=mp(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Va(h)}hp(l)}function za(l){l.g&&(ku(l),l.g.cancel(),l.g=null)}function ip(l){za(l),l.v&&(o.clearTimeout(l.v),l.v=null),$a(l),l.h.cancel(),l.m&&(typeof l.m=="number"&&o.clearTimeout(l.m),l.m=null)}function Ua(l){if(!Um(l.h)&&!l.m){l.m=!0;var h=l.Ea;j||x(),M||(j(),M=!0),v.add(h,l),l.D=0}}function j1(l,h){return $m(l.h)>=l.h.j-(l.m?1:0)?!1:l.m?(l.i=h.G.concat(l.i),!0):l.I==1||l.I==2||l.D>=(l.Sa?0:l.Ta)?!1:(l.m=Qi(d(l.Ea,l,h),dp(l,l.D)),l.D++,!0)}t.Ea=function(l){if(this.m)if(this.m=null,this.I==1){if(!l){this.V=Math.floor(Math.random()*1e5),l=this.V++;const D=new cr(this,this.j,l);let V=this.o;if(this.U&&(V?(V=Z(V),ce(V,this.U)):V=this.U),this.u!==null||this.R||(D.J=V,V=null),this.S)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var I=this.i[p];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(h+=I,h>4096){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=ap(this,D,h),p=Sn(this.J),Ue(p,"RID",l),Ue(p,"CVER",22),this.G&&Ue(p,"X-HTTP-Session-Id",this.G),io(this,p),V&&(this.R?h="headers="+Ki(Zm(V))+"&"+h:this.u&&Tu(p,this.u,V)),_u(this.h,D),this.Ra&&Ue(p,"TYPE","init"),this.S?(Ue(p,"$req",h),Ue(p,"SID","null"),D.U=!0,vu(D,p,null)):vu(D,p,h),this.I=2}}else this.I==3&&(l?op(this,l):this.i.length==0||Um(this.h)||op(this))};function op(l,h){var p;h?p=h.l:p=l.V++;const I=Sn(l.J);Ue(I,"SID",l.M),Ue(I,"RID",p),Ue(I,"AID",l.K),io(l,I),l.u&&l.o&&Tu(I,l.u,l.o),p=new cr(l,l.j,p,l.D+1),l.u===null&&(p.J=l.o),h&&(l.i=h.G.concat(l.i)),h=ap(l,p,1e3),p.H=Math.round(l.va*.5)+Math.round(l.va*.5*Math.random()),_u(l.h,p),vu(p,I,h)}function io(l,h){l.H&&$(l.H,function(p,I){Ue(h,I,p)}),l.l&&$({},function(p,I){Ue(h,I,p)})}function ap(l,h,p){p=Math.min(l.i.length,p);const I=l.l?d(l.l.Ka,l.l,l):null;e:{var D=l.i;let ve=-1;for(;;){const ct=["count="+p];ve==-1?p>0?(ve=D[0].g,ct.push("ofs="+ve)):ve=0:ct.push("ofs="+ve);let Ve=!0;for(let ft=0;ft<p;ft++){var V=D[ft].g;const Tn=D[ft].map;if(V-=ve,V<0)ve=Math.max(0,D[ft].g-100),Ve=!1;else try{V="req"+V+"_"||"";try{var G=Tn instanceof Map?Tn:Object.entries(Tn);for(const[as,fr]of G){let mr=fr;c(fr)&&(mr=Qe(fr)),ct.push(V+as+"="+encodeURIComponent(mr))}}catch(as){throw ct.push(V+"type="+encodeURIComponent("_badmap")),as}}catch{I&&I(Tn)}}if(Ve){G=ct.join("&");break e}}G=void 0}return l=l.i.splice(0,p),h.G=l,G}function lp(l){if(!l.g&&!l.v){l.Y=1;var h=l.Da;j||x(),M||(j(),M=!0),v.add(h,l),l.A=0}}function Nu(l){return l.g||l.v||l.A>=3?!1:(l.Y++,l.v=Qi(d(l.Da,l),dp(l,l.A)),l.A++,!0)}t.Da=function(){if(this.v=null,cp(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var l=4*this.T;this.j.info("BP detection timer enabled: "+l),this.B=Qi(d(this.Wa,this),l)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Dt(10),za(this),cp(this))};function ku(l){l.B!=null&&(o.clearTimeout(l.B),l.B=null)}function cp(l){l.g=new cr(l,l.j,"rpc",l.Y),l.u===null&&(l.g.J=l.o),l.g.P=0;var h=Sn(l.na);Ue(h,"RID","rpc"),Ue(h,"SID",l.M),Ue(h,"AID",l.K),Ue(h,"CI",l.F?"0":"1"),!l.F&&l.ia&&Ue(h,"TO",l.ia),Ue(h,"TYPE","xmlhttp"),io(l,h),l.u&&l.o&&Tu(h,l.u,l.o),l.O&&(l.g.H=l.O);var p=l.g;l=l.ba,p.M=1,p.A=Ma(Sn(h)),p.u=null,p.R=!0,Mm(p,l)}t.Va=function(){this.C!=null&&(this.C=null,za(this),Nu(this),Dt(19))};function $a(l){l.C!=null&&(o.clearTimeout(l.C),l.C=null)}function up(l,h){var p=null;if(l.g==h){$a(l),ku(l),l.g=null;var I=2}else if(wu(l.h,h))p=h.G,Bm(l.h,h),I=1;else return;if(l.I!=0){if(h.o)if(I==1){p=h.u?h.u.length:0,h=Date.now()-h.F;var D=l.D;I=Da(),Te(I,new Pm(I,p)),Ua(l)}else lp(l);else if(D=h.m,D==3||D==0&&h.X>0||!(I==1&&j1(l,h)||I==2&&Nu(l)))switch(p&&p.length>0&&(h=l.h,h.i=h.i.concat(p)),D){case 1:os(l,5);break;case 4:os(l,10);break;case 3:os(l,6);break;default:os(l,2)}}}function dp(l,h){let p=l.Qa+Math.floor(Math.random()*l.Za);return l.isActive()||(p*=2),p*h}function os(l,h){if(l.j.info("Error code "+h),h==2){var p=d(l.bb,l),I=l.Ua;const D=!I;I=new ur(I||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Xi(I,"https"),Ma(I),D?T1(I.toString(),p):I1(I.toString(),p)}else Dt(2);l.I=0,l.l&&l.l.pa(h),hp(l),ip(l)}t.bb=function(l){l?(this.j.info("Successfully pinged google.com"),Dt(2)):(this.j.info("Failed to ping google.com"),Dt(1))};function hp(l){if(l.I=0,l.ja=[],l.l){const h=qm(l.h);(h.length!=0||l.i.length!=0)&&(N(l.ja,h),N(l.ja,l.i),l.h.i.length=0,T(l.i),l.i.length=0),l.l.oa()}}function fp(l,h,p){var I=p instanceof ur?Sn(p):new ur(p);if(I.g!="")h&&(I.g=h+"."+I.g),Ji(I,I.u);else{var D=o.location;I=D.protocol,h=h?h+"."+D.hostname:D.hostname,D=+D.port;const V=new ur(null);I&&Xi(V,I),h&&(V.g=h),D&&Ji(V,D),p&&(V.h=p),I=V}return p=l.G,h=l.wa,p&&h&&Ue(I,p,h),Ue(I,"VER",l.ka),io(l,I),I}function mp(l,h,p){if(h&&!l.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=l.Aa&&!l.ma?new Je(new Su({ab:p})):new Je(l.ma),h.Fa(l.L),h}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function pp(){}t=pp.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Ba(){}Ba.prototype.g=function(l,h){return new Kt(l,h)};function Kt(l,h){Re.call(this),this.g=new sp(h),this.l=l,this.h=h&&h.messageUrlParams||null,l=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(l?l["X-Client-Protocol"]="webchannel":l={"X-Client-Protocol":"webchannel"}),this.g.o=l,l=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(l?l["X-WebChannel-Content-Type"]=h.messageContentType:l={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(l?l["X-WebChannel-Client-Profile"]=h.sa:l={"X-WebChannel-Client-Profile":h.sa}),this.g.U=l,(l=h&&h.Qb)&&!y(l)&&(this.g.u=l),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!y(h)&&(this.g.G=h,l=this.h,l!==null&&h in l&&(l=this.h,h in l&&delete l[h])),this.j=new zs(this)}m(Kt,Re),Kt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Kt.prototype.close=function(){Iu(this.g)},Kt.prototype.o=function(l){var h=this.g;if(typeof l=="string"){var p={};p.__data__=l,l=p}else this.v&&(p={},p.__data__=Qe(l),l=p);h.i.push(new y1(h.Ya++,l)),h.I==3&&Ua(h)},Kt.prototype.N=function(){this.g.l=null,delete this.j,Iu(this.g),delete this.g,Kt.Z.N.call(this)};function gp(l){mu.call(this),l.__headers__&&(this.headers=l.__headers__,this.statusCode=l.__status__,delete l.__headers__,delete l.__status__);var h=l.__sm__;if(h){e:{for(const p in h){l=p;break e}l=void 0}(this.i=l)&&(l=this.i,h=h!==null&&l in h?h[l]:void 0),this.data=h}else this.data=l}m(gp,mu);function yp(){pu.call(this),this.status=1}m(yp,pu);function zs(l){this.g=l}m(zs,pp),zs.prototype.ra=function(){Te(this.g,"a")},zs.prototype.qa=function(l){Te(this.g,new gp(l))},zs.prototype.pa=function(l){Te(this.g,new yp)},zs.prototype.oa=function(){Te(this.g,"b")},Ba.prototype.createWebChannel=Ba.prototype.g,Kt.prototype.send=Kt.prototype.o,Kt.prototype.open=Kt.prototype.m,Kt.prototype.close=Kt.prototype.close,Hx=function(){return new Ba},qx=function(){return Da()},Bx=rs,vh={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Oa.NO_ERROR=0,Oa.TIMEOUT=8,Oa.HTTP_ERROR=6,Il=Oa,Rm.COMPLETE="complete",$x=Rm,lt.EventType=Hi,Hi.OPEN="a",Hi.CLOSE="b",Hi.ERROR="c",Hi.MESSAGE="d",Re.prototype.listen=Re.prototype.J,xo=lt,Je.prototype.listenOnce=Je.prototype.K,Je.prototype.getLastError=Je.prototype.Ha,Je.prototype.getLastErrorCode=Je.prototype.ya,Je.prototype.getStatus=Je.prototype.ca,Je.prototype.getResponseJson=Je.prototype.La,Je.prototype.getResponseText=Je.prototype.la,Je.prototype.send=Je.prototype.ea,Je.prototype.setWithCredentials=Je.prototype.Fa,Ux=Je}).apply(typeof ll<"u"?ll:typeof self<"u"?self:typeof window<"u"?window:{});const zg="@firebase/firestore",Ug="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}It.UNAUTHENTICATED=new It(null),It.GOOGLE_CREDENTIALS=new It("google-credentials-uid"),It.FIRST_PARTY=new It("first-party-uid"),It.MOCK_USER=new It("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fi="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ks=new Ff("@firebase/firestore");function $s(){return ks.logLevel}function re(t,...e){if(ks.logLevel<=we.DEBUG){const n=e.map($f);ks.debug(`Firestore (${Fi}): ${t}`,...n)}}function er(t,...e){if(ks.logLevel<=we.ERROR){const n=e.map($f);ks.error(`Firestore (${Fi}): ${t}`,...n)}}function As(t,...e){if(ks.logLevel<=we.WARN){const n=e.map($f);ks.warn(`Firestore (${Fi}): ${t}`,...n)}}function $f(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ue(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Wx(t,r,n)}function Wx(t,e,n){let r=`FIRESTORE (${Fi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw er(r),new Error(r)}function Pe(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Wx(e,s,r)}function ye(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class te extends or{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qx{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Gx{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(It.UNAUTHENTICATED))}shutdown(){}}class uT{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class dT{constructor(e){this.t=e,this.currentUser=It.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){Pe(this.o===void 0,42304);let r=this.i;const s=u=>this.i!==r?(r=this.i,n(u)):Promise.resolve();let i=new Ur;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ur,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{re("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?c(u):(re("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ur)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(re("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Pe(typeof r.accessToken=="string",31837,{l:r}),new Qx(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return Pe(e===null||typeof e=="string",2055,{h:e}),new It(e)}}class hT{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=It.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class fT{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new hT(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(It.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class $g{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class mT{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Cn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){Pe(this.o===void 0,3512);const r=i=>{i.error!=null&&re("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,re("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{re("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):re("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new $g(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(Pe(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new $g(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pT(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qc{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=pT(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function _e(t,e){return t<e?-1:t>e?1:0}function xh(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return ad(s)===ad(i)?_e(s,i):ad(s)?1:-1}return _e(t.length,e.length)}const gT=55296,yT=57343;function ad(t){const e=t.charCodeAt(0);return e>=gT&&e<=yT}function Ii(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bg="__name__";class kn{constructor(e,n,r){n===void 0?n=0:n>e.length&&ue(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ue(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return kn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof kn?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=kn.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return _e(e.length,n.length)}static compareSegments(e,n){const r=kn.isNumericId(e),s=kn.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?kn.extractNumericId(e).compare(kn.extractNumericId(n)):xh(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return zr.fromString(e.substring(4,e.length-2))}}class Me extends kn{construct(e,n,r){return new Me(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new te(z.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Me(n)}static emptyPath(){return new Me([])}}const vT=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class gt extends kn{construct(e,n,r){return new gt(e,n,r)}static isValidIdentifier(e){return vT.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),gt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Bg}static keyField(){return new gt([Bg])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new te(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new te(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new te(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new te(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new gt(n)}static emptyPath(){return new gt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ae{constructor(e){this.path=e}static fromPath(e){return new ae(Me.fromString(e))}static fromName(e){return new ae(Me.fromString(e).popFirst(5))}static empty(){return new ae(Me.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Me.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Me.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ae(new Me(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kx(t,e,n){if(!n)throw new te(z.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function Yx(t,e,n,r){if(e===!0&&r===!0)throw new te(z.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function qg(t){if(!ae.isDocumentKey(t))throw new te(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Hg(t){if(ae.isDocumentKey(t))throw new te(z.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Xx(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Gc(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ue(12329,{type:typeof t})}function qr(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new te(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Gc(t);throw new te(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ot(t,e){const n={typeString:t};return e&&(n.value=e),n}function ba(t,e){if(!Xx(t))throw new te(z.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new te(z.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wg=-62135596800,Qg=1e6;class Le{static now(){return Le.fromMillis(Date.now())}static fromDate(e){return Le.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Qg);return new Le(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new te(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new te(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Wg)throw new te(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new te(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Qg}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Le._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ba(e,Le._jsonSchema))return new Le(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Wg;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Le._jsonSchemaVersion="firestore/timestamp/1.0",Le._jsonSchema={type:ot("string",Le._jsonSchemaVersion),seconds:ot("number"),nanoseconds:ot("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class me{static fromTimestamp(e){return new me(e)}static min(){return new me(new Le(0,0))}static max(){return new me(new Le(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oa=-1;function xT(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=me.fromTimestamp(r===1e9?new Le(n+1,0):new Le(n,r));return new Hr(s,ae.empty(),e)}function bT(t){return new Hr(t.readTime,t.key,oa)}class Hr{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Hr(me.min(),ae.empty(),oa)}static max(){return new Hr(me.max(),ae.empty(),oa)}}function wT(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ae.comparator(t.documentKey,e.documentKey),n!==0?n:_e(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _T="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class ET{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zi(t){if(t.code!==z.FAILED_PRECONDITION||t.message!==_T)throw t;re("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ue(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new U((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof U?n:U.resolve(n)}catch(n){return U.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):U.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):U.reject(n)}static resolve(e){return new U((n,r)=>{n(e)})}static reject(e){return new U((n,r)=>{r(e)})}static waitFor(e){return new U((n,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&n()},u=>r(u))}),o=!0,i===s&&n()})}static or(e){let n=U.resolve(!1);for(const r of e)n=n.next(s=>s?U.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new U((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let u=0;u<i;u++){const d=u;n(e[d]).next(f=>{o[d]=f,++c,c===i&&r(o)},f=>s(f))}})}static doWhile(e,n){return new U((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}function ST(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Ui(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kc{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Kc.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bf=-1;function Yc(t){return t==null}function ac(t){return t===0&&1/t==-1/0}function TT(t){return typeof t=="number"&&Number.isInteger(t)&&!ac(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jx="";function IT(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=Gg(e)),e=NT(t.get(n),e);return Gg(e)}function NT(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case Jx:n+="";break;default:n+=i}}return n}function Gg(t){return t+Jx+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kg(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ts(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Zx(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xe{constructor(e,n){this.comparator=e,this.root=n||bt.EMPTY}insert(e,n){return new Xe(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,bt.BLACK,null,null))}remove(e){return new Xe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,bt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new cl(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new cl(this.root,e,this.comparator,!1)}getReverseIterator(){return new cl(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new cl(this.root,e,this.comparator,!0)}}class cl{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class bt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??bt.RED,this.left=s??bt.EMPTY,this.right=i??bt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new bt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return bt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return bt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,bt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,bt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ue(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ue(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ue(27949);return e+(this.isRed()?0:1)}}bt.EMPTY=null,bt.RED=!0,bt.BLACK=!1;bt.EMPTY=new class{constructor(){this.size=0}get key(){throw ue(57766)}get value(){throw ue(16141)}get color(){throw ue(16727)}get left(){throw ue(29726)}get right(){throw ue(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new bt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ht{constructor(e){this.comparator=e,this.data=new Xe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Yg(this.data.getIterator())}getIteratorFrom(e){return new Yg(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof ht)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new ht(this.comparator);return n.data=e,n}}class Yg{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zt{constructor(e){this.fields=e,e.sort(gt.comparator)}static empty(){return new Zt([])}unionWith(e){let n=new ht(gt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new Zt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Ii(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new eb("Invalid base64 string: "+i):i}}(e);return new vt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new vt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}vt.EMPTY_BYTE_STRING=new vt("");const kT=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Wr(t){if(Pe(!!t,39018),typeof t=="string"){let e=0;const n=kT.exec(t);if(Pe(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:tt(t.seconds),nanos:tt(t.nanos)}}function tt(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Qr(t){return typeof t=="string"?vt.fromBase64String(t):vt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tb="server_timestamp",nb="__type__",rb="__previous_value__",sb="__local_write_time__";function qf(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[nb])==null?void 0:r.stringValue)===tb}function Xc(t){const e=t.mapValue.fields[rb];return qf(e)?Xc(e):e}function aa(t){const e=Wr(t.mapValue.fields[sb].timestampValue);return new Le(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AT{constructor(e,n,r,s,i,o,c,u,d,f){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=f}}const lc="(default)";class Ni{constructor(e,n){this.projectId=e,this.database=n||lc}static empty(){return new Ni("","")}get isDefaultDatabase(){return this.database===lc}isEqual(e){return e instanceof Ni&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ib="__type__",ob="__max__",ul={mapValue:{fields:{__type__:{stringValue:ob}}}},ab="__vector__",cc="value";function Gr(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?qf(t)?4:jT(t)?9007199254740991:CT(t)?10:11:ue(28295,{value:t})}function Ln(t,e){if(t===e)return!0;const n=Gr(t);if(n!==Gr(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return aa(t).isEqual(aa(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=Wr(s.timestampValue),c=Wr(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return Qr(s.bytesValue).isEqual(Qr(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return tt(s.geoPointValue.latitude)===tt(i.geoPointValue.latitude)&&tt(s.geoPointValue.longitude)===tt(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return tt(s.integerValue)===tt(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=tt(s.doubleValue),c=tt(i.doubleValue);return o===c?ac(o)===ac(c):isNaN(o)&&isNaN(c)}return!1}(t,e);case 9:return Ii(t.arrayValue.values||[],e.arrayValue.values||[],Ln);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Kg(o)!==Kg(c))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(c[u]===void 0||!Ln(o[u],c[u])))return!1;return!0}(t,e);default:return ue(52216,{left:t})}}function la(t,e){return(t.values||[]).find(n=>Ln(n,e))!==void 0}function ki(t,e){if(t===e)return 0;const n=Gr(t),r=Gr(e);if(n!==r)return _e(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return _e(t.booleanValue,e.booleanValue);case 2:return function(i,o){const c=tt(i.integerValue||i.doubleValue),u=tt(o.integerValue||o.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(t,e);case 3:return Xg(t.timestampValue,e.timestampValue);case 4:return Xg(aa(t),aa(e));case 5:return xh(t.stringValue,e.stringValue);case 6:return function(i,o){const c=Qr(i),u=Qr(o);return c.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const c=i.split("/"),u=o.split("/");for(let d=0;d<c.length&&d<u.length;d++){const f=_e(c[d],u[d]);if(f!==0)return f}return _e(c.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const c=_e(tt(i.latitude),tt(o.latitude));return c!==0?c:_e(tt(i.longitude),tt(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Jg(t.arrayValue,e.arrayValue);case 10:return function(i,o){var g,T,N,C;const c=i.fields||{},u=o.fields||{},d=(g=c[cc])==null?void 0:g.arrayValue,f=(T=u[cc])==null?void 0:T.arrayValue,m=_e(((N=d==null?void 0:d.values)==null?void 0:N.length)||0,((C=f==null?void 0:f.values)==null?void 0:C.length)||0);return m!==0?m:Jg(d,f)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===ul.mapValue&&o===ul.mapValue)return 0;if(i===ul.mapValue)return 1;if(o===ul.mapValue)return-1;const c=i.fields||{},u=Object.keys(c),d=o.fields||{},f=Object.keys(d);u.sort(),f.sort();for(let m=0;m<u.length&&m<f.length;++m){const g=xh(u[m],f[m]);if(g!==0)return g;const T=ki(c[u[m]],d[f[m]]);if(T!==0)return T}return _e(u.length,f.length)}(t.mapValue,e.mapValue);default:throw ue(23264,{he:n})}}function Xg(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return _e(t,e);const n=Wr(t),r=Wr(e),s=_e(n.seconds,r.seconds);return s!==0?s:_e(n.nanos,r.nanos)}function Jg(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=ki(n[s],r[s]);if(i)return i}return _e(n.length,r.length)}function Ai(t){return bh(t)}function bh(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=Wr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return Qr(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ae.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=bh(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${bh(n.fields[o])}`;return s+"}"}(t.mapValue):ue(61005,{value:t})}function Nl(t){switch(Gr(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Xc(t);return e?16+Nl(e):16;case 5:return 2*t.stringValue.length;case 6:return Qr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+Nl(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return ts(r.fields,(i,o)=>{s+=i.length+Nl(o)}),s}(t.mapValue);default:throw ue(13486,{value:t})}}function Zg(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function wh(t){return!!t&&"integerValue"in t}function Hf(t){return!!t&&"arrayValue"in t}function ey(t){return!!t&&"nullValue"in t}function ty(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function kl(t){return!!t&&"mapValue"in t}function CT(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[ib])==null?void 0:r.stringValue)===ab}function Do(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return ts(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Do(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Do(t.arrayValue.values[n]);return e}return{...t}}function jT(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===ob}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $t{constructor(e){this.value=e}static empty(){return new $t({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!kl(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Do(n)}setAll(e){let n=gt.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!n.isImmediateParentOf(c)){const u=this.getFieldsMap(n);this.applyChanges(u,r,s),r={},s=[],n=c.popLast()}o?r[c.lastSegment()]=Do(o):s.push(c.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());kl(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Ln(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];kl(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){ts(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new $t(Do(this.value))}}function lb(t){const e=[];return ts(t.fields,(n,r)=>{const s=new gt([n]);if(kl(r)){const i=lb(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new Zt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt{constructor(e,n,r,s,i,o,c){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new kt(e,0,me.min(),me.min(),me.min(),$t.empty(),0)}static newFoundDocument(e,n,r,s){return new kt(e,1,n,me.min(),r,s,0)}static newNoDocument(e,n){return new kt(e,2,n,me.min(),me.min(),$t.empty(),0)}static newUnknownDocument(e,n){return new kt(e,3,n,me.min(),me.min(),$t.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(me.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=$t.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=$t.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=me.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof kt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new kt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uc{constructor(e,n){this.position=e,this.inclusive=n}}function ny(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=ae.comparator(ae.fromName(o.referenceValue),n.key):r=ki(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function ry(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Ln(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dc{constructor(e,n="asc"){this.field=e,this.dir=n}}function PT(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cb{}class it extends cb{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new DT(e,n,r):n==="array-contains"?new MT(e,r):n==="in"?new LT(e,r):n==="not-in"?new FT(e,r):n==="array-contains-any"?new zT(e,r):new it(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new OT(e,r):new VT(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(ki(n,this.value)):n!==null&&Gr(this.value)===Gr(n)&&this.matchesComparison(ki(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ue(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class En extends cb{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new En(e,n)}matches(e){return ub(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function ub(t){return t.op==="and"}function db(t){return RT(t)&&ub(t)}function RT(t){for(const e of t.filters)if(e instanceof En)return!1;return!0}function _h(t){if(t instanceof it)return t.field.canonicalString()+t.op.toString()+Ai(t.value);if(db(t))return t.filters.map(e=>_h(e)).join(",");{const e=t.filters.map(n=>_h(n)).join(",");return`${t.op}(${e})`}}function hb(t,e){return t instanceof it?function(r,s){return s instanceof it&&r.op===s.op&&r.field.isEqual(s.field)&&Ln(r.value,s.value)}(t,e):t instanceof En?function(r,s){return s instanceof En&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&hb(o,s.filters[c]),!0):!1}(t,e):void ue(19439)}function fb(t){return t instanceof it?function(n){return`${n.field.canonicalString()} ${n.op} ${Ai(n.value)}`}(t):t instanceof En?function(n){return n.op.toString()+" {"+n.getFilters().map(fb).join(" ,")+"}"}(t):"Filter"}class DT extends it{constructor(e,n,r){super(e,n,r),this.key=ae.fromName(r.referenceValue)}matches(e){const n=ae.comparator(e.key,this.key);return this.matchesComparison(n)}}class OT extends it{constructor(e,n){super(e,"in",n),this.keys=mb("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class VT extends it{constructor(e,n){super(e,"not-in",n),this.keys=mb("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function mb(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ae.fromName(r.referenceValue))}class MT extends it{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Hf(n)&&la(n.arrayValue,this.value)}}class LT extends it{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&la(this.value.arrayValue,n)}}class FT extends it{constructor(e,n){super(e,"not-in",n)}matches(e){if(la(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!la(this.value.arrayValue,n)}}class zT extends it{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Hf(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>la(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UT{constructor(e,n=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.Te=null}}function sy(t,e=null,n=[],r=[],s=null,i=null,o=null){return new UT(t,e,n,r,s,i,o)}function Wf(t){const e=ye(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>_h(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Yc(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ai(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ai(r)).join(",")),e.Te=n}return e.Te}function Qf(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!PT(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!hb(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!ry(t.startAt,e.startAt)&&ry(t.endAt,e.endAt)}function Eh(t){return ae.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wa{constructor(e,n=null,r=[],s=[],i=null,o="F",c=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function $T(t,e,n,r,s,i,o,c){return new wa(t,e,n,r,s,i,o,c)}function pb(t){return new wa(t)}function iy(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function gb(t){return t.collectionGroup!==null}function Oo(t){const e=ye(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new ht(gt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new dc(i,r))}),n.has(gt.keyField().canonicalString())||e.Ie.push(new dc(gt.keyField(),r))}return e.Ie}function Rn(t){const e=ye(t);return e.Ee||(e.Ee=BT(e,Oo(t))),e.Ee}function BT(t,e){if(t.limitType==="F")return sy(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new dc(s.field,i)});const n=t.endAt?new uc(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new uc(t.startAt.position,t.startAt.inclusive):null;return sy(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Sh(t,e){const n=t.filters.concat([e]);return new wa(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function Th(t,e,n){return new wa(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Jc(t,e){return Qf(Rn(t),Rn(e))&&t.limitType===e.limitType}function yb(t){return`${Wf(Rn(t))}|lt:${t.limitType}`}function Bs(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>fb(s)).join(", ")}]`),Yc(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ai(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ai(s)).join(",")),`Target(${r})`}(Rn(t))}; limitType=${t.limitType})`}function Zc(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ae.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of Oo(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,c,u){const d=ny(o,c,u);return o.inclusive?d<=0:d<0}(r.startAt,Oo(r),s)||r.endAt&&!function(o,c,u){const d=ny(o,c,u);return o.inclusive?d>=0:d>0}(r.endAt,Oo(r),s))}(t,e)}function qT(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function vb(t){return(e,n)=>{let r=!1;for(const s of Oo(t)){const i=HT(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function HT(t,e,n){const r=t.field.isKeyField()?ae.comparator(e.key,n.key):function(i,o,c){const u=o.data.field(i),d=c.data.field(i);return u!==null&&d!==null?ki(u,d):ue(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ue(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Os{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ts(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Zx(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WT=new Xe(ae.comparator);function tr(){return WT}const xb=new Xe(ae.comparator);function bo(...t){let e=xb;for(const n of t)e=e.insert(n.key,n);return e}function bb(t){let e=xb;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function ms(){return Vo()}function wb(){return Vo()}function Vo(){return new Os(t=>t.toString(),(t,e)=>t.isEqual(e))}const QT=new Xe(ae.comparator),GT=new ht(ae.comparator);function Ee(...t){let e=GT;for(const n of t)e=e.add(n);return e}const KT=new ht(_e);function YT(){return KT}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gf(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ac(e)?"-0":e}}function _b(t){return{integerValue:""+t}}function XT(t,e){return TT(e)?_b(e):Gf(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eu{constructor(){this._=void 0}}function JT(t,e,n){return t instanceof ca?function(s,i){const o={fields:{[nb]:{stringValue:tb},[sb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&qf(i)&&(i=Xc(i)),i&&(o.fields[rb]=i),{mapValue:o}}(n,e):t instanceof ua?Sb(t,e):t instanceof da?Tb(t,e):function(s,i){const o=Eb(s,i),c=oy(o)+oy(s.Ae);return wh(o)&&wh(s.Ae)?_b(c):Gf(s.serializer,c)}(t,e)}function ZT(t,e,n){return t instanceof ua?Sb(t,e):t instanceof da?Tb(t,e):n}function Eb(t,e){return t instanceof hc?function(r){return wh(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class ca extends eu{}class ua extends eu{constructor(e){super(),this.elements=e}}function Sb(t,e){const n=Ib(e);for(const r of t.elements)n.some(s=>Ln(s,r))||n.push(r);return{arrayValue:{values:n}}}class da extends eu{constructor(e){super(),this.elements=e}}function Tb(t,e){let n=Ib(e);for(const r of t.elements)n=n.filter(s=>!Ln(s,r));return{arrayValue:{values:n}}}class hc extends eu{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function oy(t){return tt(t.integerValue||t.doubleValue)}function Ib(t){return Hf(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eI{constructor(e,n){this.field=e,this.transform=n}}function tI(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof ua&&s instanceof ua||r instanceof da&&s instanceof da?Ii(r.elements,s.elements,Ln):r instanceof hc&&s instanceof hc?Ln(r.Ae,s.Ae):r instanceof ca&&s instanceof ca}(t.transform,e.transform)}class nI{constructor(e,n){this.version=e,this.transformResults=n}}class xn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new xn}static exists(e){return new xn(void 0,e)}static updateTime(e){return new xn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Al(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class tu{}function Nb(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Kf(t.key,xn.none()):new _a(t.key,t.data,xn.none());{const n=t.data,r=$t.empty();let s=new ht(gt.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new ns(t.key,r,new Zt(s.toArray()),xn.none())}}function rI(t,e,n){t instanceof _a?function(s,i,o){const c=s.value.clone(),u=ly(s.fieldTransforms,i,o.transformResults);c.setAll(u),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):t instanceof ns?function(s,i,o){if(!Al(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=ly(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(kb(s)),u.setAll(c),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Mo(t,e,n,r){return t instanceof _a?function(i,o,c,u){if(!Al(i.precondition,o))return c;const d=i.value.clone(),f=cy(i.fieldTransforms,u,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof ns?function(i,o,c,u){if(!Al(i.precondition,o))return c;const d=cy(i.fieldTransforms,u,o),f=o.data;return f.setAll(kb(i)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(m=>m.field))}(t,e,n,r):function(i,o,c){return Al(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(t,e,n)}function sI(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=Eb(r.transform,s||null);i!=null&&(n===null&&(n=$t.empty()),n.set(r.field,i))}return n||null}function ay(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ii(r,s,(i,o)=>tI(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class _a extends tu{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class ns extends tu{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function kb(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function ly(t,e,n){const r=new Map;Pe(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,ZT(o,c,n[s]))}return r}function cy(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,JT(i,o,e))}return r}class Kf extends tu{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class iI extends tu{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oI{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&rI(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Mo(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Mo(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=wb();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=n.has(s.key)?null:c;const u=Nb(o,c);u!==null&&r.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(me.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ee())}isEqual(e){return this.batchId===e.batchId&&Ii(this.mutations,e.mutations,(n,r)=>ay(n,r))&&Ii(this.baseMutations,e.baseMutations,(n,r)=>ay(n,r))}}class Yf{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){Pe(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return QT}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Yf(e,n,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aI{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lI{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rt,Ie;function cI(t){switch(t){case z.OK:return ue(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return ue(15467,{code:t})}}function Ab(t){if(t===void 0)return er("GRPC error has no .code"),z.UNKNOWN;switch(t){case rt.OK:return z.OK;case rt.CANCELLED:return z.CANCELLED;case rt.UNKNOWN:return z.UNKNOWN;case rt.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case rt.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case rt.INTERNAL:return z.INTERNAL;case rt.UNAVAILABLE:return z.UNAVAILABLE;case rt.UNAUTHENTICATED:return z.UNAUTHENTICATED;case rt.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case rt.NOT_FOUND:return z.NOT_FOUND;case rt.ALREADY_EXISTS:return z.ALREADY_EXISTS;case rt.PERMISSION_DENIED:return z.PERMISSION_DENIED;case rt.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case rt.ABORTED:return z.ABORTED;case rt.OUT_OF_RANGE:return z.OUT_OF_RANGE;case rt.UNIMPLEMENTED:return z.UNIMPLEMENTED;case rt.DATA_LOSS:return z.DATA_LOSS;default:return ue(39323,{code:t})}}(Ie=rt||(rt={}))[Ie.OK=0]="OK",Ie[Ie.CANCELLED=1]="CANCELLED",Ie[Ie.UNKNOWN=2]="UNKNOWN",Ie[Ie.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ie[Ie.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ie[Ie.NOT_FOUND=5]="NOT_FOUND",Ie[Ie.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ie[Ie.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ie[Ie.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ie[Ie.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ie[Ie.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ie[Ie.ABORTED=10]="ABORTED",Ie[Ie.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ie[Ie.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ie[Ie.INTERNAL=13]="INTERNAL",Ie[Ie.UNAVAILABLE=14]="UNAVAILABLE",Ie[Ie.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uI(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dI=new zr([4294967295,4294967295],0);function uy(t){const e=uI().encode(t),n=new zx;return n.update(e),new Uint8Array(n.digest())}function dy(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new zr([n,r],0),new zr([s,i],0)]}class Xf{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new wo(`Invalid padding: ${n}`);if(r<0)throw new wo(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new wo(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new wo(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=zr.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(zr.fromNumber(r)));return s.compare(dI)===1&&(s=new zr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=uy(e),[r,s]=dy(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Xf(i,s,n);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.ge===0)return;const n=uy(e),[r,s]=dy(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class wo extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Ea.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new nu(me.min(),s,new Xe(_e),tr(),Ee())}}class Ea{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Ea(r,n,Ee(),Ee(),Ee())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cl{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class Cb{constructor(e,n){this.targetId=e,this.Ce=n}}class jb{constructor(e,n,r=vt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class hy{constructor(){this.ve=0,this.Fe=fy(),this.Me=vt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ee(),n=Ee(),r=Ee();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ue(38017,{changeType:i})}}),new Ea(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=fy()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,Pe(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class hI{constructor(e){this.Ge=e,this.ze=new Map,this.je=tr(),this.Je=dl(),this.He=dl(),this.Ye=new Xe(_e)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:ue(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(Eh(i))if(r===0){const o=new ae(i.path);this.et(n,o,kt.newNoDocument(o,me.min()))}else Pe(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const c=this.ut(e),u=c?this.ct(c,e,o):1;if(u!==0){this.it(n);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,c;try{o=Qr(r).toUint8Array()}catch(u){if(u instanceof eb)return As("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Xf(o,s,i)}catch(u){return As(u instanceof wo?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const c=this.ot(o);if(c){if(i.current&&Eh(c.target)){const u=new ae(c.target.path);this.It(u).has(o)||this.Et(o,u)||this.et(o,u,kt.newNoDocument(u,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ee();this.He.forEach((i,o)=>{let c=!0;o.forEachWhile(u=>{const d=this.ot(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new nu(e,n,this.Ye,this.je,r);return this.je=tr(),this.Je=dl(),this.He=dl(),this.Ye=new Xe(_e),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new hy,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new ht(_e),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new ht(_e),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||re("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new hy),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function dl(){return new Xe(ae.comparator)}function fy(){return new Xe(ae.comparator)}const fI={asc:"ASCENDING",desc:"DESCENDING"},mI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},pI={and:"AND",or:"OR"};class gI{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Ih(t,e){return t.useProto3Json||Yc(e)?e:{value:e}}function fc(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Pb(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function yI(t,e){return fc(t,e.toTimestamp())}function Dn(t){return Pe(!!t,49232),me.fromTimestamp(function(n){const r=Wr(n);return new Le(r.seconds,r.nanos)}(t))}function Jf(t,e){return Nh(t,e).canonicalString()}function Nh(t,e){const n=function(s){return new Me(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function Rb(t){const e=Me.fromString(t);return Pe(Lb(e),10190,{key:e.toString()}),e}function kh(t,e){return Jf(t.databaseId,e.path)}function ld(t,e){const n=Rb(e);if(n.get(1)!==t.databaseId.projectId)throw new te(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new te(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ae(Ob(n))}function Db(t,e){return Jf(t.databaseId,e)}function vI(t){const e=Rb(t);return e.length===4?Me.emptyPath():Ob(e)}function Ah(t){return new Me(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function Ob(t){return Pe(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function my(t,e,n){return{name:kh(t,e),fields:n.value.mapValue.fields}}function xI(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ue(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,f){return d.useProto3Json?(Pe(f===void 0||typeof f=="string",58123),vt.fromBase64String(f||"")):(Pe(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),vt.fromUint8Array(f||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(d){const f=d.code===void 0?z.UNKNOWN:Ab(d.code);return new te(f,d.message||"")}(o);n=new jb(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=ld(t,r.document.name),i=Dn(r.document.updateTime),o=r.document.createTime?Dn(r.document.createTime):me.min(),c=new $t({mapValue:{fields:r.document.fields}}),u=kt.newFoundDocument(s,i,o,c),d=r.targetIds||[],f=r.removedTargetIds||[];n=new Cl(d,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=ld(t,r.document),i=r.readTime?Dn(r.readTime):me.min(),o=kt.newNoDocument(s,i),c=r.removedTargetIds||[];n=new Cl([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=ld(t,r.document),i=r.removedTargetIds||[];n=new Cl([],i,s,null)}else{if(!("filter"in e))return ue(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new lI(s,i),c=r.targetId;n=new Cb(c,o)}}return n}function bI(t,e){let n;if(e instanceof _a)n={update:my(t,e.key,e.value)};else if(e instanceof Kf)n={delete:kh(t,e.key)};else if(e instanceof ns)n={update:my(t,e.key,e.data),updateMask:AI(e.fieldMask)};else{if(!(e instanceof iI))return ue(16599,{Vt:e.type});n={verify:kh(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const c=o.transform;if(c instanceof ca)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof ua)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof da)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof hc)return{fieldPath:o.field.canonicalString(),increment:c.Ae};throw ue(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:yI(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ue(27497)}(t,e.precondition)),n}function wI(t,e){return t&&t.length>0?(Pe(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Dn(s.updateTime):Dn(i);return o.isEqual(me.min())&&(o=Dn(i)),new nI(o,s.transformResults||[])}(n,e))):[]}function _I(t,e){return{documents:[Db(t,e.path)]}}function EI(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=Db(t,s);const i=function(d){if(d.length!==0)return Mb(En.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(f=>function(g){return{field:qs(g.field),direction:II(g.dir)}}(f))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const c=Ih(t,e.limit);return c!==null&&(n.structuredQuery.limit=c),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function SI(t){let e=vI(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){Pe(r===1,65062);const f=n.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];n.where&&(i=function(m){const g=Vb(m);return g instanceof En&&db(g)?g.getFilters():[g]}(n.where));let o=[];n.orderBy&&(o=function(m){return m.map(g=>function(N){return new dc(Hs(N.field),function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(N.direction))}(g))}(n.orderBy));let c=null;n.limit&&(c=function(m){let g;return g=typeof m=="object"?m.value:m,Yc(g)?null:g}(n.limit));let u=null;n.startAt&&(u=function(m){const g=!!m.before,T=m.values||[];return new uc(T,g)}(n.startAt));let d=null;return n.endAt&&(d=function(m){const g=!m.before,T=m.values||[];return new uc(T,g)}(n.endAt)),$T(e,s,o,i,c,"F",u,d)}function TI(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ue(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function Vb(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Hs(n.unaryFilter.field);return it.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Hs(n.unaryFilter.field);return it.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Hs(n.unaryFilter.field);return it.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Hs(n.unaryFilter.field);return it.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ue(61313);default:return ue(60726)}}(t):t.fieldFilter!==void 0?function(n){return it.create(Hs(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ue(58110);default:return ue(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return En.create(n.compositeFilter.filters.map(r=>Vb(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ue(1026)}}(n.compositeFilter.op))}(t):ue(30097,{filter:t})}function II(t){return fI[t]}function NI(t){return mI[t]}function kI(t){return pI[t]}function qs(t){return{fieldPath:t.canonicalString()}}function Hs(t){return gt.fromServerFormat(t.fieldPath)}function Mb(t){return t instanceof it?function(n){if(n.op==="=="){if(ty(n.value))return{unaryFilter:{field:qs(n.field),op:"IS_NAN"}};if(ey(n.value))return{unaryFilter:{field:qs(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(ty(n.value))return{unaryFilter:{field:qs(n.field),op:"IS_NOT_NAN"}};if(ey(n.value))return{unaryFilter:{field:qs(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:qs(n.field),op:NI(n.op),value:n.value}}}(t):t instanceof En?function(n){const r=n.getFilters().map(s=>Mb(s));return r.length===1?r[0]:{compositeFilter:{op:kI(n.op),filters:r}}}(t):ue(54877,{filter:t})}function AI(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function Lb(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(e,n,r,s,i=me.min(),o=me.min(),c=vt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new kr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new kr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new kr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new kr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CI{constructor(e){this.yt=e}}function jI(t){const e=SI({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Th(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PI{constructor(){this.Cn=new RI}addToCollectionParentIndex(e,n){return this.Cn.add(n),U.resolve()}getCollectionParents(e,n){return U.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return U.resolve()}deleteFieldIndex(e,n){return U.resolve()}deleteAllFieldIndexes(e){return U.resolve()}createTargetIndexes(e,n){return U.resolve()}getDocumentsMatchingTarget(e,n){return U.resolve(null)}getIndexType(e,n){return U.resolve(0)}getFieldIndexes(e,n){return U.resolve([])}getNextCollectionGroupToUpdate(e){return U.resolve(null)}getMinOffset(e,n){return U.resolve(Hr.min())}getMinOffsetFromCollectionGroup(e,n){return U.resolve(Hr.min())}updateCollectionGroup(e,n,r){return U.resolve()}updateIndexEntries(e,n){return U.resolve()}}class RI{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new ht(Me.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new ht(Me.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const py={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Fb=41943040;class zt{static withCacheSize(e){return new zt(e,zt.DEFAULT_COLLECTION_PERCENTILE,zt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zt.DEFAULT_COLLECTION_PERCENTILE=10,zt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,zt.DEFAULT=new zt(Fb,zt.DEFAULT_COLLECTION_PERCENTILE,zt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),zt.DISABLED=new zt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ci{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Ci(0)}static cr(){return new Ci(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gy="LruGarbageCollector",DI=1048576;function yy([t,e],[n,r]){const s=_e(t,n);return s===0?_e(e,r):s}class OI{constructor(e){this.Ir=e,this.buffer=new ht(yy),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();yy(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class VI{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){re(gy,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Ui(n)?re(gy,"Ignoring IndexedDB error during garbage collection: ",n):await zi(n)}await this.Vr(3e5)})}}class MI{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return U.resolve(Kc.ce);const r=new OI(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(re("LruGarbageCollector","Garbage collection skipped; disabled"),U.resolve(py)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(re("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),py):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,c,u,d;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(m=>(m>this.params.maximumSequenceNumbersToCollect?(re("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${m}`),s=this.params.maximumSequenceNumbersToCollect):s=m,o=Date.now(),this.nthSequenceNumber(e,s))).next(m=>(r=m,c=Date.now(),this.removeTargets(e,r,n))).next(m=>(i=m,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(m=>(d=Date.now(),$s()<=we.DEBUG&&re("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${s} in `+(c-o)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${m} documents in `+(d-u)+`ms
Total Duration: ${d-f}ms`),U.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:m})))}}function LI(t,e){return new MI(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FI{constructor(){this.changes=new Os(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,kt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?U.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zI{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UI{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Mo(r.mutation,s,Zt.empty(),Le.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ee()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ee()){const s=ms();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=bo();return i.forEach((c,u)=>{o=o.insert(c,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=ms();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ee()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{n.set(o,c)})})}computeViews(e,n,r,s){let i=tr();const o=Vo(),c=function(){return Vo()}();return n.forEach((u,d)=>{const f=r.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof ns)?i=i.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),Mo(f.mutation,d,f.mutation.getFieldMask(),Le.now())):o.set(d.key,Zt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((d,f)=>o.set(d,f)),n.forEach((d,f)=>c.set(d,new zI(f,o.get(d)??null))),c))}recalculateAndSaveOverlays(e,n){const r=Vo();let s=new Xe((o,c)=>o-c),i=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const c of o)c.keys().forEach(u=>{const d=n.get(u);if(d===null)return;let f=r.get(u)||Zt.empty();f=c.applyToLocalView(d,f),r.set(u,f);const m=(s.get(c.batchId)||Ee()).add(u);s=s.insert(c.batchId,m)})}).next(()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const u=c.getNext(),d=u.key,f=u.value,m=wb();f.forEach(g=>{if(!i.has(g)){const T=Nb(n.get(g),r.get(g));T!==null&&m.set(g,T),i=i.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,m))}return U.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return ae.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):gb(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):U.resolve(ms());let c=oa,u=i;return o.next(d=>U.forEach(d,(f,m)=>(c<m.largestBatchId&&(c=m.largestBatchId),i.get(f)?U.resolve():this.remoteDocumentCache.getEntry(e,f).next(g=>{u=u.insert(f,g)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,u,d,Ee())).next(f=>({batchId:c,changes:bb(f)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ae(n)).next(r=>{let s=bo();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=bo();return this.indexManager.getCollectionParents(e,i).next(c=>U.forEach(c,u=>{const d=function(m,g){return new wa(g,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(n,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(f=>{f.forEach((m,g)=>{o=o.insert(m,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((u,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,kt.newInvalidDocument(f)))});let c=bo();return o.forEach((u,d)=>{const f=i.get(u);f!==void 0&&Mo(f.mutation,d,Zt.empty(),Le.now()),Zc(n,d)&&(c=c.insert(u,d))}),c})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $I{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return U.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Dn(s.createTime)}}(n)),U.resolve()}getNamedQuery(e,n){return U.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:jI(s.bundledQuery),readTime:Dn(s.readTime)}}(n)),U.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BI{constructor(){this.overlays=new Xe(ae.comparator),this.qr=new Map}getOverlay(e,n){return U.resolve(this.overlays.get(n))}getOverlays(e,n){const r=ms();return U.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),U.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),U.resolve()}getOverlaysForCollection(e,n,r){const s=ms(),i=n.length+1,o=new ae(n.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const u=c.getNext().value,d=u.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return U.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new Xe((d,f)=>d-f);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let f=i.get(d.largestBatchId);f===null&&(f=ms(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const c=ms(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,f)=>c.set(d,f)),!(c.size()>=s)););return U.resolve(c)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new aI(n,r));let i=this.qr.get(n);i===void 0&&(i=Ee(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qI{constructor(){this.sessionToken=vt.EMPTY_BYTE_STRING}getSessionToken(e){return U.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,U.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zf{constructor(){this.Qr=new ht(mt.$r),this.Ur=new ht(mt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new mt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new mt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new ae(new Me([])),r=new mt(n,e),s=new mt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new ae(new Me([])),r=new mt(n,e),s=new mt(n,e+1);let i=Ee();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new mt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class mt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return ae.comparator(e.key,n.key)||_e(e.Yr,n.Yr)}static Kr(e,n){return _e(e.Yr,n.Yr)||ae.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HI{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new ht(mt.$r)}checkEmpty(e){return U.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new oI(i,n,r,s);this.mutationQueue.push(o);for(const c of s)this.Zr=this.Zr.add(new mt(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return U.resolve(o)}lookupMutationBatch(e,n){return U.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return U.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return U.resolve(this.mutationQueue.length===0?Bf:this.tr-1)}getAllMutationBatches(e){return U.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new mt(n,0),s=new mt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const c=this.Xr(o.Yr);i.push(c)}),U.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new ht(_e);return n.forEach(s=>{const i=new mt(s,0),o=new mt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],c=>{r=r.add(c.Yr)})}),U.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ae.isDocumentKey(i)||(i=i.child(""));const o=new mt(new ae(i),0);let c=new ht(_e);return this.Zr.forEachWhile(u=>{const d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(u.Yr)),!0)},o),U.resolve(this.ti(c))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){Pe(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return U.forEach(n.mutations,s=>{const i=new mt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new mt(n,0),s=this.Zr.firstAfterOrEqual(r);return U.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,U.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WI{constructor(e){this.ri=e,this.docs=function(){return new Xe(ae.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return U.resolve(r?r.document.mutableCopy():kt.newInvalidDocument(n))}getEntries(e,n){let r=tr();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():kt.newInvalidDocument(s))}),U.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=tr();const o=n.path,c=new ae(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){const{key:d,value:{document:f}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||wT(bT(f),r)<=0||(s.has(f.key)||Zc(n,f))&&(i=i.insert(f.key,f.mutableCopy()))}return U.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ue(9500)}ii(e,n){return U.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new QI(this)}getSize(e){return U.resolve(this.size)}}class QI extends FI{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),U.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GI{constructor(e){this.persistence=e,this.si=new Os(n=>Wf(n),Qf),this.lastRemoteSnapshotVersion=me.min(),this.highestTargetId=0,this.oi=0,this._i=new Zf,this.targetCount=0,this.ai=Ci.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),U.resolve()}getLastRemoteSnapshotVersion(e){return U.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return U.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),U.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),U.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new Ci(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,U.resolve()}updateTargetData(e,n){return this.Pr(n),U.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,U.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,c)=>{c.sequenceNumber<=n&&r.get(c.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),U.waitFor(i).next(()=>s)}getTargetCount(e){return U.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return U.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),U.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),U.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),U.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return U.resolve(r)}containsKey(e,n){return U.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zb{constructor(e,n){this.ui={},this.overlays={},this.ci=new Kc(0),this.li=!1,this.li=!0,this.hi=new qI,this.referenceDelegate=e(this),this.Pi=new GI(this),this.indexManager=new PI,this.remoteDocumentCache=function(s){return new WI(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new CI(n),this.Ii=new $I(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new BI,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new HI(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){re("MemoryPersistence","Starting transaction:",e);const s=new KI(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return U.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class KI extends ET{constructor(e){super(),this.currentSequenceNumber=e}}class em{constructor(e){this.persistence=e,this.Ri=new Zf,this.Vi=null}static mi(e){return new em(e)}get fi(){if(this.Vi)return this.Vi;throw ue(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),U.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),U.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),U.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return U.forEach(this.fi,r=>{const s=ae.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,me.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return U.or([()=>U.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class mc{constructor(e,n){this.persistence=e,this.pi=new Os(r=>IT(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=LI(this,n)}static mi(e,n){return new mc(e,n)}Ei(){}di(e){return U.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return U.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?U.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(c=>{c||(r++,i.removeEntry(o,me.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),U.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),U.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),U.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),U.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Nl(e.data.value)),n}br(e,n,r){return U.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return U.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tm{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ee(),s=Ee();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new tm(e,n.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YI{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XI{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return qS()?8:ST(Ct())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new YI;return this.Ss(e,n,o).next(c=>{if(i.result=c,this.Vs)return this.bs(e,n,o,c.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?($s()<=we.DEBUG&&re("QueryEngine","SDK will not create cache indexes for query:",Bs(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),U.resolve()):($s()<=we.DEBUG&&re("QueryEngine","Query:",Bs(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?($s()<=we.DEBUG&&re("QueryEngine","The SDK decides to create cache indexes for query:",Bs(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Rn(n))):U.resolve())}ys(e,n){if(iy(n))return U.resolve(null);let r=Rn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Th(n,null,"F"),r=Rn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ee(...i);return this.ps.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{const d=this.Ds(n,c);return this.Cs(n,d,o,u.readTime)?this.ys(e,Th(n,null,"F")):this.vs(e,d,n,u)}))})))}ws(e,n,r,s){return iy(n)||s.isEqual(me.min())?U.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?U.resolve(null):($s()<=we.DEBUG&&re("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Bs(n)),this.vs(e,o,n,xT(s,oa)).next(c=>c))})}Ds(e,n){let r=new ht(vb(e));return n.forEach((s,i)=>{Zc(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return $s()<=we.DEBUG&&re("QueryEngine","Using full collection scan to execute query:",Bs(n)),this.ps.getDocumentsMatchingQuery(e,n,Hr.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nm="LocalStore",JI=3e8;class ZI{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new Xe(_e),this.xs=new Os(i=>Wf(i),Qf),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new UI(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function eN(t,e,n,r){return new ZI(t,e,n,r)}async function Ub(t,e){const n=ye(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],c=[];let u=Ee();for(const d of s){o.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}for(const d of i){c.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}return n.localDocuments.getDocuments(r,u).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:c}))})})}function tN(t,e){const n=ye(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(c,u,d,f){const m=d.batch,g=m.keys();let T=U.resolve();return g.forEach(N=>{T=T.next(()=>f.getEntry(u,N)).next(C=>{const P=d.docVersions.get(N);Pe(P!==null,48541),C.version.compareTo(P)<0&&(m.applyToRemoteDocument(C,d),C.isValidDocument()&&(C.setReadTime(d.commitVersion),f.addEntry(C)))})}),T.next(()=>c.mutationQueue.removeMutationBatch(u,m))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=Ee();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function $b(t){const e=ye(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function nN(t,e){const n=ye(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const c=[];e.targetChanges.forEach((f,m)=>{const g=s.get(m);if(!g)return;c.push(n.Pi.removeMatchingKeys(i,f.removedDocuments,m).next(()=>n.Pi.addMatchingKeys(i,f.addedDocuments,m)));let T=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(m)!==null?T=T.withResumeToken(vt.EMPTY_BYTE_STRING,me.min()).withLastLimboFreeSnapshotVersion(me.min()):f.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(f.resumeToken,r)),s=s.insert(m,T),function(C,P,w){return C.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=JI?!0:w.addedDocuments.size+w.modifiedDocuments.size+w.removedDocuments.size>0}(g,T,f)&&c.push(n.Pi.updateTargetData(i,T))});let u=tr(),d=Ee();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(n.persistence.referenceDelegate.updateLimboDocument(i,f))}),c.push(rN(i,o,e.documentUpdates).next(f=>{u=f.ks,d=f.qs})),!r.isEqual(me.min())){const f=n.Pi.getLastRemoteSnapshotVersion(i).next(m=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(f)}return U.waitFor(c).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,u,d)).next(()=>u)}).then(i=>(n.Ms=s,i))}function rN(t,e,n){let r=Ee(),s=Ee();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=tr();return n.forEach((c,u)=>{const d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(me.min())?(e.removeEntry(c,u.readTime),o=o.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(c,u)):re(nm,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)}),{ks:o,qs:s}})}function sN(t,e){const n=ye(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Bf),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function iN(t,e){const n=ye(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,U.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new kr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function Ch(t,e,n){const r=ye(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Ui(o))throw o;re(nm,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function vy(t,e,n){const r=ye(t);let s=me.min(),i=Ee();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,d,f){const m=ye(u),g=m.xs.get(f);return g!==void 0?U.resolve(m.Ms.get(g)):m.Pi.getTargetData(d,f)}(r,o,Rn(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,c.targetId).next(u=>{i=u})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:me.min(),n?i:Ee())).next(c=>(oN(r,qT(e),c),{documents:c,Qs:i})))}function oN(t,e,n){let r=t.Os.get(e)||me.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}class xy{constructor(){this.activeTargetIds=YT()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class aN{constructor(){this.Mo=new xy,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new xy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lN{Oo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const by="ConnectivityMonitor";class wy{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){re(by,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){re(by,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let hl=null;function jh(){return hl===null?hl=function(){return 268435456+Math.round(2147483648*Math.random())}():hl++,"0x"+hl.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cd="RestConnection",cN={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class uN{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===lc?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=jh(),c=this.zo(e,n.toUriEncodedString());re(cd,`Sending RPC '${e}' ${o}:`,c,r);const u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,s,i);const{host:d}=new URL(c),f=Mi(d);return this.Jo(e,c,u,r,f).then(m=>(re(cd,`Received RPC '${e}' ${o}: `,m),m),m=>{throw As(cd,`RPC '${e}' ${o} failed with error: `,m,"url: ",c,"request:",r),m})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Fi}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=cN[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dN{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tt="WebChannelConnection";class hN extends uN{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=jh();return new Promise((c,u)=>{const d=new Ux;d.setWithCredentials(!0),d.listenOnce($x.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Il.NO_ERROR:const m=d.getResponseJson();re(Tt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(m)),c(m);break;case Il.TIMEOUT:re(Tt,`RPC '${e}' ${o} timed out`),u(new te(z.DEADLINE_EXCEEDED,"Request time out"));break;case Il.HTTP_ERROR:const g=d.getStatus();if(re(Tt,`RPC '${e}' ${o} failed with status:`,g,"response text:",d.getResponseText()),g>0){let T=d.getResponseJson();Array.isArray(T)&&(T=T[0]);const N=T==null?void 0:T.error;if(N&&N.status&&N.message){const C=function(w){const _=w.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(_)>=0?_:z.UNKNOWN}(N.status);u(new te(C,N.message))}else u(new te(z.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new te(z.UNAVAILABLE,"Connection failed."));break;default:ue(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{re(Tt,`RPC '${e}' ${o} completed.`)}});const f=JSON.stringify(s);re(Tt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",f,r,15)})}T_(e,n,r){const s=jh(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Hx(),c=qx(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,n,r),u.encodeInitMessageHeaders=!0;const f=i.join("");re(Tt,`Creating RPC '${e}' stream ${s}: ${f}`,u);const m=o.createWebChannel(f,u);this.I_(m);let g=!1,T=!1;const N=new dN({Yo:P=>{T?re(Tt,`Not sending because RPC '${e}' stream ${s} is closed:`,P):(g||(re(Tt,`Opening RPC '${e}' stream ${s} transport.`),m.open(),g=!0),re(Tt,`RPC '${e}' stream ${s} sending:`,P),m.send(P))},Zo:()=>m.close()}),C=(P,w,_)=>{P.listen(w,b=>{try{_(b)}catch(R){setTimeout(()=>{throw R},0)}})};return C(m,xo.EventType.OPEN,()=>{T||(re(Tt,`RPC '${e}' stream ${s} transport opened.`),N.o_())}),C(m,xo.EventType.CLOSE,()=>{T||(T=!0,re(Tt,`RPC '${e}' stream ${s} transport closed`),N.a_(),this.E_(m))}),C(m,xo.EventType.ERROR,P=>{T||(T=!0,As(Tt,`RPC '${e}' stream ${s} transport errored. Name:`,P.name,"Message:",P.message),N.a_(new te(z.UNAVAILABLE,"The operation could not be completed")))}),C(m,xo.EventType.MESSAGE,P=>{var w;if(!T){const _=P.data[0];Pe(!!_,16349);const b=_,R=(b==null?void 0:b.error)||((w=b[0])==null?void 0:w.error);if(R){re(Tt,`RPC '${e}' stream ${s} received error:`,R);const j=R.status;let M=function(S){const k=rt[S];if(k!==void 0)return Ab(k)}(j),v=R.message;M===void 0&&(M=z.INTERNAL,v="Unknown error status: "+j+" with message "+R.message),T=!0,N.a_(new te(M,v)),m.close()}else re(Tt,`RPC '${e}' stream ${s} received:`,_),N.u_(_)}}),C(c,Bx.STAT_EVENT,P=>{P.stat===vh.PROXY?re(Tt,`RPC '${e}' stream ${s} detected buffering proxy`):P.stat===vh.NOPROXY&&re(Tt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{N.__()},0),N}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}function ud(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ru(t){return new gI(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bb{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&re("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _y="PersistentStream";class qb{constructor(e,n,r,s,i,o,c,u){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Bb(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===z.RESOURCE_EXHAUSTED?(er(n.toString()),er("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new te(z.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return re(_y,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(re(_y,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class fN extends qb{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=xI(this.serializer,e),r=function(i){if(!("targetChange"in i))return me.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?me.min():o.readTime?Dn(o.readTime):me.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=Ah(this.serializer),n.addTarget=function(i,o){let c;const u=o.target;if(c=Eh(u)?{documents:_I(i,u)}:{query:EI(i,u).ft},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=Pb(i,o.resumeToken);const d=Ih(i,o.expectedCount);d!==null&&(c.expectedCount=d)}else if(o.snapshotVersion.compareTo(me.min())>0){c.readTime=fc(i,o.snapshotVersion.toTimestamp());const d=Ih(i,o.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=TI(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=Ah(this.serializer),n.removeTarget=e,this.q_(n)}}class mN extends qb{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return Pe(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Pe(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){Pe(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=wI(e.writeResults,e.commitTime),r=Dn(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Ah(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>bI(this.serializer,r))};this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pN{}class gN extends pN{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new te(z.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Nh(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new te(z.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Ho(e,Nh(n,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new te(z.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class yN{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(er(n),this.aa=!1):re("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cs="RemoteStore";class vN{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{Vs(this)&&(re(Cs,"Restarting streams for network reachability change."),await async function(u){const d=ye(u);d.Ea.add(4),await Sa(d),d.Ra.set("Unknown"),d.Ea.delete(4),await su(d)}(this))})}),this.Ra=new yN(r,s)}}async function su(t){if(Vs(t))for(const e of t.da)await e(!0)}async function Sa(t){for(const e of t.da)await e(!1)}function Hb(t,e){const n=ye(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),om(n)?im(n):$i(n).O_()&&sm(n,e))}function rm(t,e){const n=ye(t),r=$i(n);n.Ia.delete(e),r.O_()&&Wb(n,e),n.Ia.size===0&&(r.O_()?r.L_():Vs(n)&&n.Ra.set("Unknown"))}function sm(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(me.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}$i(t).Y_(e)}function Wb(t,e){t.Va.Ue(e),$i(t).Z_(e)}function im(t){t.Va=new hI({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),$i(t).start(),t.Ra.ua()}function om(t){return Vs(t)&&!$i(t).x_()&&t.Ia.size>0}function Vs(t){return ye(t).Ea.size===0}function Qb(t){t.Va=void 0}async function xN(t){t.Ra.set("Online")}async function bN(t){t.Ia.forEach((e,n)=>{sm(t,e)})}async function wN(t,e){Qb(t),om(t)?(t.Ra.ha(e),im(t)):t.Ra.set("Unknown")}async function _N(t,e,n){if(t.Ra.set("Online"),e instanceof jb&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const c of i.targetIds)s.Ia.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.Ia.delete(c),s.Va.removeTarget(c))}(t,e)}catch(r){re(Cs,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await pc(t,r)}else if(e instanceof Cl?t.Va.Ze(e):e instanceof Cb?t.Va.st(e):t.Va.tt(e),!n.isEqual(me.min()))try{const r=await $b(t.localStore);n.compareTo(r)>=0&&await function(i,o){const c=i.Va.Tt(o);return c.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const f=i.Ia.get(d);f&&i.Ia.set(d,f.withResumeToken(u.resumeToken,o))}}),c.targetMismatches.forEach((u,d)=>{const f=i.Ia.get(u);if(!f)return;i.Ia.set(u,f.withResumeToken(vt.EMPTY_BYTE_STRING,f.snapshotVersion)),Wb(i,u);const m=new kr(f.target,u,d,f.sequenceNumber);sm(i,m)}),i.remoteSyncer.applyRemoteEvent(c)}(t,n)}catch(r){re(Cs,"Failed to raise snapshot:",r),await pc(t,r)}}async function pc(t,e,n){if(!Ui(e))throw e;t.Ea.add(1),await Sa(t),t.Ra.set("Offline"),n||(n=()=>$b(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{re(Cs,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await su(t)})}function Gb(t,e){return e().catch(n=>pc(t,n,e))}async function iu(t){const e=ye(t),n=Kr(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Bf;for(;EN(e);)try{const s=await sN(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,SN(e,s)}catch(s){await pc(e,s)}Kb(e)&&Yb(e)}function EN(t){return Vs(t)&&t.Ta.length<10}function SN(t,e){t.Ta.push(e);const n=Kr(t);n.O_()&&n.X_&&n.ea(e.mutations)}function Kb(t){return Vs(t)&&!Kr(t).x_()&&t.Ta.length>0}function Yb(t){Kr(t).start()}async function TN(t){Kr(t).ra()}async function IN(t){const e=Kr(t);for(const n of t.Ta)e.ea(n.mutations)}async function NN(t,e,n){const r=t.Ta.shift(),s=Yf.from(r,e,n);await Gb(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await iu(t)}async function kN(t,e){e&&Kr(t).X_&&await async function(r,s){if(function(o){return cI(o)&&o!==z.ABORTED}(s.code)){const i=r.Ta.shift();Kr(r).B_(),await Gb(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await iu(r)}}(t,e),Kb(t)&&Yb(t)}async function Ey(t,e){const n=ye(t);n.asyncQueue.verifyOperationInProgress(),re(Cs,"RemoteStore received new credentials");const r=Vs(n);n.Ea.add(3),await Sa(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await su(n)}async function AN(t,e){const n=ye(t);e?(n.Ea.delete(2),await su(n)):e||(n.Ea.add(2),await Sa(n),n.Ra.set("Unknown"))}function $i(t){return t.ma||(t.ma=function(n,r,s){const i=ye(n);return i.sa(),new fN(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:xN.bind(null,t),t_:bN.bind(null,t),r_:wN.bind(null,t),H_:_N.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),om(t)?im(t):t.Ra.set("Unknown")):(await t.ma.stop(),Qb(t))})),t.ma}function Kr(t){return t.fa||(t.fa=function(n,r,s){const i=ye(n);return i.sa(),new mN(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:TN.bind(null,t),r_:kN.bind(null,t),ta:IN.bind(null,t),na:NN.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await iu(t)):(await t.fa.stop(),t.Ta.length>0&&(re(Cs,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class am{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Ur,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,c=new am(e,n,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new te(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function lm(t,e){if(er("AsyncQueue",`${e}: ${t}`),Ui(t))return new te(z.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hi{static emptySet(e){return new hi(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ae.comparator(n.key,r.key):(n,r)=>ae.comparator(n.key,r.key),this.keyedMap=bo(),this.sortedSet=new Xe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof hi)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new hi;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sy{constructor(){this.ga=new Xe(ae.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):ue(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class ji{constructor(e,n,r,s,i,o,c,u,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(c=>{o.push({type:0,doc:c})}),new ji(e,n,hi.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Jc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CN{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class jN{constructor(){this.queries=Ty(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=ye(n),i=s.queries;s.queries=Ty(),i.forEach((o,c)=>{for(const u of c.Sa)u.onError(r)})})(this,new te(z.ABORTED,"Firestore shutting down"))}}function Ty(){return new Os(t=>yb(t),Jc)}async function PN(t,e){const n=ye(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new CN,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const c=lm(o,`Initialization of query '${Bs(e.query)}' failed`);return void e.onError(c)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&cm(n)}async function RN(t,e){const n=ye(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function DN(t,e){const n=ye(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const c of o.Sa)c.Fa(s)&&(r=!0);o.wa=s}}r&&cm(n)}function ON(t,e,n){const r=ye(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function cm(t){t.Ca.forEach(e=>{e.next()})}var Ph,Iy;(Iy=Ph||(Ph={})).Ma="default",Iy.Cache="cache";class VN{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ji(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=ji.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Ph.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xb{constructor(e){this.key=e}}class Jb{constructor(e){this.key=e}}class MN{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ee(),this.mutatedKeys=Ee(),this.eu=vb(e),this.tu=new hi(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new Sy,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,c=!1;const u=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((f,m)=>{const g=s.get(f),T=Zc(this.query,m)?m:null,N=!!g&&this.mutatedKeys.has(g.key),C=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let P=!1;g&&T?g.data.isEqual(T.data)?N!==C&&(r.track({type:3,doc:T}),P=!0):this.su(g,T)||(r.track({type:2,doc:T}),P=!0,(u&&this.eu(T,u)>0||d&&this.eu(T,d)<0)&&(c=!0)):!g&&T?(r.track({type:0,doc:T}),P=!0):g&&!T&&(r.track({type:1,doc:g}),P=!0,(u||d)&&(c=!0)),P&&(T?(o=o.add(T),i=C?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{tu:o,iu:r,Cs:c,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((f,m)=>function(T,N){const C=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ue(20277,{Rt:P})}};return C(T)-C(N)}(f.type,m.type)||this.eu(f.doc,m.doc)),this.ou(r),s=s??!1;const c=n&&!s?this._u():[],u=this.Xa.size===0&&this.current&&!s?1:0,d=u!==this.Za;return this.Za=u,o.length!==0||d?{snapshot:new ji(this.query,e.tu,i,o,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Sy,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ee(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new Jb(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new Xb(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ee();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return ji.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const um="SyncEngine";class LN{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class FN{constructor(e){this.key=e,this.hu=!1}}class zN{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new Os(c=>yb(c),Jc),this.Iu=new Map,this.Eu=new Set,this.du=new Xe(ae.comparator),this.Au=new Map,this.Ru=new Zf,this.Vu={},this.mu=new Map,this.fu=Ci.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function UN(t,e,n=!0){const r=sw(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await Zb(r,e,n,!0),s}async function $N(t,e){const n=sw(t);await Zb(n,e,!0,!1)}async function Zb(t,e,n,r){const s=await iN(t.localStore,Rn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let c;return r&&(c=await BN(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&Hb(t.remoteStore,s),c}async function BN(t,e,n,r,s){t.pu=(m,g,T)=>async function(C,P,w,_){let b=P.view.ru(w);b.Cs&&(b=await vy(C.localStore,P.query,!1).then(({documents:v})=>P.view.ru(v,b)));const R=_&&_.targetChanges.get(P.targetId),j=_&&_.targetMismatches.get(P.targetId)!=null,M=P.view.applyChanges(b,C.isPrimaryClient,R,j);return ky(C,P.targetId,M.au),M.snapshot}(t,m,g,T);const i=await vy(t.localStore,e,!0),o=new MN(e,i.Qs),c=o.ru(i.documents),u=Ea.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(c,t.isPrimaryClient,u);ky(t,n,d.au);const f=new LN(e,n,o);return t.Tu.set(e,f),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function qN(t,e,n){const r=ye(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!Jc(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Ch(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&rm(r.remoteStore,s.targetId),Rh(r,s.targetId)}).catch(zi)):(Rh(r,s.targetId),await Ch(r.localStore,s.targetId,!0))}async function HN(t,e){const n=ye(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),rm(n.remoteStore,r.targetId))}async function WN(t,e,n){const r=ZN(t);try{const s=await function(o,c){const u=ye(o),d=Le.now(),f=c.reduce((T,N)=>T.add(N.key),Ee());let m,g;return u.persistence.runTransaction("Locally write mutations","readwrite",T=>{let N=tr(),C=Ee();return u.Ns.getEntries(T,f).next(P=>{N=P,N.forEach((w,_)=>{_.isValidDocument()||(C=C.add(w))})}).next(()=>u.localDocuments.getOverlayedDocuments(T,N)).next(P=>{m=P;const w=[];for(const _ of c){const b=sI(_,m.get(_.key).overlayedDocument);b!=null&&w.push(new ns(_.key,b,lb(b.value.mapValue),xn.exists(!0)))}return u.mutationQueue.addMutationBatch(T,d,w,c)}).next(P=>{g=P;const w=P.applyToLocalDocumentSet(m,C);return u.documentOverlayCache.saveOverlays(T,P.batchId,w)})}).then(()=>({batchId:g.batchId,changes:bb(m)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,c,u){let d=o.Vu[o.currentUser.toKey()];d||(d=new Xe(_e)),d=d.insert(c,u),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Ta(r,s.changes),await iu(r.remoteStore)}catch(s){const i=lm(s,"Failed to persist write");n.reject(i)}}async function ew(t,e){const n=ye(t);try{const r=await nN(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(Pe(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?Pe(o.hu,14607):s.removedDocuments.size>0&&(Pe(o.hu,42227),o.hu=!1))}),await Ta(n,r,e)}catch(r){await zi(r)}}function Ny(t,e,n){const r=ye(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const c=o.view.va(e);c.snapshot&&s.push(c.snapshot)}),function(o,c){const u=ye(o);u.onlineState=c;let d=!1;u.queries.forEach((f,m)=>{for(const g of m.Sa)g.va(c)&&(d=!0)}),d&&cm(u)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function QN(t,e,n){const r=ye(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new Xe(ae.comparator);o=o.insert(i,kt.newNoDocument(i,me.min()));const c=Ee().add(i),u=new nu(me.min(),new Map,new Xe(_e),o,c);await ew(r,u),r.du=r.du.remove(i),r.Au.delete(e),dm(r)}else await Ch(r.localStore,e,!1).then(()=>Rh(r,e,n)).catch(zi)}async function GN(t,e){const n=ye(t),r=e.batch.batchId;try{const s=await tN(n.localStore,e);nw(n,r,null),tw(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ta(n,s)}catch(s){await zi(s)}}async function KN(t,e,n){const r=ye(t);try{const s=await function(o,c){const u=ye(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let f;return u.mutationQueue.lookupMutationBatch(d,c).next(m=>(Pe(m!==null,37113),f=m.keys(),u.mutationQueue.removeMutationBatch(d,m))).next(()=>u.mutationQueue.performConsistencyCheck(d)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(d,f,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f)).next(()=>u.localDocuments.getDocuments(d,f))})}(r.localStore,e);nw(r,e,n),tw(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ta(r,s)}catch(s){await zi(s)}}function tw(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function nw(t,e,n){const r=ye(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function Rh(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||rw(t,r)})}function rw(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(rm(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),dm(t))}function ky(t,e,n){for(const r of n)r instanceof Xb?(t.Ru.addReference(r.key,e),YN(t,r)):r instanceof Jb?(re(um,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||rw(t,r.key)):ue(19791,{wu:r})}function YN(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(re(um,"New document in limbo: "+n),t.Eu.add(r),dm(t))}function dm(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ae(Me.fromString(e)),r=t.fu.next();t.Au.set(r,new FN(n)),t.du=t.du.insert(n,r),Hb(t.remoteStore,new kr(Rn(pb(n.path)),r,"TargetPurposeLimboResolution",Kc.ce))}}async function Ta(t,e,n){const r=ye(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((c,u)=>{o.push(r.pu(u,e,n).then(d=>{var f;if((d||n)&&r.isPrimaryClient){const m=d?!d.fromCache:(f=n==null?void 0:n.targetChanges.get(u.targetId))==null?void 0:f.current;r.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(d){s.push(d);const m=tm.As(u.targetId,d);i.push(m)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(u,d){const f=ye(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>U.forEach(d,g=>U.forEach(g.Es,T=>f.persistence.referenceDelegate.addReference(m,g.targetId,T)).next(()=>U.forEach(g.ds,T=>f.persistence.referenceDelegate.removeReference(m,g.targetId,T)))))}catch(m){if(!Ui(m))throw m;re(nm,"Failed to update sequence numbers: "+m)}for(const m of d){const g=m.targetId;if(!m.fromCache){const T=f.Ms.get(g),N=T.snapshotVersion,C=T.withLastLimboFreeSnapshotVersion(N);f.Ms=f.Ms.insert(g,C)}}}(r.localStore,i))}async function XN(t,e){const n=ye(t);if(!n.currentUser.isEqual(e)){re(um,"User change. New user:",e.toKey());const r=await Ub(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(c=>{c.forEach(u=>{u.reject(new te(z.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ta(n,r.Ls)}}function JN(t,e){const n=ye(t),r=n.Au.get(e);if(r&&r.hu)return Ee().add(r.key);{let s=Ee();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const c=n.Tu.get(o);s=s.unionWith(c.view.nu)}return s}}function sw(t){const e=ye(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=ew.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=JN.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=QN.bind(null,e),e.Pu.H_=DN.bind(null,e.eventManager),e.Pu.yu=ON.bind(null,e.eventManager),e}function ZN(t){const e=ye(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=GN.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=KN.bind(null,e),e}class gc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ru(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return eN(this.persistence,new XI,e.initialUser,this.serializer)}Cu(e){return new zb(em.mi,this.serializer)}Du(e){return new aN}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}gc.provider={build:()=>new gc};class ek extends gc{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){Pe(this.persistence.referenceDelegate instanceof mc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new VI(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?zt.withCacheSize(this.cacheSizeBytes):zt.DEFAULT;return new zb(r=>mc.mi(r,n),this.serializer)}}class Dh{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Ny(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=XN.bind(null,this.syncEngine),await AN(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new jN}()}createDatastore(e){const n=ru(e.databaseInfo.databaseId),r=function(i){return new hN(i)}(e.databaseInfo);return function(i,o,c,u){return new gN(i,o,c,u)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,c){return new vN(r,s,i,o,c)}(this.localStore,this.datastore,e.asyncQueue,n=>Ny(this.syncEngine,n,0),function(){return wy.v()?new wy:new lN}())}createSyncEngine(e,n){return function(s,i,o,c,u,d,f){const m=new zN(s,i,o,c,u,d);return f&&(m.gu=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=ye(s);re(Cs,"RemoteStore shutting down."),i.Ea.add(5),await Sa(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}Dh.provider={build:()=>new Dh};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tk{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):er("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yr="FirestoreClient";class nk{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=It.UNAUTHENTICATED,this.clientId=Qc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{re(Yr,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(re(Yr,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Ur;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=lm(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function dd(t,e){t.asyncQueue.verifyOperationInProgress(),re(Yr,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Ub(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function Ay(t,e){t.asyncQueue.verifyOperationInProgress();const n=await rk(t);re(Yr,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>Ey(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>Ey(e.remoteStore,s)),t._onlineComponents=e}async function rk(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){re(Yr,"Using user provided OfflineComponentProvider");try{await dd(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===z.FAILED_PRECONDITION||s.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;As("Error using user provided cache. Falling back to memory cache: "+n),await dd(t,new gc)}}else re(Yr,"Using default OfflineComponentProvider"),await dd(t,new ek(void 0));return t._offlineComponents}async function iw(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(re(Yr,"Using user provided OnlineComponentProvider"),await Ay(t,t._uninitializedComponentsProvider._online)):(re(Yr,"Using default OnlineComponentProvider"),await Ay(t,new Dh))),t._onlineComponents}function sk(t){return iw(t).then(e=>e.syncEngine)}async function ik(t){const e=await iw(t),n=e.eventManager;return n.onListen=UN.bind(null,e.syncEngine),n.onUnlisten=qN.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=$N.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=HN.bind(null,e.syncEngine),n}function ok(t,e,n={}){const r=new Ur;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,c,u,d){const f=new tk({next:g=>{f.Nu(),o.enqueueAndForget(()=>RN(i,m)),g.fromCache&&u.source==="server"?d.reject(new te(z.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(g)},error:g=>d.reject(g)}),m=new VN(c,f,{includeMetadataChanges:!0,qa:!0});return PN(i,m)}(await ik(t),t.asyncQueue,e,n,r)),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ow(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cy=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aw="firestore.googleapis.com",jy=!0;class Py{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new te(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=aw,this.ssl=jy}else this.host=e.host,this.ssl=e.ssl??jy;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Fb;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<DI)throw new te(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Yx("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=ow(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new te(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new te(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new te(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class ou{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Py({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new te(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new te(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Py(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Gx;switch(r.type){case"firstParty":return new fT(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new te(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=Cy.get(n);r&&(re("ComponentProvider","Removing Datastore"),Cy.delete(n),r.terminate())}(this),Promise.resolve()}}function lw(t,e,n,r={}){var d;t=qr(t,ou);const s=Mi(e),i=t._getSettings(),o={...i,emulatorOptions:t._getEmulatorOptions()},c=`${e}:${n}`;s&&(Px(`https://${c}`),Rx("Firestore",!0)),i.host!==aw&&i.host!==c&&As("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:c,ssl:s,emulatorOptions:r};if(!Is(u,o)&&(t._setSettings(u),r.mockUserToken)){let f,m;if(typeof r.mockUserToken=="string")f=r.mockUserToken,m=It.MOCK_USER;else{f=OS(r.mockUserToken,(d=t._app)==null?void 0:d.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new te(z.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");m=new It(g)}t._authCredentials=new uT(new Qx(f,m))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ms{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Ms(this.firestore,e,this._query)}}class at{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Gn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new at(this.firestore,e,this._key)}toJSON(){return{type:at._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(ba(n,at._jsonSchema))return new at(e,r||null,new ae(Me.fromString(n.referencePath)))}}at._jsonSchemaVersion="firestore/documentReference/1.0",at._jsonSchema={type:ot("string",at._jsonSchemaVersion),referencePath:ot("string")};class Gn extends Ms{constructor(e,n,r){super(e,n,pb(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new at(this.firestore,null,new ae(e))}withConverter(e){return new Gn(this.firestore,e,this._path)}}function Ne(t,e,...n){if(t=Mt(t),Kx("collection","path",e),t instanceof ou){const r=Me.fromString(e,...n);return Hg(r),new Gn(t,null,r)}{if(!(t instanceof at||t instanceof Gn))throw new te(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Me.fromString(e,...n));return Hg(r),new Gn(t.firestore,null,r)}}function cn(t,e,...n){if(t=Mt(t),arguments.length===1&&(e=Qc.newId()),Kx("doc","path",e),t instanceof ou){const r=Me.fromString(e,...n);return qg(r),new at(t,null,new ae(r))}{if(!(t instanceof at||t instanceof Gn))throw new te(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Me.fromString(e,...n));return qg(r),new at(t.firestore,t instanceof Gn?t.converter:null,new ae(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ry="AsyncQueue";class Dy{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Bb(this,"async_queue_retry"),this._c=()=>{const r=ud();r&&re(Ry,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=ud();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=ud();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new Ur;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Ui(e))throw e;re(Ry,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,er("INTERNAL UNHANDLED ERROR: ",Oy(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=am.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&ue(47125,{Pc:Oy(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function Oy(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}class Bi extends ou{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new Dy,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Dy(e),this._firestoreClient=void 0,await e}}}function cw(t,e){const n=typeof t=="object"?t:Mx(),r=typeof t=="string"?t:lc,s=Uf(n,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=RS("firestore");i&&lw(s,...i)}return s}function hm(t){if(t._terminated)throw new te(z.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||ak(t),t._firestoreClient}function ak(t){var r,s,i;const e=t._freezeSettings(),n=function(c,u,d,f){return new AT(c,u,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,ow(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new nk(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(c){const u=c==null?void 0:c._online.build();return{_offline:c==null?void 0:c._offline.build(u),_online:u}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xt{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Xt(vt.fromBase64String(e))}catch(n){throw new te(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Xt(vt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Xt._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ba(e,Xt._jsonSchema))return Xt.fromBase64String(e.bytes)}}Xt._jsonSchemaVersion="firestore/bytes/1.0",Xt._jsonSchema={type:ot("string",Xt._jsonSchemaVersion),bytes:ot("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ia{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new te(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new gt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Na{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new te(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new te(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:bn._jsonSchemaVersion}}static fromJSON(e){if(ba(e,bn._jsonSchema))return new bn(e.latitude,e.longitude)}}bn._jsonSchemaVersion="firestore/geoPoint/1.0",bn._jsonSchema={type:ot("string",bn._jsonSchemaVersion),latitude:ot("number"),longitude:ot("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wn{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:wn._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ba(e,wn._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new wn(e.vectorValues);throw new te(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}wn._jsonSchemaVersion="firestore/vectorValue/1.0",wn._jsonSchema={type:ot("string",wn._jsonSchemaVersion),vectorValues:ot("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lk=/^__.*__$/;class ck{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new ns(e,this.data,this.fieldMask,n,this.fieldTransforms):new _a(e,this.data,n,this.fieldTransforms)}}class uw{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new ns(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function dw(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ue(40011,{Ac:t})}}class fm{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new fm({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return yc(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(dw(this.Ac)&&lk.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class uk{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||ru(e)}Cc(e,n,r,s=!1){return new fm({Ac:e,methodName:n,Dc:r,path:gt.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function mm(t){const e=t._freezeSettings(),n=ru(t._databaseId);return new uk(t._databaseId,!!e.ignoreUndefinedProperties,n)}function dk(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);gm("Data must be an object, but it was:",o,r);const c=hw(r,o);let u,d;if(i.merge)u=new Zt(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const f=[];for(const m of i.mergeFields){const g=Oh(e,m,n);if(!o.contains(g))throw new te(z.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);mw(f,g)||f.push(g)}u=new Zt(f),d=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,d=o.fieldTransforms;return new ck(new $t(c),u,d)}class au extends Na{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof au}}class pm extends Na{_toFieldTransform(e){return new eI(e.path,new ca)}isEqual(e){return e instanceof pm}}function hk(t,e,n,r){const s=t.Cc(1,e,n);gm("Data must be an object, but it was:",s,r);const i=[],o=$t.empty();ts(r,(u,d)=>{const f=ym(e,u,n);d=Mt(d);const m=s.yc(f);if(d instanceof au)i.push(f);else{const g=ka(d,m);g!=null&&(i.push(f),o.set(f,g))}});const c=new Zt(i);return new uw(o,c,s.fieldTransforms)}function fk(t,e,n,r,s,i){const o=t.Cc(1,e,n),c=[Oh(e,r,n)],u=[s];if(i.length%2!=0)throw new te(z.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(Oh(e,i[g])),u.push(i[g+1]);const d=[],f=$t.empty();for(let g=c.length-1;g>=0;--g)if(!mw(d,c[g])){const T=c[g];let N=u[g];N=Mt(N);const C=o.yc(T);if(N instanceof au)d.push(T);else{const P=ka(N,C);P!=null&&(d.push(T),f.set(T,P))}}const m=new Zt(d);return new uw(f,m,o.fieldTransforms)}function mk(t,e,n,r=!1){return ka(n,t.Cc(r?4:3,e))}function ka(t,e){if(fw(t=Mt(t)))return gm("Unsupported field value:",e,t),hw(t,e);if(t instanceof Na)return function(r,s){if(!dw(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const c of r){let u=ka(c,s.wc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=Mt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return XT(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Le.fromDate(r);return{timestampValue:fc(s.serializer,i)}}if(r instanceof Le){const i=new Le(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:fc(s.serializer,i)}}if(r instanceof bn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Xt)return{bytesValue:Pb(s.serializer,r._byteString)};if(r instanceof at){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Jf(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof wn)return function(o,c){return{mapValue:{fields:{[ib]:{stringValue:ab},[cc]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw c.Sc("VectorValues must only contain numeric values.");return Gf(c.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${Gc(r)}`)}(t,e)}function hw(t,e){const n={};return Zx(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ts(t,(r,s)=>{const i=ka(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function fw(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Le||t instanceof bn||t instanceof Xt||t instanceof at||t instanceof Na||t instanceof wn)}function gm(t,e,n){if(!fw(n)||!Xx(n)){const r=Gc(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function Oh(t,e,n){if((e=Mt(e))instanceof Ia)return e._internalPath;if(typeof e=="string")return ym(t,e);throw yc("Field path arguments must be of type string or ",t,!1,void 0,n)}const pk=new RegExp("[~\\*/\\[\\]]");function ym(t,e,n){if(e.search(pk)>=0)throw yc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Ia(...e.split("."))._internalPath}catch{throw yc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function yc(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;n&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${r}`),o&&(u+=` in document ${s}`),u+=")"),new te(z.INVALID_ARGUMENT,c+t+u)}function mw(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pw{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new at(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new gk(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(vm("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class gk extends pw{data(){return super.data()}}function vm(t,e){return typeof e=="string"?ym(t,e):e instanceof Ia?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yk(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new te(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class xm{}class gw extends xm{}function je(t,e,...n){let r=[];e instanceof xm&&r.push(e),r=r.concat(n),function(i){const o=i.filter(u=>u instanceof lu).length,c=i.filter(u=>u instanceof Aa).length;if(o>1||o>0&&c>0)throw new te(z.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const s of r)t=s._apply(t);return t}class Aa extends gw{constructor(e,n,r){super(),this._field=e,this._op=n,this._value=r,this.type="where"}static _create(e,n,r){return new Aa(e,n,r)}_apply(e){const n=this._parse(e);return yw(e._query,n),new Ms(e.firestore,e.converter,Sh(e._query,n))}_parse(e){const n=mm(e.firestore);return function(i,o,c,u,d,f,m){let g;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new te(z.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){My(m,f);const N=[];for(const C of m)N.push(Vy(u,i,C));g={arrayValue:{values:N}}}else g=Vy(u,i,m)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||My(m,f),g=mk(c,o,m,f==="in"||f==="not-in");return it.create(d,f,g)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}function de(t,e,n){const r=e,s=vm("where",t);return Aa._create(s,r,n)}class lu extends xm{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new lu(e,n)}_parse(e){const n=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return n.length===1?n[0]:En.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(s,i){let o=s;const c=i.getFlattenedFilters();for(const u of c)yw(o,u),o=Sh(o,u)}(e._query,n),new Ms(e.firestore,e.converter,Sh(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}function Vy(t,e,n){if(typeof(n=Mt(n))=="string"){if(n==="")throw new te(z.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!gb(e)&&n.indexOf("/")!==-1)throw new te(z.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=e.path.child(Me.fromString(n));if(!ae.isDocumentKey(r))throw new te(z.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Zg(t,new ae(r))}if(n instanceof at)return Zg(t,n._key);throw new te(z.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Gc(n)}.`)}function My(t,e){if(!Array.isArray(t)||t.length===0)throw new te(z.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function yw(t,e){const n=function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null}(t.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new te(z.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new te(z.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class vw{convertValue(e,n="none"){switch(Gr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return tt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Qr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ue(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return ts(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[cc].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>tt(o.doubleValue));return new wn(n)}convertGeoPoint(e){return new bn(tt(e.latitude),tt(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=Xc(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(aa(e));default:return null}}convertTimestamp(e){const n=Wr(e);return new Le(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Me.fromString(e);Pe(Lb(r),9688,{name:e});const s=new Ni(r.get(1),r.get(3)),i=new ae(r.popFirst(5));return s.isEqual(n)||er(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vk(t,e,n){let r;return r=t?t.toFirestore(e):e,r}class _o{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class vs extends pw{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Lo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(vm("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new te(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=vs._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}vs._jsonSchemaVersion="firestore/documentSnapshot/1.0",vs._jsonSchema={type:ot("string",vs._jsonSchemaVersion),bundleSource:ot("string","DocumentSnapshot"),bundleName:ot("string"),bundle:ot("string")};class Lo extends vs{data(e={}){return super.data(e)}}class xs{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new _o(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Lo(this._firestore,this._userDataWriter,r.key,r,new _o(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new te(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{const u=new Lo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new _o(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const u=new Lo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new _o(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,f=-1;return c.type!==0&&(d=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:xk(c.type),doc:u,oldIndex:d,newIndex:f}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new te(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=xs._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Qc.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function xk(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ue(61501,{type:t})}}xs._jsonSchemaVersion="firestore/querySnapshot/1.0",xs._jsonSchema={type:ot("string",xs._jsonSchemaVersion),bundleSource:ot("string","QuerySnapshot"),bundleName:ot("string"),bundle:ot("string")};class bk extends vw{constructor(e){super(),this.firestore=e}convertBytes(e){return new Xt(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}function Ce(t){t=qr(t,Ms);const e=qr(t.firestore,Bi),n=hm(e),r=new bk(e);return yk(t._query),ok(n,t._query).then(s=>new xs(e,r,t,s))}function js(t,e,n,...r){t=qr(t,at);const s=qr(t.firestore,Bi),i=mm(s);let o;return o=typeof(e=Mt(e))=="string"||e instanceof Ia?fk(i,"updateDoc",t._key,e,n,r):hk(i,"updateDoc",t._key,e),uu(s,[o.toMutation(t._key,xn.exists(!0))])}function Pi(t){return uu(qr(t.firestore,Bi),[new Kf(t._key,xn.none())])}function cu(t,e){const n=qr(t.firestore,Bi),r=cn(t),s=vk(t.converter,e);return uu(n,[dk(mm(t.firestore),"addDoc",r._key,s,t.converter!==null,{}).toMutation(r._key,xn.exists(!1))]).then(()=>r)}function uu(t,e){return function(r,s){const i=new Ur;return r.asyncQueue.enqueueAndForget(async()=>WN(await sk(r),s,i)),i.promise}(hm(t),e)}function wk(){return new pm("serverTimestamp")}(function(e,n=!0){(function(s){Fi=s})(Li),Ti(new Ns("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new Bi(new dT(r.getProvider("auth-internal")),new mT(o,r.getProvider("app-check-internal")),function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new te(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ni(d.options.projectId,f)}(o,s),o);return i={useFetchStreams:n,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Fr(zg,Ug,e),Fr(zg,Ug,"esm2020")})();const Vh=Object.freeze(Object.defineProperty({__proto__:null,AbstractUserDataWriter:vw,Bytes:Xt,CollectionReference:Gn,DocumentReference:at,DocumentSnapshot:vs,FieldPath:Ia,FieldValue:Na,Firestore:Bi,FirestoreError:te,GeoPoint:bn,Query:Ms,QueryCompositeFilterConstraint:lu,QueryConstraint:gw,QueryDocumentSnapshot:Lo,QueryFieldFilterConstraint:Aa,QuerySnapshot:xs,SnapshotMetadata:_o,Timestamp:Le,VectorValue:wn,_AutoId:Qc,_ByteString:vt,_DatabaseId:Ni,_DocumentKey:ae,_EmptyAuthCredentialsProvider:Gx,_FieldPath:gt,_cast:qr,_logWarn:As,_validateIsNotUsedTogether:Yx,addDoc:cu,collection:Ne,connectFirestoreEmulator:lw,deleteDoc:Pi,doc:cn,ensureFirestoreConfigured:hm,executeWrite:uu,getDocs:Ce,getFirestore:cw,query:je,serverTimestamp:wk,updateDoc:js,where:de},Symbol.toStringTag,{value:"Module"}));function xw(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const _k=xw,bw=new va("auth","Firebase",xw());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vc=new Ff("@firebase/auth");function Ek(t,...e){vc.logLevel<=we.WARN&&vc.warn(`Auth (${Li}): ${t}`,...e)}function jl(t,...e){vc.logLevel<=we.ERROR&&vc.error(`Auth (${Li}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nr(t,...e){throw bm(t,...e)}function On(t,...e){return bm(t,...e)}function ww(t,e,n){const r={..._k(),[e]:n};return new va("auth","Firebase",r).create(e,{appName:t.name})}function bs(t){return ww(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function bm(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return bw.create(t,...e)}function he(t,e,...n){if(!t)throw bm(e,...n)}function Bn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw jl(e),new Error(e)}function rr(t,e){t||Bn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mh(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function Sk(){return Ly()==="http:"||Ly()==="https:"}function Ly(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tk(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sk()||US()||"connection"in navigator)?navigator.onLine:!0}function Ik(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ca{constructor(e,n){this.shortDelay=e,this.longDelay=n,rr(n>e,"Short delay should be less than long delay!"),this.isMobile=LS()||$S()}get(){return Tk()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wm(t,e){rr(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _w{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Bn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Bn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Bn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nk={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kk=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ak=new Ca(3e4,6e4);function _m(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function qi(t,e,n,r,s={}){return Ew(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=xa({key:t.config.apiKey,...o}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:u,...i};return zS()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&Mi(t.emulatorConfig.host)&&(d.credentials="include"),_w.fetch()(await Sw(t,t.config.apiHost,n,c),d)})}async function Ew(t,e,n){t._canInitEmulator=!1;const r={...Nk,...e};try{const s=new jk(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw fl(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw fl(t,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw fl(t,"email-already-in-use",o);if(u==="USER_DISABLED")throw fl(t,"user-disabled",o);const f=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw ww(t,f,d);nr(t,f)}}catch(s){if(s instanceof or)throw s;nr(t,"network-request-failed",{message:String(s)})}}async function Ck(t,e,n,r,s={}){const i=await qi(t,e,n,r,s);return"mfaPendingCredential"in i&&nr(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function Sw(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?wm(t.config,s):`${t.config.apiScheme}://${s}`;return kk.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}class jk{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(On(this.auth,"network-request-failed")),Ak.get())})}}function fl(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=On(t,e,r);return s.customData._tokenResponse=n,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Pk(t,e){return qi(t,"POST","/v1/accounts:delete",e)}async function xc(t,e){return qi(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fo(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Rk(t,e=!1){const n=Mt(t),r=await n.getIdToken(e),s=Em(r);he(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Fo(hd(s.auth_time)),issuedAtTime:Fo(hd(s.iat)),expirationTime:Fo(hd(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function hd(t){return Number(t)*1e3}function Em(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return jl("JWT malformed, contained fewer than 3 sections"),null;try{const s=kx(n);return s?JSON.parse(s):(jl("Failed to decode base64 JWT payload"),null)}catch(s){return jl("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Fy(t){const e=Em(t);return he(e,"internal-error"),he(typeof e.exp<"u","internal-error"),he(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ha(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof or&&Dk(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function Dk({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ok{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lh{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Fo(this.lastLoginAt),this.creationTime=Fo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bc(t){var m;const e=t.auth,n=await t.getIdToken(),r=await ha(t,xc(e,{idToken:n}));he(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(m=s.providerUserInfo)!=null&&m.length?Tw(s.providerUserInfo):[],o=Mk(t.providerData,i),c=t.isAnonymous,u=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=c?u:!1,f={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Lh(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,f)}async function Vk(t){const e=Mt(t);await bc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Mk(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Tw(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Lk(t,e){const n=await Ew(t,{},async()=>{const r=xa({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await Sw(t,s,"/v1/token",`key=${i}`),c=await t._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:c,body:r};return t.emulatorConfig&&Mi(t.emulatorConfig.host)&&(u.credentials="include"),_w.fetch()(o,u)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Fk(t,e){return qi(t,"POST","/v2/accounts:revokeToken",_m(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fi{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){he(e.idToken,"internal-error"),he(typeof e.idToken<"u","internal-error"),he(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Fy(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){he(e.length!==0,"internal-error");const n=Fy(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(he(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await Lk(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new fi;return r&&(he(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(he(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(he(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new fi,this.toJSON())}_performRefresh(){return Bn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gr(t,e){he(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class gn{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new Ok(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Lh(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ha(this,this.stsTokenManager.getToken(this.auth,e));return he(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return Rk(this,e)}reload(){return Vk(this)}_assign(e){this!==e&&(he(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new gn({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){he(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await bc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Cn(this.auth.app))return Promise.reject(bs(this.auth));const e=await this.getIdToken();return await ha(this,Pk(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,c=n.tenantId??void 0,u=n._redirectEventId??void 0,d=n.createdAt??void 0,f=n.lastLoginAt??void 0,{uid:m,emailVerified:g,isAnonymous:T,providerData:N,stsTokenManager:C}=n;he(m&&C,e,"internal-error");const P=fi.fromJSON(this.name,C);he(typeof m=="string",e,"internal-error"),gr(r,e.name),gr(s,e.name),he(typeof g=="boolean",e,"internal-error"),he(typeof T=="boolean",e,"internal-error"),gr(i,e.name),gr(o,e.name),gr(c,e.name),gr(u,e.name),gr(d,e.name),gr(f,e.name);const w=new gn({uid:m,auth:e,email:s,emailVerified:g,displayName:r,isAnonymous:T,photoURL:o,phoneNumber:i,tenantId:c,stsTokenManager:P,createdAt:d,lastLoginAt:f});return N&&Array.isArray(N)&&(w.providerData=N.map(_=>({..._}))),u&&(w._redirectEventId=u),w}static async _fromIdTokenResponse(e,n,r=!1){const s=new fi;s.updateFromServerResponse(n);const i=new gn({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await bc(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];he(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Tw(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new fi;c.updateFromIdToken(r);const u=new gn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Lh(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zy=new Map;function qn(t){rr(t instanceof Function,"Expected a class definition");let e=zy.get(t);return e?(rr(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,zy.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iw{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Iw.type="NONE";const Uy=Iw;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pl(t,e,n){return`firebase:${t}:${e}:${n}`}class mi{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Pl(this.userKey,s.apiKey,i),this.fullPersistenceKey=Pl("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await xc(this.auth,{idToken:e}).catch(()=>{});return n?gn._fromGetAccountInfoResponse(this.auth,n,e):null}return gn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new mi(qn(Uy),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||qn(Uy);const o=Pl(r,e.config.apiKey,e.name);let c=null;for(const d of n)try{const f=await d._get(o);if(f){let m;if(typeof f=="string"){const g=await xc(e,{idToken:f}).catch(()=>{});if(!g)break;m=await gn._fromGetAccountInfoResponse(e,g,f)}else m=gn._fromJSON(e,f);d!==i&&(c=m),i=d;break}}catch{}const u=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new mi(i,e,r):(i=u[0],c&&await i._set(o,c.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new mi(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $y(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Cw(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Nw(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Pw(e))return"Blackberry";if(Rw(e))return"Webos";if(kw(e))return"Safari";if((e.includes("chrome/")||Aw(e))&&!e.includes("edge/"))return"Chrome";if(jw(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Nw(t=Ct()){return/firefox\//i.test(t)}function kw(t=Ct()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Aw(t=Ct()){return/crios\//i.test(t)}function Cw(t=Ct()){return/iemobile/i.test(t)}function jw(t=Ct()){return/android/i.test(t)}function Pw(t=Ct()){return/blackberry/i.test(t)}function Rw(t=Ct()){return/webos/i.test(t)}function Sm(t=Ct()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function zk(t=Ct()){var e;return Sm(t)&&!!((e=window.navigator)!=null&&e.standalone)}function Uk(){return BS()&&document.documentMode===10}function Dw(t=Ct()){return Sm(t)||jw(t)||Rw(t)||Pw(t)||/windows phone/i.test(t)||Cw(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ow(t,e=[]){let n;switch(t){case"Browser":n=$y(Ct());break;case"Worker":n=`${$y(Ct())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Li}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $k{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,c)=>{try{const u=e(i);o(u)}catch(u){c(u)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Bk(t,e={}){return qi(t,"GET","/v2/passwordPolicy",_m(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qk=6;class Hk{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??qk,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wk{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new By(this),this.idTokenSubscription=new By(this),this.beforeStateQueue=new $k(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=bw,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=qn(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await mi.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await xc(this,{idToken:e}),r=await gn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Cn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,c=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===c)&&(u!=null&&u.user)&&(r=u.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return he(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await bc(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Ik()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Cn(this.app))return Promise.reject(bs(this));const n=e?Mt(e):null;return n&&he(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&he(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Cn(this.app)?Promise.reject(bs(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Cn(this.app)?Promise.reject(bs(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(qn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Bk(this),n=new Hk(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new va("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await Fk(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&qn(e)||this._popupRedirectResolver;he(n,this,"argument-error"),this.redirectPersistenceManager=await mi.create(this,[qn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(he(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,r,s);return()=>{o=!0,u()}}else{const u=e.addObserver(n);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return he(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ow(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Cn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&Ek(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Tm(t){return Mt(t)}class By{constructor(e){this.auth=e,this.observer=null,this.addObserver=XS(n=>this.observer=n)}get next(){return he(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Im={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Qk(t){Im=t}function Gk(t){return Im.loadJS(t)}function Kk(){return Im.gapiScript}function Yk(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xk(t,e){const n=Uf(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(Is(i,e??{}))return s;nr(s,"already-initialized")}return n.initialize({options:e})}function Jk(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(qn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Zk(t,e,n){const r=Tm(t);he(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!!(n!=null&&n.disableWarnings),i=Vw(e),{host:o,port:c}=eA(e),u=c===null?"":`:${c}`,d={url:`${i}//${o}${u}/`},f=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){he(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),he(Is(d,r.config.emulator)&&Is(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,Mi(o)?(Px(`${i}//${o}${u}`),Rx("Auth",!0)):tA()}function Vw(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function eA(t){const e=Vw(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:qy(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:qy(o)}}}function qy(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function tA(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mw{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Bn("not implemented")}_getIdTokenResponse(e){return Bn("not implemented")}_linkToIdToken(e,n){return Bn("not implemented")}_getReauthenticationResolver(e){return Bn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pi(t,e){return Ck(t,"POST","/v1/accounts:signInWithIdp",_m(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nA="http://localhost";class Ps extends Mw{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Ps(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):nr("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Ps(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return pi(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,pi(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,pi(e,n)}buildRequest(){const e={requestUri:nA,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=xa(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lw{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ja extends Lw{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _r extends ja{constructor(){super("facebook.com")}static credential(e){return Ps._fromParams({providerId:_r.PROVIDER_ID,signInMethod:_r.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return _r.credentialFromTaggedObject(e)}static credentialFromError(e){return _r.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return _r.credential(e.oauthAccessToken)}catch{return null}}}_r.FACEBOOK_SIGN_IN_METHOD="facebook.com";_r.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Er extends ja{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Ps._fromParams({providerId:Er.PROVIDER_ID,signInMethod:Er.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Er.credentialFromTaggedObject(e)}static credentialFromError(e){return Er.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Er.credential(n,r)}catch{return null}}}Er.GOOGLE_SIGN_IN_METHOD="google.com";Er.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr extends ja{constructor(){super("github.com")}static credential(e){return Ps._fromParams({providerId:Sr.PROVIDER_ID,signInMethod:Sr.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Sr.credentialFromTaggedObject(e)}static credentialFromError(e){return Sr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Sr.credential(e.oauthAccessToken)}catch{return null}}}Sr.GITHUB_SIGN_IN_METHOD="github.com";Sr.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tr extends ja{constructor(){super("twitter.com")}static credential(e,n){return Ps._fromParams({providerId:Tr.PROVIDER_ID,signInMethod:Tr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Tr.credentialFromTaggedObject(e)}static credentialFromError(e){return Tr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Tr.credential(n,r)}catch{return null}}}Tr.TWITTER_SIGN_IN_METHOD="twitter.com";Tr.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ri{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await gn._fromIdTokenResponse(e,r,s),o=Hy(r);return new Ri({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=Hy(r);return new Ri({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function Hy(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wc extends or{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,wc.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new wc(e,n,r,s)}}function Fw(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?wc._fromErrorAndOperation(t,i,e,r):i})}async function rA(t,e,n=!1){const r=await ha(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Ri._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sA(t,e,n=!1){const{auth:r}=t;if(Cn(r.app))return Promise.reject(bs(r));const s="reauthenticate";try{const i=await ha(t,Fw(r,s,e,t),n);he(i.idToken,r,"internal-error");const o=Em(i.idToken);he(o,r,"internal-error");const{sub:c}=o;return he(t.uid===c,r,"user-mismatch"),Ri._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&nr(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iA(t,e,n=!1){if(Cn(t.app))return Promise.reject(bs(t));const r="signIn",s=await Fw(t,r,e),i=await Ri._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}function oA(t,e,n,r){return Mt(t).onIdTokenChanged(e,n,r)}function aA(t,e,n){return Mt(t).beforeAuthStateChanged(e,n)}const _c="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zw{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(_c,"1"),this.storage.removeItem(_c),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lA=1e3,cA=10;class Uw extends zw{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Dw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,c,u)=>{this.notifyListeners(o,u)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);Uk()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,cA):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},lA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Uw.type="LOCAL";const uA=Uw;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $w extends zw{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}$w.type="SESSION";const Bw=$w;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dA(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class du{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new du(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async d=>d(n.origin,i)),u=await dA(c);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}du.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nm(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hA{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,u)=>{const d=Nm("",20);s.port1.start();const f=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(m){const g=m;if(g.data.eventId===d)switch(g.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vn(){return window}function fA(t){Vn().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qw(){return typeof Vn().WorkerGlobalScope<"u"&&typeof Vn().importScripts=="function"}async function mA(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function pA(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function gA(){return qw()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hw="firebaseLocalStorageDb",yA=1,Ec="firebaseLocalStorage",Ww="fbase_key";class Pa{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function hu(t,e){return t.transaction([Ec],e?"readwrite":"readonly").objectStore(Ec)}function vA(){const t=indexedDB.deleteDatabase(Hw);return new Pa(t).toPromise()}function Fh(){const t=indexedDB.open(Hw,yA);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Ec,{keyPath:Ww})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Ec)?e(r):(r.close(),await vA(),e(await Fh()))})})}async function Wy(t,e,n){const r=hu(t,!0).put({[Ww]:e,value:n});return new Pa(r).toPromise()}async function xA(t,e){const n=hu(t,!1).get(e),r=await new Pa(n).toPromise();return r===void 0?null:r.value}function Qy(t,e){const n=hu(t,!0).delete(e);return new Pa(n).toPromise()}const bA=800,wA=3;class Qw{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Fh(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>wA)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return qw()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=du._getInstance(gA()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await mA(),!this.activeServiceWorker)return;this.sender=new hA(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||pA()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Fh();return await Wy(e,_c,"1"),await Qy(e,_c),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Wy(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>xA(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Qy(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=hu(s,!1).getAll();return new Pa(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),bA)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Qw.type="LOCAL";const _A=Qw;new Ca(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function EA(t,e){return e?qn(e):(he(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class km extends Mw{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return pi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return pi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return pi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function SA(t){return iA(t.auth,new km(t),t.bypassAuthState)}function TA(t){const{auth:e,user:n}=t;return he(n,e,"internal-error"),sA(n,new km(t),t.bypassAuthState)}async function IA(t){const{auth:e,user:n}=t;return he(n,e,"internal-error"),rA(n,new km(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gw{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return SA;case"linkViaPopup":case"linkViaRedirect":return IA;case"reauthViaPopup":case"reauthViaRedirect":return TA;default:nr(this.auth,"internal-error")}}resolve(e){rr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){rr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NA=new Ca(2e3,1e4);class ii extends Gw{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,ii.currentPopupAction&&ii.currentPopupAction.cancel(),ii.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return he(e,this.auth,"internal-error"),e}async onExecution(){rr(this.filter.length===1,"Popup operations only handle one event");const e=Nm();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(On(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(On(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ii.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(On(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,NA.get())};e()}}ii.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kA="pendingRedirect",Rl=new Map;class AA extends Gw{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Rl.get(this.auth._key());if(!e){try{const r=await CA(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Rl.set(this.auth._key(),e)}return this.bypassAuthState||Rl.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function CA(t,e){const n=RA(e),r=PA(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function jA(t,e){Rl.set(t._key(),e)}function PA(t){return qn(t._redirectPersistence)}function RA(t){return Pl(kA,t.config.apiKey,t.name)}async function DA(t,e,n=!1){if(Cn(t.app))return Promise.reject(bs(t));const r=Tm(t),s=EA(r,e),o=await new AA(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OA=10*60*1e3;class VA{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!MA(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!Kw(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(On(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=OA&&this.cachedEventUids.clear(),this.cachedEventUids.has(Gy(e))}saveEventToCache(e){this.cachedEventUids.add(Gy(e)),this.lastProcessedEventTime=Date.now()}}function Gy(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Kw({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function MA(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Kw(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LA(t,e={}){return qi(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,zA=/^https?/;async function UA(t){if(t.config.emulator)return;const{authorizedDomains:e}=await LA(t);for(const n of e)try{if($A(n))return}catch{}nr(t,"unauthorized-domain")}function $A(t){const e=Mh(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!zA.test(n))return!1;if(FA.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BA=new Ca(3e4,6e4);function Ky(){const t=Vn().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function qA(t){return new Promise((e,n)=>{var s,i,o;function r(){Ky(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ky(),n(On(t,"network-request-failed"))},timeout:BA.get()})}if((i=(s=Vn().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Vn().gapi)!=null&&o.load)r();else{const c=Yk("iframefcb");return Vn()[c]=()=>{gapi.load?r():n(On(t,"network-request-failed"))},Gk(`${Kk()}?onload=${c}`).catch(u=>n(u))}}).catch(e=>{throw Dl=null,e})}let Dl=null;function HA(t){return Dl=Dl||qA(t),Dl}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WA=new Ca(5e3,15e3),QA="__/auth/iframe",GA="emulator/auth/iframe",KA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},YA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function XA(t){const e=t.config;he(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?wm(e,GA):`https://${t.config.authDomain}/${QA}`,r={apiKey:e.apiKey,appName:t.name,v:Li},s=YA.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${xa(r).slice(1)}`}async function JA(t){const e=await HA(t),n=Vn().gapi;return he(n,t,"internal-error"),e.open({where:document.body,url:XA(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:KA,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=On(t,"network-request-failed"),c=Vn().setTimeout(()=>{i(o)},WA.get());function u(){Vn().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZA={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},eC=500,tC=600,nC="_blank",rC="http://localhost";class Yy{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function sC(t,e,n,r=eC,s=tC){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const u={...ZA,width:r.toString(),height:s.toString(),top:i,left:o},d=Ct().toLowerCase();n&&(c=Aw(d)?nC:n),Nw(d)&&(e=e||rC,u.scrollbars="yes");const f=Object.entries(u).reduce((g,[T,N])=>`${g}${T}=${N},`,"");if(zk(d)&&c!=="_self")return iC(e||"",c),new Yy(null);const m=window.open(e||"",c,f);he(m,t,"popup-blocked");try{m.focus()}catch{}return new Yy(m)}function iC(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oC="__/auth/handler",aC="emulator/auth/handler",lC=encodeURIComponent("fac");async function Xy(t,e,n,r,s,i){he(t.config.authDomain,t,"auth-domain-config-required"),he(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Li,eventId:s};if(e instanceof Lw){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",YS(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,m]of Object.entries({}))o[f]=m}if(e instanceof ja){const f=e.getScopes().filter(m=>m!=="");f.length>0&&(o.scopes=f.join(","))}t.tenantId&&(o.tid=t.tenantId);const c=o;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const u=await t._getAppCheckToken(),d=u?`#${lC}=${encodeURIComponent(u)}`:"";return`${cC(t)}?${xa(c).slice(1)}${d}`}function cC({config:t}){return t.emulator?wm(t,aC):`https://${t.authDomain}/${oC}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fd="webStorageSupport";class uC{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Bw,this._completeRedirectFn=DA,this._overrideRedirectResult=jA}async _openPopup(e,n,r,s){var o;rr((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await Xy(e,n,r,Mh(),s);return sC(e,i,Nm())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await Xy(e,n,r,Mh(),s);return fA(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(rr(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await JA(e),r=new VA(e);return n.register("authEvent",s=>(he(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(fd,{type:fd},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[fd];i!==void 0&&n(!!i),nr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=UA(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Dw()||kw()||Sm()}}const dC=uC;var Jy="@firebase/auth",Zy="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hC{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){he(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fC(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function mC(t){Ti(new Ns("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;he(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const u={apiKey:o,authDomain:c,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ow(t)},d=new Wk(r,s,i,u);return Jk(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Ti(new Ns("auth-internal",e=>{const n=Tm(e.getProvider("auth").getImmediate());return(r=>new hC(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Fr(Jy,Zy,fC(t)),Fr(Jy,Zy,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pC=5*60,gC=jx("authIdTokenMaxAge")||pC;let e0=null;const yC=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>gC)return;const s=n==null?void 0:n.token;e0!==s&&(e0=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function vC(t=Mx()){const e=Uf(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Xk(t,{popupRedirectResolver:dC,persistence:[_A,uA,Bw]}),r=jx("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=yC(i.toString());aA(n,o,()=>o(n.currentUser)),oA(n,c=>o(c))}}const s=Ax("auth");return s&&Zk(n,`http://${s}`),n}function xC(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}Qk({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=On("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",xC().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});mC("Browser");const bC={apiKey:"AIzaSyCQ9rfb6IqxK4NtfdCMo72OM6X-rKOD0w8",authDomain:"gioefeed.firebaseapp.com",projectId:"gioefeed",storageBucket:"gioefeed.firebasestorage.app",messagingSenderId:"223903372422",appId:"1:223903372422:web:97a455f3ceee9c89d1ad07"},Yw=Vx(bC),ge=cw(Yw);vC(Yw);const zh=Object.freeze(Object.defineProperty({__proto__:null,db:ge},Symbol.toStringTag,{value:"Module"}));function wC({onAuthSuccess:t,onDeveloperAccess:e}){const[n,r]=F.useState("login"),[s,i]=F.useState(""),[o,c]=F.useState(""),[u,d]=F.useState(""),[f,m]=F.useState(""),[g,T]=F.useState(""),[N,C]=F.useState(""),[P,w]=F.useState(""),[_,b]=F.useState(!1),[R,j]=F.useState(""),[M,v]=F.useState(""),[x,S]=F.useState(""),[k,A]=F.useState(""),[E,y]=F.useState(""),[L,Q]=F.useState(""),[B,ee]=F.useState(null),[O,$]=F.useState(""),[q,Z]=F.useState(""),[K,ce]=F.useState(""),ne=["C21","C24"],Y=(()=>{const X=new Date().getFullYear(),W=[];for(let fe=2021;fe<=X;fe++)W.push(`${fe}-${(fe+3).toString().slice(-2)}`);return W.reverse()})(),J=["What is your mother's maiden name?","What was the name of your first pet?","In which city were you born?","What is your favorite movie?","What was the name of your elementary school?","What is your favorite food?","What was your childhood nickname?","What is the name of your best friend?","What was your first car model?","What is your favorite color?"],xe=X=>X.toLowerCase().includes("admin")?/^\d{5}-admin-\d{3}$/.test(X.toLowerCase()):/^\d{5}-[a-zA-Z]{2,3}-\d{3}$/.test(X),se=async X=>{if(X.preventDefault(),w(""),!xe(s)){w("⚠️ Invalid PIN format. Expected format: 23054-ai-027");return}if(!o.trim()){w("⚠️ Please enter your password to continue.");return}b(!0);try{if(s==="00000-sye-001"&&o==="272833"){e&&e();return}if(s==="00000-dev-001"&&o==="dev@gioe2025"){t({pin:s,name:"Developer",isDeveloper:!0,isAdmin:!1});return}if(s.toLowerCase().includes("admin")){const Re=Ne(ge,"users"),Te=je(Re,de("pin","==",s)),et=await Ce(Te);if(et.empty){w("⚠️ Admin PIN not found. Please check your admin PIN."),b(!1);return}else{const Pt=et.docs[0],Qt=Pt.data();if(Qt.password!==o){w("⚠️ Incorrect password. Please check your password and try again."),b(!1);return}t({id:Pt.id,...Qt});return}}const W=Ne(ge,"users"),fe=je(W,de("pin","==",s)),qe=await Ce(fe);if(qe.empty){w("⚠️ PIN not found. Please check your PIN or sign up for a new account."),b(!1);return}const ze=qe.docs[0],We=ze.data();if(We.password!==o){w("⚠️ Incorrect password. Please check your password and try again."),b(!1);return}t({id:ze.id,...We})}catch(W){console.error("Login error:",W),w("Network error. Please try again."),b(!1)}},pe=async X=>{if(X.preventDefault(),w(""),!xe(s)){w("Invalid PIN format. Expected: 23054-ai-027");return}if(!u.trim()){w("Please enter your name");return}if(!f){w("Please select curriculum");return}if(!g){w("Please select semester");return}if(!N){w("Please select batch");return}if(!o.trim()||o.length<6){w("Password must be at least 6 characters");return}b(!0);try{const W=Ne(ge,"users"),fe=je(W,de("pin","==",s));if(!(await Ce(fe)).empty){w("⚠️ Account already exists with this PIN number. Please use a different PIN or login with existing account."),b(!1);return}const ze=s.match(/-([a-zA-Z]{2,3})-/);let We=ze?ze[1].toUpperCase():"";We={AI:"AI",EC:"ECE",EV:"EV"}[We]||We;const Te={pin:s,password:o,name:u,curriculum:f,batch:N,branch:`${We}-${f}`,runningSemester:g,isAdmin:!1,createdAt:new Date().toISOString(),securityQuestion1:M,securityAnswer1:x.toLowerCase().trim(),securityQuestion2:k,securityAnswer2:E.toLowerCase().trim()},et=await cu(W,Te);t({id:et.id,...Te})}catch(W){console.error("Signup error:",W),w("Network error. Please try again."),b(!1)}},oe=async X=>{if(X.preventDefault(),w(""),j(""),!xe(L)){w("Invalid PIN format. Expected: 23054-ai-027");return}b(!0);try{const W=Ne(ge,"users"),fe=je(W,de("pin","==",L)),qe=await Ce(fe);if(qe.empty){w("PIN not found. Please check your PIN or sign up."),b(!1);return}const We=qe.docs[0].data();if(!We.securityQuestion1||!We.securityQuestion2){w("Security questions not set for this account. Please contact admin."),b(!1);return}ee(We),r("security"),b(!1)}catch(W){console.error("Forgot password error:",W),w("Network error. Please try again."),b(!1)}},jt=async X=>{if(X.preventDefault(),w(""),!O.trim()||!q.trim()){w("Please answer both security questions");return}const W=O.toLowerCase().trim(),fe=q.toLowerCase().trim();W===B.securityAnswer1&&fe===B.securityAnswer2?(ce(B.password),j("Security questions verified! Your password is displayed below.")):w("Incorrect answers. Please try again.")};return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-slate-600 flex items-center justify-center p-4",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md",children:[a.jsx("div",{className:"flex items-center justify-center mb-6",children:a.jsx("img",{src:"/gioe.png",alt:"GIOES Logo",className:"w-32 h-32 object-contain"})}),a.jsx("h1",{className:"text-2xl font-bold text-center text-gray-800 mb-1",children:"Government Institute of Electronics"}),a.jsx("p",{className:"text-center text-sm text-gray-600 mb-4",children:"Secunderabad - Feedback Management System"}),a.jsxs("p",{className:"text-center text-gray-600 mb-8",children:[n==="login"&&"Login to continue",n==="signup"&&"Create your account",n==="forgot"&&"Recover your password",n==="security"&&"Answer security questions"]}),(n==="login"||n==="signup")&&a.jsxs("div",{className:"flex gap-2 mb-6",children:[a.jsxs("button",{onClick:()=>{r("login"),w(""),j("")},className:`flex-1 py-3 rounded-lg font-semibold transition-all ${n==="login"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx(vS,{size:18,className:"inline mr-2"}),"Login"]}),a.jsxs("button",{onClick:()=>{r("signup"),w(""),j("")},className:`flex-1 py-3 rounded-lg font-semibold transition-all ${n==="signup"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx(Tx,{size:18,className:"inline mr-2"}),"Sign Up"]})]}),n==="login"&&a.jsxs("form",{onSubmit:se,className:"space-y-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"PIN Number"}),a.jsx("input",{type:"text",value:s,onChange:X=>i(X.target.value),placeholder:"23054-ai-027",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Format: 5digits-branch-3digits"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Password"}),a.jsx("input",{type:"password",value:o,onChange:X=>c(X.target.value),placeholder:"Enter your password",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0})]}),P&&a.jsx("div",{className:"bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:P}),R&&a.jsx("div",{className:"bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm",children:R}),a.jsx("button",{type:"submit",disabled:_,className:"w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg",children:_?"Please wait...":"Login"}),a.jsx("div",{className:"mt-4 text-center",children:a.jsx("button",{type:"button",onClick:()=>{r("forgot"),w(""),j("")},className:"text-blue-600 hover:text-blue-800 text-sm font-medium",children:"Forgot Password?"})})]}),n==="signup"&&a.jsxs("form",{onSubmit:pe,className:"space-y-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"PIN Number"}),a.jsx("input",{type:"text",value:s,onChange:X=>i(X.target.value),placeholder:"23054-ai-027",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Format: 5digits-branch-3digits"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Password"}),a.jsx("input",{type:"password",value:o,onChange:X=>c(X.target.value),placeholder:"Create a password (min 6 characters)",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Full Name"}),a.jsx("input",{type:"text",value:u,onChange:X=>d(X.target.value),placeholder:"Enter your full name",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Curriculum"}),a.jsxs("select",{value:f,onChange:X=>m(X.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0,children:[a.jsx("option",{value:"",children:"Select Curriculum"}),ne.map(X=>a.jsx("option",{value:X,children:X},X))]}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Your batch curriculum (C21 or C24)"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Current Semester"}),a.jsxs("select",{value:g,onChange:X=>T(X.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0,children:[a.jsx("option",{value:"",children:"Select Semester"}),["1","2","3","4","5"].map(X=>a.jsxs("option",{value:X,children:["Semester ",X]},X))]}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Your current running semester"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Batch"}),a.jsxs("select",{value:N,onChange:X=>C(X.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0,children:[a.jsx("option",{value:"",children:"Select Batch"}),Y.map(X=>a.jsx("option",{value:X,children:X},X))]}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Your admission batch year"})]}),a.jsxs("div",{className:"bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4",children:[a.jsx("h3",{className:"text-sm font-semibold text-yellow-800 mb-3",children:"Security Questions (For Password Recovery)"}),a.jsxs("div",{className:"space-y-3",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Security Question 1"}),a.jsxs("select",{value:M,onChange:X=>v(X.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",required:!0,children:[a.jsx("option",{value:"",children:"Select a question"}),J.map((X,W)=>a.jsx("option",{value:X,children:X},W))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Answer 1"}),a.jsx("input",{type:"text",value:x,onChange:X=>S(X.target.value),placeholder:"Enter your answer",className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Security Question 2"}),a.jsxs("select",{value:k,onChange:X=>A(X.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",required:!0,children:[a.jsx("option",{value:"",children:"Select a different question"}),J.filter(X=>X!==M).map((X,W)=>a.jsx("option",{value:X,children:X},W))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Answer 2"}),a.jsx("input",{type:"text",value:E,onChange:X=>y(X.target.value),placeholder:"Enter your answer",className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm",required:!0})]})]}),a.jsx("p",{className:"text-xs text-yellow-700 mt-2",children:"These questions will help you recover your password if you forget it."})]}),P&&a.jsx("div",{className:"bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:P}),R&&a.jsx("div",{className:"bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm",children:R}),a.jsx("button",{type:"submit",disabled:_,className:"w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg",children:_?"Please wait...":"Sign Up & Continue"})]}),n==="forgot"&&a.jsxs("form",{onSubmit:oe,className:"space-y-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"PIN Number"}),a.jsx("input",{type:"text",value:L,onChange:X=>Q(X.target.value),placeholder:"23054-ai-027",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Enter your PIN to recover password"})]}),P&&a.jsx("div",{className:"bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:P}),R&&a.jsx("div",{className:"bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm",children:R}),a.jsx("button",{type:"submit",disabled:_,className:"w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg",children:_?"Please wait...":"Continue"}),a.jsx("div",{className:"mt-4 text-center",children:a.jsx("button",{type:"button",onClick:()=>{r("login"),w(""),j("")},className:"text-blue-600 hover:text-blue-800 text-sm font-medium",children:"Back to Login"})})]}),n==="security"&&B&&a.jsxs("form",{onSubmit:jt,className:"space-y-4",children:[a.jsx("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4",children:a.jsxs("p",{className:"text-sm text-blue-800",children:[a.jsx("strong",{children:"PIN:"})," ",B.pin,a.jsx("br",{}),a.jsx("strong",{children:"Name:"})," ",B.name]})}),a.jsxs("div",{children:[a.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:["Question 1: ",B.securityQuestion1]}),a.jsx("input",{type:"text",value:O,onChange:X=>$(X.target.value),placeholder:"Enter your answer",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0})]}),a.jsxs("div",{children:[a.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:["Question 2: ",B.securityQuestion2]}),a.jsx("input",{type:"text",value:q,onChange:X=>Z(X.target.value),placeholder:"Enter your answer",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",required:!0})]}),K&&a.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-green-800 mb-2",children:a.jsx("strong",{children:"Your Password:"})}),a.jsx("div",{className:"bg-white border border-green-300 rounded px-3 py-2 font-mono text-lg text-center",children:K}),a.jsx("p",{className:"text-xs text-green-700 mt-2",children:"Please save this password and use it to login."})]}),P&&a.jsx("div",{className:"bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:P}),R&&a.jsx("div",{className:"bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm",children:R}),a.jsx("button",{type:"submit",disabled:_||K,className:"w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg",children:K?"Password Recovered":"Verify Answers"}),a.jsxs("div",{className:"mt-4 text-center space-x-4",children:[a.jsx("button",{type:"button",onClick:()=>{r("forgot"),ee(null),$(""),Z(""),ce(""),w(""),j("")},className:"text-blue-600 hover:text-blue-800 text-sm font-medium",children:"Back"}),K&&a.jsx("button",{type:"button",onClick:()=>{r("login"),ee(null),$(""),Z(""),ce(""),w(""),j("")},className:"text-green-600 hover:text-green-800 text-sm font-medium",children:"Go to Login"})]})]}),a.jsx("div",{className:"mt-6 text-center",children:a.jsxs("p",{className:"text-xs text-gray-500",children:[a.jsx(Hc,{size:12,className:"inline mr-1"}),"Secure authentication with Firebase"]})})]})})}function t0({rating:t,onChange:e,disabled:n=!1}){return a.jsx("div",{className:"flex gap-1",children:[1,2,3,4,5].map(r=>a.jsx("button",{type:"button",onClick:()=>!n&&e(r),disabled:n,className:`transition-all ${n?"cursor-default":"cursor-pointer hover:scale-110"}`,children:a.jsx(Si,{size:20,className:`${r<=t?"fill-amber-400 text-amber-400":"fill-none text-gray-300"} transition-colors`})},r))})}const Hn=[{id:"q1",text:"How the Teacher covered entire Syllabus as prescribed by University/College/Board?"},{id:"q2",text:"How the Teacher covered relevant topics beyond syllabus?"},{id:"q3",text:"Effectiveness of Teacher in terms of Technical Content / Course Material"},{id:"q4",text:"Effectiveness of Teacher in terms of Communication and Presentation Skills"},{id:"q5",text:"Effectiveness of Teacher in terms of use of Technology"},{id:"q6",text:"Pace on which contents were covered"},{id:"q7",text:"Motivation and Inspiration for students to learn"},{id:"q8",text:"Support for the development of Students skill in terms of Practical Demonstration"},{id:"q9",text:"Support for the development of Students skill in terms of Hands on Training"},{id:"q10",text:"Clarity of expectations of students"},{id:"q11",text:"Willingness to offer help and advice to Students"}],Xw=["1","2","3","4","5"];function _C({studentInfo:t,facultySubjects:e,onBack:n}){const[r,s]=F.useState({}),[i,o]=F.useState({}),[c,u]=F.useState(!1),[d,f]=F.useState(!1),[m,g]=F.useState(""),[T,N]=F.useState(!1);F.useEffect(()=>{(async()=>{try{const{db:R}=await si(async()=>{const{db:E}=await Promise.resolve().then(()=>zh);return{db:E}},void 0),{collection:j,query:M,where:v,getDocs:x}=await si(async()=>{const{collection:E,query:y,where:L,getDocs:Q}=await Promise.resolve().then(()=>Vh);return{collection:E,query:y,where:L,getDocs:Q}},void 0),S=j(R,"feedback"),k=M(S,v("pin","==",t.pin),v("branch","==",t.branch),v("semester","==",t.semester),v("batch","==",t.batch)),A=await x(k);if(!A.empty){const E=A.docs[0].data();if(N(!0),E.ratings){const y={};E.ratings.forEach(L=>{y[L.subcode]||(y[L.subcode]={}),y[L.subcode][L.questionId]=L.rating}),s(y)}E.comments&&o(E.comments)}}catch(R){console.error("Error loading existing feedback:",R)}})()},[]);const C=(b,R,j)=>{s(M=>({...M,[b]:{...M[b]||{},[R]:j}}))},P=(b,R)=>{o(j=>({...j,[b]:R}))},w=()=>{var b;for(const R of e)for(const j of Hn)if(!((b=r[R.subcode])!=null&&b[j.id]))return!1;return!0},_=async()=>{if(!w()){g("Please rate all faculty members for all questions");return}u(!0),g("");const b={ratings:[],comments:[]};e.forEach(R=>{Hn.forEach(j=>{b.ratings.push({subcode:R.subcode,questionId:j.id,rating:r[R.subcode][j.id]})}),i[R.subcode]&&b.comments.push({subcode:R.subcode,comment:i[R.subcode]})});try{const{db:R}=await si(async()=>{const{db:ee}=await Promise.resolve().then(()=>zh);return{db:ee}},void 0),{collection:j,addDoc:M,updateDoc:v,doc:x,serverTimestamp:S,query:k,where:A,getDocs:E,deleteDoc:y}=await si(async()=>{const{collection:ee,addDoc:O,updateDoc:$,doc:q,serverTimestamp:Z,query:K,where:ce,getDocs:ne,deleteDoc:le}=await Promise.resolve().then(()=>Vh);return{collection:ee,addDoc:O,updateDoc:$,doc:q,serverTimestamp:Z,query:K,where:ce,getDocs:ne,deleteDoc:le}},void 0),L=j(R,"feedback"),Q=k(L,A("pin","==",t.pin),A("branch","==",t.branch),A("semester","==",t.semester),A("batch","==",t.batch)),B=await E(Q);if(!B.empty){const ee=B.docs.map(O=>y(O.ref));await Promise.all(ee)}await M(L,{pin:t.pin,branch:t.branch,semester:t.semester,batch:t.batch,ratings:b.ratings,comments:b.comments,submittedAt:S()}),f(!0)}catch(R){console.error("Error submitting feedback:",R),g("Network error. Please try again."),u(!1)}};return d?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8 max-w-md text-center",children:[a.jsx("div",{className:"bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center",children:a.jsx(Ex,{size:40,className:"text-green-600"})}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-4",children:T?"Updated Successfully!":"Thank You!"}),a.jsxs("p",{className:"text-gray-600 mb-6",children:["Your feedback has been ",T?"updated":"submitted"," successfully. Your input helps us improve the quality of education."]}),a.jsx("button",{onClick:n,className:"bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all",children:"Back to Menu"})]})}):a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-2 sm:p-4 py-4 sm:py-8",children:a.jsx("div",{className:"max-w-6xl mx-auto",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-4 sm:p-8",children:[a.jsxs("div",{className:"mb-6 sm:mb-8",children:[a.jsxs("h1",{className:"text-xl sm:text-3xl font-bold text-gray-800 mb-2",children:["Faculty Feedback Form ",T&&a.jsx("span",{className:"text-blue-600 text-base sm:text-xl",children:"(Editing)"})]}),a.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4",children:[a.jsxs("p",{className:"text-sm sm:text-base text-gray-600",children:["PIN: ",t.pin," | Branch: ",t.branch]}),a.jsxs("div",{className:"bg-blue-100 border-2 border-blue-500 px-3 py-1 sm:px-4 sm:py-2 rounded-lg w-fit",children:[a.jsx("span",{className:"text-xs sm:text-sm text-blue-600 font-semibold",children:"Semester: "}),a.jsx("span",{className:"text-lg sm:text-xl font-bold text-blue-700",children:t.semester})]}),a.jsxs("p",{className:"text-sm sm:text-base text-gray-600",children:["Batch: ",t.batch]})]})]}),a.jsx("div",{className:"hidden lg:block overflow-x-auto",children:a.jsxs("table",{className:"w-full border-collapse",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"border border-gray-300 bg-blue-50 p-4 text-left font-semibold text-gray-700 sticky left-0 z-10",children:"Questions"}),e.map(b=>a.jsxs("th",{className:"border border-gray-300 bg-blue-50 p-4 text-center font-semibold text-gray-700 min-w-[150px]",children:[a.jsx("div",{className:"text-sm font-bold",children:b.subcode}),a.jsx("div",{className:"text-xs text-gray-500 mt-1",children:b.subject})]},b.subcode))]})}),a.jsxs("tbody",{children:[Hn.map((b,R)=>a.jsxs("tr",{children:[a.jsxs("td",{className:"border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10",children:[R+1,". ",b.text]}),e.map(j=>{var M;return a.jsx("td",{className:"border border-gray-300 p-4 text-center",children:a.jsx("div",{className:"flex justify-center",children:a.jsx(t0,{rating:((M=r[j.subcode])==null?void 0:M[b.id])||0,onChange:v=>C(j.subcode,b.id,v)})})},`${j.subcode}-${b.id}`)})]},b.id)),a.jsxs("tr",{children:[a.jsx("td",{className:"border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10",children:"Comments (Optional)"}),e.map(b=>a.jsx("td",{className:"border border-gray-300 p-4",children:a.jsx("textarea",{value:i[b.subcode]||"",onChange:R=>P(b.subcode,R.target.value),placeholder:"Enter your comments...",className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none",rows:3})},`${b.subcode}-comment`))]})]})]})}),a.jsx("div",{className:"lg:hidden space-y-4",children:e.map(b=>a.jsxs("div",{className:"border-2 border-blue-200 rounded-xl overflow-hidden",children:[a.jsxs("div",{className:"bg-blue-50 p-4 border-b-2 border-blue-200",children:[a.jsx("div",{className:"text-base font-bold text-gray-800",children:b.subcode}),a.jsx("div",{className:"text-sm text-gray-600 mt-1",children:b.subject})]}),a.jsxs("div",{className:"p-4 space-y-4",children:[Hn.map((R,j)=>{var M;return a.jsxs("div",{className:"pb-4 border-b border-gray-200 last:border-b-0",children:[a.jsxs("div",{className:"text-sm font-medium text-gray-700 mb-2",children:[j+1,". ",R.text]}),a.jsx("div",{className:"flex justify-center py-2",children:a.jsx(t0,{rating:((M=r[b.subcode])==null?void 0:M[R.id])||0,onChange:v=>C(b.subcode,R.id,v)})})]},R.id)}),a.jsxs("div",{className:"pt-2",children:[a.jsx("label",{className:"text-sm font-medium text-gray-700 mb-2 block",children:"Comments (Optional)"}),a.jsx("textarea",{value:i[b.subcode]||"",onChange:R=>P(b.subcode,R.target.value),placeholder:"Enter your comments...",className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm",rows:3})]})]})]},b.subcode))}),m&&a.jsx("div",{className:"mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:m}),a.jsxs("div",{className:"mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-end",children:[a.jsx("button",{onClick:n,className:"w-full sm:w-auto px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all",children:"Back"}),a.jsxs("button",{onClick:_,disabled:c||!w(),className:"w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",children:[c?"Submitting...":"Submit Feedback",a.jsx(ES,{size:20})]})]})]})})})}function EC({userData:t,onBack:e}){const[n,r]=F.useState([]),[s,i]=F.useState(!0),[o,c]=F.useState(""),[u,d]=F.useState("");F.useEffect(()=>{f()},[]);const f=async()=>{i(!0),c("");const m=sessionStorage.getItem("selectedSemester"),g=m||t.runningSemester;console.log("=== SEMESTER SELECTION DEBUG ==="),console.log("Selected from sessionStorage:",m),console.log("Running semester from userData:",t.runningSemester),console.log("Final semester to use:",g),console.log("================================"),d(g);const T={pin:t.pin,branch:t.branch,semester:g};console.log("Fetching faculty for:",T);try{const N=Ne(ge,"feedback"),C=je(N,de("pin","==",T.pin),de("branch","==",T.branch),de("semester","==",T.semester)),P=await Ce(C),w=Ne(ge,"faculty_subjects"),_=je(w,de("branch","==",T.branch),de("semester","==",T.semester)),b=await Ce(_);if(b.empty){c(`No faculty found for Branch: ${T.branch}, Semester: ${T.semester}`),console.log("Query params:",{branch:T.branch,semester:T.semester}),i(!1);return}const R=b.docs.filter(j=>j.data().isActive!==!1).map(j=>({subject:j.data().subject,subcode:j.data().subcode,faculty:j.data().faculty}));if(R.length===0){c(`No active subjects found for Branch: ${T.branch}, Semester: ${T.semester}`),i(!1);return}r(R)}catch(N){console.error("Error fetching faculty:",N),c("Network error. Please try again.")}finally{i(!1)}};if(s)return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading feedback form..."})]})});if(o)return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8 max-w-md text-center",children:[a.jsx("p",{className:"text-red-600 mb-4",children:o}),a.jsx("button",{onClick:e,className:"bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all",children:"Go Back"})]})});if(n.length>0){const m={pin:t.pin,branch:t.branch,semester:u,batch:t.batch};return a.jsx(_C,{studentInfo:m,facultySubjects:n,onBack:e})}return null}function SC({pin:t,onBack:e}){var m;const[n,r]=F.useState(null),[s,i]=F.useState([]),[o,c]=F.useState(!0);F.useEffect(()=>{u()},[t]);const u=async()=>{c(!0);try{const g=Ne(ge,"feedback"),T=je(g,de("pin","==",t)),N=await Ce(T);if(!N.empty){const C={id:N.docs[0].id,...N.docs[0].data()};r(C);const P=Ne(ge,"faculty_subjects"),w=je(P,de("branch","==",C.branch),de("semester","==",C.semester)),b=(await Ce(w)).docs.map(R=>R.data());i(b)}}catch(g){console.error("Error fetching feedback:",g)}c(!1)},d=(g,T)=>{if(!n||!n.ratings)return 0;const N=n.ratings.find(C=>C.subcode===g&&C.questionId===T);return N?N.rating:0},f=g=>{if(!n||!n.comments)return"";const T=n.comments.find(N=>N.subcode===g);return T?T.comment:""};return o?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading feedback details..."})]})}):n?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 py-8",children:a.jsxs("div",{className:"max-w-6xl mx-auto",children:[a.jsxs("button",{onClick:e,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm",children:[a.jsx(Mn,{size:20}),"Back to Dashboard"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"mb-8",children:[a.jsx("h1",{className:"text-3xl font-bold text-gray-800 mb-4",children:"Anonymous Feedback Details"}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg",children:[a.jsxs("div",{children:[a.jsx("p",{className:"text-sm text-gray-600",children:"Branch"}),a.jsx("p",{className:"font-semibold text-gray-800",children:n.branch})]}),a.jsxs("div",{children:[a.jsx("p",{className:"text-sm text-gray-600",children:"Semester"}),a.jsx("p",{className:"font-semibold text-gray-800",children:n.semester})]}),a.jsxs("div",{children:[a.jsx("p",{className:"text-sm text-gray-600",children:"Submitted"}),a.jsx("p",{className:"font-semibold text-gray-800",children:(m=n.submittedAt)!=null&&m.toDate?n.submittedAt.toDate().toLocaleDateString():"N/A"})]})]}),a.jsx("div",{className:"mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3",children:a.jsxs("p",{className:"text-sm text-blue-800",children:[a.jsx("strong",{children:"🔒 Privacy:"})," Student identity is hidden to maintain anonymity and encourage honest feedback."]})})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full border-collapse",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{className:"border border-gray-300 bg-slate-50 p-4 text-left font-semibold text-gray-700 sticky left-0 z-10",children:"Questions"}),s.map(g=>a.jsxs("th",{className:"border border-gray-300 bg-slate-50 p-4 text-center font-semibold text-gray-700 min-w-[200px]",children:[a.jsx("div",{className:"text-sm",children:g.subject}),a.jsx("div",{className:"text-xs text-gray-500 mt-1",children:g.subcode}),a.jsx("div",{className:"text-sm font-normal mt-1",children:g.faculty})]},g.subcode))]})}),a.jsxs("tbody",{children:[Hn.map((g,T)=>a.jsxs("tr",{children:[a.jsxs("td",{className:"border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10",children:[T+1,". ",g.text]}),s.map(N=>a.jsxs("td",{className:"border border-gray-300 p-4 text-center",children:[a.jsx("div",{className:"flex justify-center gap-1",children:[1,2,3,4,5].map(C=>a.jsx(Si,{size:20,className:C<=d(N.subcode,g.id)?"fill-amber-400 text-amber-400":"fill-none text-gray-300"},C))}),a.jsxs("p",{className:"text-sm text-gray-600 mt-1",children:[d(N.subcode,g.id),"/5"]})]},`${N.subcode}-${g.id}`))]},g.id)),a.jsxs("tr",{children:[a.jsx("td",{className:"border border-gray-300 p-4 bg-gray-50 font-medium text-gray-700 sticky left-0 z-10",children:"Comments"}),s.map(g=>a.jsx("td",{className:"border border-gray-300 p-4",children:a.jsx("p",{className:"text-sm text-gray-700",children:f(g.subcode)||"No comments"})},`${g.subcode}-comment`))]})]})]})})]})]})}):a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("p",{className:"text-gray-600",children:"Feedback not found"}),a.jsx("button",{onClick:e,className:"mt-4 px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all",children:"Go Back"})]})})}function TC({branch:t,semester:e,onBack:n}){const[r,s]=F.useState(null),[i,o]=F.useState(!0),[c,u]=F.useState("bar");F.useEffect(()=>{d()},[t,e]);const d=async()=>{o(!0);try{const C=Ne(ge,"feedback"),P=je(C,de("branch","==",t),de("semester","==",e)),_=(await Ce(P)).docs.map(v=>({id:v.id,...v.data()})),b=Ne(ge,"faculty_subjects"),R=je(b,de("branch","==",t),de("semester","==",e)),M=(await Ce(R)).docs.map(v=>v.data());if(_&&M){const v=f(_,M);s(v)}}catch(C){console.error("Error fetching analytics:",C)}o(!1)},f=(C,P)=>{const w={};return P.forEach(_=>{w[_.subcode]={subject:_.subject,subcode:_.subcode,faculty:_.faculty,questionRatings:{},totalResponses:0,averageRating:0},Hn.forEach(b=>{w[_.subcode].questionRatings[b.id]={question:b.text,ratings:[],average:0}})}),C.forEach(_=>{_.ratings&&_.ratings.forEach(b=>{w[b.subcode]&&(w[b.subcode].totalResponses++,w[b.subcode].questionRatings[b.questionId].ratings.push(b.rating))})}),Object.keys(w).forEach(_=>{const b=w[_];let R=0,j=0;Object.keys(b.questionRatings).forEach(M=>{const v=b.questionRatings[M];v.ratings.length>0&&(v.average=v.ratings.reduce((x,S)=>x+S,0)/v.ratings.length,R+=v.average,j++)}),b.averageRating=j>0?R/j:0,b.totalResponses=b.totalResponses/Hn.length}),{facultyStats:w,totalFeedbacks:C.length,totalFaculty:P.length}},m=C=>C>=4.5?"text-green-600 bg-green-50":C>=4?"text-blue-600 bg-blue-50":C>=3.5?"text-amber-600 bg-amber-50":C>=3?"text-orange-600 bg-orange-50":"text-red-600 bg-red-50",g=C=>a.jsx("div",{className:"space-y-3",children:Object.values(C.questionRatings).map((w,_)=>a.jsxs("div",{children:[a.jsxs("div",{className:"flex items-center justify-between mb-1",children:[a.jsxs("span",{className:"text-xs text-gray-600 truncate flex-1",children:["Q",_+1]}),a.jsx("span",{className:"text-sm font-bold text-gray-800 ml-2",children:w.average.toFixed(2)})]}),a.jsx("div",{className:"w-full bg-gray-200 rounded-full h-3",children:a.jsx("div",{className:"bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all",style:{width:`${w.average/5*100}%`}})})]},_))}),T=C=>{const P=Object.values(C.questionRatings).map(R=>R.average),w=P.reduce((R,j)=>R+j,0);let _=0;const b=["#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6","#ec4899","#14b8a6","#f97316","#6366f1","#84cc16","#06b6d4"];return a.jsx("div",{className:"flex items-center justify-center",children:a.jsxs("svg",{width:"200",height:"200",viewBox:"0 0 200 200",children:[P.map((R,j)=>{const v=R/w*360,x=_;_+=v;const S=100+90*Math.cos((x-90)*Math.PI/180),k=100+90*Math.sin((x-90)*Math.PI/180),A=100+90*Math.cos((x+v-90)*Math.PI/180),E=100+90*Math.sin((x+v-90)*Math.PI/180),y=v>180?1:0;return a.jsx("path",{d:`M 100 100 L ${S} ${k} A 90 90 0 ${y} 1 ${A} ${E} Z`,fill:b[j%b.length],opacity:"0.8"},j)}),a.jsx("circle",{cx:"100",cy:"100",r:"50",fill:"white"}),a.jsx("text",{x:"100",y:"105",textAnchor:"middle",className:"text-2xl font-bold",fill:"#374151",children:C.averageRating.toFixed(1)})]})})},N=C=>{const P=Object.values(C.questionRatings).map(M=>M.average),w=5,_=300,b=150,R=20,j=P.map((M,v)=>{const x=R+v/(P.length-1)*(_-2*R),S=b-R-M/w*(b-2*R);return`${x},${S}`}).join(" ");return a.jsxs("svg",{width:_,height:b,className:"mx-auto",children:[[0,1,2,3,4,5].map(M=>{const v=b-R-M/w*(b-2*R);return a.jsxs("g",{children:[a.jsx("line",{x1:R,y1:v,x2:_-R,y2:v,stroke:"#e5e7eb",strokeWidth:"1"}),a.jsx("text",{x:"5",y:v+4,fontSize:"10",fill:"#9ca3af",children:M})]},M)}),a.jsx("polyline",{points:j,fill:"none",stroke:"#3b82f6",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round"}),P.map((M,v)=>{const x=R+v/(P.length-1)*(_-2*R),S=b-R-M/w*(b-2*R);return a.jsx("circle",{cx:x,cy:S,r:"4",fill:"#3b82f6"},v)})]})};return i?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Calculating analytics..."})]})}):r?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 py-8",children:a.jsxs("div",{className:"max-w-7xl mx-auto",children:[a.jsxs("button",{onClick:n,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm",children:[a.jsx(Mn,{size:20}),"Back to Dashboard"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"mb-8",children:[a.jsx("h1",{className:"text-3xl font-bold text-gray-800 mb-2",children:"Analytics Dashboard"}),a.jsxs("p",{className:"text-gray-600",children:[t," - Semester ",e]})]}),a.jsxs("div",{className:"flex gap-4 mb-8",children:[a.jsxs("button",{onClick:()=>u("bar"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${c==="bar"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx($c,{size:20}),"Bar Chart"]}),a.jsxs("button",{onClick:()=>u("pie"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${c==="pie"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx(bS,{size:20}),"Pie Chart"]}),a.jsxs("button",{onClick:()=>u("line"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${c==="line"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx(gS,{size:20}),"Line Chart"]})]}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-8",children:[a.jsxs("div",{className:"bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white",children:[a.jsxs("div",{className:"flex items-center justify-between mb-4",children:[a.jsx(es,{size:32}),a.jsx(ys,{size:24})]}),a.jsx("h3",{className:"text-4xl font-bold mb-2",children:r.totalFeedbacks}),a.jsx("p",{className:"text-blue-100",children:"Total Feedbacks"})]}),a.jsxs("div",{className:"bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white",children:[a.jsxs("div",{className:"flex items-center justify-between mb-4",children:[a.jsx(Si,{size:32}),a.jsx(ys,{size:24})]}),a.jsx("h3",{className:"text-4xl font-bold mb-2",children:r.totalFaculty}),a.jsx("p",{className:"text-green-100",children:"Faculty Members"})]}),a.jsxs("div",{className:"bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white",children:[a.jsxs("div",{className:"flex items-center justify-between mb-4",children:[a.jsx(ys,{size:32}),a.jsx(Si,{size:24})]}),a.jsx("h3",{className:"text-4xl font-bold mb-2",children:Object.values(r.facultyStats).length>0?(Object.values(r.facultyStats).reduce((C,P)=>C+P.averageRating,0)/Object.values(r.facultyStats).length).toFixed(2):"0.00"}),a.jsx("p",{className:"text-amber-100",children:"Overall Average"})]})]}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-6",children:"Faculty-wise Performance"}),a.jsx("div",{className:"space-y-6",children:Object.values(r.facultyStats).map(C=>a.jsxs("div",{className:"border border-gray-200 rounded-xl p-6",children:[a.jsxs("div",{className:"flex items-start justify-between mb-6",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-xl font-bold text-gray-800",children:[C.subcode," - ",C.subject]}),a.jsx("p",{className:"text-sm text-gray-600 mt-1",children:C.faculty})]}),a.jsxs("div",{className:`px-4 py-2 rounded-lg font-bold ${m(C.averageRating)}`,children:[C.averageRating.toFixed(2)," / 5.0"]})]}),a.jsxs("div",{className:"bg-gray-50 rounded-lg p-6",children:[c==="bar"&&g(C),c==="pie"&&T(C),c==="line"&&N(C)]}),a.jsx("div",{className:"mt-4 bg-gray-100 rounded-lg h-3 overflow-hidden",children:a.jsx("div",{className:"h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all",style:{width:`${C.averageRating/5*100}%`}})})]},C.subcode))})]})]})}):a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("p",{className:"text-gray-600",children:"No analytics data available"}),a.jsx("button",{onClick:n,className:"mt-4 px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all",children:"Go Back"})]})})}function IC({branch:t,semester:e,onBack:n}){const[r,s]=F.useState(null),[i,o]=F.useState(!0);F.useEffect(()=>{c()},[t,e]);const c=async()=>{o(!0);try{const m=Ne(ge,"feedback"),g=je(m,de("branch","==",t),de("semester","==",e)),N=(await Ce(g)).docs.map(b=>({id:b.id,...b.data()})),C=Ne(ge,"faculty_subjects"),P=je(C,de("branch","==",t),de("semester","==",e)),_=(await Ce(P)).docs.map(b=>b.data());if(N&&_){const b=u(N,_);s(b)}}catch(m){console.error("Error fetching analytics:",m)}o(!1)},u=(m,g)=>{const T={};return g.forEach(N=>{T[N.subcode]={subject:N.subject,subcode:N.subcode,questionRatings:{},totalResponses:0,averageRating:0},Hn.forEach(C=>{T[N.subcode].questionRatings[C.id]={question:C.text,ratings:[],average:0}})}),m.forEach(N=>{N.ratings&&N.ratings.forEach(C=>{T[C.subcode]&&(T[C.subcode].totalResponses++,T[C.subcode].questionRatings[C.questionId].ratings.push(C.rating))})}),Object.keys(T).forEach(N=>{const C=T[N];let P=0,w=0;Object.keys(C.questionRatings).forEach(_=>{const b=C.questionRatings[_];b.ratings.length>0&&(b.average=b.ratings.reduce((R,j)=>R+j,0)/b.ratings.length,P+=b.average,w++)}),C.averageRating=w>0?P/w:0,C.totalResponses=C.totalResponses/Hn.length}),{facultyStats:T,totalFeedbacks:m.length,totalFaculty:g.length}},d=m=>m>=4.5?"text-green-600 bg-green-50":m>=4?"text-blue-600 bg-blue-50":m>=3.5?"text-amber-600 bg-amber-50":m>=3?"text-orange-600 bg-orange-50":"text-red-600 bg-red-50",f=m=>m>=4.5?"Excellent":m>=4?"Very Good":m>=3.5?"Good":m>=3?"Average":"Needs Improvement";return i?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Calculating analytics..."})]})}):r?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 py-8",children:a.jsxs("div",{className:"max-w-7xl mx-auto",children:[a.jsxs("button",{onClick:n,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm",children:[a.jsx(Mn,{size:20}),"Back to Dashboard"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"mb-8",children:[a.jsx("h1",{className:"text-3xl font-bold text-gray-800 mb-2",children:"Text Analytics Report"}),a.jsxs("p",{className:"text-gray-600",children:[t," - Semester ",e]})]}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-8",children:[a.jsxs("div",{className:"bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white",children:[a.jsxs("div",{className:"flex items-center justify-between mb-4",children:[a.jsx(es,{size:32}),a.jsx(ys,{size:24})]}),a.jsx("h3",{className:"text-4xl font-bold mb-2",children:r.totalFeedbacks}),a.jsx("p",{className:"text-blue-100",children:"Total Feedbacks"})]}),a.jsxs("div",{className:"bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white",children:[a.jsxs("div",{className:"flex items-center justify-between mb-4",children:[a.jsx(Si,{size:32}),a.jsx(ys,{size:24})]}),a.jsx("h3",{className:"text-4xl font-bold mb-2",children:r.totalFaculty}),a.jsx("p",{className:"text-green-100",children:"Total Subjects"})]}),a.jsxs("div",{className:"bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white",children:[a.jsxs("div",{className:"flex items-center justify-between mb-4",children:[a.jsx(_x,{size:32}),a.jsx(Si,{size:24})]}),a.jsx("h3",{className:"text-4xl font-bold mb-2",children:Object.values(r.facultyStats).length>0?(Object.values(r.facultyStats).reduce((m,g)=>m+g.averageRating,0)/Object.values(r.facultyStats).length).toFixed(2):"0.00"}),a.jsx("p",{className:"text-amber-100",children:"Overall Average"})]})]}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-6",children:"Subject-wise Performance Summary"}),a.jsx("div",{className:"space-y-6",children:Object.values(r.facultyStats).sort((m,g)=>g.averageRating-m.averageRating).map((m,g)=>a.jsxs("div",{className:"border border-gray-200 rounded-xl p-6",children:[a.jsxs("div",{className:"flex items-start justify-between mb-4",children:[a.jsxs("div",{className:"flex items-start gap-4",children:[a.jsx("div",{className:"bg-blue-100 text-blue-800 font-bold text-lg rounded-full w-10 h-10 flex items-center justify-center",children:g+1}),a.jsxs("div",{children:[a.jsxs("h3",{className:"text-xl font-bold text-gray-800",children:[m.subcode," - ",m.subject]}),a.jsxs("p",{className:"text-sm text-gray-600 mt-1",children:[m.totalResponses," responses"]})]})]}),a.jsxs("div",{className:"text-right",children:[a.jsxs("div",{className:`px-4 py-2 rounded-lg font-bold text-lg ${d(m.averageRating)}`,children:[m.averageRating.toFixed(2)," / 5.0"]}),a.jsx("p",{className:"text-sm text-gray-600 mt-1",children:f(m.averageRating)})]})]}),a.jsxs("div",{className:"bg-gray-50 rounded-lg p-4 mt-4",children:[a.jsx("h4",{className:"font-semibold text-gray-700 mb-3",children:"Question-wise Ratings:"}),a.jsx("div",{className:"grid md:grid-cols-2 gap-3",children:Object.values(m.questionRatings).map((T,N)=>a.jsxs("div",{className:"bg-white rounded-lg p-3 border border-gray-200",children:[a.jsxs("div",{className:"flex items-center justify-between mb-2",children:[a.jsxs("span",{className:"text-xs text-gray-600 font-medium",children:["Q",N+1]}),a.jsxs("span",{className:"text-sm font-bold text-gray-800",children:[T.average.toFixed(2)," / 5.0"]})]}),a.jsx("div",{className:"w-full bg-gray-200 rounded-full h-2",children:a.jsx("div",{className:`h-2 rounded-full ${T.average>=4.5?"bg-green-500":T.average>=4?"bg-blue-500":T.average>=3.5?"bg-amber-500":T.average>=3?"bg-orange-500":"bg-red-500"}`,style:{width:`${T.average/5*100}%`}})}),a.jsx("p",{className:"text-xs text-gray-500 mt-1 line-clamp-2",children:T.question})]},N))})]}),a.jsx("div",{className:"mt-4",children:a.jsx("div",{className:"bg-gray-200 rounded-full h-4 overflow-hidden",children:a.jsx("div",{className:"h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all flex items-center justify-end pr-2",style:{width:`${m.averageRating/5*100}%`},children:a.jsxs("span",{className:"text-xs font-bold text-white",children:[(m.averageRating/5*100).toFixed(1),"%"]})})})})]},m.subcode))})]})]})}):a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("p",{className:"text-gray-600",children:"No analytics data available"}),a.jsx("button",{onClick:n,className:"mt-4 px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all",children:"Go Back"})]})})}function NC({adminBranches:t,onLogout:e}){const[n,r]=F.useState(""),[s,i]=F.useState(""),[o,c]=F.useState(""),[u,d]=F.useState([]),[f,m]=F.useState(!1),[g,T]=F.useState("list"),[N,C]=F.useState(null),w=(()=>{const v=new Date().getFullYear(),x=[];for(let S=2021;S<=v;S++)x.push(`${S}-${(S+3).toString().slice(-2)}`);return x.reverse()})();F.useEffect(()=>{n&&s&&_()},[n,s,o]);const _=async()=>{var v;m(!0);try{const x=Ne(ge,"feedback");let S=je(x,de("branch","==",n),de("semester","==",s));const k=await Ce(S),A=new Map;for(const y of k.docs){const L=y.data(),Q=(v=L.submittedAt)!=null&&v.toDate?L.submittedAt.toDate():new Date;if(!A.has(L.pin)){const B=Ne(ge,"users"),ee=je(B,de("pin","==",L.pin)),O=await Ce(ee),$=O.empty?"Unknown":O.docs[0].data().batch;if(o&&$!==o)continue;A.set(L.pin,{pin:L.pin,branch:L.branch,semester:L.semester,batch:$,submitted_at:Q})}}const E=Array.from(A.values()).sort((y,L)=>L.submitted_at.getTime()-y.submitted_at.getTime());d(E)}catch(x){console.error("Error fetching students:",x)}m(!1)},b=v=>{C(v),T("detail")},R=async()=>{if(!(!n||!s))try{const v=Ne(ge,"feedback"),x=je(v,de("branch","==",n),de("semester","==",s)),k=(await Ce(x)).docs.map(B=>({id:B.id,...B.data()})),A=Ne(ge,"faculty_subjects"),E=je(A,de("branch","==",n),de("semester","==",s)),L=(await Ce(E)).docs.map(B=>B.data()),Q=j(k,L);M(Q,`${n}-${s}-feedback.csv`)}catch(v){console.error("Error downloading CSV:",v)}},j=(v,x)=>{let k=["PIN","Submitted At",...x.map(A=>`${A.subject} (${A.subcode})`)].join(",")+`
`;return v.forEach(A=>{var L;const E=(L=A.submittedAt)!=null&&L.toDate?A.submittedAt.toDate():new Date,y=[A.pin,E.toLocaleString()];x.forEach(Q=>{var O;const B=((O=A.ratings)==null?void 0:O.filter($=>$.subcode===Q.subcode))||[],ee=B.length>0?(B.reduce(($,q)=>$+q.rating,0)/B.length).toFixed(1):"N/A";y.push(ee)}),k+=y.join(",")+`
`}),k},M=(v,x)=>{const S=new Blob([v],{type:"text/csv"}),k=window.URL.createObjectURL(S),A=document.createElement("a");A.href=k,A.download=x,A.click(),window.URL.revokeObjectURL(k)};return g==="detail"&&N?a.jsx(SC,{pin:N,onBack:()=>T("list")}):g==="textAnalytics"?a.jsx(IC,{branch:n,semester:s,onBack:()=>T("list")}):g==="analytics"?a.jsx(TC,{branch:n,semester:s,onBack:()=>T("list")}):a.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100",children:[a.jsx("nav",{className:"bg-white shadow-md",children:a.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("div",{className:"bg-slate-700 p-2 rounded-lg",children:a.jsx(mS,{size:24,className:"text-white"})}),a.jsx("h1",{className:"text-2xl font-bold text-gray-800",children:"Admin Dashboard"})]}),a.jsxs("button",{onClick:e,className:"flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all",children:[a.jsx(Sx,{size:20}),"Logout"]})]})}),a.jsx("div",{className:"max-w-7xl mx-auto px-4 py-8",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-6",children:"Feedback Management"}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-8",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Branch"}),a.jsxs("select",{value:n,onChange:v=>r(v.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all",children:[a.jsx("option",{value:"",children:"Choose Branch"}),t.map(v=>a.jsx("option",{value:v,children:v},v))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Semester"}),a.jsxs("select",{value:s,onChange:v=>i(v.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all",children:[a.jsx("option",{value:"",children:"Choose Semester"}),Xw.map(v=>a.jsx("option",{value:v,children:v},v))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Batch (Optional)"}),a.jsxs("select",{value:o,onChange:v=>c(v.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all",children:[a.jsx("option",{value:"",children:"All Batches"}),w.map(v=>a.jsx("option",{value:v,children:v},v))]})]})]}),n&&s&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"flex gap-4 mb-6",children:[a.jsxs("button",{onClick:R,disabled:u.length===0,className:"flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed",children:[a.jsx(qc,{size:20}),"Download CSV"]}),a.jsxs("button",{onClick:()=>T("textAnalytics"),disabled:u.length===0,className:"flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed",children:[a.jsx(uh,{size:20}),"Text Analytics"]}),a.jsxs("button",{onClick:()=>T("analytics"),disabled:u.length===0,className:"flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed",children:[a.jsx($c,{size:20}),"View Analytics (Charts)"]})]}),f?a.jsxs("div",{className:"text-center py-12",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-slate-700 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading students..."})]}):u.length===0?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(es,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsxs("p",{className:"text-gray-600",children:["No feedback submissions found for this branch and semester",o&&` (Batch: ${o})`]})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[a.jsxs("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-blue-600 mb-1",children:"Total Submissions"}),a.jsx("p",{className:"text-3xl font-bold text-blue-700",children:u.length})]}),a.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-green-600 mb-1",children:"Branch & Semester"}),a.jsxs("p",{className:"text-lg font-bold text-green-700",children:[n," - Sem ",s]})]}),a.jsxs("div",{className:"bg-purple-50 border border-purple-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-purple-600 mb-1",children:"Batch Filter"}),a.jsx("p",{className:"text-lg font-bold text-purple-700",children:o||"All Batches"})]})]}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"bg-slate-50",children:[a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"#"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Batch"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Branch"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Semester"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Submitted At"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Action"})]})}),a.jsx("tbody",{children:u.map((v,x)=>a.jsxs("tr",{className:"border-t border-gray-200 hover:bg-gray-50 transition-colors",children:[a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600 font-semibold",children:x+1}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600",children:a.jsx("span",{className:"bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold",children:v.batch})}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600",children:v.branch}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600",children:v.semester}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600",children:new Date(v.submitted_at).toLocaleString()}),a.jsx("td",{className:"px-6 py-4",children:a.jsx("button",{onClick:()=>b(v.pin),className:"text-blue-600 hover:text-blue-800 font-medium text-sm",children:"View Details"})})]},v.pin))})]})}),a.jsx("div",{className:"mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4",children:a.jsxs("p",{className:"text-sm text-blue-800",children:[a.jsx("strong",{children:"🔒 Privacy:"}),' PIN numbers are hidden to maintain student anonymity. Use "Overall Performance" tab for aggregated anonymous analytics.']})})]})]})]})})]})}function kC({adminBranches:t}){const[e,n]=F.useState([]),[r,s]=F.useState(!1),[i,o]=F.useState(null),[c,u]=F.useState({branch:"",batch:"",semester:""}),f=(()=>{const N=new Date().getFullYear(),C=[];for(let P=2021;P<=N;P++)C.push(`${P}-${(P+3).toString().slice(-2)}`);return C.reverse()})();F.useEffect(()=>{m()},[c]);const m=async()=>{s(!0);try{if(!t||t.length===0){n([]),s(!1);return}const N=Ne(ge,"users");let C=je(N,de("isAdmin","==",!1)),w=(await Ce(C)).docs.map(_=>({id:_.id,..._.data()}));w=w.filter(_=>t.includes(_.branch)),c.branch&&(w=w.filter(_=>_.branch===c.branch)),c.batch&&(w=w.filter(_=>_.batch===c.batch)),c.semester&&(w=w.filter(_=>_.runningSemester===c.semester)),w.sort((_,b)=>_.runningSemester!==b.runningSemester?parseInt(_.runningSemester)-parseInt(b.runningSemester):_.name.localeCompare(b.name)),n(w)}catch(N){console.error("Error fetching students:",N)}finally{s(!1)}},g=async(N,C,P)=>{const w=P==="promote"?(parseInt(C)+1).toString():(parseInt(C)-1).toString();if(P==="promote"&&parseInt(w)>5){alert("Student is already in final semester (5)");return}if(P==="degrade"&&parseInt(w)<1){alert("Student is already in first semester (1)");return}o(N);try{const _=cn(ge,"users",N);await js(_,{runningSemester:w}),n(e.map(b=>b.id===N?{...b,runningSemester:w}:b))}catch(_){console.error("Error updating semester:",_),alert("Failed to update semester")}o(null)},T=async N=>{const C=N==="promote"?"promote":"degrade",P=N==="promote"?"next":"previous";if(confirm(`Are you sure you want to ${C} ALL students to the ${P} semester?`)){s(!0);try{const w=N==="promote"?e.filter(b=>parseInt(b.runningSemester)<5):e.filter(b=>parseInt(b.runningSemester)>1);if(w.length===0){alert(`No students eligible for ${C}ion`),s(!1);return}const _=w.map(async b=>{const R=N==="promote"?(parseInt(b.runningSemester)+1).toString():(parseInt(b.runningSemester)-1).toString(),j=cn(ge,"users",b.id);await js(j,{runningSemester:R})});await Promise.all(_),await m(),alert(`${w.length} students ${N==="promote"?"promoted":"degraded"} to ${P} semester!`)}catch(w){console.error("Error updating all semesters:",w),alert("Failed to update semesters")}s(!1)}};return a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center justify-between mb-8",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-2xl font-bold text-gray-800 flex items-center gap-3",children:[a.jsx(sa,{size:28,className:"text-blue-600"}),"Semester Management"]}),a.jsx("p",{className:"text-gray-600 mt-1",children:"Manage student running semesters"})]}),a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsxs("button",{onClick:()=>T("degrade"),disabled:r||e.length===0||e.filter(N=>parseInt(N.runningSemester)>1).length===0,className:"bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all disabled:opacity-50 flex items-center gap-2",title:"Move all eligible students to previous semester",children:[a.jsx(Mn,{size:20}),"Degrade All Students"]}),a.jsxs("button",{onClick:()=>T("promote"),disabled:r||e.length===0||e.filter(N=>parseInt(N.runningSemester)<5).length===0,className:"bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all disabled:opacity-50 flex items-center gap-2",title:"Move all eligible students to next semester",children:[a.jsx(_S,{size:20}),"Promote All Students"]})]})]}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Branch"}),a.jsxs("select",{value:c.branch,onChange:N=>u({...c,branch:N.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"All Branches"}),t.map(N=>a.jsx("option",{value:N,children:N},N))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Batch"}),a.jsxs("select",{value:c.batch,onChange:N=>u({...c,batch:N.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"All Batches"}),f.map(N=>a.jsx("option",{value:N,children:N},N))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Semester"}),a.jsxs("select",{value:c.semester,onChange:N=>u({...c,semester:N.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"All Semesters"}),["1","2","3","4","5"].map(N=>a.jsxs("option",{value:N,children:["Semester ",N]},N))]})]})]}),r?a.jsxs("div",{className:"text-center py-12",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading students..."})]}):e.length===0?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(es,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsx("p",{className:"text-gray-600",children:"No students found"})]}):a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"bg-slate-50",children:[a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"PIN"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Name"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Branch"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Batch"}),a.jsx("th",{className:"px-6 py-3 text-center text-sm font-semibold text-gray-700",children:"Current Semester"}),a.jsx("th",{className:"px-6 py-3 text-center text-sm font-semibold text-gray-700",children:"Actions"})]})}),a.jsx("tbody",{children:e.map(N=>a.jsxs("tr",{className:"border-t border-gray-200 hover:bg-gray-50",children:[a.jsx("td",{className:"px-6 py-4 text-sm text-gray-800 font-mono",children:N.pin}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-800",children:N.name}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600",children:N.branch}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600",children:N.batch}),a.jsx("td",{className:"px-6 py-4 text-center",children:a.jsxs("span",{className:"inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold",children:["Semester ",N.runningSemester]})}),a.jsx("td",{className:"px-6 py-4 text-center",children:a.jsxs("div",{className:"flex items-center justify-center gap-2",children:[a.jsx("button",{onClick:()=>g(N.id,N.runningSemester,"degrade"),disabled:i===N.id||parseInt(N.runningSemester)<=1,className:"bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1",title:parseInt(N.runningSemester)<=1?"Already in first semester":"Move to previous semester",children:i===N.id?a.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}):a.jsxs(a.Fragment,{children:[a.jsx(Mn,{size:14}),"Degrade"]})}),a.jsx("button",{onClick:()=>g(N.id,N.runningSemester,"promote"),disabled:i===N.id||parseInt(N.runningSemester)>=5,className:"bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1",title:parseInt(N.runningSemester)>=5?"Already in final semester":"Move to next semester",children:i===N.id?a.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}):a.jsxs(a.Fragment,{children:["Promote",a.jsx(lS,{size:14})]})})]})})]},N.id))})]})}),a.jsxs("div",{className:"mt-6 text-sm text-gray-600 bg-blue-50 p-4 rounded-lg",children:[a.jsx("p",{className:"font-semibold mb-2",children:"ℹ️ Information:"}),a.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[a.jsx("li",{children:"Students can only submit feedback for their current running semester"}),a.jsxs("li",{children:["Use ",a.jsx("span",{className:"font-semibold text-blue-700",children:'"Promote"'})," to move individual students to the next semester"]}),a.jsxs("li",{children:["Use ",a.jsx("span",{className:"font-semibold text-orange-700",children:'"Degrade"'})," to move individual students to the previous semester"]}),a.jsxs("li",{children:["Use ",a.jsx("span",{className:"font-semibold text-green-700",children:'"Promote All Students"'})," to move all eligible students to the next semester at once"]}),a.jsxs("li",{children:["Use ",a.jsx("span",{className:"font-semibold text-orange-700",children:'"Degrade All Students"'})," to move all eligible students to the previous semester at once"]}),a.jsx("li",{children:"Students in Semester 5 cannot be promoted further"}),a.jsx("li",{children:"Students in Semester 1 cannot be degraded further"}),a.jsx("li",{children:"Bulk operations only affect eligible students (buttons are disabled when no students are eligible)"})]})]})]})}function AC({adminBranches:t}){const[e,n]=F.useState([]),[r,s]=F.useState(!1),[i,o]=F.useState(!1),[c,u]=F.useState(null),[d,f]=F.useState({branch:"",semester:""}),[m,g]=F.useState({branch:"",semester:"",subject:"",subcode:"",isActive:!0}),T=["1","2","3","4","5"];F.useEffect(()=>{N()},[d]);const N=async()=>{s(!0);try{const j=Ne(ge,"faculty_subjects");let v=(await Ce(j)).docs.map(x=>({id:x.id,...x.data()}));v=v.filter(x=>t.includes(x.branch)),d.branch&&(v=v.filter(x=>x.branch===d.branch)),d.semester&&(v=v.filter(x=>x.semester===d.semester)),v.sort((x,S)=>x.branch!==S.branch?x.branch.localeCompare(S.branch):x.semester!==S.semester?parseInt(x.semester)-parseInt(S.semester):x.subcode.localeCompare(S.subcode)),n(v)}catch(j){console.error("Error fetching faculties:",j)}s(!1)},C=async()=>{if(!m.branch||!m.semester||!m.subject||!m.subcode){alert("Please fill all fields");return}s(!0);try{await cu(Ne(ge,"faculty_subjects"),{...m,faculty:"",isActive:m.isActive??!0}),o(!1),R(),await N(),alert("Faculty added successfully!")}catch(j){console.error("Error adding faculty:",j),alert("Failed to add faculty")}s(!1)},P=async j=>{s(!0);try{const M=cn(ge,"faculty_subjects",j);await js(M,m),u(null),R(),await N(),alert("Faculty updated successfully!")}catch(M){console.error("Error updating faculty:",M),alert("Failed to update faculty")}s(!1)},w=async(j,M)=>{if(confirm(`Are you sure you want to delete ${M}?`)){s(!0);try{await Pi(cn(ge,"faculty_subjects",j)),await N(),alert("Faculty deleted successfully!")}catch(v){console.error("Error deleting faculty:",v),alert("Failed to delete faculty")}s(!1)}},_=async(j,M)=>{s(!0);try{const v=cn(ge,"faculty_subjects",j);await js(v,{isActive:!M}),await N()}catch(v){console.error("Error toggling status:",v),alert("Failed to update status")}s(!1)},b=j=>{u(j.id),g({branch:j.branch,semester:j.semester,subject:j.subject,subcode:j.subcode,isActive:j.isActive??!0})},R=()=>{g({branch:"",semester:"",subject:"",subcode:"",isActive:!0})};return a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center justify-between mb-8",children:[a.jsxs("div",{children:[a.jsxs("h2",{className:"text-2xl font-bold text-gray-800 flex items-center gap-3",children:[a.jsx(Bc,{size:28,className:"text-blue-600"}),"Subject Management"]}),a.jsx("p",{className:"text-gray-600 mt-1",children:"Add, edit, or remove subjects"})]}),a.jsxs("button",{onClick:()=>o(!i),className:"bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all flex items-center gap-2",children:[a.jsx(wS,{size:20}),"Add New Subject"]})]}),(i||c)&&a.jsxs("div",{className:"bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6",children:[a.jsx("h3",{className:"text-lg font-bold text-gray-800 mb-4",children:c?"Edit Subject":"Add New Subject"}),a.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Branch"}),a.jsxs("select",{value:m.branch,onChange:j=>g({...m,branch:j.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"Select Branch"}),t.map(j=>a.jsx("option",{value:j,children:j},j))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Semester"}),a.jsxs("select",{value:m.semester,onChange:j=>g({...m,semester:j.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"Select Semester"}),T.map(j=>a.jsxs("option",{value:j,children:["Semester ",j]},j))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Subject Code"}),a.jsx("input",{type:"text",value:m.subcode,onChange:j=>g({...m,subcode:j.target.value.toUpperCase()}),placeholder:"CS-301",className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Subject Name"}),a.jsx("input",{type:"text",value:m.subject,onChange:j=>g({...m,subject:j.target.value}),placeholder:"Data Structures",className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"})]}),a.jsx("div",{className:"flex items-center md:col-span-2",children:a.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[a.jsx("input",{type:"checkbox",checked:m.isActive,onChange:j=>g({...m,isActive:j.target.checked}),className:"w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"}),a.jsx("span",{className:"text-sm font-medium text-gray-700",children:"Active (Show in feedback)"})]})})]}),a.jsxs("div",{className:"flex gap-4 mt-4",children:[a.jsxs("button",{onClick:()=>c?P(c):C(),disabled:r,className:"bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center gap-2",children:[a.jsx(dh,{size:18}),c?"Update":"Add"," Subject"]}),a.jsxs("button",{onClick:()=>{o(!1),u(null),R()},className:"bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all flex items-center gap-2",children:[a.jsx(SS,{size:18}),"Cancel"]})]})]}),a.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mb-6",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Branch"}),a.jsxs("select",{value:d.branch,onChange:j=>f({...d,branch:j.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"All Branches"}),t.map(j=>a.jsx("option",{value:j,children:j},j))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Semester"}),a.jsxs("select",{value:d.semester,onChange:j=>f({...d,semester:j.target.value}),className:"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500",children:[a.jsx("option",{value:"",children:"All Semesters"}),T.map(j=>a.jsxs("option",{value:j,children:["Semester ",j]},j))]})]})]}),r?a.jsxs("div",{className:"text-center py-12",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading..."})]}):e.length===0?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(es,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsx("p",{className:"text-gray-600",children:"No faculty found"})]}):a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"bg-slate-50",children:[a.jsx("th",{className:"px-4 py-3 text-left text-sm font-semibold text-gray-700",children:"Branch"}),a.jsx("th",{className:"px-4 py-3 text-left text-sm font-semibold text-gray-700",children:"Sem"}),a.jsx("th",{className:"px-4 py-3 text-left text-sm font-semibold text-gray-700",children:"Code"}),a.jsx("th",{className:"px-4 py-3 text-left text-sm font-semibold text-gray-700",children:"Subject"}),a.jsx("th",{className:"px-4 py-3 text-center text-sm font-semibold text-gray-700",children:"Status"}),a.jsx("th",{className:"px-4 py-3 text-center text-sm font-semibold text-gray-700",children:"Actions"})]})}),a.jsx("tbody",{children:e.map(j=>a.jsxs("tr",{className:"border-t border-gray-200 hover:bg-gray-50",children:[a.jsx("td",{className:"px-4 py-3 text-sm text-gray-800",children:j.branch}),a.jsx("td",{className:"px-4 py-3 text-sm text-gray-600",children:j.semester}),a.jsx("td",{className:"px-4 py-3 text-sm text-gray-800 font-mono",children:j.subcode}),a.jsx("td",{className:"px-4 py-3 text-sm text-gray-800",children:j.subject}),a.jsx("td",{className:"px-4 py-3 text-center",children:a.jsx("button",{onClick:()=>_(j.id,j.isActive??!0),className:`px-3 py-1 rounded-full text-xs font-semibold ${j.isActive!==!1?"bg-green-100 text-green-800":"bg-red-100 text-red-800"}`,children:j.isActive!==!1?"Active":"Inactive"})}),a.jsx("td",{className:"px-4 py-3 text-center",children:a.jsxs("div",{className:"flex items-center justify-center gap-2",children:[a.jsx("button",{onClick:()=>b(j),className:"p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all",title:"Edit",children:a.jsx(xS,{size:16})}),a.jsx("button",{onClick:()=>w(j.id,j.subcode),className:"p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all",title:"Delete",children:a.jsx(wr,{size:16})})]})})]},j.id))})]})}),a.jsxs("div",{className:"mt-6 text-sm text-gray-600 bg-blue-50 p-4 rounded-lg",children:[a.jsx("p",{className:"font-semibold mb-2",children:"ℹ️ Information:"}),a.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[a.jsx("li",{children:'Only "Active" subjects will appear in student feedback forms'}),a.jsx("li",{children:'Use "Inactive" status to temporarily disable subjects without deleting them'}),a.jsx("li",{children:"Deleting a faculty will permanently remove it from the system"}),a.jsx("li",{children:"Students can only see active subjects for their running semester"})]})]})]})}function CC({adminBranches:t,onBack:e}){const[n,r]=F.useState(""),[s,i]=F.useState(""),[o,c]=F.useState(""),[u,d]=F.useState(!1),[f,m]=F.useState(null),T=(()=>{const P=new Date().getFullYear(),w=[];for(let _=2021;_<=P;_++)w.push(`${_}-${(_+3).toString().slice(-2)}`);return w.reverse()})();F.useEffect(()=>{n&&s&&(console.log("🔄 useEffect triggered:",{selectedBranch:n,selectedSemester:s,selectedBatch:o}),C())},[n,s,o]);const N=()=>{if(!f)return;const P=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Overall Performance Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 3px solid #2563eb; padding-bottom: 20px; }
          .header h1 { color: #1e40af; margin: 0; font-size: 28px; }
          .header p { color: #64748b; margin: 5px 0; }
          .info-section { background: #f1f5f9; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
          .info-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
          .info-item { background: white; padding: 10px; border-radius: 5px; }
          .info-label { font-size: 12px; color: #64748b; margin-bottom: 5px; }
          .info-value { font-size: 18px; font-weight: bold; color: #1e293b; }

          .summary-card { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: white; padding: 20px; border-radius: 10px; text-align: center; }
          .summary-card.green { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }
          .summary-card.purple { background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%); }
          .summary-value { font-size: 32px; font-weight: bold; margin: 10px 0; }
          .summary-label { font-size: 14px; opacity: 0.9; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th { background: #1e40af; color: white; padding: 12px; text-align: left; font-size: 12px; }
          td { padding: 10px; border-bottom: 1px solid #e2e8f0; font-size: 11px; }
          tr:hover { background: #f8fafc; }
          .rank { display: inline-block; width: 30px; height: 30px; border-radius: 50%; text-align: center; line-height: 30px; font-weight: bold; }
          .rank-1 { background: #fbbf24; color: #78350f; }
          .rank-2 { background: #d1d5db; color: #374151; }
          .rank-3 { background: #fdba74; color: #7c2d12; }
          .rank-other { background: #f3f4f6; color: #6b7280; }
          .rating-badge { display: inline-block; padding: 5px 12px; border-radius: 20px; font-weight: bold; font-size: 11px; }
          .rating-excellent { background: #d1fae5; color: #065f46; }
          .rating-good { background: #dbeafe; color: #1e40af; }
          .rating-average { background: #fef3c7; color: #92400e; }
          .rating-below { background: #fed7aa; color: #7c2d12; }
          .rating-poor { background: #fee2e2; color: #991b1b; }
          .footer { margin-top: 30px; padding-top: 20px; border-top: 2px solid #e2e8f0; text-align: center; color: #64748b; font-size: 11px; }
          .privacy-note { background: #dbeafe; border-left: 4px solid #2563eb; padding: 15px; margin-top: 20px; font-size: 12px; color: #1e40af; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Overall Performance Report</h1>
          <p>Government Institute of Electronics - Secunderabad</p>
          <p>Feedback Management System</p>
        </div>

        <div class="info-section">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Branch</div>
              <div class="info-value">${n}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Semester</div>
              <div class="info-value">${s}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Batch</div>
              <div class="info-value">${o||"All Batches"}</div>
            </div>
          </div>
        </div>

        <div style="text-align: center; margin-bottom: 30px;">
          <div class="summary-card green" style="display: inline-block; max-width: 400px;">
            <div class="summary-label">Overall Average Rating</div>
            <div class="summary-value" style="font-size: 48px;">${f.overallAvg}</div>
            <div class="summary-label">Out of 5.0</div>
          </div>
        </div>

        <h2 style="color: #1e40af; margin-top: 30px;">Subject-wise Performance</h2>
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Subject</th>
              <th>Code</th>
              <th style="text-align: center;">Average Rating</th>
            </tr>
          </thead>
          <tbody>
            ${f.facultyPerformance.map((_,b)=>{const R=parseFloat(_.avgRating),j=R>=4.5?"rating-excellent":R>=4?"rating-good":R>=3.5?"rating-average":R>=3?"rating-below":"rating-poor";return`
                <tr>
                  <td><span class="rank ${b===0?"rank-1":b===1?"rank-2":b===2?"rank-3":"rank-other"}">${b+1}</span></td>
                  <td><strong>${_.subject}</strong></td>
                  <td>${_.subcode}</td>
                  <td style="text-align: center;"><span class="rating-badge ${j}">${_.avgRating} / 5.0</span></td>
                </tr>
              `}).join("")}
          </tbody>
        </table>

        <div class="privacy-note">
          <strong>🔒 Privacy Note:</strong> All feedback is completely anonymous. Student identities are hidden to maintain confidentiality and encourage honest feedback.
        </div>

        <div class="footer">
          <p><strong>Generated on:</strong> ${new Date().toLocaleString()}</p>
          <p>© 2025 Team SYE - GIOES Feedback Management System</p>
        </div>
      </body>
      </html>
    `,w=window.open("","_blank");w&&(w.document.write(P),w.document.close(),w.onload=()=>{w.print()})},C=async()=>{d(!0);try{const P=String(s);console.log("🔍 OverallPerformance Query Debug:",{selectedBranch:n,selectedSemester:s,semesterString:P,selectedBatch:o});const w=Ne(ge,"feedback");let _=je(w,de("branch","==",n),de("semester","==",P)),R=(await Ce(_)).docs;if(o){const y=Ne(ge,"users"),L=je(y,de("batch","==",o)),Q=await Ce(L),B=new Set(Q.docs.map(ee=>ee.data().pin));R=R.filter(ee=>B.has(ee.data().pin))}const j=Ne(ge,"faculty_subjects"),M=je(j,de("branch","==",n),de("semester","==",P)),x=(await Ce(M)).docs.map(y=>({subject:y.data().subject,subcode:y.data().subcode,faculty:y.data().faculty}));console.log("📊 Query Results:",{feedbackCount:R.length,facultyCount:x.length,facultySubjects:x.map(y=>y.subcode)});const S=R.length,k={};x.forEach(y=>{k[y.subcode]={subject:y.subject,subcode:y.subcode,faculty:y.faculty,totalRatings:0,sumRatings:0,avgRating:0,uniqueStudents:new Set,ratingDistribution:{1:0,2:0,3:0,4:0,5:0}}}),R.forEach(y=>{const L=y.data();L.ratings&&L.ratings.forEach(Q=>{k[Q.subcode]&&(k[Q.subcode].totalRatings++,k[Q.subcode].sumRatings+=Q.rating,k[Q.subcode].uniqueStudents.add(L.pin),k[Q.subcode].ratingDistribution[Q.rating]++)})}),Object.keys(k).forEach(y=>{const L=k[y];L.totalRatings>0&&(L.avgRating=(L.sumRatings/L.totalRatings).toFixed(2)),L.responseCount=L.uniqueStudents.size,delete L.uniqueStudents});const A=Object.values(k).sort((y,L)=>L.avgRating-y.avgRating),E=A.length>0?(A.reduce((y,L)=>y+parseFloat(L.avgRating),0)/A.length).toFixed(2):"0.00";m({totalSubmissions:S,facultyPerformance:A,overallAvg:E})}catch(P){console.error("Error fetching performance data:",P)}d(!1)};return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100",children:a.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-8",children:[a.jsxs("button",{onClick:e,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm",children:[a.jsx(Mn,{size:20}),"Back to Dashboard"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center gap-3 mb-8",children:[a.jsx("div",{className:"bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl",children:a.jsx(ys,{size:32,className:"text-white"})}),a.jsxs("div",{children:[a.jsx("h2",{className:"text-3xl font-bold text-gray-800",children:"Overall Performance"}),a.jsx("p",{className:"text-gray-600",children:"Anonymous feedback analysis by batch and semester"})]})]}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-8",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Branch *"}),a.jsxs("select",{value:n,onChange:P=>r(P.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"Choose Branch"}),t.map(P=>a.jsx("option",{value:P,children:P},P))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Semester *"}),a.jsxs("select",{value:s,onChange:P=>i(P.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"Choose Semester"}),Xw.map(P=>a.jsxs("option",{value:P,children:["Semester ",P]},P))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Filter by Batch (Optional)"}),a.jsxs("select",{value:o,onChange:P=>c(P.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"All Batches"}),T.map(P=>a.jsx("option",{value:P,children:P},P))]})]})]}),u?a.jsxs("div",{className:"text-center py-12",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Analyzing performance data..."})]}):!n||!s?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx($c,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsx("p",{className:"text-gray-600",children:"Please select branch and semester to view performance"})]}):!f||f.totalSubmissions===0?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(es,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsx("p",{className:"text-gray-600",children:"No feedback data available for the selected criteria"})]}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"mb-6",children:a.jsxs("button",{onClick:N,className:"flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg font-semibold",children:[a.jsx(qc,{size:20}),"Download PDF Report"]})}),a.jsx("div",{className:"max-w-md mx-auto mb-8",children:a.jsxs("div",{className:"bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white text-center shadow-xl",children:[a.jsx("div",{className:"flex items-center justify-center mb-4",children:a.jsx(_x,{size:48})}),a.jsx("p",{className:"text-green-100 text-lg mb-2",children:"Overall Average Rating"}),a.jsx("div",{className:"text-6xl font-bold mb-2",children:f.overallAvg}),a.jsx("p",{className:"text-green-200",children:"Out of 5.0"})]})}),a.jsxs("div",{className:"mb-6",children:[a.jsx("h3",{className:"text-xl font-bold text-gray-800 mb-4",children:"Subject-wise Performance"}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"bg-slate-50",children:[a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Rank"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Subject"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Subject Code"}),a.jsx("th",{className:"px-6 py-3 text-center text-sm font-semibold text-gray-700",children:"Average Rating"})]})}),a.jsx("tbody",{children:f.facultyPerformance.map((P,w)=>a.jsxs("tr",{className:"border-t border-gray-200 hover:bg-gray-50",children:[a.jsx("td",{className:"px-6 py-4",children:a.jsx("span",{className:`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${w===0?"bg-yellow-400 text-yellow-900":w===1?"bg-gray-300 text-gray-700":w===2?"bg-orange-300 text-orange-900":"bg-gray-100 text-gray-600"}`,children:w+1})}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-800 font-medium",children:P.subject}),a.jsx("td",{className:"px-6 py-4 text-sm text-gray-600 font-mono",children:P.subcode}),a.jsx("td",{className:"px-6 py-4 text-center",children:a.jsxs("span",{className:`inline-block px-4 py-2 rounded-full font-bold text-lg ${parseFloat(P.avgRating)>=4.5?"bg-green-100 text-green-700":parseFloat(P.avgRating)>=4?"bg-blue-100 text-blue-700":parseFloat(P.avgRating)>=3.5?"bg-yellow-100 text-yellow-700":parseFloat(P.avgRating)>=3?"bg-orange-100 text-orange-700":"bg-red-100 text-red-700"}`,children:[P.avgRating," / 5.0"]})})]},P.subcode))})]})})]}),a.jsx("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-4",children:a.jsxs("p",{className:"text-sm text-blue-800",children:[a.jsx("strong",{children:"🔒 Privacy Note:"})," All feedback is completely anonymous. Student identities (PIN numbers) are hidden to maintain confidentiality and encourage honest feedback."]})})]})]})]})})}function jC({adminBranches:t}){const[e,n]=F.useState(""),[r,s]=F.useState(""),[i,o]=F.useState([]),[c,u]=F.useState(!1),[d,f]=F.useState(!1),[m,g]=F.useState(!1),[T,N]=F.useState(null),[C,P]=F.useState(null),_=(()=>{const S=new Date().getFullYear(),k=[];for(let A=2021;A<=S;A++)k.push(`${A}-${(A+3).toString().slice(-2)}`);return k.reverse()})();F.useEffect(()=>{e&&r?b():o([])},[e,r]);const b=async()=>{u(!0);try{const S=Ne(ge,"users"),k=je(S,de("batch","==",e),de("branch","==",r)),E=(await Ce(k)).docs.map(ee=>ee.data().pin);if(E.length===0){o([]),u(!1);return}const y=Ne(ge,"feedback"),L=je(y,de("branch","==",r)),B=(await Ce(L)).docs.filter(ee=>{const O=ee.data();return E.includes(O.pin)}).map(ee=>({id:ee.id,...ee.data()}));o(B)}catch(S){console.error("Error fetching feedback:",S)}u(!1)},R=async()=>{if(!(!e||i.length===0)){f(!0);try{const S=i.map(k=>Pi(cn(ge,"feedback",k.id)));await Promise.all(S),alert(`Successfully deleted ${i.length} feedback records from batch ${e}`),o([]),n(""),g(!1)}catch(S){console.error("Error deleting feedback:",S),alert("Failed to delete feedback. Please try again.")}f(!1)}},j=async S=>{if(!(!e||!r)){N(S);try{const k=i.filter(E=>E.semester===S),A=k.map(E=>Pi(cn(ge,"feedback",E.id)));await Promise.all(A),alert(`Successfully deleted ${k.length} feedback records from ${r} - Semester ${S}`),await b(),P(null)}catch(k){console.error("Error deleting semester feedback:",k),alert("Failed to delete semester feedback. Please try again.")}N(null)}},M=i.reduce((S,k)=>{const A=`${k.branch}-Sem${k.semester}`;return S[A]||(S[A]={branch:k.branch,semester:k.semester,count:0}),S[A].count++,S},{}),v=Object.values(M),x=async()=>{if(!(!e||!r)){u(!0);try{const S=Ne(ge,"users"),k=je(S,de("batch","==",e),de("branch","==",r)),E=(await Ce(k)).docs.map(Y=>Y.data().pin);if(E.length===0){alert("No users found for this batch and branch"),u(!1);return}const y=Ne(ge,"feedback"),L=je(y,de("branch","==",r)),B=(await Ce(L)).docs.filter(Y=>{const J=Y.data();return E.includes(J.pin)}).map(Y=>Y.data());if(B.length===0){alert("No feedback found for this batch and branch"),u(!1);return}console.log("Total feedback records:",B.length),console.log("First feedback sample:",B[0]);const ee=Ne(ge,"faculty_subjects"),O=je(ee,de("branch","==",r)),$=await Ce(O),q={};$.docs.forEach(Y=>{const J=Y.data();q[J.subcode]={subject:J.subject,faculty:J.faculty}});const Z={};B.forEach(Y=>{const J=Y.semester||"Unknown";if(Z[J]||(Z[J]={}),Y.ratings&&Array.isArray(Y.ratings)){const xe={};Y.ratings.forEach(se=>{const pe=se.subcode||"Unknown";xe[pe]||(xe[pe]={}),xe[pe][se.questionId]=se.rating}),Object.keys(xe).forEach(se=>{if(!Z[J][se]){const jt=q[se]||{subject:"Unknown",faculty:"Unknown"};Z[J][se]={subject:jt.subject,faculty:jt.faculty,subcode:se,totalQ1:0,totalQ2:0,totalQ3:0,totalQ4:0,totalQ5:0,totalQ6:0,totalQ7:0,totalQ8:0,totalQ9:0,totalQ10:0,totalQ11:0,count:0}}const pe=Z[J][se],oe=xe[se];pe.totalQ1+=oe.q1||0,pe.totalQ2+=oe.q2||0,pe.totalQ3+=oe.q3||0,pe.totalQ4+=oe.q4||0,pe.totalQ5+=oe.q5||0,pe.totalQ6+=oe.q6||0,pe.totalQ7+=oe.q7||0,pe.totalQ8+=oe.q8||0,pe.totalQ9+=oe.q9||0,pe.totalQ10+=oe.q10||0,pe.totalQ11+=oe.q11||0,pe.count++})}}),console.log("Semester data:",Z);const K=Object.keys(Z).sort().map(Y=>{const J=Object.values(Z[Y]);if(console.log(`Semester ${Y} has ${J.length} subjects`),J.length===0)return"";const xe=J.map(se=>{const pe=(se.totalQ1/se.count).toFixed(2),oe=(se.totalQ2/se.count).toFixed(2),jt=(se.totalQ3/se.count).toFixed(2),X=(se.totalQ4/se.count).toFixed(2),W=(se.totalQ5/se.count).toFixed(2),fe=(se.totalQ6/se.count).toFixed(2),qe=(se.totalQ7/se.count).toFixed(2),ze=(se.totalQ8/se.count).toFixed(2),We=(se.totalQ9/se.count).toFixed(2),Re=(se.totalQ10/se.count).toFixed(2),Te=(se.totalQ11/se.count).toFixed(2),et=((parseFloat(pe)+parseFloat(oe)+parseFloat(jt)+parseFloat(X)+parseFloat(W)+parseFloat(fe)+parseFloat(qe)+parseFloat(ze)+parseFloat(We)+parseFloat(Re)+parseFloat(Te))/11).toFixed(2),Pt=parseFloat(et)>=4.5?"rating-excellent":parseFloat(et)>=4?"rating-good":parseFloat(et)>=3.5?"rating-average":parseFloat(et)>=3?"rating-below":"rating-poor";return`
            <tr>
              <td>${se.subcode}</td>
              <td><strong>${se.subject}</strong></td>
              <td style="text-align: center;">${se.count}</td>
              <td style="text-align: center;">${pe}</td>
              <td style="text-align: center;">${oe}</td>
              <td style="text-align: center;">${jt}</td>
              <td style="text-align: center;">${X}</td>
              <td style="text-align: center;">${W}</td>
              <td style="text-align: center;">${fe}</td>
              <td style="text-align: center;">${qe}</td>
              <td style="text-align: center;">${ze}</td>
              <td style="text-align: center;">${We}</td>
              <td style="text-align: center;">${Re}</td>
              <td style="text-align: center;">${Te}</td>
              <td style="text-align: center;"><span class="${Pt}">${et}</span></td>
            </tr>
          `}).join("");return`
          <div class="semester-section">
            <div class="semester-title">${r} - Semester ${Y}</div>
            <p class="semester-subtitle">Average ratings across all students</p>
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Subject</th>
                  <th style="text-align: center;">Responses</th>
                  <th style="text-align: center;">Q1</th>
                  <th style="text-align: center;">Q2</th>
                  <th style="text-align: center;">Q3</th>
                  <th style="text-align: center;">Q4</th>
                  <th style="text-align: center;">Q5</th>
                  <th style="text-align: center;">Q6</th>
                  <th style="text-align: center;">Q7</th>
                  <th style="text-align: center;">Q8</th>
                  <th style="text-align: center;">Q9</th>
                  <th style="text-align: center;">Q10</th>
                  <th style="text-align: center;">Q11</th>
                  <th style="text-align: center;">Overall Avg</th>
                </tr>
              </thead>
              <tbody>
                ${xe}
              </tbody>
            </table>
          </div>
        `}).join(""),ne=`
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Batch Feedback Report - All Semesters</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
              padding: 30px; 
              background: white;
              color: #1e293b;
            }
            .header { 
              text-align: center; 
              margin-bottom: 40px; 
              border-bottom: 4px solid #2563eb; 
              padding-bottom: 25px; 
            }
            .header h1 { 
              color: #1e40af; 
              margin-bottom: 10px; 
              font-size: 32px; 
              font-weight: 700;
            }
            .header .institute { 
              color: #475569; 
              font-size: 18px; 
              margin-bottom: 15px;
              font-weight: 500;
            }
            .header .info { 
              color: #64748b; 
              font-size: 14px; 
              margin: 8px 0;
            }
            .header .info strong { 
              color: #334155; 
            }
            
            .semester-section {
              margin-bottom: 50px;
              page-break-inside: avoid;
            }
            
            .semester-title {
              background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
              color: white;
              padding: 15px 20px;
              border-radius: 8px;
              margin-bottom: 10px;
              font-size: 20px;
              font-weight: 700;
            }
            
            .semester-subtitle {
              color: #64748b;
              font-size: 14px;
              margin-bottom: 20px;
              padding-left: 5px;
            }
            
            table { 
              width: 100%; 
              border-collapse: collapse; 
              margin-top: 15px; 
              box-shadow: 0 1px 3px rgba(0,0,0,0.1);
              border-radius: 8px;
              overflow: hidden;
            }
            
            thead {
              background: linear-gradient(135deg, #1e40af 0%, #2563eb 100%);
            }
            
            th { 
              color: white; 
              padding: 12px 10px; 
              text-align: left; 
              font-size: 11px; 
              font-weight: 600;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            
            th[style*="text-align: center"] {
              text-align: center !important;
            }
            
            tbody tr {
              border-bottom: 1px solid #e2e8f0;
            }
            
            tbody tr:nth-child(even) {
              background: #f8fafc;
            }
            
            tbody tr:hover {
              background: #f1f5f9;
            }
            
            td { 
              padding: 10px; 
              font-size: 11px;
              color: #334155;
            }
            
            td:first-child {
              font-weight: 600;
              color: #1e40af;
            }
            
            td strong {
              color: #1e293b;
            }
            
            .rating-excellent { 
              background: #10b981; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-good { 
              background: #3b82f6; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-average { 
              background: #f59e0b; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-below { 
              background: #f97316; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .rating-poor { 
              background: #ef4444; 
              color: white; 
              padding: 6px 12px; 
              border-radius: 6px; 
              font-weight: 700;
              display: inline-block;
            }
            
            .questions-section {
              margin-top: 50px;
              padding: 25px;
              background: #f8fafc;
              border-radius: 12px;
              border: 2px solid #e2e8f0;
              page-break-before: always;
            }
            
            .questions-section h2 {
              color: #1e40af;
              margin-bottom: 25px;
              font-size: 24px;
              font-weight: 700;
              border-bottom: 3px solid #3b82f6;
              padding-bottom: 10px;
            }
            
            .questions-section ol {
              line-height: 2.2;
              color: #334155;
              padding-left: 25px;
            }
            
            .questions-section li {
              margin-bottom: 8px;
              font-size: 13px;
            }
            
            .questions-section li strong {
              color: #1e40af;
              font-weight: 700;
            }
            
            .rating-scale {
              margin-top: 25px;
              padding: 18px;
              background: white;
              border-left: 5px solid #3b82f6;
              border-radius: 8px;
              box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            }
            
            .rating-scale p {
              margin: 0;
              color: #475569;
              font-size: 13px;
              line-height: 1.6;
            }
            
            .rating-scale strong {
              color: #1e40af;
              font-weight: 700;
            }
            
            .footer { 
              margin-top: 50px; 
              padding-top: 25px; 
              border-top: 3px solid #e2e8f0; 
              text-align: center; 
              color: #64748b; 
              font-size: 12px;
            }
            
            @media print {
              body { padding: 20px; }
              .semester-section { page-break-inside: avoid; }
              .questions-section { page-break-before: always; }
              @page { margin: 1.5cm; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Batch Feedback Report - All Semesters</h1>
            <p class="institute">Government Institute of Electronics - Secunderabad</p>
            <p class="info"><strong>Branch:</strong> ${r} | <strong>Batch:</strong> ${e} | <strong>Total Records:</strong> ${B.length}</p>
            <p class="info"><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
          </div>

          ${K}

          
        <div class="questions-section">
          <h2>Feedback Questions Reference</h2>
          <ol>
            <li><strong>Q1:</strong> How the Teacher covered entire Syllabus as prescribed by University/College/Board?</li>
            <li><strong>Q2:</strong> How the Teacher covered relevant topics beyond syllabus?</li>
            <li><strong>Q3:</strong> Effectiveness of Teacher in terms of Technical Content / Course Material</li>
            <li><strong>Q4:</strong> Effectiveness of Teacher in terms of Communication and Presentation Skills</li>
            <li><strong>Q5:</strong> Effectiveness of Teacher in terms of use of Technology</li>
            <li><strong>Q6:</strong> Pace on which contents were covered</li>
            <li><strong>Q7:</strong> Motivation and Inspiration for students to learn</li>
            <li><strong>Q8:</strong> Support for the development of Students skill in terms of Practical Demonstration</li>
            <li><strong>Q9:</strong> Support for the development of Students skill in terms of Hands on Training</li>
            <li><strong>Q10:</strong> Clarity of expectations of students</li>
            <li><strong>Q11:</strong> Willingness to offer help and advice to Students</li>
          </ol>
          <div class="rating-scale">
            <p><strong>Rating Scale:</strong> 1 = Poor, 2 = Below Average, 3 = Average, 4 = Good, 5 = Excellent</p>
          </div>
        </div>
      

          <div class="footer">
            <p>© 2025 Team SYE - GIOES Feedback Management System</p>
          </div>
        </body>
        </html>
      `,le=window.open("","_blank");le&&(le.document.write(ne),le.document.close(),le.onload=()=>{le.print()}),u(!1)}catch(S){console.error("Error downloading feedback:",S),alert("Failed to download feedback. Please try again."),u(!1)}}};return a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center gap-3 mb-8",children:[a.jsx("div",{className:"bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-xl",children:a.jsx(wr,{size:32,className:"text-white"})}),a.jsxs("div",{children:[a.jsx("h2",{className:"text-3xl font-bold text-gray-800",children:"Delete Feedback Data"}),a.jsx("p",{className:"text-gray-600",children:"Permanently remove feedback records by batch"})]})]}),a.jsx("div",{className:"bg-red-50 border-l-4 border-red-500 p-4 mb-8",children:a.jsxs("div",{className:"flex items-start gap-3",children:[a.jsx(Po,{size:24,className:"text-red-600 flex-shrink-0 mt-1"}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-red-800 font-semibold mb-1",children:"⚠️ Warning: Irreversible Action"}),a.jsx("p",{className:"text-red-700 text-sm",children:"Deleting feedback data is permanent and cannot be undone. All feedback records from the selected batch will be permanently removed from the database. Please proceed with caution."})]})]})}),a.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-8",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Branch *"}),a.jsxs("select",{value:r,onChange:S=>s(S.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"Choose Branch"}),t.map(S=>a.jsx("option",{value:S,children:S},S))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Batch *"}),a.jsxs("select",{value:e,onChange:S=>n(S.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"Choose Batch"}),_.map(S=>a.jsx("option",{value:S,children:S},S))]})]})]}),c?a.jsxs("div",{className:"text-center py-12",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading feedback data..."})]}):!e||!r?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(dS,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsx("p",{className:"text-gray-600",children:"Please select branch and batch to view feedback data"})]}):i.length===0?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(es,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsxs("p",{className:"text-gray-600",children:["No feedback data found for ",r," - Batch ",e]})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"grid md:grid-cols-4 gap-6 mb-8",children:[a.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-lg p-6",children:[a.jsx("p",{className:"text-sm text-green-600 mb-1",children:"Selected Branch"}),a.jsx("p",{className:"text-2xl font-bold text-green-700",children:r})]}),a.jsxs("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-6",children:[a.jsx("p",{className:"text-sm text-blue-600 mb-1",children:"Selected Batch"}),a.jsx("p",{className:"text-2xl font-bold text-blue-700",children:e})]}),a.jsxs("div",{className:"bg-red-50 border border-red-200 rounded-lg p-6",children:[a.jsx("p",{className:"text-sm text-red-600 mb-1",children:"Total Feedback Records"}),a.jsx("p",{className:"text-2xl font-bold text-red-700",children:i.length})]}),a.jsxs("div",{className:"bg-purple-50 border border-purple-200 rounded-lg p-6",children:[a.jsx("p",{className:"text-sm text-purple-600 mb-1",children:"Unique Students"}),a.jsx("p",{className:"text-2xl font-bold text-purple-700",children:new Set(i.map(S=>S.pin)).size})]})]}),a.jsxs("div",{className:"mb-8",children:[a.jsx("h3",{className:"text-xl font-bold text-gray-800 mb-4",children:"Feedback Breakdown"}),a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"bg-slate-50",children:[a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Branch"}),a.jsx("th",{className:"px-6 py-3 text-left text-sm font-semibold text-gray-700",children:"Semester"}),a.jsx("th",{className:"px-6 py-3 text-center text-sm font-semibold text-gray-700",children:"Feedback Count"}),a.jsx("th",{className:"px-6 py-3 text-center text-sm font-semibold text-gray-700",children:"Actions"})]})}),a.jsx("tbody",{children:v.map((S,k)=>a.jsxs("tr",{className:"border-t border-gray-200 hover:bg-gray-50",children:[a.jsx("td",{className:"px-6 py-4 text-sm text-gray-800 font-medium",children:S.branch}),a.jsxs("td",{className:"px-6 py-4 text-sm text-gray-600",children:["Semester ",S.semester]}),a.jsx("td",{className:"px-6 py-4 text-center text-sm text-gray-600 font-semibold",children:S.count}),a.jsx("td",{className:"px-6 py-4 text-center",children:a.jsx("button",{onClick:()=>P({semester:S.semester,count:S.count}),disabled:T===S.semester,className:"flex items-center gap-1 px-3 py-2 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed mx-auto",children:T===S.semester?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-3 w-3 border-b border-white"}),"Deleting..."]}):a.jsxs(a.Fragment,{children:[a.jsx(wr,{size:12}),"Delete Semester"]})})})]},k))})]})})]}),m?a.jsxs("div",{className:"bg-red-50 border-2 border-red-500 rounded-xl p-6",children:[a.jsxs("div",{className:"text-center mb-6",children:[a.jsx(Po,{size:48,className:"mx-auto mb-4 text-red-600"}),a.jsx("h3",{className:"text-2xl font-bold text-red-800 mb-2",children:"Final Confirmation"}),a.jsxs("p",{className:"text-red-700 mb-4",children:["You are about to permanently delete ",a.jsxs("strong",{children:[i.length," feedback records"]})," from batch ",a.jsx("strong",{children:e}),"."]}),a.jsx("p",{className:"text-red-600 text-sm font-semibold",children:"This action CANNOT be undone. Are you absolutely sure?"})]}),a.jsxs("div",{className:"flex gap-4 justify-center",children:[a.jsx("button",{onClick:()=>g(!1),disabled:d,className:"px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50",children:"Cancel"}),a.jsx("button",{onClick:R,disabled:d,className:"flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-semibold disabled:opacity-50",children:d?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-5 w-5 border-b-2 border-white"}),"Deleting..."]}):a.jsxs(a.Fragment,{children:[a.jsx(wr,{size:20}),"Yes, Delete Permanently"]})})]})]}):a.jsxs("div",{className:"flex flex-col sm:flex-row gap-4 justify-center",children:[a.jsx("button",{onClick:x,disabled:c,className:"flex items-center justify-center gap-2 px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all shadow-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed",children:c?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-6 w-6 border-b-2 border-white"}),"Downloading..."]}):a.jsxs(a.Fragment,{children:[a.jsx(qc,{size:24}),"Download All Semesters"]})}),a.jsxs("button",{onClick:()=>g(!0),disabled:c,className:"flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all shadow-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed",children:[a.jsx(wr,{size:24}),"Delete All Feedback from Batch ",e]})]})]}),C&&a.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8 max-w-md w-full",children:[a.jsxs("div",{className:"text-center mb-6",children:[a.jsx(Po,{size:48,className:"mx-auto mb-4 text-red-600"}),a.jsx("h3",{className:"text-2xl font-bold text-red-800 mb-2",children:"Delete Semester Feedback"}),a.jsxs("p",{className:"text-red-700 mb-4",children:["You are about to permanently delete ",a.jsxs("strong",{children:[C.count," feedback records"]})," from ",a.jsxs("strong",{children:[r," - Semester ",C.semester]}),"."]}),a.jsx("p",{className:"text-red-600 text-sm font-semibold",children:"This action CANNOT be undone. Are you sure?"})]}),a.jsxs("div",{className:"flex gap-4 justify-center",children:[a.jsx("button",{onClick:()=>P(null),disabled:T!==null,className:"px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50",children:"Cancel"}),a.jsx("button",{onClick:()=>j(C.semester),disabled:T!==null,className:"flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all font-semibold disabled:opacity-50",children:T===C.semester?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-5 w-5 border-b-2 border-white"}),"Deleting..."]}):a.jsxs(a.Fragment,{children:[a.jsx(wr,{size:20}),"Yes, Delete Semester"]})})]})]})})]})}function Jw(t,e,n,r,s){r=r||{};var i=1.15,o=s.internal.scaleFactor,c=s.internal.getFontSize()/o,u=s.getLineHeightFactor?s.getLineHeightFactor():i,d=c*u,f=/\r\n|\r|\n/g,m="",g=1;if((r.valign==="middle"||r.valign==="bottom"||r.halign==="center"||r.halign==="right")&&(m=typeof t=="string"?t.split(f):t,g=m.length||1),n+=c*(2-i),r.valign==="middle"?n-=g/2*d:r.valign==="bottom"&&(n-=g*d),r.halign==="center"||r.halign==="right"){var T=c;if(r.halign==="center"&&(T*=.5),m&&g>=1){for(var N=0;N<m.length;N++)s.text(m[N],e-s.getStringUnitWidth(m[N])*T,n),n+=d;return s}e-=s.getStringUnitWidth(t)*T}return r.halign==="justify"?s.text(t,e,n,{maxWidth:r.maxWidth||100,align:"justify"}):s.text(t,e,n),s}var n0={},gi=function(){function t(e){this.jsPDFDocument=e,this.userStyles={textColor:e.getTextColor?this.jsPDFDocument.getTextColor():0,fontSize:e.internal.getFontSize(),fontStyle:e.internal.getFont().fontStyle,font:e.internal.getFont().fontName,lineWidth:e.getLineWidth?this.jsPDFDocument.getLineWidth():0,lineColor:e.getDrawColor?this.jsPDFDocument.getDrawColor():0}}return t.setDefaults=function(e,n){n===void 0&&(n=null),n?n.__autoTableDocumentDefaults=e:n0=e},t.unifyColor=function(e){return Array.isArray(e)?e:typeof e=="number"?[e,e,e]:typeof e=="string"?[e]:null},t.prototype.applyStyles=function(e,n){var r,s,i;n===void 0&&(n=!1),e.fontStyle&&this.jsPDFDocument.setFontStyle&&this.jsPDFDocument.setFontStyle(e.fontStyle);var o=this.jsPDFDocument.internal.getFont(),c=o.fontStyle,u=o.fontName;if(e.font&&(u=e.font),e.fontStyle){c=e.fontStyle;var d=this.getFontList()[u];d&&d.indexOf(c)===-1&&this.jsPDFDocument.setFontStyle&&(this.jsPDFDocument.setFontStyle(d[0]),c=d[0])}if(this.jsPDFDocument.setFont(u,c),e.fontSize&&this.jsPDFDocument.setFontSize(e.fontSize),!n){var f=t.unifyColor(e.fillColor);f&&(r=this.jsPDFDocument).setFillColor.apply(r,f),f=t.unifyColor(e.textColor),f&&(s=this.jsPDFDocument).setTextColor.apply(s,f),f=t.unifyColor(e.lineColor),f&&(i=this.jsPDFDocument).setDrawColor.apply(i,f),typeof e.lineWidth=="number"&&this.jsPDFDocument.setLineWidth(e.lineWidth)}},t.prototype.splitTextToSize=function(e,n,r){return this.jsPDFDocument.splitTextToSize(e,n,r)},t.prototype.rect=function(e,n,r,s,i){return this.jsPDFDocument.rect(e,n,r,s,i)},t.prototype.getLastAutoTable=function(){return this.jsPDFDocument.lastAutoTable||null},t.prototype.getTextWidth=function(e){return this.jsPDFDocument.getTextWidth(e)},t.prototype.getDocument=function(){return this.jsPDFDocument},t.prototype.setPage=function(e){this.jsPDFDocument.setPage(e)},t.prototype.addPage=function(){return this.jsPDFDocument.addPage()},t.prototype.getFontList=function(){return this.jsPDFDocument.getFontList()},t.prototype.getGlobalOptions=function(){return n0||{}},t.prototype.getDocumentOptions=function(){return this.jsPDFDocument.__autoTableDocumentDefaults||{}},t.prototype.pageSize=function(){var e=this.jsPDFDocument.internal.pageSize;return e.width==null&&(e={width:e.getWidth(),height:e.getHeight()}),e},t.prototype.scaleFactor=function(){return this.jsPDFDocument.internal.scaleFactor},t.prototype.getLineHeightFactor=function(){var e=this.jsPDFDocument;return e.getLineHeightFactor?e.getLineHeightFactor():1.15},t.prototype.getLineHeight=function(e){return e/this.scaleFactor()*this.getLineHeightFactor()},t.prototype.pageNumber=function(){var e=this.jsPDFDocument.internal.getCurrentPageInfo();return e?e.pageNumber:this.jsPDFDocument.internal.getNumberOfPages()},t}(),Uh=function(t,e){return Uh=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(n,r){n.__proto__=r}||function(n,r){for(var s in r)Object.prototype.hasOwnProperty.call(r,s)&&(n[s]=r[s])},Uh(t,e)};function Zw(t,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");Uh(t,e);function n(){this.constructor=t}t.prototype=e===null?Object.create(e):(n.prototype=e.prototype,new n)}var e1=function(t){Zw(e,t);function e(n){var r=t.call(this)||this;return r._element=n,r}return e}(Array);function PC(t){return{font:"helvetica",fontStyle:"normal",overflow:"linebreak",fillColor:!1,textColor:20,halign:"left",valign:"top",fontSize:10,cellPadding:5/t,lineColor:200,lineWidth:0,cellWidth:"auto",minCellHeight:0,minCellWidth:0}}function RC(t){var e={striped:{table:{fillColor:255,textColor:80,fontStyle:"normal"},head:{textColor:255,fillColor:[41,128,185],fontStyle:"bold"},body:{},foot:{textColor:255,fillColor:[41,128,185],fontStyle:"bold"},alternateRow:{fillColor:245}},grid:{table:{fillColor:255,textColor:80,fontStyle:"normal",lineWidth:.1},head:{textColor:255,fillColor:[26,188,156],fontStyle:"bold",lineWidth:0},body:{},foot:{textColor:255,fillColor:[26,188,156],fontStyle:"bold",lineWidth:0},alternateRow:{}},plain:{head:{fontStyle:"bold"},foot:{fontStyle:"bold"}}};return e[t]}function Sc(t,e,n){n.applyStyles(e,!0);var r=Array.isArray(t)?t:[t],s=r.map(function(i){return n.getTextWidth(i)}).reduce(function(i,o){return Math.max(i,o)},0);return s}function t1(t,e,n,r){var s=e.settings.tableLineWidth,i=e.settings.tableLineColor;t.applyStyles({lineWidth:s,lineColor:i});var o=n1(s,!1);o&&t.rect(n.x,n.y,e.getWidth(t.pageSize().width),r.y-n.y,o)}function n1(t,e){var n=t>0,r=e||e===0;return n&&r?"DF":n?"S":r?"F":null}function fu(t,e){var n,r,s,i;if(t=t||e,Array.isArray(t)){if(t.length>=4)return{top:t[0],right:t[1],bottom:t[2],left:t[3]};if(t.length===3)return{top:t[0],right:t[1],bottom:t[2],left:t[1]};if(t.length===2)return{top:t[0],right:t[1],bottom:t[0],left:t[1]};t.length===1?t=t[0]:t=e}return typeof t=="object"?(typeof t.vertical=="number"&&(t.top=t.vertical,t.bottom=t.vertical),typeof t.horizontal=="number"&&(t.right=t.horizontal,t.left=t.horizontal),{left:(n=t.left)!==null&&n!==void 0?n:e,top:(r=t.top)!==null&&r!==void 0?r:e,right:(s=t.right)!==null&&s!==void 0?s:e,bottom:(i=t.bottom)!==null&&i!==void 0?i:e}):(typeof t!="number"&&(t=e),{top:t,right:t,bottom:t,left:t})}function r1(t,e){var n=fu(e.settings.margin,0);return t.pageSize().width-(n.left+n.right)}function DC(t,e,n,r,s){var i={},o=1.3333333333333333,c=md(e,function(b){return s.getComputedStyle(b).backgroundColor});c!=null&&(i.fillColor=c);var u=md(e,function(b){return s.getComputedStyle(b).color});u!=null&&(i.textColor=u);var d=VC(r,n);d&&(i.cellPadding=d);var f="borderTopColor",m=o*n,g=r.borderTopWidth;if(r.borderBottomWidth===g&&r.borderRightWidth===g&&r.borderLeftWidth===g){var T=(parseFloat(g)||0)/m;T&&(i.lineWidth=T)}else i.lineWidth={top:(parseFloat(r.borderTopWidth)||0)/m,right:(parseFloat(r.borderRightWidth)||0)/m,bottom:(parseFloat(r.borderBottomWidth)||0)/m,left:(parseFloat(r.borderLeftWidth)||0)/m},i.lineWidth.top||(i.lineWidth.right?f="borderRightColor":i.lineWidth.bottom?f="borderBottomColor":i.lineWidth.left&&(f="borderLeftColor"));var N=md(e,function(b){return s.getComputedStyle(b)[f]});N!=null&&(i.lineColor=N);var C=["left","right","center","justify"];C.indexOf(r.textAlign)!==-1&&(i.halign=r.textAlign),C=["middle","bottom","top"],C.indexOf(r.verticalAlign)!==-1&&(i.valign=r.verticalAlign);var P=parseInt(r.fontSize||"");isNaN(P)||(i.fontSize=P/o);var w=OC(r);w&&(i.fontStyle=w);var _=(r.fontFamily||"").toLowerCase();return t.indexOf(_)!==-1&&(i.font=_),i}function OC(t){var e="";return(t.fontWeight==="bold"||t.fontWeight==="bolder"||parseInt(t.fontWeight)>=700)&&(e="bold"),(t.fontStyle==="italic"||t.fontStyle==="oblique")&&(e+="italic"),e}function md(t,e){var n=s1(t,e);if(!n)return null;var r=n.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d*))?\)$/);if(!r||!Array.isArray(r))return null;var s=[parseInt(r[1]),parseInt(r[2]),parseInt(r[3])],i=parseInt(r[4]);return i===0||isNaN(s[0])||isNaN(s[1])||isNaN(s[2])?null:s}function s1(t,e){var n=e(t);return n==="rgba(0, 0, 0, 0)"||n==="transparent"||n==="initial"||n==="inherit"?t.parentElement==null?null:s1(t.parentElement,e):n}function VC(t,e){var n=[t.paddingTop,t.paddingRight,t.paddingBottom,t.paddingLeft],r=96/(72/e),s=(parseInt(t.lineHeight)-parseInt(t.fontSize))/e/2,i=n.map(function(c){return parseInt(c||"0")/r}),o=fu(i,0);return s>o.top&&(o.top=s),s>o.bottom&&(o.bottom=s),o}function i1(t,e,n,r,s){var i,o;r===void 0&&(r=!1),s===void 0&&(s=!1);var c;typeof e=="string"?c=n.document.querySelector(e):c=e;var u=Object.keys(t.getFontList()),d=t.scaleFactor(),f=[],m=[],g=[];if(!c)return console.error("Html table could not be found with input: ",e),{head:f,body:m,foot:g};for(var T=0;T<c.rows.length;T++){var N=c.rows[T],C=(o=(i=N==null?void 0:N.parentElement)===null||i===void 0?void 0:i.tagName)===null||o===void 0?void 0:o.toLowerCase(),P=MC(u,d,n,N,r,s);P&&(C==="thead"?f.push(P):C==="tfoot"?g.push(P):m.push(P))}return{head:f,body:m,foot:g}}function MC(t,e,n,r,s,i){for(var o=new e1(r),c=0;c<r.cells.length;c++){var u=r.cells[c],d=n.getComputedStyle(u);if(s||d.display!=="none"){var f=void 0;i&&(f=DC(t,u,e,d,n)),o.push({rowSpan:u.rowSpan,colSpan:u.colSpan,styles:f,_element:u,content:LC(u)})}}var m=n.getComputedStyle(r);if(o.length>0&&(s||m.display!=="none"))return o}function LC(t){var e=t.cloneNode(!0);return e.innerHTML=e.innerHTML.replace(/\n/g,"").replace(/ +/g," "),e.innerHTML=e.innerHTML.split(/<br.*?>/).map(function(n){return n.trim()}).join(`
`),e.innerText||e.textContent||""}function FC(t,e,n){for(var r=0,s=[t,e,n];r<s.length;r++){var i=s[r];i&&typeof i!="object"&&console.error("The options parameter should be of type object, is: "+typeof i),i.startY&&typeof i.startY!="number"&&(console.error("Invalid value for startY option",i.startY),delete i.startY)}}function Wn(t,e,n,r,s){if(t==null)throw new TypeError("Cannot convert undefined or null to object");for(var i=Object(t),o=1;o<arguments.length;o++){var c=arguments[o];if(c!=null)for(var u in c)Object.prototype.hasOwnProperty.call(c,u)&&(i[u]=c[u])}return i}function zC(t,e){var n=new gi(t),r=n.getDocumentOptions(),s=n.getGlobalOptions();FC(s,r,e);var i=Wn({},s,r,e),o;typeof window<"u"&&(o=window);var c=UC(s,r,e),u=$C(s,r,e),d=BC(n,i),f=HC(n,i,o);return{id:e.tableId,content:f,hooks:u,styles:c,settings:d}}function UC(t,e,n){for(var r={styles:{},headStyles:{},bodyStyles:{},footStyles:{},alternateRowStyles:{},columnStyles:{}},s=function(u){if(u==="columnStyles"){var d=t[u],f=e[u],m=n[u];r.columnStyles=Wn({},d,f,m)}else{var g=[t,e,n],T=g.map(function(N){return N[u]||{}});r[u]=Wn({},T[0],T[1],T[2])}},i=0,o=Object.keys(r);i<o.length;i++){var c=o[i];s(c)}return r}function $C(t,e,n){for(var r=[t,e,n],s={didParseCell:[],willDrawCell:[],didDrawCell:[],willDrawPage:[],didDrawPage:[]},i=0,o=r;i<o.length;i++){var c=o[i];c.didParseCell&&s.didParseCell.push(c.didParseCell),c.willDrawCell&&s.willDrawCell.push(c.willDrawCell),c.didDrawCell&&s.didDrawCell.push(c.didDrawCell),c.willDrawPage&&s.willDrawPage.push(c.willDrawPage),c.didDrawPage&&s.didDrawPage.push(c.didDrawPage)}return s}function BC(t,e){var n,r,s,i,o,c,u,d,f,m,g,T,N=fu(e.margin,40/t.scaleFactor()),C=(n=qC(t,e.startY))!==null&&n!==void 0?n:N.top,P;e.showFoot===!0?P="everyPage":e.showFoot===!1?P="never":P=(r=e.showFoot)!==null&&r!==void 0?r:"everyPage";var w;e.showHead===!0?w="everyPage":e.showHead===!1?w="never":w=(s=e.showHead)!==null&&s!==void 0?s:"everyPage";var _=(i=e.useCss)!==null&&i!==void 0?i:!1,b=e.theme||(_?"plain":"striped"),R=!!e.horizontalPageBreak,j=(o=e.horizontalPageBreakRepeat)!==null&&o!==void 0?o:null;return{includeHiddenHtml:(c=e.includeHiddenHtml)!==null&&c!==void 0?c:!1,useCss:_,theme:b,startY:C,margin:N,pageBreak:(u=e.pageBreak)!==null&&u!==void 0?u:"auto",rowPageBreak:(d=e.rowPageBreak)!==null&&d!==void 0?d:"auto",tableWidth:(f=e.tableWidth)!==null&&f!==void 0?f:"auto",showHead:w,showFoot:P,tableLineWidth:(m=e.tableLineWidth)!==null&&m!==void 0?m:0,tableLineColor:(g=e.tableLineColor)!==null&&g!==void 0?g:200,horizontalPageBreak:R,horizontalPageBreakRepeat:j,horizontalPageBreakBehaviour:(T=e.horizontalPageBreakBehaviour)!==null&&T!==void 0?T:"afterAllRows"}}function qC(t,e){var n=t.getLastAutoTable(),r=t.scaleFactor(),s=t.pageNumber(),i=!1;if(n&&n.startPageNumber){var o=n.startPageNumber+n.pageNumber-1;i=o===s}return typeof e=="number"?e:(e==null||e===!1)&&i&&(n==null?void 0:n.finalY)!=null?n.finalY+20/r:null}function HC(t,e,n){var r=e.head||[],s=e.body||[],i=e.foot||[];if(e.html){var o=e.includeHiddenHtml;if(n){var c=i1(t,e.html,n,o,e.useCss)||{};r=c.head||r,s=c.body||r,i=c.foot||r}else console.error("Cannot parse html in non browser environment")}var u=e.columns||WC(r,s,i);return{columns:u,head:r,body:s,foot:i}}function WC(t,e,n){var r=t[0]||e[0]||n[0]||[],s=[];return Object.keys(r).filter(function(i){return i!=="_element"}).forEach(function(i){var o=1,c;Array.isArray(r)?c=r[parseInt(i)]:c=r[i],typeof c=="object"&&!Array.isArray(c)&&(o=(c==null?void 0:c.colSpan)||1);for(var u=0;u<o;u++){var d=void 0;Array.isArray(r)?d=s.length:d=i+(u>0?"_".concat(u):"");var f={dataKey:d};s.push(f)}}),s}var $h=function(){function t(e,n,r){this.table=n,this.pageNumber=n.pageNumber,this.settings=n.settings,this.cursor=r,this.doc=e.getDocument()}return t}(),QC=function(t){Zw(e,t);function e(n,r,s,i,o,c){var u=t.call(this,n,r,c)||this;return u.cell=s,u.row=i,u.column=o,u.section=i.section,u}return e}($h),GC=function(){function t(e,n){this.pageNumber=1,this.id=e.id,this.settings=e.settings,this.styles=e.styles,this.hooks=e.hooks,this.columns=n.columns,this.head=n.head,this.body=n.body,this.foot=n.foot}return t.prototype.getHeadHeight=function(e){return this.head.reduce(function(n,r){return n+r.getMaxCellHeight(e)},0)},t.prototype.getFootHeight=function(e){return this.foot.reduce(function(n,r){return n+r.getMaxCellHeight(e)},0)},t.prototype.allRows=function(){return this.head.concat(this.body).concat(this.foot)},t.prototype.callCellHooks=function(e,n,r,s,i,o){for(var c=0,u=n;c<u.length;c++){var d=u[c],f=new QC(e,this,r,s,i,o),m=d(f)===!1;if(r.text=Array.isArray(r.text)?r.text:[r.text],m)return!1}return!0},t.prototype.callEndPageHooks=function(e,n){e.applyStyles(e.userStyles);for(var r=0,s=this.hooks.didDrawPage;r<s.length;r++){var i=s[r];i(new $h(e,this,n))}},t.prototype.callWillDrawPageHooks=function(e,n){for(var r=0,s=this.hooks.willDrawPage;r<s.length;r++){var i=s[r];i(new $h(e,this,n))}},t.prototype.getWidth=function(e){if(typeof this.settings.tableWidth=="number")return this.settings.tableWidth;if(this.settings.tableWidth==="wrap"){var n=this.columns.reduce(function(s,i){return s+i.wrappedWidth},0);return n}else{var r=this.settings.margin;return e-r.left-r.right}},t}(),o1=function(){function t(e,n,r,s,i){i===void 0&&(i=!1),this.height=0,this.raw=e,e instanceof e1&&(this.raw=e._element,this.element=e._element),this.index=n,this.section=r,this.cells=s,this.spansMultiplePages=i}return t.prototype.getMaxCellHeight=function(e){var n=this;return e.reduce(function(r,s){var i;return Math.max(r,((i=n.cells[s.index])===null||i===void 0?void 0:i.height)||0)},0)},t.prototype.hasRowSpan=function(e){var n=this;return e.filter(function(r){var s=n.cells[r.index];return s?s.rowSpan>1:!1}).length>0},t.prototype.canEntireRowFit=function(e,n){return this.getMaxCellHeight(n)<=e},t.prototype.getMinimumRowHeight=function(e,n){var r=this;return e.reduce(function(s,i){var o=r.cells[i.index];if(!o)return 0;var c=n.getLineHeight(o.styles.fontSize),u=o.padding("vertical"),d=u+c;return d>s?d:s},0)},t}(),a1=function(){function t(e,n,r){var s;this.contentHeight=0,this.contentWidth=0,this.wrappedWidth=0,this.minReadableWidth=0,this.minWidth=0,this.width=0,this.height=0,this.x=0,this.y=0,this.styles=n,this.section=r,this.raw=e;var i=e;e!=null&&typeof e=="object"&&!Array.isArray(e)?(this.rowSpan=e.rowSpan||1,this.colSpan=e.colSpan||1,i=(s=e.content)!==null&&s!==void 0?s:e,e._element&&(this.raw=e._element)):(this.rowSpan=1,this.colSpan=1);var o=i!=null?""+i:"",c=/\r\n|\r|\n/g;this.text=o.split(c)}return t.prototype.getTextPos=function(){var e;if(this.styles.valign==="top")e=this.y+this.padding("top");else if(this.styles.valign==="bottom")e=this.y+this.height-this.padding("bottom");else{var n=this.height-this.padding("vertical");e=this.y+n/2+this.padding("top")}var r;if(this.styles.halign==="right")r=this.x+this.width-this.padding("right");else if(this.styles.halign==="center"){var s=this.width-this.padding("horizontal");r=this.x+s/2+this.padding("left")}else r=this.x+this.padding("left");return{x:r,y:e}},t.prototype.getContentHeight=function(e,n){n===void 0&&(n=1.15);var r=Array.isArray(this.text)?this.text.length:1,s=this.styles.fontSize/e*n,i=r*s+this.padding("vertical");return Math.max(i,this.styles.minCellHeight)},t.prototype.padding=function(e){var n=fu(this.styles.cellPadding,0);return e==="vertical"?n.top+n.bottom:e==="horizontal"?n.left+n.right:n[e]},t}(),KC=function(){function t(e,n,r){this.wrappedWidth=0,this.minReadableWidth=0,this.minWidth=0,this.width=0,this.dataKey=e,this.raw=n,this.index=r}return t.prototype.getMaxCustomCellWidth=function(e){for(var n=0,r=0,s=e.allRows();r<s.length;r++){var i=s[r],o=i.cells[this.index];o&&typeof o.styles.cellWidth=="number"&&(n=Math.max(n,o.styles.cellWidth))}return n},t}();function YC(t,e){XC(t,e);var n=[],r=0;e.columns.forEach(function(i){var o=i.getMaxCustomCellWidth(e);o?i.width=o:(i.width=i.wrappedWidth,n.push(i)),r+=i.width});var s=e.getWidth(t.pageSize().width)-r;s&&(s=Bh(n,s,function(i){return Math.max(i.minReadableWidth,i.minWidth)})),s&&(s=Bh(n,s,function(i){return i.minWidth})),s=Math.abs(s),!e.settings.horizontalPageBreak&&s>.1/t.scaleFactor()&&(s=s<1?s:Math.round(s),console.warn("Of the table content, ".concat(s," units width could not fit page"))),ZC(e),ej(e,t),JC(e)}function XC(t,e){var n=t.scaleFactor(),r=e.settings.horizontalPageBreak,s=r1(t,e);e.allRows().forEach(function(i){for(var o=0,c=e.columns;o<c.length;o++){var u=c[o],d=i.cells[u.index];if(d){var f=e.hooks.didParseCell;e.callCellHooks(t,f,d,i,u,null);var m=d.padding("horizontal");d.contentWidth=Sc(d.text,d.styles,t)+m;var g=Sc(d.text.join(" ").split(/[^\S\u00A0]+/),d.styles,t);if(d.minReadableWidth=g+d.padding("horizontal"),typeof d.styles.cellWidth=="number")d.minWidth=d.styles.cellWidth,d.wrappedWidth=d.styles.cellWidth;else if(d.styles.cellWidth==="wrap"||r===!0)d.contentWidth>s?(d.minWidth=s,d.wrappedWidth=s):(d.minWidth=d.contentWidth,d.wrappedWidth=d.contentWidth);else{var T=10/n;d.minWidth=d.styles.minCellWidth||T,d.wrappedWidth=d.contentWidth,d.minWidth>d.wrappedWidth&&(d.wrappedWidth=d.minWidth)}}}}),e.allRows().forEach(function(i){for(var o=0,c=e.columns;o<c.length;o++){var u=c[o],d=i.cells[u.index];if(d&&d.colSpan===1)u.wrappedWidth=Math.max(u.wrappedWidth,d.wrappedWidth),u.minWidth=Math.max(u.minWidth,d.minWidth),u.minReadableWidth=Math.max(u.minReadableWidth,d.minReadableWidth);else{var f=e.styles.columnStyles[u.dataKey]||e.styles.columnStyles[u.index]||{},m=f.cellWidth||f.minCellWidth;m&&typeof m=="number"&&(u.minWidth=m,u.wrappedWidth=m)}d&&(d.colSpan>1&&!u.minWidth&&(u.minWidth=d.minWidth),d.colSpan>1&&!u.wrappedWidth&&(u.wrappedWidth=d.minWidth))}})}function Bh(t,e,n){for(var r=e,s=t.reduce(function(T,N){return T+N.wrappedWidth},0),i=0;i<t.length;i++){var o=t[i],c=o.wrappedWidth/s,u=r*c,d=o.width+u,f=n(o),m=d<f?f:d;e-=m-o.width,o.width=m}if(e=Math.round(e*1e10)/1e10,e){var g=t.filter(function(T){return e<0?T.width>n(T):!0});g.length&&(e=Bh(g,e,n))}return e}function JC(t){for(var e={},n=1,r=t.allRows(),s=0;s<r.length;s++)for(var i=r[s],o=0,c=t.columns;o<c.length;o++){var u=c[o],d=e[u.index];if(n>1)n--,delete i.cells[u.index];else if(d)d.cell.height+=i.height,n=d.cell.colSpan,delete i.cells[u.index],d.left--,d.left<=1&&delete e[u.index];else{var f=i.cells[u.index];if(!f)continue;if(f.height=i.height,f.rowSpan>1){var m=r.length-s,g=f.rowSpan>m?m:f.rowSpan;e[u.index]={cell:f,left:g,row:i}}}}}function ZC(t){for(var e=t.allRows(),n=0;n<e.length;n++)for(var r=e[n],s=null,i=0,o=0,c=0;c<t.columns.length;c++){var u=t.columns[c];if(o-=1,o>1&&t.columns[c+1])i+=u.width,delete r.cells[u.index];else if(s){var d=s;delete r.cells[u.index],s=null,d.width=u.width+i}else{var d=r.cells[u.index];if(!d)continue;if(o=d.colSpan,i=0,d.colSpan>1){s=d,i+=u.width;continue}d.width=u.width+i}}}function ej(t,e){for(var n={count:0,height:0},r=0,s=t.allRows();r<s.length;r++){for(var i=s[r],o=0,c=t.columns;o<c.length;o++){var u=c[o],d=i.cells[u.index];if(d){e.applyStyles(d.styles,!0);var f=d.width-d.padding("horizontal");if(d.styles.overflow==="linebreak")d.text=e.splitTextToSize(d.text,f+1/e.scaleFactor(),{fontSize:d.styles.fontSize});else if(d.styles.overflow==="ellipsize")d.text=r0(d.text,f,d.styles,e,"...");else if(d.styles.overflow==="hidden")d.text=r0(d.text,f,d.styles,e,"");else if(typeof d.styles.overflow=="function"){var m=d.styles.overflow(d.text,f);typeof m=="string"?d.text=[m]:d.text=m}d.contentHeight=d.getContentHeight(e.scaleFactor(),e.getLineHeightFactor());var g=d.contentHeight/d.rowSpan;d.rowSpan>1&&n.count*n.height<g*d.rowSpan?n={height:g,count:d.rowSpan}:n&&n.count>0&&n.height>g&&(g=n.height),g>i.height&&(i.height=g)}}n.count--}}function r0(t,e,n,r,s){return t.map(function(i){return tj(i,e,n,r,s)})}function tj(t,e,n,r,s){var i=1e4*r.scaleFactor();if(e=Math.ceil(e*i)/i,e>=Sc(t,n,r))return t;for(;e<Sc(t+s,n,r)&&!(t.length<=1);)t=t.substring(0,t.length-1);return t.trim()+s}function nj(t,e){var n=new gi(t),r=rj(e,n.scaleFactor()),s=new GC(e,r);return YC(n,s),n.applyStyles(n.userStyles),s}function rj(t,e){var n=t.content,r=ij(n.columns);if(n.head.length===0){var s=s0(r,"head");s&&n.head.push(s)}if(n.foot.length===0){var s=s0(r,"foot");s&&n.foot.push(s)}var i=t.settings.theme,o=t.styles;return{columns:r,head:pd("head",n.head,r,o,i,e),body:pd("body",n.body,r,o,i,e),foot:pd("foot",n.foot,r,o,i,e)}}function pd(t,e,n,r,s,i){var o={},c=e.map(function(u,d){for(var f=0,m={},g=0,T=0,N=0,C=n;N<C.length;N++){var P=C[N];if(o[P.index]==null||o[P.index].left===0)if(T===0){var w=void 0;Array.isArray(u)?w=u[P.index-g-f]:w=u[P.dataKey];var _={};typeof w=="object"&&!Array.isArray(w)&&(_=(w==null?void 0:w.styles)||{});var b=oj(t,P,d,s,r,i,_),R=new a1(w,b,t);m[P.dataKey]=R,m[P.index]=R,T=R.colSpan-1,o[P.index]={left:R.rowSpan-1,times:T}}else T--,g++;else o[P.index].left--,T=o[P.index].times,f++}return new o1(u,d,t,m)});return c}function s0(t,e){var n={};return t.forEach(function(r){if(r.raw!=null){var s=sj(e,r.raw);s!=null&&(n[r.dataKey]=s)}}),Object.keys(n).length>0?n:null}function sj(t,e){if(t==="head"){if(typeof e=="object")return e.header||null;if(typeof e=="string"||typeof e=="number")return e}else if(t==="foot"&&typeof e=="object")return e.footer;return null}function ij(t){return t.map(function(e,n){var r,s;return typeof e=="object"?s=(r=e.dataKey)!==null&&r!==void 0?r:n:s=n,new KC(s,e,n)})}function oj(t,e,n,r,s,i,o){var c=RC(r),u;t==="head"?u=s.headStyles:t==="body"?u=s.bodyStyles:t==="foot"&&(u=s.footStyles);var d=Wn({},c.table,c[t],s.styles,u),f=s.columnStyles[e.dataKey]||s.columnStyles[e.index]||{},m=t==="body"?f:{},g=t==="body"&&n%2===0?Wn({},c.alternateRow,s.alternateRowStyles):{},T=PC(i),N=Wn({},T,d,g,m);return Wn(N,o)}function aj(t,e,n){var r;n===void 0&&(n={});var s=r1(t,e),i=new Map,o=[],c=[],u=[];Array.isArray(e.settings.horizontalPageBreakRepeat)?u=e.settings.horizontalPageBreakRepeat:(typeof e.settings.horizontalPageBreakRepeat=="string"||typeof e.settings.horizontalPageBreakRepeat=="number")&&(u=[e.settings.horizontalPageBreakRepeat]),u.forEach(function(g){var T=e.columns.find(function(N){return N.dataKey===g||N.index===g});T&&!i.has(T.index)&&(i.set(T.index,!0),o.push(T.index),c.push(e.columns[T.index]),s-=T.wrappedWidth)});for(var d=!0,f=(r=n==null?void 0:n.start)!==null&&r!==void 0?r:0;f<e.columns.length;){if(i.has(f)){f++;continue}var m=e.columns[f].wrappedWidth;if(d||s>=m)d=!1,o.push(f),c.push(e.columns[f]),s-=m;else break;f++}return{colIndexes:o,columns:c,lastIndex:f-1}}function lj(t,e){for(var n=[],r=0;r<e.columns.length;r++){var s=aj(t,e,{start:r});s.columns.length&&(n.push(s),r=s.lastIndex)}return n}function cj(t,e){var n=e.settings,r=n.startY,s=n.margin,i={x:s.left,y:r},o=e.getHeadHeight(e.columns)+e.getFootHeight(e.columns),c=r+s.bottom+o;if(n.pageBreak==="avoid"){var u=e.body,d=u.reduce(function(g,T){return g+T.height},0);c+=d}var f=new gi(t);(n.pageBreak==="always"||n.startY!=null&&c>f.pageSize().height)&&(c1(f),i.y=s.top),e.callWillDrawPageHooks(f,i);var m=Wn({},i);e.startPageNumber=f.pageNumber(),n.horizontalPageBreak?uj(f,e,m,i):(f.applyStyles(f.userStyles),(n.showHead==="firstPage"||n.showHead==="everyPage")&&e.head.forEach(function(g){return sr(f,e,g,i,e.columns)}),f.applyStyles(f.userStyles),e.body.forEach(function(g,T){var N=T===e.body.length-1;Tc(f,e,g,N,m,i,e.columns)}),f.applyStyles(f.userStyles),(n.showFoot==="lastPage"||n.showFoot==="everyPage")&&e.foot.forEach(function(g){return sr(f,e,g,i,e.columns)})),t1(f,e,m,i),e.callEndPageHooks(f,i),e.finalY=i.y,t.lastAutoTable=e,f.applyStyles(f.userStyles)}function uj(t,e,n,r){var s=lj(t,e),i=e.settings;if(i.horizontalPageBreakBehaviour==="afterAllRows")s.forEach(function(d,f){t.applyStyles(t.userStyles),f>0?zo(t,e,n,r,d.columns,!0):i0(t,e,r,d.columns),dj(t,e,n,r,d.columns),gd(t,e,r,d.columns)});else for(var o=-1,c=s[0],u=function(){var d=o;if(c){t.applyStyles(t.userStyles);var f=c.columns;o>=0?zo(t,e,n,r,f,!0):i0(t,e,r,f),d=o0(t,e,o+1,r,f),gd(t,e,r,f)}var m=d-o;s.slice(1).forEach(function(g){t.applyStyles(t.userStyles),zo(t,e,n,r,g.columns,!0),o0(t,e,o+1,r,g.columns,m),gd(t,e,r,g.columns)}),o=d};o<e.body.length-1;)u()}function i0(t,e,n,r){var s=e.settings;t.applyStyles(t.userStyles),(s.showHead==="firstPage"||s.showHead==="everyPage")&&e.head.forEach(function(i){return sr(t,e,i,n,r)})}function dj(t,e,n,r,s){t.applyStyles(t.userStyles),e.body.forEach(function(i,o){var c=o===e.body.length-1;Tc(t,e,i,c,n,r,s)})}function o0(t,e,n,r,s,i){t.applyStyles(t.userStyles),i=i??e.body.length;var o=Math.min(n+i,e.body.length),c=-1;return e.body.slice(n,o).forEach(function(u,d){var f=n+d===e.body.length-1,m=l1(t,e,f,r);u.canEntireRowFit(m,s)&&(sr(t,e,u,r,s),c=n+d)}),c}function gd(t,e,n,r){var s=e.settings;t.applyStyles(t.userStyles),(s.showFoot==="lastPage"||s.showFoot==="everyPage")&&e.foot.forEach(function(i){return sr(t,e,i,n,r)})}function hj(t,e,n){var r=n.getLineHeight(t.styles.fontSize),s=t.padding("vertical"),i=Math.floor((e-s)/r);return Math.max(0,i)}function fj(t,e,n,r){var s={};t.spansMultiplePages=!0,t.height=0;for(var i=0,o=0,c=n.columns;o<c.length;o++){var u=c[o],d=t.cells[u.index];if(d){Array.isArray(d.text)||(d.text=[d.text]);var f=new a1(d.raw,d.styles,d.section);f=Wn(f,d),f.text=[];var m=hj(d,e,r);d.text.length>m&&(f.text=d.text.splice(m,d.text.length));var g=r.scaleFactor(),T=r.getLineHeightFactor();d.contentHeight=d.getContentHeight(g,T),d.contentHeight>=e&&(d.contentHeight=e,f.styles.minCellHeight-=e),d.contentHeight>t.height&&(t.height=d.contentHeight),f.contentHeight=f.getContentHeight(g,T),f.contentHeight>i&&(i=f.contentHeight),s[u.index]=f}}var N=new o1(t.raw,-1,t.section,s,!0);N.height=i;for(var C=0,P=n.columns;C<P.length;C++){var u=P[C],f=N.cells[u.index];f&&(f.height=N.height);var d=t.cells[u.index];d&&(d.height=t.height)}return N}function mj(t,e,n,r){var s=t.pageSize().height,i=r.settings.margin,o=i.top+i.bottom,c=s-o;e.section==="body"&&(c-=r.getHeadHeight(r.columns)+r.getFootHeight(r.columns));var u=e.getMinimumRowHeight(r.columns,t),d=u<n;if(u>c)return console.error("Will not be able to print row ".concat(e.index," correctly since it's minimum height is larger than page height")),!0;if(!d)return!1;var f=e.hasRowSpan(r.columns),m=e.getMaxCellHeight(r.columns)>c;return m?(f&&console.error("The content of row ".concat(e.index," will not be drawn correctly since drawing rows with a height larger than the page height and has cells with rowspans is not supported.")),!0):!(f||r.settings.rowPageBreak==="avoid")}function Tc(t,e,n,r,s,i,o){var c=l1(t,e,r,i);if(n.canEntireRowFit(c,o))sr(t,e,n,i,o);else if(mj(t,n,c,e)){var u=fj(n,c,e,t);sr(t,e,n,i,o),zo(t,e,s,i,o),Tc(t,e,u,r,s,i,o)}else zo(t,e,s,i,o),Tc(t,e,n,r,s,i,o)}function sr(t,e,n,r,s){r.x=e.settings.margin.left;for(var i=0,o=s;i<o.length;i++){var c=o[i],u=n.cells[c.index];if(!u){r.x+=c.width;continue}t.applyStyles(u.styles),u.x=r.x,u.y=r.y;var d=e.callCellHooks(t,e.hooks.willDrawCell,u,n,c,r);if(d===!1){r.x+=c.width;continue}pj(t,u,r);var f=u.getTextPos();Jw(u.text,f.x,f.y,{halign:u.styles.halign,valign:u.styles.valign,maxWidth:Math.ceil(u.width-u.padding("left")-u.padding("right"))},t.getDocument()),e.callCellHooks(t,e.hooks.didDrawCell,u,n,c,r),r.x+=c.width}r.y+=n.height}function pj(t,e,n){var r=e.styles;if(t.getDocument().setFillColor(t.getDocument().getFillColor()),typeof r.lineWidth=="number"){var s=n1(r.lineWidth,r.fillColor);s&&t.rect(e.x,n.y,e.width,e.height,s)}else typeof r.lineWidth=="object"&&(r.fillColor&&t.rect(e.x,n.y,e.width,e.height,"F"),gj(t,e,n,r.lineWidth))}function gj(t,e,n,r){var s,i,o,c;r.top&&(s=n.x,i=n.y,o=n.x+e.width,c=n.y,r.right&&(o+=.5*r.right),r.left&&(s-=.5*r.left),u(r.top,s,i,o,c)),r.bottom&&(s=n.x,i=n.y+e.height,o=n.x+e.width,c=n.y+e.height,r.right&&(o+=.5*r.right),r.left&&(s-=.5*r.left),u(r.bottom,s,i,o,c)),r.left&&(s=n.x,i=n.y,o=n.x,c=n.y+e.height,r.top&&(i-=.5*r.top),r.bottom&&(c+=.5*r.bottom),u(r.left,s,i,o,c)),r.right&&(s=n.x+e.width,i=n.y,o=n.x+e.width,c=n.y+e.height,r.top&&(i-=.5*r.top),r.bottom&&(c+=.5*r.bottom),u(r.right,s,i,o,c));function u(d,f,m,g,T){t.getDocument().setLineWidth(d),t.getDocument().line(f,m,g,T,"S")}}function l1(t,e,n,r){var s=e.settings.margin.bottom,i=e.settings.showFoot;return(i==="everyPage"||i==="lastPage"&&n)&&(s+=e.getFootHeight(e.columns)),t.pageSize().height-r.y-s}function zo(t,e,n,r,s,i){s===void 0&&(s=[]),i===void 0&&(i=!1),t.applyStyles(t.userStyles),e.settings.showFoot==="everyPage"&&!i&&e.foot.forEach(function(c){return sr(t,e,c,r,s)}),e.callEndPageHooks(t,r);var o=e.settings.margin;t1(t,e,n,r),c1(t),e.pageNumber++,r.x=o.left,r.y=o.top,n.y=o.top,e.callWillDrawPageHooks(t,r),e.settings.showHead==="everyPage"&&(e.head.forEach(function(c){return sr(t,e,c,r,s)}),t.applyStyles(t.userStyles))}function c1(t){var e=t.pageNumber();t.setPage(e+1);var n=t.pageNumber();return n===e?(t.addPage(),!0):!1}function yj(t){t.API.autoTable=function(){for(var e=[],n=0;n<arguments.length;n++)e[n]=arguments[n];var r=e[0],s=zC(this,r),i=nj(this,s);return cj(this,i),this},t.API.lastAutoTable=!1,t.API.autoTableText=function(e,n,r,s){Jw(e,n,r,s,this)},t.API.autoTableSetDefaults=function(e){return gi.setDefaults(e,this),this},t.autoTableSetDefaults=function(e,n){gi.setDefaults(e,n)},t.API.autoTableHtmlToJson=function(e,n){var r;if(n===void 0&&(n=!1),typeof window>"u")return console.error("Cannot run autoTableHtmlToJson in non browser environment"),null;var s=new gi(this),i=i1(s,e,window,n,!1),o=i.head,c=i.body,u=((r=o[0])===null||r===void 0?void 0:r.map(function(d){return d.content}))||[];return{columns:u,rows:c,data:c}}}var yd;try{if(typeof window<"u"&&window){var a0=window,l0=a0.jsPDF||((yd=a0.jspdf)===null||yd===void 0?void 0:yd.jsPDF);l0&&yj(l0)}}catch(t){console.error("Could not apply autoTable plugin",t)}function vj({adminBranches:t}){const[e,n]=F.useState("academic"),[r,s]=F.useState(""),[i,o]=F.useState(""),[c,u]=F.useState(!1),[d,f]=F.useState(null),[m,g]=F.useState(!1),N="https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyC9uE8b4uXTjhWwbQw53bZe4Emf9b7eJOc",P=(()=>{const E=new Date().getFullYear(),y=[];for(let L=2021;L<=E;L++)y.push(`${L}-${(L+1).toString().slice(-2)}`);return y.reverse()})(),w=E=>{if(!E)return"No recommendations available.";let y=E.trim();if(y=y.replace(/(\d+\.\s*[A-Z][^:]*:)/g,`

$1`).replace(/(PERFORMANCE ASSESSMENT:|RECOMMENDED ACTIONS:|IMPLEMENTATION STRATEGY:)/gi,`

$1`).replace(/([.!?])\s*([A-Z][a-z])/g,"$1 $2").replace(/\n{3,}/g,`

`).replace(/^\n+/,"").trim(),!y.includes("PERFORMANCE ASSESSMENT")&&!y.includes("RECOMMENDED ACTIONS")){const L=y.split(/[.!?]+/).filter(Q=>Q.trim().length>0);if(L.length>0){const Q=[];let B=[];L.forEach((ee,O)=>{B.push(ee.trim()+"."),(B.length>=2||ee.includes("•")||O===L.length-1)&&(Q.push(B.join(" ")),B=[])}),y=Q.join(`

`)}}return y=y.replace(/[•·*-]\s*/g,"• "),y},_=E=>{const y=E.overallAverage,L=E.subject||"Subject",Q=E.responses||0;let B=0,ee=0;for(let ne=1;ne<=11;ne++){const le=`q${ne}`;E.questionAverages&&E.questionAverages[le]&&(E.questionAverages[le]<4?B++:E.questionAverages[le]>=4.5&&ee++)}let O="",$="",q=[];y<2.5||B>=8?(O=`The performance analysis for ${L} indicates critical deficiencies requiring immediate intervention. With an overall rating of ${y.toFixed(2)}/5.0 based on ${Q} student responses and ${B} out of 11 evaluation criteria below acceptable standards, this subject demonstrates significant gaps in teaching effectiveness that necessitate comprehensive remedial action.`,$="CRITICAL INTERVENTION REQUIRED",q=["Conduct immediate comprehensive review of teaching methodology and pedagogical approach","Schedule urgent consultation with Head of Department to develop improvement strategy","Implement structured student feedback sessions to identify specific areas of concern","Establish peer mentoring arrangement with high-performing faculty members","Initiate weekly progress monitoring and assessment protocols"]):y<3||B>=6?(O=`The performance evaluation for ${L} reveals substantial areas requiring improvement. The overall rating of ${y.toFixed(2)}/5.0 from ${Q} student evaluations with ${B} evaluation criteria below standards indicates that significant enhancements to teaching methodology and student engagement strategies are necessary to meet acceptable academic standards.`,$="SUBSTANTIAL IMPROVEMENT REQUIRED",q=["Undertake comprehensive review and revision of current teaching methodologies","Update course materials and instructional resources to align with contemporary standards","Implement interactive and student-centered pedagogical approaches","Enhance student-faculty interaction through regular consultation hours","Develop assessment strategies that better support student learning outcomes"]):y<3.5||B>=4?(O=`The performance analysis for ${L} indicates moderate improvement opportunities. With an overall rating of ${y.toFixed(2)}/5.0 based on ${Q} student responses and ${B} areas requiring attention, the subject demonstrates acceptable performance with clear potential for enhancement through targeted interventions.`,$="MODERATE IMPROVEMENT RECOMMENDED",q=["Review and refine current teaching methodologies to enhance effectiveness","Incorporate contemporary case studies and real-world applications","Implement additional interactive learning sessions and student engagement activities","Seek mentorship from high-performing colleagues in similar subject areas","Develop supplementary learning resources to support diverse learning styles"]):y<4||B>=2?(O=`The performance evaluation for ${L} demonstrates satisfactory teaching effectiveness with specific areas for refinement. The overall rating of ${y.toFixed(2)}/5.0 from ${Q} student evaluations shows good performance with ${B} specific areas that can be enhanced through strategic improvements.`,$="TARGETED IMPROVEMENT OPPORTUNITIES",q=["Focus on specific areas identified for improvement while maintaining current strengths","Integrate advanced practical applications and industry-relevant examples","Explore innovative educational technologies and digital learning tools","Maintain current high standards while implementing continuous improvement practices","Consider developing advanced supplementary materials for enhanced learning"]):(O=`The performance analysis for ${L} demonstrates excellent teaching effectiveness with minor refinement opportunities. With an outstanding rating of ${y.toFixed(2)}/5.0 based on ${Q} student responses and ${ee} areas of excellence, this subject exemplifies best practices in pedagogical delivery with ${B} areas for fine-tuning.`,$="EXCELLENCE WITH MINOR ENHANCEMENTS",q=["Continue current exemplary teaching practices while addressing specific improvement areas","Share best practices with colleagues through faculty development sessions","Mentor junior faculty members in effective teaching strategies","Explore opportunities for curriculum innovation and enhancement","Document successful teaching strategies for institutional knowledge sharing"]);let Z="";const K=[];for(let ne=1;ne<=11;ne++){const le=`q${ne}`;if(E.questionAverages&&E.questionAverages[le]&&E.questionAverages[le]<4){const Y=E.questionAverages[le].toFixed(2);switch(ne){case 1:K.push(`Syllabus Coverage (${Y}/5.0): Ensure comprehensive curriculum completion with appropriate time allocation and pacing`);break;case 2:K.push(`Beyond Syllabus Content (${Y}/5.0): Integrate current industry trends and advanced topics relevant to the field`);break;case 3:K.push(`Technical Content Delivery (${Y}/5.0): Update instructional materials with latest developments and enhance clarity of explanations`);break;case 4:K.push(`Communication Effectiveness (${Y}/5.0): Improve presentation clarity, utilize visual aids, and enhance verbal communication techniques`);break;case 5:K.push(`Technology Integration (${Y}/5.0): Incorporate modern educational technologies, simulations, and digital learning resources`);break;case 6:K.push(`Content Pacing (${Y}/5.0): Optimize delivery speed to balance comprehensive coverage with student comprehension`);break;case 7:K.push(`Student Motivation (${Y}/5.0): Implement engaging pedagogical activities and real-world applications to enhance student interest`);break;case 8:K.push(`Practical Demonstrations (${Y}/5.0): Increase hands-on learning opportunities and laboratory-based instruction`);break;case 9:K.push(`Hands-on Training (${Y}/5.0): Provide enhanced practical exercises and skill development opportunities`);break;case 10:K.push(`Expectation Clarity (${Y}/5.0): Clearly communicate learning objectives, assessment criteria, and course requirements`);break;case 11:K.push(`Student Support (${Y}/5.0): Increase accessibility for academic support and provide enhanced mentoring opportunities`);break}}}return K.length>0&&(Z=`

SPECIFIC AREA IMPROVEMENTS:
${K.map(ne=>`• ${ne}`).join(`
`)}`),`PERFORMANCE ASSESSMENT:
${O}

${$}:
${q.map(ne=>`• ${ne}`).join(`
`)}${Z}

IMPLEMENTATION STRATEGY:
These recommendations should be implemented systematically over the course of the academic semester. Faculty members are advised to prioritize the most critical areas first, seek guidance from the Head of Department when necessary, and maintain regular monitoring of progress through student feedback and peer evaluation. Continuous assessment and adjustment of teaching strategies will ensure optimal learning outcomes and improved student satisfaction.`},b=async E=>{console.log("🤖 Generating AI actions for subject:",E.subject);const y=_(E);try{const L=E.subject.replace(/[^\w\s-]/g,"").trim(),Q=["Syllabus coverage as prescribed by University/College/Board","Coverage of relevant topics beyond syllabus","Technical content and course material effectiveness","Communication and presentation skills","Use of technology in teaching","Pace of content coverage","Motivation and inspiration for students","Practical demonstration skills","Hands-on training support","Clarity of student expectations","Willingness to offer help and advice"],B=[],ee=[];for(let le=1;le<=11;le++){const Y=`q${le}`;if(E.questionAverages&&E.questionAverages[Y]){const J=E.questionAverages[Y],xe=le-1;xe>=0&&xe<Q.length&&(J<4?B.push(`${Q[xe]}: ${J.toFixed(2)}/5.0`):J>=4.5&&ee.push(`${Q[xe]}: ${J.toFixed(2)}/5.0`))}}const O=B.join(", "),$=ee.join(", "),q=`As an academic quality assurance consultant, conduct a formal performance analysis and provide structured recommendations for the following subject:

SUBJECT PERFORMANCE ANALYSIS:
Subject Name: ${L}
Overall Performance Rating: ${E.overallAverage.toFixed(2)}/5.0
Total Student Responses: ${E.responses}
Areas Requiring Improvement: ${O||"No specific areas below 4.0 threshold"}
Strong Performance Areas: ${$||"No areas above 4.5 threshold"}

INSTRUCTIONS:
Please provide a formal academic improvement plan with the following structure:

1. PERFORMANCE ASSESSMENT:
Write a brief professional assessment paragraph (2-3 sentences) about the current performance level, acknowledging both strengths and areas for improvement.

2. RECOMMENDED ACTIONS:
Provide 4-5 specific, actionable recommendations in bullet point format focusing on the areas that need improvement while maintaining strengths. Each recommendation should be:
- Specific and measurable
- Professionally worded
- Focused on pedagogical improvement
- Implementable within an academic semester
- Targeted at the specific weak areas identified

3. IMPLEMENTATION STRATEGY:
Provide a brief paragraph on how these recommendations should be implemented while preserving existing strengths.

Format your response with clear headings and proper paragraph structure. Use formal academic language appropriate for official faculty development documentation.`,Z=new AbortController,K=setTimeout(()=>Z.abort(),1e4),ce=await fetch(N,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:q}]}],generationConfig:{temperature:.7,topK:40,topP:.95,maxOutputTokens:1024}}),signal:Z.signal});if(clearTimeout(K),!ce.ok){const le=await ce.text();return console.error("Gemini API Error:",ce.status,le),console.log("🔄 Using fallback recommendations for:",E.subject),y}const ne=await ce.json();if(ne.candidates&&ne.candidates[0]&&ne.candidates[0].content&&ne.candidates[0].content.parts[0]){console.log("✅ AI response received for:",E.subject);const le=ne.candidates[0].content.parts[0].text;return w(le)}else return console.log("⚠️ Invalid AI response format, using fallback for:",E.subject),y}catch(L){return console.error("❌ Error generating AI actions for",E.subject,":",L),console.log("🔄 Using fallback recommendations for:",E.subject),y}},R=(E,y)=>{const L=parseInt(y.split("-")[0]),Q=parseInt(`20${E}`),B=L-Q+1;return B===1?[1,2]:B===2?[3,4]:B===3?[5]:[]},j=async()=>{if(!(!r||!i)){u(!0),console.log("🔍 Starting Academic Year Report fetch..."),console.log("Selected Branch:",r),console.log("Selected Academic Year:",i);try{const E=parseInt(i.split("-")[0]),y=E.toString().slice(-2),L=(E-1).toString().slice(-2),Q=(E-2).toString().slice(-2),B=[y,L,Q];console.log(`Academic Year: ${i}`),console.log(`Looking for PIN batches: ${y}xxx (1st year: 1st,2nd sem), ${L}xxx (2nd year: 3rd,4th sem), ${Q}xxx (3rd year: 5th sem)`);const ee=Ne(ge,"users"),O=r.split("-")[0];console.log(`Looking for all students in ${O} branches...`);const $=je(ee),q=await Ce($),Z=[],K=[];q.docs.forEach(W=>{const fe=W.data();fe.branch&&fe.branch.startsWith(O)&&(Z.push(fe),K.includes(fe.branch)||K.push(fe.branch))}),console.log(`Found ${Z.length} total users across branches: ${K.join(", ")}`);const ce={};Z.forEach(W=>{const fe=W.pin.match(/^(\d{2})\d{3}-/);if(fe){const qe=fe[1];ce[qe]||(ce[qe]=[]),ce[qe].push(W)}});const ne=Ne(ge,"faculty_subjects"),le=[];for(const W of K){const fe=je(ne,de("branch","==",W));(await Ce(fe)).docs.forEach(ze=>{le.push(ze.data())})}const Y={},J={};le.forEach(W=>{Y[W.subcode]={subject:W.subject,faculty:W.faculty,semester:W.semester},J[W.semester]||(J[W.semester]=[]),J[W.semester].push(W)});const xe=Ne(ge,"feedback"),se=[];for(const W of K){const fe=je(xe,de("branch","==",W));(await Ce(fe)).docs.forEach(ze=>{se.push(ze.data())})}console.log(`Found ${se.length} total feedback records across all branches`);const pe={};se.forEach(W=>{W&&W.semester&&(pe[W.semester]=(pe[W.semester]||0)+1)}),console.log("📊 Feedback distribution by semester:",pe),console.log("📊 Available PIN batches in database:",Object.keys(ce).map(W=>`${W}xxx`)),console.log("📊 Students by PIN batch:",Object.keys(ce).map(W=>`${W}xxx: ${ce[W].length} students`));const oe={};B.forEach(W=>{ce[W]?(oe[W]=ce[W],console.log(`✅ Found PIN batch ${W}xxx with ${ce[W].length} students`)):console.log(`⚠️ PIN batch ${W}xxx not found in database`)}),console.log("📊 Filtered students for academic year:",Object.keys(oe).map(W=>`${W}xxx: ${oe[W].length} students`));const jt={};console.log("📊 Starting data processing..."),Object.keys(oe).sort((W,fe)=>parseInt(fe)-parseInt(W)).forEach(W=>{console.log(`🔄 Processing batch ${W}...`);const fe=R(W,i);if(fe.length===0)return;const ze=oe[W].map(Te=>Te.pin);console.log(`📋 Looking for feedback from PINs in batch ${W}:`,ze.slice(0,3),`... (${ze.length} total)`);let We="Unknown",Re="";W===B[0]?(We="1st Year",Re="1st & 2nd Semester"):W===B[1]?(We="2nd Year",Re="3rd & 4th Semester"):W===B[2]&&(We="3rd Year",Re="5th Semester"),jt[W]={year:`20${W}`,level:We,semesterDescription:Re,semesters:fe,semesterData:{}},console.log(`✅ Initialized data for PIN batch ${W}xxx: ${We} (${Re})`),console.log(`🔄 Processing semesters for batch ${W}:`,fe),fe.forEach(Te=>{var ar;console.log(`🔍 Looking for semester ${Te} feedback for batch ${W}...`);const et=se.filter(Oe=>Oe&&Oe.pin&&Oe.semester&&ze.includes(Oe.pin)&&Oe.semester===Te.toString());if(console.log(`📝 Semester ${Te} for batch ${W}: ${et.length} feedback records`),et.length>0){const Oe=et[0];console.log(`📋 Sample feedback for semester ${Te}:`,{pin:Oe.pin,semester:Oe.semester,ratingsCount:((ar=Oe.ratings)==null?void 0:ar.length)||0})}if(et.length===0){console.log(`⚠️ No feedback found for semester ${Te}, batch ${W} - skipping this semester`);return}const Pt={};et.forEach(Oe=>{if(Oe&&Oe.ratings&&Array.isArray(Oe.ratings)){const ke={};Oe.ratings.forEach(Qe=>{if(Qe&&Qe.subcode&&Qe.questionId&&Qe.rating){const Gt=Qe.subcode;ke[Gt]||(ke[Gt]={}),ke[Gt][Qe.questionId]=Qe.rating}}),Object.keys(ke).forEach(Qe=>{if(!Pt[Qe]){const Rt=Y[Qe]||{subject:"Unknown"};Pt[Qe]={subject:Rt.subject,subcode:Qe,responses:0,questionTotals:{},questionCounts:{}};for(let lt=1;lt<=11;lt++)Pt[Qe].questionTotals[`q${lt}`]=0,Pt[Qe].questionCounts[`q${lt}`]=0}const Gt=Pt[Qe],lr=ke[Qe];Gt.responses++;for(let Rt=1;Rt<=11;Rt++){const lt=`q${Rt}`;lr[lt]&&(Gt.questionTotals[lt]+=lr[lt],Gt.questionCounts[lt]++)}})}}),Object.keys(Pt).forEach(Oe=>{try{const ke=Pt[Oe];if(!ke){console.warn(`⚠️ No subject data for ${Oe}`);return}ke.questionAverages={},ke.overallAverage=0,ke.poorQuestions=[],ke.excellentQuestions=[];let Qe=0,Gt=0;for(let lr=1;lr<=11;lr++){const Rt=`q${lr}`;if(ke.questionCounts&&ke.questionCounts[Rt]>0){const lt=ke.questionTotals[Rt]/ke.questionCounts[Rt];ke.questionAverages[Rt]=lt,Qe+=lt,Gt++,lt<3.5?ke.poorQuestions.push({question:Rt,average:lt}):lt>=4.5&&ke.excellentQuestions.push({question:Rt,average:lt})}}ke.overallAverage=Gt>0?Qe/Gt:0,ke.performanceLevel=ke.overallAverage>=4.5?"Excellent":ke.overallAverage>=4?"Good":ke.overallAverage>=3.5?"Average":ke.overallAverage>=3?"Below Average":"Poor",console.log(`📊 Processed subject ${Oe}: ${ke.overallAverage.toFixed(2)} avg, ${ke.responses} responses`)}catch(ke){console.error(`❌ Error processing subject ${Oe}:`,ke)}});const Qt=Object.values(Pt).filter(Oe=>Oe&&typeof Oe.overallAverage=="number"),Ra=Qt.length>0?Qt.reduce((Oe,ke)=>Oe+(ke.overallAverage||0),0)/Qt.length:0;Qt.length>0?(jt[W].semesterData[Te]={subjects:Qt,totalSubjects:Qt.length,averagePerformance:Ra},console.log(`✅ Semester ${Te} processed: ${Qt.length} subjects, avg performance: ${Ra.toFixed(2)}`)):console.log(`⚠️ Semester ${Te} has no valid subjects - not adding to report`)})});const X={};Object.keys(jt).forEach(W=>{const fe=jt[W];fe&&fe.semesterData&&Object.keys(fe.semesterData).length>0&&Object.values(fe.semesterData).some(ze=>ze&&ze.subjects&&ze.subjects.length>0)&&(X[W]=fe)}),console.log("✅ Final processed data:",X),console.log("📊 Data summary:",Object.keys(X).map(W=>{const fe=X[W],qe=Object.keys(fe.semesterData);return`${W}xxx (${fe.level}): ${qe.length} semesters [${qe.join(", ")}]`})),f(X)}catch(E){console.error("❌ Error fetching academic year report:",E),f(null)}u(!1)}};F.useEffect(()=>{r&&i?j():f(null)},[r,i]);const M=async()=>{if(!d||Object.keys(d).length===0){console.warn("⚠️ No report data available for download");return}console.log("📄 Starting PDF report download..."),g(!0);try{let E={};if(e==="action")for(const Q of Object.keys(d).sort((B,ee)=>parseInt(ee)-parseInt(B))){const B=d[Q];E[Q]={};for(const ee of B.semesters){const O=B.semesterData[ee];if(O){E[Q][ee]={};for(const $ of O.subjects){let q=!1;if($.overallAverage<4&&(q=!0),q){const Z=await b($);E[Q][ee][$.subcode]={type:"improvement",message:Z}}}}}}const y=e==="action"?k(E):A();console.log("📄 HTML content generated, opening print window...");const L=window.open("","_blank");L?(L.document.write(y),L.document.close(),L.onload=()=>{console.log("✅ Print window loaded successfully"),L.print()}):(console.error("❌ Failed to open print window - popup blocked?"),alert("Unable to open print window. Please check if popups are blocked."))}catch(E){console.error("❌ Error generating PDF report:",E),alert("Error generating PDF report. Please check console for details.")}finally{g(!1)}},v=async()=>{if(!d||Object.keys(d).length===0){console.warn("⚠️ No report data available for download");return}console.log("📄 Starting Word document download..."),g(!0);try{let E={};if(e==="action")for(const ee of Object.keys(d).sort((O,$)=>parseInt($)-parseInt(O))){const O=d[ee];E[ee]={};for(const $ of O.semesters){const q=O.semesterData[$];if(q){E[ee][$]={};for(const Z of q.subjects){let K=!1;if(Z.overallAverage<4&&(K=!0),K){const ce=await b(Z);E[ee][$][Z.subcode]={type:"improvement",message:ce}}}}}}const y=e==="action"?S(E):x(),L=new Blob([y],{type:"application/msword"}),Q=URL.createObjectURL(L),B=document.createElement("a");B.href=Q,B.download=`${e==="action"?"Faculty_Action_Plan":"Academic_Performance_Report"}_${r}_${i}.doc`,document.body.appendChild(B),B.click(),document.body.removeChild(B),URL.revokeObjectURL(Q),console.log("✅ Word document downloaded successfully")}catch(E){console.error("❌ Error generating Word document:",E),alert("Error generating Word document. Please check console for details.")}finally{g(!1)}},x=()=>{var L,Q,B,ee,O,$,q,Z,K,ce,ne,le;let E=`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Academic Performance Report - ${i}</title>
    <style>
        body { 
            font-family: 'Times New Roman', serif; 
            font-size: 12pt; 
            line-height: 1.6; 
            margin: 1in; 
            color: #000;
        }
        .header { 
            text-align: center; 
            margin-bottom: 30px; 
            border-bottom: 2px solid #000; 
            padding-bottom: 20px; 
        }
        .college-name { 
            font-size: 18pt; 
            font-weight: bold; 
            text-transform: uppercase; 
            margin-bottom: 10px; 
        }
        .college-address { 
            font-size: 12pt; 
            margin-bottom: 10px; 
        }
        .document-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-decoration: underline; 
            margin: 20px 0 10px; 
        }
        .document-info { 
            font-size: 12pt; 
            margin-bottom: 20px; 
        }
        .year-section { 
            margin-bottom: 30px; 
        }
        .year-title { 
            font-size: 14pt; 
            font-weight: bold; 
            margin: 25px 0 15px; 
            text-decoration: underline;
        }
        .semester-title { 
            font-size: 13pt; 
            font-weight: bold; 
            margin: 30px 0 15px; 
            text-align: center; 
            page-break-before: always; 
            text-decoration: underline;
        }
        .subject-section { 
            margin-bottom: 20px; 
        }
        .subject-title { 
            font-size: 12pt; 
            font-weight: bold; 
            margin-bottom: 8px; 
        }
        .subject-info { 
            font-size: 11pt; 
            margin-bottom: 5px; 
        }
        .questions-section { 
            page-break-before: always; 
            margin-top: 30px; 
        }
        .questions-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-align: center; 
            text-decoration: underline; 
            margin-bottom: 20px; 
        }
        .question-item { 
            margin-bottom: 8px; 
            font-size: 11pt; 
        }
        .footer { 
            margin-top: 30px; 
            text-align: center; 
            font-size: 10pt; 
            border-top: 1px solid #000; 
            padding-top: 15px; 
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
            font-size: 8pt;
            table-layout: fixed;
        }
        th, td {
            border: 1px solid #000;
            padding: 4px;
            text-align: center;
            word-wrap: break-word;
        }
        th {
            background-color: #f0f0f0;
            font-weight: bold;
            font-size: 8pt;
        }
        /* Column widths for better fit */
        th:nth-child(1), td:nth-child(1) { width: 8%; } /* Code */
        th:nth-child(2), td:nth-child(2) { width: 20%; text-align: left; } /* Subject Name */
        th:nth-child(3), td:nth-child(3) { width: 5%; } /* Q1 */
        th:nth-child(4), td:nth-child(4) { width: 5%; } /* Q2 */
        th:nth-child(5), td:nth-child(5) { width: 5%; } /* Q3 */
        th:nth-child(6), td:nth-child(6) { width: 5%; } /* Q4 */
        th:nth-child(7), td:nth-child(7) { width: 5%; } /* Q5 */
        th:nth-child(8), td:nth-child(8) { width: 5%; } /* Q6 */
        th:nth-child(9), td:nth-child(9) { width: 5%; } /* Q7 */
        th:nth-child(10), td:nth-child(10) { width: 5%; } /* Q8 */
        th:nth-child(11), td:nth-child(11) { width: 5%; } /* Q9 */
        th:nth-child(12), td:nth-child(12) { width: 5%; } /* Q10 */
        th:nth-child(13), td:nth-child(13) { width: 5%; } /* Q11 */
        th:nth-child(14), td:nth-child(14) { width: 7%; } /* Average */
        .questions-section { 
            margin-top: 30px; 
        }
        .questions-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-align: center; 
            text-decoration: underline; 
            margin-bottom: 20px; 
        }
        .question-item { 
            margin-bottom: 5px; 
            font-size: 10pt; 
            line-height: 1.3;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="college-name">Government Institute of Electronics</div>
        <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
        <div class="document-title">Academic Performance Report</div>
        <div class="document-info">Academic Year: ${i} | Branch: ${r} | Generated: ${new Date().toLocaleDateString("en-IN")}</div>
    </div>
    
    <div style="margin-bottom: 25px;">
        <p><strong>Report Summary:</strong> This document presents a comprehensive analysis of faculty performance based on student feedback across all semesters for the ${r} department during Academic Year ${i}.</p>
    </div>
`;const y=Object.keys(d).sort((Y,J)=>parseInt(J)-parseInt(Y));for(const Y of y){const J=d[Y];if(!J)continue;E+=`
    <div class="year-section">
        <div class="year-title">${J.year} Batch - ${J.level}</div>
        <p><strong>Academic Level:</strong> ${J.semesterDescription||`Semesters: ${(J.semesters||[]).join(", ")}`}</p>`;const xe=(J.semesters||[]).sort((se,pe)=>se-pe);for(const se of xe){const pe=(L=J.semesterData)==null?void 0:L[se];if(!(!pe||!pe.subjects)){E+=`
        <div class="semester-title">${J.year} Batch - ${J.level} - Semester ${se}</div>`,E+='<table border="1" style="width: 100%; border-collapse: collapse; margin: 15px 0; font-size: 8pt; table-layout: fixed;">',E+="<thead>",E+='<tr style="background-color: #f0f0f0;">',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 8%; font-size: 8pt;">Code</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 20%; font-size: 8pt;">Subject Name</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q1</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q2</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q3</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q4</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q5</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q6</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q7</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q8</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q9</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q10</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 5%; font-size: 8pt;">Q11</th>',E+='<th style="border: 1px solid black; padding: 4px; text-align: center; width: 7%; font-size: 8pt;">Avg</th>',E+="</tr>",E+="</thead>",E+="<tbody>";for(const oe of pe.subjects)oe&&(E+="<tr>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(oe.subcode||"N/A")+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: left; font-size: 8pt; word-wrap: break-word;">'+(oe.subject||"Unknown Subject")+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((Q=oe.questionAverages)==null?void 0:Q.q1)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((B=oe.questionAverages)==null?void 0:B.q2)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((ee=oe.questionAverages)==null?void 0:ee.q3)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((O=oe.questionAverages)==null?void 0:O.q4)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+((($=oe.questionAverages)==null?void 0:$.q5)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((q=oe.questionAverages)==null?void 0:q.q6)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((Z=oe.questionAverages)==null?void 0:Z.q7)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((K=oe.questionAverages)==null?void 0:K.q8)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((ce=oe.questionAverages)==null?void 0:ce.q9)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((ne=oe.questionAverages)==null?void 0:ne.q10)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt;">'+(((le=oe.questionAverages)==null?void 0:le.q11)||0).toFixed(1)+"</td>",E+='<td style="border: 1px solid black; padding: 4px; text-align: center; font-size: 8pt; font-weight: bold;">'+(oe.overallAverage||0).toFixed(2)+"</td>",E+="</tr>");E+="</tbody>",E+="</table>"}}E+=`
    </div>`}return E+=`
    <div class="questions-section">
        <div class="questions-title">Feedback Questions Reference</div>
        <p style="text-align: center; margin-bottom: 15px; font-size: 10pt;">Complete list of all 11 feedback evaluation criteria</p>
        
        <div style="font-size: 10pt; line-height: 1.3;">
        <div class="question-item"><strong>Q1:</strong> How the Teacher covered entire Syllabus as prescribed by University/College/Board?</div>
        <div class="question-item"><strong>Q2:</strong> How the Teacher covered relevant topics beyond syllabus?</div>
        <div class="question-item"><strong>Q3:</strong> Effectiveness of Teacher in terms of Technical Content / Course Material</div>
        <div class="question-item"><strong>Q4:</strong> Effectiveness of Teacher in terms of Communication and Presentation Skills</div>
        <div class="question-item"><strong>Q5:</strong> Effectiveness of Teacher in terms of use of Technology</div>
        <div class="question-item"><strong>Q6:</strong> Pace on which contents were covered</div>
        <div class="question-item"><strong>Q7:</strong> Motivation and Inspiration for students to learn</div>
        <div class="question-item"><strong>Q8:</strong> Support for the development of Students skill in terms of Practical Demonstration</div>
        <div class="question-item"><strong>Q9:</strong> Support for the development of Students skill in terms of Hands on Training</div>
        <div class="question-item"><strong>Q10:</strong> Clarity of expectations of students</div>
        <div class="question-item"><strong>Q11:</strong> Willingness to offer help and advice to Students</div>
        </div>
        
        <div style="margin-top: 15px; padding: 10px; border: 1px solid #000; font-size: 10pt;">
            <p><strong>Rating Scale:</strong> 1 = Poor | 2 = Below Average | 3 = Average | 4 = Good | 5 = Excellent</p>
        </div>
    </div>

    <div class="footer">
        <p>© 2025 Team SYE - GIOES Academic Year Report System</p>
        <p>Document Generated: ${new Date().toLocaleString("en-IN")} | System: GIOE Faculty Feedback Management</p>
    </div>
</body>
</html>`,E},S=E=>{var Q,B,ee;let y=`<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Faculty Action Plan - ${i}</title>
    <style>
        body { 
            font-family: 'Times New Roman', serif; 
            font-size: 12pt; 
            line-height: 1.8; 
            margin: 1in; 
            color: #000;
        }
        .header { 
            text-align: center; 
            margin-bottom: 40px; 
            border-bottom: 2px solid #000; 
            padding-bottom: 20px; 
        }
        .college-name { 
            font-size: 18pt; 
            font-weight: bold; 
            text-transform: uppercase; 
            margin-bottom: 15px; 
            letter-spacing: 1px;
        }
        .college-address { 
            font-size: 12pt; 
            margin-bottom: 15px; 
        }
        .document-title { 
            font-size: 16pt; 
            font-weight: bold; 
            text-decoration: underline; 
            margin: 25px 0 15px; 
        }
        .document-info { 
            font-size: 12pt; 
            margin-bottom: 25px; 
        }
        .letter-content { 
            margin-bottom: 40px; 
            line-height: 1.8;
        }
        .year-section { 
            margin-bottom: 40px; 
        }
        .year-title { 
            font-size: 14pt; 
            font-weight: bold; 
            margin: 30px 0 15px; 
            text-decoration: underline;
        }
        .semester-title { 
            font-size: 13pt; 
            font-weight: bold; 
            margin: 35px 0 20px; 
            text-align: center; 
            page-break-before: always; 
            text-decoration: underline;
        }
        .subject-section { 
            margin-bottom: 35px; 
            padding: 0;
            border: none;
        }
        .subject-title { 
            font-size: 13pt; 
            font-weight: bold; 
            text-decoration: underline; 
            margin-bottom: 15px; 
        }
        .subject-info { 
            font-size: 11pt; 
            margin-bottom: 15px; 
            line-height: 1.6;
        }
        .recommendation-text { 
            font-size: 11pt; 
            line-height: 1.8; 
            margin: 15px 0; 
            text-align: justify; 
        }
        .signature-section { 
            margin-top: 25px; 
            border-top: 1px solid #000; 
            padding-top: 20px; 
        }
        .signature-line { 
            border-bottom: 1px solid #000; 
            height: 25px; 
            margin: 15px 0 8px; 
        }
        .excellent-section { 
            margin-bottom: 35px; 
            padding: 0;
            border: none;
            background: none;
        }
        .footer { 
            margin-top: 50px; 
            border-top: 2px solid #000; 
            padding-top: 25px; 
            font-size: 11pt; 
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="college-name">Government Institute of Electronics</div>
        <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
        <div class="document-title">Faculty Performance Action Plan</div>
        <div class="document-info">Academic Year: ${i} | Branch: ${r}</div>
    </div>
    
    <div class="letter-content">
        <p style="margin-bottom: 15px;"><strong>To,</strong></p>
        <p style="margin-bottom: 15px;">The Faculty Members, ${r} Department</p>
        <p style="margin-bottom: 15px;"><strong>Subject:</strong> Action Plan for Performance Improvement Based on Student Feedback Analysis</p>
        <p style="margin-bottom: 15px;">Dear Faculty Members,</p>
        <p style="margin-bottom: 25px; text-align: justify;">Based on the comprehensive analysis of student feedback for Academic Year ${i}, the following subjects have been identified as requiring focused improvement efforts. Please review the recommendations and implement the suggested action plans.</p>
    </div>
`;const L=Object.keys(d).sort((O,$)=>parseInt($)-parseInt(O));for(const O of L){const $=d[O];if(!$)continue;y+=`
    <div class="year-section">
        <div class="year-title">${$.year} Batch - ${$.level}</div>
        <p style="margin-bottom: 25px;"><strong>Academic Level:</strong> ${$.semesterDescription||`Semesters: ${($.semesters||[]).join(", ")}`}</p>`;const q=($.semesters||[]).sort((Z,K)=>Z-K);for(const Z of q){const K=(Q=$.semesterData)==null?void 0:Q[Z];if(!K||!K.subjects)continue;const ce=K.subjects.filter(ne=>!ne||!ne.questionAverages?!1:ne.overallAverage<4);if(y+=`
        <div class="semester-title">${$.year} Batch - ${$.level} - Semester ${Z}</div>`,ce.length===0){const ne=K.averagePerformance||0,le=K.subjects.filter(J=>J.overallAverage>=4.5).length,Y=K.subjects.filter(J=>J.overallAverage>=4&&J.overallAverage<4.5).length;y+=`
        <div class="excellent-section">
            <div class="subject-title">🎉 EXCELLENT SEMESTER PERFORMANCE</div>
            <div class="subject-info">
                <strong>Semester Average:</strong> ${ne.toFixed(2)}/5.0 | 
                <strong>Total Subjects:</strong> ${K.subjects.length} | 
                <strong>Status:</strong> ALL SUBJECTS PERFORMING WELL
            </div>
            
            <div class="recommendation-text">
                <strong>CONGRATULATIONS!</strong><br><br>
                
                <strong>PERFORMANCE SUMMARY:</strong><br>
                This semester demonstrates exceptional teaching effectiveness with all ${K.subjects.length} subjects achieving satisfactory performance levels (≥4.0/5.0). 
                ${le>0?`${le} subjects achieved excellent ratings (≥4.5/5.0), `:""}
                ${Y>0?`${Y} subjects achieved good ratings (4.0-4.4/5.0), `:""}
                indicating strong faculty commitment and effective pedagogical practices.<br><br>
                
                <strong>RECOGNITION:</strong><br>
                • All faculty members have successfully maintained high teaching standards<br>
                • Student feedback reflects positive learning experiences across all subjects<br>
                • No immediate improvement actions required for this semester<br>
                • Faculty performance meets and exceeds institutional expectations<br><br>
                
                <strong>RECOMMENDATIONS FOR CONTINUED EXCELLENCE:</strong><br>
                • Continue implementing current successful teaching methodologies<br>
                • Share best practices with colleagues in faculty development sessions<br>
                • Maintain regular student engagement and feedback collection<br>
                • Consider mentoring junior faculty members<br>
                • Explore opportunities for curriculum innovation and enhancement<br><br>
                
                <strong>ACKNOWLEDGMENT:</strong><br>
                The department acknowledges the outstanding performance of all faculty members in Semester ${Z}. 
                This achievement reflects the dedication to academic excellence and commitment to student success.
            </div>
            
            <div class="signature-section">
                <p style="margin-bottom: 15px;"><strong>Faculty Recognition</strong></p>
                <div class="signature-line"></div>
                <p style="text-align: center; font-weight: bold; margin-bottom: 10px;">Collective Faculty Achievement - Semester ${Z}</p>
                <p style="text-align: center; margin-bottom: 20px;">
                    All faculty members are commended for maintaining excellent teaching standards and contributing to positive student learning outcomes.
                </p>
            </div>
        </div>`}else for(const ne of ce){const le=(ee=(B=E[O])==null?void 0:B[Z])==null?void 0:ee[ne.subcode],Y=[];for(let xe=1;xe<=11;xe++){const se=`q${xe}`;ne.questionAverages&&ne.questionAverages[se]&&ne.questionAverages[se]<4&&Y.push(`Q${xe}: ${ne.questionAverages[se].toFixed(2)}`)}y+=`
        <div class="subject-section">
            <div class="subject-title">${ne.subject||"Unknown Subject"}</div>
            <div class="subject-info">
                <strong>Subject Code:</strong> ${ne.subcode||"N/A"} | 
                <strong>Overall Rating:</strong> ${(ne.overallAverage||0).toFixed(2)}/5.0 | 
                <strong>Status:</strong> REQUIRES IMPROVEMENT
            </div>
            ${Y.length>0?`<div class="subject-info"><strong>Areas needing attention:</strong> ${Y.join(", ")}</div>`:""}
            
            <div class="recommendation-text">`;const J=(le==null?void 0:le.message)||"Detailed improvement recommendations are being prepared. Please consult with the Head of Department for specific action items.";y+=J.replace(/\n/g,"<br>"),y+=`</div>
            
            <div class="signature-section">
                <p style="margin-bottom: 15px;"><strong>Faculty Acknowledgment:</strong></p>
                <p style="margin-bottom: 20px;">I acknowledge receipt of this action plan and commit to implementing the recommended improvements.</p>
                
                <table style="width: 100%; border: none; margin-top: 20px;">
                    <tr>
                        <td style="width: 50%; border: none; padding: 0; vertical-align: top;">
                            <div class="signature-line"></div>
                            <p style="text-align: center; font-size: 10pt; margin-top: 5px;">Faculty Signature</p>
                        </td>
                        <td style="width: 50%; border: none; padding: 0; vertical-align: top;">
                            <div class="signature-line"></div>
                            <p style="text-align: center; font-size: 10pt; margin-top: 5px;">Date</p>
                        </td>
                    </tr>
                </table>
            </div>
        </div>`}}y+=`
    </div>`}return y+=`
    <div class="footer">
        <p style="margin-bottom: 15px; text-align: justify;"><strong>Note:</strong> This document is generated based on student feedback analysis and is intended for internal academic improvement purposes only. All faculty members are requested to treat this information confidentially and implement the recommended actions in consultation with the department.</p>
        
        <div style="text-align: center; margin-top: 30px;">
            <p style="font-size: 10pt; margin-bottom: 8px;">This is a computer-generated document. For queries, contact Academic Section, GIOE Secunderabad.</p>
            <p style="font-size: 10pt;">Document Generated on: ${new Date().toLocaleString("en-IN")} | System: GIOE Faculty Feedback Management System</p>
        </div>
    </div>
</body>
</html>`,y},k=E=>{var Q,B,ee,O;let y=`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Faculty Action Plan - ${i}</title>
  <style>
    * { 
      margin: 0; 
      padding: 0; 
      box-sizing: border-box; 
    }
    
    body { 
      font-family: 'Times New Roman', serif; 
      padding: 20mm 15mm; 
      background: white; 
      color: #000; 
      line-height: 1.6; 
      font-size: 11pt; 
    }
    
    .letterhead { 
      text-align: center; 
      margin-bottom: 15mm; 
      border-bottom: 2px solid #000; 
      padding-bottom: 10mm; 
    }
    
    .college-name { 
      font-size: 20pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 5mm; 
      text-transform: uppercase; 
      letter-spacing: 1px;
    }
    
    .college-address { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 3mm; 
    }
    
    .document-title { 
      font-size: 16pt; 
      font-weight: bold; 
      color: #000; 
      margin: 10mm 0 5mm; 
      text-decoration: underline; 
    }
    
    .document-info { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 10mm; 
    }
    
    .semester-section { 
      page-break-before: always; 
      margin-bottom: 0;
    }
    
    .semester-title { 
      font-size: 14pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 8mm; 
      text-align: center; 
      text-decoration: underline; 
    }
    
    .subject-section { 
      margin-bottom: 15mm; 
      padding: 0;
      border: none;
    }
    
    .subject-header { 
      margin-bottom: 5mm; 
      padding: 0;
      border: none;
      background: none;
    }
    
    .subject-title { 
      font-size: 12pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 2mm; 
      text-decoration: underline;
    }
    
    .subject-info { 
      font-size: 10pt; 
      color: #000; 
      margin-bottom: 3mm;
    }
    
    .recommendation-text { 
      font-size: 10pt; 
      line-height: 1.6; 
      color: #000; 
      padding: 0; 
      border: none; 
      background: none; 
      margin: 3mm 0; 
      text-align: justify;
    }
    @media print { 
      * { 
        -webkit-print-color-adjust: exact; 
        color-adjust: exact; 
        print-color-adjust: exact;
      }
      
      body { 
        padding: 20mm 15mm; 
        font-size: 11pt; 
        color: #000; 
        background: white; 
        line-height: 1.6;
      } 
      
      .college-name { 
        color: #000; 
        font-weight: bold; 
        font-size: 18pt;
      }
      
      .college-address { 
        color: #000; 
        font-size: 11pt;
      }
      
      .document-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 16pt;
      }
      
      .document-info { 
        color: #000; 
        font-size: 11pt;
      }
      
      .semester-section { 
        page-break-before: always;
        margin-bottom: 0;
      }
      
      .semester-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 14pt;
        text-align: center;
        margin-bottom: 8mm;
      }
      
      .subject-section { 
        margin-bottom: 15mm;
        padding: 0;
        border: none;
        background: none;
      }
      
      .subject-header { 
        margin-bottom: 5mm;
        padding: 0;
        border: none;
        background: none;
      }
      
      .subject-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 12pt;
        text-decoration: underline;
      }
      
      .subject-info { 
        color: #000; 
        font-size: 10pt;
      }
      
      .recommendation-text { 
        color: #000;
        font-size: 10pt;
        padding: 0;
        border: none;
        background: none;
        line-height: 1.6;
        text-align: justify;
      }
      
      @page { 
        margin: 15mm; 
        size: A4; 
      }
    }
  </style>
</head>
<body>
  <div class="letterhead">
    <div class="college-name">Government Institute of Electronics</div>
    <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
    <div class="document-title">Faculty Performance Action Plan</div>
    <div class="document-info">Academic Year: ${i} | Branch: ${r}</div>
  </div>
  
  <div class="ref-section">
    <div class="ref-line"><strong>Ref No:</strong> GIOE/ACAD/${i.replace("-","")}/${Math.floor(Math.random()*1e3).toString().padStart(3,"0")}</div>
    <div class="ref-line"><strong>Date:</strong> ${new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"2-digit",year:"numeric"})}</div>
    <div class="ref-line"><strong>Subject:</strong> Faculty Performance Improvement Action Plan - ${r} Department</div>
  </div>
  
  <div style="margin-bottom: 8mm; font-size: 10px; text-align: justify;">
    <p><strong>To,</strong></p>
    <p style="margin: 2mm 0;">The Faculty Members, ${r} Department</p>
    <p style="margin: 4mm 0 2mm;"><strong>Subject:</strong> Action Plan for Performance Improvement Based on Student Feedback Analysis</p>
    <p style="margin: 3mm 0;">Dear Faculty Members,</p>
    <p style="margin: 3mm 0;">Based on the comprehensive analysis of student feedback for Academic Year ${i}, the following subjects have been identified as requiring focused improvement efforts. Please review the recommendations and implement the suggested action plans.</p>
  </div>`;const L=Object.keys(d).sort(($,q)=>parseInt(q)-parseInt($));for(const $ of L){const q=d[$];if(!q)continue;y+=`
  <div style="margin-bottom: 15px;">
    <h2 style="color: #1e40af; font-size: 22px; margin-bottom: 10px; text-align: center; padding: 8px; background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%); border-radius: 8px;">
      ${q.year} Batch - ${q.level}<br>
      <span style="font-size: 14px; font-weight: normal; opacity: 0.8;">${q.semesterDescription||`Semesters: ${((Q=q.semesters)==null?void 0:Q.join(", "))||"N/A"}`}</span>
    </h2>`;const Z=(q.semesters||[]).sort((K,ce)=>K-ce);for(let K=0;K<Z.length;K++){const ce=Z[K],ne=(B=q.semesterData)==null?void 0:B[ce];if(!ne||!ne.subjects)continue;const le=ne.subjects.filter(Y=>!Y||!Y.questionAverages?!1:Y.overallAverage<4);if(y+=`
    <div class="semester-section">
      <div class="semester-title">${q.year} Batch - ${q.level} - Semester ${ce}</div>`,le.length===0){const Y=ne.averagePerformance||0,J=ne.subjects.filter(se=>se.overallAverage>=4.5).length,xe=ne.subjects.filter(se=>se.overallAverage>=4&&se.overallAverage<4.5).length;y+=`
      <div class="subject-section">
        <div class="subject-header">
          <div class="subject-title">🎉 EXCELLENT SEMESTER PERFORMANCE</div>
          <div class="subject-info">
            Semester Average: ${Y.toFixed(2)}/5.0 | Total Subjects: ${ne.subjects.length} | Status: ALL SUBJECTS PERFORMING WELL
          </div>
        </div>
        
        <div class="recommendation-text">
          <strong>CONGRATULATIONS!</strong><br><br>
          
          <strong>PERFORMANCE SUMMARY:</strong><br>
          This semester demonstrates exceptional teaching effectiveness with all ${ne.subjects.length} subjects achieving satisfactory performance levels (≥4.0/5.0). 
          ${J>0?`${J} subjects achieved excellent ratings (≥4.5/5.0), `:""}
          ${xe>0?`${xe} subjects achieved good ratings (4.0-4.4/5.0), `:""}
          indicating strong faculty commitment and effective pedagogical practices.<br><br>
          
          <strong>RECOGNITION:</strong><br>
          • All faculty members have successfully maintained high teaching standards<br>
          • Student feedback reflects positive learning experiences across all subjects<br>
          • No immediate improvement actions required for this semester<br>
          • Faculty performance meets and exceeds institutional expectations<br><br>
          
          <strong>RECOMMENDATIONS FOR CONTINUED EXCELLENCE:</strong><br>
          • Continue implementing current successful teaching methodologies<br>
          • Share best practices with colleagues in faculty development sessions<br>
          • Maintain regular student engagement and feedback collection<br>
          • Consider mentoring junior faculty members<br>
          • Explore opportunities for curriculum innovation and enhancement<br><br>
          
          <strong>ACKNOWLEDGMENT:</strong><br>
          The department acknowledges the outstanding performance of all faculty members in Semester ${ce}. 
          This achievement reflects the dedication to academic excellence and commitment to student success.
        </div>
        
        <div style="margin-top: 10mm; border-top: 1pt solid #000; padding-top: 5mm; text-align: center;">
          <p style="margin-bottom: 8mm;"><strong>Faculty Recognition</strong></p>
          <div style="border-bottom: 1pt solid #000; margin-bottom: 4mm; height: 15mm; width: 60%; margin: 0 auto;"></div>
          <div style="font-size: 9pt; font-weight: bold;">Collective Faculty Achievement - Semester ${ce}</div>
          <div style="margin-top: 3mm; font-size: 10pt;">
            All faculty members are commended for maintaining excellent teaching standards and contributing to positive student learning outcomes.
          </div>
        </div>
      </div>`}else for(const Y of le){const J=(O=(ee=E[$])==null?void 0:ee[ce])==null?void 0:O[Y.subcode],xe=[];for(let pe=1;pe<=11;pe++){const oe=`q${pe}`;Y.questionAverages&&Y.questionAverages[oe]&&Y.questionAverages[oe]<4&&xe.push(`Q${pe}: ${Y.questionAverages[oe].toFixed(2)}`)}y+=`
      <div class="subject-section">
        <div class="subject-header">
          <div class="subject-title">${Y.subject||"Unknown Subject"}</div>
          <div class="subject-info">
            Subject Code: ${Y.subcode||"N/A"} | Overall Rating: ${(Y.overallAverage||0).toFixed(2)}/5.0 | Status: REQUIRES IMPROVEMENT
          </div>
          ${xe.length>0?`<div style="font-size: 9pt; margin-top: 2mm;">Areas needing attention: ${xe.join(", ")}</div>`:""}
        </div>
        
        <div class="recommendation-text">`;const se=(J==null?void 0:J.message)||"Detailed improvement recommendations are being prepared. Please consult with the Head of Department for specific action items.";y+=se.replace(/\n/g,"<br>"),y+=`</div>
        
        <div style="margin-top: 8mm; border-top: 1pt solid #000; padding-top: 5mm;">
          <p style="margin-bottom: 3mm;"><strong>Faculty Acknowledgment:</strong></p>
          <p style="margin-bottom: 10mm;">I acknowledge receipt of this action plan and commit to implementing the recommended improvements.</p>
          <div style="display: flex; justify-content: space-between; margin-top: 10mm;">
            <div style="width: 40%;">
              <div style="border-bottom: 1pt solid #000; height: 8mm;"></div>
              <div style="text-align: center; font-size: 9pt; margin-top: 2mm;">Faculty Signature</div>
            </div>
            <div style="width: 30%;">
              <div style="border-bottom: 1pt solid #000; height: 8mm;"></div>
              <div style="text-align: center; font-size: 9pt; margin-top: 2mm;">Date</div>
            </div>
          </div>
        </div>
      </div>`}y+=`
    </div>`}y+=`
  </div>`}return y+=`
  <div style="margin-top: 30px; padding-top: 15px; border-top: 2px solid #000; font-size: 11px;">
    <div style="margin-bottom: 15px;">
      <p><strong>Note:</strong> This document is generated based on student feedback analysis and is intended for internal academic improvement purposes only. All faculty members are requested to treat this information confidentially and implement the recommended actions in consultation with the department.</p>
    </div>
    <div style="text-align: center; margin-top: 20px;">
      <p style="font-size: 10px;">This is a computer-generated document. For queries, contact Academic Section, GIOE Secunderabad.</p>
      <p style="font-size: 10px; margin-top: 5px;">Document Generated on: ${new Date().toLocaleString("en-IN")} | System: GIOE Faculty Feedback Management System</p>
    </div>
  </div>
</body>
</html>`,y},A=()=>{var L,Q,B,ee,O,$,q,Z,K,ce,ne,le;let E=`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Academic Performance Report - ${i}</title>
  <style>
    * { 
      margin: 0; 
      padding: 0; 
      box-sizing: border-box; 
    }
    
    body { 
      font-family: 'Times New Roman', serif; 
      padding: 20mm 15mm; 
      background: white; 
      color: #000; 
      line-height: 1.6; 
      font-size: 11pt; 
    }
    
    .letterhead { 
      text-align: center; 
      margin-bottom: 15mm; 
      border-bottom: 2px solid #000; 
      padding-bottom: 10mm; 
    }
    
    .college-name { 
      font-size: 20pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 5mm; 
      text-transform: uppercase; 
      letter-spacing: 1px;
    }
    
    .college-address { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 3mm; 
    }
    
    .document-title { 
      font-size: 16pt; 
      font-weight: bold; 
      color: #000; 
      margin: 10mm 0 5mm; 
      text-decoration: underline; 
    }
    
    .document-info { 
      font-size: 11pt; 
      color: #000; 
      margin-bottom: 10mm; 
    }
    
    .semester-section { 
      page-break-before: always; 
      margin-bottom: 0;
    }
    
    .semester-title { 
      font-size: 14pt; 
      font-weight: bold; 
      color: #000; 
      margin-bottom: 8mm; 
      text-align: center; 
      text-decoration: underline; 
    }
    
    table { 
      width: 100%; 
      border-collapse: collapse; 
      border: 1.5pt solid #000; 
      font-size: 9pt; 
      margin: 5mm 0;
      table-layout: fixed;
    }
    
    thead { 
      background: #e8e8e8; 
    }
    
    th { 
      border: 1pt solid #000; 
      padding: 3mm 1.5mm; 
      text-align: center; 
      font-weight: bold; 
      color: #000;
      font-size: 8pt;
      vertical-align: middle;
    }
    
    td { 
      border: 1pt solid #000; 
      padding: 2.5mm 1.5mm; 
      text-align: center; 
      color: #000;
      font-size: 8pt;
      vertical-align: middle;
    }
    @media print { 
      * { 
        -webkit-print-color-adjust: exact; 
        color-adjust: exact; 
        print-color-adjust: exact;
      }
      
      body { 
        padding: 20mm 15mm; 
        font-size: 11pt; 
        color: #000; 
        background: white; 
        line-height: 1.6;
      } 
      
      .college-name { 
        color: #000; 
        font-weight: bold; 
        font-size: 18pt;
      }
      
      .college-address { 
        color: #000; 
        font-size: 11pt;
      }
      
      .document-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 16pt;
      }
      
      .document-info { 
        color: #000; 
        font-size: 11pt;
      }
      
      .semester-section { 
        page-break-before: always;
        margin-bottom: 0;
      }
      
      .semester-title { 
        color: #000; 
        font-weight: bold; 
        font-size: 14pt;
        text-align: center;
        margin-bottom: 8mm;
      }
      
      table { 
        width: 100%;
        border: 1.5pt solid #000;
        color: #000;
        font-size: 9pt;
        margin: 5mm 0;
        table-layout: fixed;
        border-collapse: collapse;
      }
      
      thead { 
        background: #e8e8e8; 
      }
      
      th { 
        border: 1pt solid #000; 
        color: #000;
        font-weight: bold;
        padding: 3mm 1.5mm;
        font-size: 8pt;
        text-align: center;
        vertical-align: middle;
      }
      
      td { 
        border: 1pt solid #000; 
        color: #000;
        padding: 2.5mm 1.5mm;
        font-size: 8pt;
        text-align: center;
        vertical-align: middle;
      }
      
      /* Subject name column - left aligned */
      th:nth-child(2),
      td:nth-child(2) {
        text-align: left;
        padding-left: 3mm;
      }
      @page { 
        margin: 15mm !important; 
        size: A4; 
      }
      
      /* Prevent table compression and ensure full width usage */
      .semester-section table {
        width: 100% !important;
        table-layout: fixed !important;
        border-spacing: 0 !important;
        page-break-inside: avoid !important;
      }
      
      .semester-section th,
      .semester-section td {
        overflow: visible !important;
        text-overflow: clip !important;
        white-space: nowrap !important;
      }
      
      /* Subject name column should wrap */
      .semester-section th:nth-child(2),
      .semester-section td:nth-child(2) {
        white-space: normal !important;
        word-wrap: break-word !important;
        text-align: left !important;
        padding-left: 3mm !important;
      }
    }

  </style>
</head>
<body>
  <div class="letterhead">
    <div class="college-name">Government Institute of Electronics</div>
    <div class="college-address">Secunderabad - 500 015, Telangana State, India</div>
    <div class="document-title">Academic Performance Report</div>
    <div class="document-info">Academic Year: ${i} | Branch: ${r} | Generated: ${new Date().toLocaleDateString("en-IN")}</div>
  </div>
  
  <div style="margin-bottom: 6mm; font-size: 10px;">
    <p><strong>Report Summary:</strong> This document presents a comprehensive analysis of faculty performance based on student feedback across all semesters for the ${r} department during Academic Year ${i}.</p>
  </div>`;const y=Object.keys(d).sort((Y,J)=>parseInt(J)-parseInt(Y));for(const Y of y){const J=d[Y];if(!J)continue;E+=`
  <div class="year-section">
    <div class="year-title">${J.year} Batch - ${J.level}</div>
    <p><strong>Academic Level:</strong> ${J.semesterDescription||`Semesters: ${(J.semesters||[]).join(", ")}`}</p>`;const xe=(J.semesters||[]).sort((se,pe)=>se-pe);for(const se of xe){const pe=(L=J.semesterData)==null?void 0:L[se];if(!(!pe||!pe.subjects)){E+=`
    <div class="semester-section">
      <div class="semester-title">${J.year} Batch - ${J.level} - Semester ${se}</div>
      <table>
        <thead>
          <tr>
            <th style="width: 10%; min-width: 10%; max-width: 10%;">Code</th>
            <th style="width: 30%; min-width: 30%; max-width: 30%;">Subject Name</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q1</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q2</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q3</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q4</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q5</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q6</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q7</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q8</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q9</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q10</th>
            <th style="width: 4.5%; min-width: 4.5%; max-width: 4.5%;">Q11</th>
            <th style="width: 6%; min-width: 6%; max-width: 6%;">Avg</th>
            <th style="width: 10%; min-width: 10%; max-width: 10%;">Performance</th>
          </tr>
        </thead>
        <tbody>`;for(const oe of pe.subjects)oe&&((oe.performanceLevel||"").toLowerCase().replace(" ","-"),E+=`
          <tr>
            <td>${oe.subcode||""}</td>
            <td style="text-align: left; padding-left: 3mm;">${oe.subject||""}</td>
            <td>${(((Q=oe.questionAverages)==null?void 0:Q.q1)||0).toFixed(1)}</td>
            <td>${(((B=oe.questionAverages)==null?void 0:B.q2)||0).toFixed(1)}</td>
            <td>${(((ee=oe.questionAverages)==null?void 0:ee.q3)||0).toFixed(1)}</td>
            <td>${(((O=oe.questionAverages)==null?void 0:O.q4)||0).toFixed(1)}</td>
            <td>${((($=oe.questionAverages)==null?void 0:$.q5)||0).toFixed(1)}</td>
            <td>${(((q=oe.questionAverages)==null?void 0:q.q6)||0).toFixed(1)}</td>
            <td>${(((Z=oe.questionAverages)==null?void 0:Z.q7)||0).toFixed(1)}</td>
            <td>${(((K=oe.questionAverages)==null?void 0:K.q8)||0).toFixed(1)}</td>
            <td>${(((ce=oe.questionAverages)==null?void 0:ce.q9)||0).toFixed(1)}</td>
            <td>${(((ne=oe.questionAverages)==null?void 0:ne.q10)||0).toFixed(1)}</td>
            <td>${(((le=oe.questionAverages)==null?void 0:le.q11)||0).toFixed(1)}</td>
            <td><strong>${(oe.overallAverage||0).toFixed(2)}</strong></td>
            <td>${oe.performanceLevel||"Unknown"}</td>
          </tr>`);E+=`
        </tbody>
      </table>
    </div>`}}E+=`
  </div>`}return E+=`
  <div style="page-break-before: always; margin-top: 15mm;">
    <div style="text-align: center; margin-bottom: 15mm; border-bottom: 2px solid #000; padding-bottom: 8mm;">
      <h1 style="color: #000; margin-bottom: 5mm; font-size: 18px; font-weight: bold;">Feedback Questions Reference</h1>
      <p style="color: #333; font-size: 12px;">Complete list of all 11 feedback evaluation criteria</p>
    </div>
    
    <div style="background: #f8f8f8; padding: 10mm; border: 1px solid #000;">
      <h2 style="color: #000; margin-bottom: 8mm; font-size: 16px; font-weight: bold; border-bottom: 1px solid #000; padding-bottom: 3mm;">Evaluation Questions</h2>
      <ol style="line-height: 1.8; color: #000; padding-left: 8mm; font-size: 11px;">
        <li style="margin-bottom: 4mm;"><strong>Q1:</strong> How the Teacher covered entire Syllabus as prescribed by University/College/Board?</li>
        <li style="margin-bottom: 4mm;"><strong>Q2:</strong> How the Teacher covered relevant topics beyond syllabus?</li>
        <li style="margin-bottom: 4mm;"><strong>Q3:</strong> Effectiveness of Teacher in terms of Technical Content / Course Material</li>
        <li style="margin-bottom: 4mm;"><strong>Q4:</strong> Effectiveness of Teacher in terms of Communication and Presentation Skills</li>
        <li style="margin-bottom: 4mm;"><strong>Q5:</strong> Effectiveness of Teacher in terms of use of Technology</li>
        <li style="margin-bottom: 4mm;"><strong>Q6:</strong> Pace on which contents were covered</li>
        <li style="margin-bottom: 4mm;"><strong>Q7:</strong> Motivation and Inspiration for students to learn</li>
        <li style="margin-bottom: 4mm;"><strong>Q8:</strong> Support for the development of Students skill in terms of Practical Demonstration</li>
        <li style="margin-bottom: 4mm;"><strong>Q9:</strong> Support for the development of Students skill in terms of Hands on Training</li>
        <li style="margin-bottom: 4mm;"><strong>Q10:</strong> Clarity of expectations of students</li>
        <li style="margin-bottom: 4mm;"><strong>Q11:</strong> Willingness to offer help and advice to Students</li>
      </ol>
      
      <div style="margin-top: 10mm; padding: 6mm; background: white; border: 1px solid #000;">
        <h3 style="color: #000; font-weight: bold; margin-bottom: 3mm; font-size: 12px;">Rating Scale</h3>
        <p style="margin: 0; color: #000; font-size: 10px; line-height: 1.4;">
          <strong>1 = Poor</strong> | 
          <strong>2 = Below Average</strong> | 
          <strong>3 = Average</strong> | 
          <strong>4 = Good</strong> | 
          <strong>5 = Excellent</strong>
        </p>
      </div>
    </div>
  </div>

  <div style="margin-top: 15mm; padding-top: 8mm; border-top: 1px solid #000; text-align: center; color: #333; font-size: 10px;">
    <p>© 2025 Team SYE - GIOES Academic Year Report System</p>
    <p style="margin-top: 2mm;">Document Generated: ${new Date().toLocaleString("en-IN")} | System: GIOE Faculty Feedback Management</p>
  </div>
</body>
</html>`,E};return a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center gap-3 mb-8",children:[a.jsx("div",{className:"bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl",children:a.jsx(sa,{size:32,className:"text-white"})}),a.jsxs("div",{children:[a.jsx("h2",{className:"text-3xl font-bold text-gray-800",children:"Academic Year Report"}),a.jsx("p",{className:"text-gray-600",children:"Comprehensive performance analysis by academic year"})]})]}),a.jsxs("div",{className:"flex gap-2 mb-6",children:[a.jsxs("button",{onClick:()=>n("academic"),className:`flex-1 py-3 rounded-lg font-semibold transition-all ${e==="academic"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx(uh,{size:18,className:"inline mr-2"}),"Academic Report"]}),a.jsxs("button",{onClick:()=>n("action"),className:`flex-1 py-3 rounded-lg font-semibold transition-all ${e==="action"?"bg-blue-600 text-white shadow-lg":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:[a.jsx(Po,{size:18,className:"inline mr-2"}),"Action Report"]})]}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-6 mb-8",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select Branch *"}),a.jsxs("select",{value:r,onChange:E=>s(E.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"Choose Branch"}),t.map(E=>a.jsx("option",{value:E,children:E},E))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Academic Year *"}),a.jsxs("select",{value:i,onChange:E=>o(E.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent",children:[a.jsx("option",{value:"",children:"Choose Academic Year"}),P.map(E=>a.jsx("option",{value:E,children:E},E))]}),i&&a.jsxs("p",{className:"text-xs text-gray-500 mt-1",children:[i,": ",parseInt(i.split("-")[0]).toString().slice(-2),"xxx PINs (1st year: 1st,2nd sem), ",(parseInt(i.split("-")[0])-1).toString().slice(-2),"xxx PINs (2nd year: 3rd,4th sem), ",(parseInt(i.split("-")[0])-2).toString().slice(-2),"xxx PINs (3rd year: 5th sem)"]})]}),a.jsxs("div",{className:"flex items-end gap-3",children:[a.jsx("button",{onClick:M,disabled:!d||c||m,className:"flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed",children:m?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}),"Generating..."]}):a.jsxs(a.Fragment,{children:[a.jsx(qc,{size:18}),"Download PDF"]})}),a.jsx("button",{onClick:v,disabled:!d||c||m,className:"flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed",children:m?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-4 w-4 border-b-2 border-white"}),"Generating..."]}):a.jsxs(a.Fragment,{children:[a.jsx(fS,{size:18}),"Download Word"]})})]})]}),c?a.jsxs("div",{className:"text-center py-12",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Generating academic year report..."})]}):!r||!i?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(sa,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsx("p",{className:"text-gray-600",children:"Please select branch and academic year to generate report"})]}):!d||Object.keys(d).length===0?a.jsxs("div",{className:"text-center py-12 bg-gray-50 rounded-lg",children:[a.jsx(uh,{size:48,className:"mx-auto mb-4 text-gray-400"}),a.jsxs("p",{className:"text-gray-600",children:["No data found for ",r," - Academic Year ",i]}),a.jsx("p",{className:"text-sm text-gray-500 mt-2",children:"Check console for detailed logs or try a different academic year/branch combination."})]}):a.jsx("div",{className:"space-y-8",children:Object.keys(d).sort((E,y)=>parseInt(y)-parseInt(E)).map(E=>{var y;try{const L=d[E];return L?a.jsxs("div",{className:"bg-gray-50 rounded-xl p-6",children:[a.jsxs("div",{className:"flex items-center justify-between mb-6",children:[a.jsxs("div",{children:[a.jsxs("h3",{className:"text-2xl font-bold text-gray-800",children:[L.year," Batch - ",L.level]}),a.jsx("p",{className:"text-gray-600",children:L.semesterDescription||`Semesters: ${((y=L.semesters)==null?void 0:y.join(", "))||"No semesters"}`})]}),a.jsxs("div",{className:"text-right",children:[a.jsx("p",{className:"text-sm text-gray-500",children:"Average Performance"}),a.jsx("p",{className:"text-2xl font-bold text-blue-600",children:L.semesterData&&Object.keys(L.semesterData).length>0?(Object.values(L.semesterData).reduce((Q,B)=>Q+((B==null?void 0:B.averagePerformance)||0),0)/Object.keys(L.semesterData).length).toFixed(2):"0.00"})]})]}),(L.semesters||[]).sort((Q,B)=>Q-B).map(Q=>{var ee;const B=(ee=L.semesterData)==null?void 0:ee[Q];return B?a.jsxs("div",{className:"mb-8",children:[a.jsxs("h4",{className:"text-xl font-semibold text-gray-800 mb-4",children:["Semester ",Q]}),e==="academic"?a.jsx("div",{className:"overflow-x-auto",children:a.jsxs("table",{className:"w-full",children:[a.jsx("thead",{children:a.jsxs("tr",{className:"bg-slate-100",children:[a.jsx("th",{className:"px-2 py-3 text-left text-xs font-semibold text-gray-700",children:"Subject"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q1"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q2"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q3"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q4"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q5"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q6"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q7"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q8"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q9"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q10"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Q11"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Avg"}),a.jsx("th",{className:"px-2 py-3 text-center text-xs font-semibold text-gray-700",children:"Performance"})]})}),a.jsx("tbody",{children:(B.subjects||[]).map((O,$)=>a.jsxs("tr",{className:"border-t border-gray-200 hover:bg-gray-50",children:[a.jsx("td",{className:"px-2 py-3",children:a.jsxs("div",{children:[a.jsx("p",{className:"font-medium text-gray-800 text-sm",children:O.subject}),a.jsx("p",{className:"text-xs text-gray-500",children:O.subcode})]})}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q1||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q2||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q3||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q4||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q5||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q6||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q7||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q8||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q9||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q10||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center text-sm text-gray-800",children:(O.questionAverages.q11||0).toFixed(1)}),a.jsx("td",{className:"px-2 py-3 text-center",children:a.jsx("span",{className:"text-sm font-bold text-gray-800",children:O.overallAverage.toFixed(2)})}),a.jsx("td",{className:"px-2 py-3 text-center",children:a.jsx("span",{className:`px-2 py-1 rounded-full text-xs font-semibold ${O.performanceLevel==="Excellent"?"bg-green-100 text-green-800":O.performanceLevel==="Good"?"bg-blue-100 text-blue-800":O.performanceLevel==="Average"?"bg-yellow-100 text-yellow-800":O.performanceLevel==="Below Average"?"bg-orange-100 text-orange-800":"bg-red-100 text-red-800"}`,children:O.performanceLevel})})]},$))})]})}):a.jsxs("div",{className:"space-y-4",children:[a.jsx("p",{className:"text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200",children:"Action Report shows ALL subjects with performance analysis. Good performers get recognition, poor performers get improvement actions. Each subject has faculty signature space, and each semester has HOD signature."}),a.jsx("div",{className:"grid gap-3",children:(B.subjects||[]).map((O,$)=>{if(!O)return null;const q=O.overallAverage>=4;return a.jsx("div",{className:`${q?"bg-green-50 border-green-200":"bg-red-50 border-red-200"} border rounded-lg p-4`,children:a.jsxs("div",{className:"flex justify-between items-center",children:[a.jsxs("div",{children:[a.jsx("h5",{className:"font-semibold text-gray-800",children:O.subject}),a.jsxs("p",{className:"text-sm text-gray-600",children:[O.subcode," | ",O.responses," responses"]})]}),a.jsxs("div",{className:"text-right",children:[a.jsxs("p",{className:`text-lg font-bold ${q?"text-green-600":"text-red-600"}`,children:[O.overallAverage.toFixed(2),"/5.0"]}),a.jsx("p",{className:`text-xs ${q?"text-green-600":"text-red-600"}`,children:q?"Good Performance":"Needs Improvement"})]})]})},$)})})]})]},Q):(console.warn(`⚠️ No semester data for semester ${Q}, year ${E}`),null)})]},E):(console.warn(`⚠️ No data for year ${E}`),null)}catch(L){return console.error(`❌ Error rendering year ${E}:`,L),a.jsx("div",{className:"bg-red-50 border border-red-200 rounded-xl p-6",children:a.jsxs("p",{className:"text-red-600",children:["Error displaying data for ",E," batch. Check console for details."]})},E)}})})]})}function xj({userData:t,onLogout:e}){const[n,r]=F.useState("feedback"),s=t!=null&&t.branches&&t.branches.length>0?t.branches:["AI-C21","AI-C24","ECE-C21","ECE-C24"];return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100",children:a.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-8",children:[a.jsxs("div",{className:"flex gap-4 mb-8 overflow-x-auto",children:[a.jsxs("button",{onClick:()=>r("performance"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${n==="performance"?"bg-blue-600 text-white shadow-lg":"bg-white text-gray-600 hover:bg-gray-50"}`,children:[a.jsx(ys,{size:20}),"Overall Performance"]}),a.jsxs("button",{onClick:()=>r("feedback"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${n==="feedback"?"bg-blue-600 text-white shadow-lg":"bg-white text-gray-600 hover:bg-gray-50"}`,children:[a.jsx($c,{size:20}),"Feedback & Analytics"]}),a.jsxs("button",{onClick:()=>r("faculty"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${n==="faculty"?"bg-blue-600 text-white shadow-lg":"bg-white text-gray-600 hover:bg-gray-50"}`,children:[a.jsx(Bc,{size:20}),"Subject Management"]}),a.jsxs("button",{onClick:()=>r("semester"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${n==="semester"?"bg-blue-600 text-white shadow-lg":"bg-white text-gray-600 hover:bg-gray-50"}`,children:[a.jsx(sa,{size:20}),"Semester Management"]}),a.jsxs("button",{onClick:()=>r("academic"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${n==="academic"?"bg-purple-600 text-white shadow-lg":"bg-white text-gray-600 hover:bg-gray-50"}`,children:[a.jsx(hS,{size:20}),"Academic Year Report"]}),a.jsxs("button",{onClick:()=>r("delete"),className:`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${n==="delete"?"bg-red-600 text-white shadow-lg":"bg-white text-gray-600 hover:bg-gray-50"}`,children:[a.jsx(wr,{size:20}),"Delete Data"]})]}),n==="performance"&&a.jsx(CC,{adminBranches:s,onBack:()=>r("feedback")}),n==="feedback"&&a.jsx(NC,{adminBranches:s,onLogout:e}),n==="faculty"&&a.jsx(AC,{adminBranches:s}),n==="semester"&&a.jsx(kC,{adminBranches:s}),n==="academic"&&a.jsx(vj,{adminBranches:s}),n==="delete"&&a.jsx(jC,{adminBranches:s})]})})}function bj({userData:t,onBack:e,onUpdate:n}){const[r,s]=F.useState(!1),[i,o]=F.useState(t.name),[c,u]=F.useState(!1),[d,f]=F.useState(""),[m,g]=F.useState(""),[T,N]=F.useState(!1),[C,P]=F.useState(!1),[w,_]=F.useState(t.securityQuestion1||""),[b,R]=F.useState(""),[j,M]=F.useState(t.securityQuestion2||""),[v,x]=F.useState(""),S=["What is your mother's maiden name?","What was the name of your first pet?","In which city were you born?","What is your favorite movie?","What was the name of your elementary school?","What is your favorite food?","What was your childhood nickname?","What is the name of your best friend?","What was your first car model?","What is your favorite color?"],k=async()=>{if(!i.trim()){f("Name cannot be empty");return}u(!0),f(""),g("");try{const y=cn(ge,"users",t.id);await js(y,{name:i.trim()});const L={...t,name:i.trim()};n(L),g("Profile updated successfully!"),s(!1)}catch(y){console.error("Error updating profile:",y),f("Failed to update profile. Please try again.")}finally{u(!1)}},A=async()=>{u(!0),f("");try{const y=cn(ge,"users",t.id);await Pi(y);const L=Ne(ge,"feedback"),Q=je(L,de("pin","==",t.pin)),ee=(await Ce(Q)).docs.map(O=>Pi(O.ref));await Promise.all(ee),localStorage.removeItem("userData"),alert("Account deleted successfully!"),window.location.href="/"}catch(y){console.error("Error deleting account:",y),f("Failed to delete account. Please try again."),u(!1)}},E=async()=>{if(!w||!b||!j||!v){f("Please fill in both security questions and answers");return}if(w===j){f("Please select different questions");return}u(!0),f(""),g("");try{const y=cn(ge,"users",t.id);await js(y,{securityQuestion1:w,securityAnswer1:b.toLowerCase().trim(),securityQuestion2:j,securityAnswer2:v.toLowerCase().trim()});const L={...t,securityQuestion1:w,securityAnswer1:b.toLowerCase().trim(),securityQuestion2:j,securityAnswer2:v.toLowerCase().trim()};n(L),g("Security questions updated successfully!"),P(!1),R(""),x("")}catch(y){console.error("Error updating security questions:",y),f("Failed to update security questions. Please try again.")}finally{u(!1)}};return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 py-8",children:a.jsxs("div",{className:"max-w-2xl mx-auto",children:[a.jsxs("button",{onClick:e,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm",children:[a.jsx(Mn,{size:20}),"Back"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center justify-between mb-8",children:[a.jsxs("div",{className:"flex items-center gap-4",children:[a.jsx("div",{className:"bg-blue-600 p-4 rounded-full",children:a.jsx(hh,{size:32,className:"text-white"})}),a.jsxs("div",{children:[a.jsx("h1",{className:"text-3xl font-bold text-gray-800",children:"My Profile"}),a.jsx("p",{className:"text-gray-600",children:"Student Information"})]})]}),!r&&a.jsx("button",{onClick:()=>s(!0),className:"px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all",children:"Edit Profile"})]}),d&&a.jsx("div",{className:"mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:d}),m&&a.jsx("div",{className:"mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm",children:m}),a.jsxs("div",{className:"space-y-6",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Full Name"}),r?a.jsx("input",{type:"text",value:i,onChange:y=>o(y.target.value),className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"}):a.jsx("div",{className:"px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-medium",children:t.name})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"PIN Number"}),a.jsx("div",{className:"px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-mono",children:t.pin})]}),a.jsxs("div",{children:[a.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2",children:[a.jsx(Bc,{size:18}),"Curriculum"]}),a.jsx("div",{className:"px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-medium",children:t.curriculum})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Branch"}),a.jsx("div",{className:"px-4 py-3 bg-gray-50 rounded-lg text-gray-800 font-medium",children:t.branch})]}),a.jsxs("div",{children:[a.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2",children:[a.jsx(sa,{size:18}),"Current Running Semester"]}),a.jsxs("div",{className:"px-4 py-3 bg-blue-50 border-2 border-blue-200 rounded-lg",children:[a.jsxs("div",{className:"flex items-center justify-between",children:[a.jsxs("span",{className:"text-2xl font-bold text-blue-600",children:["Semester ",t.runningSemester]}),a.jsx("span",{className:"text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full",children:"Active"})]}),a.jsx("p",{className:"text-xs text-gray-600 mt-2",children:"You can only submit feedback for your current running semester"})]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Account Created"}),a.jsx("div",{className:"px-4 py-3 bg-gray-50 rounded-lg text-gray-600 text-sm",children:new Date(t.createdAt).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})})]}),a.jsx("div",{className:"mt-8 pt-8 border-t border-gray-200",children:a.jsxs("div",{className:"bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6",children:[a.jsxs("div",{className:"flex items-start justify-between mb-4",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("div",{className:"bg-yellow-100 p-3 rounded-full",children:a.jsx(Hc,{size:24,className:"text-yellow-600"})}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-lg font-bold text-yellow-800",children:"Security Questions"}),a.jsx("p",{className:"text-sm text-yellow-700",children:t.securityQuestion1?"Manage your password recovery questions":"Set up security questions for password recovery"})]})]}),!C&&a.jsxs("button",{onClick:()=>P(!0),className:"bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-all flex items-center gap-2",children:[a.jsx(yS,{size:16}),t.securityQuestion1?"Update":"Set Up"]})]}),!t.securityQuestion1&&!C&&a.jsx("div",{className:"bg-red-50 border border-red-200 rounded-lg p-4",children:a.jsxs("p",{className:"text-sm text-red-700",children:[a.jsx("strong",{children:"⚠️ Important:"})," You haven't set up security questions yet. These are required for password recovery if you forget your password."]})}),t.securityQuestion1&&!C&&a.jsxs("div",{className:"space-y-3",children:[a.jsxs("div",{className:"bg-white border border-yellow-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm font-medium text-gray-700 mb-1",children:"Question 1:"}),a.jsx("p",{className:"text-sm text-gray-600",children:t.securityQuestion1})]}),a.jsxs("div",{className:"bg-white border border-yellow-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm font-medium text-gray-700 mb-1",children:"Question 2:"}),a.jsx("p",{className:"text-sm text-gray-600",children:t.securityQuestion2})]}),a.jsx("p",{className:"text-xs text-yellow-700",children:"✅ Security questions are set up. You can use these to recover your password if needed."})]}),C&&a.jsxs("div",{className:"space-y-4",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Security Question 1"}),a.jsxs("select",{value:w,onChange:y=>_(y.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm",required:!0,children:[a.jsx("option",{value:"",children:"Select a question"}),S.map((y,L)=>a.jsx("option",{value:y,children:y},L))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Answer 1"}),a.jsx("input",{type:"text",value:b,onChange:y=>R(y.target.value),placeholder:"Enter your answer",className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm",required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Security Question 2"}),a.jsxs("select",{value:j,onChange:y=>M(y.target.value),className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm",required:!0,children:[a.jsx("option",{value:"",children:"Select a different question"}),S.filter(y=>y!==w).map((y,L)=>a.jsx("option",{value:y,children:y},L))]})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Answer 2"}),a.jsx("input",{type:"text",value:v,onChange:y=>x(y.target.value),placeholder:"Enter your answer",className:"w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm",required:!0})]}),a.jsxs("div",{className:"flex gap-3 pt-2",children:[a.jsxs("button",{onClick:E,disabled:c,className:"bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-700 transition-all disabled:opacity-50 flex items-center gap-2",children:[a.jsx(dh,{size:16}),c?"Saving...":"Save Questions"]}),a.jsx("button",{onClick:()=>{P(!1),_(t.securityQuestion1||""),M(t.securityQuestion2||""),R(""),x(""),f("")},className:"bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all",children:"Cancel"})]}),a.jsx("p",{className:"text-xs text-yellow-700",children:"💡 Choose questions you'll remember the answers to. Answers are case-insensitive."})]})]})}),r&&a.jsxs("div",{className:"flex gap-4 pt-4",children:[a.jsxs("button",{onClick:k,disabled:c,className:"flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2",children:[a.jsx(dh,{size:20}),c?"Saving...":"Save Changes"]}),a.jsx("button",{onClick:()=>{s(!1),o(t.name),f("")},className:"px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all",children:"Cancel"})]}),parseInt(t.runningSemester)>=5&&a.jsx("div",{className:"mt-8 pt-8 border-t border-gray-200",children:a.jsx("div",{className:"bg-red-50 border-2 border-red-200 rounded-xl p-6",children:a.jsxs("div",{className:"flex items-start gap-4",children:[a.jsx("div",{className:"bg-red-100 p-3 rounded-full",children:a.jsx(Po,{size:24,className:"text-red-600"})}),a.jsxs("div",{className:"flex-1",children:[a.jsx("h3",{className:"text-lg font-bold text-red-800 mb-2",children:"Delete Account"}),a.jsx("p",{className:"text-sm text-red-700 mb-4",children:"You are in the final semester. If you have completed your program, you can delete your account. This action is permanent and will remove all your data including feedback submissions."}),T?a.jsxs("div",{className:"space-y-3",children:[a.jsx("p",{className:"text-sm font-bold text-red-800",children:"Are you absolutely sure? This cannot be undone!"}),a.jsxs("div",{className:"flex gap-3",children:[a.jsx("button",{onClick:A,disabled:c,className:"bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-all disabled:opacity-50",children:c?"Deleting...":"Yes, Delete Forever"}),a.jsx("button",{onClick:()=>N(!1),className:"bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all",children:"Cancel"})]})]}):a.jsxs("button",{onClick:()=>N(!0),className:"bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-all flex items-center gap-2",children:[a.jsx(wr,{size:18}),"Delete My Account"]})]})]})})})]})]})]})})}function wj({userData:t,onSelectSemester:e,onBack:n}){const[r,s]=F.useState(new Set),[i,o]=F.useState(!0);F.useEffect(()=>{c()},[]);const c=async()=>{o(!0);try{const f=Ne(ge,"feedback"),m=je(f,de("pin","==",t.pin),de("branch","==",t.branch),de("batch","==",t.batch)),g=await Ce(m),T=new Set;g.docs.forEach(N=>{const C=N.data();C.batch===t.batch&&T.add(C.semester)}),s(T)}catch(f){console.error("Error fetching feedback history:",f)}o(!1)},u=f=>{const m=parseInt(t.runningSemester),g=f.toString();return f>m?{status:"locked",label:"Locked",color:"bg-gray-100 text-gray-400 cursor-not-allowed"}:r.has(g)?{status:"completed",label:"Completed",color:"bg-green-100 text-green-700 hover:bg-green-200 cursor-pointer"}:{status:"pending",label:"Pending",color:"bg-amber-100 text-amber-700 hover:bg-amber-200 cursor-pointer"}},d=f=>{console.log("=== SEMESTER CLICK DEBUG ==="),console.log("Clicked semester:",f),console.log("Semester type:",typeof f),console.log("Converting to string:",f.toString()),console.log("===========================");const m=parseInt(t.runningSemester);f>m||e(f.toString())};return i?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center",children:a.jsxs("div",{className:"text-center",children:[a.jsx("div",{className:"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"}),a.jsx("p",{className:"text-gray-600",children:"Loading feedback history..."})]})}):a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-4 py-8",children:a.jsxs("div",{className:"max-w-4xl mx-auto",children:[a.jsxs("button",{onClick:n,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-all shadow-sm",children:[a.jsx(Mn,{size:20}),"Back to Menu"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"mb-8",children:[a.jsx("h1",{className:"text-3xl font-bold text-gray-800 mb-2",children:"Feedback History"}),a.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-4",children:[a.jsxs("div",{className:"bg-blue-50 border border-blue-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-gray-600 mb-1",children:"Student Details"}),a.jsx("p",{className:"font-semibold text-gray-800",children:t.name}),a.jsxs("p",{className:"text-sm text-gray-600",children:[t.branch," - Batch ",t.batch]})]}),a.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-gray-600 mb-1",children:"Current Status"}),a.jsxs("p",{className:"text-2xl font-bold text-green-600",children:["Semester ",t.runningSemester]}),a.jsx("p",{className:"text-xs text-gray-600",children:"Running Semester"})]})]})]}),a.jsx("div",{className:"mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4",children:a.jsxs("p",{className:"text-sm text-blue-800",children:[a.jsx("strong",{children:"ℹ️ Note:"})," You can submit or edit feedback for all semesters up to your current running semester. Future semesters will be unlocked when admin promotes you. Click on any semester card to submit or update your feedback."]})}),a.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:[1,2,3,4,5].map(f=>{const m=u(f),g=m.status==="locked";return a.jsxs("div",{onClick:()=>!g&&d(f),className:`${m.color} rounded-xl p-6 transition-all ${g?"":"hover:shadow-lg transform hover:scale-105"}`,children:[a.jsx("div",{className:"flex items-center justify-between mb-4",children:a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("div",{className:`p-3 rounded-full ${m.status==="completed"?"bg-green-200":m.status==="pending"?"bg-amber-200":"bg-gray-200"}`,children:m.status==="completed"?a.jsx(Ex,{size:24,className:"text-green-700"}):m.status==="pending"?a.jsx(cS,{size:24,className:"text-amber-700"}):a.jsx(Bc,{size:24,className:"text-gray-400"})}),a.jsxs("div",{children:[a.jsxs("h3",{className:"text-xl font-bold",children:["Semester ",f]}),a.jsx("p",{className:"text-xs mt-1",children:m.label})]})]})}),m.status==="completed"&&a.jsxs("div",{className:"mt-4 pt-4 border-t border-green-200",children:[a.jsx("p",{className:"text-xs text-green-700",children:"✓ Feedback submitted"}),a.jsx("button",{onClick:T=>{T.stopPropagation(),d(f)},className:"mt-2 text-xs text-green-700 font-semibold underline hover:text-green-800",children:"Edit Feedback →"})]}),m.status==="pending"&&a.jsxs("div",{className:"mt-4 pt-4 border-t border-amber-200",children:[a.jsx("p",{className:"text-xs text-amber-700",children:"⚠ Feedback pending"}),a.jsx("button",{className:"mt-2 text-xs text-amber-700 font-semibold",children:"Submit Now →"})]}),m.status==="locked"&&a.jsx("div",{className:"mt-4 pt-4 border-t border-gray-200",children:a.jsx("p",{className:"text-xs text-gray-500",children:"🔒 Will unlock when promoted"})})]},f)})}),a.jsxs("div",{className:"mt-8 grid md:grid-cols-3 gap-4",children:[a.jsxs("div",{className:"bg-green-50 border border-green-200 rounded-lg p-4 text-center",children:[a.jsx("p",{className:"text-2xl font-bold text-green-700",children:Array.from(r).length}),a.jsx("p",{className:"text-sm text-green-600",children:"Completed"})]}),a.jsxs("div",{className:"bg-amber-50 border border-amber-200 rounded-lg p-4 text-center",children:[a.jsx("p",{className:"text-2xl font-bold text-amber-700",children:parseInt(t.runningSemester)-Array.from(r).length}),a.jsx("p",{className:"text-sm text-amber-600",children:"Pending"})]}),a.jsxs("div",{className:"bg-gray-50 border border-gray-200 rounded-lg p-4 text-center",children:[a.jsx("p",{className:"text-2xl font-bold text-gray-700",children:5-parseInt(t.runningSemester)}),a.jsx("p",{className:"text-sm text-gray-600",children:"Locked"})]})]})]})]})})}function _j({onBack:t}){const[e,n]=F.useState(!0),r=()=>{n(!1)};return e?a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4",children:a.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl p-12 max-w-4xl text-center",children:[a.jsx("div",{className:"mb-6",children:a.jsxs("video",{autoPlay:!0,muted:!1,onEnded:r,className:"rounded-xl w-full max-w-2xl mx-auto shadow-2xl",style:{maxHeight:"500px"},children:[a.jsx("source",{src:"/sike.mp4",type:"video/mp4"}),"Your browser does not support the video tag."]})}),a.jsx("h1",{className:"text-5xl font-bold text-gray-800 mb-4",children:"SIKE!"}),a.jsx("p",{className:"text-3xl text-gray-600 font-semibold",children:"That's the wrong number!"})]})}):a.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900",children:[a.jsx("nav",{className:"bg-black/30 backdrop-blur-md border-b border-white/10",children:a.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx(uS,{size:32,className:"text-purple-400"}),a.jsxs("div",{children:[a.jsx("h1",{className:"text-white font-bold text-lg",children:"Developer Panel"}),a.jsx("p",{className:"text-purple-300 text-xs",children:"SYE Team"})]})]}),a.jsxs("button",{onClick:t,className:"flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all",children:[a.jsx(Mn,{size:18}),"Back to Login"]})]})}),a.jsx("div",{className:"min-h-[calc(100vh-80px)] flex items-center justify-center p-4",children:a.jsxs("div",{className:"max-w-4xl w-full",children:[a.jsxs("div",{className:"text-center mb-12",children:[a.jsxs("div",{className:"flex justify-center mb-6",children:[a.jsx("img",{src:"/team-sye.jpeg",alt:"Team SYE",className:"w-full max-w-2xl h-auto object-cover rounded-2xl shadow-2xl border-4 border-purple-500/50",onError:s=>{s.currentTarget.style.display="none";const i=s.currentTarget.nextElementSibling;i&&i.classList.remove("hidden")}}),a.jsx("div",{className:"bg-gradient-to-br from-purple-500 to-pink-500 p-8 rounded-full hidden",children:a.jsx(es,{size:80,className:"text-white"})})]}),a.jsx("h1",{className:"text-6xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent",children:"Meet the Developers"}),a.jsx("p",{className:"text-2xl text-purple-300 mb-2",children:"Team SYE"}),a.jsx("p",{className:"text-lg text-purple-400",children:"The minds behind GIOES Feedback System"})]}),a.jsxs("div",{className:"grid md:grid-cols-3 gap-8 mb-12",children:[a.jsxs("div",{className:"bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:bg-white/20",children:[a.jsx("div",{className:"bg-gradient-to-br from-blue-500 to-cyan-500 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold",children:"S"}),a.jsx("h3",{className:"text-2xl font-bold text-white text-center mb-2",children:"SAKETH NANDU"}),a.jsx("div",{className:"bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-center mb-4",children:"Developer"}),a.jsx("p",{className:"text-purple-300 text-center text-sm",children:"Full Stack Developer"})]}),a.jsxs("div",{className:"bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:bg-white/20",children:[a.jsx("div",{className:"bg-gradient-to-br from-green-500 to-emerald-500 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold",children:"Y"}),a.jsx("h3",{className:"text-2xl font-bold text-white text-center mb-2",children:"YEKESHWAR NAIK"}),a.jsx("div",{className:"bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-center mb-4",children:"Developer"}),a.jsx("p",{className:"text-purple-300 text-center text-sm",children:"Full Stack Developer"})]}),a.jsxs("div",{className:"bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:scale-105 transition-all duration-300 hover:bg-white/20",children:[a.jsx("div",{className:"bg-gradient-to-br from-purple-500 to-pink-500 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold",children:"E"}),a.jsx("h3",{className:"text-2xl font-bold text-white text-center mb-2",children:"EKNADH ADITHYA"}),a.jsx("div",{className:"bg-purple-500/30 text-purple-200 px-4 py-2 rounded-full text-sm font-semibold text-center mb-4",children:"Developer"}),a.jsx("p",{className:"text-purple-300 text-center text-sm",children:"Full Stack Developer"})]})]}),a.jsx("div",{className:"mt-12 text-center",children:a.jsxs("div",{className:"bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 inline-block",children:[a.jsx("p",{className:"text-purple-300 text-sm mb-2",children:"Built with ❤️ using React, TypeScript, Firebase & Tailwind CSS"}),a.jsx("p",{className:"text-purple-400 text-xs",children:"© 2025 Team SYE - GIOES Feedback Management System"})]})})]})})]})}function Ej({onBack:t}){const[e,n]=F.useState(""),[r,s]=F.useState(""),[i,o]=F.useState(""),[c,u]=F.useState([]),[d,f]=F.useState(""),[m,g]=F.useState(!1),[T,N]=F.useState(""),[C,P]=F.useState(""),w=j=>/^\d{5}-admin-\d{3}$/.test(j.toLowerCase()),_=()=>{d.trim()&&!c.includes(d.trim().toUpperCase())&&(u([...c,d.trim().toUpperCase()]),f(""))},b=j=>{u(c.filter(M=>M!==j))},R=async j=>{if(j.preventDefault(),N(""),P(""),!w(e)){N("Invalid PIN format. Expected: 00000-admin-001");return}if(!i.trim()){N("Please enter admin name");return}if(c.length===0){N("Please add at least one branch");return}if(!r.trim()||r.length<6){N("Password must be at least 6 characters");return}g(!0);try{const M=Ne(ge,"users"),v=je(M,de("pin","==",e));if(!(await Ce(v)).empty){N("PIN already exists. Please use a different PIN."),g(!1);return}const S={pin:e,password:r,name:i,branches:c,isAdmin:!0,createdAt:new Date().toISOString()};await cu(M,S),P(`Admin created successfully! PIN: ${e}`),n(""),s(""),o(""),u([])}catch(M){console.error("Error creating admin:",M),N("Failed to create admin. Please try again.")}g(!1)};return a.jsx("div",{className:"min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 py-8",children:a.jsxs("div",{className:"max-w-4xl mx-auto",children:[a.jsxs("button",{onClick:t,className:"mb-6 flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all",children:[a.jsx(Mn,{size:20}),"Logout"]}),a.jsxs("div",{className:"bg-white rounded-2xl shadow-xl p-8",children:[a.jsxs("div",{className:"flex items-center gap-3 mb-8",children:[a.jsx("div",{className:"bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl",children:a.jsx(Tx,{size:32,className:"text-white"})}),a.jsxs("div",{children:[a.jsx("h2",{className:"text-3xl font-bold text-gray-800",children:"Developer Panel"}),a.jsx("p",{className:"text-gray-600",children:"Create branch-specific admin accounts"})]})]}),a.jsxs("form",{onSubmit:R,className:"space-y-6",children:[a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Admin PIN *"}),a.jsx("input",{type:"text",value:e,onChange:j=>n(j.target.value),placeholder:"00000-admin-001",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent",required:!0}),a.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"Format: 5digits-admin-3digits"})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Admin Name *"}),a.jsx("input",{type:"text",value:i,onChange:j=>o(j.target.value),placeholder:"Enter admin name",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent",required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Password *"}),a.jsx("input",{type:"password",value:r,onChange:j=>s(j.target.value),placeholder:"Create a password (min 6 characters)",className:"w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent",required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Branches * (Admin will only see data from these branches)"}),a.jsxs("div",{className:"flex gap-2 mb-3",children:[a.jsx("input",{type:"text",value:d,onChange:j=>f(j.target.value),onKeyPress:j=>j.key==="Enter"&&(j.preventDefault(),_()),placeholder:"e.g., EV-C21, EV-C24",className:"flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"}),a.jsx("button",{type:"button",onClick:_,className:"px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-semibold",children:"Add"})]}),c.length>0&&a.jsx("div",{className:"flex flex-wrap gap-2",children:c.map(j=>a.jsxs("div",{className:"flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-2 rounded-lg",children:[a.jsx("span",{className:"font-semibold",children:j}),a.jsx("button",{type:"button",onClick:()=>b(j),className:"text-purple-900 hover:text-red-600 font-bold",children:"×"})]},j))}),a.jsx("p",{className:"text-xs text-gray-500 mt-2",children:"Example: For EV department, add EV-C21, EV-C24. Admin will only see feedback from students with PINs like xxxxx-ev-xxx"})]}),T&&a.jsx("div",{className:"bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm",children:T}),C&&a.jsx("div",{className:"bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm",children:C}),a.jsx("button",{type:"submit",disabled:m,className:"w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2",children:m?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"animate-spin rounded-full h-5 w-5 border-b-2 border-white"}),"Creating Admin..."]}):a.jsxs(a.Fragment,{children:[a.jsx(Hc,{size:20}),"Create Admin Account"]})})]}),a.jsxs("div",{className:"mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4",children:[a.jsx("p",{className:"text-sm text-blue-800",children:a.jsx("strong",{children:"ℹ️ How Branch Access Works:"})}),a.jsxs("ul",{className:"text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside",children:[a.jsx("li",{children:"Admin will only see feedback from students whose PIN contains the branch code"}),a.jsx("li",{children:"Example: EV-C21 admin sees students with PINs like 23054-ev-001"}),a.jsx("li",{children:"Multiple branches can be assigned to one admin"}),a.jsx("li",{children:"Super admin (AI-C21, AI-C24, ECE-C21, ECE-C24) sees all data"})]})]})]})]})})}function Sj(){const[t,e]=F.useState("auth"),[n,r]=F.useState(null),[s,i]=F.useState(0);F.useEffect(()=>{if(!(n!=null&&n.pin)||n!=null&&n.isAdmin)return;const m=setInterval(async()=>{try{const{db:g}=await si(async()=>{const{db:R}=await Promise.resolve().then(()=>zh);return{db:R}},void 0),{collection:T,query:N,where:C,getDocs:P}=await si(async()=>{const{collection:R,query:j,where:M,getDocs:v}=await Promise.resolve().then(()=>Vh);return{collection:R,query:j,where:M,getDocs:v}},void 0),w=T(g,"users"),_=N(w,C("pin","==",n.pin)),b=await P(_);if(!b.empty){const R=b.docs[0],j={id:R.id,...R.data()};j.runningSemester!==n.runningSemester&&(console.log("🔄 Semester updated:",j.runningSemester),r(j),localStorage.setItem("userData",JSON.stringify(j)),alert(`Your semester has been updated to Semester ${j.runningSemester}`))}}catch(g){console.error("Error checking for updates:",g)}},1e4);return()=>clearInterval(m)},[n==null?void 0:n.pin,n==null?void 0:n.runningSemester,n==null?void 0:n.isAdmin]),F.useEffect(()=>{const f=localStorage.getItem("userData");f&&(r(JSON.parse(f)),e("home"))},[]);const o=f=>{r(f),localStorage.setItem("userData",JSON.stringify(f)),f.isDeveloper?e("devadmin"):e("home")},c=()=>{r(null),localStorage.removeItem("userData"),e("auth")},u=f=>{e(f)},d=f=>{r(f),localStorage.setItem("userData",JSON.stringify(f))};return t==="auth"?a.jsx(wC,{onAuthSuccess:o,onDeveloperAccess:()=>e("developer")}):t==="developer"?a.jsx(_j,{onBack:()=>e("auth")}):t==="devadmin"?a.jsx(Ej,{onBack:c}):t==="profile"?a.jsx(bj,{userData:n,onBack:()=>e("home"),onUpdate:d}):t==="history"?a.jsx(wj,{userData:n,onSelectSemester:f=>{console.log("Selected semester:",f),sessionStorage.setItem("selectedSemester",f),i(m=>m+1),e("student")},onBack:()=>{sessionStorage.removeItem("selectedSemester"),e("home")}}):t==="student"?a.jsx(EC,{userData:n,onBack:()=>{sessionStorage.removeItem("selectedSemester"),e("home")}},s):t==="admin"?a.jsx(xj,{userData:n,onLogout:c}):a.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-slate-600",children:[a.jsx("nav",{className:"bg-white/10 backdrop-blur-md border-b border-white/20",children:a.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-4 flex items-center justify-between",children:[a.jsxs("div",{className:"flex items-center gap-3",children:[a.jsx("img",{src:"/gioe.png",alt:"GIOES Logo",className:"w-12 h-12 object-contain bg-white rounded-full p-1"}),a.jsxs("div",{children:[a.jsx("h1",{className:"text-white font-bold text-lg",children:"GIOES Feedback System"}),a.jsxs("p",{className:"text-blue-100 text-xs",children:["Welcome, ",n.name]})]})]}),a.jsxs("div",{className:"flex items-center gap-4",children:[!n.isAdmin&&a.jsxs("button",{onClick:()=>u("profile"),className:"flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all",children:[a.jsx(hh,{size:18}),"Profile"]}),a.jsxs("button",{onClick:c,className:"flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all",children:[a.jsx(Sx,{size:18}),"Logout"]})]})]})}),a.jsx("div",{className:"min-h-[calc(100vh-80px)] flex items-center justify-center p-4",children:a.jsxs("div",{className:"max-w-4xl w-full",children:[a.jsxs("div",{className:"text-center mb-12",children:[a.jsx("div",{className:"flex justify-center mb-6",children:a.jsx("img",{src:"/gioe.png",alt:"GIOES Logo",className:"w-40 h-40 object-contain"})}),a.jsx("h1",{className:"text-5xl font-bold text-white mb-4",children:n.isAdmin?"Admin Dashboard":"Student Portal"}),a.jsx("p",{className:"text-xl text-blue-100",children:n.isAdmin?"Manage feedback, analytics, and student semesters":"Share your feedback and help us improve education quality"})]}),a.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[!n.isAdmin&&a.jsx(a.Fragment,{children:a.jsxs("button",{onClick:()=>u("history"),className:"bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 group",children:[a.jsx("div",{className:"bg-blue-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 group-hover:bg-blue-700 transition-colors",children:a.jsx(pS,{size:48,className:"text-white"})}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-3",children:"Feedback History"}),a.jsx("p",{className:"text-gray-600 mb-4",children:"View and submit feedback for all semesters"}),a.jsx("div",{className:"bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-semibold inline-block",children:"View History →"})]})}),n.isAdmin&&a.jsx(a.Fragment,{children:a.jsxs("button",{onClick:()=>u("admin"),className:"bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 group",children:[a.jsx("div",{className:"bg-slate-700 p-6 rounded-full w-24 h-24 mx-auto mb-6 group-hover:bg-slate-800 transition-colors",children:a.jsx(Hc,{size:48,className:"text-white"})}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-3",children:"Feedback Management"}),a.jsx("p",{className:"text-gray-600 mb-6",children:"View submissions, analytics, and reports"}),a.jsx("div",{className:"bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-semibold inline-block",children:"Open →"})]})}),!n.isAdmin&&a.jsxs("button",{onClick:()=>u("profile"),className:"bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl hover:scale-105 transition-all duration-300 group",children:[a.jsx("div",{className:"bg-green-600 p-6 rounded-full w-24 h-24 mx-auto mb-6 group-hover:bg-green-700 transition-colors",children:a.jsx(hh,{size:48,className:"text-white"})}),a.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-3",children:"My Profile"}),a.jsx("p",{className:"text-gray-600 mb-4",children:"View your information and current semester"}),a.jsx("div",{className:"bg-green-50 text-green-700 px-4 py-2 rounded-lg font-semibold inline-block",children:"View →"})]})]}),a.jsx("div",{className:"mt-12 text-center",children:a.jsx("p",{className:"text-blue-100 text-sm",children:"© 2025 College Feedback Management System. All rights reserved."})})]})})]})}wx(document.getElementById("root")).render(a.jsx(F.StrictMode,{children:a.jsx(Sj,{})}));
