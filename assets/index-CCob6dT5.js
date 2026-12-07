const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/CorsairGame-wSii1sIl.js","assets/CorsairGame-HrOccfcT.js","assets/rolldown-runtime-Cyuzqnbw.js","assets/supabase-BbKBCMkf.js","assets/wallet-DyePPSDj.js","assets/motion-wKhEcHeU.js","assets/ReplayScreen-DMpc_VkL.js","assets/anchor-9HbWzlMZ.js","assets/walletApi-DYniPf4L.js","assets/nftCatalog-DcptAutt.js","assets/rpc-BQNg8r_c.js","assets/AdminPanel-DB8Lv6ZZ.js","assets/ReplayScreen-CfN2Xv3p.js","assets/AdventureScreen-D9QO68ai.js","assets/cartridge-Ii5HozTY.js","assets/cartridge-o_ewi5O1.js","assets/LiveWalletBridge-C2FWIUoS.js"])))=>i.map(i=>d[i]);
import { a as e, t } from "./rolldown-runtime-Cyuzqnbw.js";
import { i as n, n as r, r as i, t as a } from "./motion-wKhEcHeU.js";
import { n as o, t as s } from "./walletApi-DYniPf4L.js";
import { A as c, C as l, D as u, M as d, j as f, k as p, t as m, w as h, x as g } from "./anchor-9HbWzlMZ.js";
import { $ as _, A as v, C as y, E as b, O as x, P as ee, Q as S, S as te, X as C, Y as ne, Z as re, _ as ie, b as ae, j as oe, k as se, q as ce, t as le, v as w, w as T, x as ue, y as de } from "./ReplayScreen-DMpc_VkL.js";
import { A as fe, E as pe, M as E, N as D, O as me, P as he, T as ge, g as _e, h as ve, i as ye, j as O, l as be, m as xe, o as Se, p as Ce, s as we, t as Te, u as Ee, v as De, __tla as __tla_0 } from "./supabase-BbKBCMkf.js";
import { i as Oe, n as ke, o as Ae, r as je, t as Me } from "./nftCatalog-DcptAutt.js";
Promise.all([
    (()=>{
        try {
            return __tla_0;
        } catch  {}
    })()
]).then(async ()=>{
    (function() {
        let e = document.createElement(`link`).relList;
        if (e && e.supports && e.supports(`modulepreload`)) return;
        for (let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);
        new MutationObserver((e)=>{
            for (let t of e)if (t.type === `childList`) for (let e of t.addedNodes)e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
        }).observe(document, {
            childList: !0,
            subtree: !0
        });
        function t(e) {
            let t = {};
            return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), e.crossOrigin === `use-credentials` ? t.credentials = `include` : e.crossOrigin === `anonymous` ? t.credentials = `omit` : t.credentials = `same-origin`, t;
        }
        function n(e) {
            if (e.ep) return;
            e.ep = !0;
            let n = t(e);
            fetch(e.href, n);
        }
    })();
    var Ne = t(((e)=>{
        function t(e, t) {
            var n = e.length;
            e.push(t);
            a: for(; 0 < n;){
                var r = n - 1 >>> 1, a = e[r];
                if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
                else break a;
            }
        }
        function n(e) {
            return e.length === 0 ? null : e[0];
        }
        function r(e) {
            if (e.length === 0) return null;
            var t = e[0], n = e.pop();
            if (n !== t) {
                e[0] = n;
                a: for(var r = 0, a = e.length, o = a >>> 1; r < o;){
                    var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
                    if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
                    else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
                    else break a;
                }
            }
            return t;
        }
        function i(e, t) {
            var n = e.sortIndex - t.sortIndex;
            return n === 0 ? e.id - t.id : n;
        }
        if (e.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
            var a = performance;
            e.unstable_now = function() {
                return a.now();
            };
        } else {
            var o = Date, s = o.now();
            e.unstable_now = function() {
                return o.now() - s;
            };
        }
        var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == `function` ? setTimeout : null, v = typeof clearTimeout == `function` ? clearTimeout : null, y = typeof setImmediate < `u` ? setImmediate : null;
        function b(e) {
            for(var i = n(l); i !== null;){
                if (i.callback === null) r(l);
                else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
                else break;
                i = n(l);
            }
        }
        function x(e) {
            if (h = !1, b(e), !m) if (n(c) !== null) m = !0, ee || (ee = !0, ie());
            else {
                var t = n(l);
                t !== null && se(x, t.startTime - e);
            }
        }
        var ee = !1, S = -1, te = 5, C = -1;
        function ne() {
            return g ? !0 : !(e.unstable_now() - C < te);
        }
        function re() {
            if (g = !1, ee) {
                var t = e.unstable_now();
                C = t;
                var i = !0;
                try {
                    a: {
                        m = !1, h && (h = !1, v(S), S = -1), p = !0;
                        var a = f;
                        try {
                            b: {
                                for(b(t), d = n(c); d !== null && !(d.expirationTime > t && ne());){
                                    var o = d.callback;
                                    if (typeof o == `function`) {
                                        d.callback = null, f = d.priorityLevel;
                                        var s = o(d.expirationTime <= t);
                                        if (t = e.unstable_now(), typeof s == `function`) {
                                            d.callback = s, b(t), i = !0;
                                            break b;
                                        }
                                        d === n(c) && r(c), b(t);
                                    } else r(c);
                                    d = n(c);
                                }
                                if (d !== null) i = !0;
                                else {
                                    var u = n(l);
                                    u !== null && se(x, u.startTime - t), i = !1;
                                }
                            }
                            break a;
                        } finally{
                            d = null, f = a, p = !1;
                        }
                        i = void 0;
                    }
                } finally{
                    i ? ie() : ee = !1;
                }
            }
        }
        var ie;
        if (typeof y == `function`) ie = function() {
            y(re);
        };
        else if (typeof MessageChannel < `u`) {
            var ae = new MessageChannel, oe = ae.port2;
            ae.port1.onmessage = re, ie = function() {
                oe.postMessage(null);
            };
        } else ie = function() {
            _(re, 0);
        };
        function se(t, n) {
            S = _(function() {
                t(e.unstable_now());
            }, n);
        }
        e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
            e.callback = null;
        }, e.unstable_forceFrameRate = function(e) {
            0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : te = 0 < e ? Math.floor(1e3 / e) : 5;
        }, e.unstable_getCurrentPriorityLevel = function() {
            return f;
        }, e.unstable_next = function(e) {
            switch(f){
                case 1:
                case 2:
                case 3:
                    var t = 3;
                    break;
                default:
                    t = f;
            }
            var n = f;
            f = t;
            try {
                return e();
            } finally{
                f = n;
            }
        }, e.unstable_requestPaint = function() {
            g = !0;
        }, e.unstable_runWithPriority = function(e, t) {
            switch(e){
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    e = 3;
            }
            var n = f;
            f = e;
            try {
                return t();
            } finally{
                f = n;
            }
        }, e.unstable_scheduleCallback = function(r, i, a) {
            var o = e.unstable_now();
            switch(typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r){
                case 1:
                    var s = -1;
                    break;
                case 2:
                    s = 250;
                    break;
                case 5:
                    s = 1073741823;
                    break;
                case 4:
                    s = 1e4;
                    break;
                default:
                    s = 5e3;
            }
            return s = a + s, r = {
                id: u++,
                callback: i,
                priorityLevel: r,
                startTime: a,
                expirationTime: s,
                sortIndex: -1
            }, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(S), S = -1) : h = !0, se(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee || (ee = !0, ie()))), r;
        }, e.unstable_shouldYield = ne, e.unstable_wrapCallback = function(e) {
            var t = f;
            return function() {
                var n = f;
                f = t;
                try {
                    return e.apply(this, arguments);
                } finally{
                    f = n;
                }
            };
        };
    })), Pe = t(((e, t)=>{
        t.exports = Ne();
    })), Fe = t(((e)=>{
        var t = n();
        function r(e) {
            var t = `https://react.dev/errors/` + e;
            if (1 < arguments.length) {
                t += `?args[]=` + encodeURIComponent(arguments[1]);
                for(var n = 2; n < arguments.length; n++)t += `&args[]=` + encodeURIComponent(arguments[n]);
            }
            return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
        }
        function i() {}
        var a = {
            d: {
                f: i,
                r: function() {
                    throw Error(r(522));
                },
                D: i,
                C: i,
                L: i,
                m: i,
                X: i,
                S: i,
                M: i
            },
            p: 0,
            findDOMNode: null
        }, o = Symbol.for(`react.portal`);
        function s(e, t, n) {
            var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
            return {
                $$typeof: o,
                key: r == null ? null : `` + r,
                children: e,
                containerInfo: t,
                implementation: n
            };
        }
        var c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        function l(e, t) {
            if (e === `font`) return ``;
            if (typeof t == `string`) return t === `use-credentials` ? t : ``;
        }
        e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.createPortal = function(e, t) {
            var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
            if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(r(299));
            return s(e, t, null, n);
        }, e.flushSync = function(e) {
            var t = c.T, n = a.p;
            try {
                if (c.T = null, a.p = 2, e) return e();
            } finally{
                c.T = t, a.p = n, a.d.f();
            }
        }, e.preconnect = function(e, t) {
            typeof e == `string` && (t ? (t = t.crossOrigin, t = typeof t == `string` ? t === `use-credentials` ? t : `` : void 0) : t = null, a.d.C(e, t));
        }, e.prefetchDNS = function(e) {
            typeof e == `string` && a.d.D(e);
        }, e.preinit = function(e, t) {
            if (typeof e == `string` && t && typeof t.as == `string`) {
                var n = t.as, r = l(n, t.crossOrigin), i = typeof t.integrity == `string` ? t.integrity : void 0, o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
                n === `style` ? a.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
                    crossOrigin: r,
                    integrity: i,
                    fetchPriority: o
                }) : n === `script` && a.d.X(e, {
                    crossOrigin: r,
                    integrity: i,
                    fetchPriority: o,
                    nonce: typeof t.nonce == `string` ? t.nonce : void 0
                });
            }
        }, e.preinitModule = function(e, t) {
            if (typeof e == `string`) if (typeof t == `object` && t) {
                if (t.as == null || t.as === `script`) {
                    var n = l(t.as, t.crossOrigin);
                    a.d.M(e, {
                        crossOrigin: n,
                        integrity: typeof t.integrity == `string` ? t.integrity : void 0,
                        nonce: typeof t.nonce == `string` ? t.nonce : void 0
                    });
                }
            } else t ?? a.d.M(e);
        }, e.preload = function(e, t) {
            if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
                var n = t.as, r = l(n, t.crossOrigin);
                a.d.L(e, n, {
                    crossOrigin: r,
                    integrity: typeof t.integrity == `string` ? t.integrity : void 0,
                    nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                    type: typeof t.type == `string` ? t.type : void 0,
                    fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
                    referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
                    imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
                    imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
                    media: typeof t.media == `string` ? t.media : void 0
                });
            }
        }, e.preloadModule = function(e, t) {
            if (typeof e == `string`) if (t) {
                var n = l(t.as, t.crossOrigin);
                a.d.m(e, {
                    as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
                    crossOrigin: n,
                    integrity: typeof t.integrity == `string` ? t.integrity : void 0
                });
            } else a.d.m(e);
        }, e.requestFormReset = function(e) {
            a.d.r(e);
        }, e.unstable_batchedUpdates = function(e, t) {
            return e(t);
        }, e.useFormState = function(e, t, n) {
            return c.H.useFormState(e, t, n);
        }, e.useFormStatus = function() {
            return c.H.useHostTransitionStatus();
        }, e.version = `19.2.7`;
    })), Ie = t(((e, t)=>{
        function n() {
            if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
            } catch (e) {
                console.error(e);
            }
        }
        n(), t.exports = Fe();
    })), k = t(((e)=>{
        var t = Pe(), r = n(), i = Ie();
        function a(e) {
            var t = `https://react.dev/errors/` + e;
            if (1 < arguments.length) {
                t += `?args[]=` + encodeURIComponent(arguments[1]);
                for(var n = 2; n < arguments.length; n++)t += `&args[]=` + encodeURIComponent(arguments[n]);
            }
            return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
        }
        function o(e) {
            return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
        }
        function s(e) {
            var t = e, n = e;
            if (e.alternate) for(; t.return;)t = t.return;
            else {
                e = t;
                do t = e, t.flags & 4098 && (n = t.return), e = t.return;
                while (e);
            }
            return t.tag === 3 ? n : null;
        }
        function c(e) {
            if (e.tag === 13) {
                var t = e.memoizedState;
                if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
            }
            return null;
        }
        function l(e) {
            if (e.tag === 31) {
                var t = e.memoizedState;
                if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
            }
            return null;
        }
        function u(e) {
            if (s(e) !== e) throw Error(a(188));
        }
        function d(e) {
            var t = e.alternate;
            if (!t) {
                if (t = s(e), t === null) throw Error(a(188));
                return t === e ? e : null;
            }
            for(var n = e, r = t;;){
                var i = n.return;
                if (i === null) break;
                var o = i.alternate;
                if (o === null) {
                    if (r = i.return, r !== null) {
                        n = r;
                        continue;
                    }
                    break;
                }
                if (i.child === o.child) {
                    for(o = i.child; o;){
                        if (o === n) return u(i), e;
                        if (o === r) return u(i), t;
                        o = o.sibling;
                    }
                    throw Error(a(188));
                }
                if (n.return !== r.return) n = i, r = o;
                else {
                    for(var c = !1, l = i.child; l;){
                        if (l === n) {
                            c = !0, n = i, r = o;
                            break;
                        }
                        if (l === r) {
                            c = !0, r = i, n = o;
                            break;
                        }
                        l = l.sibling;
                    }
                    if (!c) {
                        for(l = o.child; l;){
                            if (l === n) {
                                c = !0, n = o, r = i;
                                break;
                            }
                            if (l === r) {
                                c = !0, r = o, n = i;
                                break;
                            }
                            l = l.sibling;
                        }
                        if (!c) throw Error(a(189));
                    }
                }
                if (n.alternate !== r) throw Error(a(190));
            }
            if (n.tag !== 3) throw Error(a(188));
            return n.stateNode.current === n ? e : t;
        }
        function f(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return e;
            for(e = e.child; e !== null;){
                if (t = f(e), t !== null) return t;
                e = e.sibling;
            }
            return null;
        }
        var p = Object.assign, m = Symbol.for(`react.element`), h = Symbol.for(`react.transitional.element`), g = Symbol.for(`react.portal`), _ = Symbol.for(`react.fragment`), v = Symbol.for(`react.strict_mode`), y = Symbol.for(`react.profiler`), b = Symbol.for(`react.consumer`), x = Symbol.for(`react.context`), ee = Symbol.for(`react.forward_ref`), S = Symbol.for(`react.suspense`), te = Symbol.for(`react.suspense_list`), C = Symbol.for(`react.memo`), ne = Symbol.for(`react.lazy`), re = Symbol.for(`react.activity`), ie = Symbol.for(`react.memo_cache_sentinel`), ae = Symbol.iterator;
        function oe(e) {
            return typeof e != `object` || !e ? null : (e = ae && e[ae] || e[`@@iterator`], typeof e == `function` ? e : null);
        }
        var se = Symbol.for(`react.client.reference`);
        function ce(e) {
            if (e == null) return null;
            if (typeof e == `function`) return e.$$typeof === se ? null : e.displayName || e.name || null;
            if (typeof e == `string`) return e;
            switch(e){
                case _:
                    return `Fragment`;
                case y:
                    return `Profiler`;
                case v:
                    return `StrictMode`;
                case S:
                    return `Suspense`;
                case te:
                    return `SuspenseList`;
                case re:
                    return `Activity`;
            }
            if (typeof e == `object`) switch(e.$$typeof){
                case g:
                    return `Portal`;
                case x:
                    return e.displayName || `Context`;
                case b:
                    return (e._context.displayName || `Context`) + `.Consumer`;
                case ee:
                    var t = e.render;
                    return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`), e;
                case C:
                    return t = e.displayName || null, t === null ? ce(e.type) || `Memo` : t;
                case ne:
                    t = e._payload, e = e._init;
                    try {
                        return ce(e(t));
                    } catch  {}
            }
            return null;
        }
        var le = Array.isArray, w = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, T = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
            pending: !1,
            data: null,
            method: null,
            action: null
        }, de = [], fe = -1;
        function pe(e) {
            return {
                current: e
            };
        }
        function E(e) {
            0 > fe || (e.current = de[fe], de[fe] = null, fe--);
        }
        function D(e, t) {
            fe++, de[fe] = e.current, e.current = t;
        }
        var me = pe(null), he = pe(null), ge = pe(null), _e = pe(null);
        function ve(e, t) {
            switch(D(ge, t), D(he, e), D(me, null), t.nodeType){
                case 9:
                case 11:
                    e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
                    break;
                default:
                    if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
                    else switch(e){
                        case `svg`:
                            e = 1;
                            break;
                        case `math`:
                            e = 2;
                            break;
                        default:
                            e = 0;
                    }
            }
            E(me), D(me, e);
        }
        function ye() {
            E(me), E(he), E(ge);
        }
        function O(e) {
            e.memoizedState !== null && D(_e, e);
            var t = me.current, n = Hd(t, e.type);
            t !== n && (D(he, e), D(me, n));
        }
        function be(e) {
            he.current === e && (E(me), E(he)), _e.current === e && (E(_e), Qf._currentValue = ue);
        }
        var xe, Se;
        function Ce(e) {
            if (xe === void 0) try {
                throw Error();
            } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                xe = t && t[1] || ``, Se = -1 < e.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
            }
            return `
` + xe + e + Se;
        }
        var we = !1;
        function Te(e, t) {
            if (!e || we) return ``;
            we = !0;
            var n = Error.prepareStackTrace;
            Error.prepareStackTrace = void 0;
            try {
                var r = {
                    DetermineComponentFrameRoot: function() {
                        try {
                            if (t) {
                                var n = function() {
                                    throw Error();
                                };
                                if (Object.defineProperty(n.prototype, "props", {
                                    set: function() {
                                        throw Error();
                                    }
                                }), typeof Reflect == `object` && Reflect.construct) {
                                    try {
                                        Reflect.construct(n, []);
                                    } catch (e) {
                                        var r = e;
                                    }
                                    Reflect.construct(e, [], n);
                                } else {
                                    try {
                                        n.call();
                                    } catch (e) {
                                        r = e;
                                    }
                                    e.call(n.prototype);
                                }
                            } else {
                                try {
                                    throw Error();
                                } catch (e) {
                                    r = e;
                                }
                                (n = e()) && typeof n.catch == `function` && n.catch(function() {});
                            }
                        } catch (e) {
                            if (e && r && typeof e.stack == `string`) return [
                                e.stack,
                                r.stack
                            ];
                        }
                        return [
                            null,
                            null
                        ];
                    }
                };
                r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
                var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
                i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
                    value: `DetermineComponentFrameRoot`
                });
                var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
                if (o && s) {
                    var c = o.split(`
`), l = s.split(`
`);
                    for(i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);)r++;
                    for(; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);)i++;
                    if (r === c.length || i === l.length) for(r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];)i--;
                    for(; 1 <= r && 0 <= i; r--, i--)if (c[r] !== l[i]) {
                        if (r !== 1 || i !== 1) do if (r--, i--, 0 > i || c[r] !== l[i]) {
                            var u = `
` + c[r].replace(` at new `, ` at `);
                            return e.displayName && u.includes(`<anonymous>`) && (u = u.replace(`<anonymous>`, e.displayName)), u;
                        }
                        while (1 <= r && 0 <= i);
                        break;
                    }
                }
            } finally{
                we = !1, Error.prepareStackTrace = n;
            }
            return (n = e ? e.displayName || e.name : ``) ? Ce(n) : ``;
        }
        function Ee(e, t) {
            switch(e.tag){
                case 26:
                case 27:
                case 5:
                    return Ce(e.type);
                case 16:
                    return Ce(`Lazy`);
                case 13:
                    return e.child !== t && t !== null ? Ce(`Suspense Fallback`) : Ce(`Suspense`);
                case 19:
                    return Ce(`SuspenseList`);
                case 0:
                case 15:
                    return Te(e.type, !1);
                case 11:
                    return Te(e.type.render, !1);
                case 1:
                    return Te(e.type, !0);
                case 31:
                    return Ce(`Activity`);
                default:
                    return ``;
            }
        }
        function De(e) {
            try {
                var t = ``, n = null;
                do t += Ee(e, n), n = e, e = e.return;
                while (e);
                return t;
            } catch (e) {
                return `
Error generating stack: ` + e.message + `
` + e.stack;
            }
        }
        var Oe = Object.prototype.hasOwnProperty, ke = t.unstable_scheduleCallback, Ae = t.unstable_cancelCallback, je = t.unstable_shouldYield, Me = t.unstable_requestPaint, Ne = t.unstable_now, Fe = t.unstable_getCurrentPriorityLevel, k = t.unstable_ImmediatePriority, Le = t.unstable_UserBlockingPriority, A = t.unstable_NormalPriority, Re = t.unstable_LowPriority, j = t.unstable_IdlePriority, ze = t.log, Be = t.unstable_setDisableYieldValue, Ve = null, He = null;
        function M(e) {
            if (typeof ze == `function` && Be(e), He && typeof He.setStrictMode == `function`) try {
                He.setStrictMode(Ve, e);
            } catch  {}
        }
        var Ue = Math.clz32 ? Math.clz32 : Ke, We = Math.log, Ge = Math.LN2;
        function Ke(e) {
            return e >>>= 0, e === 0 ? 32 : 31 - (We(e) / Ge | 0) | 0;
        }
        var qe = 256, Je = 262144, Ye = 4194304;
        function Xe(e) {
            var t = e & 42;
            if (t !== 0) return t;
            switch(e & -e){
                case 1:
                    return 1;
                case 2:
                    return 2;
                case 4:
                    return 4;
                case 8:
                    return 8;
                case 16:
                    return 16;
                case 32:
                    return 32;
                case 64:
                    return 64;
                case 128:
                    return 128;
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                    return e & 261888;
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return e & 3932160;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return e & 62914560;
                case 67108864:
                    return 67108864;
                case 134217728:
                    return 134217728;
                case 268435456:
                    return 268435456;
                case 536870912:
                    return 536870912;
                case 1073741824:
                    return 0;
                default:
                    return e;
            }
        }
        function Ze(e, t, n) {
            var r = e.pendingLanes;
            if (r === 0) return 0;
            var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
            e = e.warmLanes;
            var s = r & 134217727;
            return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Xe(n))) : i = Xe(o) : i = Xe(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Xe(n))) : i = Xe(o)) : i = Xe(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
        }
        function Qe(e, t) {
            return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
        }
        function $e(e, t) {
            switch(e){
                case 1:
                case 2:
                case 4:
                case 8:
                case 64:
                    return t + 250;
                case 16:
                case 32:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return t + 5e3;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return -1;
                case 67108864:
                case 134217728:
                case 268435456:
                case 536870912:
                case 1073741824:
                    return -1;
                default:
                    return -1;
            }
        }
        function et() {
            var e = Ye;
            return Ye <<= 1, !(Ye & 62914560) && (Ye = 4194304), e;
        }
        function tt(e) {
            for(var t = [], n = 0; 31 > n; n++)t.push(e);
            return t;
        }
        function nt(e, t) {
            e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
        }
        function rt(e, t, n, r, i, a) {
            var o = e.pendingLanes;
            e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
            var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
            for(n = o & ~n; 0 < n;){
                var u = 31 - Ue(n), d = 1 << u;
                s[u] = 0, c[u] = -1;
                var f = l[u];
                if (f !== null) for(l[u] = null, u = 0; u < f.length; u++){
                    var p = f[u];
                    p !== null && (p.lane &= -536870913);
                }
                n &= ~d;
            }
            r !== 0 && it(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
        }
        function it(e, t, n) {
            e.pendingLanes |= t, e.suspendedLanes &= ~t;
            var r = 31 - Ue(t);
            e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
        }
        function at(e, t) {
            var n = e.entangledLanes |= t;
            for(e = e.entanglements; n;){
                var r = 31 - Ue(n), i = 1 << r;
                i & t | e[r] & t && (e[r] |= t), n &= ~i;
            }
        }
        function ot(e, t) {
            var n = t & -t;
            return n = n & 42 ? 1 : st(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
        }
        function st(e) {
            switch(e){
                case 2:
                    e = 1;
                    break;
                case 8:
                    e = 4;
                    break;
                case 32:
                    e = 16;
                    break;
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    e = 128;
                    break;
                case 268435456:
                    e = 134217728;
                    break;
                default:
                    e = 0;
            }
            return e;
        }
        function ct(e) {
            return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
        }
        function lt() {
            var e = T.p;
            return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
        }
        function ut(e, t) {
            var n = T.p;
            try {
                return T.p = e, t();
            } finally{
                T.p = n;
            }
        }
        var dt = Math.random().toString(36).slice(2), ft = `__reactFiber$` + dt, N = `__reactProps$` + dt, pt = `__reactContainer$` + dt, mt = `__reactEvents$` + dt, ht = `__reactListeners$` + dt, gt = `__reactHandles$` + dt, _t = `__reactResources$` + dt, vt = `__reactMarker$` + dt;
        function yt(e) {
            delete e[ft], delete e[N], delete e[mt], delete e[ht], delete e[gt];
        }
        function bt(e) {
            var t = e[ft];
            if (t) return t;
            for(var n = e.parentNode; n;){
                if (t = n[pt] || n[ft]) {
                    if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for(e = df(e); e !== null;){
                        if (n = e[ft]) return n;
                        e = df(e);
                    }
                    return t;
                }
                e = n, n = e.parentNode;
            }
            return null;
        }
        function xt(e) {
            if (e = e[ft] || e[pt]) {
                var t = e.tag;
                if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
            }
            return null;
        }
        function St(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
            throw Error(a(33));
        }
        function Ct(e) {
            var t = e[_t];
            return t ||= e[_t] = {
                hoistableStyles: new Map,
                hoistableScripts: new Map
            }, t;
        }
        function wt(e) {
            e[vt] = !0;
        }
        var Tt = new Set, Et = {};
        function Dt(e, t) {
            Ot(e, t), Ot(e + `Capture`, t);
        }
        function Ot(e, t) {
            for(Et[e] = t, e = 0; e < t.length; e++)Tt.add(t[e]);
        }
        var kt = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), At = {}, jt = {};
        function Mt(e) {
            return Oe.call(jt, e) ? !0 : Oe.call(At, e) ? !1 : kt.test(e) ? jt[e] = !0 : (At[e] = !0, !1);
        }
        function Nt(e, t, n) {
            if (Mt(t)) if (n === null) e.removeAttribute(t);
            else {
                switch(typeof n){
                    case `undefined`:
                    case `function`:
                    case `symbol`:
                        e.removeAttribute(t);
                        return;
                    case `boolean`:
                        var r = t.toLowerCase().slice(0, 5);
                        if (r !== `data-` && r !== `aria-`) {
                            e.removeAttribute(t);
                            return;
                        }
                }
                e.setAttribute(t, `` + n);
            }
        }
        function Pt(e, t, n) {
            if (n === null) e.removeAttribute(t);
            else {
                switch(typeof n){
                    case `undefined`:
                    case `function`:
                    case `symbol`:
                    case `boolean`:
                        e.removeAttribute(t);
                        return;
                }
                e.setAttribute(t, `` + n);
            }
        }
        function Ft(e, t, n, r) {
            if (r === null) e.removeAttribute(n);
            else {
                switch(typeof r){
                    case `undefined`:
                    case `function`:
                    case `symbol`:
                    case `boolean`:
                        e.removeAttribute(n);
                        return;
                }
                e.setAttributeNS(t, n, `` + r);
            }
        }
        function It(e) {
            switch(typeof e){
                case `bigint`:
                case `boolean`:
                case `number`:
                case `string`:
                case `undefined`:
                    return e;
                case `object`:
                    return e;
                default:
                    return ``;
            }
        }
        function Lt(e) {
            var t = e.type;
            return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
        }
        function Rt(e, t, n) {
            var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
            if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == `function` && typeof r.set == `function`) {
                var i = r.get, a = r.set;
                return Object.defineProperty(e, t, {
                    configurable: !0,
                    get: function() {
                        return i.call(this);
                    },
                    set: function(e) {
                        n = `` + e, a.call(this, e);
                    }
                }), Object.defineProperty(e, t, {
                    enumerable: r.enumerable
                }), {
                    getValue: function() {
                        return n;
                    },
                    setValue: function(e) {
                        n = `` + e;
                    },
                    stopTracking: function() {
                        e._valueTracker = null, delete e[t];
                    }
                };
            }
        }
        function zt(e) {
            if (!e._valueTracker) {
                var t = Lt(e) ? `checked` : `value`;
                e._valueTracker = Rt(e, t, `` + e[t]);
            }
        }
        function Bt(e) {
            if (!e) return !1;
            var t = e._valueTracker;
            if (!t) return !0;
            var n = t.getValue(), r = ``;
            return e && (r = Lt(e) ? e.checked ? `true` : `false` : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
        }
        function Vt(e) {
            if (e ||= typeof document < `u` ? document : void 0, e === void 0) return null;
            try {
                return e.activeElement || e.body;
            } catch  {
                return e.body;
            }
        }
        var Ht = /[\n"\\]/g;
        function Ut(e) {
            return e.replace(Ht, function(e) {
                return `\\` + e.charCodeAt(0).toString(16) + ` `;
            });
        }
        function Wt(e, t, n, r, i, a, o, s) {
            e.name = ``, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` ? e.type = o : e.removeAttribute(`type`), t == null ? o !== `submit` && o !== `reset` || e.removeAttribute(`value`) : o === `number` ? (t === 0 && e.value === `` || e.value != t) && (e.value = `` + It(t)) : e.value !== `` + It(t) && (e.value = `` + It(t)), t == null ? n == null ? r != null && e.removeAttribute(`value`) : Kt(e, o, It(n)) : Kt(e, o, It(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`), s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean` ? e.name = `` + It(s) : e.removeAttribute(`name`);
        }
        function Gt(e, t, n, r, i, a, o, s) {
            if (a != null && typeof a != `function` && typeof a != `symbol` && typeof a != `boolean` && (e.type = a), t != null || n != null) {
                if (!(a !== `submit` && a !== `reset` || t != null)) {
                    zt(e);
                    return;
                }
                n = n == null ? `` : `` + It(n), t = t == null ? n : `` + It(t), s || t === e.value || (e.value = t), e.defaultValue = t;
            }
            r ??= i, r = typeof r != `function` && typeof r != `symbol` && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` && (e.name = o), zt(e);
        }
        function Kt(e, t, n) {
            t === `number` && Vt(e.ownerDocument) === e || e.defaultValue === `` + n || (e.defaultValue = `` + n);
        }
        function qt(e, t, n, r) {
            if (e = e.options, t) {
                t = {};
                for(var i = 0; i < n.length; i++)t[`$` + n[i]] = !0;
                for(n = 0; n < e.length; n++)i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
            } else {
                for(n = `` + It(n), t = null, i = 0; i < e.length; i++){
                    if (e[i].value === n) {
                        e[i].selected = !0, r && (e[i].defaultSelected = !0);
                        return;
                    }
                    t !== null || e[i].disabled || (t = e[i]);
                }
                t !== null && (t.selected = !0);
            }
        }
        function Jt(e, t, n) {
            if (t != null && (t = `` + It(t), t !== e.value && (e.value = t), n == null)) {
                e.defaultValue !== t && (e.defaultValue = t);
                return;
            }
            e.defaultValue = n == null ? `` : `` + It(n);
        }
        function Yt(e, t, n, r) {
            if (t == null) {
                if (r != null) {
                    if (n != null) throw Error(a(92));
                    if (le(r)) {
                        if (1 < r.length) throw Error(a(93));
                        r = r[0];
                    }
                    n = r;
                }
                n ??= ``, t = n;
            }
            n = It(t), e.defaultValue = n, r = e.textContent, r === n && r !== `` && r !== null && (e.value = r), zt(e);
        }
        function Xt(e, t) {
            if (t) {
                var n = e.firstChild;
                if (n && n === e.lastChild && n.nodeType === 3) {
                    n.nodeValue = t;
                    return;
                }
            }
            e.textContent = t;
        }
        var Zt = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
        function Qt(e, t, n) {
            var r = t.indexOf(`--`) === 0;
            n == null || typeof n == `boolean` || n === `` ? r ? e.setProperty(t, ``) : t === `float` ? e.cssFloat = `` : e[t] = `` : r ? e.setProperty(t, n) : typeof n != `number` || n === 0 || Zt.has(t) ? t === `float` ? e.cssFloat = n : e[t] = (`` + n).trim() : e[t] = n + `px`;
        }
        function $t(e, t, n) {
            if (t != null && typeof t != `object`) throw Error(a(62));
            if (e = e.style, n != null) {
                for(var r in n)!n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf(`--`) === 0 ? e.setProperty(r, ``) : r === `float` ? e.cssFloat = `` : e[r] = ``);
                for(var i in t)r = t[i], t.hasOwnProperty(i) && n[i] !== r && Qt(e, i, r);
            } else for(var o in t)t.hasOwnProperty(o) && Qt(e, o, t[o]);
        }
        function en(e) {
            if (e.indexOf(`-`) === -1) return !1;
            switch(e){
                case `annotation-xml`:
                case `color-profile`:
                case `font-face`:
                case `font-face-src`:
                case `font-face-uri`:
                case `font-face-format`:
                case `font-face-name`:
                case `missing-glyph`:
                    return !1;
                default:
                    return !0;
            }
        }
        var tn = new Map([
            [
                `acceptCharset`,
                `accept-charset`
            ],
            [
                `htmlFor`,
                `for`
            ],
            [
                `httpEquiv`,
                `http-equiv`
            ],
            [
                `crossOrigin`,
                `crossorigin`
            ],
            [
                `accentHeight`,
                `accent-height`
            ],
            [
                `alignmentBaseline`,
                `alignment-baseline`
            ],
            [
                `arabicForm`,
                `arabic-form`
            ],
            [
                `baselineShift`,
                `baseline-shift`
            ],
            [
                `capHeight`,
                `cap-height`
            ],
            [
                `clipPath`,
                `clip-path`
            ],
            [
                `clipRule`,
                `clip-rule`
            ],
            [
                `colorInterpolation`,
                `color-interpolation`
            ],
            [
                `colorInterpolationFilters`,
                `color-interpolation-filters`
            ],
            [
                `colorProfile`,
                `color-profile`
            ],
            [
                `colorRendering`,
                `color-rendering`
            ],
            [
                `dominantBaseline`,
                `dominant-baseline`
            ],
            [
                `enableBackground`,
                `enable-background`
            ],
            [
                `fillOpacity`,
                `fill-opacity`
            ],
            [
                `fillRule`,
                `fill-rule`
            ],
            [
                `floodColor`,
                `flood-color`
            ],
            [
                `floodOpacity`,
                `flood-opacity`
            ],
            [
                `fontFamily`,
                `font-family`
            ],
            [
                `fontSize`,
                `font-size`
            ],
            [
                `fontSizeAdjust`,
                `font-size-adjust`
            ],
            [
                `fontStretch`,
                `font-stretch`
            ],
            [
                `fontStyle`,
                `font-style`
            ],
            [
                `fontVariant`,
                `font-variant`
            ],
            [
                `fontWeight`,
                `font-weight`
            ],
            [
                `glyphName`,
                `glyph-name`
            ],
            [
                `glyphOrientationHorizontal`,
                `glyph-orientation-horizontal`
            ],
            [
                `glyphOrientationVertical`,
                `glyph-orientation-vertical`
            ],
            [
                `horizAdvX`,
                `horiz-adv-x`
            ],
            [
                `horizOriginX`,
                `horiz-origin-x`
            ],
            [
                `imageRendering`,
                `image-rendering`
            ],
            [
                `letterSpacing`,
                `letter-spacing`
            ],
            [
                `lightingColor`,
                `lighting-color`
            ],
            [
                `markerEnd`,
                `marker-end`
            ],
            [
                `markerMid`,
                `marker-mid`
            ],
            [
                `markerStart`,
                `marker-start`
            ],
            [
                `overlinePosition`,
                `overline-position`
            ],
            [
                `overlineThickness`,
                `overline-thickness`
            ],
            [
                `paintOrder`,
                `paint-order`
            ],
            [
                `panose-1`,
                `panose-1`
            ],
            [
                `pointerEvents`,
                `pointer-events`
            ],
            [
                `renderingIntent`,
                `rendering-intent`
            ],
            [
                `shapeRendering`,
                `shape-rendering`
            ],
            [
                `stopColor`,
                `stop-color`
            ],
            [
                `stopOpacity`,
                `stop-opacity`
            ],
            [
                `strikethroughPosition`,
                `strikethrough-position`
            ],
            [
                `strikethroughThickness`,
                `strikethrough-thickness`
            ],
            [
                `strokeDasharray`,
                `stroke-dasharray`
            ],
            [
                `strokeDashoffset`,
                `stroke-dashoffset`
            ],
            [
                `strokeLinecap`,
                `stroke-linecap`
            ],
            [
                `strokeLinejoin`,
                `stroke-linejoin`
            ],
            [
                `strokeMiterlimit`,
                `stroke-miterlimit`
            ],
            [
                `strokeOpacity`,
                `stroke-opacity`
            ],
            [
                `strokeWidth`,
                `stroke-width`
            ],
            [
                `textAnchor`,
                `text-anchor`
            ],
            [
                `textDecoration`,
                `text-decoration`
            ],
            [
                `textRendering`,
                `text-rendering`
            ],
            [
                `transformOrigin`,
                `transform-origin`
            ],
            [
                `underlinePosition`,
                `underline-position`
            ],
            [
                `underlineThickness`,
                `underline-thickness`
            ],
            [
                `unicodeBidi`,
                `unicode-bidi`
            ],
            [
                `unicodeRange`,
                `unicode-range`
            ],
            [
                `unitsPerEm`,
                `units-per-em`
            ],
            [
                `vAlphabetic`,
                `v-alphabetic`
            ],
            [
                `vHanging`,
                `v-hanging`
            ],
            [
                `vIdeographic`,
                `v-ideographic`
            ],
            [
                `vMathematical`,
                `v-mathematical`
            ],
            [
                `vectorEffect`,
                `vector-effect`
            ],
            [
                `vertAdvY`,
                `vert-adv-y`
            ],
            [
                `vertOriginX`,
                `vert-origin-x`
            ],
            [
                `vertOriginY`,
                `vert-origin-y`
            ],
            [
                `wordSpacing`,
                `word-spacing`
            ],
            [
                `writingMode`,
                `writing-mode`
            ],
            [
                `xmlnsXlink`,
                `xmlns:xlink`
            ],
            [
                `xHeight`,
                `x-height`
            ]
        ]), nn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
        function rn(e) {
            return nn.test(`` + e) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e;
        }
        function an() {}
        var on = null;
        function sn(e) {
            return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
        }
        var cn = null, ln = null;
        function un(e) {
            var t = xt(e);
            if (t && (e = t.stateNode)) {
                var n = e[N] || null;
                a: switch(e = t.stateNode, t.type){
                    case `input`:
                        if (Wt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === `radio` && t != null) {
                            for(n = e; n.parentNode;)n = n.parentNode;
                            for(n = n.querySelectorAll(`input[name="` + Ut(`` + t) + `"][type="radio"]`), t = 0; t < n.length; t++){
                                var r = n[t];
                                if (r !== e && r.form === e.form) {
                                    var i = r[N] || null;
                                    if (!i) throw Error(a(90));
                                    Wt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
                                }
                            }
                            for(t = 0; t < n.length; t++)r = n[t], r.form === e.form && Bt(r);
                        }
                        break a;
                    case `textarea`:
                        Jt(e, n.value, n.defaultValue);
                        break a;
                    case `select`:
                        t = n.value, t != null && qt(e, !!n.multiple, t, !1);
                }
            }
        }
        var dn = !1;
        function fn(e, t, n) {
            if (dn) return e(t, n);
            dn = !0;
            try {
                return e(t);
            } finally{
                if (dn = !1, (cn !== null || ln !== null) && (bu(), cn && (t = cn, e = ln, ln = cn = null, un(t), e))) for(t = 0; t < e.length; t++)un(e[t]);
            }
        }
        function pn(e, t) {
            var n = e.stateNode;
            if (n === null) return null;
            var r = n[N] || null;
            if (r === null) return null;
            n = r[t];
            a: switch(t){
                case `onClick`:
                case `onClickCapture`:
                case `onDoubleClick`:
                case `onDoubleClickCapture`:
                case `onMouseDown`:
                case `onMouseDownCapture`:
                case `onMouseMove`:
                case `onMouseMoveCapture`:
                case `onMouseUp`:
                case `onMouseUpCapture`:
                case `onMouseEnter`:
                    (r = !r.disabled) || (e = e.type, r = !(e === `button` || e === `input` || e === `select` || e === `textarea`)), e = !r;
                    break a;
                default:
                    e = !1;
            }
            if (e) return null;
            if (n && typeof n != `function`) throw Error(a(231, t, typeof n));
            return n;
        }
        var mn = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0), hn = !1;
        if (mn) try {
            var gn = {};
            Object.defineProperty(gn, "passive", {
                get: function() {
                    hn = !0;
                }
            }), window.addEventListener(`test`, gn, gn), window.removeEventListener(`test`, gn, gn);
        } catch  {
            hn = !1;
        }
        var _n = null, vn = null, yn = null;
        function bn() {
            if (yn) return yn;
            var e, t = vn, n = t.length, r, i = `value` in _n ? _n.value : _n.textContent, a = i.length;
            for(e = 0; e < n && t[e] === i[e]; e++);
            var o = n - e;
            for(r = 1; r <= o && t[n - r] === i[a - r]; r++);
            return yn = i.slice(e, 1 < r ? 1 - r : void 0);
        }
        function xn(e) {
            var t = e.keyCode;
            return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
        }
        function Sn() {
            return !0;
        }
        function Cn() {
            return !1;
        }
        function wn(e) {
            function t(t, n, r, i, a) {
                for(var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e)e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
                return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Sn : Cn, this.isPropagationStopped = Cn, this;
            }
            return p(t.prototype, {
                preventDefault: function() {
                    this.defaultPrevented = !0;
                    var e = this.nativeEvent;
                    e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = Sn);
                },
                stopPropagation: function() {
                    var e = this.nativeEvent;
                    e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = Sn);
                },
                persist: function() {},
                isPersistent: Sn
            }), t;
        }
        var Tn = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(e) {
                return e.timeStamp || Date.now();
            },
            defaultPrevented: 0,
            isTrusted: 0
        }, En = wn(Tn), Dn = p({}, Tn, {
            view: 0,
            detail: 0
        }), On = wn(Dn), kn, An, jn, Mn = p({}, Dn, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: Un,
            button: 0,
            buttons: 0,
            relatedTarget: function(e) {
                return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
            },
            movementX: function(e) {
                return `movementX` in e ? e.movementX : (e !== jn && (jn && e.type === `mousemove` ? (kn = e.screenX - jn.screenX, An = e.screenY - jn.screenY) : An = kn = 0, jn = e), kn);
            },
            movementY: function(e) {
                return `movementY` in e ? e.movementY : An;
            }
        }), Nn = wn(Mn), Pn = wn(p({}, Mn, {
            dataTransfer: 0
        })), Fn = wn(p({}, Dn, {
            relatedTarget: 0
        })), In = wn(p({}, Tn, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        })), Ln = wn(p({}, Tn, {
            clipboardData: function(e) {
                return `clipboardData` in e ? e.clipboardData : window.clipboardData;
            }
        })), Rn = wn(p({}, Tn, {
            data: 0
        })), zn = {
            Esc: `Escape`,
            Spacebar: ` `,
            Left: `ArrowLeft`,
            Up: `ArrowUp`,
            Right: `ArrowRight`,
            Down: `ArrowDown`,
            Del: `Delete`,
            Win: `OS`,
            Menu: `ContextMenu`,
            Apps: `ContextMenu`,
            Scroll: `ScrollLock`,
            MozPrintableKey: `Unidentified`
        }, Bn = {
            8: `Backspace`,
            9: `Tab`,
            12: `Clear`,
            13: `Enter`,
            16: `Shift`,
            17: `Control`,
            18: `Alt`,
            19: `Pause`,
            20: `CapsLock`,
            27: `Escape`,
            32: ` `,
            33: `PageUp`,
            34: `PageDown`,
            35: `End`,
            36: `Home`,
            37: `ArrowLeft`,
            38: `ArrowUp`,
            39: `ArrowRight`,
            40: `ArrowDown`,
            45: `Insert`,
            46: `Delete`,
            112: `F1`,
            113: `F2`,
            114: `F3`,
            115: `F4`,
            116: `F5`,
            117: `F6`,
            118: `F7`,
            119: `F8`,
            120: `F9`,
            121: `F10`,
            122: `F11`,
            123: `F12`,
            144: `NumLock`,
            145: `ScrollLock`,
            224: `Meta`
        }, Vn = {
            Alt: `altKey`,
            Control: `ctrlKey`,
            Meta: `metaKey`,
            Shift: `shiftKey`
        };
        function Hn(e) {
            var t = this.nativeEvent;
            return t.getModifierState ? t.getModifierState(e) : (e = Vn[e]) ? !!t[e] : !1;
        }
        function Un() {
            return Hn;
        }
        var Wn = wn(p({}, Dn, {
            key: function(e) {
                if (e.key) {
                    var t = zn[e.key] || e.key;
                    if (t !== `Unidentified`) return t;
                }
                return e.type === `keypress` ? (e = xn(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? Bn[e.keyCode] || `Unidentified` : ``;
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: Un,
            charCode: function(e) {
                return e.type === `keypress` ? xn(e) : 0;
            },
            keyCode: function(e) {
                return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
            },
            which: function(e) {
                return e.type === `keypress` ? xn(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
            }
        })), Gn = wn(p({}, Mn, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0
        })), Kn = wn(p({}, Dn, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: Un
        })), qn = wn(p({}, Tn, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        })), Jn = wn(p({}, Mn, {
            deltaX: function(e) {
                return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0;
            },
            deltaY: function(e) {
                return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0;
            },
            deltaZ: 0,
            deltaMode: 0
        })), Yn = wn(p({}, Tn, {
            newState: 0,
            oldState: 0
        })), Xn = [
            9,
            13,
            27,
            32
        ], Zn = mn && `CompositionEvent` in window, Qn = null;
        mn && `documentMode` in document && (Qn = document.documentMode);
        var $n = mn && `TextEvent` in window && !Qn, er = mn && (!Zn || Qn && 8 < Qn && 11 >= Qn), tr = ` `, nr = !1;
        function rr(e, t) {
            switch(e){
                case `keyup`:
                    return Xn.indexOf(t.keyCode) !== -1;
                case `keydown`:
                    return t.keyCode !== 229;
                case `keypress`:
                case `mousedown`:
                case `focusout`:
                    return !0;
                default:
                    return !1;
            }
        }
        function ir(e) {
            return e = e.detail, typeof e == `object` && `data` in e ? e.data : null;
        }
        var ar = !1;
        function or(e, t) {
            switch(e){
                case `compositionend`:
                    return ir(t);
                case `keypress`:
                    return t.which === 32 ? (nr = !0, tr) : null;
                case `textInput`:
                    return e = t.data, e === tr && nr ? null : e;
                default:
                    return null;
            }
        }
        function sr(e, t) {
            if (ar) return e === `compositionend` || !Zn && rr(e, t) ? (e = bn(), yn = vn = _n = null, ar = !1, e) : null;
            switch(e){
                case `paste`:
                    return null;
                case `keypress`:
                    if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                        if (t.char && 1 < t.char.length) return t.char;
                        if (t.which) return String.fromCharCode(t.which);
                    }
                    return null;
                case `compositionend`:
                    return er && t.locale !== `ko` ? null : t.data;
                default:
                    return null;
            }
        }
        var cr = {
            color: !0,
            date: !0,
            datetime: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            password: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0
        };
        function lr(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return t === `input` ? !!cr[e.type] : t === `textarea`;
        }
        function ur(e, t, n, r) {
            cn ? ln ? ln.push(r) : ln = [
                r
            ] : cn = r, t = Ed(t, `onChange`), 0 < t.length && (n = new En(`onChange`, `change`, null, n, r), e.push({
                event: n,
                listeners: t
            }));
        }
        var dr = null, fr = null;
        function pr(e) {
            yd(e, 0);
        }
        function mr(e) {
            if (Bt(St(e))) return e;
        }
        function hr(e, t) {
            if (e === `change`) return t;
        }
        var gr = !1;
        if (mn) {
            var _r;
            if (mn) {
                var vr = `oninput` in document;
                if (!vr) {
                    var yr = document.createElement(`div`);
                    yr.setAttribute(`oninput`, `return;`), vr = typeof yr.oninput == `function`;
                }
                _r = vr;
            } else _r = !1;
            gr = _r && (!document.documentMode || 9 < document.documentMode);
        }
        function br() {
            dr && (dr.detachEvent(`onpropertychange`, xr), fr = dr = null);
        }
        function xr(e) {
            if (e.propertyName === `value` && mr(fr)) {
                var t = [];
                ur(t, fr, e, sn(e)), fn(pr, t);
            }
        }
        function Sr(e, t, n) {
            e === `focusin` ? (br(), dr = t, fr = n, dr.attachEvent(`onpropertychange`, xr)) : e === `focusout` && br();
        }
        function Cr(e) {
            if (e === `selectionchange` || e === `keyup` || e === `keydown`) return mr(fr);
        }
        function wr(e, t) {
            if (e === `click`) return mr(t);
        }
        function Tr(e, t) {
            if (e === `input` || e === `change`) return mr(t);
        }
        function Er(e, t) {
            return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
        }
        var Dr = typeof Object.is == `function` ? Object.is : Er;
        function Or(e, t) {
            if (Dr(e, t)) return !0;
            if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
            var n = Object.keys(e), r = Object.keys(t);
            if (n.length !== r.length) return !1;
            for(r = 0; r < n.length; r++){
                var i = n[r];
                if (!Oe.call(t, i) || !Dr(e[i], t[i])) return !1;
            }
            return !0;
        }
        function kr(e) {
            for(; e && e.firstChild;)e = e.firstChild;
            return e;
        }
        function Ar(e, t) {
            var n = kr(e);
            e = 0;
            for(var r; n;){
                if (n.nodeType === 3) {
                    if (r = e + n.textContent.length, e <= t && r >= t) return {
                        node: n,
                        offset: t - e
                    };
                    e = r;
                }
                a: {
                    for(; n;){
                        if (n.nextSibling) {
                            n = n.nextSibling;
                            break a;
                        }
                        n = n.parentNode;
                    }
                    n = void 0;
                }
                n = kr(n);
            }
        }
        function jr(e, t) {
            return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? jr(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
        }
        function Mr(e) {
            e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
            for(var t = Vt(e.document); t instanceof e.HTMLIFrameElement;){
                try {
                    var n = typeof t.contentWindow.location.href == `string`;
                } catch  {
                    n = !1;
                }
                if (n) e = t.contentWindow;
                else break;
                t = Vt(e.document);
            }
            return t;
        }
        function Nr(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`);
        }
        var Pr = mn && `documentMode` in document && 11 >= document.documentMode, Fr = null, Ir = null, Lr = null, Rr = !1;
        function zr(e, t, n) {
            var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
            Rr || Fr == null || Fr !== Vt(r) || (r = Fr, `selectionStart` in r && Nr(r) ? r = {
                start: r.selectionStart,
                end: r.selectionEnd
            } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
                anchorNode: r.anchorNode,
                anchorOffset: r.anchorOffset,
                focusNode: r.focusNode,
                focusOffset: r.focusOffset
            }), Lr && Or(Lr, r) || (Lr = r, r = Ed(Ir, `onSelect`), 0 < r.length && (t = new En(`onSelect`, `select`, null, t, n), e.push({
                event: t,
                listeners: r
            }), t.target = Fr)));
        }
        function Br(e, t) {
            var n = {};
            return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n;
        }
        var Vr = {
            animationend: Br(`Animation`, `AnimationEnd`),
            animationiteration: Br(`Animation`, `AnimationIteration`),
            animationstart: Br(`Animation`, `AnimationStart`),
            transitionrun: Br(`Transition`, `TransitionRun`),
            transitionstart: Br(`Transition`, `TransitionStart`),
            transitioncancel: Br(`Transition`, `TransitionCancel`),
            transitionend: Br(`Transition`, `TransitionEnd`)
        }, Hr = {}, Ur = {};
        mn && (Ur = document.createElement(`div`).style, `AnimationEvent` in window || (delete Vr.animationend.animation, delete Vr.animationiteration.animation, delete Vr.animationstart.animation), `TransitionEvent` in window || delete Vr.transitionend.transition);
        function Wr(e) {
            if (Hr[e]) return Hr[e];
            if (!Vr[e]) return e;
            var t = Vr[e], n;
            for(n in t)if (t.hasOwnProperty(n) && n in Ur) return Hr[e] = t[n];
            return e;
        }
        var Gr = Wr(`animationend`), Kr = Wr(`animationiteration`), qr = Wr(`animationstart`), Jr = Wr(`transitionrun`), Yr = Wr(`transitionstart`), Xr = Wr(`transitioncancel`), Zr = Wr(`transitionend`), Qr = new Map, $r = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
        $r.push(`scrollEnd`);
        function ei(e, t) {
            Qr.set(e, t), Dt(t, [
                e
            ]);
        }
        var ti = typeof reportError == `function` ? reportError : function(e) {
            if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
                var t = new window.ErrorEvent(`error`, {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
                    error: e
                });
                if (!window.dispatchEvent(t)) return;
            } else if (typeof process == `object` && typeof process.emit == `function`) {
                process.emit(`uncaughtException`, e);
                return;
            }
            console.error(e);
        }, ni = [], ri = 0, ii = 0;
        function ai() {
            for(var e = ri, t = ii = ri = 0; t < e;){
                var n = ni[t];
                ni[t++] = null;
                var r = ni[t];
                ni[t++] = null;
                var i = ni[t];
                ni[t++] = null;
                var a = ni[t];
                if (ni[t++] = null, r !== null && i !== null) {
                    var o = r.pending;
                    o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
                }
                a !== 0 && li(n, i, a);
            }
        }
        function oi(e, t, n, r) {
            ni[ri++] = e, ni[ri++] = t, ni[ri++] = n, ni[ri++] = r, ii |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
        }
        function si(e, t, n, r) {
            return oi(e, t, n, r), ui(e);
        }
        function ci(e, t) {
            return oi(e, null, null, t), ui(e);
        }
        function li(e, t, n) {
            e.lanes |= n;
            var r = e.alternate;
            r !== null && (r.lanes |= n);
            for(var i = !1, a = e.return; a !== null;)a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
            return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ue(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [
                t
            ] : r.push(t), t.lane = n | 536870912), a) : null;
        }
        function ui(e) {
            if (50 < du) throw du = 0, fu = null, Error(a(185));
            for(var t = e.return; t !== null;)e = t, t = e.return;
            return e.tag === 3 ? e.stateNode : null;
        }
        var di = {};
        function fi(e, t, n, r) {
            this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
        }
        function pi(e, t, n, r) {
            return new fi(e, t, n, r);
        }
        function mi(e) {
            return e = e.prototype, !(!e || !e.isReactComponent);
        }
        function hi(e, t) {
            var n = e.alternate;
            return n === null ? (n = pi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
                lanes: t.lanes,
                firstContext: t.firstContext
            }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
        }
        function gi(e, t) {
            e.flags &= 65011714;
            var n = e.alternate;
            return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
                lanes: t.lanes,
                firstContext: t.firstContext
            }), e;
        }
        function _i(e, t, n, r, i, o) {
            var s = 0;
            if (r = e, typeof e == `function`) mi(e) && (s = 1);
            else if (typeof e == `string`) s = Uf(e, n, me.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;
            else a: switch(e){
                case re:
                    return e = pi(31, n, t, i), e.elementType = re, e.lanes = o, e;
                case _:
                    return vi(n.children, i, o, t);
                case v:
                    s = 8, i |= 24;
                    break;
                case y:
                    return e = pi(12, n, t, i | 2), e.elementType = y, e.lanes = o, e;
                case S:
                    return e = pi(13, n, t, i), e.elementType = S, e.lanes = o, e;
                case te:
                    return e = pi(19, n, t, i), e.elementType = te, e.lanes = o, e;
                default:
                    if (typeof e == `object` && e) switch(e.$$typeof){
                        case x:
                            s = 10;
                            break a;
                        case b:
                            s = 9;
                            break a;
                        case ee:
                            s = 11;
                            break a;
                        case C:
                            s = 14;
                            break a;
                        case ne:
                            s = 16, r = null;
                            break a;
                    }
                    s = 29, n = Error(a(130, e === null ? `null` : typeof e, ``)), r = null;
            }
            return t = pi(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
        }
        function vi(e, t, n, r) {
            return e = pi(7, e, r, t), e.lanes = n, e;
        }
        function yi(e, t, n) {
            return e = pi(6, e, null, t), e.lanes = n, e;
        }
        function bi(e) {
            var t = pi(18, null, null, 0);
            return t.stateNode = e, t;
        }
        function xi(e, t, n) {
            return t = pi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
                containerInfo: e.containerInfo,
                pendingChildren: null,
                implementation: e.implementation
            }, t;
        }
        var Si = new WeakMap;
        function Ci(e, t) {
            if (typeof e == `object` && e) {
                var n = Si.get(e);
                return n === void 0 ? (t = {
                    value: e,
                    source: t,
                    stack: De(t)
                }, Si.set(e, t), t) : n;
            }
            return {
                value: e,
                source: t,
                stack: De(t)
            };
        }
        var wi = [], Ti = 0, Ei = null, Di = 0, Oi = [], ki = 0, Ai = null, ji = 1, Mi = ``;
        function Ni(e, t) {
            wi[Ti++] = Di, wi[Ti++] = Ei, Ei = e, Di = t;
        }
        function Pi(e, t, n) {
            Oi[ki++] = ji, Oi[ki++] = Mi, Oi[ki++] = Ai, Ai = e;
            var r = ji;
            e = Mi;
            var i = 32 - Ue(r) - 1;
            r &= ~(1 << i), n += 1;
            var a = 32 - Ue(t) + i;
            if (30 < a) {
                var o = i - i % 5;
                a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ji = 1 << 32 - Ue(t) + i | n << i | r, Mi = a + e;
            } else ji = 1 << a | n << i | r, Mi = e;
        }
        function Fi(e) {
            e.return !== null && (Ni(e, 1), Pi(e, 1, 0));
        }
        function Ii(e) {
            for(; e === Ei;)Ei = wi[--Ti], wi[Ti] = null, Di = wi[--Ti], wi[Ti] = null;
            for(; e === Ai;)Ai = Oi[--ki], Oi[ki] = null, Mi = Oi[--ki], Oi[ki] = null, ji = Oi[--ki], Oi[ki] = null;
        }
        function Li(e, t) {
            Oi[ki++] = ji, Oi[ki++] = Mi, Oi[ki++] = Ai, ji = t.id, Mi = t.overflow, Ai = e;
        }
        var Ri = null, P = null, F = !1, zi = null, Bi = !1, Vi = Error(a(519));
        function Hi(e) {
            throw Ji(Ci(Error(a(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e)), Vi;
        }
        function Ui(e) {
            var t = e.stateNode, n = e.type, r = e.memoizedProps;
            switch(t[ft] = e, t[N] = r, n){
                case `dialog`:
                    Q(`cancel`, t), Q(`close`, t);
                    break;
                case `iframe`:
                case `object`:
                case `embed`:
                    Q(`load`, t);
                    break;
                case `video`:
                case `audio`:
                    for(n = 0; n < _d.length; n++)Q(_d[n], t);
                    break;
                case `source`:
                    Q(`error`, t);
                    break;
                case `img`:
                case `image`:
                case `link`:
                    Q(`error`, t), Q(`load`, t);
                    break;
                case `details`:
                    Q(`toggle`, t);
                    break;
                case `input`:
                    Q(`invalid`, t), Gt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
                    break;
                case `select`:
                    Q(`invalid`, t);
                    break;
                case `textarea`:
                    Q(`invalid`, t), Yt(t, r.value, r.defaultValue, r.children);
            }
            n = r.children, typeof n != `string` && typeof n != `number` && typeof n != `bigint` || t.textContent === `` + n || !0 === r.suppressHydrationWarning || Md(t.textContent, n) ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)), r.onScroll != null && Q(`scroll`, t), r.onScrollEnd != null && Q(`scrollend`, t), r.onClick != null && (t.onclick = an), t = !0) : t = !1, t || Hi(e, !0);
        }
        function Wi(e) {
            for(Ri = e.return; Ri;)switch(Ri.tag){
                case 5:
                case 31:
                case 13:
                    Bi = !1;
                    return;
                case 27:
                case 3:
                    Bi = !0;
                    return;
                default:
                    Ri = Ri.return;
            }
        }
        function Gi(e) {
            if (e !== Ri) return !1;
            if (!F) return Wi(e), F = !0, !1;
            var t = e.tag, n;
            if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== `form` && n !== `button`) || Ud(e.type, e.memoizedProps)), n = !n), n && P && Hi(e), Wi(e), t === 13) {
                if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
                P = uf(e);
            } else if (t === 31) {
                if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
                P = uf(e);
            } else t === 27 ? (t = P, Zd(e.type) ? (e = lf, lf = null, P = e) : P = t) : P = Ri ? cf(e.stateNode.nextSibling) : null;
            return !0;
        }
        function Ki() {
            P = Ri = null, F = !1;
        }
        function qi() {
            var e = zi;
            return e !== null && (Zl === null ? Zl = e : Zl.push.apply(Zl, e), zi = null), e;
        }
        function Ji(e) {
            zi === null ? zi = [
                e
            ] : zi.push(e);
        }
        var Yi = pe(null), Xi = null, Zi = null;
        function Qi(e, t, n) {
            D(Yi, t._currentValue), t._currentValue = n;
        }
        function $i(e) {
            e._currentValue = Yi.current, E(Yi);
        }
        function ea(e, t, n) {
            for(; e !== null;){
                var r = e.alternate;
                if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
                e = e.return;
            }
        }
        function ta(e, t, n, r) {
            var i = e.child;
            for(i !== null && (i.return = e); i !== null;){
                var o = i.dependencies;
                if (o !== null) {
                    var s = i.child;
                    o = o.firstContext;
                    a: for(; o !== null;){
                        var c = o;
                        o = i;
                        for(var l = 0; l < t.length; l++)if (c.context === t[l]) {
                            o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ea(o.return, n, e), r || (s = null);
                            break a;
                        }
                        o = c.next;
                    }
                } else if (i.tag === 18) {
                    if (s = i.return, s === null) throw Error(a(341));
                    s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ea(s, n, e), s = null;
                } else s = i.child;
                if (s !== null) s.return = i;
                else for(s = i; s !== null;){
                    if (s === e) {
                        s = null;
                        break;
                    }
                    if (i = s.sibling, i !== null) {
                        i.return = s.return, s = i;
                        break;
                    }
                    s = s.return;
                }
                i = s;
            }
        }
        function na(e, t, n, r) {
            e = null;
            for(var i = t, o = !1; i !== null;){
                if (!o) {
                    if (i.flags & 524288) o = !0;
                    else if (i.flags & 262144) break;
                }
                if (i.tag === 10) {
                    var s = i.alternate;
                    if (s === null) throw Error(a(387));
                    if (s = s.memoizedProps, s !== null) {
                        var c = i.type;
                        Dr(i.pendingProps.value, s.value) || (e === null ? e = [
                            c
                        ] : e.push(c));
                    }
                } else if (i === _e.current) {
                    if (s = i.alternate, s === null) throw Error(a(387));
                    s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [
                        Qf
                    ] : e.push(Qf));
                }
                i = i.return;
            }
            e !== null && ta(t, e, n, r), t.flags |= 262144;
        }
        function ra(e) {
            for(e = e.firstContext; e !== null;){
                if (!Dr(e.context._currentValue, e.memoizedValue)) return !0;
                e = e.next;
            }
            return !1;
        }
        function ia(e) {
            Xi = e, Zi = null, e = e.dependencies, e !== null && (e.firstContext = null);
        }
        function aa(e) {
            return sa(Xi, e);
        }
        function oa(e, t) {
            return Xi === null && ia(e), sa(e, t);
        }
        function sa(e, t) {
            var n = t._currentValue;
            if (t = {
                context: t,
                memoizedValue: n,
                next: null
            }, Zi === null) {
                if (e === null) throw Error(a(308));
                Zi = t, e.dependencies = {
                    lanes: 0,
                    firstContext: t
                }, e.flags |= 524288;
            } else Zi = Zi.next = t;
            return n;
        }
        var ca = typeof AbortController < `u` ? AbortController : function() {
            var e = [], t = this.signal = {
                aborted: !1,
                addEventListener: function(t, n) {
                    e.push(n);
                }
            };
            this.abort = function() {
                t.aborted = !0, e.forEach(function(e) {
                    return e();
                });
            };
        }, la = t.unstable_scheduleCallback, ua = t.unstable_NormalPriority, I = {
            $$typeof: x,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };
        function da() {
            return {
                controller: new ca,
                data: new Map,
                refCount: 0
            };
        }
        function fa(e) {
            e.refCount--, e.refCount === 0 && la(ua, function() {
                e.controller.abort();
            });
        }
        var pa = null, ma = 0, ha = 0, ga = null;
        function _a(e, t) {
            if (pa === null) {
                var n = pa = [];
                ma = 0, ha = dd(), ga = {
                    status: `pending`,
                    value: void 0,
                    then: function(e) {
                        n.push(e);
                    }
                };
            }
            return ma++, t.then(va, va), t;
        }
        function va() {
            if (--ma === 0 && pa !== null) {
                ga !== null && (ga.status = `fulfilled`);
                var e = pa;
                pa = null, ha = 0, ga = null;
                for(var t = 0; t < e.length; t++)(0, e[t])();
            }
        }
        function ya(e, t) {
            var n = [], r = {
                status: `pending`,
                value: null,
                reason: null,
                then: function(e) {
                    n.push(e);
                }
            };
            return e.then(function() {
                r.status = `fulfilled`, r.value = t;
                for(var e = 0; e < n.length; e++)(0, n[e])(t);
            }, function(e) {
                for(r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)(0, n[e])(void 0);
            }), r;
        }
        var ba = w.S;
        w.S = function(e, t) {
            eu = Ne(), typeof t == `object` && t && typeof t.then == `function` && _a(e, t), ba !== null && ba(e, t);
        };
        var xa = pe(null);
        function Sa() {
            var e = xa.current;
            return e === null ? K.pooledCache : e;
        }
        function Ca(e, t) {
            t === null ? D(xa, xa.current) : D(xa, t.pool);
        }
        function wa() {
            var e = Sa();
            return e === null ? null : {
                parent: I._currentValue,
                pool: e
            };
        }
        var Ta = Error(a(460)), Ea = Error(a(474)), Da = Error(a(542)), Oa = {
            then: function() {}
        };
        function ka(e) {
            return e = e.status, e === `fulfilled` || e === `rejected`;
        }
        function Aa(e, t, n) {
            switch(n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(an, an), t = n), t.status){
                case `fulfilled`:
                    return t.value;
                case `rejected`:
                    throw e = t.reason, Pa(e), e;
                default:
                    if (typeof t.status == `string`) t.then(an, an);
                    else {
                        if (e = K, e !== null && 100 < e.shellSuspendCounter) throw Error(a(482));
                        e = t, e.status = `pending`, e.then(function(e) {
                            if (t.status === `pending`) {
                                var n = t;
                                n.status = `fulfilled`, n.value = e;
                            }
                        }, function(e) {
                            if (t.status === `pending`) {
                                var n = t;
                                n.status = `rejected`, n.reason = e;
                            }
                        });
                    }
                    switch(t.status){
                        case `fulfilled`:
                            return t.value;
                        case `rejected`:
                            throw e = t.reason, Pa(e), e;
                    }
                    throw Ma = t, Ta;
            }
        }
        function ja(e) {
            try {
                var t = e._init;
                return t(e._payload);
            } catch (e) {
                throw typeof e == `object` && e && typeof e.then == `function` ? (Ma = e, Ta) : e;
            }
        }
        var Ma = null;
        function Na() {
            if (Ma === null) throw Error(a(459));
            var e = Ma;
            return Ma = null, e;
        }
        function Pa(e) {
            if (e === Ta || e === Da) throw Error(a(483));
        }
        var Fa = null, Ia = 0;
        function La(e) {
            var t = Ia;
            return Ia += 1, Fa === null && (Fa = []), Aa(Fa, e, t);
        }
        function Ra(e, t) {
            t = t.props.ref, e.ref = t === void 0 ? null : t;
        }
        function za(e, t) {
            throw t.$$typeof === m ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(a(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e)));
        }
        function Ba(e) {
            function t(t, n) {
                if (e) {
                    var r = t.deletions;
                    r === null ? (t.deletions = [
                        n
                    ], t.flags |= 16) : r.push(n);
                }
            }
            function n(n, r) {
                if (!e) return null;
                for(; r !== null;)t(n, r), r = r.sibling;
                return null;
            }
            function r(e) {
                for(var t = new Map; e !== null;)e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
                return t;
            }
            function i(e, t) {
                return e = hi(e, t), e.index = 0, e.sibling = null, e;
            }
            function o(t, n, r) {
                return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
            }
            function s(t) {
                return e && t.alternate === null && (t.flags |= 67108866), t;
            }
            function c(e, t, n, r) {
                return t === null || t.tag !== 6 ? (t = yi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
            }
            function l(e, t, n, r) {
                var a = n.type;
                return a === _ ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == `object` && a && a.$$typeof === ne && ja(a) === t.type) ? (t = i(t, n.props), Ra(t, n), t.return = e, t) : (t = _i(n.type, n.key, n.props, null, e.mode, r), Ra(t, n), t.return = e, t);
            }
            function u(e, t, n, r) {
                return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = xi(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
            }
            function d(e, t, n, r, a) {
                return t === null || t.tag !== 7 ? (t = vi(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
            }
            function f(e, t, n) {
                if (typeof t == `string` && t !== `` || typeof t == `number` || typeof t == `bigint`) return t = yi(`` + t, e.mode, n), t.return = e, t;
                if (typeof t == `object` && t) {
                    switch(t.$$typeof){
                        case h:
                            return n = _i(t.type, t.key, t.props, null, e.mode, n), Ra(n, t), n.return = e, n;
                        case g:
                            return t = xi(t, e.mode, n), t.return = e, t;
                        case ne:
                            return t = ja(t), f(e, t, n);
                    }
                    if (le(t) || oe(t)) return t = vi(t, e.mode, n, null), t.return = e, t;
                    if (typeof t.then == `function`) return f(e, La(t), n);
                    if (t.$$typeof === x) return f(e, oa(e, t), n);
                    za(e, t);
                }
                return null;
            }
            function p(e, t, n, r) {
                var i = t === null ? null : t.key;
                if (typeof n == `string` && n !== `` || typeof n == `number` || typeof n == `bigint`) return i === null ? c(e, t, `` + n, r) : null;
                if (typeof n == `object` && n) {
                    switch(n.$$typeof){
                        case h:
                            return n.key === i ? l(e, t, n, r) : null;
                        case g:
                            return n.key === i ? u(e, t, n, r) : null;
                        case ne:
                            return n = ja(n), p(e, t, n, r);
                    }
                    if (le(n) || oe(n)) return i === null ? d(e, t, n, r, null) : null;
                    if (typeof n.then == `function`) return p(e, t, La(n), r);
                    if (n.$$typeof === x) return p(e, t, oa(e, n), r);
                    za(e, n);
                }
                return null;
            }
            function m(e, t, n, r, i) {
                if (typeof r == `string` && r !== `` || typeof r == `number` || typeof r == `bigint`) return e = e.get(n) || null, c(t, e, `` + r, i);
                if (typeof r == `object` && r) {
                    switch(r.$$typeof){
                        case h:
                            return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
                        case g:
                            return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
                        case ne:
                            return r = ja(r), m(e, t, n, r, i);
                    }
                    if (le(r) || oe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
                    if (typeof r.then == `function`) return m(e, t, n, La(r), i);
                    if (r.$$typeof === x) return m(e, t, n, oa(t, r), i);
                    za(t, r);
                }
                return null;
            }
            function v(i, a, s, c) {
                for(var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++){
                    d.index > h ? (g = d, d = null) : g = d.sibling;
                    var _ = p(i, d, s[h], c);
                    if (_ === null) {
                        d === null && (d = g);
                        break;
                    }
                    e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
                }
                if (h === s.length) return n(i, d), F && Ni(i, h), l;
                if (d === null) {
                    for(; h < s.length; h++)d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
                    return F && Ni(i, h), l;
                }
                for(d = r(d); h < s.length; h++)g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
                return e && d.forEach(function(e) {
                    return t(i, e);
                }), F && Ni(i, h), l;
            }
            function y(i, s, c, l) {
                if (c == null) throw Error(a(151));
                for(var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()){
                    h.index > g ? (_ = h, h = null) : _ = h.sibling;
                    var y = p(i, h, v.value, l);
                    if (y === null) {
                        h === null && (h = _);
                        break;
                    }
                    e && h && y.alternate === null && t(i, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
                }
                if (v.done) return n(i, h), F && Ni(i, g), u;
                if (h === null) {
                    for(; !v.done; g++, v = c.next())v = f(i, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
                    return F && Ni(i, g), u;
                }
                for(h = r(h); !v.done; g++, v = c.next())v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
                return e && h.forEach(function(e) {
                    return t(i, e);
                }), F && Ni(i, g), u;
            }
            function b(e, r, o, c) {
                if (typeof o == `object` && o && o.type === _ && o.key === null && (o = o.props.children), typeof o == `object` && o) {
                    switch(o.$$typeof){
                        case h:
                            a: {
                                for(var l = o.key; r !== null;){
                                    if (r.key === l) {
                                        if (l = o.type, l === _) {
                                            if (r.tag === 7) {
                                                n(e, r.sibling), c = i(r, o.props.children), c.return = e, e = c;
                                                break a;
                                            }
                                        } else if (r.elementType === l || typeof l == `object` && l && l.$$typeof === ne && ja(l) === r.type) {
                                            n(e, r.sibling), c = i(r, o.props), Ra(c, o), c.return = e, e = c;
                                            break a;
                                        }
                                        n(e, r);
                                        break;
                                    } else t(e, r);
                                    r = r.sibling;
                                }
                                o.type === _ ? (c = vi(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = _i(o.type, o.key, o.props, null, e.mode, c), Ra(c, o), c.return = e, e = c);
                            }
                            return s(e);
                        case g:
                            a: {
                                for(l = o.key; r !== null;){
                                    if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
                                        n(e, r.sibling), c = i(r, o.children || []), c.return = e, e = c;
                                        break a;
                                    } else {
                                        n(e, r);
                                        break;
                                    }
                                    else t(e, r);
                                    r = r.sibling;
                                }
                                c = xi(o, e.mode, c), c.return = e, e = c;
                            }
                            return s(e);
                        case ne:
                            return o = ja(o), b(e, r, o, c);
                    }
                    if (le(o)) return v(e, r, o, c);
                    if (oe(o)) {
                        if (l = oe(o), typeof l != `function`) throw Error(a(150));
                        return o = l.call(o), y(e, r, o, c);
                    }
                    if (typeof o.then == `function`) return b(e, r, La(o), c);
                    if (o.$$typeof === x) return b(e, r, oa(e, o), c);
                    za(e, o);
                }
                return typeof o == `string` && o !== `` || typeof o == `number` || typeof o == `bigint` ? (o = `` + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, o), c.return = e, e = c) : (n(e, r), c = yi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
            }
            return function(e, t, n, r) {
                try {
                    Ia = 0;
                    var i = b(e, t, n, r);
                    return Fa = null, i;
                } catch (t) {
                    if (t === Ta || t === Da) throw t;
                    var a = pi(29, t, null, e.mode);
                    return a.lanes = r, a.return = e, a;
                }
            };
        }
        var Va = Ba(!0), Ha = Ba(!1), Ua = !1;
        function Wa(e) {
            e.updateQueue = {
                baseState: e.memoizedState,
                firstBaseUpdate: null,
                lastBaseUpdate: null,
                shared: {
                    pending: null,
                    lanes: 0,
                    hiddenCallbacks: null
                },
                callbacks: null
            };
        }
        function Ga(e, t) {
            e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
                baseState: e.baseState,
                firstBaseUpdate: e.firstBaseUpdate,
                lastBaseUpdate: e.lastBaseUpdate,
                shared: e.shared,
                callbacks: null
            });
        }
        function Ka(e) {
            return {
                lane: e,
                tag: 0,
                payload: null,
                callback: null,
                next: null
            };
        }
        function qa(e, t, n) {
            var r = e.updateQueue;
            if (r === null) return null;
            if (r = r.shared, G & 2) {
                var i = r.pending;
                return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ui(e), li(e, null, n), t;
            }
            return oi(e, r, t, n), ui(e);
        }
        function Ja(e, t, n) {
            if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
                var r = t.lanes;
                r &= e.pendingLanes, n |= r, t.lanes = n, at(e, n);
            }
        }
        function Ya(e, t) {
            var n = e.updateQueue, r = e.alternate;
            if (r !== null && (r = r.updateQueue, n === r)) {
                var i = null, a = null;
                if (n = n.firstBaseUpdate, n !== null) {
                    do {
                        var o = {
                            lane: n.lane,
                            tag: n.tag,
                            payload: n.payload,
                            callback: null,
                            next: null
                        };
                        a === null ? i = a = o : a = a.next = o, n = n.next;
                    }while (n !== null);
                    a === null ? i = a = t : a = a.next = t;
                } else i = a = t;
                n = {
                    baseState: r.baseState,
                    firstBaseUpdate: i,
                    lastBaseUpdate: a,
                    shared: r.shared,
                    callbacks: r.callbacks
                }, e.updateQueue = n;
                return;
            }
            e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
        }
        var Xa = !1;
        function Za() {
            if (Xa) {
                var e = ga;
                if (e !== null) throw e;
            }
        }
        function Qa(e, t, n, r) {
            Xa = !1;
            var i = e.updateQueue;
            Ua = !1;
            var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
            if (s !== null) {
                i.shared.pending = null;
                var c = s, l = c.next;
                c.next = null, o === null ? a = l : o.next = l, o = c;
                var u = e.alternate;
                u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
            }
            if (a !== null) {
                var d = i.baseState;
                o = 0, u = l = c = null, s = a;
                do {
                    var f = s.lane & -536870913, m = f !== s.lane;
                    if (m ? (J & f) === f : (r & f) === f) {
                        f !== 0 && f === ha && (Xa = !0), u !== null && (u = u.next = {
                            lane: 0,
                            tag: s.tag,
                            payload: s.payload,
                            callback: null,
                            next: null
                        });
                        a: {
                            var h = e, g = s;
                            f = t;
                            var _ = n;
                            switch(g.tag){
                                case 1:
                                    if (h = g.payload, typeof h == `function`) {
                                        d = h.call(_, d, f);
                                        break a;
                                    }
                                    d = h;
                                    break a;
                                case 3:
                                    h.flags = h.flags & -65537 | 128;
                                case 0:
                                    if (h = g.payload, f = typeof h == `function` ? h.call(_, d, f) : h, f == null) break a;
                                    d = p({}, d, f);
                                    break a;
                                case 2:
                                    Ua = !0;
                            }
                        }
                        f = s.callback, f !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [
                            f
                        ] : m.push(f));
                    } else m = {
                        lane: f,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    }, u === null ? (l = u = m, c = d) : u = u.next = m, o |= f;
                    if (s = s.next, s === null) {
                        if (s = i.shared.pending, s === null) break;
                        m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
                    }
                }while (1);
                u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Gl |= o, e.lanes = o, e.memoizedState = d;
            }
        }
        function $a(e, t) {
            if (typeof e != `function`) throw Error(a(191, e));
            e.call(t);
        }
        function eo(e, t) {
            var n = e.callbacks;
            if (n !== null) for(e.callbacks = null, e = 0; e < n.length; e++)$a(n[e], t);
        }
        var to = pe(null), no = pe(0);
        function ro(e, t) {
            e = Wl, D(no, e), D(to, t), Wl = e | t.baseLanes;
        }
        function io() {
            D(no, Wl), D(to, to.current);
        }
        function ao() {
            Wl = no.current, E(to), E(no);
        }
        var oo = pe(null), so = null;
        function co(e) {
            var t = e.alternate;
            D(L, L.current & 1), D(oo, e), so === null && (t === null || to.current !== null || t.memoizedState !== null) && (so = e);
        }
        function lo(e) {
            D(L, L.current), D(oo, e), so === null && (so = e);
        }
        function uo(e) {
            e.tag === 22 ? (D(L, L.current), D(oo, e), so === null && (so = e)) : fo(e);
        }
        function fo() {
            D(L, L.current), D(oo, oo.current);
        }
        function po(e) {
            E(oo), so === e && (so = null), E(L);
        }
        var L = pe(0);
        function mo(e) {
            for(var t = e; t !== null;){
                if (t.tag === 13) {
                    var n = t.memoizedState;
                    if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
                } else if (t.tag === 19 && (t.memoizedProps.revealOrder === `forwards` || t.memoizedProps.revealOrder === `backwards` || t.memoizedProps.revealOrder === `unstable_legacy-backwards` || t.memoizedProps.revealOrder === `together`)) {
                    if (t.flags & 128) return t;
                } else if (t.child !== null) {
                    t.child.return = t, t = t.child;
                    continue;
                }
                if (t === e) break;
                for(; t.sibling === null;){
                    if (t.return === null || t.return === e) return null;
                    t = t.return;
                }
                t.sibling.return = t.return, t = t.sibling;
            }
            return null;
        }
        var ho = 0, R = null, z = null, B = null, go = !1, _o = !1, vo = !1, yo = 0, bo = 0, xo = null, So = 0;
        function V() {
            throw Error(a(321));
        }
        function Co(e, t) {
            if (t === null) return !1;
            for(var n = 0; n < t.length && n < e.length; n++)if (!Dr(e[n], t[n])) return !1;
            return !0;
        }
        function wo(e, t, n, r, i, a) {
            return ho = a, R = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, w.H = e === null || e.memoizedState === null ? Bs : Vs, vo = !1, a = n(r, i), vo = !1, _o && (a = Eo(t, n, r, i)), To(e), a;
        }
        function To(e) {
            w.H = zs;
            var t = z !== null && z.next !== null;
            if (ho = 0, B = z = R = null, go = !1, bo = 0, xo = null, t) throw Error(a(300));
            e === null || ic || (e = e.dependencies, e !== null && ra(e) && (ic = !0));
        }
        function Eo(e, t, n, r) {
            R = e;
            var i = 0;
            do {
                if (_o && (xo = null), bo = 0, _o = !1, 25 <= i) throw Error(a(301));
                if (i += 1, B = z = null, e.updateQueue != null) {
                    var o = e.updateQueue;
                    o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
                }
                w.H = Hs, o = t(n, r);
            }while (_o);
            return o;
        }
        function Do() {
            var e = w.H, t = e.useState()[0];
            return t = typeof t.then == `function` ? No(t) : t, e = e.useState()[0], (z === null ? null : z.memoizedState) !== e && (R.flags |= 1024), t;
        }
        function Oo() {
            var e = yo !== 0;
            return yo = 0, e;
        }
        function ko(e, t, n) {
            t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
        }
        function Ao(e) {
            if (go) {
                for(e = e.memoizedState; e !== null;){
                    var t = e.queue;
                    t !== null && (t.pending = null), e = e.next;
                }
                go = !1;
            }
            ho = 0, B = z = R = null, _o = !1, bo = yo = 0, xo = null;
        }
        function jo() {
            var e = {
                memoizedState: null,
                baseState: null,
                baseQueue: null,
                queue: null,
                next: null
            };
            return B === null ? R.memoizedState = B = e : B = B.next = e, B;
        }
        function H() {
            if (z === null) {
                var e = R.alternate;
                e = e === null ? null : e.memoizedState;
            } else e = z.next;
            var t = B === null ? R.memoizedState : B.next;
            if (t !== null) B = t, z = e;
            else {
                if (e === null) throw R.alternate === null ? Error(a(467)) : Error(a(310));
                z = e, e = {
                    memoizedState: z.memoizedState,
                    baseState: z.baseState,
                    baseQueue: z.baseQueue,
                    queue: z.queue,
                    next: null
                }, B === null ? R.memoizedState = B = e : B = B.next = e;
            }
            return B;
        }
        function Mo() {
            return {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null
            };
        }
        function No(e) {
            var t = bo;
            return bo += 1, xo === null && (xo = []), e = Aa(xo, e, t), t = R, (B === null ? t.memoizedState : B.next) === null && (t = t.alternate, w.H = t === null || t.memoizedState === null ? Bs : Vs), e;
        }
        function Po(e) {
            if (typeof e == `object` && e) {
                if (typeof e.then == `function`) return No(e);
                if (e.$$typeof === x) return aa(e);
            }
            throw Error(a(438, String(e)));
        }
        function Fo(e) {
            var t = null, n = R.updateQueue;
            if (n !== null && (t = n.memoCache), t == null) {
                var r = R.alternate;
                r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
                    data: r.data.map(function(e) {
                        return e.slice();
                    }),
                    index: 0
                })));
            }
            if (t ??= {
                data: [],
                index: 0
            }, n === null && (n = Mo(), R.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for(n = t.data[t.index] = Array(e), r = 0; r < e; r++)n[r] = ie;
            return t.index++, n;
        }
        function Io(e, t) {
            return typeof t == `function` ? t(e) : t;
        }
        function Lo(e) {
            return Ro(H(), z, e);
        }
        function Ro(e, t, n) {
            var r = e.queue;
            if (r === null) throw Error(a(311));
            r.lastRenderedReducer = n;
            var i = e.baseQueue, o = r.pending;
            if (o !== null) {
                if (i !== null) {
                    var s = i.next;
                    i.next = o.next, o.next = s;
                }
                t.baseQueue = i = o, r.pending = null;
            }
            if (o = e.baseState, i === null) e.memoizedState = o;
            else {
                t = i.next;
                var c = s = null, l = null, u = t, d = !1;
                do {
                    var f = u.lane & -536870913;
                    if (f === u.lane ? (ho & f) === f : (J & f) === f) {
                        var p = u.revertLane;
                        if (p === 0) l !== null && (l = l.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: u.action,
                            hasEagerState: u.hasEagerState,
                            eagerState: u.eagerState,
                            next: null
                        }), f === ha && (d = !0);
                        else if ((ho & p) === p) {
                            u = u.next, p === ha && (d = !0);
                            continue;
                        } else f = {
                            lane: 0,
                            revertLane: u.revertLane,
                            gesture: null,
                            action: u.action,
                            hasEagerState: u.hasEagerState,
                            eagerState: u.eagerState,
                            next: null
                        }, l === null ? (c = l = f, s = o) : l = l.next = f, R.lanes |= p, Gl |= p;
                        f = u.action, vo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
                    } else p = {
                        lane: f,
                        revertLane: u.revertLane,
                        gesture: u.gesture,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    }, l === null ? (c = l = p, s = o) : l = l.next = p, R.lanes |= f, Gl |= f;
                    u = u.next;
                }while (u !== null && u !== t);
                if (l === null ? s = o : l.next = c, !Dr(o, e.memoizedState) && (ic = !0, d && (n = ga, n !== null))) throw n;
                e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
            }
            return i === null && (r.lanes = 0), [
                e.memoizedState,
                r.dispatch
            ];
        }
        function zo(e) {
            var t = H(), n = t.queue;
            if (n === null) throw Error(a(311));
            n.lastRenderedReducer = e;
            var r = n.dispatch, i = n.pending, o = t.memoizedState;
            if (i !== null) {
                n.pending = null;
                var s = i = i.next;
                do o = e(o, s.action), s = s.next;
                while (s !== i);
                Dr(o, t.memoizedState) || (ic = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
            }
            return [
                o,
                r
            ];
        }
        function Bo(e, t, n) {
            var r = R, i = H(), o = F;
            if (o) {
                if (n === void 0) throw Error(a(407));
                n = n();
            } else n = t();
            var s = !Dr((z || i).memoizedState, n);
            if (s && (i.memoizedState = n, ic = !0), i = i.queue, ds(Uo.bind(null, r, i, e), [
                e
            ]), i.getSnapshot !== t || s || B !== null && B.memoizedState.tag & 1) {
                if (r.flags |= 2048, os(9, {
                    destroy: void 0
                }, Ho.bind(null, r, i, n, t), null), K === null) throw Error(a(349));
                o || ho & 127 || Vo(r, t, n);
            }
            return n;
        }
        function Vo(e, t, n) {
            e.flags |= 16384, e = {
                getSnapshot: t,
                value: n
            }, t = R.updateQueue, t === null ? (t = Mo(), R.updateQueue = t, t.stores = [
                e
            ]) : (n = t.stores, n === null ? t.stores = [
                e
            ] : n.push(e));
        }
        function Ho(e, t, n, r) {
            t.value = n, t.getSnapshot = r, Wo(t) && Go(e);
        }
        function Uo(e, t, n) {
            return n(function() {
                Wo(t) && Go(e);
            });
        }
        function Wo(e) {
            var t = e.getSnapshot;
            e = e.value;
            try {
                var n = t();
                return !Dr(e, n);
            } catch  {
                return !0;
            }
        }
        function Go(e) {
            var t = ci(e, 2);
            t !== null && hu(t, e, 2);
        }
        function Ko(e) {
            var t = jo();
            if (typeof e == `function`) {
                var n = e;
                if (e = n(), vo) {
                    M(!0);
                    try {
                        n();
                    } finally{
                        M(!1);
                    }
                }
            }
            return t.memoizedState = t.baseState = e, t.queue = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Io,
                lastRenderedState: e
            }, t;
        }
        function qo(e, t, n, r) {
            return e.baseState = n, Ro(e, z, typeof r == `function` ? r : Io);
        }
        function Jo(e, t, n, r, i) {
            if (Is(e)) throw Error(a(485));
            if (e = t.action, e !== null) {
                var o = {
                    payload: i,
                    action: e,
                    next: null,
                    isTransition: !0,
                    status: `pending`,
                    value: null,
                    reason: null,
                    listeners: [],
                    then: function(e) {
                        o.listeners.push(e);
                    }
                };
                w.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Yo(t, o)) : (o.next = n.next, t.pending = n.next = o);
            }
        }
        function Yo(e, t) {
            var n = t.action, r = t.payload, i = e.state;
            if (t.isTransition) {
                var a = w.T, o = {};
                w.T = o;
                try {
                    var s = n(i, r), c = w.S;
                    c !== null && c(o, s), Xo(e, t, s);
                } catch (n) {
                    Qo(e, t, n);
                } finally{
                    a !== null && o.types !== null && (a.types = o.types), w.T = a;
                }
            } else try {
                a = n(i, r), Xo(e, t, a);
            } catch (n) {
                Qo(e, t, n);
            }
        }
        function Xo(e, t, n) {
            typeof n == `object` && n && typeof n.then == `function` ? n.then(function(n) {
                Zo(e, t, n);
            }, function(n) {
                return Qo(e, t, n);
            }) : Zo(e, t, n);
        }
        function Zo(e, t, n) {
            t.status = `fulfilled`, t.value = n, $o(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Yo(e, n)));
        }
        function Qo(e, t, n) {
            var r = e.pending;
            if (e.pending = null, r !== null) {
                r = r.next;
                do t.status = `rejected`, t.reason = n, $o(t), t = t.next;
                while (t !== r);
            }
            e.action = null;
        }
        function $o(e) {
            e = e.listeners;
            for(var t = 0; t < e.length; t++)(0, e[t])();
        }
        function es(e, t) {
            return t;
        }
        function ts(e, t) {
            if (F) {
                var n = K.formState;
                if (n !== null) {
                    a: {
                        var r = R;
                        if (F) {
                            if (P) {
                                b: {
                                    for(var i = P, a = Bi; i.nodeType !== 8;){
                                        if (!a) {
                                            i = null;
                                            break b;
                                        }
                                        if (i = cf(i.nextSibling), i === null) {
                                            i = null;
                                            break b;
                                        }
                                    }
                                    a = i.data, i = a === `F!` || a === `F` ? i : null;
                                }
                                if (i) {
                                    P = cf(i.nextSibling), r = i.data === `F!`;
                                    break a;
                                }
                            }
                            Hi(r);
                        }
                        r = !1;
                    }
                    r && (t = n[0]);
                }
            }
            return n = jo(), n.memoizedState = n.baseState = t, r = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: es,
                lastRenderedState: t
            }, n.queue = r, n = Ns.bind(null, R, r), r.dispatch = n, r = Ko(!1), a = Fs.bind(null, R, !1, r.queue), r = jo(), i = {
                state: t,
                dispatch: null,
                action: e,
                pending: null
            }, r.queue = i, n = Jo.bind(null, R, i, a, n), i.dispatch = n, r.memoizedState = e, [
                t,
                n,
                !1
            ];
        }
        function ns(e) {
            return rs(H(), z, e);
        }
        function rs(e, t, n) {
            if (t = Ro(e, t, es)[0], e = Lo(Io)[0], typeof t == `object` && t && typeof t.then == `function`) try {
                var r = No(t);
            } catch (e) {
                throw e === Ta ? Da : e;
            }
            else r = t;
            t = H();
            var i = t.queue, a = i.dispatch;
            return n !== t.memoizedState && (R.flags |= 2048, os(9, {
                destroy: void 0
            }, is.bind(null, i, n), null)), [
                r,
                a,
                e
            ];
        }
        function is(e, t) {
            e.action = t;
        }
        function as(e) {
            var t = H(), n = z;
            if (n !== null) return rs(t, n, e);
            H(), t = t.memoizedState, n = H();
            var r = n.queue.dispatch;
            return n.memoizedState = e, [
                t,
                r,
                !1
            ];
        }
        function os(e, t, n, r) {
            return e = {
                tag: e,
                create: n,
                deps: r,
                inst: t,
                next: null
            }, t = R.updateQueue, t === null && (t = Mo(), R.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
        }
        function ss() {
            return H().memoizedState;
        }
        function cs(e, t, n, r) {
            var i = jo();
            R.flags |= e, i.memoizedState = os(1 | t, {
                destroy: void 0
            }, n, r === void 0 ? null : r);
        }
        function ls(e, t, n, r) {
            var i = H();
            r = r === void 0 ? null : r;
            var a = i.memoizedState.inst;
            z !== null && r !== null && Co(r, z.memoizedState.deps) ? i.memoizedState = os(t, a, n, r) : (R.flags |= e, i.memoizedState = os(1 | t, a, n, r));
        }
        function us(e, t) {
            cs(8390656, 8, e, t);
        }
        function ds(e, t) {
            ls(2048, 8, e, t);
        }
        function fs(e) {
            R.flags |= 4;
            var t = R.updateQueue;
            if (t === null) t = Mo(), R.updateQueue = t, t.events = [
                e
            ];
            else {
                var n = t.events;
                n === null ? t.events = [
                    e
                ] : n.push(e);
            }
        }
        function ps(e) {
            var t = H().memoizedState;
            return fs({
                ref: t,
                nextImpl: e
            }), function() {
                if (G & 2) throw Error(a(440));
                return t.impl.apply(void 0, arguments);
            };
        }
        function ms(e, t) {
            return ls(4, 2, e, t);
        }
        function hs(e, t) {
            return ls(4, 4, e, t);
        }
        function gs(e, t) {
            if (typeof t == `function`) {
                e = e();
                var n = t(e);
                return function() {
                    typeof n == `function` ? n() : t(null);
                };
            }
            if (t != null) return e = e(), t.current = e, function() {
                t.current = null;
            };
        }
        function _s(e, t, n) {
            n = n == null ? null : n.concat([
                e
            ]), ls(4, 4, gs.bind(null, t, e), n);
        }
        function vs() {}
        function ys(e, t) {
            var n = H();
            t = t === void 0 ? null : t;
            var r = n.memoizedState;
            return t !== null && Co(t, r[1]) ? r[0] : (n.memoizedState = [
                e,
                t
            ], e);
        }
        function bs(e, t) {
            var n = H();
            t = t === void 0 ? null : t;
            var r = n.memoizedState;
            if (t !== null && Co(t, r[1])) return r[0];
            if (r = e(), vo) {
                M(!0);
                try {
                    e();
                } finally{
                    M(!1);
                }
            }
            return n.memoizedState = [
                r,
                t
            ], r;
        }
        function xs(e, t, n) {
            return n === void 0 || ho & 1073741824 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = mu(), R.lanes |= e, Gl |= e, n);
        }
        function Ss(e, t, n, r) {
            return Dr(n, t) ? n : to.current === null ? !(ho & 42) || ho & 1073741824 && !(J & 261930) ? (ic = !0, e.memoizedState = n) : (e = mu(), R.lanes |= e, Gl |= e, t) : (e = xs(e, n, r), Dr(e, t) || (ic = !0), e);
        }
        function Cs(e, t, n, r, i) {
            var a = T.p;
            T.p = a !== 0 && 8 > a ? a : 8;
            var o = w.T, s = {};
            w.T = s, Fs(e, !1, t, n);
            try {
                var c = i(), l = w.S;
                l !== null && l(s, c), typeof c == `object` && c && typeof c.then == `function` ? Ps(e, t, ya(c, r), pu(e)) : Ps(e, t, r, pu(e));
            } catch (n) {
                Ps(e, t, {
                    then: function() {},
                    status: `rejected`,
                    reason: n
                }, pu());
            } finally{
                T.p = a, o !== null && s.types !== null && (o.types = s.types), w.T = o;
            }
        }
        function ws() {}
        function Ts(e, t, n, r) {
            if (e.tag !== 5) throw Error(a(476));
            var i = Es(e).queue;
            Cs(e, i, t, ue, n === null ? ws : function() {
                return Ds(e), n(r);
            });
        }
        function Es(e) {
            var t = e.memoizedState;
            if (t !== null) return t;
            t = {
                memoizedState: ue,
                baseState: ue,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Io,
                    lastRenderedState: ue
                },
                next: null
            };
            var n = {};
            return t.next = {
                memoizedState: n,
                baseState: n,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Io,
                    lastRenderedState: n
                },
                next: null
            }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
        }
        function Ds(e) {
            var t = Es(e);
            t.next === null && (t = e.alternate.memoizedState), Ps(e, t.next.queue, {}, pu());
        }
        function Os() {
            return aa(Qf);
        }
        function ks() {
            return H().memoizedState;
        }
        function As() {
            return H().memoizedState;
        }
        function js(e) {
            for(var t = e.return; t !== null;){
                switch(t.tag){
                    case 24:
                    case 3:
                        var n = pu();
                        e = Ka(n);
                        var r = qa(t, e, n);
                        r !== null && (hu(r, t, n), Ja(r, t, n)), t = {
                            cache: da()
                        }, e.payload = t;
                        return;
                }
                t = t.return;
            }
        }
        function Ms(e, t, n) {
            var r = pu();
            n = {
                lane: r,
                revertLane: 0,
                gesture: null,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Is(e) ? Ls(t, n) : (n = si(e, t, n, r), n !== null && (hu(n, e, r), Rs(n, t, r)));
        }
        function Ns(e, t, n) {
            Ps(e, t, n, pu());
        }
        function Ps(e, t, n, r) {
            var i = {
                lane: r,
                revertLane: 0,
                gesture: null,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            };
            if (Is(e)) Ls(t, i);
            else {
                var a = e.alternate;
                if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
                    var o = t.lastRenderedState, s = a(o, n);
                    if (i.hasEagerState = !0, i.eagerState = s, Dr(s, o)) return oi(e, t, i, 0), K === null && ai(), !1;
                } catch  {}
                if (n = si(e, t, i, r), n !== null) return hu(n, e, r), Rs(n, t, r), !0;
            }
            return !1;
        }
        function Fs(e, t, n, r) {
            if (r = {
                lane: 2,
                revertLane: dd(),
                gesture: null,
                action: r,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Is(e)) {
                if (t) throw Error(a(479));
            } else t = si(e, n, r, 2), t !== null && hu(t, e, 2);
        }
        function Is(e) {
            var t = e.alternate;
            return e === R || t !== null && t === R;
        }
        function Ls(e, t) {
            _o = go = !0;
            var n = e.pending;
            n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
        }
        function Rs(e, t, n) {
            if (n & 4194048) {
                var r = t.lanes;
                r &= e.pendingLanes, n |= r, t.lanes = n, at(e, n);
            }
        }
        var zs = {
            readContext: aa,
            use: Po,
            useCallback: V,
            useContext: V,
            useEffect: V,
            useImperativeHandle: V,
            useLayoutEffect: V,
            useInsertionEffect: V,
            useMemo: V,
            useReducer: V,
            useRef: V,
            useState: V,
            useDebugValue: V,
            useDeferredValue: V,
            useTransition: V,
            useSyncExternalStore: V,
            useId: V,
            useHostTransitionStatus: V,
            useFormState: V,
            useActionState: V,
            useOptimistic: V,
            useMemoCache: V,
            useCacheRefresh: V
        };
        zs.useEffectEvent = V;
        var Bs = {
            readContext: aa,
            use: Po,
            useCallback: function(e, t) {
                return jo().memoizedState = [
                    e,
                    t === void 0 ? null : t
                ], e;
            },
            useContext: aa,
            useEffect: us,
            useImperativeHandle: function(e, t, n) {
                n = n == null ? null : n.concat([
                    e
                ]), cs(4194308, 4, gs.bind(null, t, e), n);
            },
            useLayoutEffect: function(e, t) {
                return cs(4194308, 4, e, t);
            },
            useInsertionEffect: function(e, t) {
                cs(4, 2, e, t);
            },
            useMemo: function(e, t) {
                var n = jo();
                t = t === void 0 ? null : t;
                var r = e();
                if (vo) {
                    M(!0);
                    try {
                        e();
                    } finally{
                        M(!1);
                    }
                }
                return n.memoizedState = [
                    r,
                    t
                ], r;
            },
            useReducer: function(e, t, n) {
                var r = jo();
                if (n !== void 0) {
                    var i = n(t);
                    if (vo) {
                        M(!0);
                        try {
                            n(t);
                        } finally{
                            M(!1);
                        }
                    }
                } else i = t;
                return r.memoizedState = r.baseState = i, e = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: e,
                    lastRenderedState: i
                }, r.queue = e, e = e.dispatch = Ms.bind(null, R, e), [
                    r.memoizedState,
                    e
                ];
            },
            useRef: function(e) {
                var t = jo();
                return e = {
                    current: e
                }, t.memoizedState = e;
            },
            useState: function(e) {
                e = Ko(e);
                var t = e.queue, n = Ns.bind(null, R, t);
                return t.dispatch = n, [
                    e.memoizedState,
                    n
                ];
            },
            useDebugValue: vs,
            useDeferredValue: function(e, t) {
                return xs(jo(), e, t);
            },
            useTransition: function() {
                var e = Ko(!1);
                return e = Cs.bind(null, R, e.queue, !0, !1), jo().memoizedState = e, [
                    !1,
                    e
                ];
            },
            useSyncExternalStore: function(e, t, n) {
                var r = R, i = jo();
                if (F) {
                    if (n === void 0) throw Error(a(407));
                    n = n();
                } else {
                    if (n = t(), K === null) throw Error(a(349));
                    J & 127 || Vo(r, t, n);
                }
                i.memoizedState = n;
                var o = {
                    value: n,
                    getSnapshot: t
                };
                return i.queue = o, us(Uo.bind(null, r, o, e), [
                    e
                ]), r.flags |= 2048, os(9, {
                    destroy: void 0
                }, Ho.bind(null, r, o, n, t), null), n;
            },
            useId: function() {
                var e = jo(), t = K.identifierPrefix;
                if (F) {
                    var n = Mi, r = ji;
                    n = (r & ~(1 << 32 - Ue(r) - 1)).toString(32) + n, t = `_` + t + `R_` + n, n = yo++, 0 < n && (t += `H` + n.toString(32)), t += `_`;
                } else n = So++, t = `_` + t + `r_` + n.toString(32) + `_`;
                return e.memoizedState = t;
            },
            useHostTransitionStatus: Os,
            useFormState: ts,
            useActionState: ts,
            useOptimistic: function(e) {
                var t = jo();
                t.memoizedState = t.baseState = e;
                var n = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return t.queue = n, t = Fs.bind(null, R, !0, n), n.dispatch = t, [
                    e,
                    t
                ];
            },
            useMemoCache: Fo,
            useCacheRefresh: function() {
                return jo().memoizedState = js.bind(null, R);
            },
            useEffectEvent: function(e) {
                var t = jo(), n = {
                    impl: e
                };
                return t.memoizedState = n, function() {
                    if (G & 2) throw Error(a(440));
                    return n.impl.apply(void 0, arguments);
                };
            }
        }, Vs = {
            readContext: aa,
            use: Po,
            useCallback: ys,
            useContext: aa,
            useEffect: ds,
            useImperativeHandle: _s,
            useInsertionEffect: ms,
            useLayoutEffect: hs,
            useMemo: bs,
            useReducer: Lo,
            useRef: ss,
            useState: function() {
                return Lo(Io);
            },
            useDebugValue: vs,
            useDeferredValue: function(e, t) {
                return Ss(H(), z.memoizedState, e, t);
            },
            useTransition: function() {
                var e = Lo(Io)[0], t = H().memoizedState;
                return [
                    typeof e == `boolean` ? e : No(e),
                    t
                ];
            },
            useSyncExternalStore: Bo,
            useId: ks,
            useHostTransitionStatus: Os,
            useFormState: ns,
            useActionState: ns,
            useOptimistic: function(e, t) {
                return qo(H(), z, e, t);
            },
            useMemoCache: Fo,
            useCacheRefresh: As
        };
        Vs.useEffectEvent = ps;
        var Hs = {
            readContext: aa,
            use: Po,
            useCallback: ys,
            useContext: aa,
            useEffect: ds,
            useImperativeHandle: _s,
            useInsertionEffect: ms,
            useLayoutEffect: hs,
            useMemo: bs,
            useReducer: zo,
            useRef: ss,
            useState: function() {
                return zo(Io);
            },
            useDebugValue: vs,
            useDeferredValue: function(e, t) {
                var n = H();
                return z === null ? xs(n, e, t) : Ss(n, z.memoizedState, e, t);
            },
            useTransition: function() {
                var e = zo(Io)[0], t = H().memoizedState;
                return [
                    typeof e == `boolean` ? e : No(e),
                    t
                ];
            },
            useSyncExternalStore: Bo,
            useId: ks,
            useHostTransitionStatus: Os,
            useFormState: as,
            useActionState: as,
            useOptimistic: function(e, t) {
                var n = H();
                return z === null ? (n.baseState = e, [
                    e,
                    n.queue.dispatch
                ]) : qo(n, z, e, t);
            },
            useMemoCache: Fo,
            useCacheRefresh: As
        };
        Hs.useEffectEvent = ps;
        function Us(e, t, n, r) {
            t = e.memoizedState, n = n(r, t), n = n == null ? t : p({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
        }
        var Ws = {
            enqueueSetState: function(e, t, n) {
                e = e._reactInternals;
                var r = pu(), i = Ka(r);
                i.payload = t, n != null && (i.callback = n), t = qa(e, i, r), t !== null && (hu(t, e, r), Ja(t, e, r));
            },
            enqueueReplaceState: function(e, t, n) {
                e = e._reactInternals;
                var r = pu(), i = Ka(r);
                i.tag = 1, i.payload = t, n != null && (i.callback = n), t = qa(e, i, r), t !== null && (hu(t, e, r), Ja(t, e, r));
            },
            enqueueForceUpdate: function(e, t) {
                e = e._reactInternals;
                var n = pu(), r = Ka(n);
                r.tag = 2, t != null && (r.callback = t), t = qa(e, r, n), t !== null && (hu(t, e, n), Ja(t, e, n));
            }
        };
        function Gs(e, t, n, r, i, a, o) {
            return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, r) || !Or(i, a) : !0;
        }
        function Ks(e, t, n, r) {
            e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ws.enqueueReplaceState(t, t.state, null);
        }
        function qs(e, t) {
            var n = t;
            if (`ref` in t) for(var r in n = {}, t)r !== `ref` && (n[r] = t[r]);
            if (e = e.defaultProps) for(var i in n === t && (n = p({}, n)), e)n[i] === void 0 && (n[i] = e[i]);
            return n;
        }
        function Js(e) {
            ti(e);
        }
        function Ys(e) {
            console.error(e);
        }
        function Xs(e) {
            ti(e);
        }
        function Zs(e, t) {
            try {
                var n = e.onUncaughtError;
                n(t.value, {
                    componentStack: t.stack
                });
            } catch (e) {
                setTimeout(function() {
                    throw e;
                });
            }
        }
        function Qs(e, t, n) {
            try {
                var r = e.onCaughtError;
                r(n.value, {
                    componentStack: n.stack,
                    errorBoundary: t.tag === 1 ? t.stateNode : null
                });
            } catch (e) {
                setTimeout(function() {
                    throw e;
                });
            }
        }
        function $s(e, t, n) {
            return n = Ka(n), n.tag = 3, n.payload = {
                element: null
            }, n.callback = function() {
                Zs(e, t);
            }, n;
        }
        function ec(e) {
            return e = Ka(e), e.tag = 3, e;
        }
        function tc(e, t, n, r) {
            var i = n.type.getDerivedStateFromError;
            if (typeof i == `function`) {
                var a = r.value;
                e.payload = function() {
                    return i(a);
                }, e.callback = function() {
                    Qs(t, n, r);
                };
            }
            var o = n.stateNode;
            o !== null && typeof o.componentDidCatch == `function` && (e.callback = function() {
                Qs(t, n, r), typeof i != `function` && (ru === null ? ru = new Set([
                    this
                ]) : ru.add(this));
                var e = r.stack;
                this.componentDidCatch(r.value, {
                    componentStack: e === null ? `` : e
                });
            });
        }
        function nc(e, t, n, r, i) {
            if (n.flags |= 32768, typeof r == `object` && r && typeof r.then == `function`) {
                if (t = n.alternate, t !== null && na(t, n, i, !0), n = oo.current, n !== null) {
                    switch(n.tag){
                        case 31:
                        case 13:
                            return so === null ? Du() : n.alternate === null && X === 0 && (X = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Oa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([
                                r
                            ]) : t.add(r), Gu(e, r, i)), !1;
                        case 22:
                            return n.flags |= 65536, r === Oa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
                                transitions: null,
                                markerInstances: null,
                                retryQueue: new Set([
                                    r
                                ])
                            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([
                                r
                            ]) : n.add(r)), Gu(e, r, i)), !1;
                    }
                    throw Error(a(435, n.tag));
                }
                return Gu(e, r, i), Du(), !1;
            }
            if (F) return t = oo.current, t === null ? (r !== Vi && (t = Error(a(423), {
                cause: r
            }), Ji(Ci(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Ci(r, n), i = $s(e.stateNode, r, i), Ya(e, i), X !== 4 && (X = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== Vi && (e = Error(a(422), {
                cause: r
            }), Ji(Ci(e, n)))), !1;
            var o = Error(a(520), {
                cause: r
            });
            if (o = Ci(o, n), Xl === null ? Xl = [
                o
            ] : Xl.push(o), X !== 4 && (X = 2), t === null) return !0;
            r = Ci(r, n), n = t;
            do {
                switch(n.tag){
                    case 3:
                        return n.flags |= 65536, e = i & -i, n.lanes |= e, e = $s(n.stateNode, r, e), Ya(n, e), !1;
                    case 1:
                        if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == `function` || o !== null && typeof o.componentDidCatch == `function` && (ru === null || !ru.has(o)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = ec(i), tc(i, e, n, r), Ya(n, i), !1;
                }
                n = n.return;
            }while (n !== null);
            return !1;
        }
        var rc = Error(a(461)), ic = !1;
        function ac(e, t, n, r) {
            t.child = e === null ? Ha(t, null, n, r) : Va(t, e.child, n, r);
        }
        function oc(e, t, n, r, i) {
            n = n.render;
            var a = t.ref;
            if (`ref` in r) {
                var o = {};
                for(var s in r)s !== `ref` && (o[s] = r[s]);
            } else o = r;
            return ia(t), r = wo(e, t, n, o, a, i), s = Oo(), e !== null && !ic ? (ko(e, t, i), Ac(e, t, i)) : (F && s && Fi(t), t.flags |= 1, ac(e, t, r, i), t.child);
        }
        function sc(e, t, n, r, i) {
            if (e === null) {
                var a = n.type;
                return typeof a == `function` && !mi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, cc(e, t, a, r, i)) : (e = _i(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
            }
            if (a = e.child, !jc(e, i)) {
                var o = a.memoizedProps;
                if (n = n.compare, n = n === null ? Or : n, n(o, r) && e.ref === t.ref) return Ac(e, t, i);
            }
            return t.flags |= 1, e = hi(a, r), e.ref = t.ref, e.return = t, t.child = e;
        }
        function cc(e, t, n, r, i) {
            if (e !== null) {
                var a = e.memoizedProps;
                if (Or(a, r) && e.ref === t.ref) if (ic = !1, t.pendingProps = r = a, jc(e, i)) e.flags & 131072 && (ic = !0);
                else return t.lanes = e.lanes, Ac(e, t, i);
            }
            return gc(e, t, n, r, i);
        }
        function lc(e, t, n, r) {
            var i = r.children, a = e === null ? null : e.memoizedState;
            if (e === null && t.stateNode === null && (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), r.mode === `hidden`) {
                if (t.flags & 128) {
                    if (a = a === null ? n : a.baseLanes | n, e !== null) {
                        for(r = t.child = e.child, i = 0; r !== null;)i = i | r.lanes | r.childLanes, r = r.sibling;
                        r = i & ~a;
                    } else r = 0, t.child = null;
                    return dc(e, t, a, n, r);
                }
                if (n & 536870912) t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                }, e !== null && Ca(t, a === null ? null : a.cachePool), a === null ? io() : ro(t, a), uo(t);
                else return r = t.lanes = 536870912, dc(e, t, a === null ? n : a.baseLanes | n, n, r);
            } else a === null ? (e !== null && Ca(t, null), io(), fo(t)) : (Ca(t, a.cachePool), ro(t, a), fo(t), t.memoizedState = null);
            return ac(e, t, i, n), t.child;
        }
        function uc(e, t) {
            return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), t.sibling;
        }
        function dc(e, t, n, r, i) {
            var a = Sa();
            return a = a === null ? null : {
                parent: I._currentValue,
                pool: a
            }, t.memoizedState = {
                baseLanes: n,
                cachePool: a
            }, e !== null && Ca(t, null), io(), uo(t), e !== null && na(e, t, r, !0), t.childLanes = i, null;
        }
        function fc(e, t) {
            return t = Tc({
                mode: t.mode,
                children: t.children
            }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
        }
        function pc(e, t, n) {
            return Va(t, e.child, null, n), e = fc(t, t.pendingProps), e.flags |= 2, po(t), t.memoizedState = null, e;
        }
        function mc(e, t, n) {
            var r = t.pendingProps, i = (t.flags & 128) != 0;
            if (t.flags &= -129, e === null) {
                if (F) {
                    if (r.mode === `hidden`) return e = fc(t, r), t.lanes = 536870912, uc(null, e);
                    if (lo(t), (e = P) ? (e = rf(e, Bi), e = e !== null && e.data === `&` ? e : null, e !== null && (t.memoizedState = {
                        dehydrated: e,
                        treeContext: Ai === null ? null : {
                            id: ji,
                            overflow: Mi
                        },
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, n = bi(e), n.return = t, t.child = n, Ri = t, P = null)) : e = null, e === null) throw Hi(t);
                    return t.lanes = 536870912, null;
                }
                return fc(t, r);
            }
            var o = e.memoizedState;
            if (o !== null) {
                var s = o.dehydrated;
                if (lo(t), i) if (t.flags & 256) t.flags &= -257, t = pc(e, t, n);
                else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
                else throw Error(a(558));
                else if (ic || na(e, t, n, !1), i = (n & e.childLanes) !== 0, ic || i) {
                    if (r = K, r !== null && (s = ot(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, ci(e, s), hu(r, e, s), rc;
                    Du(), t = pc(e, t, n);
                } else e = o.treeContext, P = cf(s.nextSibling), Ri = t, F = !0, zi = null, Bi = !1, e !== null && Li(t, e), t = fc(t, r), t.flags |= 4096;
                return t;
            }
            return e = hi(e.child, {
                mode: r.mode,
                children: r.children
            }), e.ref = t.ref, t.child = e, e.return = t, e;
        }
        function hc(e, t) {
            var n = t.ref;
            if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
            else {
                if (typeof n != `function` && typeof n != `object`) throw Error(a(284));
                (e === null || e.ref !== n) && (t.flags |= 4194816);
            }
        }
        function gc(e, t, n, r, i) {
            return ia(t), n = wo(e, t, n, r, void 0, i), r = Oo(), e !== null && !ic ? (ko(e, t, i), Ac(e, t, i)) : (F && r && Fi(t), t.flags |= 1, ac(e, t, n, i), t.child);
        }
        function _c(e, t, n, r, i, a) {
            return ia(t), t.updateQueue = null, n = Eo(t, r, n, i), To(e), r = Oo(), e !== null && !ic ? (ko(e, t, a), Ac(e, t, a)) : (F && r && Fi(t), t.flags |= 1, ac(e, t, n, a), t.child);
        }
        function vc(e, t, n, r, i) {
            if (ia(t), t.stateNode === null) {
                var a = di, o = n.contextType;
                typeof o == `object` && o && (a = aa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ws, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Wa(t), o = n.contextType, a.context = typeof o == `object` && o ? aa(o) : di, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == `function` && (Us(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == `function` || typeof a.getSnapshotBeforeUpdate == `function` || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (o = a.state, typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(), o !== a.state && Ws.enqueueReplaceState(a, a.state, null), Qa(t, r, a, i), Za(), a.state = t.memoizedState), typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !0;
            } else if (e === null) {
                a = t.stateNode;
                var s = t.memoizedProps, c = qs(n, s);
                a.props = c;
                var l = a.context, u = n.contextType;
                o = di, typeof u == `object` && u && (o = aa(u));
                var d = n.getDerivedStateFromProps;
                u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`, s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (s || l !== o) && Ks(t, a, r, o), Ua = !1;
                var f = t.memoizedState;
                a.state = f, Qa(t, r, a, i), Za(), l = t.memoizedState, s || f !== l || Ua ? (typeof d == `function` && (Us(t, n, d, r), l = t.memoizedState), (c = Ua || Gs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !1);
            } else {
                a = t.stateNode, Ga(e, t), o = t.memoizedProps, u = qs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = di, typeof l == `object` && l && (c = aa(l)), s = n.getDerivedStateFromProps, (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (o !== d || f !== c) && Ks(t, a, r, c), Ua = !1, f = t.memoizedState, a.state = f, Qa(t, r, a, i), Za();
                var p = t.memoizedState;
                o !== d || f !== p || Ua || e !== null && e.dependencies !== null && ra(e.dependencies) ? (typeof s == `function` && (Us(t, n, s, r), p = t.memoizedState), (u = Ua || Gs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ra(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != `function` && typeof a.componentWillUpdate != `function` || (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == `function` && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == `function` && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
            }
            return a = r, hc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Va(t, e.child, null, i), t.child = Va(t, null, n, i)) : ac(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ac(e, t, i), e;
        }
        function yc(e, t, n, r) {
            return Ki(), t.flags |= 256, ac(e, t, n, r), t.child;
        }
        var bc = {
            dehydrated: null,
            treeContext: null,
            retryLane: 0,
            hydrationErrors: null
        };
        function xc(e) {
            return {
                baseLanes: e,
                cachePool: wa()
            };
        }
        function Sc(e, t, n) {
            return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Jl), e;
        }
        function Cc(e, t, n) {
            var r = t.pendingProps, i = !1, o = (t.flags & 128) != 0, s;
            if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (L.current & 2) != 0), s && (i = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
                if (F) {
                    if (i ? co(t) : fo(t), (e = P) ? (e = rf(e, Bi), e = e !== null && e.data !== `&` ? e : null, e !== null && (t.memoizedState = {
                        dehydrated: e,
                        treeContext: Ai === null ? null : {
                            id: ji,
                            overflow: Mi
                        },
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, n = bi(e), n.return = t, t.child = n, Ri = t, P = null)) : e = null, e === null) throw Hi(t);
                    return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
                }
                var c = r.children;
                return r = r.fallback, i ? (fo(t), i = t.mode, c = Tc({
                    mode: `hidden`,
                    children: c
                }, i), r = vi(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, uc(null, r)) : (co(t), wc(t, c));
            }
            var l = e.memoizedState;
            if (l !== null && (c = l.dehydrated, c !== null)) {
                if (o) t.flags & 256 ? (co(t), t.flags &= -257, t = Ec(e, t, n)) : t.memoizedState === null ? (fo(t), c = r.fallback, i = t.mode, r = Tc({
                    mode: `visible`,
                    children: r.children
                }, i), c = vi(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Va(t, e.child, null, n), r = t.child, r.memoizedState = xc(n), r.childLanes = Sc(e, s, n), t.memoizedState = bc, t = uc(null, r)) : (fo(t), t.child = e.child, t.flags |= 128, t = null);
                else if (co(t), of(c)) {
                    if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
                    s = u, r = Error(a(419)), r.stack = ``, r.digest = s, Ji({
                        value: r,
                        source: null,
                        stack: null
                    }), t = Ec(e, t, n);
                } else if (ic || na(e, t, n, !1), s = (n & e.childLanes) !== 0, ic || s) {
                    if (s = K, s !== null && (r = ot(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ci(e, r), hu(s, e, r), rc;
                    af(c) || Du(), t = Ec(e, t, n);
                } else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, P = cf(c.nextSibling), Ri = t, F = !0, zi = null, Bi = !1, e !== null && Li(t, e), t = wc(t, r.children), t.flags |= 4096);
                return t;
            }
            return i ? (fo(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = hi(l, {
                mode: `hidden`,
                children: r.children
            }), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = vi(c, i, n, null), c.flags |= 2) : c = hi(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, uc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = xc(n) : (i = c.cachePool, i === null ? i = wa() : (l = I._currentValue, i = i.parent === l ? i : {
                parent: l,
                pool: l
            }), c = {
                baseLanes: c.baseLanes | n,
                cachePool: i
            }), r.memoizedState = c, r.childLanes = Sc(e, s, n), t.memoizedState = bc, uc(e.child, r)) : (co(t), n = e.child, e = n.sibling, n = hi(n, {
                mode: `visible`,
                children: r.children
            }), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [
                e
            ], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
        }
        function wc(e, t) {
            return t = Tc({
                mode: `visible`,
                children: t
            }, e.mode), t.return = e, e.child = t;
        }
        function Tc(e, t) {
            return e = pi(22, e, null, t), e.lanes = 0, e;
        }
        function Ec(e, t, n) {
            return Va(t, e.child, null, n), e = wc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
        }
        function Dc(e, t, n) {
            e.lanes |= t;
            var r = e.alternate;
            r !== null && (r.lanes |= t), ea(e.return, t, n);
        }
        function Oc(e, t, n, r, i, a) {
            var o = e.memoizedState;
            o === null ? e.memoizedState = {
                isBackwards: t,
                rendering: null,
                renderingStartTime: 0,
                last: r,
                tail: n,
                tailMode: i,
                treeForkCount: a
            } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
        }
        function kc(e, t, n) {
            var r = t.pendingProps, i = r.revealOrder, a = r.tail;
            r = r.children;
            var o = L.current, s = (o & 2) != 0;
            if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, D(L, o), ac(e, t, r, n), r = F ? Di : 0, !s && e !== null && e.flags & 128) a: for(e = t.child; e !== null;){
                if (e.tag === 13) e.memoizedState !== null && Dc(e, n, t);
                else if (e.tag === 19) Dc(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e, e = e.child;
                    continue;
                }
                if (e === t) break a;
                for(; e.sibling === null;){
                    if (e.return === null || e.return === t) break a;
                    e = e.return;
                }
                e.sibling.return = e.return, e = e.sibling;
            }
            switch(i){
                case `forwards`:
                    for(n = t.child, i = null; n !== null;)e = n.alternate, e !== null && mo(e) === null && (i = n), n = n.sibling;
                    n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Oc(t, !1, i, n, a, r);
                    break;
                case `backwards`:
                case `unstable_legacy-backwards`:
                    for(n = null, i = t.child, t.child = null; i !== null;){
                        if (e = i.alternate, e !== null && mo(e) === null) {
                            t.child = i;
                            break;
                        }
                        e = i.sibling, i.sibling = n, n = i, i = e;
                    }
                    Oc(t, !0, n, null, a, r);
                    break;
                case `together`:
                    Oc(t, !1, null, null, void 0, r);
                    break;
                default:
                    t.memoizedState = null;
            }
            return t.child;
        }
        function Ac(e, t, n) {
            if (e !== null && (t.dependencies = e.dependencies), Gl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
                if (na(e, t, n, !1), (n & t.childLanes) === 0) return null;
            } else return null;
            if (e !== null && t.child !== e.child) throw Error(a(153));
            if (t.child !== null) {
                for(e = t.child, n = hi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;)e = e.sibling, n = n.sibling = hi(e, e.pendingProps), n.return = t;
                n.sibling = null;
            }
            return t.child;
        }
        function jc(e, t) {
            return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && ra(e))) : !0;
        }
        function Mc(e, t, n) {
            switch(t.tag){
                case 3:
                    ve(t, t.stateNode.containerInfo), Qi(t, I, e.memoizedState.cache), Ki();
                    break;
                case 27:
                case 5:
                    O(t);
                    break;
                case 4:
                    ve(t, t.stateNode.containerInfo);
                    break;
                case 10:
                    Qi(t, t.type, t.memoizedProps.value);
                    break;
                case 31:
                    if (t.memoizedState !== null) return t.flags |= 128, lo(t), null;
                    break;
                case 13:
                    var r = t.memoizedState;
                    if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (co(t), e = Ac(e, t, n), e === null ? null : e.sibling) : Cc(e, t, n) : (co(t), t.flags |= 128, null);
                    co(t);
                    break;
                case 19:
                    var i = (e.flags & 128) != 0;
                    if (r = (n & t.childLanes) !== 0, r ||= (na(e, t, n, !1), (n & t.childLanes) !== 0), i) {
                        if (r) return kc(e, t, n);
                        t.flags |= 128;
                    }
                    if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), D(L, L.current), r) break;
                    return null;
                case 22:
                    return t.lanes = 0, lc(e, t, n, t.pendingProps);
                case 24:
                    Qi(t, I, e.memoizedState.cache);
            }
            return Ac(e, t, n);
        }
        function Nc(e, t, n) {
            if (e !== null) if (e.memoizedProps !== t.pendingProps) ic = !0;
            else {
                if (!jc(e, n) && !(t.flags & 128)) return ic = !1, Mc(e, t, n);
                ic = !!(e.flags & 131072);
            }
            else ic = !1, F && t.flags & 1048576 && Pi(t, Di, t.index);
            switch(t.lanes = 0, t.tag){
                case 16:
                    a: {
                        var r = t.pendingProps;
                        if (e = ja(t.elementType), t.type = e, typeof e == `function`) mi(e) ? (r = qs(e, r), t.tag = 1, t = vc(null, t, e, r, n)) : (t.tag = 0, t = gc(null, t, e, r, n));
                        else {
                            if (e != null) {
                                var i = e.$$typeof;
                                if (i === ee) {
                                    t.tag = 11, t = oc(null, t, e, r, n);
                                    break a;
                                } else if (i === C) {
                                    t.tag = 14, t = sc(null, t, e, r, n);
                                    break a;
                                }
                            }
                            throw t = ce(e) || e, Error(a(306, t, ``));
                        }
                    }
                    return t;
                case 0:
                    return gc(e, t, t.type, t.pendingProps, n);
                case 1:
                    return r = t.type, i = qs(r, t.pendingProps), vc(e, t, r, i, n);
                case 3:
                    a: {
                        if (ve(t, t.stateNode.containerInfo), e === null) throw Error(a(387));
                        r = t.pendingProps;
                        var o = t.memoizedState;
                        i = o.element, Ga(e, t), Qa(t, r, null, n);
                        var s = t.memoizedState;
                        if (r = s.cache, Qi(t, I, r), r !== o.cache && ta(t, [
                            I
                        ], n, !0), Za(), r = s.element, o.isDehydrated) if (o = {
                            element: r,
                            isDehydrated: !1,
                            cache: s.cache
                        }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                            t = yc(e, t, r, n);
                            break a;
                        } else if (r !== i) {
                            i = Ci(Error(a(424)), t), Ji(i), t = yc(e, t, r, n);
                            break a;
                        } else {
                            switch(e = t.stateNode.containerInfo, e.nodeType){
                                case 9:
                                    e = e.body;
                                    break;
                                default:
                                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
                            }
                            for(P = cf(e.firstChild), Ri = t, F = !0, zi = null, Bi = !0, n = Ha(t, null, r, n), t.child = n; n;)n.flags = n.flags & -3 | 4096, n = n.sibling;
                        }
                        else {
                            if (Ki(), r === i) {
                                t = Ac(e, t, n);
                                break a;
                            }
                            ac(e, t, r, n);
                        }
                        t = t.child;
                    }
                    return t;
                case 26:
                    return hc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : F || (n = t.type, e = t.pendingProps, r = Bd(ge.current).createElement(n), r[ft] = t, r[N] = e, Pd(r, n, e), wt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
                case 27:
                    return O(t), e === null && F && (r = t.stateNode = ff(t.type, t.pendingProps, ge.current), Ri = t, Bi = !0, i = P, Zd(t.type) ? (lf = i, P = cf(r.firstChild)) : P = i), ac(e, t, t.pendingProps.children, n), hc(e, t), e === null && (t.flags |= 4194304), t.child;
                case 5:
                    return e === null && F && ((i = r = P) && (r = tf(r, t.type, t.pendingProps, Bi), r === null ? i = !1 : (t.stateNode = r, Ri = t, P = cf(r.firstChild), Bi = !1, i = !0)), i || Hi(t)), O(t), i = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(i, o) ? r = null : s !== null && Ud(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = wo(e, t, Do, null, null, n), Qf._currentValue = i), hc(e, t), ac(e, t, r, n), t.child;
                case 6:
                    return e === null && F && ((e = n = P) && (n = nf(n, t.pendingProps, Bi), n === null ? e = !1 : (t.stateNode = n, Ri = t, P = null, e = !0)), e || Hi(t)), null;
                case 13:
                    return Cc(e, t, n);
                case 4:
                    return ve(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Va(t, null, r, n) : ac(e, t, r, n), t.child;
                case 11:
                    return oc(e, t, t.type, t.pendingProps, n);
                case 7:
                    return ac(e, t, t.pendingProps, n), t.child;
                case 8:
                    return ac(e, t, t.pendingProps.children, n), t.child;
                case 12:
                    return ac(e, t, t.pendingProps.children, n), t.child;
                case 10:
                    return r = t.pendingProps, Qi(t, t.type, r.value), ac(e, t, r.children, n), t.child;
                case 9:
                    return i = t.type._context, r = t.pendingProps.children, ia(t), i = aa(i), r = r(i), t.flags |= 1, ac(e, t, r, n), t.child;
                case 14:
                    return sc(e, t, t.type, t.pendingProps, n);
                case 15:
                    return cc(e, t, t.type, t.pendingProps, n);
                case 19:
                    return kc(e, t, n);
                case 31:
                    return mc(e, t, n);
                case 22:
                    return lc(e, t, n, t.pendingProps);
                case 24:
                    return ia(t), r = aa(I), e === null ? (i = Sa(), i === null && (i = K, o = da(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = {
                        parent: r,
                        cache: i
                    }, Wa(t), Qi(t, I, i)) : ((e.lanes & n) !== 0 && (Ga(e, t), Qa(t, null, null, n), Za()), i = e.memoizedState, o = t.memoizedState, i.parent === r ? (r = o.cache, Qi(t, I, r), r !== i.cache && ta(t, [
                        I
                    ], n, !0)) : (i = {
                        parent: r,
                        cache: r
                    }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Qi(t, I, r))), ac(e, t, t.pendingProps.children, n), t.child;
                case 29:
                    throw t.pendingProps;
            }
            throw Error(a(156, t.tag));
        }
        function Pc(e) {
            e.flags |= 4;
        }
        function Fc(e, t, n, r, i) {
            if ((t = (e.mode & 32) != 0) && (t = !1), t) {
                if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
                else if (wu()) e.flags |= 8192;
                else throw Ma = Oa, Ea;
            } else e.flags &= -16777217;
        }
        function Ic(e, t) {
            if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
            else if (e.flags |= 16777216, !Wf(t)) if (wu()) e.flags |= 8192;
            else throw Ma = Oa, Ea;
        }
        function Lc(e, t) {
            t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : et(), e.lanes |= t, Yl |= t);
        }
        function Rc(e, t) {
            if (!F) switch(e.tailMode){
                case `hidden`:
                    t = e.tail;
                    for(var n = null; t !== null;)t.alternate !== null && (n = t), t = t.sibling;
                    n === null ? e.tail = null : n.sibling = null;
                    break;
                case `collapsed`:
                    n = e.tail;
                    for(var r = null; n !== null;)n.alternate !== null && (r = n), n = n.sibling;
                    r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
            }
        }
        function U(e) {
            var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
            if (t) for(var i = e.child; i !== null;)n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
            else for(i = e.child; i !== null;)n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
            return e.subtreeFlags |= r, e.childLanes = n, t;
        }
        function zc(e, t, n) {
            var r = t.pendingProps;
            switch(Ii(t), t.tag){
                case 16:
                case 15:
                case 0:
                case 11:
                case 7:
                case 8:
                case 12:
                case 9:
                case 14:
                    return U(t), null;
                case 1:
                    return U(t), null;
                case 3:
                    return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), $i(I), ye(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Gi(t) ? Pc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, qi())), U(t), null;
                case 26:
                    var i = t.type, o = t.memoizedState;
                    return e === null ? (Pc(t), o === null ? (U(t), Fc(t, i, null, r, n)) : (U(t), Ic(t, o))) : o ? o === e.memoizedState ? (U(t), t.flags &= -16777217) : (Pc(t), U(t), Ic(t, o)) : (e = e.memoizedProps, e !== r && Pc(t), U(t), Fc(t, i, e, r, n)), null;
                case 27:
                    if (be(t), n = ge.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Pc(t);
                    else {
                        if (!r) {
                            if (t.stateNode === null) throw Error(a(166));
                            return U(t), null;
                        }
                        e = me.current, Gi(t) ? Ui(t, e) : (e = ff(i, r, n), t.stateNode = e, Pc(t));
                    }
                    return U(t), null;
                case 5:
                    if (be(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Pc(t);
                    else {
                        if (!r) {
                            if (t.stateNode === null) throw Error(a(166));
                            return U(t), null;
                        }
                        if (o = me.current, Gi(t)) Ui(t, o);
                        else {
                            var s = Bd(ge.current);
                            switch(o){
                                case 1:
                                    o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                                    break;
                                case 2:
                                    o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
                                    break;
                                default:
                                    switch(i){
                                        case `svg`:
                                            o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                                            break;
                                        case `math`:
                                            o = s.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
                                            break;
                                        case `script`:
                                            o = s.createElement(`div`), o.innerHTML = `<script><\/script>`, o = o.removeChild(o.firstChild);
                                            break;
                                        case `select`:
                                            o = typeof r.is == `string` ? s.createElement(`select`, {
                                                is: r.is
                                            }) : s.createElement(`select`), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
                                            break;
                                        default:
                                            o = typeof r.is == `string` ? s.createElement(i, {
                                                is: r.is
                                            }) : s.createElement(i);
                                    }
                            }
                            o[ft] = t, o[N] = r;
                            a: for(s = t.child; s !== null;){
                                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                                    s.child.return = s, s = s.child;
                                    continue;
                                }
                                if (s === t) break a;
                                for(; s.sibling === null;){
                                    if (s.return === null || s.return === t) break a;
                                    s = s.return;
                                }
                                s.sibling.return = s.return, s = s.sibling;
                            }
                            t.stateNode = o;
                            a: switch(Pd(o, i, r), i){
                                case `button`:
                                case `input`:
                                case `select`:
                                case `textarea`:
                                    r = !!r.autoFocus;
                                    break a;
                                case `img`:
                                    r = !0;
                                    break a;
                                default:
                                    r = !1;
                            }
                            r && Pc(t);
                        }
                    }
                    return U(t), Fc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
                case 6:
                    if (e && t.stateNode != null) e.memoizedProps !== r && Pc(t);
                    else {
                        if (typeof r != `string` && t.stateNode === null) throw Error(a(166));
                        if (e = ge.current, Gi(t)) {
                            if (e = t.stateNode, n = t.memoizedProps, r = null, i = Ri, i !== null) switch(i.tag){
                                case 27:
                                case 5:
                                    r = i.memoizedProps;
                            }
                            e[ft] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Md(e.nodeValue, n)), e || Hi(t, !0);
                        } else e = Bd(e).createTextNode(r), e[ft] = t, t.stateNode = e;
                    }
                    return U(t), null;
                case 31:
                    if (n = t.memoizedState, e === null || e.memoizedState !== null) {
                        if (r = Gi(t), n !== null) {
                            if (e === null) {
                                if (!r) throw Error(a(318));
                                if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(557));
                                e[ft] = t;
                            } else Ki(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                            U(t), e = !1;
                        } else n = qi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
                        if (!e) return t.flags & 256 ? (po(t), t) : (po(t), null);
                        if (t.flags & 128) throw Error(a(558));
                    }
                    return U(t), null;
                case 13:
                    if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                        if (i = Gi(t), r !== null && r.dehydrated !== null) {
                            if (e === null) {
                                if (!i) throw Error(a(318));
                                if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(a(317));
                                i[ft] = t;
                            } else Ki(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                            U(t), i = !1;
                        } else i = qi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
                        if (!i) return t.flags & 256 ? (po(t), t) : (po(t), null);
                    }
                    return po(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Lc(t, t.updateQueue), U(t), null);
                case 4:
                    return ye(), e === null && Sd(t.stateNode.containerInfo), U(t), null;
                case 10:
                    return $i(t.type), U(t), null;
                case 19:
                    if (E(L), r = t.memoizedState, r === null) return U(t), null;
                    if (i = (t.flags & 128) != 0, o = r.rendering, o === null) if (i) Rc(r, !1);
                    else {
                        if (X !== 0 || e !== null && e.flags & 128) for(e = t.child; e !== null;){
                            if (o = mo(e), o !== null) {
                                for(t.flags |= 128, Rc(r, !1), e = o.updateQueue, t.updateQueue = e, Lc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;)gi(n, e), n = n.sibling;
                                return D(L, L.current & 1 | 2), F && Ni(t, r.treeForkCount), t.child;
                            }
                            e = e.sibling;
                        }
                        r.tail !== null && Ne() > tu && (t.flags |= 128, i = !0, Rc(r, !1), t.lanes = 4194304);
                    }
                    else {
                        if (!i) if (e = mo(o), e !== null) {
                            if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Lc(t, e), Rc(r, !0), r.tail === null && r.tailMode === `hidden` && !o.alternate && !F) return U(t), null;
                        } else 2 * Ne() - r.renderingStartTime > tu && n !== 536870912 && (t.flags |= 128, i = !0, Rc(r, !1), t.lanes = 4194304);
                        r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
                    }
                    return r.tail === null ? (U(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ne(), e.sibling = null, n = L.current, D(L, i ? n & 1 | 2 : n & 1), F && Ni(t, r.treeForkCount), e);
                case 22:
                case 23:
                    return po(t), ao(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (U(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : U(t), n = t.updateQueue, n !== null && Lc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && E(xa), null;
                case 24:
                    return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), $i(I), U(t), null;
                case 25:
                    return null;
                case 30:
                    return null;
            }
            throw Error(a(156, t.tag));
        }
        function Bc(e, t) {
            switch(Ii(t), t.tag){
                case 1:
                    return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 3:
                    return $i(I), ye(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
                case 26:
                case 27:
                case 5:
                    return be(t), null;
                case 31:
                    if (t.memoizedState !== null) {
                        if (po(t), t.alternate === null) throw Error(a(340));
                        Ki();
                    }
                    return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 13:
                    if (po(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                        if (t.alternate === null) throw Error(a(340));
                        Ki();
                    }
                    return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 19:
                    return E(L), null;
                case 4:
                    return ye(), null;
                case 10:
                    return $i(t.type), null;
                case 22:
                case 23:
                    return po(t), ao(), e !== null && E(xa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 24:
                    return $i(I), null;
                case 25:
                    return null;
                default:
                    return null;
            }
        }
        function Vc(e, t) {
            switch(Ii(t), t.tag){
                case 3:
                    $i(I), ye();
                    break;
                case 26:
                case 27:
                case 5:
                    be(t);
                    break;
                case 4:
                    ye();
                    break;
                case 31:
                    t.memoizedState !== null && po(t);
                    break;
                case 13:
                    po(t);
                    break;
                case 19:
                    E(L);
                    break;
                case 10:
                    $i(t.type);
                    break;
                case 22:
                case 23:
                    po(t), ao(), e !== null && E(xa);
                    break;
                case 24:
                    $i(I);
            }
        }
        function Hc(e, t) {
            try {
                var n = t.updateQueue, r = n === null ? null : n.lastEffect;
                if (r !== null) {
                    var i = r.next;
                    n = i;
                    do {
                        if ((n.tag & e) === e) {
                            r = void 0;
                            var a = n.create, o = n.inst;
                            r = a(), o.destroy = r;
                        }
                        n = n.next;
                    }while (n !== i);
                }
            } catch (e) {
                Z(t, t.return, e);
            }
        }
        function Uc(e, t, n) {
            try {
                var r = t.updateQueue, i = r === null ? null : r.lastEffect;
                if (i !== null) {
                    var a = i.next;
                    r = a;
                    do {
                        if ((r.tag & e) === e) {
                            var o = r.inst, s = o.destroy;
                            if (s !== void 0) {
                                o.destroy = void 0, i = t;
                                var c = n, l = s;
                                try {
                                    l();
                                } catch (e) {
                                    Z(i, c, e);
                                }
                            }
                        }
                        r = r.next;
                    }while (r !== a);
                }
            } catch (e) {
                Z(t, t.return, e);
            }
        }
        function Wc(e) {
            var t = e.updateQueue;
            if (t !== null) {
                var n = e.stateNode;
                try {
                    eo(t, n);
                } catch (t) {
                    Z(e, e.return, t);
                }
            }
        }
        function Gc(e, t, n) {
            n.props = qs(e.type, e.memoizedProps), n.state = e.memoizedState;
            try {
                n.componentWillUnmount();
            } catch (n) {
                Z(e, t, n);
            }
        }
        function Kc(e, t) {
            try {
                var n = e.ref;
                if (n !== null) {
                    switch(e.tag){
                        case 26:
                        case 27:
                        case 5:
                            var r = e.stateNode;
                            break;
                        case 30:
                            r = e.stateNode;
                            break;
                        default:
                            r = e.stateNode;
                    }
                    typeof n == `function` ? e.refCleanup = n(r) : n.current = r;
                }
            } catch (n) {
                Z(e, t, n);
            }
        }
        function qc(e, t) {
            var n = e.ref, r = e.refCleanup;
            if (n !== null) if (typeof r == `function`) try {
                r();
            } catch (n) {
                Z(e, t, n);
            } finally{
                e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
            }
            else if (typeof n == `function`) try {
                n(null);
            } catch (n) {
                Z(e, t, n);
            }
            else n.current = null;
        }
        function Jc(e) {
            var t = e.type, n = e.memoizedProps, r = e.stateNode;
            try {
                a: switch(t){
                    case `button`:
                    case `input`:
                    case `select`:
                    case `textarea`:
                        n.autoFocus && r.focus();
                        break a;
                    case `img`:
                        n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
                }
            } catch (t) {
                Z(e, e.return, t);
            }
        }
        function Yc(e, t, n) {
            try {
                var r = e.stateNode;
                Fd(r, e.type, n, t), r[N] = t;
            } catch (t) {
                Z(e, e.return, t);
            }
        }
        function Xc(e) {
            return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
        }
        function Zc(e) {
            a: for(;;){
                for(; e.sibling === null;){
                    if (e.return === null || Xc(e.return)) return null;
                    e = e.return;
                }
                for(e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;){
                    if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
                    e.child.return = e, e = e.child;
                }
                if (!(e.flags & 2)) return e.stateNode;
            }
        }
        function Qc(e, t, n) {
            var r = e.tag;
            if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = an));
            else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for(Qc(e, t, n), e = e.sibling; e !== null;)Qc(e, t, n), e = e.sibling;
        }
        function $c(e, t, n) {
            var r = e.tag;
            if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
            else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for($c(e, t, n), e = e.sibling; e !== null;)$c(e, t, n), e = e.sibling;
        }
        function el(e) {
            var t = e.stateNode, n = e.memoizedProps;
            try {
                for(var r = e.type, i = t.attributes; i.length;)t.removeAttributeNode(i[0]);
                Pd(t, r, n), t[ft] = e, t[N] = n;
            } catch (t) {
                Z(e, e.return, t);
            }
        }
        var tl = !1, nl = !1, rl = !1, il = typeof WeakSet == `function` ? WeakSet : Set, al = null;
        function ol(e, t) {
            if (e = e.containerInfo, Rd = sp, e = Mr(e), Nr(e)) {
                if (`selectionStart` in e) var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
                else a: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var r = n.getSelection && n.getSelection();
                    if (r && r.rangeCount !== 0) {
                        n = r.anchorNode;
                        var i = r.anchorOffset, o = r.focusNode;
                        r = r.focusOffset;
                        try {
                            n.nodeType, o.nodeType;
                        } catch  {
                            n = null;
                            break a;
                        }
                        var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
                        b: for(;;){
                            for(var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = s + i), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;)p = f, f = m;
                            for(;;){
                                if (f === e) break b;
                                if (p === n && ++u === i && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
                                f = p, p = f.parentNode;
                            }
                            f = m;
                        }
                        n = c === -1 || l === -1 ? null : {
                            start: c,
                            end: l
                        };
                    } else n = null;
                }
                n ||= {
                    start: 0,
                    end: 0
                };
            } else n = null;
            for(zd = {
                focusedElem: e,
                selectionRange: n
            }, sp = !1, al = t; al !== null;)if (t = al, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, al = e;
            else for(; al !== null;){
                switch(t = al, o = t.alternate, e = t.flags, t.tag){
                    case 0:
                        if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for(n = 0; n < e.length; n++)i = e[n], i.ref.impl = i.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if (e & 1024 && o !== null) {
                            e = void 0, n = t, i = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
                            try {
                                var h = qs(n.type, i);
                                e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
                            } catch (e) {
                                Z(n, n.return, e);
                            }
                        }
                        break;
                    case 3:
                        if (e & 1024) {
                            if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
                            else if (n === 1) switch(e.nodeName){
                                case `HEAD`:
                                case `HTML`:
                                case `BODY`:
                                    ef(e);
                                    break;
                                default:
                                    e.textContent = ``;
                            }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if (e & 1024) throw Error(a(163));
                }
                if (e = t.sibling, e !== null) {
                    e.return = t.return, al = e;
                    break;
                }
                al = t.return;
            }
        }
        function sl(e, t, n) {
            var r = n.flags;
            switch(n.tag){
                case 0:
                case 11:
                case 15:
                    xl(e, n), r & 4 && Hc(5, n);
                    break;
                case 1:
                    if (xl(e, n), r & 4) if (e = n.stateNode, t === null) try {
                        e.componentDidMount();
                    } catch (e) {
                        Z(n, n.return, e);
                    }
                    else {
                        var i = qs(n.type, t.memoizedProps);
                        t = t.memoizedState;
                        try {
                            e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
                        } catch (e) {
                            Z(n, n.return, e);
                        }
                    }
                    r & 64 && Wc(n), r & 512 && Kc(n, n.return);
                    break;
                case 3:
                    if (xl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
                        if (t = null, n.child !== null) switch(n.child.tag){
                            case 27:
                            case 5:
                                t = n.child.stateNode;
                                break;
                            case 1:
                                t = n.child.stateNode;
                        }
                        try {
                            eo(e, t);
                        } catch (e) {
                            Z(n, n.return, e);
                        }
                    }
                    break;
                case 27:
                    t === null && r & 4 && el(n);
                case 26:
                case 5:
                    xl(e, n), t === null && r & 4 && Jc(n), r & 512 && Kc(n, n.return);
                    break;
                case 12:
                    xl(e, n);
                    break;
                case 31:
                    xl(e, n), r & 4 && fl(e, n);
                    break;
                case 13:
                    xl(e, n), r & 4 && pl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ju.bind(null, n), sf(e, n))));
                    break;
                case 22:
                    if (r = n.memoizedState !== null || tl, !r) {
                        t = t !== null && t.memoizedState !== null || nl, i = tl;
                        var a = nl;
                        tl = r, (nl = t) && !a ? Cl(e, n, (n.subtreeFlags & 8772) != 0) : xl(e, n), tl = i, nl = a;
                    }
                    break;
                case 30:
                    break;
                default:
                    xl(e, n);
            }
        }
        function cl(e) {
            var t = e.alternate;
            t !== null && (e.alternate = null, cl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && yt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
        }
        var W = null, ll = !1;
        function ul(e, t, n) {
            for(n = n.child; n !== null;)dl(e, t, n), n = n.sibling;
        }
        function dl(e, t, n) {
            if (He && typeof He.onCommitFiberUnmount == `function`) try {
                He.onCommitFiberUnmount(Ve, n);
            } catch  {}
            switch(n.tag){
                case 26:
                    nl || qc(n, t), ul(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
                    break;
                case 27:
                    nl || qc(n, t);
                    var r = W, i = ll;
                    Zd(n.type) && (W = n.stateNode, ll = !1), ul(e, t, n), pf(n.stateNode), W = r, ll = i;
                    break;
                case 5:
                    nl || qc(n, t);
                case 6:
                    if (r = W, i = ll, W = null, ul(e, t, n), W = r, ll = i, W !== null) if (ll) try {
                        (W.nodeType === 9 ? W.body : W.nodeName === `HTML` ? W.ownerDocument.body : W).removeChild(n.stateNode);
                    } catch (e) {
                        Z(n, t, e);
                    }
                    else try {
                        W.removeChild(n.stateNode);
                    } catch (e) {
                        Z(n, t, e);
                    }
                    break;
                case 18:
                    W !== null && (ll ? (e = W, Qd(e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(W, n.stateNode));
                    break;
                case 4:
                    r = W, i = ll, W = n.stateNode.containerInfo, ll = !0, ul(e, t, n), W = r, ll = i;
                    break;
                case 0:
                case 11:
                case 14:
                case 15:
                    Uc(2, n, t), nl || Uc(4, n, t), ul(e, t, n);
                    break;
                case 1:
                    nl || (qc(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function` && Gc(n, t, r)), ul(e, t, n);
                    break;
                case 21:
                    ul(e, t, n);
                    break;
                case 22:
                    nl = (r = nl) || n.memoizedState !== null, ul(e, t, n), nl = r;
                    break;
                default:
                    ul(e, t, n);
            }
        }
        function fl(e, t) {
            if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
                e = e.dehydrated;
                try {
                    Np(e);
                } catch (e) {
                    Z(t, t.return, e);
                }
            }
        }
        function pl(e, t) {
            if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
                Np(e);
            } catch (e) {
                Z(t, t.return, e);
            }
        }
        function ml(e) {
            switch(e.tag){
                case 31:
                case 13:
                case 19:
                    var t = e.stateNode;
                    return t === null && (t = e.stateNode = new il), t;
                case 22:
                    return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new il), t;
                default:
                    throw Error(a(435, e.tag));
            }
        }
        function hl(e, t) {
            var n = ml(e);
            t.forEach(function(t) {
                if (!n.has(t)) {
                    n.add(t);
                    var r = Yu.bind(null, e, t);
                    t.then(r, r);
                }
            });
        }
        function gl(e, t) {
            var n = t.deletions;
            if (n !== null) for(var r = 0; r < n.length; r++){
                var i = n[r], o = e, s = t, c = s;
                a: for(; c !== null;){
                    switch(c.tag){
                        case 27:
                            if (Zd(c.type)) {
                                W = c.stateNode, ll = !1;
                                break a;
                            }
                            break;
                        case 5:
                            W = c.stateNode, ll = !1;
                            break a;
                        case 3:
                        case 4:
                            W = c.stateNode.containerInfo, ll = !0;
                            break a;
                    }
                    c = c.return;
                }
                if (W === null) throw Error(a(160));
                dl(o, s, i), W = null, ll = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
            }
            if (t.subtreeFlags & 13886) for(t = t.child; t !== null;)vl(t, e), t = t.sibling;
        }
        var _l = null;
        function vl(e, t) {
            var n = e.alternate, r = e.flags;
            switch(e.tag){
                case 0:
                case 11:
                case 14:
                case 15:
                    gl(t, e), yl(e), r & 4 && (Uc(3, e, e.return), Hc(3, e), Uc(5, e, e.return));
                    break;
                case 1:
                    gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), r & 64 && tl && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
                    break;
                case 26:
                    var i = _l;
                    if (gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), r & 4) {
                        var o = n === null ? null : n.memoizedState;
                        if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
                            a: {
                                r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
                                b: switch(r){
                                    case `title`:
                                        o = i.getElementsByTagName(`title`)[0], (!o || o[vt] || o[ft] || o.namespaceURI === `http://www.w3.org/2000/svg` || o.hasAttribute(`itemprop`)) && (o = i.createElement(r), i.head.insertBefore(o, i.querySelector(`head > title`))), Pd(o, r, n), o[ft] = e, wt(o), r = o;
                                        break a;
                                    case `link`:
                                        var s = Vf(`link`, `href`, i).get(r + (n.href || ``));
                                        if (s) {
                                            for(var c = 0; c < s.length; c++)if (o = s[c], o.getAttribute(`href`) === (n.href == null || n.href === `` ? null : n.href) && o.getAttribute(`rel`) === (n.rel == null ? null : n.rel) && o.getAttribute(`title`) === (n.title == null ? null : n.title) && o.getAttribute(`crossorigin`) === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                s.splice(c, 1);
                                                break b;
                                            }
                                        }
                                        o = i.createElement(r), Pd(o, r, n), i.head.appendChild(o);
                                        break;
                                    case `meta`:
                                        if (s = Vf(`meta`, `content`, i).get(r + (n.content || ``))) {
                                            for(c = 0; c < s.length; c++)if (o = s[c], o.getAttribute(`content`) === (n.content == null ? null : `` + n.content) && o.getAttribute(`name`) === (n.name == null ? null : n.name) && o.getAttribute(`property`) === (n.property == null ? null : n.property) && o.getAttribute(`http-equiv`) === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute(`charset`) === (n.charSet == null ? null : n.charSet)) {
                                                s.splice(c, 1);
                                                break b;
                                            }
                                        }
                                        o = i.createElement(r), Pd(o, r, n), i.head.appendChild(o);
                                        break;
                                    default:
                                        throw Error(a(468, r));
                                }
                                o[ft] = e, wt(o), r = o;
                            }
                            e.stateNode = r;
                        } else Hf(i, e.type, e.stateNode);
                        else e.stateNode = If(i, r, e.memoizedProps);
                        else o === r ? r === null && e.stateNode !== null && Yc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(i, e.type, e.stateNode) : If(i, r, e.memoizedProps));
                    }
                    break;
                case 27:
                    gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), n !== null && r & 4 && Yc(e, e.memoizedProps, n.memoizedProps);
                    break;
                case 5:
                    if (gl(t, e), yl(e), r & 512 && (nl || n === null || qc(n, n.return)), e.flags & 32) {
                        i = e.stateNode;
                        try {
                            Xt(i, ``);
                        } catch (t) {
                            Z(e, e.return, t);
                        }
                    }
                    r & 4 && e.stateNode != null && (i = e.memoizedProps, Yc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (rl = !0);
                    break;
                case 6:
                    if (gl(t, e), yl(e), r & 4) {
                        if (e.stateNode === null) throw Error(a(162));
                        r = e.memoizedProps, n = e.stateNode;
                        try {
                            n.nodeValue = r;
                        } catch (t) {
                            Z(e, e.return, t);
                        }
                    }
                    break;
                case 3:
                    if (Bf = null, i = _l, _l = gf(t.containerInfo), gl(t, e), _l = i, yl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                        Np(t.containerInfo);
                    } catch (t) {
                        Z(e, e.return, t);
                    }
                    rl && (rl = !1, bl(e));
                    break;
                case 4:
                    r = _l, _l = gf(e.stateNode.containerInfo), gl(t, e), yl(e), _l = r;
                    break;
                case 12:
                    gl(t, e), yl(e);
                    break;
                case 31:
                    gl(t, e), yl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
                    break;
                case 13:
                    gl(t, e), yl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($l = Ne()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
                    break;
                case 22:
                    i = e.memoizedState !== null;
                    var l = n !== null && n.memoizedState !== null, u = tl, d = nl;
                    if (tl = u || i, nl = d || l, gl(t, e), nl = d, tl = u, yl(e), r & 8192) a: for(t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || tl || nl || Sl(e)), n = null, t = e;;){
                        if (t.tag === 5 || t.tag === 26) {
                            if (n === null) {
                                l = n = t;
                                try {
                                    if (o = l.stateNode, i) s = o.style, typeof s.setProperty == `function` ? s.setProperty(`display`, `none`, `important`) : s.display = `none`;
                                    else {
                                        c = l.stateNode;
                                        var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty(`display`) ? f.display : null;
                                        c.style.display = p == null || typeof p == `boolean` ? `` : (`` + p).trim();
                                    }
                                } catch (e) {
                                    Z(l, l.return, e);
                                }
                            }
                        } else if (t.tag === 6) {
                            if (n === null) {
                                l = t;
                                try {
                                    l.stateNode.nodeValue = i ? `` : l.memoizedProps;
                                } catch (e) {
                                    Z(l, l.return, e);
                                }
                            }
                        } else if (t.tag === 18) {
                            if (n === null) {
                                l = t;
                                try {
                                    var m = l.stateNode;
                                    i ? $d(m, !0) : $d(l.stateNode, !1);
                                } catch (e) {
                                    Z(l, l.return, e);
                                }
                            }
                        } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                            t.child.return = t, t = t.child;
                            continue;
                        }
                        if (t === e) break a;
                        for(; t.sibling === null;){
                            if (t.return === null || t.return === e) break a;
                            n === t && (n = null), t = t.return;
                        }
                        n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
                    }
                    r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, hl(e, n))));
                    break;
                case 19:
                    gl(t, e), yl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
                    break;
                case 30:
                    break;
                case 21:
                    break;
                default:
                    gl(t, e), yl(e);
            }
        }
        function yl(e) {
            var t = e.flags;
            if (t & 2) {
                try {
                    for(var n, r = e.return; r !== null;){
                        if (Xc(r)) {
                            n = r;
                            break;
                        }
                        r = r.return;
                    }
                    if (n == null) throw Error(a(160));
                    switch(n.tag){
                        case 27:
                            var i = n.stateNode;
                            $c(e, Zc(e), i);
                            break;
                        case 5:
                            var o = n.stateNode;
                            n.flags & 32 && (Xt(o, ``), n.flags &= -33), $c(e, Zc(e), o);
                            break;
                        case 3:
                        case 4:
                            var s = n.stateNode.containerInfo;
                            Qc(e, Zc(e), s);
                            break;
                        default:
                            throw Error(a(161));
                    }
                } catch (t) {
                    Z(e, e.return, t);
                }
                e.flags &= -3;
            }
            t & 4096 && (e.flags &= -4097);
        }
        function bl(e) {
            if (e.subtreeFlags & 1024) for(e = e.child; e !== null;){
                var t = e;
                bl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
            }
        }
        function xl(e, t) {
            if (t.subtreeFlags & 8772) for(t = t.child; t !== null;)sl(e, t.alternate, t), t = t.sibling;
        }
        function Sl(e) {
            for(e = e.child; e !== null;){
                var t = e;
                switch(t.tag){
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                        Uc(4, t, t.return), Sl(t);
                        break;
                    case 1:
                        qc(t, t.return);
                        var n = t.stateNode;
                        typeof n.componentWillUnmount == `function` && Gc(t, t.return, n), Sl(t);
                        break;
                    case 27:
                        pf(t.stateNode);
                    case 26:
                    case 5:
                        qc(t, t.return), Sl(t);
                        break;
                    case 22:
                        t.memoizedState === null && Sl(t);
                        break;
                    case 30:
                        Sl(t);
                        break;
                    default:
                        Sl(t);
                }
                e = e.sibling;
            }
        }
        function Cl(e, t, n) {
            for(n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;){
                var r = t.alternate, i = e, a = t, o = a.flags;
                switch(a.tag){
                    case 0:
                    case 11:
                    case 15:
                        Cl(i, a, n), Hc(4, a);
                        break;
                    case 1:
                        if (Cl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == `function`) try {
                            i.componentDidMount();
                        } catch (e) {
                            Z(r, r.return, e);
                        }
                        if (r = a, i = r.updateQueue, i !== null) {
                            var s = r.stateNode;
                            try {
                                var c = i.shared.hiddenCallbacks;
                                if (c !== null) for(i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++)$a(c[i], s);
                            } catch (e) {
                                Z(r, r.return, e);
                            }
                        }
                        n && o & 64 && Wc(a), Kc(a, a.return);
                        break;
                    case 27:
                        el(a);
                    case 26:
                    case 5:
                        Cl(i, a, n), n && r === null && o & 4 && Jc(a), Kc(a, a.return);
                        break;
                    case 12:
                        Cl(i, a, n);
                        break;
                    case 31:
                        Cl(i, a, n), n && o & 4 && fl(i, a);
                        break;
                    case 13:
                        Cl(i, a, n), n && o & 4 && pl(i, a);
                        break;
                    case 22:
                        a.memoizedState === null && Cl(i, a, n), Kc(a, a.return);
                        break;
                    case 30:
                        break;
                    default:
                        Cl(i, a, n);
                }
                t = t.sibling;
            }
        }
        function wl(e, t) {
            var n = null;
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && fa(n));
        }
        function Tl(e, t) {
            e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && fa(e));
        }
        function El(e, t, n, r) {
            if (t.subtreeFlags & 10256) for(t = t.child; t !== null;)Dl(e, t, n, r), t = t.sibling;
        }
        function Dl(e, t, n, r) {
            var i = t.flags;
            switch(t.tag){
                case 0:
                case 11:
                case 15:
                    El(e, t, n, r), i & 2048 && Hc(9, t);
                    break;
                case 1:
                    El(e, t, n, r);
                    break;
                case 3:
                    El(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && fa(e)));
                    break;
                case 12:
                    if (i & 2048) {
                        El(e, t, n, r), e = t.stateNode;
                        try {
                            var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
                            typeof s == `function` && s(o, t.alternate === null ? `mount` : `update`, e.passiveEffectDuration, -0);
                        } catch (e) {
                            Z(t, t.return, e);
                        }
                    } else El(e, t, n, r);
                    break;
                case 31:
                    El(e, t, n, r);
                    break;
                case 13:
                    El(e, t, n, r);
                    break;
                case 23:
                    break;
                case 22:
                    a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? El(e, t, n, r) : (a._visibility |= 2, Ol(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? El(e, t, n, r) : kl(e, t), i & 2048 && wl(o, t);
                    break;
                case 24:
                    El(e, t, n, r), i & 2048 && Tl(t.alternate, t);
                    break;
                default:
                    El(e, t, n, r);
            }
        }
        function Ol(e, t, n, r, i) {
            for(i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;){
                var a = e, o = t, s = n, c = r, l = o.flags;
                switch(o.tag){
                    case 0:
                    case 11:
                    case 15:
                        Ol(a, o, s, c, i), Hc(8, o);
                        break;
                    case 23:
                        break;
                    case 22:
                        var u = o.stateNode;
                        o.memoizedState === null ? (u._visibility |= 2, Ol(a, o, s, c, i)) : u._visibility & 2 ? Ol(a, o, s, c, i) : kl(a, o), i && l & 2048 && wl(o.alternate, o);
                        break;
                    case 24:
                        Ol(a, o, s, c, i), i && l & 2048 && Tl(o.alternate, o);
                        break;
                    default:
                        Ol(a, o, s, c, i);
                }
                t = t.sibling;
            }
        }
        function kl(e, t) {
            if (t.subtreeFlags & 10256) for(t = t.child; t !== null;){
                var n = e, r = t, i = r.flags;
                switch(r.tag){
                    case 22:
                        kl(n, r), i & 2048 && wl(r.alternate, r);
                        break;
                    case 24:
                        kl(n, r), i & 2048 && Tl(r.alternate, r);
                        break;
                    default:
                        kl(n, r);
                }
                t = t.sibling;
            }
        }
        var Al = 8192;
        function jl(e, t, n) {
            if (e.subtreeFlags & Al) for(e = e.child; e !== null;)Ml(e, t, n), e = e.sibling;
        }
        function Ml(e, t, n) {
            switch(e.tag){
                case 26:
                    jl(e, t, n), e.flags & Al && e.memoizedState !== null && Gf(n, _l, e.memoizedState, e.memoizedProps);
                    break;
                case 5:
                    jl(e, t, n);
                    break;
                case 3:
                case 4:
                    var r = _l;
                    _l = gf(e.stateNode.containerInfo), jl(e, t, n), _l = r;
                    break;
                case 22:
                    e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Al, Al = 16777216, jl(e, t, n), Al = r) : jl(e, t, n));
                    break;
                default:
                    jl(e, t, n);
            }
        }
        function Nl(e) {
            var t = e.alternate;
            if (t !== null && (e = t.child, e !== null)) {
                t.child = null;
                do t = e.sibling, e.sibling = null, e = t;
                while (e !== null);
            }
        }
        function Pl(e) {
            var t = e.deletions;
            if (e.flags & 16) {
                if (t !== null) for(var n = 0; n < t.length; n++){
                    var r = t[n];
                    al = r, Ll(r, e);
                }
                Nl(e);
            }
            if (e.subtreeFlags & 10256) for(e = e.child; e !== null;)Fl(e), e = e.sibling;
        }
        function Fl(e) {
            switch(e.tag){
                case 0:
                case 11:
                case 15:
                    Pl(e), e.flags & 2048 && Uc(9, e, e.return);
                    break;
                case 3:
                    Pl(e);
                    break;
                case 12:
                    Pl(e);
                    break;
                case 22:
                    var t = e.stateNode;
                    e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Il(e)) : Pl(e);
                    break;
                default:
                    Pl(e);
            }
        }
        function Il(e) {
            var t = e.deletions;
            if (e.flags & 16) {
                if (t !== null) for(var n = 0; n < t.length; n++){
                    var r = t[n];
                    al = r, Ll(r, e);
                }
                Nl(e);
            }
            for(e = e.child; e !== null;){
                switch(t = e, t.tag){
                    case 0:
                    case 11:
                    case 15:
                        Uc(8, t, t.return), Il(t);
                        break;
                    case 22:
                        n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Il(t));
                        break;
                    default:
                        Il(t);
                }
                e = e.sibling;
            }
        }
        function Ll(e, t) {
            for(; al !== null;){
                var n = al;
                switch(n.tag){
                    case 0:
                    case 11:
                    case 15:
                        Uc(8, n, t);
                        break;
                    case 23:
                    case 22:
                        if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                            var r = n.memoizedState.cachePool.pool;
                            r != null && r.refCount++;
                        }
                        break;
                    case 24:
                        fa(n.memoizedState.cache);
                }
                if (r = n.child, r !== null) r.return = n, al = r;
                else a: for(n = e; al !== null;){
                    r = al;
                    var i = r.sibling, a = r.return;
                    if (cl(r), r === n) {
                        al = null;
                        break a;
                    }
                    if (i !== null) {
                        i.return = a, al = i;
                        break a;
                    }
                    al = a;
                }
            }
        }
        var Rl = {
            getCacheForType: function(e) {
                var t = aa(I), n = t.data.get(e);
                return n === void 0 && (n = e(), t.data.set(e, n)), n;
            },
            cacheSignal: function() {
                return aa(I).controller.signal;
            }
        }, zl = typeof WeakMap == `function` ? WeakMap : Map, G = 0, K = null, q = null, J = 0, Y = 0, Bl = null, Vl = !1, Hl = !1, Ul = !1, Wl = 0, X = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = null, Zl = null, Ql = !1, $l = 0, eu = 0, tu = 1 / 0, nu = null, ru = null, iu = 0, au = null, ou = null, su = 0, cu = 0, lu = null, uu = null, du = 0, fu = null;
        function pu() {
            return G & 2 && J !== 0 ? J & -J : w.T === null ? lt() : dd();
        }
        function mu() {
            if (Jl === 0) if (!(J & 536870912) || F) {
                var e = Je;
                Je <<= 1, !(Je & 3932160) && (Je = 262144), Jl = e;
            } else Jl = 536870912;
            return e = oo.current, e !== null && (e.flags |= 32), Jl;
        }
        function hu(e, t, n) {
            (e === K && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (Su(e, 0), yu(e, J, Jl, !1)), nt(e, n), (!(G & 2) || e !== K) && (e === K && (!(G & 2) && (Kl |= n), X === 4 && yu(e, J, Jl, !1)), rd(e));
        }
        function gu(e, t, n) {
            if (G & 6) throw Error(a(327));
            var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Qe(e, t), i = r ? Au(e, t) : Ou(e, t, !0), o = r;
            do {
                if (i === 0) {
                    Hl && !r && yu(e, t, 0, !1);
                    break;
                } else {
                    if (n = e.current.alternate, o && !vu(n)) {
                        i = Ou(e, t, !1), o = !1;
                        continue;
                    }
                    if (i === 2) {
                        if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
                        else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
                        if (s !== 0) {
                            t = s;
                            a: {
                                var c = e;
                                i = Xl;
                                var l = c.current.memoizedState.isDehydrated;
                                if (l && (Su(c, s).flags |= 256), s = Ou(c, s, !1), s !== 2) {
                                    if (Ul && !l) {
                                        c.errorRecoveryDisabledLanes |= o, Kl |= o, i = 4;
                                        break a;
                                    }
                                    o = Zl, Zl = i, o !== null && (Zl === null ? Zl = o : Zl.push.apply(Zl, o));
                                }
                                i = s;
                            }
                            if (o = !1, i !== 2) continue;
                        }
                    }
                    if (i === 1) {
                        Su(e, 0), yu(e, t, 0, !0);
                        break;
                    }
                    a: {
                        switch(r = e, o = i, o){
                            case 0:
                            case 1:
                                throw Error(a(345));
                            case 4:
                                if ((t & 4194048) !== t) break;
                            case 6:
                                yu(r, t, Jl, !Vl);
                                break a;
                            case 2:
                                Zl = null;
                                break;
                            case 3:
                            case 5:
                                break;
                            default:
                                throw Error(a(329));
                        }
                        if ((t & 62914560) === t && (i = $l + 300 - Ne(), 10 < i)) {
                            if (yu(r, t, Jl, !Vl), Ze(r, 0, !0) !== 0) break a;
                            su = t, r.timeoutHandle = Kd(_u.bind(null, r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Vl, o, `Throttled`, -0, 0), i);
                            break a;
                        }
                        _u(r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Vl, o, null, -0, 0);
                    }
                }
                break;
            }while (1);
            rd(e);
        }
        function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
            if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
                d = {
                    stylesheets: null,
                    count: 0,
                    imgCount: 0,
                    imgBytes: 0,
                    suspenseyImages: [],
                    waitingForImages: !0,
                    waitingForViewTransition: !1,
                    unsuspend: an
                }, Ml(t, a, d);
                var m = (a & 62914560) === a ? $l - Ne() : (a & 4194048) === a ? eu - Ne() : 0;
                if (m = qf(d, m), m !== null) {
                    su = a, e.cancelPendingCommit = m(Lu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), yu(e, a, o, !l);
                    return;
                }
            }
            Lu(e, t, a, n, r, i, o, s, c);
        }
        function vu(e) {
            for(var t = e;;){
                var n = t.tag;
                if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for(var r = 0; r < n.length; r++){
                    var i = n[r], a = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!Dr(a(), i)) return !1;
                    } catch  {
                        return !1;
                    }
                }
                if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
                else {
                    if (t === e) break;
                    for(; t.sibling === null;){
                        if (t.return === null || t.return === e) return !0;
                        t = t.return;
                    }
                    t.sibling.return = t.return, t = t.sibling;
                }
            }
            return !0;
        }
        function yu(e, t, n, r) {
            t &= ~ql, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
            for(var i = t; 0 < i;){
                var a = 31 - Ue(i), o = 1 << a;
                r[a] = -1, i &= ~o;
            }
            n !== 0 && it(e, n, t);
        }
        function bu() {
            return G & 6 ? !0 : (id(0, !1), !1);
        }
        function xu() {
            if (q !== null) {
                if (Y === 0) var e = q.return;
                else e = q, Zi = Xi = null, Ao(e), Fa = null, Ia = 0, e = q;
                for(; e !== null;)Vc(e.alternate, e), e = e.return;
                q = null;
            }
        }
        function Su(e, t) {
            var n = e.timeoutHandle;
            n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), su = 0, xu(), K = e, q = n = hi(e.current, null), J = t, Y = 0, Bl = null, Vl = !1, Hl = Qe(e, t), Ul = !1, Yl = Jl = ql = Kl = Gl = X = 0, Zl = Xl = null, Ql = !1, t & 8 && (t |= t & 32);
            var r = e.entangledLanes;
            if (r !== 0) for(e = e.entanglements, r &= t; 0 < r;){
                var i = 31 - Ue(r), a = 1 << i;
                t |= e[i], r &= ~a;
            }
            return Wl = t, ai(), n;
        }
        function Cu(e, t) {
            R = null, w.H = zs, t === Ta || t === Da ? (t = Na(), Y = 3) : t === Ea ? (t = Na(), Y = 4) : Y = t === rc ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1, Bl = t, q === null && (X = 1, Zs(e, Ci(t, e.current)));
        }
        function wu() {
            var e = oo.current;
            return e === null ? !0 : (J & 4194048) === J ? so === null : (J & 62914560) === J || J & 536870912 ? e === so : !1;
        }
        function Tu() {
            var e = w.H;
            return w.H = zs, e === null ? zs : e;
        }
        function Eu() {
            var e = w.A;
            return w.A = Rl, e;
        }
        function Du() {
            X = 4, Vl || (J & 4194048) !== J && oo.current !== null || (Hl = !0), !(Gl & 134217727) && !(Kl & 134217727) || K === null || yu(K, J, Jl, !1);
        }
        function Ou(e, t, n) {
            var r = G;
            G |= 2;
            var i = Tu(), a = Eu();
            (K !== e || J !== t) && (nu = null, Su(e, t)), t = !1;
            var o = X;
            a: do try {
                if (Y !== 0 && q !== null) {
                    var s = q, c = Bl;
                    switch(Y){
                        case 8:
                            xu(), o = 6;
                            break a;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            oo.current === null && (t = !0);
                            var l = Y;
                            if (Y = 0, Bl = null, Pu(e, s, c, l), n && Hl) {
                                o = 0;
                                break a;
                            }
                            break;
                        default:
                            l = Y, Y = 0, Bl = null, Pu(e, s, c, l);
                    }
                }
                ku(), o = X;
                break;
            } catch (t) {
                Cu(e, t);
            }
            while (1);
            return t && e.shellSuspendCounter++, Zi = Xi = null, G = r, w.H = i, w.A = a, q === null && (K = null, J = 0, ai()), o;
        }
        function ku() {
            for(; q !== null;)Mu(q);
        }
        function Au(e, t) {
            var n = G;
            G |= 2;
            var r = Tu(), i = Eu();
            K !== e || J !== t ? (nu = null, tu = Ne() + 500, Su(e, t)) : Hl = Qe(e, t);
            a: do try {
                if (Y !== 0 && q !== null) {
                    t = q;
                    var o = Bl;
                    b: switch(Y){
                        case 1:
                            Y = 0, Bl = null, Pu(e, t, o, 1);
                            break;
                        case 2:
                        case 9:
                            if (ka(o)) {
                                Y = 0, Bl = null, Nu(t);
                                break;
                            }
                            t = function() {
                                Y !== 2 && Y !== 9 || K !== e || (Y = 7), rd(e);
                            }, o.then(t, t);
                            break a;
                        case 3:
                            Y = 7;
                            break a;
                        case 4:
                            Y = 5;
                            break a;
                        case 7:
                            ka(o) ? (Y = 0, Bl = null, Nu(t)) : (Y = 0, Bl = null, Pu(e, t, o, 7));
                            break;
                        case 5:
                            var s = null;
                            switch(q.tag){
                                case 26:
                                    s = q.memoizedState;
                                case 5:
                                case 27:
                                    var c = q;
                                    if (s ? Wf(s) : c.stateNode.complete) {
                                        Y = 0, Bl = null;
                                        var l = c.sibling;
                                        if (l !== null) q = l;
                                        else {
                                            var u = c.return;
                                            u === null ? q = null : (q = u, Fu(u));
                                        }
                                        break b;
                                    }
                            }
                            Y = 0, Bl = null, Pu(e, t, o, 5);
                            break;
                        case 6:
                            Y = 0, Bl = null, Pu(e, t, o, 6);
                            break;
                        case 8:
                            xu(), X = 6;
                            break a;
                        default:
                            throw Error(a(462));
                    }
                }
                ju();
                break;
            } catch (t) {
                Cu(e, t);
            }
            while (1);
            return Zi = Xi = null, w.H = r, w.A = i, G = n, q === null ? (K = null, J = 0, ai(), X) : 0;
        }
        function ju() {
            for(; q !== null && !je();)Mu(q);
        }
        function Mu(e) {
            var t = Nc(e.alternate, e, Wl);
            e.memoizedProps = e.pendingProps, t === null ? Fu(e) : q = t;
        }
        function Nu(e) {
            var t = e, n = t.alternate;
            switch(t.tag){
                case 15:
                case 0:
                    t = _c(n, t, t.pendingProps, t.type, void 0, J);
                    break;
                case 11:
                    t = _c(n, t, t.pendingProps, t.type.render, t.ref, J);
                    break;
                case 5:
                    Ao(t);
                default:
                    Vc(n, t), t = q = gi(t, Wl), t = Nc(n, t, Wl);
            }
            e.memoizedProps = e.pendingProps, t === null ? Fu(e) : q = t;
        }
        function Pu(e, t, n, r) {
            Zi = Xi = null, Ao(t), Fa = null, Ia = 0;
            var i = t.return;
            try {
                if (nc(e, i, t, n, J)) {
                    X = 1, Zs(e, Ci(n, e.current)), q = null;
                    return;
                }
            } catch (t) {
                if (i !== null) throw q = i, t;
                X = 1, Zs(e, Ci(n, e.current)), q = null;
                return;
            }
            t.flags & 32768 ? (F || r === 1 ? e = !0 : Hl || J & 536870912 ? e = !1 : (Vl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = oo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Iu(t, e)) : Fu(t);
        }
        function Fu(e) {
            var t = e;
            do {
                if (t.flags & 32768) {
                    Iu(t, Vl);
                    return;
                }
                e = t.return;
                var n = zc(t.alternate, t, Wl);
                if (n !== null) {
                    q = n;
                    return;
                }
                if (t = t.sibling, t !== null) {
                    q = t;
                    return;
                }
                q = t = e;
            }while (t !== null);
            X === 0 && (X = 5);
        }
        function Iu(e, t) {
            do {
                var n = Bc(e.alternate, e);
                if (n !== null) {
                    n.flags &= 32767, q = n;
                    return;
                }
                if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
                    q = e;
                    return;
                }
                q = e = n;
            }while (e !== null);
            X = 6, q = null;
        }
        function Lu(e, t, n, r, i, o, s, c, l) {
            e.cancelPendingCommit = null;
            do Hu();
            while (iu !== 0);
            if (G & 6) throw Error(a(327));
            if (t !== null) {
                if (t === e.current) throw Error(a(177));
                if (o = t.lanes | t.childLanes, o |= ii, rt(e, n, o, s, c, l), e === K && (q = K = null, J = 0), ou = t, au = e, su = n, cu = o, lu = i, uu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Xu(A, function() {
                    return Uu(), null;
                })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
                    r = w.T, w.T = null, i = T.p, T.p = 2, s = G, G |= 4;
                    try {
                        ol(e, t, n);
                    } finally{
                        G = s, T.p = i, w.T = r;
                    }
                }
                iu = 1, Ru(), zu(), Bu();
            }
        }
        function Ru() {
            if (iu === 1) {
                iu = 0;
                var e = au, t = ou, n = (t.flags & 13878) != 0;
                if (t.subtreeFlags & 13878 || n) {
                    n = w.T, w.T = null;
                    var r = T.p;
                    T.p = 2;
                    var i = G;
                    G |= 4;
                    try {
                        vl(t, e);
                        var a = zd, o = Mr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
                        if (o !== s && s && s.ownerDocument && jr(s.ownerDocument.documentElement, s)) {
                            if (c !== null && Nr(s)) {
                                var l = c.start, u = c.end;
                                if (u === void 0 && (u = l), `selectionStart` in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
                                else {
                                    var d = s.ownerDocument || document, f = d && d.defaultView || window;
                                    if (f.getSelection) {
                                        var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
                                        !p.extend && h > g && (o = g, g = h, h = o);
                                        var _ = Ar(s, h), v = Ar(s, g);
                                        if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
                                            var y = d.createRange();
                                            y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
                                        }
                                    }
                                }
                            }
                            for(d = [], p = s; p = p.parentNode;)p.nodeType === 1 && d.push({
                                element: p,
                                left: p.scrollLeft,
                                top: p.scrollTop
                            });
                            for(typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++){
                                var b = d[s];
                                b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
                            }
                        }
                        sp = !!Rd, zd = Rd = null;
                    } finally{
                        G = i, T.p = r, w.T = n;
                    }
                }
                e.current = t, iu = 2;
            }
        }
        function zu() {
            if (iu === 2) {
                iu = 0;
                var e = au, t = ou, n = (t.flags & 8772) != 0;
                if (t.subtreeFlags & 8772 || n) {
                    n = w.T, w.T = null;
                    var r = T.p;
                    T.p = 2;
                    var i = G;
                    G |= 4;
                    try {
                        sl(e, t.alternate, t);
                    } finally{
                        G = i, T.p = r, w.T = n;
                    }
                }
                iu = 3;
            }
        }
        function Bu() {
            if (iu === 4 || iu === 3) {
                iu = 0, Me();
                var e = au, t = ou, n = su, r = uu;
                t.subtreeFlags & 10256 || t.flags & 10256 ? iu = 5 : (iu = 0, ou = au = null, Vu(e, e.pendingLanes));
                var i = e.pendingLanes;
                if (i === 0 && (ru = null), ct(n), t = t.stateNode, He && typeof He.onCommitFiberRoot == `function`) try {
                    He.onCommitFiberRoot(Ve, t, void 0, (t.current.flags & 128) == 128);
                } catch  {}
                if (r !== null) {
                    t = w.T, i = T.p, T.p = 2, w.T = null;
                    try {
                        for(var a = e.onRecoverableError, o = 0; o < r.length; o++){
                            var s = r[o];
                            a(s.value, {
                                componentStack: s.stack
                            });
                        }
                    } finally{
                        w.T = t, T.p = i;
                    }
                }
                su & 3 && Hu(), rd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === fu ? du++ : (du = 0, fu = e) : du = 0, id(0, !1);
            }
        }
        function Vu(e, t) {
            (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, fa(t)));
        }
        function Hu() {
            return Ru(), zu(), Bu(), Uu();
        }
        function Uu() {
            if (iu !== 5) return !1;
            var e = au, t = cu;
            cu = 0;
            var n = ct(su), r = w.T, i = T.p;
            try {
                T.p = 32 > n ? 32 : n, w.T = null, n = lu, lu = null;
                var o = au, s = su;
                if (iu = 0, ou = au = null, su = 0, G & 6) throw Error(a(331));
                var c = G;
                if (G |= 4, Fl(o.current), Dl(o, o.current, s, n), G = c, id(0, !1), He && typeof He.onPostCommitFiberRoot == `function`) try {
                    He.onPostCommitFiberRoot(Ve, o);
                } catch  {}
                return !0;
            } finally{
                T.p = i, w.T = r, Vu(e, t);
            }
        }
        function Wu(e, t, n) {
            t = Ci(n, t), t = $s(e.stateNode, t, 2), e = qa(e, t, 2), e !== null && (nt(e, 2), rd(e));
        }
        function Z(e, t, n) {
            if (e.tag === 3) Wu(e, e, n);
            else for(; t !== null;){
                if (t.tag === 3) {
                    Wu(t, e, n);
                    break;
                } else if (t.tag === 1) {
                    var r = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (ru === null || !ru.has(r))) {
                        e = Ci(n, e), n = ec(2), r = qa(t, n, 2), r !== null && (tc(n, r, t, e), nt(r, 2), rd(r));
                        break;
                    }
                }
                t = t.return;
            }
        }
        function Gu(e, t, n) {
            var r = e.pingCache;
            if (r === null) {
                r = e.pingCache = new zl;
                var i = new Set;
                r.set(t, i);
            } else i = r.get(t), i === void 0 && (i = new Set, r.set(t, i));
            i.has(n) || (Ul = !0, i.add(n), e = Ku.bind(null, e, t, n), t.then(e, e));
        }
        function Ku(e, t, n) {
            var r = e.pingCache;
            r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, K === e && (J & n) === n && (X === 4 || X === 3 && (J & 62914560) === J && 300 > Ne() - $l ? !(G & 2) && Su(e, 0) : ql |= n, Yl === J && (Yl = 0)), rd(e);
        }
        function qu(e, t) {
            t === 0 && (t = et()), e = ci(e, t), e !== null && (nt(e, t), rd(e));
        }
        function Ju(e) {
            var t = e.memoizedState, n = 0;
            t !== null && (n = t.retryLane), qu(e, n);
        }
        function Yu(e, t) {
            var n = 0;
            switch(e.tag){
                case 31:
                case 13:
                    var r = e.stateNode, i = e.memoizedState;
                    i !== null && (n = i.retryLane);
                    break;
                case 19:
                    r = e.stateNode;
                    break;
                case 22:
                    r = e.stateNode._retryCache;
                    break;
                default:
                    throw Error(a(314));
            }
            r !== null && r.delete(t), qu(e, n);
        }
        function Xu(e, t) {
            return ke(e, t);
        }
        var Zu = null, Qu = null, $u = !1, ed = !1, td = !1, nd = 0;
        function rd(e) {
            e !== Qu && e.next === null && (Qu === null ? Zu = Qu = e : Qu = Qu.next = e), ed = !0, $u || ($u = !0, ud());
        }
        function id(e, t) {
            if (!td && ed) {
                td = !0;
                do for(var n = !1, r = Zu; r !== null;){
                    if (!t) if (e !== 0) {
                        var i = r.pendingLanes;
                        if (i === 0) var a = 0;
                        else {
                            var o = r.suspendedLanes, s = r.pingedLanes;
                            a = (1 << 31 - Ue(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
                        }
                        a !== 0 && (n = !0, ld(r, a));
                    } else a = J, a = Ze(r, r === K ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Qe(r, a) || (n = !0, ld(r, a));
                    r = r.next;
                }
                while (n);
                td = !1;
            }
        }
        function ad() {
            od();
        }
        function od() {
            ed = $u = !1;
            var e = 0;
            nd !== 0 && Gd() && (e = nd);
            for(var t = Ne(), n = null, r = Zu; r !== null;){
                var i = r.next, a = sd(r, t);
                a === 0 ? (r.next = null, n === null ? Zu = i : n.next = i, i === null && (Qu = n)) : (n = r, (e !== 0 || a & 3) && (ed = !0)), r = i;
            }
            iu !== 0 && iu !== 5 || id(e, !1), nd !== 0 && (nd = 0);
        }
        function sd(e, t) {
            for(var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;){
                var o = 31 - Ue(a), s = 1 << o, c = i[o];
                c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = $e(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
            }
            if (t = K, n = J, n = Ze(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ae(r), e.callbackNode = null, e.callbackPriority = 0;
            if (!(n & 3) || Qe(e, n)) {
                if (t = n & -n, t === e.callbackPriority) return t;
                switch(r !== null && Ae(r), ct(n)){
                    case 2:
                    case 8:
                        n = Le;
                        break;
                    case 32:
                        n = A;
                        break;
                    case 268435456:
                        n = j;
                        break;
                    default:
                        n = A;
                }
                return r = cd.bind(null, e), n = ke(n, r), e.callbackPriority = t, e.callbackNode = n, t;
            }
            return r !== null && r !== null && Ae(r), e.callbackPriority = 2, e.callbackNode = null, 2;
        }
        function cd(e, t) {
            if (iu !== 0 && iu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
            var n = e.callbackNode;
            if (Hu() && e.callbackNode !== n) return null;
            var r = J;
            return r = Ze(e, e === K ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (gu(e, r, t), sd(e, Ne()), e.callbackNode != null && e.callbackNode === n ? cd.bind(null, e) : null);
        }
        function ld(e, t) {
            if (Hu()) return null;
            gu(e, t, !0);
        }
        function ud() {
            Yd(function() {
                G & 6 ? ke(k, ad) : od();
            });
        }
        function dd() {
            if (nd === 0) {
                var e = ha;
                e === 0 && (e = qe, qe <<= 1, !(qe & 261888) && (qe = 256)), nd = e;
            }
            return nd;
        }
        function fd(e) {
            return e == null || typeof e == `symbol` || typeof e == `boolean` ? null : typeof e == `function` ? e : rn(`` + e);
        }
        function pd(e, t) {
            var n = t.ownerDocument.createElement(`input`);
            return n.name = t.name, n.value = t.value, e.id && n.setAttribute(`form`, e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
        }
        function md(e, t, n, r, i) {
            if (t === `submit` && n && n.stateNode === i) {
                var a = fd((i[N] || null).action), o = r.submitter;
                o && (t = (t = o[N] || null) ? fd(t.formAction) : o.getAttribute(`formAction`), t !== null && (a = t, o = null));
                var s = new En(`action`, `action`, null, r, i);
                e.push({
                    event: s,
                    listeners: [
                        {
                            instance: null,
                            listener: function() {
                                if (r.defaultPrevented) {
                                    if (nd !== 0) {
                                        var e = o ? pd(i, o) : new FormData(i);
                                        Ts(n, {
                                            pending: !0,
                                            data: e,
                                            method: i.method,
                                            action: a
                                        }, null, e);
                                    }
                                } else typeof a == `function` && (s.preventDefault(), e = o ? pd(i, o) : new FormData(i), Ts(n, {
                                    pending: !0,
                                    data: e,
                                    method: i.method,
                                    action: a
                                }, a, e));
                            },
                            currentTarget: i
                        }
                    ]
                });
            }
        }
        for(var hd = 0; hd < $r.length; hd++){
            var gd = $r[hd];
            ei(gd.toLowerCase(), `on` + (gd[0].toUpperCase() + gd.slice(1)));
        }
        ei(Gr, `onAnimationEnd`), ei(Kr, `onAnimationIteration`), ei(qr, `onAnimationStart`), ei(`dblclick`, `onDoubleClick`), ei(`focusin`, `onFocus`), ei(`focusout`, `onBlur`), ei(Jr, `onTransitionRun`), ei(Yr, `onTransitionStart`), ei(Xr, `onTransitionCancel`), ei(Zr, `onTransitionEnd`), Ot(`onMouseEnter`, [
            `mouseout`,
            `mouseover`
        ]), Ot(`onMouseLeave`, [
            `mouseout`,
            `mouseover`
        ]), Ot(`onPointerEnter`, [
            `pointerout`,
            `pointerover`
        ]), Ot(`onPointerLeave`, [
            `pointerout`,
            `pointerover`
        ]), Dt(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Dt(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Dt(`onBeforeInput`, [
            `compositionend`,
            `keypress`,
            `textInput`,
            `paste`
        ]), Dt(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Dt(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Dt(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
        var _d = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), vd = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));
        function yd(e, t) {
            t = (t & 4) != 0;
            for(var n = 0; n < e.length; n++){
                var r = e[n], i = r.event;
                r = r.listeners;
                a: {
                    var a = void 0;
                    if (t) for(var o = r.length - 1; 0 <= o; o--){
                        var s = r[o], c = s.instance, l = s.currentTarget;
                        if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
                        a = s, i.currentTarget = l;
                        try {
                            a(i);
                        } catch (e) {
                            ti(e);
                        }
                        i.currentTarget = null, a = c;
                    }
                    else for(o = 0; o < r.length; o++){
                        if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
                        a = s, i.currentTarget = l;
                        try {
                            a(i);
                        } catch (e) {
                            ti(e);
                        }
                        i.currentTarget = null, a = c;
                    }
                }
            }
        }
        function Q(e, t) {
            var n = t[mt];
            n === void 0 && (n = t[mt] = new Set);
            var r = e + `__bubble`;
            n.has(r) || (Cd(t, e, 2, !1), n.add(r));
        }
        function bd(e, t, n) {
            var r = 0;
            t && (r |= 4), Cd(n, e, r, t);
        }
        var xd = `_reactListening` + Math.random().toString(36).slice(2);
        function Sd(e) {
            if (!e[xd]) {
                e[xd] = !0, Tt.forEach(function(t) {
                    t !== `selectionchange` && (vd.has(t) || bd(t, !1, e), bd(t, !0, e));
                });
                var t = e.nodeType === 9 ? e : e.ownerDocument;
                t === null || t[xd] || (t[xd] = !0, bd(`selectionchange`, !1, t));
            }
        }
        function Cd(e, t, n, r) {
            switch(mp(t)){
                case 2:
                    var i = cp;
                    break;
                case 8:
                    i = lp;
                    break;
                default:
                    i = up;
            }
            n = i.bind(null, t, n, e), i = void 0, !hn || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
                capture: !0,
                passive: i
            }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, {
                passive: i
            });
        }
        function wd(e, t, n, r, i) {
            var a = r;
            if (!(t & 1) && !(t & 2) && r !== null) a: for(;;){
                if (r === null) return;
                var o = r.tag;
                if (o === 3 || o === 4) {
                    var c = r.stateNode.containerInfo;
                    if (c === i) break;
                    if (o === 4) for(o = r.return; o !== null;){
                        var l = o.tag;
                        if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
                        o = o.return;
                    }
                    for(; c !== null;){
                        if (o = bt(c), o === null) return;
                        if (l = o.tag, l === 5 || l === 6 || l === 26 || l === 27) {
                            r = a = o;
                            continue a;
                        }
                        c = c.parentNode;
                    }
                }
                r = r.return;
            }
            fn(function() {
                var r = a, i = sn(n), o = [];
                a: {
                    var c = Qr.get(e);
                    if (c !== void 0) {
                        var l = En, u = e;
                        switch(e){
                            case `keypress`:
                                if (xn(n) === 0) break a;
                            case `keydown`:
                            case `keyup`:
                                l = Wn;
                                break;
                            case `focusin`:
                                u = `focus`, l = Fn;
                                break;
                            case `focusout`:
                                u = `blur`, l = Fn;
                                break;
                            case `beforeblur`:
                            case `afterblur`:
                                l = Fn;
                                break;
                            case `click`:
                                if (n.button === 2) break a;
                            case `auxclick`:
                            case `dblclick`:
                            case `mousedown`:
                            case `mousemove`:
                            case `mouseup`:
                            case `mouseout`:
                            case `mouseover`:
                            case `contextmenu`:
                                l = Nn;
                                break;
                            case `drag`:
                            case `dragend`:
                            case `dragenter`:
                            case `dragexit`:
                            case `dragleave`:
                            case `dragover`:
                            case `dragstart`:
                            case `drop`:
                                l = Pn;
                                break;
                            case `touchcancel`:
                            case `touchend`:
                            case `touchmove`:
                            case `touchstart`:
                                l = Kn;
                                break;
                            case Gr:
                            case Kr:
                            case qr:
                                l = In;
                                break;
                            case Zr:
                                l = qn;
                                break;
                            case `scroll`:
                            case `scrollend`:
                                l = On;
                                break;
                            case `wheel`:
                                l = Jn;
                                break;
                            case `copy`:
                            case `cut`:
                            case `paste`:
                                l = Ln;
                                break;
                            case `gotpointercapture`:
                            case `lostpointercapture`:
                            case `pointercancel`:
                            case `pointerdown`:
                            case `pointermove`:
                            case `pointerout`:
                            case `pointerover`:
                            case `pointerup`:
                                l = Gn;
                                break;
                            case `toggle`:
                            case `beforetoggle`:
                                l = Yn;
                        }
                        var d = (t & 4) != 0, f = !d && (e === `scroll` || e === `scrollend`), p = d ? c === null ? null : c + `Capture` : c;
                        d = [];
                        for(var m = r, h; m !== null;){
                            var g = m;
                            if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = pn(m, p), g != null && d.push(Td(m, g, h))), f) break;
                            m = m.return;
                        }
                        0 < d.length && (c = new l(c, u, null, n, i), o.push({
                            event: c,
                            listeners: d
                        }));
                    }
                }
                if (!(t & 7)) {
                    a: {
                        if (c = e === `mouseover` || e === `pointerover`, l = e === `mouseout` || e === `pointerout`, c && n !== on && (u = n.relatedTarget || n.fromElement) && (bt(u) || u[pt])) break a;
                        if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? bt(u) : null, u !== null && (f = s(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
                            if (d = Nn, g = `onMouseLeave`, p = `onMouseEnter`, m = `mouse`, (e === `pointerout` || e === `pointerover`) && (d = Gn, g = `onPointerLeave`, p = `onPointerEnter`, m = `pointer`), f = l == null ? c : St(l), h = u == null ? c : St(u), c = new d(g, m + `leave`, l, n, i), c.target = f, c.relatedTarget = h, g = null, bt(i) === r && (d = new d(p, m + `enter`, u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
                                for(d = Dd, p = l, m = u, h = 0, g = p; g; g = d(g))h++;
                                g = 0;
                                for(var _ = m; _; _ = d(_))g++;
                                for(; 0 < h - g;)p = d(p), h--;
                                for(; 0 < g - h;)m = d(m), g--;
                                for(; h--;){
                                    if (p === m || m !== null && p === m.alternate) {
                                        d = p;
                                        break b;
                                    }
                                    p = d(p), m = d(m);
                                }
                                d = null;
                            }
                            else d = null;
                            l !== null && Od(o, c, l, d, !1), u !== null && f !== null && Od(o, f, u, d, !0);
                        }
                    }
                    a: {
                        if (c = r ? St(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === `select` || l === `input` && c.type === `file`) var v = hr;
                        else if (lr(c)) if (gr) v = Tr;
                        else {
                            v = Cr;
                            var y = Sr;
                        }
                        else l = c.nodeName, !l || l.toLowerCase() !== `input` || c.type !== `checkbox` && c.type !== `radio` ? r && en(r.elementType) && (v = hr) : v = wr;
                        if (v &&= v(e, r)) {
                            ur(o, v, n, i);
                            break a;
                        }
                        y && y(e, c, r), e === `focusout` && r && c.type === `number` && r.memoizedProps.value != null && Kt(c, `number`, c.value);
                    }
                    switch(y = r ? St(r) : window, e){
                        case `focusin`:
                            (lr(y) || y.contentEditable === `true`) && (Fr = y, Ir = r, Lr = null);
                            break;
                        case `focusout`:
                            Lr = Ir = Fr = null;
                            break;
                        case `mousedown`:
                            Rr = !0;
                            break;
                        case `contextmenu`:
                        case `mouseup`:
                        case `dragend`:
                            Rr = !1, zr(o, n, i);
                            break;
                        case `selectionchange`:
                            if (Pr) break;
                        case `keydown`:
                        case `keyup`:
                            zr(o, n, i);
                    }
                    var b;
                    if (Zn) b: {
                        switch(e){
                            case `compositionstart`:
                                var x = `onCompositionStart`;
                                break b;
                            case `compositionend`:
                                x = `onCompositionEnd`;
                                break b;
                            case `compositionupdate`:
                                x = `onCompositionUpdate`;
                                break b;
                        }
                        x = void 0;
                    }
                    else ar ? rr(e, n) && (x = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (x = `onCompositionStart`);
                    x && (er && n.locale !== `ko` && (ar || x !== `onCompositionStart` ? x === `onCompositionEnd` && ar && (b = bn()) : (_n = i, vn = `value` in _n ? _n.value : _n.textContent, ar = !0)), y = Ed(r, x), 0 < y.length && (x = new Rn(x, e, null, n, i), o.push({
                        event: x,
                        listeners: y
                    }), b ? x.data = b : (b = ir(n), b !== null && (x.data = b)))), (b = $n ? or(e, n) : sr(e, n)) && (x = Ed(r, `onBeforeInput`), 0 < x.length && (y = new Rn(`onBeforeInput`, `beforeinput`, null, n, i), o.push({
                        event: y,
                        listeners: x
                    }), y.data = b)), md(o, e, r, n, i);
                }
                yd(o, t);
            });
        }
        function Td(e, t, n) {
            return {
                instance: e,
                listener: t,
                currentTarget: n
            };
        }
        function Ed(e, t) {
            for(var n = t + `Capture`, r = []; e !== null;){
                var i = e, a = i.stateNode;
                if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = pn(e, n), i != null && r.unshift(Td(e, i, a)), i = pn(e, t), i != null && r.push(Td(e, i, a))), e.tag === 3) return r;
                e = e.return;
            }
            return [];
        }
        function Dd(e) {
            if (e === null) return null;
            do e = e.return;
            while (e && e.tag !== 5 && e.tag !== 27);
            return e || null;
        }
        function Od(e, t, n, r, i) {
            for(var a = t._reactName, o = []; n !== null && n !== r;){
                var s = n, c = s.alternate, l = s.stateNode;
                if (s = s.tag, c !== null && c === r) break;
                s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = pn(n, a), l != null && o.unshift(Td(n, l, c))) : i || (l = pn(n, a), l != null && o.push(Td(n, l, c)))), n = n.return;
            }
            o.length !== 0 && e.push({
                event: t,
                listeners: o
            });
        }
        var kd = /\r\n?/g, Ad = /\u0000|\uFFFD/g;
        function jd(e) {
            return (typeof e == `string` ? e : `` + e).replace(kd, `
`).replace(Ad, ``);
        }
        function Md(e, t) {
            return t = jd(t), jd(e) === t;
        }
        function $(e, t, n, r, i, o) {
            switch(n){
                case `children`:
                    typeof r == `string` ? t === `body` || t === `textarea` && r === `` || Xt(e, r) : (typeof r == `number` || typeof r == `bigint`) && t !== `body` && Xt(e, `` + r);
                    break;
                case `className`:
                    Pt(e, `class`, r);
                    break;
                case `tabIndex`:
                    Pt(e, `tabindex`, r);
                    break;
                case `dir`:
                case `role`:
                case `viewBox`:
                case `width`:
                case `height`:
                    Pt(e, n, r);
                    break;
                case `style`:
                    $t(e, r, o);
                    break;
                case `data`:
                    if (t !== `object`) {
                        Pt(e, `data`, r);
                        break;
                    }
                case `src`:
                case `href`:
                    if (r === `` && (t !== `a` || n !== `href`)) {
                        e.removeAttribute(n);
                        break;
                    }
                    if (r == null || typeof r == `function` || typeof r == `symbol` || typeof r == `boolean`) {
                        e.removeAttribute(n);
                        break;
                    }
                    r = rn(`` + r), e.setAttribute(n, r);
                    break;
                case `action`:
                case `formAction`:
                    if (typeof r == `function`) {
                        e.setAttribute(n, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
                        break;
                    } else typeof o == `function` && (n === `formAction` ? (t !== `input` && $(e, t, `name`, i.name, i, null), $(e, t, `formEncType`, i.formEncType, i, null), $(e, t, `formMethod`, i.formMethod, i, null), $(e, t, `formTarget`, i.formTarget, i, null)) : ($(e, t, `encType`, i.encType, i, null), $(e, t, `method`, i.method, i, null), $(e, t, `target`, i.target, i, null)));
                    if (r == null || typeof r == `symbol` || typeof r == `boolean`) {
                        e.removeAttribute(n);
                        break;
                    }
                    r = rn(`` + r), e.setAttribute(n, r);
                    break;
                case `onClick`:
                    r != null && (e.onclick = an);
                    break;
                case `onScroll`:
                    r != null && Q(`scroll`, e);
                    break;
                case `onScrollEnd`:
                    r != null && Q(`scrollend`, e);
                    break;
                case `dangerouslySetInnerHTML`:
                    if (r != null) {
                        if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
                        if (n = r.__html, n != null) {
                            if (i.children != null) throw Error(a(60));
                            e.innerHTML = n;
                        }
                    }
                    break;
                case `multiple`:
                    e.multiple = r && typeof r != `function` && typeof r != `symbol`;
                    break;
                case `muted`:
                    e.muted = r && typeof r != `function` && typeof r != `symbol`;
                    break;
                case `suppressContentEditableWarning`:
                case `suppressHydrationWarning`:
                case `defaultValue`:
                case `defaultChecked`:
                case `innerHTML`:
                case `ref`:
                    break;
                case `autoFocus`:
                    break;
                case `xlinkHref`:
                    if (r == null || typeof r == `function` || typeof r == `boolean` || typeof r == `symbol`) {
                        e.removeAttribute(`xlink:href`);
                        break;
                    }
                    n = rn(`` + r), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
                    break;
                case `contentEditable`:
                case `spellCheck`:
                case `draggable`:
                case `value`:
                case `autoReverse`:
                case `externalResourcesRequired`:
                case `focusable`:
                case `preserveAlpha`:
                    r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, `` + r) : e.removeAttribute(n);
                    break;
                case `inert`:
                case `allowFullScreen`:
                case `async`:
                case `autoPlay`:
                case `controls`:
                case `default`:
                case `defer`:
                case `disabled`:
                case `disablePictureInPicture`:
                case `disableRemotePlayback`:
                case `formNoValidate`:
                case `hidden`:
                case `loop`:
                case `noModule`:
                case `noValidate`:
                case `open`:
                case `playsInline`:
                case `readOnly`:
                case `required`:
                case `reversed`:
                case `scoped`:
                case `seamless`:
                case `itemScope`:
                    r && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, ``) : e.removeAttribute(n);
                    break;
                case `capture`:
                case `download`:
                    !0 === r ? e.setAttribute(n, ``) : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
                    break;
                case `cols`:
                case `rows`:
                case `size`:
                case `span`:
                    r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
                    break;
                case `rowSpan`:
                case `start`:
                    r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
                    break;
                case `popover`:
                    Q(`beforetoggle`, e), Q(`toggle`, e), Nt(e, `popover`, r);
                    break;
                case `xlinkActuate`:
                    Ft(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
                    break;
                case `xlinkArcrole`:
                    Ft(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
                    break;
                case `xlinkRole`:
                    Ft(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
                    break;
                case `xlinkShow`:
                    Ft(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
                    break;
                case `xlinkTitle`:
                    Ft(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
                    break;
                case `xlinkType`:
                    Ft(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
                    break;
                case `xmlBase`:
                    Ft(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
                    break;
                case `xmlLang`:
                    Ft(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
                    break;
                case `xmlSpace`:
                    Ft(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
                    break;
                case `is`:
                    Nt(e, `is`, r);
                    break;
                case `innerText`:
                case `textContent`:
                    break;
                default:
                    (!(2 < n.length) || n[0] !== `o` && n[0] !== `O` || n[1] !== `n` && n[1] !== `N`) && (n = tn.get(n) || n, Nt(e, n, r));
            }
        }
        function Nd(e, t, n, r, i, o) {
            switch(n){
                case `style`:
                    $t(e, r, o);
                    break;
                case `dangerouslySetInnerHTML`:
                    if (r != null) {
                        if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
                        if (n = r.__html, n != null) {
                            if (i.children != null) throw Error(a(60));
                            e.innerHTML = n;
                        }
                    }
                    break;
                case `children`:
                    typeof r == `string` ? Xt(e, r) : (typeof r == `number` || typeof r == `bigint`) && Xt(e, `` + r);
                    break;
                case `onScroll`:
                    r != null && Q(`scroll`, e);
                    break;
                case `onScrollEnd`:
                    r != null && Q(`scrollend`, e);
                    break;
                case `onClick`:
                    r != null && (e.onclick = an);
                    break;
                case `suppressContentEditableWarning`:
                case `suppressHydrationWarning`:
                case `innerHTML`:
                case `ref`:
                    break;
                case `innerText`:
                case `textContent`:
                    break;
                default:
                    if (!Et.hasOwnProperty(n)) a: {
                        if (n[0] === `o` && n[1] === `n` && (i = n.endsWith(`Capture`), t = n.slice(2, i ? n.length - 7 : void 0), o = e[N] || null, o = o == null ? null : o[n], typeof o == `function` && e.removeEventListener(t, o, i), typeof r == `function`)) {
                            typeof o != `function` && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
                            break a;
                        }
                        n in e ? e[n] = r : !0 === r ? e.setAttribute(n, ``) : Nt(e, n, r);
                    }
            }
        }
        function Pd(e, t, n) {
            switch(t){
                case `div`:
                case `span`:
                case `svg`:
                case `path`:
                case `a`:
                case `g`:
                case `p`:
                case `li`:
                    break;
                case `img`:
                    Q(`error`, e), Q(`load`, e);
                    var r = !1, i = !1, o;
                    for(o in n)if (n.hasOwnProperty(o)) {
                        var s = n[o];
                        if (s != null) switch(o){
                            case `src`:
                                r = !0;
                                break;
                            case `srcSet`:
                                i = !0;
                                break;
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                throw Error(a(137, t));
                            default:
                                $(e, t, o, s, n, null);
                        }
                    }
                    i && $(e, t, `srcSet`, n.srcSet, n, null), r && $(e, t, `src`, n.src, n, null);
                    return;
                case `input`:
                    Q(`invalid`, e);
                    var c = o = s = i = null, l = null, u = null;
                    for(r in n)if (n.hasOwnProperty(r)) {
                        var d = n[r];
                        if (d != null) switch(r){
                            case `name`:
                                i = d;
                                break;
                            case `type`:
                                s = d;
                                break;
                            case `checked`:
                                l = d;
                                break;
                            case `defaultChecked`:
                                u = d;
                                break;
                            case `value`:
                                o = d;
                                break;
                            case `defaultValue`:
                                c = d;
                                break;
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                if (d != null) throw Error(a(137, t));
                                break;
                            default:
                                $(e, t, r, d, n, null);
                        }
                    }
                    Gt(e, o, c, l, u, s, i, !1);
                    return;
                case `select`:
                    for(i in Q(`invalid`, e), r = s = o = null, n)if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch(i){
                        case `value`:
                            o = c;
                            break;
                        case `defaultValue`:
                            s = c;
                            break;
                        case `multiple`:
                            r = c;
                        default:
                            $(e, t, i, c, n, null);
                    }
                    t = o, n = s, e.multiple = !!r, t == null ? n != null && qt(e, !!r, n, !0) : qt(e, !!r, t, !1);
                    return;
                case `textarea`:
                    for(s in Q(`invalid`, e), o = i = r = null, n)if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch(s){
                        case `value`:
                            r = c;
                            break;
                        case `defaultValue`:
                            i = c;
                            break;
                        case `children`:
                            o = c;
                            break;
                        case `dangerouslySetInnerHTML`:
                            if (c != null) throw Error(a(91));
                            break;
                        default:
                            $(e, t, s, c, n, null);
                    }
                    Yt(e, r, i, o);
                    return;
                case `option`:
                    for(l in n)if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch(l){
                        case `selected`:
                            e.selected = r && typeof r != `function` && typeof r != `symbol`;
                            break;
                        default:
                            $(e, t, l, r, n, null);
                    }
                    return;
                case `dialog`:
                    Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e);
                    break;
                case `iframe`:
                case `object`:
                    Q(`load`, e);
                    break;
                case `video`:
                case `audio`:
                    for(r = 0; r < _d.length; r++)Q(_d[r], e);
                    break;
                case `image`:
                    Q(`error`, e), Q(`load`, e);
                    break;
                case `details`:
                    Q(`toggle`, e);
                    break;
                case `embed`:
                case `source`:
                case `link`:
                    Q(`error`, e), Q(`load`, e);
                case `area`:
                case `base`:
                case `br`:
                case `col`:
                case `hr`:
                case `keygen`:
                case `meta`:
                case `param`:
                case `track`:
                case `wbr`:
                case `menuitem`:
                    for(u in n)if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch(u){
                        case `children`:
                        case `dangerouslySetInnerHTML`:
                            throw Error(a(137, t));
                        default:
                            $(e, t, u, r, n, null);
                    }
                    return;
                default:
                    if (en(t)) {
                        for(d in n)n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
                        return;
                    }
            }
            for(c in n)n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
        }
        function Fd(e, t, n, r) {
            switch(t){
                case `div`:
                case `span`:
                case `svg`:
                case `path`:
                case `a`:
                case `g`:
                case `p`:
                case `li`:
                    break;
                case `input`:
                    var i = null, o = null, s = null, c = null, l = null, u = null, d = null;
                    for(m in n){
                        var f = n[m];
                        if (n.hasOwnProperty(m) && f != null) switch(m){
                            case `checked`:
                                break;
                            case `value`:
                                break;
                            case `defaultValue`:
                                l = f;
                            default:
                                r.hasOwnProperty(m) || $(e, t, m, null, r, f);
                        }
                    }
                    for(var p in r){
                        var m = r[p];
                        if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch(p){
                            case `type`:
                                o = m;
                                break;
                            case `name`:
                                i = m;
                                break;
                            case `checked`:
                                u = m;
                                break;
                            case `defaultChecked`:
                                d = m;
                                break;
                            case `value`:
                                s = m;
                                break;
                            case `defaultValue`:
                                c = m;
                                break;
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                if (m != null) throw Error(a(137, t));
                                break;
                            default:
                                m !== f && $(e, t, p, m, r, f);
                        }
                    }
                    Wt(e, s, c, l, u, d, o, i);
                    return;
                case `select`:
                    for(o in m = s = c = p = null, n)if (l = n[o], n.hasOwnProperty(o) && l != null) switch(o){
                        case `value`:
                            break;
                        case `multiple`:
                            m = l;
                        default:
                            r.hasOwnProperty(o) || $(e, t, o, null, r, l);
                    }
                    for(i in r)if (o = r[i], l = n[i], r.hasOwnProperty(i) && (o != null || l != null)) switch(i){
                        case `value`:
                            p = o;
                            break;
                        case `defaultValue`:
                            c = o;
                            break;
                        case `multiple`:
                            s = o;
                        default:
                            o !== l && $(e, t, i, o, r, l);
                    }
                    t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? qt(e, !!n, n ? [] : ``, !1) : qt(e, !!n, t, !0)) : qt(e, !!n, p, !1);
                    return;
                case `textarea`:
                    for(c in m = p = null, n)if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch(c){
                        case `value`:
                            break;
                        case `children`:
                            break;
                        default:
                            $(e, t, c, null, r, i);
                    }
                    for(s in r)if (i = r[s], o = n[s], r.hasOwnProperty(s) && (i != null || o != null)) switch(s){
                        case `value`:
                            p = i;
                            break;
                        case `defaultValue`:
                            m = i;
                            break;
                        case `children`:
                            break;
                        case `dangerouslySetInnerHTML`:
                            if (i != null) throw Error(a(91));
                            break;
                        default:
                            i !== o && $(e, t, s, i, r, o);
                    }
                    Jt(e, p, m);
                    return;
                case `option`:
                    for(var h in n)if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch(h){
                        case `selected`:
                            e.selected = !1;
                            break;
                        default:
                            $(e, t, h, null, r, p);
                    }
                    for(l in r)if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch(l){
                        case `selected`:
                            e.selected = p && typeof p != `function` && typeof p != `symbol`;
                            break;
                        default:
                            $(e, t, l, p, r, m);
                    }
                    return;
                case `img`:
                case `link`:
                case `area`:
                case `base`:
                case `br`:
                case `col`:
                case `embed`:
                case `hr`:
                case `keygen`:
                case `meta`:
                case `param`:
                case `source`:
                case `track`:
                case `wbr`:
                case `menuitem`:
                    for(var g in n)p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
                    for(u in r)if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch(u){
                        case `children`:
                        case `dangerouslySetInnerHTML`:
                            if (p != null) throw Error(a(137, t));
                            break;
                        default:
                            $(e, t, u, p, r, m);
                    }
                    return;
                default:
                    if (en(t)) {
                        for(var _ in n)p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
                        for(d in r)p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
                        return;
                    }
            }
            for(var v in n)p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
            for(f in r)p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
        }
        function Id(e) {
            switch(e){
                case `css`:
                case `script`:
                case `font`:
                case `img`:
                case `image`:
                case `input`:
                case `link`:
                    return !0;
                default:
                    return !1;
            }
        }
        function Ld() {
            if (typeof performance.getEntriesByType == `function`) {
                for(var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0; r < n.length; r++){
                    var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
                    if (a && s && Id(o)) {
                        for(o = 0, s = i.responseEnd, r += 1; r < n.length; r++){
                            var c = n[r], l = c.startTime;
                            if (l > s) break;
                            var u = c.transferSize, d = c.initiatorType;
                            u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
                        }
                        if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
                    }
                }
                if (0 < e) return t / e / 1e6;
            }
            return navigator.connection && (e = navigator.connection.downlink, typeof e == `number`) ? e : 5;
        }
        var Rd = null, zd = null;
        function Bd(e) {
            return e.nodeType === 9 ? e : e.ownerDocument;
        }
        function Vd(e) {
            switch(e){
                case `http://www.w3.org/2000/svg`:
                    return 1;
                case `http://www.w3.org/1998/Math/MathML`:
                    return 2;
                default:
                    return 0;
            }
        }
        function Hd(e, t) {
            if (e === 0) switch(t){
                case `svg`:
                    return 1;
                case `math`:
                    return 2;
                default:
                    return 0;
            }
            return e === 1 && t === `foreignObject` ? 0 : e;
        }
        function Ud(e, t) {
            return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.children == `bigint` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
        }
        var Wd = null;
        function Gd() {
            var e = window.event;
            return e && e.type === `popstate` ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
        }
        var Kd = typeof setTimeout == `function` ? setTimeout : void 0, qd = typeof clearTimeout == `function` ? clearTimeout : void 0, Jd = typeof Promise == `function` ? Promise : void 0, Yd = typeof queueMicrotask == `function` ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
            return Jd.resolve(null).then(e).catch(Xd);
        };
        function Xd(e) {
            setTimeout(function() {
                throw e;
            });
        }
        function Zd(e) {
            return e === `head`;
        }
        function Qd(e, t) {
            var n = t, r = 0;
            do {
                var i = n.nextSibling;
                if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === `/$` || n === `/&`) {
                    if (r === 0) {
                        e.removeChild(i), Np(t);
                        return;
                    }
                    r--;
                } else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`) r++;
                else if (n === `html`) pf(e.ownerDocument.documentElement);
                else if (n === `head`) {
                    n = e.ownerDocument.head, pf(n);
                    for(var a = n.firstChild; a;){
                        var o = a.nextSibling, s = a.nodeName;
                        a[vt] || s === `SCRIPT` || s === `STYLE` || s === `LINK` && a.rel.toLowerCase() === `stylesheet` || n.removeChild(a), a = o;
                    }
                } else n === `body` && pf(e.ownerDocument.body);
                n = i;
            }while (n);
            Np(t);
        }
        function $d(e, t) {
            var n = e;
            e = 0;
            do {
                var r = n.nextSibling;
                if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = `none`) : (n.style.display = n._stashedDisplay || ``, n.getAttribute(`style`) === `` && n.removeAttribute(`style`)) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = ``) : n.nodeValue = n._stashedText || ``), r && r.nodeType === 8) if (n = r.data, n === `/$`) {
                    if (e === 0) break;
                    e--;
                } else n !== `$` && n !== `$?` && n !== `$~` && n !== `$!` || e++;
                n = r;
            }while (n);
        }
        function ef(e) {
            var t = e.firstChild;
            for(t && t.nodeType === 10 && (t = t.nextSibling); t;){
                var n = t;
                switch(t = t.nextSibling, n.nodeName){
                    case `HTML`:
                    case `HEAD`:
                    case `BODY`:
                        ef(n), yt(n);
                        continue;
                    case `SCRIPT`:
                    case `STYLE`:
                        continue;
                    case `LINK`:
                        if (n.rel.toLowerCase() === `stylesheet`) continue;
                }
                e.removeChild(n);
            }
        }
        function tf(e, t, n, r) {
            for(; e.nodeType === 1;){
                var i = n;
                if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                    if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
                } else if (!r) if (t === `input` && e.type === `hidden`) {
                    var a = i.name == null ? null : `` + i.name;
                    if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
                } else return e;
                else if (!e[vt]) switch(t){
                    case `meta`:
                        if (!e.hasAttribute(`itemprop`)) break;
                        return e;
                    case `link`:
                        if (a = e.getAttribute(`rel`), a === `stylesheet` && e.hasAttribute(`data-precedence`) || a !== i.rel || e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute(`title`) !== (i.title == null ? null : i.title)) break;
                        return e;
                    case `style`:
                        if (e.hasAttribute(`data-precedence`)) break;
                        return e;
                    case `script`:
                        if (a = e.getAttribute(`src`), (a !== (i.src == null ? null : i.src) || e.getAttribute(`type`) !== (i.type == null ? null : i.type) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute(`async`) && !e.hasAttribute(`itemprop`)) break;
                        return e;
                    default:
                        return e;
                }
                if (e = cf(e.nextSibling), e === null) break;
            }
            return null;
        }
        function nf(e, t, n) {
            if (t === ``) return null;
            for(; e.nodeType !== 3;)if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n || (e = cf(e.nextSibling), e === null)) return null;
            return e;
        }
        function rf(e, t) {
            for(; e.nodeType !== 8;)if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t || (e = cf(e.nextSibling), e === null)) return null;
            return e;
        }
        function af(e) {
            return e.data === `$?` || e.data === `$~`;
        }
        function of(e) {
            return e.data === `$!` || e.data === `$?` && e.ownerDocument.readyState !== `loading`;
        }
        function sf(e, t) {
            var n = e.ownerDocument;
            if (e.data === `$~`) e._reactRetry = t;
            else if (e.data !== `$?` || n.readyState !== `loading`) t();
            else {
                var r = function() {
                    t(), n.removeEventListener(`DOMContentLoaded`, r);
                };
                n.addEventListener(`DOMContentLoaded`, r), e._reactRetry = r;
            }
        }
        function cf(e) {
            for(; e != null; e = e.nextSibling){
                var t = e.nodeType;
                if (t === 1 || t === 3) break;
                if (t === 8) {
                    if (t = e.data, t === `$` || t === `$!` || t === `$?` || t === `$~` || t === `&` || t === `F!` || t === `F`) break;
                    if (t === `/$` || t === `/&`) return null;
                }
            }
            return e;
        }
        var lf = null;
        function uf(e) {
            e = e.nextSibling;
            for(var t = 0; e;){
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === `/$` || n === `/&`) {
                        if (t === 0) return cf(e.nextSibling);
                        t--;
                    } else n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&` || t++;
                }
                e = e.nextSibling;
            }
            return null;
        }
        function df(e) {
            e = e.previousSibling;
            for(var t = 0; e;){
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
                        if (t === 0) return e;
                        t--;
                    } else n !== `/$` && n !== `/&` || t++;
                }
                e = e.previousSibling;
            }
            return null;
        }
        function ff(e, t, n) {
            switch(t = Bd(n), e){
                case `html`:
                    if (e = t.documentElement, !e) throw Error(a(452));
                    return e;
                case `head`:
                    if (e = t.head, !e) throw Error(a(453));
                    return e;
                case `body`:
                    if (e = t.body, !e) throw Error(a(454));
                    return e;
                default:
                    throw Error(a(451));
            }
        }
        function pf(e) {
            for(var t = e.attributes; t.length;)e.removeAttributeNode(t[0]);
            yt(e);
        }
        var mf = new Map, hf = new Set;
        function gf(e) {
            return typeof e.getRootNode == `function` ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
        }
        var _f = T.d;
        T.d = {
            f: vf,
            r: yf,
            D: Sf,
            C: Cf,
            L: wf,
            m: Tf,
            X: Df,
            S: Ef,
            M: Of
        };
        function vf() {
            var e = _f.f(), t = bu();
            return e || t;
        }
        function yf(e) {
            var t = xt(e);
            t !== null && t.tag === 5 && t.type === `form` ? Ds(t) : _f.r(e);
        }
        var bf = typeof document > `u` ? null : document;
        function xf(e, t, n) {
            var r = bf;
            if (r && typeof t == `string` && t) {
                var i = Ut(t);
                i = `link[rel="` + e + `"][href="` + i + `"]`, typeof n == `string` && (i += `[crossorigin="` + n + `"]`), hf.has(i) || (hf.add(i), e = {
                    rel: e,
                    crossOrigin: n,
                    href: t
                }, r.querySelector(i) === null && (t = r.createElement(`link`), Pd(t, `link`, e), wt(t), r.head.appendChild(t)));
            }
        }
        function Sf(e) {
            _f.D(e), xf(`dns-prefetch`, e, null);
        }
        function Cf(e, t) {
            _f.C(e, t), xf(`preconnect`, e, t);
        }
        function wf(e, t, n) {
            _f.L(e, t, n);
            var r = bf;
            if (r && e && t) {
                var i = `link[rel="preload"][as="` + Ut(t) + `"]`;
                t === `image` && n && n.imageSrcSet ? (i += `[imagesrcset="` + Ut(n.imageSrcSet) + `"]`, typeof n.imageSizes == `string` && (i += `[imagesizes="` + Ut(n.imageSizes) + `"]`)) : i += `[href="` + Ut(e) + `"]`;
                var a = i;
                switch(t){
                    case `style`:
                        a = Af(e);
                        break;
                    case `script`:
                        a = Pf(e);
                }
                mf.has(a) || (e = p({
                    rel: `preload`,
                    href: t === `image` && n && n.imageSrcSet ? void 0 : e,
                    as: t
                }, n), mf.set(a, e), r.querySelector(i) !== null || t === `style` && r.querySelector(jf(a)) || t === `script` && r.querySelector(Ff(a)) || (t = r.createElement(`link`), Pd(t, `link`, e), wt(t), r.head.appendChild(t)));
            }
        }
        function Tf(e, t) {
            _f.m(e, t);
            var n = bf;
            if (n && e) {
                var r = t && typeof t.as == `string` ? t.as : `script`, i = `link[rel="modulepreload"][as="` + Ut(r) + `"][href="` + Ut(e) + `"]`, a = i;
                switch(r){
                    case `audioworklet`:
                    case `paintworklet`:
                    case `serviceworker`:
                    case `sharedworker`:
                    case `worker`:
                    case `script`:
                        a = Pf(e);
                }
                if (!mf.has(a) && (e = p({
                    rel: `modulepreload`,
                    href: e
                }, t), mf.set(a, e), n.querySelector(i) === null)) {
                    switch(r){
                        case `audioworklet`:
                        case `paintworklet`:
                        case `serviceworker`:
                        case `sharedworker`:
                        case `worker`:
                        case `script`:
                            if (n.querySelector(Ff(a))) return;
                    }
                    r = n.createElement(`link`), Pd(r, `link`, e), wt(r), n.head.appendChild(r);
                }
            }
        }
        function Ef(e, t, n) {
            _f.S(e, t, n);
            var r = bf;
            if (r && e) {
                var i = Ct(r).hoistableStyles, a = Af(e);
                t ||= `default`;
                var o = i.get(a);
                if (!o) {
                    var s = {
                        loading: 0,
                        preload: null
                    };
                    if (o = r.querySelector(jf(a))) s.loading = 5;
                    else {
                        e = p({
                            rel: `stylesheet`,
                            href: e,
                            "data-precedence": t
                        }, n), (n = mf.get(a)) && Rf(e, n);
                        var c = o = r.createElement(`link`);
                        wt(c), Pd(c, `link`, e), c._p = new Promise(function(e, t) {
                            c.onload = e, c.onerror = t;
                        }), c.addEventListener(`load`, function() {
                            s.loading |= 1;
                        }), c.addEventListener(`error`, function() {
                            s.loading |= 2;
                        }), s.loading |= 4, Lf(o, t, r);
                    }
                    o = {
                        type: `stylesheet`,
                        instance: o,
                        count: 1,
                        state: s
                    }, i.set(a, o);
                }
            }
        }
        function Df(e, t) {
            _f.X(e, t);
            var n = bf;
            if (n && e) {
                var r = Ct(n).hoistableScripts, i = Pf(e), a = r.get(i);
                a || (a = n.querySelector(Ff(i)), a || (e = p({
                    src: e,
                    async: !0
                }, t), (t = mf.get(i)) && zf(e, t), a = n.createElement(`script`), wt(a), Pd(a, `link`, e), n.head.appendChild(a)), a = {
                    type: `script`,
                    instance: a,
                    count: 1,
                    state: null
                }, r.set(i, a));
            }
        }
        function Of(e, t) {
            _f.M(e, t);
            var n = bf;
            if (n && e) {
                var r = Ct(n).hoistableScripts, i = Pf(e), a = r.get(i);
                a || (a = n.querySelector(Ff(i)), a || (e = p({
                    src: e,
                    async: !0,
                    type: `module`
                }, t), (t = mf.get(i)) && zf(e, t), a = n.createElement(`script`), wt(a), Pd(a, `link`, e), n.head.appendChild(a)), a = {
                    type: `script`,
                    instance: a,
                    count: 1,
                    state: null
                }, r.set(i, a));
            }
        }
        function kf(e, t, n, r) {
            var i = (i = ge.current) ? gf(i) : null;
            if (!i) throw Error(a(446));
            switch(e){
                case `meta`:
                case `title`:
                    return null;
                case `style`:
                    return typeof n.precedence == `string` && typeof n.href == `string` ? (t = Af(n.href), n = Ct(i).hoistableStyles, r = n.get(t), r || (r = {
                        type: `style`,
                        instance: null,
                        count: 0,
                        state: null
                    }, n.set(t, r)), r) : {
                        type: `void`,
                        instance: null,
                        count: 0,
                        state: null
                    };
                case `link`:
                    if (n.rel === `stylesheet` && typeof n.href == `string` && typeof n.precedence == `string`) {
                        e = Af(n.href);
                        var o = Ct(i).hoistableStyles, s = o.get(e);
                        if (s || (i = i.ownerDocument || i, s = {
                            type: `stylesheet`,
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, o.set(e, s), (o = i.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
                            rel: `preload`,
                            as: `style`,
                            href: n.href,
                            crossOrigin: n.crossOrigin,
                            integrity: n.integrity,
                            media: n.media,
                            hrefLang: n.hrefLang,
                            referrerPolicy: n.referrerPolicy
                        }, mf.set(e, n), o || Nf(i, e, n, s.state))), t && r === null) throw Error(a(528, ``));
                        return s;
                    }
                    if (t && r !== null) throw Error(a(529, ``));
                    return null;
                case `script`:
                    return t = n.async, n = n.src, typeof n == `string` && t && typeof t != `function` && typeof t != `symbol` ? (t = Pf(n), n = Ct(i).hoistableScripts, r = n.get(t), r || (r = {
                        type: `script`,
                        instance: null,
                        count: 0,
                        state: null
                    }, n.set(t, r)), r) : {
                        type: `void`,
                        instance: null,
                        count: 0,
                        state: null
                    };
                default:
                    throw Error(a(444, e));
            }
        }
        function Af(e) {
            return `href="` + Ut(e) + `"`;
        }
        function jf(e) {
            return `link[rel="stylesheet"][` + e + `]`;
        }
        function Mf(e) {
            return p({}, e, {
                "data-precedence": e.precedence,
                precedence: null
            });
        }
        function Nf(e, t, n, r) {
            e.querySelector(`link[rel="preload"][as="style"][` + t + `]`) ? r.loading = 1 : (t = e.createElement(`link`), r.preload = t, t.addEventListener(`load`, function() {
                return r.loading |= 1;
            }), t.addEventListener(`error`, function() {
                return r.loading |= 2;
            }), Pd(t, `link`, n), wt(t), e.head.appendChild(t));
        }
        function Pf(e) {
            return `[src="` + Ut(e) + `"]`;
        }
        function Ff(e) {
            return `script[async]` + e;
        }
        function If(e, t, n) {
            if (t.count++, t.instance === null) switch(t.type){
                case `style`:
                    var r = e.querySelector(`style[data-href~="` + Ut(n.href) + `"]`);
                    if (r) return t.instance = r, wt(r), r;
                    var i = p({}, n, {
                        "data-href": n.href,
                        "data-precedence": n.precedence,
                        href: null,
                        precedence: null
                    });
                    return r = (e.ownerDocument || e).createElement(`style`), wt(r), Pd(r, `style`, i), Lf(r, n.precedence, e), t.instance = r;
                case `stylesheet`:
                    i = Af(n.href);
                    var o = e.querySelector(jf(i));
                    if (o) return t.state.loading |= 4, t.instance = o, wt(o), o;
                    r = Mf(n), (i = mf.get(i)) && Rf(r, i), o = (e.ownerDocument || e).createElement(`link`), wt(o);
                    var s = o;
                    return s._p = new Promise(function(e, t) {
                        s.onload = e, s.onerror = t;
                    }), Pd(o, `link`, r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
                case `script`:
                    return o = Pf(n.src), (i = e.querySelector(Ff(o))) ? (t.instance = i, wt(i), i) : (r = n, (i = mf.get(o)) && (r = p({}, n), zf(r, i)), e = e.ownerDocument || e, i = e.createElement(`script`), wt(i), Pd(i, `link`, r), e.head.appendChild(i), t.instance = i);
                case `void`:
                    return null;
                default:
                    throw Error(a(443, t.type));
            }
            else t.type === `stylesheet` && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
            return t.instance;
        }
        function Lf(e, t, n) {
            for(var r = n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++){
                var s = r[o];
                if (s.dataset.precedence === t) a = s;
                else if (a !== i) break;
            }
            a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
        }
        function Rf(e, t) {
            e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
        }
        function zf(e, t) {
            e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
        }
        var Bf = null;
        function Vf(e, t, n) {
            if (Bf === null) {
                var r = new Map, i = Bf = new Map;
                i.set(n, r);
            } else i = Bf, r = i.get(n), r || (r = new Map, i.set(n, r));
            if (r.has(e)) return r;
            for(r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++){
                var a = n[i];
                if (!(a[vt] || a[ft] || e === `link` && a.getAttribute(`rel`) === `stylesheet`) && a.namespaceURI !== `http://www.w3.org/2000/svg`) {
                    var o = a.getAttribute(t) || ``;
                    o = e + o;
                    var s = r.get(o);
                    s ? s.push(a) : r.set(o, [
                        a
                    ]);
                }
            }
            return r;
        }
        function Hf(e, t, n) {
            e = e.ownerDocument || e, e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null);
        }
        function Uf(e, t, n) {
            if (n === 1 || t.itemProp != null) return !1;
            switch(e){
                case `meta`:
                case `title`:
                    return !0;
                case `style`:
                    if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``) break;
                    return !0;
                case `link`:
                    if (typeof t.rel != `string` || typeof t.href != `string` || t.href === `` || t.onLoad || t.onError) break;
                    switch(t.rel){
                        case `stylesheet`:
                            return e = t.disabled, typeof t.precedence == `string` && e == null;
                        default:
                            return !0;
                    }
                case `script`:
                    if (t.async && typeof t.async != `function` && typeof t.async != `symbol` && !t.onLoad && !t.onError && t.src && typeof t.src == `string`) return !0;
            }
            return !1;
        }
        function Wf(e) {
            return !(e.type === `stylesheet` && !(e.state.loading & 3));
        }
        function Gf(e, t, n, r) {
            if (n.type === `stylesheet` && (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
                if (n.instance === null) {
                    var i = Af(r.href), a = t.querySelector(jf(i));
                    if (a) {
                        t = a._p, typeof t == `object` && t && typeof t.then == `function` && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, wt(a);
                        return;
                    }
                    a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement(`link`), wt(a);
                    var o = a;
                    o._p = new Promise(function(e, t) {
                        o.onload = e, o.onerror = t;
                    }), Pd(a, `link`, r), n.instance = a;
                }
                e.stylesheets === null && (e.stylesheets = new Map), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener(`load`, n), t.addEventListener(`error`, n));
            }
        }
        var Kf = 0;
        function qf(e, t) {
            return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
                var r = setTimeout(function() {
                    if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
                        var t = e.unsuspend;
                        e.unsuspend = null, t();
                    }
                }, 6e4 + t);
                0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
                var i = setTimeout(function() {
                    if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
                        var t = e.unsuspend;
                        e.unsuspend = null, t();
                    }
                }, (e.imgBytes > Kf ? 50 : 800) + t);
                return e.unsuspend = n, function() {
                    e.unsuspend = null, clearTimeout(r), clearTimeout(i);
                };
            } : null;
        }
        function Jf() {
            if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
                if (this.stylesheets) Xf(this, this.stylesheets);
                else if (this.unsuspend) {
                    var e = this.unsuspend;
                    this.unsuspend = null, e();
                }
            }
        }
        var Yf = null;
        function Xf(e, t) {
            e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = new Map, t.forEach(Zf, e), Yf = null, Jf.call(e));
        }
        function Zf(e, t) {
            if (!(t.state.loading & 4)) {
                var n = Yf.get(e);
                if (n) var r = n.get(null);
                else {
                    n = new Map, Yf.set(e, n);
                    for(var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0; a < i.length; a++){
                        var o = i[a];
                        (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) && (n.set(o.dataset.precedence, o), r = o);
                    }
                    r && n.set(null, r);
                }
                i = t.instance, o = i.getAttribute(`data-precedence`), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener(`load`, r), i.addEventListener(`error`, r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
            }
        }
        var Qf = {
            $$typeof: x,
            Provider: null,
            Consumer: null,
            _currentValue: ue,
            _currentValue2: ue,
            _threadCount: 0
        };
        function $f(e, t, n, r, i, a, o, s, c) {
            this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = tt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = tt(0), this.hiddenUpdates = tt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map;
        }
        function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
            return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = pi(3, null, null, t), e.current = a, a.stateNode = e, t = da(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
                element: r,
                isDehydrated: n,
                cache: t
            }, Wa(a), e;
        }
        function tp(e) {
            return e ? (e = di, e) : di;
        }
        function np(e, t, n, r, i, a) {
            i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ka(t), r.payload = {
                element: n
            }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = qa(e, r, t), n !== null && (hu(n, e, t), Ja(n, e, t));
        }
        function rp(e, t) {
            if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
                var n = e.retryLane;
                e.retryLane = n !== 0 && n < t ? n : t;
            }
        }
        function ip(e, t) {
            rp(e, t), (e = e.alternate) && rp(e, t);
        }
        function ap(e) {
            if (e.tag === 13 || e.tag === 31) {
                var t = ci(e, 67108864);
                t !== null && hu(t, e, 67108864), ip(e, 67108864);
            }
        }
        function op(e) {
            if (e.tag === 13 || e.tag === 31) {
                var t = pu();
                t = st(t);
                var n = ci(e, t);
                n !== null && hu(n, e, t), ip(e, t);
            }
        }
        var sp = !0;
        function cp(e, t, n, r) {
            var i = w.T;
            w.T = null;
            var a = T.p;
            try {
                T.p = 2, up(e, t, n, r);
            } finally{
                T.p = a, w.T = i;
            }
        }
        function lp(e, t, n, r) {
            var i = w.T;
            w.T = null;
            var a = T.p;
            try {
                T.p = 8, up(e, t, n, r);
            } finally{
                T.p = a, w.T = i;
            }
        }
        function up(e, t, n, r) {
            if (sp) {
                var i = dp(r);
                if (i === null) wd(e, t, r, fp, n), Cp(e, r);
                else if (Tp(i, e, t, n, r)) r.stopPropagation();
                else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
                    for(; i !== null;){
                        var a = xt(i);
                        if (a !== null) switch(a.tag){
                            case 3:
                                if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
                                    var o = Xe(a.pendingLanes);
                                    if (o !== 0) {
                                        var s = a;
                                        for(s.pendingLanes |= 2, s.entangledLanes |= 2; o;){
                                            var c = 1 << 31 - Ue(o);
                                            s.entanglements[1] |= c, o &= ~c;
                                        }
                                        rd(a), !(G & 6) && (tu = Ne() + 500, id(0, !1));
                                    }
                                }
                                break;
                            case 31:
                            case 13:
                                s = ci(a, 2), s !== null && hu(s, a, 2), bu(), ip(a, 2);
                        }
                        if (a = dp(r), a === null && wd(e, t, r, fp, n), a === i) break;
                        i = a;
                    }
                    i !== null && r.stopPropagation();
                } else wd(e, t, r, null, n);
            }
        }
        function dp(e) {
            return e = sn(e), pp(e);
        }
        var fp = null;
        function pp(e) {
            if (fp = null, e = bt(e), e !== null) {
                var t = s(e);
                if (t === null) e = null;
                else {
                    var n = t.tag;
                    if (n === 13) {
                        if (e = c(t), e !== null) return e;
                        e = null;
                    } else if (n === 31) {
                        if (e = l(t), e !== null) return e;
                        e = null;
                    } else if (n === 3) {
                        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
                        e = null;
                    } else t !== e && (e = null);
                }
            }
            return fp = e, null;
        }
        function mp(e) {
            switch(e){
                case `beforetoggle`:
                case `cancel`:
                case `click`:
                case `close`:
                case `contextmenu`:
                case `copy`:
                case `cut`:
                case `auxclick`:
                case `dblclick`:
                case `dragend`:
                case `dragstart`:
                case `drop`:
                case `focusin`:
                case `focusout`:
                case `input`:
                case `invalid`:
                case `keydown`:
                case `keypress`:
                case `keyup`:
                case `mousedown`:
                case `mouseup`:
                case `paste`:
                case `pause`:
                case `play`:
                case `pointercancel`:
                case `pointerdown`:
                case `pointerup`:
                case `ratechange`:
                case `reset`:
                case `resize`:
                case `seeked`:
                case `submit`:
                case `toggle`:
                case `touchcancel`:
                case `touchend`:
                case `touchstart`:
                case `volumechange`:
                case `change`:
                case `selectionchange`:
                case `textInput`:
                case `compositionstart`:
                case `compositionend`:
                case `compositionupdate`:
                case `beforeblur`:
                case `afterblur`:
                case `beforeinput`:
                case `blur`:
                case `fullscreenchange`:
                case `focus`:
                case `hashchange`:
                case `popstate`:
                case `select`:
                case `selectstart`:
                    return 2;
                case `drag`:
                case `dragenter`:
                case `dragexit`:
                case `dragleave`:
                case `dragover`:
                case `mousemove`:
                case `mouseout`:
                case `mouseover`:
                case `pointermove`:
                case `pointerout`:
                case `pointerover`:
                case `scroll`:
                case `touchmove`:
                case `wheel`:
                case `mouseenter`:
                case `mouseleave`:
                case `pointerenter`:
                case `pointerleave`:
                    return 8;
                case `message`:
                    switch(Fe()){
                        case k:
                            return 2;
                        case Le:
                            return 8;
                        case A:
                        case Re:
                            return 32;
                        case j:
                            return 268435456;
                        default:
                            return 32;
                    }
                default:
                    return 32;
            }
        }
        var hp = !1, gp = null, _p = null, vp = null, yp = new Map, bp = new Map, xp = [], Sp = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
        function Cp(e, t) {
            switch(e){
                case `focusin`:
                case `focusout`:
                    gp = null;
                    break;
                case `dragenter`:
                case `dragleave`:
                    _p = null;
                    break;
                case `mouseover`:
                case `mouseout`:
                    vp = null;
                    break;
                case `pointerover`:
                case `pointerout`:
                    yp.delete(t.pointerId);
                    break;
                case `gotpointercapture`:
                case `lostpointercapture`:
                    bp.delete(t.pointerId);
            }
        }
        function wp(e, t, n, r, i, a) {
            return e === null || e.nativeEvent !== a ? (e = {
                blockedOn: t,
                domEventName: n,
                eventSystemFlags: r,
                nativeEvent: a,
                targetContainers: [
                    i
                ]
            }, t !== null && (t = xt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
        }
        function Tp(e, t, n, r, i) {
            switch(t){
                case `focusin`:
                    return gp = wp(gp, e, t, n, r, i), !0;
                case `dragenter`:
                    return _p = wp(_p, e, t, n, r, i), !0;
                case `mouseover`:
                    return vp = wp(vp, e, t, n, r, i), !0;
                case `pointerover`:
                    var a = i.pointerId;
                    return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
                case `gotpointercapture`:
                    return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
            }
            return !1;
        }
        function Ep(e) {
            var t = bt(e.target);
            if (t !== null) {
                var n = s(t);
                if (n !== null) {
                    if (t = n.tag, t === 13) {
                        if (t = c(n), t !== null) {
                            e.blockedOn = t, ut(e.priority, function() {
                                op(n);
                            });
                            return;
                        }
                    } else if (t === 31) {
                        if (t = l(n), t !== null) {
                            e.blockedOn = t, ut(e.priority, function() {
                                op(n);
                            });
                            return;
                        }
                    } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                        return;
                    }
                }
            }
            e.blockedOn = null;
        }
        function Dp(e) {
            if (e.blockedOn !== null) return !1;
            for(var t = e.targetContainers; 0 < t.length;){
                var n = dp(e.nativeEvent);
                if (n === null) {
                    n = e.nativeEvent;
                    var r = new n.constructor(n.type, n);
                    on = r, n.target.dispatchEvent(r), on = null;
                } else return t = xt(n), t !== null && ap(t), e.blockedOn = n, !1;
                t.shift();
            }
            return !0;
        }
        function Op(e, t, n) {
            Dp(e) && n.delete(t);
        }
        function kp() {
            hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
        }
        function Ap(e, n) {
            e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
        }
        var jp = null;
        function Mp(e) {
            jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
                jp === e && (jp = null);
                for(var t = 0; t < e.length; t += 3){
                    var n = e[t], r = e[t + 1], i = e[t + 2];
                    if (typeof r != `function`) {
                        if (pp(r || n) === null) continue;
                        break;
                    }
                    var a = xt(n);
                    a !== null && (e.splice(t, 3), t -= 3, Ts(a, {
                        pending: !0,
                        data: i,
                        method: n.method,
                        action: r
                    }, r, i));
                }
            }));
        }
        function Np(e) {
            function t(t) {
                return Ap(t, e);
            }
            gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
            for(var n = 0; n < xp.length; n++){
                var r = xp[n];
                r.blockedOn === e && (r.blockedOn = null);
            }
            for(; 0 < xp.length && (n = xp[0], n.blockedOn === null);)Ep(n), n.blockedOn === null && xp.shift();
            if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for(r = 0; r < n.length; r += 3){
                var i = n[r], a = n[r + 1], o = i[N] || null;
                if (typeof a == `function`) o || Mp(n);
                else if (o) {
                    var s = null;
                    if (a && a.hasAttribute(`formAction`)) {
                        if (i = a, o = a[N] || null) s = o.formAction;
                        else if (pp(i) !== null) continue;
                    } else s = o.action;
                    typeof s == `function` ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
                }
            }
        }
        function Pp() {
            function e(e) {
                e.canIntercept && e.info === `react-transition` && e.intercept({
                    handler: function() {
                        return new Promise(function(e) {
                            return i = e;
                        });
                    },
                    focusReset: `manual`,
                    scroll: `manual`
                });
            }
            function t() {
                i !== null && (i(), i = null), r || setTimeout(n, 20);
            }
            function n() {
                if (!r && !navigation.transition) {
                    var e = navigation.currentEntry;
                    e && e.url != null && navigation.navigate(e.url, {
                        state: e.getState(),
                        info: `react-transition`,
                        history: `replace`
                    });
                }
            }
            if (typeof navigation == `object`) {
                var r = !1, i = null;
                return navigation.addEventListener(`navigate`, e), navigation.addEventListener(`navigatesuccess`, t), navigation.addEventListener(`navigateerror`, t), setTimeout(n, 100), function() {
                    r = !0, navigation.removeEventListener(`navigate`, e), navigation.removeEventListener(`navigatesuccess`, t), navigation.removeEventListener(`navigateerror`, t), i !== null && (i(), i = null);
                };
            }
        }
        function Fp(e) {
            this._internalRoot = e;
        }
        Ip.prototype.render = Fp.prototype.render = function(e) {
            var t = this._internalRoot;
            if (t === null) throw Error(a(409));
            var n = t.current;
            np(n, pu(), e, t, null, null);
        }, Ip.prototype.unmount = Fp.prototype.unmount = function() {
            var e = this._internalRoot;
            if (e !== null) {
                this._internalRoot = null;
                var t = e.containerInfo;
                np(e.current, 2, null, e, null, null), bu(), t[pt] = null;
            }
        };
        function Ip(e) {
            this._internalRoot = e;
        }
        Ip.prototype.unstable_scheduleHydration = function(e) {
            if (e) {
                var t = lt();
                e = {
                    blockedOn: null,
                    target: e,
                    priority: t
                };
                for(var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
                xp.splice(n, 0, e), n === 0 && Ep(e);
            }
        };
        var Lp = r.version;
        if (Lp !== `19.2.7`) throw Error(a(527, Lp, `19.2.7`));
        T.findDOMNode = function(e) {
            var t = e._reactInternals;
            if (t === void 0) throw typeof e.render == `function` ? Error(a(188)) : (e = Object.keys(e).join(`,`), Error(a(268, e)));
            return e = d(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode, e;
        };
        var Rp = {
            bundleType: 0,
            version: `19.2.7`,
            rendererPackageName: `react-dom`,
            currentDispatcherRef: w,
            reconcilerVersion: `19.2.7`
        };
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
            var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
            if (!zp.isDisabled && zp.supportsFiber) try {
                Ve = zp.inject(Rp), He = zp;
            } catch  {}
        }
        e.createRoot = function(e, t) {
            if (!o(e)) throw Error(a(299));
            var n = !1, r = ``, i = Js, s = Ys, c = Xs;
            return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, i, s, c, Pp), e[pt] = t.current, Sd(e), new Fp(t);
        };
    })), Le = t(((e, t)=>{
        function n() {
            if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
            } catch (e) {
                console.error(e);
            }
        }
        n(), t.exports = k();
    })), A = e(n(), 1), Re = e(Le(), 1), j = i(), ze = `/`, Be = [
        {
            icon: `sea`,
            label: `Calm Sea`,
            desc: `You sail through without any event. But watch out — small random events can still occur: a favorable wind grants bonus points, floating debris gives gold, or your hull creaks for minor damage.`,
            color: `#1a5a7a`
        },
        {
            icon: `storm`,
            label: `Storm`,
            desc: `A violent storm blocks your path. You can push through (no storm turn lost but risk hull damage) or go around (safe but the storm advances 1 extra turn toward you).`,
            color: `#4a2a8a`
        },
        {
            icon: `pirate`,
            label: `Pirates`,
            desc: `Fight opens a boarding duel: read their intent (Volley / Grapple / Plunder), then Strike, Board, or Flee. Counters hit harder — the BEST chip points the winning reply. Or pay tribute to stay safe. Higher notoriety = richer loot and costlier tribute.`,
            color: `#8a2020`
        },
        {
            icon: `treasure`,
            label: `Treasure`,
            desc: `You found a chest full of gold! Take it to earn gold and points. The more danger you have chained before this (combo), the more points you earn. Some treasures are cursed — beware.`,
            color: `#8a7a00`
        },
        {
            icon: `port`,
            label: `Port`,
            desc: `A safe harbor. Dock to repair your ship with Rum Barrel (+8 hull) or Full Repair (restore all hull), and browse 4 random upgrades. You can reroll upgrades for 20 gold. Always try to visit ports before your hull gets too low.`,
            color: `#005a5a`
        },
        {
            icon: `kraken`,
            label: `Kraken`,
            desc: `Attack opens a kraken duel (Strike / Lash / Flee — same intent-and-counter rhythm as pirates). Win for +150 pts and a short vision hitch. Or Pact: −20 HP, storm −6 turns, but it awakens The Hunter.`,
            color: `#4a008a`
        },
        {
            icon: `wreck`,
            label: `Wreck`,
            desc: `The remains of a sunken ship. Search it for gold (and sometimes a relic) — but risk a booby trap. Or pick Something lurks: a nearby Kraken forces you to flee or fight. There is no safe ignore.`,
            color: `#5a3a00`
        },
        {
            icon: `island`,
            label: `Island`,
            desc: `A mysterious island. Perform an Ancient Ritual (spend 100 gold to delay the storm +4 turns) or explore freely for a chance to find a free upgrade token. Rituals are one of the best ways to extend your run.`,
            color: `#005a20`
        },
        {
            icon: `rocks`,
            label: `Rocks`,
            desc: `Dangerous reefs ahead. Navigate carefully to pass safely, or go full speed to save time but risk hull damage.`,
            color: `#2a2a2a`
        },
        {
            icon: `maelstrom`,
            label: `Maelstrom`,
            desc: `LEGENDARY — Rare event in mid/late zones. Enter the vortex to be teleported to a random location on the map (extreme risk and reward) or fight the current to resist it (lose 1 storm turn but stay safe).`,
            color: `#3a006a`,
            legendary: !0
        },
        {
            icon: `cursed_treasure`,
            label: `Cursed Treasure`,
            desc: `LEGENDARY — Rare event. Taking it gives +300 gold and major score points, but permanently reduces your vision by 1. Leave it to walk away clean.`,
            color: `#6a3a00`,
            legendary: !0
        },
        {
            icon: `ancient_kraken`,
            label: `Ancient Kraken`,
            desc: `LEGENDARY — Face it in a brutal sea duel for +800 pts, +200 gold, and +3 power. Or sacrifice 50 gold for safe passage. Defeating it unlocks the Legendary exploit (+1000 pts).`,
            color: `#003a5a`,
            legendary: !0
        }
    ], Ve = [
        {
            id: `ghost`,
            name: `Ghost Ship`,
            desc: `+2 vision on equip. Pirates always avoid you. Cannot dock at ports. Krakens are attracted to you on sea tiles (midgame+). A high-mobility stealth build — ultra fragile, ultra fast.`,
            cost: `80g`,
            color: `#ee6644`
        },
        {
            id: `rider`,
            name: `Storm Rider`,
            desc: `Storm immunity — storm cells give gold and score instead of killing you (Hull+Rider synergy can heal). Trade-off: -1 HP every 2 turns, port repairs heal only 50%. Play aggressive, surf the storm front.`,
            cost: `90g`,
            color: `#44cc88`
        },
        {
            id: `greed`,
            name: `Cursed Greed`,
            desc: `Gold x1.5 on combat. Cannot repair at port. Corruption scales with wealth: every 200g worsens storms; at 400g+ pirates hit harder; at 600g+ the Hunter stops skipping turns; at 800g frenzy risk. The richer you get, the more the world hunts you.`,
            cost: `60g`,
            color: `#eedd44`
        },
        {
            id: `berserker`,
            name: `Berserker`,
            desc: `Doubles your Power stat immediately. But you also receive twice as much damage from all sources. Best combined with Hull upgrades.`,
            cost: `60g`,
            color: `#ee6644`
        },
        {
            id: `hunter`,
            name: `Treasure Hunter`,
            desc: `Reveals all treasures on the map and doubles your treasure reward when your combo is at ×3. Downside: storm surges become 15% more likely.`,
            cost: `60g`,
            color: `#eedd44`
        },
        {
            id: `escape`,
            name: `Swift Sails`,
            desc: `Lets you skip one dangerous event per run with no consequences. Save it for the most desperate situation.`,
            cost: `65g`,
            color: `#44cc88`
        }
    ], He = {
        ghost: `upgrades/ghost_ship.png`,
        rider: `upgrades/storm_rider.png`,
        greed: `upgrades/cursed_greed.png`,
        berserker: `upgrades/berserker.png`,
        hunter: `upgrades/treasure_hunter.png`,
        escape: `upgrades/swift_sails.png`
    };
    function M({ title: e, children: t }) {
        return (0, j.jsxs)(`div`, {
            style: {
                marginBottom: 36
            },
            children: [
                (0, j.jsx)(`div`, {
                    style: {
                        fontSize: 15,
                        letterSpacing: 5,
                        color: `#c8a030`,
                        fontFamily: `'Cinzel', serif`,
                        marginBottom: 16,
                        paddingBottom: 10,
                        borderBottom: `1px solid rgba(200,160,48,0.2)`
                    },
                    children: e
                }),
                t
            ]
        });
    }
    function Ue({ onClose: e, onPlay: t, onAdventure: n }) {
        let r = window.innerWidth < 768;
        return (0, j.jsx)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            style: {
                position: `fixed`,
                inset: 0,
                background: `rgba(0,0,0,0.95)`,
                zIndex: 50,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 24,
                fontFamily: `'Pirata One', cursive`
            },
            onClick: e,
            children: (0, j.jsxs)(a.div, {
                initial: {
                    scale: .95,
                    opacity: 0
                },
                animate: {
                    scale: 1,
                    opacity: 1
                },
                exit: {
                    scale: .95,
                    opacity: 0
                },
                onClick: (e)=>e.stopPropagation(),
                style: {
                    background: `linear-gradient(135deg, #0a1422 0%, #060e18 100%)`,
                    border: `1px solid rgba(200,160,48,0.3)`,
                    borderRadius: r ? 0 : 20,
                    padding: r ? 16 : 36,
                    maxWidth: 960,
                    width: `100%`,
                    height: r ? `100vh` : `auto`,
                    maxHeight: r ? `100vh` : `88vh`,
                    overflowY: `auto`,
                    position: `relative`
                },
                children: [
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            justifyContent: `space-between`,
                            alignItems: `center`,
                            marginBottom: 24
                        },
                        children: [
                            (0, j.jsx)(`div`, {
                                style: {
                                    fontSize: r ? 20 : 30,
                                    color: `#c8a030`,
                                    letterSpacing: r ? 3 : 6
                                },
                                children: `HOW TO PLAY`
                            }),
                            (0, j.jsx)(`button`, {
                                onClick: e,
                                style: {
                                    background: `transparent`,
                                    border: `1px solid rgba(255,255,255,0.15)`,
                                    color: `rgba(255,255,255,0.4)`,
                                    fontSize: 16,
                                    cursor: `pointer`,
                                    borderRadius: 8,
                                    padding: `6px 16px`,
                                    fontFamily: `'Pirata One', cursive`
                                },
                                children: `✕ CLOSE`
                            })
                        ]
                    }),
                    (0, j.jsxs)(M, {
                        title: `2-MINUTE BRIEFING`,
                        children: [
                            (0, j.jsx)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 16,
                                    color: `rgba(255,255,255,0.55)`,
                                    lineHeight: 1.6,
                                    marginBottom: 12
                                },
                                children: `Watch this first — then use the sections below as a reference chart.`
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    position: `relative`,
                                    width: `100%`,
                                    borderRadius: 12,
                                    overflow: `hidden`,
                                    border: `1px solid rgba(200,160,48,0.35)`,
                                    background: `#040810`,
                                    aspectRatio: `16 / 9`
                                },
                                children: (0, j.jsx)(`video`, {
                                    controls: !0,
                                    playsInline: !0,
                                    preload: `metadata`,
                                    poster: `${ze}tutorial/poster.jpg`,
                                    style: {
                                        display: `block`,
                                        width: `100%`,
                                        height: `100%`,
                                        objectFit: `contain`,
                                        background: `#040810`
                                    },
                                    children: (0, j.jsx)(`source`, {
                                        src: `${ze}tutorial/corsair-tutorial.mp4`,
                                        type: `video/mp4`
                                    })
                                })
                            })
                        ]
                    }),
                    (0, j.jsxs)(M, {
                        title: `THE GOAL`,
                        children: [
                            (0, j.jsx)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.7,
                                    marginBottom: 14
                                },
                                children: `Same wind, same iron — two endings. Free Sail and Daily are death-as-core. Adventure is a campaign with a finish.`
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: r ? `1fr` : `1fr 1fr`,
                                    gap: 12
                                },
                                children: [
                                    {
                                        t: `FREE SAIL & DAILY`,
                                        c: `#88ddff`,
                                        d: `The classic storm race. Survive, choose, score until the sea takes the hull — death is the run. There is no campaign finish here. Daily is one shared map, one try, on the board. Free Sail is practice: any seed, not ranked.`
                                    },
                                    {
                                        t: `ADVENTURE`,
                                        c: `#c8a030`,
                                        d: `A campaign across five seas — Dog Bay, Iron Roadstead, Siren Bank, Shadow Race, Ivory Gulf. Chart a pin, sail its deed, haul home to the Yard. Missions can still sink you, but the campaign has a finish: the Drowned Crown.`
                                    }
                                ].map((e)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            background: `rgba(255,255,255,0.03)`,
                                            border: `1px solid ${e.c}33`,
                                            borderRadius: 10,
                                            padding: `12px 14px`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 12,
                                                    letterSpacing: 2,
                                                    color: e.c,
                                                    fontFamily: `'Cinzel', serif`,
                                                    marginBottom: 6
                                                },
                                                children: e.t
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 15.5,
                                                    color: `rgba(255,255,255,0.75)`,
                                                    lineHeight: 1.55
                                                },
                                                children: e.d
                                            })
                                        ]
                                    }, e.t))
                            })
                        ]
                    }),
                    (0, j.jsxs)(M, {
                        title: `ADVENTURE MODE — CHART & YARD`,
                        children: [
                            (0, j.jsxs)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    marginBottom: 14
                                },
                                children: [
                                    `Separate from Free Sail: `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#c8a030`
                                        },
                                        children: `Adventure Mode`
                                    }),
                                    ` is the soft-launch campaign. Chart five seas, raise your ship in the Yard, sail short deeds, then claim the Drowned Crown. After the Crown, Myth Waters opens for harder sails. Progress saves on this device — and follows your connected wallet on the same browser. Unranked.`
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: r ? `1fr` : `1fr 1fr`,
                                    gap: 12,
                                    marginBottom: 14
                                },
                                children: [
                                    {
                                        t: `CHART`,
                                        d: `Pick open water, SET SAIL when ready. Cleared pins stay charted. Some waters ask for a raise or a fitted module first (REINFORCE).`,
                                        c: `#6aaccc`
                                    },
                                    {
                                        t: `YARD`,
                                        d: `Raise Hull, Guns, Sails, Hold, and Crew with wood, powder, canvas, bone, and gold. Craft plans, then fit them on keel / combat / nav / cargo / crew.`,
                                        c: `#c8a030`
                                    },
                                    {
                                        t: `SAILS / DAY`,
                                        d: `Three sails each in-game day, then wake for Tomorrow. A soft-cap limits total raises until later days and new seas open.`,
                                        c: `#44cc88`
                                    },
                                    {
                                        t: `VOYAGE STREAK`,
                                        d: `Come back on real calendar days. Claiming a sail that returns home ticks the voyage streak and pays in-game advantages.`,
                                        c: `#eedd44`
                                    }
                                ].map((e)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            background: `rgba(255,255,255,0.03)`,
                                            border: `1px solid ${e.c}33`,
                                            borderRadius: 10,
                                            padding: `12px 14px`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 12,
                                                    letterSpacing: 2,
                                                    color: e.c,
                                                    fontFamily: `'Cinzel', serif`,
                                                    marginBottom: 6
                                                },
                                                children: e.t
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 15.5,
                                                    color: `rgba(255,255,255,0.7)`,
                                                    lineHeight: 1.55
                                                },
                                                children: e.d
                                            })
                                        ]
                                    }, e.t))
                            }),
                            (0, j.jsxs)(`div`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 16,
                                    color: `rgba(255,255,255,0.65)`,
                                    lineHeight: 1.7,
                                    marginBottom: 8
                                },
                                children: [
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#eedd44`
                                        },
                                        children: `Voyage streak bonuses`
                                    }),
                                    ` (stack; miss a real day and the chain resets on the next claim):`
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `flex`,
                                    flexDirection: `column`,
                                    gap: 8,
                                    marginBottom: 8
                                },
                                children: [
                                    {
                                        n: `1+`,
                                        d: `+5% loot per day on mission hauls (caps at +25% from voyage 5).`
                                    },
                                    {
                                        n: `2+`,
                                        d: `Dawn gift — wood & gold when you Wake for the next in-game day.`
                                    },
                                    {
                                        n: `3+`,
                                        d: `Raises cost 10% less gold.`
                                    },
                                    {
                                        n: `4+`,
                                        d: `+1 sail at dawn if the day is not cursed.`
                                    }
                                ].map((e)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: 12,
                                            alignItems: `flex-start`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    color: `#eedd44`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    fontSize: 12,
                                                    letterSpacing: 1,
                                                    flexShrink: 0,
                                                    width: 36,
                                                    paddingTop: 2
                                                },
                                                children: e.n
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 15.5,
                                                    color: `rgba(255,255,255,0.7)`,
                                                    lineHeight: 1.55
                                                },
                                                children: e.d
                                            })
                                        ]
                                    }, e.n))
                            }),
                            (0, j.jsx)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 15,
                                    color: `rgba(255,255,255,0.45)`,
                                    lineHeight: 1.6
                                },
                                children: `Tip: opening the app alone does not tick the streak — a sail must come home. After the Crown, Myth Waters opens two harder deeds; Free Sail below stays death-as-core.`
                            })
                        ]
                    }),
                    (0, j.jsxs)(M, {
                        title: `MOVEMENT & NAVIGATION`,
                        children: [
                            (0, j.jsxs)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    marginBottom: 16
                                },
                                children: [
                                    `You can move in three directions each turn: `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#c8a030`
                                        },
                                        children: `← PORT`
                                    }),
                                    ` (left), `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#c8a030`
                                        },
                                        children: `↑ AHEAD`
                                    }),
                                    ` (forward), or `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#c8a030`
                                        },
                                        children: `STARBOARD →`
                                    }),
                                    ` (right). You cannot go backwards. Every move advances the storm by 1 turn and reveals the cells around you based on your current Vision stat. Each move also earns you +5 points.`
                                ]
                            }),
                            (0, j.jsxs)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9
                                },
                                children: [
                                    `The map is a 12×12 grid divided into three zones. The `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#44cc88`
                                        },
                                        children: `early zone`
                                    }),
                                    ` (bottom) is calmer with frequent ports. The `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#eedd44`
                                        },
                                        children: `mid zone`
                                    }),
                                    ` is where pirates, storms and hybrid events appear. The `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#ee4444`
                                        },
                                        children: `late zone`
                                    }),
                                    ` (top) is pure chaos with legendary encounters and relentless storms.`
                                ]
                            })
                        ]
                    }),
                    (0, j.jsx)(M, {
                        title: `YOUR STATS`,
                        children: (0, j.jsx)(`div`, {
                            style: {
                                display: `grid`,
                                gridTemplateColumns: r ? `repeat(2, 1fr)` : `repeat(3, 1fr)`,
                                gap: 12,
                                marginBottom: 16
                            },
                            children: [
                                {
                                    label: `HULL`,
                                    val: `20/20`,
                                    desc: `Your ship hit points. If it reaches 0, you sink. Repair at ports.`,
                                    color: `#44cc88`
                                },
                                {
                                    label: `GOLD`,
                                    val: `80g`,
                                    desc: `Used to repair your ship and buy upgrades at port. Earned through combat and exploration.`,
                                    color: `#eedd44`
                                },
                                {
                                    label: `VISION`,
                                    val: `1–4`,
                                    desc: `How far you see. Navigation at port, Spyglass, and Ghost Ship stack. Cap 4. Kraken blindness recovers after a few turns; cursed gold is permanent.`,
                                    color: `#6aaccc`
                                },
                                {
                                    label: `POWER`,
                                    val: `2`,
                                    desc: `Boosts your hits in sea duels and softens enemy return fire. Armement upgrades raise it.`,
                                    color: `#ee8844`
                                },
                                {
                                    label: `STORM`,
                                    val: `22`,
                                    desc: `Turns remaining before the storm reaches your position. Always watch this counter.`,
                                    color: `#ee4444`
                                },
                                {
                                    label: `NOTORIETY`,
                                    val: `0-10`,
                                    desc: `Hidden stat. Rises when you fight pirates, falls when you pay tribute. Affects combat rewards and tribute costs.`,
                                    color: `#cc44ee`
                                }
                            ].map((e)=>(0, j.jsxs)(`div`, {
                                    style: {
                                        background: `rgba(255,255,255,0.03)`,
                                        border: `1px solid ${e.color}33`,
                                        borderRadius: 10,
                                        padding: `12px 16px`
                                    },
                                    children: [
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontSize: 12,
                                                letterSpacing: 3,
                                                color: e.color,
                                                fontFamily: `'Cinzel', serif`
                                            },
                                            children: e.label
                                        }),
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontSize: 24,
                                                color: e.color,
                                                marginTop: 4
                                            },
                                            children: e.val
                                        }),
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontSize: 14,
                                                color: `rgba(255,255,255,0.5)`,
                                                fontFamily: `'IM Fell English', cursive`,
                                                marginTop: 6,
                                                lineHeight: 1.5
                                            },
                                            children: e.desc
                                        })
                                    ]
                                }, e.label))
                        })
                    }),
                    (0, j.jsx)(M, {
                        title: `THE STORM`,
                        children: (0, j.jsx)(`div`, {
                            style: {
                                background: `rgba(180,30,30,0.1)`,
                                border: `1px solid rgba(220,50,50,0.3)`,
                                borderRadius: 12,
                                padding: 20,
                                marginBottom: 12
                            },
                            children: (0, j.jsxs)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    margin: 0
                                },
                                children: [
                                    `The storm advances from the bottom of the map every turn. When it reaches your position, you die instantly — unless you have the Storm Rider upgrade. Each turn, there is a small chance of a `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#ee4444`
                                        },
                                        children: `storm surge`
                                    }),
                                    `, which advances it 2 turns instead of 1. This chance increases as you go deeper: 3% in the early zone, 12% in mid, and 25% in the late zone. When the storm is 4 turns away, the screen turns orange. At 2 turns, it turns red. You can delay the storm in two ways: spend 100 gold on an Ancient Ritual at an island (+4 turns), or make a Kraken Pact at the cost of 20 HP (+6 turns).`
                                ]
                            })
                        })
                    }),
                    (0, j.jsxs)(M, {
                        title: `ZONES & PORTALS`,
                        children: [
                            (0, j.jsxs)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    marginBottom: 16
                                },
                                children: [
                                    `Your voyage spans three great zones, each more perilous and rewarding than the last: `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#44cc88`
                                        },
                                        children: `The Coasts`
                                    }),
                                    `, then `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#cc44ee`
                                        },
                                        children: `The Storm Sea`
                                    }),
                                    `, and finally `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#ee4444`
                                        },
                                        children: `The Abyss`
                                    }),
                                    `. Storms grow fiercer and monsters deadlier with each crossing — but so do the points.`
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    background: `rgba(100,60,180,0.1)`,
                                    border: `1px solid rgba(140,90,220,0.35)`,
                                    borderRadius: 12,
                                    padding: 20
                                },
                                children: (0, j.jsxs)(`p`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 18,
                                        color: `rgba(255,255,255,0.75)`,
                                        lineHeight: 1.9,
                                        margin: 0
                                    },
                                    children: [
                                        `After you have sailed deep enough into a zone, a glowing purple `,
                                        (0, j.jsx)(`span`, {
                                            style: {
                                                color: `#aa77ff`
                                            },
                                            children: `VORTEX`
                                        }),
                                        ` appears somewhere ahead of you on the map. Watch the log — as you near it, reality begins to distort. Sail onto the vortex cell and choose `,
                                        (0, j.jsx)(`span`, {
                                            style: {
                                                color: `#aa77ff`
                                            },
                                            children: `Enter the portal`
                                        }),
                                        ` to cross into the next zone. Crossing pushes the storm back and grants a large score bonus. The final zone, The Abyss, has no portal — it is the end of the line.`
                                    ]
                                })
                            })
                        ]
                    }),
                    (0, j.jsx)(M, {
                        title: `THE CELLS — WHAT YOU WILL ENCOUNTER`,
                        children: (0, j.jsx)(`div`, {
                            style: {
                                display: `grid`,
                                gridTemplateColumns: r ? `1fr` : `repeat(2, 1fr)`,
                                gap: 10
                            },
                            children: Be.map((e)=>(0, j.jsxs)(`div`, {
                                    style: {
                                        background: `${e.color}18`,
                                        border: `1px solid ${e.color}44`,
                                        borderRadius: 12,
                                        padding: `14px 16px`,
                                        display: `flex`,
                                        gap: 14,
                                        position: `relative`
                                    },
                                    children: [
                                        e.legendary && (0, j.jsx)(`div`, {
                                            style: {
                                                position: `absolute`,
                                                top: 8,
                                                right: 10,
                                                fontSize: 10,
                                                color: `#c8a030`,
                                                fontFamily: `'Cinzel', serif`,
                                                letterSpacing: 2,
                                                border: `1px solid rgba(200,160,48,0.3)`,
                                                borderRadius: 4,
                                                padding: `1px 6px`
                                            },
                                            children: `LEGENDARY`
                                        }),
                                        (0, j.jsx)(`img`, {
                                            src: `${ze}icons/${e.icon}.png`,
                                            style: {
                                                width: 44,
                                                height: 44,
                                                objectFit: `contain`,
                                                flexShrink: 0,
                                                marginTop: 2
                                            }
                                        }),
                                        (0, j.jsxs)(`div`, {
                                            children: [
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 15,
                                                        color: `#e8e0d0`,
                                                        marginBottom: 6
                                                    },
                                                    children: e.label
                                                }),
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 14,
                                                        color: `rgba(255,255,255,0.55)`,
                                                        fontFamily: `'IM Fell English', cursive`,
                                                        lineHeight: 1.6
                                                    },
                                                    children: e.desc
                                                })
                                            ]
                                        })
                                    ]
                                }, e.icon))
                        })
                    }),
                    (0, j.jsxs)(M, {
                        title: `SCORE & COMBO SYSTEM`,
                        children: [
                            (0, j.jsxs)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    marginBottom: 16
                                },
                                children: [
                                    `You earn +5 points per move. Combat, treasure, and exploration all add to your score. Two related meters climb together when you take risks: the `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#eedd44`
                                        },
                                        children: `score multiplier`
                                    }),
                                    ` (caps at ×3 — boosts points on rewards) and the `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#ee8844`
                                        },
                                        children: `danger streak`
                                    }),
                                    ` (keeps climbing and unlocks world effects below). Below 8 hull, risky choices no longer grow your streak. Every safe sea cell drops the streak by 1; fleeing or paying tribute drops it by 2 — but fleeing also pushes the storm back by 3. Best scores chain risks — each one can end the run.`
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: r ? `repeat(2, 1fr)` : `repeat(3, 1fr)`,
                                    gap: 8
                                },
                                children: [
                                    {
                                        label: `×1 → ×2 → ×3`,
                                        desc: `Score multiplier from chaining dangers (caps at ×3)`,
                                        color: `#ee8844`
                                    },
                                    {
                                        label: `Streak 2`,
                                        desc: `+25% gold on all combat and treasure rewards`,
                                        color: `#eedd44`
                                    },
                                    {
                                        label: `Streak 3`,
                                        desc: `The Hunter becomes aggressive — moves every turn`,
                                        color: `#ee8844`
                                    },
                                    {
                                        label: `Streak 4`,
                                        desc: `+8% storm surge chance + elite encounters replace pirates`,
                                        color: `#ee6644`
                                    },
                                    {
                                        label: `Streak 5`,
                                        desc: `Cursed waters — random curse triggers (-vision or -20% gold)`,
                                        color: `#cc44ee`
                                    },
                                    {
                                        label: `Streak 6+`,
                                        desc: `Legendary zone — ancient krakens and maelstroms everywhere`,
                                        color: `#ff2222`
                                    },
                                    {
                                        label: `Hull < 8`,
                                        desc: `Risky choices no longer grow your danger streak`,
                                        color: `#ee8844`
                                    },
                                    {
                                        label: `Flee +3`,
                                        desc: `Fleeing a danger pushes the storm back by 3`,
                                        color: `#44cc88`
                                    },
                                    {
                                        label: `-1 streak`,
                                        desc: `Each safe cell (sea) reduces your danger streak by 1`,
                                        color: `#6aaccc`
                                    },
                                    {
                                        label: `-2 streak`,
                                        desc: `Fleeing or paying tribute drops the streak faster`,
                                        color: `#ee4444`
                                    },
                                    {
                                        label: `+200 pts`,
                                        desc: `Exploit: survive at exactly 1 HP`,
                                        color: `#eedd44`
                                    },
                                    {
                                        label: `+300 pts`,
                                        desc: `Exploit: 5 dangerous cells in a row`,
                                        color: `#eedd44`
                                    },
                                    {
                                        label: `+500 pts`,
                                        desc: `Exploit: defeat the Kraken at ≤5 HP`,
                                        color: `#eedd44`
                                    },
                                    {
                                        label: `+150 pts`,
                                        desc: `Exploit: navigate with 0 gold`,
                                        color: `#eedd44`
                                    },
                                    {
                                        label: `+1000 pts`,
                                        desc: `Exploit: defeat the Ancient Kraken`,
                                        color: `#c8a030`
                                    },
                                    {
                                        label: `Run Title`,
                                        desc: `Earn a unique title based on your playstyle`,
                                        color: `#cc44ee`
                                    }
                                ].map((e)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            background: `rgba(255,255,255,0.03)`,
                                            border: `1px solid ${e.color}33`,
                                            borderRadius: 8,
                                            padding: `10px 14px`,
                                            textAlign: `center`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 16,
                                                    color: e.color
                                                },
                                                children: e.label
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 13,
                                                    color: `rgba(255,255,255,0.45)`,
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    marginTop: 4,
                                                    lineHeight: 1.5
                                                },
                                                children: e.desc
                                            })
                                        ]
                                    }, e.label))
                            })
                        ]
                    }),
                    (0, j.jsx)(M, {
                        title: `THE PORT — YOUR LIFELINE`,
                        children: (0, j.jsx)(`p`, {
                            style: {
                                fontFamily: `'IM Fell English', cursive`,
                                fontSize: 18,
                                color: `rgba(255,255,255,0.75)`,
                                lineHeight: 1.9
                            },
                            children: `Whenever you land on a port cell and choose to dock, you enter the port. Here you can repair your hull with a Rum Barrel (+8 hull for 25 gold) or a Full Repair (restore all hull for 55 gold). You also see 4 randomly selected upgrades — each port offers a different selection. Click an upgrade to add it to your cart, then press SET SAIL to buy and leave. If the selection does not suit your build, you can reroll it for 20 gold. You can only own one of each upgrade per run, so choose wisely. Occasionally, exploring an island grants you an Upgrade Token — your next upgrade at port costs 0 gold, so save it for the most expensive ability.`
                        })
                    }),
                    (0, j.jsxs)(M, {
                        title: `SHIP COMPONENTS`,
                        children: [
                            (0, j.jsx)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    marginBottom: 16
                                },
                                children: `At port you can upgrade 3 core components of your ship, each on 3 levels. Maximum 2 components can reach level 3 — forcing you to specialize.`
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: r ? `repeat(2, 1fr)` : `repeat(3, 1fr)`,
                                    gap: 12,
                                    marginBottom: 8
                                },
                                children: [
                                    {
                                        icon: `anchor`,
                                        label: `HULL`,
                                        color: `#44cc88`,
                                        levels: [
                                            `N1 — Hull 20`,
                                            `N2 — Hull 28, -2 storm dmg`,
                                            `N3 — Hull 38, -3 env dmg`
                                        ],
                                        cost: `50g → 110g`
                                    },
                                    {
                                        icon: `swords`,
                                        label: `ARMEMENT`,
                                        color: `#ee6644`,
                                        levels: [
                                            `N1 — Power 2`,
                                            `N2 — Power 5, min dmg 2`,
                                            `N3 — Power 9, -3 combat dmg`
                                        ],
                                        cost: `50g → 110g`
                                    },
                                    {
                                        icon: `spyglass`,
                                        label: `NAVIGATION`,
                                        color: `#6aaccc`,
                                        levels: [
                                            `N1 — Vision 1`,
                                            `N2 — Vision 2 + danger detect`,
                                            `N3 — Vision 3 + detects nearby dangers in log`
                                        ],
                                        cost: `50g → 110g`
                                    }
                                ].map((e)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            background: `${e.color}12`,
                                            border: `1px solid ${e.color}44`,
                                            borderRadius: 12,
                                            padding: `14px 16px`
                                        },
                                        children: [
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    fontSize: 15,
                                                    color: e.color,
                                                    marginBottom: 10,
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    gap: 8
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: e.icon,
                                                        size: 20
                                                    }),
                                                    e.label
                                                ]
                                            }),
                                            e.levels.map((e, t)=>(0, j.jsx)(`div`, {
                                                    style: {
                                                        fontSize: 13,
                                                        color: `rgba(255,255,255,0.55)`,
                                                        fontFamily: `'IM Fell English', cursive`,
                                                        lineHeight: 1.7
                                                    },
                                                    children: e
                                                }, t)),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 12,
                                                    color: `#eedd44`,
                                                    marginTop: 8,
                                                    fontFamily: `'Cinzel', serif`
                                                },
                                                children: e.cost
                                            })
                                        ]
                                    }, e.label))
                            })
                        ]
                    }),
                    (0, j.jsxs)(M, {
                        title: `SPECIAL ABILITIES (MAX 2 PER RUN)`,
                        children: [
                            (0, j.jsx)(`p`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 18,
                                    color: `rgba(255,255,255,0.75)`,
                                    lineHeight: 1.9,
                                    marginBottom: 20
                                },
                                children: `At each port, 4 random special abilities are offered (reroll refreshes the list for 20 gold). You can equip a maximum of 2 per run. Choose wisely — these abilities define your playstyle and cannot be changed once bought.`
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: r ? `1fr` : `repeat(2, 1fr)`,
                                    gap: 10
                                },
                                children: Ve.map((e)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            background: `rgba(255,255,255,0.02)`,
                                            border: `1px solid ${e.color}33`,
                                            borderRadius: 12,
                                            padding: `14px 16px`,
                                            display: `flex`,
                                            alignItems: `flex-start`,
                                            gap: 14
                                        },
                                        children: [
                                            (0, j.jsx)(`img`, {
                                                src: `${ze}${He[e.id]}`,
                                                style: {
                                                    width: 44,
                                                    height: 44,
                                                    objectFit: `contain`,
                                                    flexShrink: 0
                                                }
                                            }),
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    flex: 1
                                                },
                                                children: [
                                                    (0, j.jsxs)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            justifyContent: `space-between`,
                                                            alignItems: `center`,
                                                            marginBottom: 6
                                                        },
                                                        children: [
                                                            (0, j.jsx)(`div`, {
                                                                style: {
                                                                    fontSize: 15,
                                                                    color: e.color
                                                                },
                                                                children: e.name
                                                            }),
                                                            (0, j.jsx)(`div`, {
                                                                style: {
                                                                    fontSize: 14,
                                                                    color: `#eedd44`
                                                                },
                                                                children: e.cost
                                                            })
                                                        ]
                                                    }),
                                                    (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 14,
                                                            color: `rgba(255,255,255,0.55)`,
                                                            fontFamily: `'IM Fell English', cursive`,
                                                            lineHeight: 1.6
                                                        },
                                                        children: e.desc
                                                    })
                                                ]
                                            })
                                        ]
                                    }, e.id))
                            })
                        ]
                    }),
                    (0, j.jsx)(M, {
                        title: `THE HUNTER — SOMETHING IS FOLLOWING YOU`,
                        children: (0, j.jsxs)(`div`, {
                            style: {
                                background: `rgba(100,20,120,0.1)`,
                                border: `1px solid rgba(150,50,180,0.3)`,
                                borderRadius: 12,
                                padding: 20
                            },
                            children: [
                                (0, j.jsx)(`p`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 18,
                                        color: `rgba(255,255,255,0.75)`,
                                        lineHeight: 1.9,
                                        marginBottom: 12
                                    },
                                    children: `The Hunter appears after you have sailed deep enough into a zone — turn 10 on The Coasts, turn 7 on The Storm Sea, turn 5 in The Abyss (counted from when you entered that zone). It spawns on the opposite side of the map already on your trail. Four modes show in the left panel (or top bar on mobile):`
                                }),
                                (0, j.jsx)(`div`, {
                                    style: {
                                        display: `flex`,
                                        flexDirection: `column`,
                                        gap: 8,
                                        marginBottom: 12
                                    },
                                    children: [
                                        {
                                            icon: `compass`,
                                            mode: `TRACKING`,
                                            desc: `Moves every other turn. Low threat — you have time to breathe.`,
                                            color: `rgba(255,255,255,0.4)`
                                        },
                                        {
                                            icon: `eye`,
                                            mode: `STALKING`,
                                            desc: `Moves every turn, following you directly. Awareness 35%+. Start worrying.`,
                                            color: `#dd88ff`
                                        },
                                        {
                                            icon: `lightning`,
                                            mode: `ENRAGED`,
                                            desc: `Moves twice per turn. Awareness 65%+. Run.`,
                                            color: `#ff6666`
                                        },
                                        {
                                            icon: `mist`,
                                            mode: `SEARCHING`,
                                            desc: `Lost your trail — wanders randomly for 2 turns. Use this window.`,
                                            color: `#66aaff`
                                        }
                                    ].map((e)=>(0, j.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                gap: 10,
                                                alignItems: `flex-start`
                                            },
                                            children: [
                                                (0, j.jsxs)(`div`, {
                                                    style: {
                                                        color: e.color,
                                                        fontFamily: `'Cinzel', serif`,
                                                        fontSize: 13,
                                                        minWidth: 120,
                                                        flexShrink: 0,
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 6
                                                    },
                                                    children: [
                                                        (0, j.jsx)(b, {
                                                            name: e.icon,
                                                            size: 16
                                                        }),
                                                        e.mode
                                                    ]
                                                }),
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontFamily: `'IM Fell English', cursive`,
                                                        fontSize: 16,
                                                        color: `rgba(255,255,255,0.6)`,
                                                        lineHeight: 1.5
                                                    },
                                                    children: e.desc
                                                })
                                            ]
                                        }, e.mode))
                                }),
                                (0, j.jsx)(`p`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 18,
                                        color: `rgba(255,255,255,0.75)`,
                                        lineHeight: 1.9,
                                        margin: 0
                                    },
                                    children: `Awareness rises faster when the Hunter is close (≤3 cells), on a danger streak ×3+, with high notoriety, or with Cursed Greed as gold piles up. Storms and ports cut its awareness hard. At 600g+ with Greed it stops skipping turns; Treasure Hunter’s mini-map always shows its position — otherwise you only see it inside your vision. A hit deals damage reduced by your Power (min 3).`
                                })
                            ]
                        })
                    }),
                    (0, j.jsxs)(M, {
                        title: `PROGRESSION & SHIPS`,
                        children: [
                            (0, j.jsxs)(`div`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 17,
                                    color: `rgba(255,255,255,0.7)`,
                                    lineHeight: 1.7,
                                    marginBottom: 14
                                },
                                children: [
                                    `Every run counts, even a short one. Reaching milestones — surviving Hunter attacks, hoarding gold, reaching deeper zones — unlocks `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#eedd44`
                                        },
                                        children: `Feats`
                                    }),
                                    `, each granting a captain title and often a new `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#88ddff`
                                        },
                                        children: `ship`
                                    }),
                                    `.`
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `flex`,
                                    flexDirection: `column`,
                                    gap: 10
                                },
                                children: [
                                    {
                                        c: `#eedd44`,
                                        t: `FEATS`,
                                        d: `Accomplishments that persist across runs. Check the ⚜ FEATS menu to see what you have earned and what is still out there.`
                                    },
                                    {
                                        c: `#88ddff`,
                                        t: `SHIPS`,
                                        d: `Unlock vessels from ⛵ SHIPS. Free runs draft 3 unlocked ships — pick 1. Wanderer / Merchant / Specter / Breakwater / Corsair (Daredevil). Daily always uses The Wanderer.`
                                    },
                                    {
                                        c: `#c8a030`,
                                        t: `THE DAILY`,
                                        d: `One run a day on a blind map — same waters for every captain, seed revealed at 00:00 UTC. Pure skill.`
                                    }
                                ].map((e, t)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: 12,
                                            alignItems: `flex-start`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    color: e.c,
                                                    fontFamily: `'Pirata One', cursive`,
                                                    fontSize: 15,
                                                    letterSpacing: 1,
                                                    flexShrink: 0,
                                                    width: 74
                                                },
                                                children: e.t
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 16,
                                                    color: `rgba(255,255,255,0.7)`,
                                                    lineHeight: 1.6
                                                },
                                                children: e.d
                                            })
                                        ]
                                    }, t))
                            })
                        ]
                    }),
                    (0, j.jsxs)(M, {
                        title: `RELICS — TREASURES OF THE DEEP`,
                        children: [
                            (0, j.jsxs)(`div`, {
                                style: {
                                    fontFamily: `'IM Fell English', cursive`,
                                    fontSize: 17,
                                    color: `rgba(255,255,255,0.7)`,
                                    lineHeight: 1.7,
                                    marginBottom: 14
                                },
                                children: [
                                    `When you `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#88ddff`
                                        },
                                        children: `search a wreck`
                                    }),
                                    `, you may uncover a `,
                                    (0, j.jsx)(`span`, {
                                        style: {
                                            color: `#eedd44`
                                        },
                                        children: `relic`
                                    }),
                                    ` — a unique artifact that bends one rule for the rest of your run. Unlike abilities you buy at port, relics are found by chance. You keep every relic you find until you die.`
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    display: `flex`,
                                    flexDirection: `column`,
                                    gap: 8
                                },
                                children: [
                                    {
                                        c: `#88ddbb`,
                                        t: `COMMON`,
                                        d: `Bone Compass (portal sooner), Weighted Net (+50% wreck gold), Cracked Spyglass (+1 vision level — stacks with Navigation).`
                                    },
                                    {
                                        c: `#c88aff`,
                                        t: `RARE`,
                                        d: `Eye of the Kraken (always see the Hunter's next move), Ghost Anchor (ports calm the Hunter far more), Heart of the Storm (Kraken Pacts cost half).`
                                    },
                                    {
                                        c: `#eedd44`,
                                        t: `LEGENDARY`,
                                        d: `Gold Tooth (pirates pay YOU — but notoriety draws the Hunter), Black Flag (the Hunter appears later but hits harder).`
                                    }
                                ].map((e, t)=>(0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: 12,
                                            alignItems: `flex-start`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    color: e.c,
                                                    fontFamily: `'Cinzel', serif`,
                                                    fontSize: 12,
                                                    letterSpacing: 1,
                                                    flexShrink: 0,
                                                    width: 92,
                                                    paddingTop: 2
                                                },
                                                children: e.t
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 15.5,
                                                    color: `rgba(255,255,255,0.7)`,
                                                    lineHeight: 1.6
                                                },
                                                children: e.d
                                            })
                                        ]
                                    }, t))
                            })
                        ]
                    }),
                    (0, j.jsx)(M, {
                        title: `TIPS FOR BEGINNERS`,
                        children: (0, j.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 10
                            },
                            children: [
                                {
                                    tip: `Always keep an eye on the storm counter. If it drops below 5, prioritize finding an island for a ritual (+4 turns) or making a Kraken Pact (-20 HP, +6 turns — halved with Heart of the Storm).`,
                                    color: `#ee4444`
                                },
                                {
                                    tip: `Visit ports early. A repaired hull and one good upgrade can completely change your run. Do not sail past ports unless you are in good shape.`,
                                    color: `#44cc88`
                                },
                                {
                                    tip: `The Kraken Pact is often underestimated. Trading 20 HP for 6 extra storm turns can be the difference between a short run and a legendary one.`,
                                    color: `#cc44ee`
                                },
                                {
                                    tip: `Build your combo deliberately. Three dangerous cells in a row triples your score on everything — treasures, combat, and kraken rewards.`,
                                    color: `#eedd44`
                                },
                                {
                                    tip: `In a duel, read the intent first — Board beats Volley, Strike beats Grapple. Power makes your hits land harder and softens theirs.`,
                                    color: `#ee8844`
                                },
                                {
                                    tip: `Watch the Hunter awareness bar. Pass through storms or ports to reduce it. When it goes ENRAGED (65%+), it moves twice per turn — prioritize escaping over exploring.`,
                                    color: `#6aaccc`
                                }
                            ].map((e, t)=>(0, j.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        gap: 12,
                                        alignItems: `flex-start`
                                    },
                                    children: [
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                color: e.color,
                                                fontSize: 18,
                                                flexShrink: 0,
                                                marginTop: 2
                                            },
                                            children: `→`
                                        }),
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontFamily: `'IM Fell English', cursive`,
                                                fontSize: 17,
                                                color: `rgba(255,255,255,0.7)`,
                                                lineHeight: 1.7
                                            },
                                            children: e.tip
                                        })
                                    ]
                                }, t))
                        })
                    }),
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 12,
                            flexWrap: `wrap`,
                            marginTop: 8
                        },
                        children: [
                            n && (0, j.jsx)(a.button, {
                                whileHover: {
                                    scale: 1.03
                                },
                                whileTap: {
                                    scale: .97
                                },
                                onClick: n,
                                style: {
                                    flex: 1,
                                    minWidth: r ? `100%` : 200,
                                    padding: `18px`,
                                    borderRadius: 12,
                                    border: `2px solid rgba(238,221,68,0.45)`,
                                    background: `rgba(238,221,68,0.08)`,
                                    color: `#eedd44`,
                                    fontSize: r ? 18 : 22,
                                    letterSpacing: 3,
                                    cursor: `pointer`,
                                    fontFamily: `'Pirata One', cursive`
                                },
                                children: `ADVENTURE`
                            }),
                            (0, j.jsx)(a.button, {
                                whileHover: {
                                    scale: 1.03
                                },
                                whileTap: {
                                    scale: .97
                                },
                                onClick: t,
                                style: {
                                    flex: 1,
                                    minWidth: r ? `100%` : 200,
                                    padding: `18px`,
                                    borderRadius: 12,
                                    border: `2px solid rgba(200,160,48,0.5)`,
                                    background: `rgba(200,160,48,0.1)`,
                                    color: `#c8a030`,
                                    fontSize: r ? 18 : 22,
                                    letterSpacing: 3,
                                    cursor: `pointer`,
                                    fontFamily: `'Pirata One', cursive`
                                },
                                children: `SET SAIL`
                            })
                        ]
                    })
                ]
            })
        });
    }
    function We(e) {
        return new Date(e + `T12:00:00Z`).toLocaleDateString(`en-GB`, {
            day: `numeric`,
            month: `short`,
            year: `numeric`,
            timeZone: `UTC`
        });
    }
    function Ge(e) {
        return new Date(e).toLocaleString(`en-GB`, {
            day: `numeric`,
            month: `short`,
            year: `numeric`,
            hour: `2-digit`,
            minute: `2-digit`,
            timeZone: `UTC`
        }) + ` UTC`;
    }
    var Ke = [
        {
            title: `Registration`,
            items: [
                `Tap JOIN THE BINDING and connect your Cartridge wallet — that’s it. One wallet = one place.`,
                `Inscriptions close ${Ge(fe.regClose)}. We aim for an even roster; odd counts may use a waitlist or bye.`,
                `Every registered captain receives The Binding Mark when inscriptions close (minted after the cut-off).`
            ]
        },
        {
            title: `The draw`,
            items: [
                `Duos are drawn at random when registration ends. You do not choose your partner.`,
                `The Binding is announced: you sail together first — then the tide may turn you against each other.`
            ]
        },
        {
            title: `The week`,
            items: [
                `Daily Challenge only — from ${We(fe.weekStart)} through ${We(fe.weekEnd)} (UTC dates).`,
                `Each day the duo scores the best of the two Dailies: max(your score, partner’s score).`,
                `Missed Daily = 0 for that captain that day — your partner can still carry the day. One Daily per wallet per day.`,
                `Week total = sum of those daily maxes. A public board tracks duos during the week.`
            ]
        },
        {
            title: `The ruse — final`,
            items: [
                `The duo in 1st place does not share the crown.`,
                `Those two captains face each other on a single Final Daily — ${We(fe.finalDay)} (UTC).`,
                `Same sea, same rules as any Daily. Highest score wins.`,
                `No-show on the Final Daily = forfeit. The other captain wins.`
            ]
        },
        {
            title: `Tiebreaks`,
            items: [
                `Anywhere scores are equal (duo board or final): more turns wins.`,
                `If still tied after turns: earliest qualifying run / admin call (published if needed).`
            ]
        },
        {
            title: `Prizes`,
            items: [
                `1st (Final Daily winner): champion of The Binding.`,
                `2nd (Final Daily runner-up): honour of the final.`,
                `All registrants: The Binding Mark — event badge, minted at close.`
            ]
        }
    ], qe = [
        {
            title: `Champion`,
            items: [
                `${O.championUsername} took The Binding — Final Daily ${We(fe.finalDay)}, score ${O.championScore.toLocaleString(`en-US`)}.`,
                `Runner-up: ${O.runnerUpUsername}${O.runnerUpScore == null ? `` : ` · ${O.runnerUpScore.toLocaleString(`en-US`)}`}.`,
                `Relics: Brother Eli to the champion · Lil Duckie to the runner-up.`
            ]
        },
        {
            title: `How it ran`,
            items: [
                `Duos drawn by fate. One week of Daily — each day only the best score of the pair counted.`,
                `Week ${We(fe.weekStart)}–${We(fe.weekEnd)} (UTC). Top duo faced each other on the Final Daily.`,
                `Week total for the crowned duo: ${O.weekTotal.toLocaleString(`en-US`)}.`,
                `Every bound captain received The Binding Mark.`
            ]
        },
        {
            title: `Archive`,
            items: [
                `Registration is closed. The Binding is finished — this plaque is the record.`,
                `Sail Free Sail, Daily, or Adventure. The next tide will be announced when it rises.`
            ]
        }
    ];
    function Je({ onClose: e }) {
        let t = typeof window < `u` && window.innerWidth < 768, n = E() === `ended` || O.sealed, r = n ? qe : Ke;
        return (0, j.jsx)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            onClick: e,
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 300,
                background: `rgba(3,6,12,0.88)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 16
            },
            children: (0, j.jsxs)(a.div, {
                initial: {
                    scale: .94,
                    y: 12
                },
                animate: {
                    scale: 1,
                    y: 0
                },
                onClick: (e)=>e.stopPropagation(),
                style: {
                    width: `100%`,
                    maxWidth: 560,
                    maxHeight: `86vh`,
                    overflowY: `auto`,
                    borderRadius: 18,
                    border: `2px solid rgba(200,160,48,0.45)`,
                    background: `linear-gradient(160deg, rgba(24,18,6,0.98), rgba(8,12,20,0.98))`,
                    padding: `22px 20px calc(20px + env(safe-area-inset-bottom))`
                },
                children: [
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `space-between`,
                            marginBottom: 6
                        },
                        children: [
                            (0, j.jsx)(`div`, {
                                style: {
                                    fontFamily: `'Pirata One', cursive`,
                                    fontSize: t ? 24 : 28,
                                    color: `#d4a531`,
                                    letterSpacing: 3
                                },
                                children: `THE BINDING`
                            }),
                            (0, j.jsx)(`button`, {
                                type: `button`,
                                onClick: e,
                                style: {
                                    background: `none`,
                                    border: `none`,
                                    color: `rgba(255,255,255,0.5)`,
                                    fontSize: 22,
                                    cursor: `pointer`
                                },
                                children: `✕`
                            })
                        ]
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 12,
                            color: `rgba(238,221,136,0.7)`,
                            letterSpacing: 2,
                            marginBottom: 8
                        },
                        children: n ? `CHAMPION ARCHIVE` : `FULL RULES`
                    }),
                    (0, j.jsx)(`p`, {
                        style: {
                            fontFamily: `'IM Fell English', cursive`,
                            fontSize: t ? 14 : 15,
                            color: `rgba(255,255,255,0.65)`,
                            lineHeight: 1.45,
                            margin: `0 0 18px`
                        },
                        children: n ? `${O.championUsername} holds the crown. The Binding is closed — read the record below.` : `Duos drawn by fate. One week of Daily — each day only the best score of the pair counts. The top pair faces each other. Every bound captain receives The Binding Mark.`
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 16
                        },
                        children: r.map((e)=>(0, j.jsxs)(`div`, {
                                children: [
                                    (0, j.jsx)(`div`, {
                                        style: {
                                            fontFamily: `'Cinzel', serif`,
                                            fontSize: 12,
                                            letterSpacing: 3,
                                            color: `#c8a030`,
                                            marginBottom: 8,
                                            paddingBottom: 6,
                                            borderBottom: `1px solid rgba(200,160,48,0.2)`
                                        },
                                        children: e.title.toUpperCase()
                                    }),
                                    (0, j.jsx)(`ul`, {
                                        style: {
                                            margin: 0,
                                            paddingLeft: 18
                                        },
                                        children: e.items.map((e)=>(0, j.jsx)(`li`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: t ? 13 : 14,
                                                    color: `rgba(255,255,255,0.72)`,
                                                    lineHeight: 1.45,
                                                    marginBottom: 6
                                                },
                                                children: e
                                            }, e.slice(0, 40)))
                                    })
                                ]
                            }, e.title))
                    }),
                    (0, j.jsx)(`p`, {
                        style: {
                            marginTop: 20,
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 10,
                            letterSpacing: 1.5,
                            color: `rgba(255,255,255,0.35)`,
                            textAlign: `center`
                        },
                        children: n ? `Final Daily ${fe.finalDay} · All times UTC · Archive only` : `All times UTC · Fair play — one wallet, one captain`
                    })
                ]
            })
        });
    }
    function Ye({ onClose: e }) {
        let t = new Set(C()), [n, r] = (0, A.useState)(ne()), [i, s] = (0, A.useState)(()=>l()), [c, d] = (0, A.useState)(0), { address: f } = o(), m = ce.filter((e)=>t.has(e.id)).length;
        return (0, A.useEffect)(()=>{
            if (!f) {
                s(l()), d(0);
                return;
            }
            we(f).then((e)=>{
                e ? (s(u(e)), d(e.nftCount)) : (s(l()), d(0));
            });
        }, [
            f
        ]), (0, j.jsx)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            onClick: e,
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 300,
                background: `rgba(3,6,12,0.88)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 16
            },
            children: (0, j.jsxs)(a.div, {
                initial: {
                    scale: .94,
                    y: 12
                },
                animate: {
                    scale: 1,
                    y: 0
                },
                onClick: (e)=>e.stopPropagation(),
                style: {
                    width: `100%`,
                    maxWidth: 560,
                    maxHeight: `86vh`,
                    overflowY: `auto`,
                    borderRadius: 18,
                    border: `2px solid rgba(200,160,48,0.45)`,
                    background: `linear-gradient(160deg, rgba(24,18,6,0.98), rgba(8,12,20,0.98))`,
                    padding: `22px 20px calc(20px + env(safe-area-inset-bottom))`
                },
                children: [
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `space-between`,
                            marginBottom: 6
                        },
                        children: [
                            (0, j.jsxs)(`div`, {
                                style: {
                                    fontFamily: `'Pirata One', cursive`,
                                    fontSize: 28,
                                    color: `#d4a531`,
                                    letterSpacing: 3
                                },
                                children: [
                                    (0, j.jsx)(b, {
                                        name: `fleurdelys`,
                                        size: 30,
                                        style: {
                                            marginRight: 10
                                        }
                                    }),
                                    `FEATS`
                                ]
                            }),
                            (0, j.jsx)(`button`, {
                                onClick: e,
                                style: {
                                    background: `none`,
                                    border: `none`,
                                    color: `rgba(255,255,255,0.5)`,
                                    fontSize: 22,
                                    cursor: `pointer`
                                },
                                children: `✕`
                            })
                        ]
                    }),
                    (0, j.jsxs)(`div`, {
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 12,
                            color: `rgba(136,221,255,0.75)`,
                            letterSpacing: 2,
                            marginBottom: 6
                        },
                        children: [
                            m,
                            ` / `,
                            ce.length,
                            ` UNLOCKED`
                        ]
                    }),
                    (i.runsPlayed > 0 || i.bestScore > 0) && (0, j.jsx)(`div`, {
                        style: {
                            display: `grid`,
                            gridTemplateColumns: `repeat(3, 1fr)`,
                            gap: 8,
                            marginBottom: 12,
                            padding: `10px 12px`,
                            borderRadius: 10,
                            border: `1px solid rgba(136,221,255,0.22)`,
                            background: `rgba(8,18,28,0.55)`
                        },
                        children: [
                            {
                                label: `VOYAGES`,
                                val: String(i.runsPlayed),
                                color: `#88ddff`
                            },
                            {
                                label: `BEST`,
                                val: i.bestScore > 0 ? i.bestScore.toLocaleString() : `—`,
                                color: `#eedd44`
                            },
                            {
                                label: `MAX TURN`,
                                val: i.bestTurn > 0 ? String(i.bestTurn) : `—`,
                                color: `rgba(255,255,255,0.8)`
                            },
                            {
                                label: `REACH`,
                                val: i.bestZone > 1 ? p(i.bestZone).replace(/^The /, ``) : i.bestScore > 0 || i.runsPlayed > 0 ? `Coasts` : `—`,
                                color: i.bestZone >= 3 ? `#ee6688` : i.bestZone >= 2 ? `#cc88ff` : `#66bb88`
                            },
                            {
                                label: `RELICS`,
                                val: f ? String(c) : `—`,
                                color: `#d4a531`
                            }
                        ].map((e)=>(0, j.jsxs)(`div`, {
                                style: {
                                    textAlign: `center`
                                },
                                children: [
                                    (0, j.jsx)(`div`, {
                                        style: {
                                            fontFamily: `'Cinzel', serif`,
                                            fontSize: 8,
                                            letterSpacing: 1,
                                            color: `rgba(255,255,255,0.35)`,
                                            marginBottom: 2
                                        },
                                        children: e.label
                                    }),
                                    (0, j.jsx)(`div`, {
                                        style: {
                                            fontFamily: `'Cinzel', serif`,
                                            fontSize: 14,
                                            fontWeight: 700,
                                            color: e.color
                                        },
                                        children: e.val
                                    })
                                ]
                            }, e.label))
                    }),
                    (0, j.jsxs)(`div`, {
                        style: {
                            fontFamily: `'IM Fell English', cursive`,
                            fontSize: 13,
                            color: `rgba(255,255,255,0.6)`,
                            marginBottom: 14,
                            lineHeight: 1.45
                        },
                        children: [
                            `Wear a title to sail under it — it appears on the leaderboard, in your shared runs and on-chain. `,
                            n ? (0, j.jsxs)(`span`, {
                                style: {
                                    color: `#eedd44`
                                },
                                children: [
                                    `Currently: `,
                                    n
                                ]
                            }) : (0, j.jsx)(`span`, {
                                style: {
                                    opacity: .6
                                },
                                children: `No title worn.`
                            })
                        ]
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 10
                        },
                        children: ce.map((e)=>{
                            let i = t.has(e.id), a = n === e.title;
                            return (0, j.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 14,
                                    padding: `12px 14px`,
                                    borderRadius: 12,
                                    border: i ? `1px solid rgba(200,160,48,0.5)` : `1px solid rgba(255,255,255,0.08)`,
                                    background: i ? `rgba(200,160,48,0.08)` : `rgba(255,255,255,0.02)`,
                                    opacity: i ? 1 : .55
                                },
                                children: [
                                    (0, j.jsx)(`div`, {
                                        style: {
                                            width: 34,
                                            textAlign: `center`,
                                            filter: i ? `none` : `grayscale(1)`,
                                            opacity: i ? 1 : .5
                                        },
                                        children: i ? (0, j.jsx)(b, {
                                            name: e.icon,
                                            size: 28
                                        }) : (0, j.jsx)(`span`, {
                                            style: {
                                                fontSize: 22
                                            },
                                            children: `🔒`
                                        })
                                    }),
                                    (0, j.jsxs)(`div`, {
                                        style: {
                                            flex: 1,
                                            minWidth: 0
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'Pirata One', cursive`,
                                                    fontSize: 17,
                                                    color: i ? `#eedd88` : `rgba(255,255,255,0.55)`,
                                                    letterSpacing: 1
                                                },
                                                children: e.name
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 12.5,
                                                    color: `rgba(255,255,255,0.55)`,
                                                    lineHeight: 1.35
                                                },
                                                children: e.desc
                                            }),
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    fontFamily: `'Cinzel', serif`,
                                                    fontSize: 10.5,
                                                    letterSpacing: 1.5,
                                                    marginTop: 3,
                                                    color: i ? `rgba(238,221,68,0.8)` : `rgba(255,255,255,0.3)`
                                                },
                                                children: [
                                                    `TITLE: `,
                                                    e.title
                                                ]
                                            })
                                        ]
                                    }),
                                    i && (0, j.jsx)(`button`, {
                                        onClick: ()=>{
                                            let t = a ? null : e.title;
                                            re(t), r(t);
                                        },
                                        style: {
                                            padding: `7px 12px`,
                                            borderRadius: 9,
                                            cursor: `pointer`,
                                            whiteSpace: `nowrap`,
                                            fontFamily: `'Cinzel', serif`,
                                            fontSize: 10,
                                            letterSpacing: 1,
                                            border: a ? `1px solid rgba(238,221,68,0.8)` : `1px solid rgba(200,160,48,0.4)`,
                                            background: a ? `rgba(238,221,68,0.15)` : `rgba(200,160,48,0.08)`,
                                            color: a ? `#eedd44` : `rgba(200,160,48,0.85)`
                                        },
                                        children: a ? `★ WORN` : `WEAR`
                                    })
                                ]
                            }, e.id);
                        })
                    })
                ]
            })
        });
    }
    var Xe = Me.filter((e)=>e.key === `binding_mark` || e.key === `brother_eli` || e.key === `lil_duckie`);
    function Ze({ nfts: e, supply: t, claims: n }) {
        let r = (e)=>t.find((t)=>t.name === e), i = (e)=>n.find((t)=>t.nft_name === e);
        return (0, j.jsx)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(auto-fill, minmax(150px, 1fr))`,
                gap: 12
            },
            children: e.map((e)=>{
                let t = r(e.key), n = i(e.key), a = !!n, o = t ? t.minted >= t.max_supply : !1, s = je[e.rarity], c = !e.hidden || a, l = n?.status === `minted` ? n.token_id == null ? `MINTED` : `MINTED #${n.token_id}` : n?.status === `pending` ? `PENDING` : null, u = n?.status === `minted` ? `rgba(68,204,136,0.9)` : `rgba(238,200,80,0.92)`, d = n?.status === `minted` ? `#04160c` : `#1a1400`;
                return (0, j.jsxs)(`div`, {
                    style: {
                        borderRadius: 12,
                        border: `1px solid ${a ? n?.status === `minted` ? `rgba(68,204,136,0.7)` : `rgba(238,200,80,0.55)` : `rgba(200,160,48,0.3)`}`,
                        background: `rgba(255,255,255,0.03)`,
                        overflow: `hidden`,
                        opacity: o && !a ? .55 : 1
                    },
                    children: [
                        (0, j.jsxs)(`div`, {
                            style: {
                                position: `relative`,
                                aspectRatio: `3/4`,
                                background: `rgba(0,0,0,0.4)`
                            },
                            children: [
                                c ? (0, j.jsx)(`img`, {
                                    src: Ae(e.image),
                                    alt: e.name,
                                    loading: `lazy`,
                                    onError: (e)=>{
                                        e.target.style.display = `none`;
                                    },
                                    style: {
                                        width: `100%`,
                                        height: `100%`,
                                        objectFit: `cover`,
                                        display: `block`
                                    }
                                }) : (0, j.jsx)(`div`, {
                                    style: {
                                        width: `100%`,
                                        height: `100%`,
                                        display: `flex`,
                                        alignItems: `center`,
                                        justifyContent: `center`,
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 54,
                                        color: `rgba(238,85,102,0.5)`
                                    },
                                    children: `?`
                                }),
                                l && (0, j.jsx)(`div`, {
                                    style: {
                                        position: `absolute`,
                                        top: 8,
                                        right: 8,
                                        padding: `3px 8px`,
                                        borderRadius: 6,
                                        background: u,
                                        color: d,
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 10,
                                        fontWeight: 700,
                                        letterSpacing: 1
                                    },
                                    children: l
                                }),
                                o && !a && (0, j.jsx)(`div`, {
                                    style: {
                                        position: `absolute`,
                                        top: 8,
                                        right: 8,
                                        padding: `3px 8px`,
                                        borderRadius: 6,
                                        background: `rgba(238,102,85,0.9)`,
                                        color: `#fff`,
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 10,
                                        fontWeight: 700,
                                        letterSpacing: 1
                                    },
                                    children: `SOLD OUT`
                                })
                            ]
                        }),
                        (0, j.jsxs)(`div`, {
                            style: {
                                padding: `10px 12px`
                            },
                            children: [
                                (0, j.jsx)(`div`, {
                                    style: {
                                        fontFamily: `'Pirata One', cursive`,
                                        fontSize: 16,
                                        color: `#fff`,
                                        lineHeight: 1.1
                                    },
                                    children: e.name
                                }),
                                (0, j.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        justifyContent: `space-between`,
                                        alignItems: `center`,
                                        marginTop: 4
                                    },
                                    children: [
                                        (0, j.jsx)(`span`, {
                                            style: {
                                                fontFamily: `'Cinzel', serif`,
                                                fontSize: 10,
                                                letterSpacing: 1,
                                                color: s,
                                                fontWeight: 700
                                            },
                                            children: e.rarity.toUpperCase()
                                        }),
                                        t && (0, j.jsxs)(`span`, {
                                            style: {
                                                fontSize: 11,
                                                color: `rgba(255,255,255,0.45)`
                                            },
                                            children: [
                                                t.minted,
                                                `/`,
                                                t.max_supply
                                            ]
                                        })
                                    ]
                                }),
                                t && (0, j.jsx)(`div`, {
                                    style: {
                                        height: 3,
                                        borderRadius: 2,
                                        background: `rgba(255,255,255,0.1)`,
                                        marginTop: 5
                                    },
                                    children: (0, j.jsx)(`div`, {
                                        style: {
                                            width: `${t.max_supply > 0 ? t.minted / t.max_supply * 100 : 0}%`,
                                            height: `100%`,
                                            borderRadius: 2,
                                            background: o ? `#ee6655` : s
                                        }
                                    })
                                }),
                                (0, j.jsx)(`p`, {
                                    style: {
                                        fontFamily: `'IM Fell English', cursive`,
                                        fontSize: 12,
                                        color: e.seedBound ? `rgba(238,221,136,0.75)` : `rgba(255,255,255,0.55)`,
                                        fontStyle: `normal`,
                                        margin: `8px 0 0`,
                                        lineHeight: 1.35
                                    },
                                    children: e.condition
                                }),
                                e.seedBound && (0, j.jsx)(`p`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1,
                                        color: `rgba(238,221,136,0.45)`,
                                        margin: `6px 0 0`
                                    },
                                    children: `⚠ BOUND TO A CURSED SEED`
                                }),
                                e.eventOnly && (0, j.jsx)(`p`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1,
                                        color: `rgba(170,102,238,0.65)`,
                                        margin: `6px 0 0`
                                    },
                                    children: `EVENT TROPHY`
                                }),
                                e.hidden && (0, j.jsx)(`p`, {
                                    style: {
                                        fontFamily: `'Cinzel', serif`,
                                        fontSize: 9,
                                        letterSpacing: 1,
                                        color: `rgba(238,85,102,0.6)`,
                                        margin: `6px 0 0`
                                    },
                                    children: `1 COPY. EVER.`
                                })
                            ]
                        })
                    ]
                }, e.key);
            })
        });
    }
    function Qe({ onClose: e }) {
        let { address: t } = o(), [n, r] = (0, A.useState)([]), [i, a] = (0, A.useState)([]);
        return (0, A.useEffect)(()=>{
            xe().then(r), t ? ve(t).then(a) : a([]);
        }, [
            t
        ]), (0, j.jsx)(`div`, {
            style: tt,
            onClick: e,
            children: (0, j.jsxs)(`div`, {
                style: nt,
                onClick: (e)=>e.stopPropagation(),
                children: [
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            justifyContent: `space-between`,
                            alignItems: `center`,
                            marginBottom: 6
                        },
                        children: [
                            (0, j.jsx)(`h1`, {
                                style: {
                                    fontFamily: `'Pirata One', cursive`,
                                    fontSize: 26,
                                    color: `#d4a531`,
                                    letterSpacing: 2,
                                    margin: 0
                                },
                                children: `⚓ NFT Relics`
                            }),
                            (0, j.jsx)(`button`, {
                                onClick: e,
                                style: rt,
                                children: `✕`
                            })
                        ]
                    }),
                    (0, j.jsxs)(`p`, {
                        style: {
                            fontFamily: `'IM Fell English', cursive`,
                            fontSize: 13,
                            color: `rgba(255,255,255,0.5)`,
                            margin: `0 0 20px`
                        },
                        children: [
                            `Earn in-game → `,
                            (0, j.jsx)(`strong`, {
                                style: {
                                    color: `rgba(238,200,80,0.9)`,
                                    fontWeight: 400
                                },
                                children: `PENDING`
                            }),
                            ` mint → `,
                            (0, j.jsx)(`strong`, {
                                style: {
                                    color: `rgba(136,238,187,0.9)`,
                                    fontWeight: 400
                                },
                                children: `MINTED`
                            }),
                            ` on Starknet. Limited supply.`
                        ]
                    }),
                    D() && Xe.length > 0 && (0, j.jsxs)(j.Fragment, {
                        children: [
                            (0, j.jsx)(`h2`, {
                                style: $e,
                                children: `The Binding`
                            }),
                            (0, j.jsx)(`p`, {
                                style: et,
                                children: `Duo tournament sealed. Mark for every captain — Brother Eli to nexonik, Lil Duckie to zyro.`
                            }),
                            (0, j.jsx)(Ze, {
                                nfts: Xe,
                                supply: n,
                                claims: i
                            })
                        ]
                    }),
                    (0, j.jsx)(`h2`, {
                        style: {
                            ...$e,
                            marginTop: D() ? 28 : 0
                        },
                        children: `Tideborn — Season 1`
                    }),
                    (0, j.jsx)(`p`, {
                        style: et,
                        children: `A new tide. Fresh conditions. The Crown waits for one captain.`
                    }),
                    (0, j.jsx)(Ze, {
                        nfts: Oe,
                        supply: n,
                        claims: i
                    }),
                    (0, j.jsx)(`h2`, {
                        style: {
                            ...$e,
                            marginTop: 28
                        },
                        children: `Genesis`
                    }),
                    (0, j.jsx)(`p`, {
                        style: et,
                        children: `The original relics. Some still haunt cursed seeds.`
                    }),
                    (0, j.jsx)(Ze, {
                        nfts: ke,
                        supply: n,
                        claims: i
                    }),
                    (0, j.jsx)(`p`, {
                        style: {
                            fontFamily: `'IM Fell English', cursive`,
                            fontSize: 12,
                            color: `rgba(255,255,255,0.35)`,
                            marginTop: 16,
                            textAlign: `center`
                        },
                        children: `Connect your Cartridge wallet before playing — NFTs are granted to the wallet that earned them.`
                    })
                ]
            })
        });
    }
    var $e = {
        fontFamily: `'Pirata One', cursive`,
        fontSize: 20,
        color: `#88c8ee`,
        letterSpacing: 1,
        margin: `0 0 4px`
    }, et = {
        fontFamily: `'IM Fell English', cursive`,
        fontSize: 12,
        color: `rgba(255,255,255,0.4)`,
        margin: `0 0 12px`
    }, tt = {
        position: `fixed`,
        inset: 0,
        zIndex: 1e3,
        background: `rgba(3,6,12,0.85)`,
        backdropFilter: `blur(4px)`,
        display: `flex`,
        alignItems: `flex-start`,
        justifyContent: `center`,
        overflowY: `auto`,
        padding: `24px 12px calc(24px + env(safe-area-inset-bottom))`
    }, nt = {
        width: `100%`,
        maxWidth: 860,
        background: `linear-gradient(160deg, #0a0e16, #05080f)`,
        border: `1px solid rgba(200,160,48,0.35)`,
        borderRadius: 16,
        padding: `20px 18px`
    }, rt = {
        width: 34,
        height: 34,
        borderRadius: 8,
        border: `1px solid rgba(200,160,48,0.5)`,
        background: `rgba(200,160,48,0.1)`,
        color: `#eedd88`,
        fontSize: 15,
        cursor: `pointer`
    }, it = (e)=>`/ships/${e}.jpg?v=3`;
    function at({ onClose: e }) {
        let [t, n] = (0, A.useState)(ae());
        return (0, j.jsx)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            onClick: e,
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 300,
                background: `rgba(3,6,12,0.88)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 16
            },
            children: (0, j.jsxs)(a.div, {
                initial: {
                    scale: .94,
                    y: 12
                },
                animate: {
                    scale: 1,
                    y: 0
                },
                onClick: (e)=>e.stopPropagation(),
                style: {
                    width: `100%`,
                    maxWidth: 560,
                    maxHeight: `86vh`,
                    overflowY: `auto`,
                    borderRadius: 18,
                    border: `2px solid rgba(200,160,48,0.45)`,
                    background: `linear-gradient(160deg, rgba(24,18,6,0.98), rgba(8,12,20,0.98))`,
                    padding: `22px 20px calc(20px + env(safe-area-inset-bottom))`
                },
                children: [
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `space-between`,
                            marginBottom: 6
                        },
                        children: [
                            (0, j.jsxs)(`div`, {
                                style: {
                                    fontFamily: `'Pirata One', cursive`,
                                    fontSize: 28,
                                    color: `#d4a531`,
                                    letterSpacing: 3
                                },
                                children: [
                                    (0, j.jsx)(b, {
                                        name: `ship`,
                                        size: 30,
                                        style: {
                                            marginRight: 10
                                        }
                                    }),
                                    `SHIPYARD`
                                ]
                            }),
                            (0, j.jsx)(`button`, {
                                onClick: e,
                                style: {
                                    background: `none`,
                                    border: `none`,
                                    color: `rgba(255,255,255,0.5)`,
                                    fontSize: 22,
                                    cursor: `pointer`
                                },
                                children: `✕`
                            })
                        ]
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 12,
                            color: `rgba(136,221,255,0.75)`,
                            letterSpacing: 2,
                            marginBottom: 16
                        },
                        children: `CHOOSE YOUR VESSEL · daily tournament always uses The Wanderer`
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 10
                        },
                        children: de.map((e)=>{
                            let r = te(e.id), i = t === e.id;
                            return (0, j.jsxs)(`div`, {
                                onClick: ()=>{
                                    r && (T(e.id), n(e.id));
                                },
                                style: {
                                    padding: 0,
                                    borderRadius: 12,
                                    cursor: r ? `pointer` : `default`,
                                    overflow: `hidden`,
                                    border: i ? `2px solid rgba(238,221,68,0.85)` : r ? `1px solid rgba(200,160,48,0.4)` : `1px solid rgba(255,255,255,0.08)`,
                                    background: i ? `rgba(238,221,68,0.12)` : r ? `rgba(200,160,48,0.06)` : `rgba(255,255,255,0.02)`,
                                    opacity: r ? 1 : .55,
                                    display: `flex`,
                                    alignItems: `stretch`
                                },
                                children: [
                                    (0, j.jsx)(`img`, {
                                        src: it(e.id),
                                        alt: ``,
                                        style: {
                                            width: 88,
                                            height: 88,
                                            objectFit: `cover`,
                                            flexShrink: 0,
                                            filter: r ? `none` : `grayscale(0.85) brightness(0.55)`,
                                            borderRight: i ? `1px solid rgba(238,221,68,0.4)` : `1px solid rgba(200,160,48,0.2)`
                                        }
                                    }),
                                    (0, j.jsxs)(`div`, {
                                        style: {
                                            padding: `12px 14px`,
                                            flex: 1,
                                            minWidth: 0
                                        },
                                        children: [
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    justifyContent: `space-between`,
                                                    gap: 8
                                                },
                                                children: [
                                                    (0, j.jsxs)(`div`, {
                                                        style: {
                                                            fontFamily: `'Pirata One', cursive`,
                                                            fontSize: 19,
                                                            color: r ? `#eedd88` : `rgba(255,255,255,0.5)`,
                                                            letterSpacing: 1
                                                        },
                                                        children: [
                                                            r ? `` : `🔒 `,
                                                            e.name
                                                        ]
                                                    }),
                                                    i && (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontFamily: `'Cinzel', serif`,
                                                            fontSize: 11,
                                                            letterSpacing: 2,
                                                            color: `#eedd44`,
                                                            flexShrink: 0
                                                        },
                                                        children: `★ SELECTED`
                                                    })
                                                ]
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    fontSize: 13,
                                                    color: `rgba(255,255,255,0.6)`,
                                                    fontStyle: `italic`,
                                                    margin: `2px 0 8px`
                                                },
                                                children: e.tagline
                                            }),
                                            r ? (0, j.jsxs)(`div`, {
                                                style: {
                                                    display: `flex`,
                                                    flexWrap: `wrap`,
                                                    gap: `4px 14px`
                                                },
                                                children: [
                                                    e.perks.map((e)=>(0, j.jsxs)(`span`, {
                                                            style: {
                                                                fontSize: 11.5,
                                                                color: `#66cc88`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: [
                                                                `+ `,
                                                                e
                                                            ]
                                                        }, e)),
                                                    e.drawbacks.map((e)=>(0, j.jsxs)(`span`, {
                                                            style: {
                                                                fontSize: 11.5,
                                                                color: `#ee6655`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: [
                                                                `− `,
                                                                e
                                                            ]
                                                        }, e))
                                                ]
                                            }) : (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 11.5,
                                                    color: `rgba(238,221,68,0.7)`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    letterSpacing: 1
                                                },
                                                children: e.unlockLabel
                                            })
                                        ]
                                    })
                                ]
                            }, e.id);
                        })
                    })
                ]
            })
        });
    }
    var ot = (e)=>`/ships/${e}.jpg?v=3`;
    function st({ offers: e, onPick: t }) {
        let [n, i] = (0, A.useState)(null), o = (e)=>{
            n || (i(e), setTimeout(()=>t(e.id), 1500));
        };
        return (0, j.jsx)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 280,
                background: `rgba(3,6,12,0.92)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 16
            },
            children: (0, j.jsx)(r, {
                mode: `wait`,
                children: n ? (0, j.jsxs)(a.div, {
                    initial: {
                        opacity: 0,
                        scale: .92
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: .35
                    },
                    style: {
                        width: `100%`,
                        maxWidth: 420,
                        textAlign: `center`,
                        display: `flex`,
                        flexDirection: `column`,
                        alignItems: `center`,
                        gap: 16
                    },
                    children: [
                        (0, j.jsx)(a.img, {
                            src: ot(n.id),
                            alt: ``,
                            initial: {
                                y: 16,
                                opacity: .6
                            },
                            animate: {
                                y: 0,
                                opacity: 1
                            },
                            transition: {
                                duration: .6
                            },
                            style: {
                                width: 200,
                                height: 200,
                                objectFit: `cover`,
                                borderRadius: 16,
                                border: `2px solid rgba(200,160,48,0.65)`,
                                boxShadow: `0 0 40px rgba(200,160,48,0.35)`
                            }
                        }),
                        (0, j.jsx)(`div`, {
                            style: {
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 12,
                                letterSpacing: 3,
                                color: `rgba(200,160,48,0.7)`
                            },
                            children: `CASTING OFF`
                        }),
                        (0, j.jsx)(`div`, {
                            style: {
                                fontFamily: `'Pirata One', cursive`,
                                fontSize: 32,
                                color: `#eedd88`,
                                letterSpacing: 2
                            },
                            children: n.name
                        }),
                        (0, j.jsx)(`div`, {
                            style: {
                                fontFamily: `'IM Fell English', cursive`,
                                fontSize: 15,
                                color: `rgba(255,255,255,0.55)`,
                                fontStyle: `italic`,
                                maxWidth: 320
                            },
                            children: n.tagline
                        })
                    ]
                }, `embark`) : (0, j.jsxs)(a.div, {
                    initial: {
                        scale: .94,
                        y: 12
                    },
                    animate: {
                        scale: 1,
                        y: 0
                    },
                    exit: {
                        opacity: 0,
                        scale: .96
                    },
                    style: {
                        width: `100%`,
                        maxWidth: 560,
                        borderRadius: 16,
                        border: `2px solid rgba(200,160,48,0.45)`,
                        background: `linear-gradient(160deg, rgba(24,18,6,0.98), rgba(8,12,20,0.98))`,
                        padding: `22px 18px`
                    },
                    children: [
                        (0, j.jsxs)(`div`, {
                            style: {
                                fontFamily: `'Pirata One', cursive`,
                                fontSize: 26,
                                color: `#d4a531`,
                                letterSpacing: 2,
                                textAlign: `center`,
                                marginBottom: 4
                            },
                            children: [
                                (0, j.jsx)(b, {
                                    name: `ship`,
                                    size: 26,
                                    style: {
                                        marginRight: 8
                                    }
                                }),
                                `CHOOSE YOUR VESSEL`
                            ]
                        }),
                        (0, j.jsx)(`div`, {
                            style: {
                                fontFamily: `'Cinzel', serif`,
                                fontSize: 11,
                                color: `rgba(255,255,255,0.45)`,
                                letterSpacing: 2,
                                textAlign: `center`,
                                marginBottom: 16
                            },
                            children: `THREE DRAWN · PICK ONE FOR THIS VOYAGE`
                        }),
                        (0, j.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 10
                            },
                            children: e.map((e)=>(0, j.jsxs)(a.button, {
                                    whileHover: {
                                        scale: 1.02
                                    },
                                    whileTap: {
                                        scale: .98
                                    },
                                    onClick: ()=>o(e),
                                    style: {
                                        textAlign: `left`,
                                        padding: 0,
                                        borderRadius: 12,
                                        cursor: `pointer`,
                                        border: `1px solid rgba(200,160,48,0.4)`,
                                        background: `rgba(200,160,48,0.07)`,
                                        color: `inherit`,
                                        overflow: `hidden`,
                                        display: `flex`,
                                        alignItems: `stretch`
                                    },
                                    children: [
                                        (0, j.jsx)(`img`, {
                                            src: ot(e.id),
                                            alt: ``,
                                            style: {
                                                width: 96,
                                                height: 96,
                                                objectFit: `cover`,
                                                flexShrink: 0,
                                                borderRight: `1px solid rgba(200,160,48,0.25)`
                                            }
                                        }),
                                        (0, j.jsxs)(`div`, {
                                            style: {
                                                padding: `12px 14px`,
                                                flex: 1,
                                                minWidth: 0
                                            },
                                            children: [
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontFamily: `'Pirata One', cursive`,
                                                        fontSize: 18,
                                                        color: `#eedd88`,
                                                        letterSpacing: 1
                                                    },
                                                    children: e.name
                                                }),
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontFamily: `'IM Fell English', cursive`,
                                                        fontSize: 13,
                                                        color: `rgba(255,255,255,0.55)`,
                                                        fontStyle: `italic`,
                                                        margin: `2px 0 8px`
                                                    },
                                                    children: e.tagline
                                                }),
                                                (0, j.jsxs)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        flexWrap: `wrap`,
                                                        gap: `4px 12px`
                                                    },
                                                    children: [
                                                        e.perks.map((e)=>(0, j.jsxs)(`span`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: `#66cc88`,
                                                                    fontFamily: `'Cinzel', serif`
                                                                },
                                                                children: [
                                                                    `+ `,
                                                                    e
                                                                ]
                                                            }, e)),
                                                        e.drawbacks.map((e)=>(0, j.jsxs)(`span`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: `#ee6655`,
                                                                    fontFamily: `'Cinzel', serif`
                                                                },
                                                                children: [
                                                                    `− `,
                                                                    e
                                                                ]
                                                            }, e))
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, e.id))
                        })
                    ]
                }, `draft`)
            })
        });
    }
    var ct = [
        {
            version: `1.5`,
            date: `December 2026`,
            headline: `Perfection pass`,
            sections: [
                {
                    title: `Fair Fog`,
                    items: [
                        `Free Sail with a harbor seed can now hide the map secret server-side — fog reveals only what you sailed.`,
                        `Daily stays classic. Crash resume re-asks the harbor for fog tiles.`
                    ]
                },
                {
                    title: `Adventure`,
                    items: [
                        `First session elevates Adventure on the home pier; HowToPlay separates Free Sail death from the Crown finish.`,
                        `Chronicle follows your connected wallet on this browser (still unranked).`,
                        `After the Drowned Crown: Myth Waters — Black Ledger, Tide Remembers, Myth Wake patrols.`
                    ]
                },
                {
                    title: `Polish`,
                    items: [
                        `Home layout tracks resize again — mobile / short height update when you rotate or dock.`,
                        `Binding is archive-only. Retreat stays above duel/event. Claim lands without a second ledger.`,
                        `Ops README points at CONTEXT.md, deploy.sh, and Fair Fog notes.`
                    ]
                }
            ]
        },
        {
            version: `1.4`,
            date: `December 2026`,
            headline: `Adventure Yard is live`,
            sections: [
                {
                    title: `Adventure`,
                    items: [
                        `The Yard is open — chart a pin, raise the ship, sail the deed, bring the haul home.`,
                        `Five seas: Dog Bay, Iron Roadstead, Siren Bank, Shadow Race, Ivory Gulf.`,
                        `Voyage streak pays when a sail comes home on a new calendar day. A local chronicle — not the ranked board.`
                    ]
                }
            ]
        },
        {
            version: `1.3`,
            date: `November 2026`,
            headline: `Sea Duels`,
            sections: [
                {
                    title: `Combat`,
                    items: [
                        `Pirates, Krakens, and the Hunter now fight turn-by-turn — Free Sail and Daily.`,
                        `Read their intent (Volley, Grapple…). Strike, Board/Lash, or Flee. Counters hit harder; BEST marks the reply.`,
                        `Duels are ranked — same harbor approve as before. Mobile UI tightened for the fight screen.`
                    ]
                }
            ]
        },
        {
            version: `1.2`,
            date: `October 2026`,
            headline: O.sealed ? `The Binding (sealed)` : `The Binding opens`,
            sections: [
                {
                    title: `Tournament`,
                    items: O.sealed ? [
                        `The Binding ran as a duo tournament — Cartridge wallet, one place per captain.`,
                        `Every registrant received The Binding Mark when inscriptions closed.`,
                        `Week of Daily → final Daily. Champion ${O.championUsername} · runner-up ${O.runnerUpUsername}. Brother Eli · Lil Duckie.`
                    ] : [
                        `JOIN THE BINDING — connect Cartridge, you’re in. One wallet, one place.`,
                        `Every registrant gets The Binding Mark when inscriptions close.`,
                        `Week of Daily: each day the duo takes max(you, partner). Top duo → final Daily. 1st Brother Eli · 2nd Lil Duckie.`
                    ]
                }
            ]
        },
        {
            version: `1.1.4`,
            date: `October 2026`,
            headline: `Clearer NFT claims`,
            sections: [
                {
                    title: `Relics`,
                    items: [
                        `Unlock screen: CLAIMED · MINT PENDING — not a vague “soon”.`,
                        `Relics panel shows PENDING vs MINTED #token for your wallet.`
                    ]
                }
            ]
        },
        {
            version: `1.1.3`,
            date: `October 2026`,
            headline: `Smoother decks & louder relics`,
            sections: [
                {
                    title: `Surface`,
                    items: [
                        `Notch-safe top bar and mobile drawers.`,
                        `NFT unlock plays a relic sting; scene/Hunter overlays are leaner on mobile.`
                    ]
                }
            ]
        },
        {
            version: `1.1.2`,
            date: `October 2026`,
            headline: `First voyage, clearer wreck`,
            sections: [
                {
                    title: `First session`,
                    items: [
                        `Shorter onboard tips — one line each, only when you need them.`,
                        `Shipwreck screen: one big next step (Sail Again or Daily). Details tucked under a toggle.`
                    ]
                }
            ]
        },
        {
            version: `1.1.1`,
            date: `October 2026`,
            headline: `Menace & clearer upgrades`,
            sections: [
                {
                    title: `The Hunter`,
                    items: [
                        `Spawns earlier (turn 10 / 7 / 5 by zone) and starts already on your trail.`,
                        `Awareness builds faster; STALKING at 35%, ENRAGED at 65%.`
                    ]
                },
                {
                    title: `Upgrades`,
                    items: [
                        `Storm Rider: stormed tiles glow teal — surf feedback on the map.`,
                        `Swift Sails: louder escape button + READY / USED in the equipped list.`
                    ]
                }
            ]
        },
        {
            version: `1.1`,
            date: `October 2026`,
            headline: `Ships, honesty & clearer seas`,
            sections: [
                {
                    title: `Balance`,
                    items: [
                        `Fleeing a danger now pushes the storm back by 3.`,
                        `Below 8 hull, risky choices no longer build your danger streak.`,
                        `Combat hits harder mid-map (×1.15) and far north (×1.3).`
                    ]
                },
                {
                    title: `Honesty`,
                    items: [
                        `Berserker now truly takes ×2 damage from all sources — and weapon upgrades keep your doubled Power.`,
                        `Swift Sails is one escape per run (as the button already said).`,
                        `Ports offer 4 special abilities on dock — same as after a reroll.`
                    ]
                },
                {
                    title: `Special abilities`,
                    items: [
                        `Treasure Hunter costs 60g; storm surges are +15% more frequent.`,
                        `Cursed Greed: at 400g+ pirates hit harder; Hunter aggro and frenzy thresholds match the corruption ladder.`
                    ]
                },
                {
                    title: `Vision`,
                    items: [
                        `Navigation and Cracked Spyglass now stack (cap 4).`,
                        `Kraken blindness recovers 1 vision every 5 turns.`,
                        `Cursed gold still costs permanent −1 vision.`
                    ]
                },
                {
                    title: `The Hunter`,
                    items: [
                        `Map banner shows mode, distance, and estimated hit damage.`,
                        `Hunter tile badge no longer truncates (TRK / STK / SRC / ENR).`,
                        `Sail controls and log stay on-screen — Hunter banner overlays the map instead of pushing the layout.`
                    ]
                },
                {
                    title: `Ships`,
                    items: [
                        `Ship badge on the HUD — always know your vessel.`,
                        `The Wanderer — Steady Hand: +50 pts the first time you hit ×3 streak.`,
                        `The Merchant — 1 free port reroll each docking.`,
                        `The Specter — always see the Hunter’s next step; fades better while it searches.`,
                        `The Breakwater — softer storm damage; full-speed reefs deal no scrape.`,
                        `The Corsair (new) — unlock via Daredevil. +1 Power, −3 hull, +20 score per pirate win.`,
                        `Free runs: with 2+ ships unlocked, PLAY drafts 3 — pick 1 for that voyage.`,
                        `Daily Challenge still forces The Wanderer.`
                    ]
                },
                {
                    title: `Fair play`,
                    items: [
                        `Port actions only work in port — illegal at-sea logs are rejected on replay.`
                    ]
                }
            ]
        }
    ];
    function lt({ onClose: e }) {
        let t = typeof window < `u` && window.innerWidth < 768, n = D() ? ct : ct.filter((e)=>e.version !== `1.2`);
        return (0, j.jsx)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            onClick: e,
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 300,
                background: `rgba(3,6,12,0.88)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 16
            },
            children: (0, j.jsxs)(a.div, {
                initial: {
                    scale: .94,
                    y: 12
                },
                animate: {
                    scale: 1,
                    y: 0
                },
                onClick: (e)=>e.stopPropagation(),
                style: {
                    width: `100%`,
                    maxWidth: 560,
                    maxHeight: `86vh`,
                    overflowY: `auto`,
                    borderRadius: 18,
                    border: `2px solid rgba(200,160,48,0.45)`,
                    background: `linear-gradient(160deg, rgba(24,18,6,0.98), rgba(8,12,20,0.98))`,
                    padding: `22px 20px calc(20px + env(safe-area-inset-bottom))`
                },
                children: [
                    (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            justifyContent: `space-between`,
                            marginBottom: 6
                        },
                        children: [
                            (0, j.jsxs)(`div`, {
                                style: {
                                    fontFamily: `'Pirata One', cursive`,
                                    fontSize: t ? 24 : 28,
                                    color: `#d4a531`,
                                    letterSpacing: 3
                                },
                                children: [
                                    (0, j.jsx)(b, {
                                        name: `star`,
                                        size: t ? 26 : 30,
                                        style: {
                                            marginRight: 10
                                        }
                                    }),
                                    `PATCH NOTES`
                                ]
                            }),
                            (0, j.jsx)(`button`, {
                                onClick: e,
                                style: {
                                    background: `none`,
                                    border: `none`,
                                    color: `rgba(255,255,255,0.5)`,
                                    fontSize: 22,
                                    cursor: `pointer`
                                },
                                children: `✕`
                            })
                        ]
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            fontFamily: `'Cinzel', serif`,
                            fontSize: 12,
                            color: `rgba(136,221,255,0.75)`,
                            letterSpacing: 2,
                            marginBottom: 18
                        },
                        children: `WHAT'S NEW ON THE TIDE`
                    }),
                    (0, j.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 22
                        },
                        children: n.map((e)=>(0, j.jsxs)(`div`, {
                                children: [
                                    (0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            alignItems: `baseline`,
                                            justifyContent: `space-between`,
                                            gap: 12,
                                            marginBottom: 4,
                                            flexWrap: `wrap`
                                        },
                                        children: [
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    fontFamily: `'Pirata One', cursive`,
                                                    fontSize: 20,
                                                    color: `#eedd88`,
                                                    letterSpacing: 1
                                                },
                                                children: [
                                                    `v`,
                                                    e.version
                                                ]
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'Cinzel', serif`,
                                                    fontSize: 11,
                                                    color: `rgba(200,160,48,0.7)`,
                                                    letterSpacing: 2
                                                },
                                                children: e.date
                                            })
                                        ]
                                    }),
                                    (0, j.jsx)(`div`, {
                                        style: {
                                            fontFamily: `'IM Fell English', cursive`,
                                            fontSize: 15,
                                            color: `rgba(255,255,255,0.65)`,
                                            fontStyle: `italic`,
                                            marginBottom: 14
                                        },
                                        children: e.headline
                                    }),
                                    e.sections.map((e)=>(0, j.jsxs)(`div`, {
                                            style: {
                                                marginBottom: 14
                                            },
                                            children: [
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontFamily: `'Cinzel', serif`,
                                                        fontSize: 12,
                                                        letterSpacing: 3,
                                                        color: `#c8a030`,
                                                        marginBottom: 8,
                                                        paddingBottom: 6,
                                                        borderBottom: `1px solid rgba(200,160,48,0.2)`
                                                    },
                                                    children: e.title.toUpperCase()
                                                }),
                                                (0, j.jsx)(`ul`, {
                                                    style: {
                                                        margin: 0,
                                                        paddingLeft: 18,
                                                        display: `flex`,
                                                        flexDirection: `column`,
                                                        gap: 6
                                                    },
                                                    children: e.items.map((e)=>(0, j.jsx)(`li`, {
                                                            style: {
                                                                fontFamily: `'IM Fell English', cursive`,
                                                                fontSize: 14.5,
                                                                color: `rgba(255,255,255,0.72)`,
                                                                lineHeight: 1.45
                                                            },
                                                            children: e
                                                        }, e))
                                                })
                                            ]
                                        }, e.title))
                                ]
                            }, e.version))
                    })
                ]
            })
        });
    }
    var ut = [
        `#FFD700`,
        `#C0C0C0`,
        `#CD7F32`
    ], dt = (e)=>e === 0 ? (0, j.jsx)(b, {
            name: `crown`,
            size: 18
        }) : e === 2 ? (0, j.jsx)(b, {
            name: `skull`,
            size: 16
        }) : `⚔️`;
    function ft(e) {
        try {
            return `0x` + BigInt(e).toString(16);
        } catch  {
            return e.toLowerCase();
        }
    }
    var N = window.innerWidth < 768;
    function pt({ onClose: e }) {
        let { address: t } = o(), [n, r] = (0, A.useState)(`daily`), [i, s] = (0, A.useState)([]), [c, l] = (0, A.useState)([]), [u, d] = (0, A.useState)(!0), [f, p] = (0, A.useState)(null), [h, g] = (0, A.useState)(null), [_, v] = (0, A.useState)(null);
        (0, A.useEffect)(()=>{
            let e = !1, t = new Date().toISOString().slice(0, 10);
            return d(!0), Promise.all([
                Ee().catch(()=>[]),
                be(t).catch(()=>[])
            ]).then(([t, n])=>{
                e || (s(t ?? []), l(n ?? []));
            }).finally(()=>{
                e || d(!1);
            }), ()=>{
                e = !0;
            };
        }, []);
        let y = (e)=>`${e.slice(0, 6)}...${e.slice(-4)}`, x = (e)=>new Date(e).toLocaleDateString(`en-GB`, {
                day: `2-digit`,
                month: `short`
            }), S = (e)=>!!(ee(e.date) || t && ft(t) === ft(e.wallet_address)), te = async (e, t, n)=>{
            v(null), g(e);
            let r = await Se(t);
            if (g(null), !r.ok) {
                v(r.reason === `seed_blind` ? `Daily still blind until 00:00 UTC` : `Replay unavailable`);
                return;
            }
            p({
                seed: r.seed,
                shipId: r.ship_id,
                actions: r.actions,
                label: r.username ? `${n} · ${r.username}` : n,
                finalScore: r.final_score
            });
        };
        return (0, j.jsxs)(a.div, {
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            style: {
                position: `fixed`,
                inset: 0,
                background: `rgba(0,0,0,0.95)`,
                zIndex: 50,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                padding: 24,
                fontFamily: `'Pirata One', cursive`
            },
            onClick: e,
            children: [
                (0, j.jsxs)(a.div, {
                    initial: {
                        scale: .95,
                        opacity: 0
                    },
                    animate: {
                        scale: 1,
                        opacity: 1
                    },
                    onClick: (e)=>e.stopPropagation(),
                    style: {
                        background: `linear-gradient(135deg, #0a1422 0%, #060e18 100%)`,
                        border: `1px solid rgba(200,160,48,0.3)`,
                        borderRadius: 20,
                        padding: 36,
                        maxWidth: 700,
                        width: `100%`,
                        maxHeight: `85vh`,
                        overflowY: `auto`
                    },
                    children: [
                        (0, j.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                justifyContent: `space-between`,
                                alignItems: `center`,
                                marginBottom: 28
                            },
                            children: [
                                (0, j.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 12
                                    },
                                    children: [
                                        (0, j.jsx)(`img`, {
                                            src: m,
                                            style: {
                                                width: 36,
                                                height: 36,
                                                objectFit: `contain`
                                            }
                                        }),
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontSize: 26,
                                                color: `#c8a030`,
                                                letterSpacing: 6
                                            },
                                            children: `LEADERBOARD`
                                        })
                                    ]
                                }),
                                (0, j.jsx)(`button`, {
                                    onClick: e,
                                    style: {
                                        background: `transparent`,
                                        border: `1px solid rgba(255,255,255,0.15)`,
                                        color: `rgba(255,255,255,0.4)`,
                                        fontSize: 14,
                                        cursor: `pointer`,
                                        borderRadius: 8,
                                        padding: `6px 14px`,
                                        fontFamily: `'Pirata One', cursive`
                                    },
                                    children: `✕ CLOSE`
                                })
                            ]
                        }),
                        (0, j.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                gap: 8,
                                marginBottom: 24
                            },
                            children: [
                                `daily`,
                                `all`
                            ].map((e)=>(0, j.jsx)(`button`, {
                                    onClick: ()=>r(e),
                                    style: {
                                        flex: 1,
                                        padding: `10px 0`,
                                        borderRadius: 10,
                                        border: `1px solid ${n === e ? `rgba(200,160,48,0.6)` : `rgba(255,255,255,0.1)`}`,
                                        background: n === e ? `rgba(200,160,48,0.12)` : `transparent`,
                                        color: n === e ? `#c8a030` : `rgba(255,255,255,0.35)`,
                                        fontSize: 13,
                                        letterSpacing: 3,
                                        cursor: `pointer`,
                                        fontFamily: `'Pirata One', cursive`
                                    },
                                    children: e === `daily` ? `☀ DAILY` : (0, j.jsxs)(j.Fragment, {
                                        children: [
                                            (0, j.jsx)(b, {
                                                name: `anchor`,
                                                size: 14,
                                                style: {
                                                    marginRight: 5
                                                }
                                            }),
                                            `ALL TIME`
                                        ]
                                    })
                                }, e))
                        }),
                        _ && (0, j.jsx)(`div`, {
                            style: {
                                marginBottom: 12,
                                fontSize: 12,
                                color: `rgba(238,120,100,0.9)`,
                                fontFamily: `'Cinzel', serif`,
                                letterSpacing: 1,
                                textAlign: `center`
                            },
                            children: _
                        }),
                        u ? (0, j.jsx)(`div`, {
                            style: {
                                textAlign: `center`,
                                padding: 40,
                                color: `rgba(255,255,255,0.3)`,
                                fontFamily: `'Cinzel', serif`,
                                letterSpacing: 4
                            },
                            children: `LOADING...`
                        }) : n === `daily` && c.length === 0 ? (0, j.jsx)(`div`, {
                            style: {
                                textAlign: `center`,
                                padding: 40,
                                color: `rgba(255,255,255,0.3)`,
                                fontFamily: `'Cinzel', serif`,
                                letterSpacing: 4
                            },
                            children: `NO DAILY SCORES YET TODAY`
                        }) : n === `all` && i.length === 0 ? (0, j.jsx)(`div`, {
                            style: {
                                textAlign: `center`,
                                padding: 40,
                                color: `rgba(255,255,255,0.3)`,
                                fontFamily: `'Cinzel', serif`,
                                letterSpacing: 4
                            },
                            children: `NO SCORES YET — BE THE FIRST!`
                        }) : n === `daily` ? (0, j.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 8
                            },
                            children: c.map((e, n)=>(0, j.jsxs)(a.div, {
                                    initial: {
                                        opacity: 0,
                                        x: -20
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        delay: n * .05
                                    },
                                    style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 16,
                                        background: n < 3 ? `rgba(200,160,48,${.08 - n * .02})` : `rgba(255,255,255,0.02)`,
                                        border: `1px solid ${n < 3 ? ut[n] + `44` : `rgba(255,255,255,0.06)`}`,
                                        borderRadius: 12,
                                        padding: N ? `10px 12px` : `14px 18px`
                                    },
                                    children: [
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                width: 32,
                                                textAlign: `center`,
                                                fontSize: n < 3 ? 22 : 15,
                                                color: n < 3 ? ut[n] : `rgba(255,255,255,0.25)`
                                            },
                                            children: n < 3 ? dt(n) : `#${n + 1}`
                                        }),
                                        (0, j.jsxs)(`div`, {
                                            style: {
                                                flex: 1,
                                                minWidth: 0
                                            },
                                            children: [
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        fontSize: N ? 13 : 15,
                                                        color: n < 3 ? ut[n] : `#e8e0d0`
                                                    },
                                                    children: e.username ?? y(e.wallet_address)
                                                }),
                                                (0, j.jsxs)(`div`, {
                                                    style: {
                                                        fontSize: N ? 11 : 12,
                                                        color: `rgba(255,255,255,0.4)`,
                                                        fontFamily: `'Cinzel', serif`,
                                                        marginTop: 2
                                                    },
                                                    children: [
                                                        `☀ Daily · `,
                                                        e.seed != null && ee(e.date) ? `Seed ${e.seed} · ` : `Blind map · `,
                                                        x(e.submitted_at)
                                                    ]
                                                })
                                            ]
                                        }),
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontSize: N ? 18 : 22,
                                                fontWeight: 700,
                                                color: n < 3 ? ut[n] : `#eedd44`,
                                                fontFamily: `'Cinzel', serif`
                                            },
                                            children: e.score.toLocaleString()
                                        }),
                                        S(e) && (0, j.jsx)(`button`, {
                                            type: `button`,
                                            disabled: h === e.id,
                                            onClick: ()=>te(e.id, {
                                                    wallet_address: e.wallet_address,
                                                    viewer_wallet: t ?? void 0,
                                                    date: e.date
                                                }, `Daily`),
                                            style: {
                                                padding: `6px 10px`,
                                                borderRadius: 8,
                                                cursor: h === e.id ? `wait` : `pointer`,
                                                border: `1px solid rgba(136,221,255,0.35)`,
                                                background: `rgba(20,40,60,0.5)`,
                                                color: `#88ddff`,
                                                fontSize: 11,
                                                letterSpacing: 1,
                                                fontFamily: `'Pirata One', cursive`,
                                                flexShrink: 0
                                            },
                                            children: h === e.id ? `…` : `WATCH`
                                        })
                                    ]
                                }, e.id))
                        }) : (0, j.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 8
                            },
                            children: i.map((e, n)=>(0, j.jsxs)(a.div, {
                                    initial: {
                                        opacity: 0,
                                        x: -20
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    },
                                    transition: {
                                        delay: n * .05
                                    },
                                    style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 16,
                                        background: n < 3 ? `rgba(200,160,48,${.08 - n * .02})` : `rgba(255,255,255,0.02)`,
                                        border: `1px solid ${n < 3 ? ut[n] + `44` : `rgba(255,255,255,0.06)`}`,
                                        borderRadius: 12,
                                        padding: N ? `10px 12px` : `14px 18px`
                                    },
                                    children: [
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                width: 32,
                                                textAlign: `center`,
                                                fontSize: n < 3 ? 22 : 15,
                                                color: n < 3 ? ut[n] : `rgba(255,255,255,0.25)`
                                            },
                                            children: n < 3 ? dt(n) : `#${n + 1}`
                                        }),
                                        (0, j.jsxs)(`div`, {
                                            style: {
                                                flex: 1,
                                                minWidth: 0
                                            },
                                            children: [
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 8
                                                    },
                                                    children: (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontSize: N ? 13 : 15,
                                                            color: n < 3 ? ut[n] : `#e8e0d0`
                                                        },
                                                        children: e.username ?? y(e.wallet_address)
                                                    })
                                                }),
                                                (0, j.jsxs)(`div`, {
                                                    style: {
                                                        fontSize: N ? 11 : 12,
                                                        color: `rgba(255,255,255,0.4)`,
                                                        fontFamily: `'Cinzel', serif`,
                                                        marginTop: 2
                                                    },
                                                    children: [
                                                        e.run_title || `Corsair`,
                                                        ` · T`,
                                                        e.turn,
                                                        ` · `,
                                                        x(e.created_at)
                                                    ]
                                                })
                                            ]
                                        }),
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontSize: N ? 18 : 22,
                                                fontWeight: 700,
                                                color: n < 3 ? ut[n] : `#eedd44`,
                                                fontFamily: `'Cinzel', serif`
                                            },
                                            children: e.score.toLocaleString()
                                        }),
                                        (0, j.jsx)(`button`, {
                                            type: `button`,
                                            disabled: h === e.id,
                                            onClick: ()=>te(e.id, {
                                                    wallet_address: e.wallet_address,
                                                    viewer_wallet: t ?? void 0,
                                                    seed: e.seed,
                                                    score: e.score
                                                }, e.run_title || `Corsair`),
                                            style: {
                                                padding: `6px 10px`,
                                                borderRadius: 8,
                                                cursor: h === e.id ? `wait` : `pointer`,
                                                border: `1px solid rgba(136,221,255,0.35)`,
                                                background: `rgba(20,40,60,0.5)`,
                                                color: `#88ddff`,
                                                fontSize: 11,
                                                letterSpacing: 1,
                                                fontFamily: `'Pirata One', cursive`,
                                                flexShrink: 0
                                            },
                                            children: h === e.id ? `…` : `WATCH`
                                        })
                                    ]
                                }, e.id))
                        })
                    ]
                }),
                f && (0, j.jsx)(`div`, {
                    onClick: (e)=>e.stopPropagation(),
                    children: (0, j.jsx)(le, {
                        payload: f,
                        isMobile: N,
                        onClose: ()=>p(null)
                    })
                })
            ]
        });
    }
    var mt = [
        {
            bg: `scenes/storm.jpg`
        },
        {
            bg: `scenes/kraken.jpg`
        },
        {
            bg: `scenes/island.jpg`
        },
        {
            bg: `scenes/treasure.jpg`
        },
        {
            bg: `scenes/pirate.jpg`
        }
    ];
    function ht({ onPlay: e, onResume: t, onAdventure: n }) {
        let [i, s] = (0, A.useState)(null), [c, f] = (0, A.useState)([]), m = (()=>{
            let e = new Date;
            return e.getUTCFullYear() === 2026 && e.getUTCMonth() === 8;
        })();
        (0, A.useEffect)(()=>{
            if (!m) return;
            Ce().then(f);
            let e = setInterval(()=>Ce().then(f), 12e4);
            return ()=>clearInterval(e);
        }, [
            m
        ]);
        let [_, ee] = (0, A.useState)(()=>oe()), [S, te] = (0, A.useState)(()=>typeof window < `u` && window.innerWidth < 768), [C, ne] = (0, A.useState)(()=>typeof window < `u` && window.innerHeight < 860);
        (0, A.useEffect)(()=>{
            let e = ()=>{
                te(window.innerWidth < 768), ne(window.innerHeight < 860);
            };
            return window.addEventListener(`resize`, e), ()=>window.removeEventListener(`resize`, e);
        }, []);
        let [re, ie] = (0, A.useState)(!1), [ae, ce] = (0, A.useState)(!1), [le, w] = (0, A.useState)(!1), [T, de] = (0, A.useState)(!1), [pe, E] = (0, A.useState)(!1), [me, he] = (0, A.useState)(!1), [ge, ve] = (0, A.useState)([]), [ye, xe] = (0, A.useState)(``);
        (0, A.useEffect)(()=>{
            be(new Date().toISOString().slice(0, 10)).then((e)=>ve(e.slice(0, 3))).catch(()=>ve([]));
        }, []), (0, A.useEffect)(()=>{
            let e = ()=>{
                let e = Date.now(), t = new Date(e), n = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + 1, 0, 0, 0), r = Math.max(0, n - e);
                xe(`${String(Math.floor(r / 36e5)).padStart(2, `0`)}:${String(Math.floor(r % 36e5 / 6e4)).padStart(2, `0`)}:${String(Math.floor(r % 6e4 / 1e3)).padStart(2, `0`)}`);
            };
            e();
            let t = setInterval(e, 1e3);
            return ()=>clearInterval(t);
        }, []);
        let [Se, Te] = (0, A.useState)(!1), [Ee, Oe] = (0, A.useState)(!1), [ke, Ae] = (0, A.useState)(!1), [je, Me] = (0, A.useState)(null), [Ne, Pe] = (0, A.useState)(0), [Fe, Ie] = (0, A.useState)(0), { address: k, username: Le, connecting: Re, connect: ze, disconnect: Be, openProfile: Ve } = o(), He = O.sealed;
        (0, A.useEffect)(()=>{
            if (!k) {
                Ie(0);
                return;
            }
            let e = !1;
            return we(k).then((t)=>{
                e || !t || (u(t), Ie(t.nftCount), Pe((e)=>e + 1));
            }), ()=>{
                e = !0;
            };
        }, [
            k
        ]);
        let M = async (t)=>{
            if (!k) return;
            Oe(!0), Ae(!1);
            let n = await De(k);
            if (Oe(!1), !n) {
                Ae(!0);
                return;
            }
            e(k, Le, n.seed, !1, n.seed_token, t);
        }, We = async ()=>{
            let t = ue();
            if (t.length >= 2) {
                Me(y(3));
                return;
            }
            if (!k) {
                e(null, `Captain`, Math.floor(Math.random() * 999999), !1, void 0, t[0]?.id);
                return;
            }
            await M(t[0]?.id);
        }, Ge = async (t)=>{
            if (Me(null), !k) {
                e(null, `Captain`, Math.floor(Math.random() * 999999), !1, void 0, t);
                return;
            }
            await M(t);
        };
        (0, A.useEffect)(()=>{
            if (!k) {
                ee(oe());
                return;
            }
            let e = !1;
            return _e(k, se()).then((t)=>{
                if (e) return;
                if (t) {
                    ee(!0);
                    return;
                }
                let n = d();
                if (n?.is_daily && n.wallet_address === k && n.actions.length > 0) {
                    ee(!0);
                    return;
                }
                oe() && x(), ee(!1);
            }), ()=>{
                e = !0;
            };
        }, [
            k
        ]), (0, A.useEffect)(()=>{
            let e = d();
            e && k && e.wallet_address === k ? s(e) : s(null);
        }, [
            k
        ]);
        let [Ke, qe] = (0, A.useState)(0);
        return (0, A.useEffect)(()=>{
            let e = setInterval(()=>qe((e)=>(e + 1) % mt.length), 4e3);
            return ()=>clearInterval(e);
        }, []), (0, j.jsxs)(`div`, {
            style: {
                height: `100vh`,
                width: `100vw`,
                background: `#060e18`,
                overflow: `hidden`,
                position: `relative`,
                fontFamily: `'Pirata One', cursive`
            },
            children: [
                mt.map((e, t)=>(0, j.jsx)(a.div, {
                        animate: {
                            opacity: +(t === Ke)
                        },
                        transition: {
                            duration: 1.5
                        },
                        style: {
                            position: `absolute`,
                            inset: 0,
                            backgroundImage: `url(/${e.bg})`,
                            backgroundSize: `cover`,
                            backgroundPosition: `center`
                        }
                    }, t)),
                (0, j.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        inset: 0,
                        background: `linear-gradient(to bottom, rgba(6,14,24,0.6) 0%, rgba(6,14,24,0.3) 40%, rgba(6,14,24,0.85) 100%)`
                    }
                }),
                (0, j.jsx)(`div`, {
                    style: {
                        position: `absolute`,
                        top: S ? 8 : 20,
                        right: S ? 8 : 24,
                        zIndex: 20
                    },
                    children: k ? (0, j.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10
                        },
                        children: [
                            (0, j.jsx)(`div`, {
                                onClick: ()=>Ve(),
                                style: {
                                    fontFamily: `'Cinzel', serif`,
                                    fontSize: S ? 9 : 11,
                                    color: `rgba(200,160,48,0.8)`,
                                    letterSpacing: S ? 1 : 2,
                                    border: `1px solid rgba(200,160,48,0.3)`,
                                    borderRadius: 8,
                                    padding: S ? `3px 8px` : `6px 14px`,
                                    cursor: `pointer`
                                },
                                children: Le ?? `${k.slice(0, 6)}...${k.slice(-4)}`
                            }),
                            (0, j.jsx)(`button`, {
                                onClick: Be,
                                style: {
                                    background: `transparent`,
                                    border: `1px solid rgba(255,255,255,0.1)`,
                                    color: `rgba(255,255,255,0.3)`,
                                    fontSize: S ? 9 : 11,
                                    cursor: `pointer`,
                                    borderRadius: 6,
                                    padding: S ? `3px 6px` : `6px 10px`,
                                    fontFamily: `'Cinzel', serif`
                                },
                                children: `DISCONNECT`
                            })
                        ]
                    }) : (0, j.jsx)(a.button, {
                        whileHover: {
                            scale: 1.05
                        },
                        onClick: ze,
                        disabled: Re,
                        style: {
                            padding: `8px 20px`,
                            borderRadius: 8,
                            border: `1px solid rgba(200,160,48,0.4)`,
                            background: `rgba(200,160,48,0.08)`,
                            color: `#c8a030`,
                            fontSize: 12,
                            letterSpacing: 3,
                            cursor: `pointer`,
                            fontFamily: `'Pirata One', cursive`
                        },
                        children: Re ? `CONNECTING...` : `CONNECT WALLET`
                    })
                }),
                (0, j.jsx)(`div`, {
                    style: {
                        position: `relative`,
                        zIndex: 10,
                        height: `100%`,
                        overflowY: `auto`,
                        WebkitOverflowScrolling: `touch`
                    },
                    children: (0, j.jsxs)(`div`, {
                        style: {
                            minHeight: `100%`,
                            boxSizing: `border-box`,
                            display: `flex`,
                            flexDirection: `column`,
                            alignItems: `center`,
                            justifyContent: S || C ? `flex-start` : `center`,
                            gap: S || C ? 10 : 16,
                            paddingTop: S ? 48 : C ? 36 : 28,
                            paddingBottom: S || C ? 28 : 36,
                            paddingLeft: 12,
                            paddingRight: 12
                        },
                        children: [
                            (0, j.jsx)(a.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .3
                                },
                                style: {
                                    flexShrink: 0,
                                    fontSize: S ? 52 : C ? 56 : 72,
                                    letterSpacing: S ? 10 : C ? 12 : 16,
                                    color: `#c8a030`,
                                    textShadow: `0 0 40px rgba(200,160,48,0.6), 0 2px 8px rgba(0,0,0,0.9)`,
                                    lineHeight: 1
                                },
                                children: `CORSAIR`
                            }),
                            (0, j.jsx)(a.div, {
                                initial: {
                                    opacity: 0
                                },
                                animate: {
                                    opacity: 1
                                },
                                transition: {
                                    delay: .6
                                },
                                style: {
                                    flexShrink: 0,
                                    fontFamily: `'Cinzel', serif`,
                                    fontSize: S || C ? 10 : 13,
                                    letterSpacing: S ? 3 : C ? 4 : 6,
                                    color: `rgba(255,255,255,0.7)`,
                                    marginTop: -4,
                                    textShadow: `0 1px 4px rgba(0,0,0,0.9)`,
                                    textAlign: `center`,
                                    width: `100%`
                                },
                                children: `A ROGUELITE OF NAVIGATION & SURVIVAL`
                            }),
                            (()=>{
                                let e = l(), t = h(void 0, 1).find((e)=>e.ratio > 0) ?? null, n = g(k), r = e.runsPlayed > 0 || e.bestScore > 0 || !!t;
                                return !r && !n ? null : (0, j.jsxs)(a.div, {
                                    initial: {
                                        opacity: 0,
                                        y: 8
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        delay: .75
                                    },
                                    style: {
                                        flexShrink: 0,
                                        maxWidth: 440,
                                        width: `100%`,
                                        padding: S || C ? `8px 10px` : `12px 16px`,
                                        borderRadius: 10,
                                        border: `1px solid rgba(136,221,255,0.28)`,
                                        background: `rgba(8,18,28,0.72)`,
                                        display: `flex`,
                                        flexDirection: `column`,
                                        gap: C || S ? 6 : 8,
                                        textAlign: `center`,
                                        boxSizing: `border-box`
                                    },
                                    children: [
                                        (0, j.jsx)(`div`, {
                                            style: {
                                                fontFamily: `'Cinzel', serif`,
                                                fontSize: 10,
                                                letterSpacing: 2,
                                                color: `rgba(136,221,255,0.7)`
                                            },
                                            children: `YOUR TIDE`
                                        }),
                                        r && (0, j.jsx)(`div`, {
                                            style: {
                                                display: `grid`,
                                                gridTemplateColumns: S ? `repeat(3, 1fr)` : `repeat(5, 1fr)`,
                                                gap: S ? 6 : 8,
                                                rowGap: 8
                                            },
                                            children: [
                                                {
                                                    label: `VOYAGES`,
                                                    val: e.runsPlayed > 0 ? String(e.runsPlayed) : `—`,
                                                    color: `#88ddff`
                                                },
                                                {
                                                    label: `BEST`,
                                                    val: e.bestScore > 0 ? e.bestScore.toLocaleString() : `—`,
                                                    color: `#eedd44`
                                                },
                                                {
                                                    label: `MAX TURN`,
                                                    val: e.bestTurn > 0 ? String(e.bestTurn) : `—`,
                                                    color: `rgba(255,255,255,0.8)`
                                                },
                                                {
                                                    label: `REACH`,
                                                    val: e.bestZone > 1 ? p(e.bestZone).replace(/^The /, ``) : e.bestScore > 0 || e.runsPlayed > 0 ? `Coasts` : `—`,
                                                    color: e.bestZone >= 3 ? `#ee6688` : e.bestZone >= 2 ? `#cc88ff` : `#66bb88`
                                                },
                                                {
                                                    label: `RELICS`,
                                                    val: k ? String(Fe) : `—`,
                                                    color: `#d4a531`
                                                }
                                            ].map((e)=>(0, j.jsxs)(`div`, {
                                                    children: [
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontFamily: `'Cinzel', serif`,
                                                                fontSize: 8,
                                                                letterSpacing: 1,
                                                                color: `rgba(255,255,255,0.35)`,
                                                                marginBottom: 2
                                                            },
                                                            children: e.label
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontFamily: `'Cinzel', serif`,
                                                                fontSize: S ? 13 : 15,
                                                                fontWeight: 700,
                                                                color: e.color,
                                                                lineHeight: 1.1
                                                            },
                                                            children: e.val
                                                        })
                                                    ]
                                                }, e.label))
                                        }),
                                        n && (0, j.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                flexDirection: `column`,
                                                gap: 6
                                            },
                                            children: [
                                                (0, j.jsxs)(`div`, {
                                                    style: {
                                                        fontFamily: `'Cinzel', serif`,
                                                        fontSize: 9,
                                                        letterSpacing: 1.6,
                                                        color: `rgba(200,160,48,0.75)`
                                                    },
                                                    children: [
                                                        `ADVENTURE · `,
                                                        k ? `WALLET CHRONICLE` : `LOCAL CHRONICLE`
                                                    ]
                                                }),
                                                (0, j.jsx)(`div`, {
                                                    style: {
                                                        display: `grid`,
                                                        gridTemplateColumns: n.crown ? `repeat(4, 1fr)` : `repeat(3, 1fr)`,
                                                        gap: 8
                                                    },
                                                    children: [
                                                        {
                                                            label: `DAY`,
                                                            val: String(n.day),
                                                            color: `#c8e8ff`
                                                        },
                                                        {
                                                            label: `SEAS`,
                                                            val: `${n.worlds}/5`,
                                                            color: `#e8d8a8`
                                                        },
                                                        {
                                                            label: `VOYAGE`,
                                                            val: String(n.voyageStreak),
                                                            color: `#eedd44`
                                                        },
                                                        ...n.crown ? [
                                                            {
                                                                label: `CROWN`,
                                                                val: `YES`,
                                                                color: `#f0d878`
                                                            }
                                                        ] : []
                                                    ].map((e)=>(0, j.jsxs)(`div`, {
                                                            children: [
                                                                (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        fontSize: 8,
                                                                        letterSpacing: 1,
                                                                        color: `rgba(255,255,255,0.35)`,
                                                                        marginBottom: 2
                                                                    },
                                                                    children: e.label
                                                                }),
                                                                (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        fontSize: S ? 13 : 15,
                                                                        fontWeight: 700,
                                                                        color: e.color,
                                                                        lineHeight: 1.1
                                                                    },
                                                                    children: e.val
                                                                })
                                                            ]
                                                        }, e.label))
                                                }),
                                                (0, j.jsxs)(`div`, {
                                                    style: {
                                                        fontFamily: `'IM Fell English', cursive`,
                                                        fontSize: 11,
                                                        color: `rgba(255,255,255,0.4)`,
                                                        lineHeight: 1.35
                                                    },
                                                    children: [
                                                        n.charted,
                                                        ` waters charted · `,
                                                        k ? `follows this wallet here` : `on this device`,
                                                        ` · unranked`
                                                    ]
                                                })
                                            ]
                                        }),
                                        t && (0, j.jsxs)(`div`, {
                                            style: {
                                                fontFamily: `'IM Fell English', cursive`,
                                                fontSize: S || C ? 11 : 13,
                                                color: `rgba(255,255,255,0.65)`,
                                                lineHeight: 1.35
                                            },
                                            children: [
                                                `Near: `,
                                                (0, j.jsx)(`span`, {
                                                    style: {
                                                        color: `#a8d8ff`
                                                    },
                                                    children: t.feat.name
                                                }),
                                                ` `,
                                                `(`,
                                                Math.round(t.ratio * 100),
                                                `%)`
                                            ]
                                        })
                                    ]
                                });
                            })(),
                            (0, j.jsxs)(a.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .9
                                },
                                style: {
                                    flexShrink: 0,
                                    display: `flex`,
                                    flexDirection: `column`,
                                    alignItems: `center`,
                                    gap: C || S ? 8 : 12,
                                    width: `100%`,
                                    maxWidth: 440
                                },
                                children: [
                                    (0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            flexDirection: `column`,
                                            alignItems: `center`,
                                            gap: C || S ? 8 : 10,
                                            width: `100%`
                                        },
                                        children: [
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    display: `flex`,
                                                    flexDirection: `column`,
                                                    alignItems: `center`,
                                                    gap: 6,
                                                    width: S ? `100%` : `auto`,
                                                    maxWidth: `100%`
                                                },
                                                children: [
                                                    (()=>{
                                                        let e = g(k), t = l(), r = t.runsPlayed > 0 || t.bestScore > 0, i = !!n && (!!e || !r), o = (0, j.jsx)(a.button, {
                                                            whileHover: {
                                                                scale: 1.05,
                                                                boxShadow: i ? `0 0 22px rgba(200,160,48,0.28)` : `0 0 30px rgba(200,160,48,0.4)`
                                                            },
                                                            whileTap: {
                                                                scale: .97
                                                            },
                                                            disabled: Ee,
                                                            onClick: ()=>{
                                                                We();
                                                            },
                                                            title: `Practice voyage — random seed, not the Daily`,
                                                            style: {
                                                                padding: S ? `16px 0` : C ? `12px 28px` : i ? `14px 32px` : `16px 48px`,
                                                                width: S ? `100%` : i ? 0 : `auto`,
                                                                flex: S ? void 0 : i ? 1 : void 0,
                                                                borderRadius: 12,
                                                                border: i ? `2px solid rgba(200,160,48,0.65)` : `2px solid rgba(200,160,48,0.9)`,
                                                                background: i ? S ? `rgba(200,160,48,0.22)` : `rgba(200,160,48,0.14)` : S ? `rgba(200,160,48,0.38)` : `rgba(200,160,48,0.25)`,
                                                                color: i ? S ? `#d4b050` : `#c8a030` : S ? `#e8c250` : `#c8a030`,
                                                                fontSize: S ? 20 : C ? 15 : i ? 17 : 20,
                                                                letterSpacing: 3,
                                                                cursor: Ee ? `wait` : `pointer`,
                                                                fontFamily: `'Pirata One', cursive`,
                                                                opacity: Ee ? .7 : 1
                                                            },
                                                            children: Ee ? `PREPARING…` : `FREE SAIL`
                                                        }, `free`), s = n ? (0, j.jsx)(a.button, {
                                                            whileHover: {
                                                                scale: 1.05,
                                                                boxShadow: `0 0 30px rgba(200,160,48,0.45)`
                                                            },
                                                            whileTap: {
                                                                scale: .97
                                                            },
                                                            onClick: n,
                                                            title: `Campaign — Yard, chart, Drowned Crown`,
                                                            style: {
                                                                padding: S ? `16px 0` : C ? `12px 28px` : i ? `14px 32px` : `14px 36px`,
                                                                width: S ? `100%` : i ? 0 : `auto`,
                                                                flex: S ? void 0 : i ? 1 : void 0,
                                                                borderRadius: 12,
                                                                border: i ? `2px solid rgba(238,200,80,0.95)` : `2px solid rgba(136,200,238,0.75)`,
                                                                background: i ? `linear-gradient(180deg, rgba(72,52,12,0.75), rgba(28,18,6,0.85))` : `linear-gradient(180deg, rgba(40,70,110,0.55), rgba(16,32,56,0.7))`,
                                                                color: i ? `#f0d878` : `#c8e8ff`,
                                                                fontSize: S ? 20 : C ? 15 : 17,
                                                                letterSpacing: 3,
                                                                cursor: `pointer`,
                                                                fontFamily: `'Pirata One', cursive`
                                                            },
                                                            children: `ADVENTURE`
                                                        }, `adv`) : null;
                                                        return (0, j.jsxs)(j.Fragment, {
                                                            children: [
                                                                (0, j.jsxs)(`div`, {
                                                                    style: {
                                                                        display: `flex`,
                                                                        gap: 12,
                                                                        width: `100%`,
                                                                        justifyContent: `center`,
                                                                        flexDirection: S ? `column` : `row`
                                                                    },
                                                                    children: [
                                                                        i ? (0, j.jsxs)(j.Fragment, {
                                                                            children: [
                                                                                s,
                                                                                o
                                                                            ]
                                                                        }) : (0, j.jsxs)(j.Fragment, {
                                                                            children: [
                                                                                o,
                                                                                (0, j.jsx)(a.button, {
                                                                                    whileHover: {
                                                                                        scale: 1.05
                                                                                    },
                                                                                    whileTap: {
                                                                                        scale: .97
                                                                                    },
                                                                                    onClick: ()=>Te(!0),
                                                                                    style: {
                                                                                        display: S ? `none` : `block`,
                                                                                        padding: C ? `12px 24px` : `16px 32px`,
                                                                                        borderRadius: 12,
                                                                                        border: `1px solid rgba(200,160,48,0.7)`,
                                                                                        background: `rgba(200,160,48,0.18)`,
                                                                                        color: `rgba(200,160,48,0.95)`,
                                                                                        fontSize: C ? 14 : 16,
                                                                                        letterSpacing: 3,
                                                                                        cursor: `pointer`,
                                                                                        fontFamily: `'Pirata One', cursive`
                                                                                    },
                                                                                    children: `LEADERBOARD`
                                                                                })
                                                                            ]
                                                                        }),
                                                                        i && !S && (0, j.jsx)(a.button, {
                                                                            whileHover: {
                                                                                scale: 1.05
                                                                            },
                                                                            whileTap: {
                                                                                scale: .97
                                                                            },
                                                                            onClick: ()=>Te(!0),
                                                                            style: {
                                                                                padding: C ? `12px 18px` : `14px 22px`,
                                                                                borderRadius: 12,
                                                                                border: `1px solid rgba(200,160,48,0.55)`,
                                                                                background: `rgba(200,160,48,0.12)`,
                                                                                color: `rgba(200,160,48,0.9)`,
                                                                                fontSize: C ? 13 : 14,
                                                                                letterSpacing: 2,
                                                                                cursor: `pointer`,
                                                                                fontFamily: `'Pirata One', cursive`,
                                                                                flexShrink: 0
                                                                            },
                                                                            children: `BOARD`
                                                                        })
                                                                    ]
                                                                }),
                                                                !i && s && (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        display: `flex`,
                                                                        flexDirection: `column`,
                                                                        alignItems: `center`,
                                                                        gap: 4,
                                                                        width: `100%`,
                                                                        marginTop: 2
                                                                    },
                                                                    children: s
                                                                }),
                                                                (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        fontSize: 11,
                                                                        color: `rgba(255,255,255,0.45)`,
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        letterSpacing: 1,
                                                                        textAlign: `center`
                                                                    },
                                                                    children: i ? (0, j.jsxs)(j.Fragment, {
                                                                        children: [
                                                                            (0, j.jsx)(`span`, {
                                                                                style: {
                                                                                    color: `rgba(240,216,120,0.85)`
                                                                                },
                                                                                children: `Campaign · Yard · Crown`
                                                                            }),
                                                                            ` · `,
                                                                            `Free Sail practice`,
                                                                            !k && !C ? ` · connect to bind Adventure to wallet` : ``
                                                                        ]
                                                                    }) : (0, j.jsxs)(j.Fragment, {
                                                                        children: [
                                                                            `Practice · any seed · `,
                                                                            (0, j.jsx)(`span`, {
                                                                                style: {
                                                                                    color: `rgba(136,221,255,0.75)`
                                                                                },
                                                                                children: `not the Daily`
                                                                            }),
                                                                            !k && !C ? ` · connect later to climb the board` : ``
                                                                        ]
                                                                    })
                                                                }),
                                                                i && (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        fontSize: 11,
                                                                        color: `rgba(200,160,48,0.5)`,
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        letterSpacing: 1,
                                                                        textAlign: `center`,
                                                                        marginTop: -2
                                                                    },
                                                                    children: e ? `Continue your chronicle` : `Soft launch · five seas · unranked`
                                                                }),
                                                                !i && n && (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        fontSize: 11,
                                                                        color: `rgba(168,200,230,0.55)`,
                                                                        fontFamily: `'Cinzel', serif`,
                                                                        letterSpacing: 1,
                                                                        textAlign: `center`,
                                                                        marginTop: -2
                                                                    },
                                                                    children: `Campaign · Yard · five seas · sails each day`
                                                                })
                                                            ]
                                                        });
                                                    })(),
                                                    ke && (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontSize: 11,
                                                            color: `rgba(238,100,100,0.85)`,
                                                            fontFamily: `'Cinzel', serif`,
                                                            letterSpacing: 1,
                                                            textAlign: `center`
                                                        },
                                                        children: `Harbor unreachable — check your connection and try again`
                                                    })
                                                ]
                                            }),
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    padding: S || C ? `10px 12px` : `14px 18px`,
                                                    borderRadius: 14,
                                                    border: `2px solid rgba(200,160,48,0.5)`,
                                                    background: `linear-gradient(135deg, rgba(30,20,5,0.9), rgba(10,15,25,0.9))`,
                                                    maxWidth: 380,
                                                    width: `100%`,
                                                    boxShadow: `0 0 24px rgba(200,160,48,0.15)`,
                                                    boxSizing: `border-box`
                                                },
                                                children: [
                                                    (0, j.jsx)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            alignItems: `center`,
                                                            gap: 14
                                                        },
                                                        children: (0, j.jsxs)(`div`, {
                                                            style: {
                                                                flex: 1,
                                                                textAlign: `left`
                                                            },
                                                            children: [
                                                                (0, j.jsxs)(`div`, {
                                                                    style: {
                                                                        fontSize: C ? 13 : 15,
                                                                        color: `#c8a030`,
                                                                        letterSpacing: 2,
                                                                        fontFamily: `'Pirata One', cursive`,
                                                                        display: `flex`,
                                                                        alignItems: `center`,
                                                                        gap: 7
                                                                    },
                                                                    children: [
                                                                        (0, j.jsx)(b, {
                                                                            name: `sun`,
                                                                            size: C ? 16 : 19
                                                                        }),
                                                                        `DAILY CHALLENGE`
                                                                    ]
                                                                }),
                                                                (0, j.jsx)(`div`, {
                                                                    style: {
                                                                        display: S || C ? `none` : `block`,
                                                                        fontSize: 12,
                                                                        color: `rgba(255,255,255,0.65)`,
                                                                        fontFamily: `'IM Fell English', cursive`,
                                                                        marginTop: 2,
                                                                        lineHeight: 1.4
                                                                    },
                                                                    children: `One run a day · blind map · climb the board`
                                                                })
                                                            ]
                                                        })
                                                    }),
                                                    (0, j.jsxs)(`div`, {
                                                        style: {
                                                            display: `flex`,
                                                            alignItems: `center`,
                                                            justifyContent: `space-between`,
                                                            marginTop: C || S ? 8 : 12,
                                                            gap: 10
                                                        },
                                                        children: [
                                                            (0, j.jsxs)(`div`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: `rgba(136,221,255,0.8)`,
                                                                    fontFamily: `'Cinzel', serif`,
                                                                    letterSpacing: 1
                                                                },
                                                                children: [
                                                                    `Resets `,
                                                                    (0, j.jsx)(`span`, {
                                                                        style: {
                                                                            color: `#88ddff`,
                                                                            fontWeight: 700
                                                                        },
                                                                        children: ye
                                                                    }),
                                                                    ` `,
                                                                    (0, j.jsx)(`span`, {
                                                                        style: {
                                                                            opacity: .5
                                                                        },
                                                                        children: `UTC`
                                                                    })
                                                                ]
                                                            }),
                                                            _ ? (0, j.jsxs)(`div`, {
                                                                style: {
                                                                    fontSize: 11,
                                                                    color: `rgba(136,221,255,0.55)`,
                                                                    fontFamily: `'Cinzel', serif`,
                                                                    textAlign: `right`
                                                                },
                                                                children: [
                                                                    `Already played ·`,
                                                                    (0, j.jsx)(`br`, {}),
                                                                    `back at 00:00 UTC`
                                                                ]
                                                            }) : (0, j.jsx)(a.button, {
                                                                whileHover: {
                                                                    scale: 1.04,
                                                                    boxShadow: `0 0 20px rgba(200,160,48,0.4)`
                                                                },
                                                                whileTap: {
                                                                    scale: .96
                                                                },
                                                                onClick: ()=>{
                                                                    k ? e(k, Le, v(), !0) : ze();
                                                                },
                                                                style: {
                                                                    padding: `10px 20px`,
                                                                    borderRadius: 10,
                                                                    border: `2px solid rgba(200,160,48,0.8)`,
                                                                    background: `rgba(200,160,48,0.2)`,
                                                                    color: `#c8a030`,
                                                                    fontSize: 13,
                                                                    letterSpacing: 2,
                                                                    cursor: `pointer`,
                                                                    fontFamily: `'Pirata One', cursive`,
                                                                    fontWeight: 700,
                                                                    whiteSpace: `nowrap`
                                                                },
                                                                children: k ? `DAILY · 1 TRY` : `CONNECT · DAILY`
                                                            })
                                                        ]
                                                    }),
                                                    m && (0, j.jsxs)(`div`, {
                                                        style: {
                                                            display: S ? `none` : `block`,
                                                            fontSize: 10,
                                                            color: `rgba(238,221,68,0.55)`,
                                                            fontFamily: `'Cinzel', serif`,
                                                            marginTop: 10,
                                                            textAlign: `center`,
                                                            letterSpacing: 1
                                                        },
                                                        children: [
                                                            (0, j.jsx)(b, {
                                                                name: `trophy`,
                                                                size: 17,
                                                                style: {
                                                                    marginRight: 7
                                                                }
                                                            }),
                                                            `Starktember is live — the Daily decides who takes the Tide`
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    ge.length > 0 && !C && (0, j.jsxs)(`div`, {
                                        style: {
                                            padding: `10px 20px`,
                                            borderRadius: 12,
                                            border: `1px solid rgba(200,160,48,0.2)`,
                                            background: `rgba(0,0,0,0.4)`,
                                            width: `100%`,
                                            maxWidth: 360,
                                            boxSizing: `border-box`
                                        },
                                        children: [
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    fontSize: 11,
                                                    color: `rgba(200,160,48,0.6)`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    letterSpacing: 3,
                                                    marginBottom: 8,
                                                    textAlign: `center`,
                                                    display: `flex`,
                                                    alignItems: `center`,
                                                    justifyContent: `center`,
                                                    gap: 6
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: `sun`,
                                                        size: 14
                                                    }),
                                                    `TODAY'S TOP`
                                                ]
                                            }),
                                            ge.map((e, t)=>(0, j.jsxs)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 8,
                                                        marginBottom: 4
                                                    },
                                                    children: [
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 13,
                                                                color: t === 0 ? `#FFD700` : t === 1 ? `#C0C0C0` : `#CD7F32`,
                                                                width: 16,
                                                                textAlign: `center`
                                                            },
                                                            children: t === 0 ? (0, j.jsx)(b, {
                                                                name: `crown`,
                                                                size: 19
                                                            }) : [
                                                                ``,
                                                                `⚔️`,
                                                                `🏴‍☠️`
                                                            ][t]
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                flex: 1,
                                                                fontSize: 13,
                                                                color: `rgba(255,255,255,0.7)`,
                                                                fontFamily: `'Cinzel', serif`,
                                                                overflow: `hidden`,
                                                                textOverflow: `ellipsis`,
                                                                whiteSpace: `nowrap`
                                                            },
                                                            children: e.username ?? `${e.wallet_address.slice(0, 6)}...${e.wallet_address.slice(-4)}`
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 13,
                                                                color: `#eedd44`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: e.score.toLocaleString()
                                                        })
                                                    ]
                                                }, t))
                                        ]
                                    }),
                                    m && (0, j.jsxs)(`div`, {
                                        style: {
                                            padding: `12px 20px`,
                                            borderRadius: 12,
                                            border: `1px solid rgba(238,170,68,0.35)`,
                                            background: `linear-gradient(135deg, rgba(30,18,4,0.85), rgba(8,10,18,0.85))`,
                                            width: `100%`,
                                            maxWidth: 360
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 11,
                                                    color: `rgba(238,170,68,0.8)`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    letterSpacing: 3,
                                                    textAlign: `center`,
                                                    marginBottom: 2
                                                },
                                                children: `STARKTEMBER`
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: S ? 9 : 10,
                                                    color: `rgba(255,255,255,0.45)`,
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    textAlign: `center`,
                                                    marginBottom: 8
                                                },
                                                children: `Highest total across the month · one relic, one winner`
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: S ? 9 : 10,
                                                    color: `rgba(238,170,68,0.7)`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    letterSpacing: 1,
                                                    textAlign: `center`,
                                                    marginBottom: 8
                                                },
                                                children: `ONLY THE DAILY CHALLENGE COUNTS`
                                            }),
                                            c.length === 0 ? (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: 11,
                                                    color: `rgba(255,255,255,0.35)`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    textAlign: `center`,
                                                    padding: `6px 0`
                                                },
                                                children: `No captain has sailed yet.`
                                            }) : c.slice(0, 5).map((e, t)=>(0, j.jsxs)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 8,
                                                        marginBottom: 4
                                                    },
                                                    children: [
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 12,
                                                                color: t === 0 ? `#FFD700` : `rgba(255,255,255,0.4)`,
                                                                width: 16,
                                                                textAlign: `center`
                                                            },
                                                            children: t === 0 ? (0, j.jsx)(b, {
                                                                name: `crown`,
                                                                size: 17
                                                            }) : t + 1
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                flex: 1,
                                                                fontSize: 12,
                                                                color: `rgba(255,255,255,0.75)`,
                                                                fontFamily: `'Cinzel', serif`,
                                                                overflow: `hidden`,
                                                                textOverflow: `ellipsis`,
                                                                whiteSpace: `nowrap`
                                                            },
                                                            children: e.username ?? `${e.wallet_address.slice(0, 6)}...${e.wallet_address.slice(-4)}`
                                                        }),
                                                        (0, j.jsxs)(`div`, {
                                                            style: {
                                                                fontSize: 10,
                                                                color: `rgba(255,255,255,0.3)`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: [
                                                                e.days_played,
                                                                `d`
                                                            ]
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 12,
                                                                color: `#eeaa44`,
                                                                fontFamily: `'Cinzel', serif`,
                                                                minWidth: 52,
                                                                textAlign: `right`
                                                            },
                                                            children: e.total.toLocaleString()
                                                        })
                                                    ]
                                                }, e.wallet_address)),
                                            (()=>{
                                                if (!k) return null;
                                                let e = (e)=>e.toLowerCase().replace(/^0x0*/, ``), t = c.find((t)=>e(t.wallet_address) === e(k));
                                                if (!t || t.rank <= 5) return null;
                                                let n = c[0];
                                                return (0, j.jsxs)(`div`, {
                                                    style: {
                                                        display: `flex`,
                                                        alignItems: `center`,
                                                        gap: 8,
                                                        marginTop: 8,
                                                        paddingTop: 8,
                                                        borderTop: `1px solid rgba(238,170,68,0.18)`
                                                    },
                                                    children: [
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 12,
                                                                color: `rgba(238,170,68,0.9)`,
                                                                width: 16,
                                                                textAlign: `center`
                                                            },
                                                            children: t.rank
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                flex: 1,
                                                                fontSize: 12,
                                                                color: `rgba(255,255,255,0.9)`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: `You`
                                                        }),
                                                        (0, j.jsxs)(`div`, {
                                                            style: {
                                                                fontSize: 10,
                                                                color: `rgba(255,255,255,0.3)`,
                                                                fontFamily: `'Cinzel', serif`
                                                            },
                                                            children: [
                                                                t.days_played,
                                                                `d`
                                                            ]
                                                        }),
                                                        (0, j.jsx)(`div`, {
                                                            style: {
                                                                fontSize: 12,
                                                                color: `#eeaa44`,
                                                                fontFamily: `'Cinzel', serif`,
                                                                minWidth: 52,
                                                                textAlign: `right`
                                                            },
                                                            children: t.total.toLocaleString()
                                                        }),
                                                        (0, j.jsxs)(`div`, {
                                                            style: {
                                                                fontSize: 10,
                                                                color: `rgba(255,255,255,0.35)`,
                                                                fontFamily: `'Cinzel', serif`,
                                                                minWidth: 56,
                                                                textAlign: `right`
                                                            },
                                                            children: [
                                                                `-`,
                                                                (n.total - t.total).toLocaleString()
                                                            ]
                                                        })
                                                    ]
                                                });
                                            })()
                                        ]
                                    }),
                                    D() && !m && He && (0, j.jsxs)(`div`, {
                                        role: `button`,
                                        tabIndex: 0,
                                        onClick: ()=>ce(!0),
                                        onKeyDown: (e)=>{
                                            (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), ce(!0));
                                        },
                                        title: `Champion archive — registration closed`,
                                        style: {
                                            padding: S || C ? `14px 14px 16px` : `16px 18px 18px`,
                                            borderRadius: 14,
                                            border: `2px solid rgba(238,200,80,0.95)`,
                                            background: `linear-gradient(165deg, rgba(56,40,8,0.99) 0%, rgba(24,14,6,0.99) 50%, rgba(10,8,14,0.99) 100%)`,
                                            width: `100%`,
                                            maxWidth: 380,
                                            textAlign: `center`,
                                            boxShadow: `0 0 0 1px rgba(0,0,0,0.5), 0 8px 32px rgba(0,0,0,0.55), 0 0 48px rgba(238,200,80,0.35)`,
                                            boxSizing: `border-box`,
                                            position: `relative`,
                                            cursor: `pointer`
                                        },
                                        children: [
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    position: `absolute`,
                                                    top: 0,
                                                    left: 16,
                                                    right: 16,
                                                    height: 3,
                                                    borderRadius: `0 0 4px 4px`,
                                                    background: `linear-gradient(90deg, transparent, rgba(238,200,80,0.95), transparent)`
                                                }
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontSize: S || C ? 13 : 14,
                                                    color: `#f0d878`,
                                                    fontFamily: `'Cinzel', serif`,
                                                    letterSpacing: 4,
                                                    marginBottom: 4,
                                                    marginTop: 4,
                                                    fontWeight: 700
                                                },
                                                children: `THE BINDING`
                                            }),
                                            (0, j.jsx)(`div`, {
                                                style: {
                                                    fontFamily: `'Cinzel', serif`,
                                                    fontSize: 9,
                                                    letterSpacing: 2,
                                                    color: `rgba(238,210,120,0.65)`,
                                                    marginBottom: 8
                                                },
                                                children: `CHAMPION ARCHIVE · CLOSED`
                                            }),
                                            (0, j.jsxs)(`div`, {
                                                style: {
                                                    textAlign: `center`,
                                                    padding: `14px 12px`,
                                                    borderRadius: 10,
                                                    border: `1px solid rgba(238,200,80,0.65)`,
                                                    background: `linear-gradient(165deg, rgba(72,48,8,0.9), rgba(28,16,6,0.95))`,
                                                    fontFamily: `'IM Fell English', cursive`,
                                                    color: `rgba(255,248,230,0.92)`,
                                                    lineHeight: 1.4
                                                },
                                                children: [
                                                    (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontFamily: `'Cinzel', serif`,
                                                            fontSize: 10,
                                                            letterSpacing: 2.5,
                                                            color: `#f0d878`,
                                                            marginBottom: 8
                                                        },
                                                        children: `👑 CHAMPION`
                                                    }),
                                                    (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontFamily: `'Pirata One', cursive`,
                                                            fontSize: S || C ? 28 : 32,
                                                            color: `#fff4c8`,
                                                            letterSpacing: 2,
                                                            lineHeight: 1.05
                                                        },
                                                        children: O.championUsername
                                                    }),
                                                    (0, j.jsx)(`div`, {
                                                        style: {
                                                            fontFamily: `'Cinzel', serif`,
                                                            fontSize: S || C ? 20 : 22,
                                                            fontWeight: 700,
                                                            color: `#88eebb`,
                                                            letterSpacing: 1,
                                                            marginTop: 6
                                                        },
                                                        children: O.championScore.toLocaleString(`en-US`)
                                                    }),
                                                    (0, j.jsxs)(`div`, {
                                                        style: {
                                                            fontSize: 13,
                                                            color: `rgba(238,210,120,0.85)`,
                                                            marginTop: 8
                                                        },
                                                        children: [
                                                            `Brother Eli · Final Daily `,
                                                            fe.finalDay
                                                        ]
                                                    }),
                                                    (0, j.jsxs)(`div`, {
                                                        style: {
                                                            marginTop: 12,
                                                            paddingTop: 10,
                                                            borderTop: `1px solid rgba(238,200,80,0.25)`,
                                                            fontSize: 12,
                                                            color: `rgba(255,255,255,0.55)`
                                                        },
                                                        children: [
                                                            `vs `,
                                                            O.runnerUpUsername,
                                                            O.runnerUpScore == null ? `` : ` · ${O.runnerUpScore.toLocaleString(`en-US`)}`,
                                                            ` · Lil Duckie`
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    i && i.actions.length > 0 && t && (0, j.jsxs)(a.button, {
                                        whileHover: {
                                            scale: 1.05
                                        },
                                        whileTap: {
                                            scale: .97
                                        },
                                        onClick: ()=>t(i),
                                        style: {
                                            padding: `12px 32px`,
                                            borderRadius: 12,
                                            border: `1px solid rgba(68,204,136,0.6)`,
                                            background: `rgba(68,204,136,0.12)`,
                                            color: `#44cc88`,
                                            fontSize: 14,
                                            letterSpacing: 3,
                                            cursor: `pointer`,
                                            fontFamily: `'Pirata One', cursive`
                                        },
                                        children: [
                                            `⚓ RESUME VOYAGE — `,
                                            i.score,
                                            ` pts, turn `,
                                            i.turn
                                        ]
                                    }),
                                    (0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: C || S ? 8 : 12,
                                            justifyContent: `center`,
                                            flexWrap: `wrap`,
                                            alignItems: `center`
                                        },
                                        children: [
                                            (0, j.jsx)(a.button, {
                                                whileHover: {
                                                    scale: 1.05
                                                },
                                                whileTap: {
                                                    scale: .97
                                                },
                                                onClick: ()=>ie(!0),
                                                style: {
                                                    padding: S || C ? `8px 12px` : `12px 32px`,
                                                    borderRadius: 12,
                                                    border: S ? `1px solid rgba(255,255,255,0.25)` : `1px solid rgba(255,255,255,0.5)`,
                                                    background: S ? `rgba(255,255,255,0.06)` : `rgba(255,255,255,0.12)`,
                                                    color: S ? `rgba(255,255,255,0.7)` : `rgba(255,255,255,0.85)`,
                                                    fontSize: S || C ? 11 : 14,
                                                    letterSpacing: S || C ? 1 : 3,
                                                    cursor: `pointer`,
                                                    fontFamily: `'Pirata One', cursive`
                                                },
                                                children: `HOW TO PLAY`
                                            }),
                                            (0, j.jsxs)(a.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .96
                                                },
                                                onClick: ()=>he(!0),
                                                style: {
                                                    padding: S || C ? `8px 12px` : `12px 26px`,
                                                    borderRadius: 12,
                                                    border: `1px solid rgba(68,204,170,0.45)`,
                                                    background: `rgba(68,204,170,0.07)`,
                                                    color: `rgba(100,220,190,0.95)`,
                                                    fontSize: S || C ? 11 : 14,
                                                    letterSpacing: S || C ? 1 : 3,
                                                    cursor: `pointer`,
                                                    fontFamily: `'Pirata One', cursive`,
                                                    display: `flex`,
                                                    alignItems: `center`
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: `star`,
                                                        size: S || C ? 16 : 22,
                                                        style: {
                                                            marginRight: S || C ? 5 : 8
                                                        }
                                                    }),
                                                    `PATCH NOTES`
                                                ]
                                            })
                                        ]
                                    }),
                                    (0, j.jsxs)(`div`, {
                                        style: {
                                            display: `flex`,
                                            gap: C || S ? 8 : 12,
                                            justifyContent: `center`,
                                            flexWrap: `wrap`
                                        },
                                        children: [
                                            S && (0, j.jsxs)(a.button, {
                                                whileTap: {
                                                    scale: .96
                                                },
                                                onClick: ()=>Te(!0),
                                                style: {
                                                    padding: `8px 12px`,
                                                    borderRadius: 12,
                                                    border: `1px solid rgba(200,160,48,0.45)`,
                                                    background: `rgba(200,160,48,0.07)`,
                                                    color: `rgba(200,160,48,0.9)`,
                                                    fontSize: 11,
                                                    letterSpacing: 1,
                                                    cursor: `pointer`,
                                                    fontFamily: `'Pirata One', cursive`,
                                                    display: `flex`,
                                                    alignItems: `center`
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: `crown`,
                                                        size: 16,
                                                        style: {
                                                            marginRight: 5
                                                        }
                                                    }),
                                                    `BOARD`
                                                ]
                                            }),
                                            (0, j.jsxs)(a.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .96
                                                },
                                                onClick: ()=>w(!0),
                                                style: {
                                                    padding: S || C ? `8px 12px` : `12px 26px`,
                                                    borderRadius: 12,
                                                    border: `1px solid rgba(238,221,68,0.45)`,
                                                    background: `rgba(238,221,68,0.07)`,
                                                    color: `rgba(238,221,68,0.9)`,
                                                    fontSize: S || C ? 11 : 14,
                                                    letterSpacing: S || C ? 1 : 3,
                                                    cursor: `pointer`,
                                                    fontFamily: `'Pirata One', cursive`,
                                                    display: `flex`,
                                                    alignItems: `center`
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: `fleurdelys`,
                                                        size: S || C ? 16 : 22,
                                                        style: {
                                                            marginRight: S || C ? 5 : 8
                                                        }
                                                    }),
                                                    `FEATS`
                                                ]
                                            }),
                                            (0, j.jsxs)(a.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .96
                                                },
                                                onClick: ()=>E(!0),
                                                style: {
                                                    padding: S || C ? `8px 12px` : `12px 26px`,
                                                    borderRadius: 12,
                                                    border: `1px solid rgba(136,221,255,0.45)`,
                                                    background: `rgba(136,221,255,0.07)`,
                                                    color: `rgba(136,221,255,0.9)`,
                                                    fontSize: S || C ? 11 : 14,
                                                    letterSpacing: S || C ? 1 : 3,
                                                    cursor: `pointer`,
                                                    fontFamily: `'Pirata One', cursive`,
                                                    display: `flex`,
                                                    alignItems: `center`
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: `ship`,
                                                        size: S || C ? 16 : 22,
                                                        style: {
                                                            marginRight: S || C ? 5 : 8
                                                        }
                                                    }),
                                                    `SHIPS`
                                                ]
                                            }),
                                            (0, j.jsxs)(a.button, {
                                                whileHover: {
                                                    scale: 1.04
                                                },
                                                whileTap: {
                                                    scale: .96
                                                },
                                                onClick: ()=>de(!0),
                                                style: {
                                                    padding: S || C ? `8px 12px` : `12px 26px`,
                                                    borderRadius: 12,
                                                    border: `1px solid rgba(170,102,238,0.45)`,
                                                    background: `rgba(170,102,238,0.07)`,
                                                    color: `rgba(200,150,255,0.9)`,
                                                    fontSize: S || C ? 11 : 14,
                                                    letterSpacing: S || C ? 1 : 3,
                                                    cursor: `pointer`,
                                                    fontFamily: `'Pirata One', cursive`,
                                                    display: `flex`,
                                                    alignItems: `center`
                                                },
                                                children: [
                                                    (0, j.jsx)(b, {
                                                        name: `fleurdelys`,
                                                        size: S || C ? 16 : 22,
                                                        style: {
                                                            marginRight: S || C ? 5 : 8
                                                        }
                                                    }),
                                                    `NFTS`
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            }),
                            (0, j.jsx)(`div`, {
                                style: {
                                    flexShrink: 0,
                                    display: `flex`,
                                    gap: 8,
                                    marginTop: 4,
                                    paddingBottom: 4
                                },
                                children: mt.map((e, t)=>(0, j.jsx)(`div`, {
                                        onClick: ()=>qe(t),
                                        style: {
                                            width: 6,
                                            height: 6,
                                            borderRadius: `50%`,
                                            background: t === Ke ? `rgba(200,160,48,0.8)` : `rgba(255,255,255,0.15)`,
                                            cursor: `pointer`,
                                            transition: `background 0.3s`
                                        }
                                    }, t))
                            })
                        ]
                    })
                }),
                (0, j.jsxs)(r, {
                    children: [
                        re && (0, j.jsx)(Ue, {
                            onClose: ()=>ie(!1),
                            onPlay: async ()=>{
                                ie(!1), await We();
                            },
                            onAdventure: n ? ()=>{
                                ie(!1), n();
                            } : void 0
                        }),
                        ae && (0, j.jsx)(Je, {
                            onClose: ()=>ce(!1)
                        }),
                        me && (0, j.jsx)(lt, {
                            onClose: ()=>he(!1)
                        }),
                        le && (0, j.jsx)(Ye, {
                            onClose: ()=>w(!1)
                        }),
                        pe && (0, j.jsx)(at, {
                            onClose: ()=>E(!1)
                        }),
                        T && (0, j.jsx)(Qe, {
                            onClose: ()=>de(!1)
                        }),
                        Se && (0, j.jsx)(pt, {
                            onClose: ()=>Te(!1)
                        }),
                        je && (0, j.jsx)(st, {
                            offers: je,
                            onPick: (e)=>{
                                Ge(e);
                            }
                        })
                    ]
                })
            ]
        });
    }
    var gt = (0, A.lazy)(()=>he(()=>import(`./CorsairGame-wSii1sIl.js`).then(async (m)=>{
                await m.__tla;
                return m;
            }), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]))), _t = (0, A.lazy)(()=>he(()=>import(`./AdminPanel-DB8Lv6ZZ.js`).then(async (m)=>{
                await m.__tla;
                return m;
            }), __vite__mapDeps([11,2,3,5,9]))), vt = (0, A.lazy)(()=>he(()=>import(`./ReplayScreen-CfN2Xv3p.js`).then(async (m)=>{
                await m.__tla;
                return m;
            }), __vite__mapDeps([12,6,2,3,5]))), yt = (0, A.lazy)(()=>he(()=>import(`./AdventureScreen-D9QO68ai.js`).then(async (m)=>{
                await m.__tla;
                return m;
            }), __vite__mapDeps([13,2,5,1,3,4,6,7,8,9,10]))), bt = `corsair_crew_bypass`;
    function xt() {
        return (0, j.jsx)(`div`, {
            style: {
                height: `100vh`,
                width: `100vw`,
                background: `#060e18`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                fontFamily: `'Pirata One', cursive`,
                color: `#c8a030`,
                letterSpacing: 4,
                fontSize: 22
            },
            children: `CORSAIR`
        });
    }
    function St() {
        try {
            return new URLSearchParams(window.location.search).has(`crew`) ? !0 : (localStorage.removeItem(bt), !1);
        } catch  {
            return !1;
        }
    }
    function Ct() {
        let { address: e, account: t, username: n } = o(), [r, i] = (0, A.useState)(`home`), [a, s] = (0, A.useState)(void 0), [l, u] = (0, A.useState)(!1), [d, p] = (0, A.useState)(void 0), [m, h] = (0, A.useState)(void 0), [g, y] = (0, A.useState)(null), [b, x] = (0, A.useState)(void 0), [ee, te] = (0, A.useState)(0), [C] = (0, A.useState)(()=>St()), [ne, re] = (0, A.useState)(null);
        (0, A.useEffect)(()=>{
            S(e ?? null), e && _(e);
        }, [
            e
        ]), (0, A.useEffect)(()=>{
            let t = new URLSearchParams(window.location.search).get(`replay`);
            if (!t) return;
            let n = !1;
            return Se({
                run_id: t,
                viewer_wallet: e ?? void 0
            }).then((e)=>{
                n || !e.ok || re({
                    seed: e.seed,
                    shipId: e.ship_id,
                    actions: e.actions,
                    label: e.username ? `Replay · ${e.username}` : `Replay`,
                    finalScore: e.final_score
                });
            }), ()=>{
                n = !0;
            };
        }, [
            e,
            C
        ]), (0, A.useEffect)(()=>{
            f(async (e, t)=>{
                if (e === `runlog`) {
                    await pe(t);
                    let e = await Te(t.run_id);
                    return window.dispatchEvent(new CustomEvent(`corsair-sync`, {
                        detail: {
                            run_id: t.run_id,
                            approved: !!e?.approved
                        }
                    })), !0;
                }
                if (e === `approve`) {
                    let e = await Te(t.run_id);
                    return window.dispatchEvent(new CustomEvent(`corsair-sync`, {
                        detail: {
                            run_id: t.run_id,
                            approved: !!e?.approved
                        }
                    })), !0;
                }
                return e === `score` ? await me(t.wallet, t.score, t.run_title, t.turn, t.zone, t.seed, t.username) : (await ye(t), !0);
            });
        }, []), (0, A.useEffect)(()=>{
            let e = ()=>{
                let e = window.location.hash.replace(`#`, ``);
                e === `admin` ? i(`admin`) : (e === `adventure` || new URLSearchParams(window.location.search).has(`adventure`)) && i(`adventure`);
            };
            return e(), window.addEventListener(`hashchange`, e), ()=>window.removeEventListener(`hashchange`, e);
        }, []);
        let oe = (e, t, n, r, a, o)=>{
            y(t ?? null), h(void 0), s(n), u(!!r), p(a), x(r ? `default` : o), te((e)=>e + 1), i(`game`);
        };
        (0, A.useEffect)(()=>{
            let e = new URLSearchParams(window.location.search);
            e.has(`adventure`) || e.has(`guest`) && oe(null, `Guest`, Math.floor(Math.random() * 999999), !1, void 0);
        }, []);
        let se = g ?? n, ce = l ? `default` : b ?? ae();
        return r === `admin` ? (0, j.jsx)(A.Suspense, {
            fallback: (0, j.jsx)(xt, {}),
            children: (0, j.jsx)(_t, {
                onHome: ()=>{
                    window.location.hash = ``, i(`home`);
                }
            })
        }) : r === `adventure` ? (0, j.jsx)(A.Suspense, {
            fallback: (0, j.jsx)(xt, {}),
            children: (0, j.jsx)(yt, {
                onClose: ()=>{
                    let e = new URL(window.location.href);
                    e.searchParams.delete(`adventure`), e.hash = ``, window.history.replaceState({}, ``, e.pathname + e.search), i(`home`);
                }
            })
        }) : r === `game` ? (0, j.jsx)(A.Suspense, {
            fallback: (0, j.jsx)(xt, {}),
            children: (0, j.jsx)(gt, {
                walletAddress: e,
                account: t,
                username: se,
                onHome: ()=>i(`home`),
                onPlayDaily: ()=>{
                    e && oe(e, n, v(), !0);
                },
                dailySeed: a,
                isDaily: l,
                seedToken: d,
                shipId: m ? m.run.ship_id : ce,
                resumeState: m?.state,
                resumeRunId: m?.run.run_id,
                resumeActions: m?.run.actions
            }, ee)
        }) : (0, j.jsxs)(j.Fragment, {
            children: [
                (0, j.jsx)(ht, {
                    onPlay: oe,
                    onResume: async (e)=>{
                        try {
                            let t = null;
                            if (!e.is_daily && e.seed_token && (t = await ie(e.seed, e.ship_id, e.actions, async (t)=>{
                                let n = await ge(e.seed_token, t, e.ship_id);
                                return n ? {
                                    reveals: n.reveals,
                                    map_commitment: n.map_commitment
                                } : null;
                            }), !t && e.fair_fog)) {
                                console.warn(`Fair Fog resume failed (reveal-cells); keeping saved run`);
                                return;
                            }
                            if (t ||= w(e.seed, e.ship_id, e.actions), t.gameOver) {
                                c();
                                return;
                            }
                            h({
                                state: t,
                                run: e
                            }), u(e.is_daily), s(e.seed), p(e.is_daily ? void 0 : e.seed_token ?? void 0), x(e.ship_id), te((e)=>e + 1), i(`game`);
                        } catch (e) {
                            console.warn(`Replay failed, clearing saved run:`, e), c();
                        }
                    },
                    onAdventure: ()=>{
                        let e = new URL(window.location.href);
                        e.searchParams.set(`adventure`, `1`), window.history.replaceState({}, ``, e.pathname + e.search), i(`adventure`);
                    }
                }),
                ne && (0, j.jsx)(A.Suspense, {
                    fallback: null,
                    children: (0, j.jsx)(vt, {
                        payload: ne,
                        isMobile: typeof window < `u` && window.innerWidth < 768,
                        onClose: ()=>{
                            re(null);
                            let e = new URL(window.location.href);
                            e.searchParams.delete(`replay`), window.history.replaceState({}, ``, e.pathname + e.search + e.hash);
                        }
                    })
                })
            ]
        });
    }
    var wt = (0, A.lazy)(()=>he(()=>import(`./cartridge-Ii5HozTY.js`).then(async (m)=>{
                await m.__tla;
                return m;
            }).then((e)=>({
                    default: e.StarknetProvider
                })), __vite__mapDeps([14,15,4,2,5,10]))), Tt = (0, A.lazy)(()=>he(()=>import(`./LiveWalletBridge-C2FWIUoS.js`).then(async (m)=>{
                await m.__tla;
                return m;
            }), __vite__mapDeps([16,2,4,5,15,10,8])));
    function Et({ children: e }) {
        let [t, n] = (0, A.useState)(!1), [r, i] = (0, A.useState)(!1), a = (0, A.useCallback)((e)=>{
            e && i(!0), n(!0);
        }, []), o = (0, A.useMemo)(()=>({
                address: null,
                account: null,
                username: null,
                connecting: r,
                ready: !1,
                connect: ()=>a(!0),
                disconnect: ()=>{},
                openProfile: ()=>a(!1)
            }), [
            r,
            a
        ]);
        return t ? (0, j.jsx)(A.Suspense, {
            fallback: (0, j.jsx)(s, {
                value: o,
                children: e
            }),
            children: (0, j.jsx)(wt, {
                children: (0, j.jsx)(A.Suspense, {
                    fallback: (0, j.jsx)(s, {
                        value: o,
                        children: e
                    }),
                    children: (0, j.jsx)(Tt, {
                        autoConnect: r,
                        children: e
                    })
                })
            })
        }) : (0, j.jsx)(s, {
            value: o,
            children: e
        });
    }
    Re.createRoot(document.getElementById(`root`)).render((0, j.jsx)(A.StrictMode, {
        children: (0, j.jsx)(Et, {
            children: (0, j.jsx)(Ct, {})
        })
    }));
});
