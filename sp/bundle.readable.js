(() => {
  var jy = Object.create;
  var hd = Object.defineProperty;
  var Gy = Object.getOwnPropertyDescriptor;
  var $y = Object.getOwnPropertyNames;
  var qy = Object.getPrototypeOf,
    Yy = Object.prototype.hasOwnProperty;
  var Tn = (e, t) => () => {
    try {
      return t || e((t = {
        exports: {}
      }).exports, t), t.exports
    } catch (n) {
      throw t = 0, n
    }
  };
  var Ky = (e, t, n, l) => {
    if (t && typeof t == "object" || typeof t == "function")
      for (let i of $y(t)) !Yy.call(e, i) && i !== n && hd(e, i, {
        get: () => t[i],
        enumerable: !(l = Gy(t, i)) || l.enumerable
      });
    return e
  };
  var $l = (e, t, n) => (n = e != null ? jy(qy(e)) : {}, Ky(t || !e || !e.__esModule ? hd(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e));
  var Bd = Tn(se => {
    "use strict";
    var Sr = Symbol.for("react.transitional.element"),
      Xy = Symbol.for("react.portal"),
      Qy = Symbol.for("react.fragment"),
      Vy = Symbol.for("react.strict_mode"),
      Iy = Symbol.for("react.profiler"),
      Zy = Symbol.for("react.consumer"),
      Jy = Symbol.for("react.context"),
      Fy = Symbol.for("react.forward_ref"),
      Py = Symbol.for("react.suspense"),
      ep = Symbol.for("react.memo"),
      bd = Symbol.for("react.lazy"),
      tp = Symbol.for("react.activity"),
      yd = Symbol.iterator;

    function np(e) {
      return e === null || typeof e != "object" ? null : (e = yd && e[yd] || e["@@iterator"], typeof e == "function" ? e : null)
    }
    var Sd = {
        isMounted: function() {
          return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
      },
      xd = Object.assign,
      Ad = {};

    function pa(e, t, n) {
      this.props = e, this.context = t, this.refs = Ad, this.updater = n || Sd
    }
    pa.prototype.isReactComponent = {};
    pa.prototype.setState = function(e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, e, t, "setState")
    };
    pa.prototype.forceUpdate = function(e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate")
    };

    function wd() {}
    wd.prototype = pa.prototype;

    function xr(e, t, n) {
      this.props = e, this.context = t, this.refs = Ad, this.updater = n || Sd
    }
    var Ar = xr.prototype = new wd;
    Ar.constructor = xr;
    xd(Ar, pa.prototype);
    Ar.isPureReactComponent = !0;
    var pd = Array.isArray;

    function br() {}
    var je = {
        H: null,
        A: null,
        T: null,
        S: null
      },
      Td = Object.prototype.hasOwnProperty;

    function wr(e, t, n) {
      var l = n.ref;
      return {
        $$typeof: Sr,
        type: e,
        key: t,
        ref: l !== void 0 ? l : null,
        props: n
      }
    }

    function lp(e, t) {
      return wr(e.type, t, e.props)
    }

    function Tr(e) {
      return typeof e == "object" && e !== null && e.$$typeof === Sr
    }

    function ap(e) {
      var t = {
        "=": "=0",
        ":": "=2"
      };
      return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
      })
    }
    var md = /\/+/g;

    function vr(e, t) {
      return typeof e == "object" && e !== null && e.key != null ? ap("" + e.key) : t.toString(36)
    }

    function ip(e) {
      switch (e.status) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          switch (typeof e.status == "string" ? e.then(br, br) : (e.status = "pending", e.then(function(t) {
              e.status === "pending" && (e.status = "fulfilled", e.value = t)
            }, function(t) {
              e.status === "pending" && (e.status = "rejected", e.reason = t)
            })), e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw e.reason
          }
      }
      throw e
    }

    function ya(e, t, n, l, i) {
      var o = typeof e;
      (o === "undefined" || o === "boolean") && (e = null);
      var r = !1;
      if (e === null) r = !0;
      else switch (o) {
        case "bigint":
        case "string":
        case "number":
          r = !0;
          break;
        case "object":
          switch (e.$$typeof) {
            case Sr:
            case Xy:
              r = !0;
              break;
            case bd:
              return r = e._init, ya(r(e._payload), t, n, l, i)
          }
      }
      if (r) return i = i(e), r = l === "" ? "." + vr(e, 0) : l, pd(i) ? (n = "", r != null && (n = r.replace(md, "$&/") + "/"), ya(i, t, n, "", function(f) {
        return f
      })) : i != null && (Tr(i) && (i = lp(i, n + (i.key == null || e && e.key === i.key ? "" : ("" + i.key).replace(md, "$&/") + "/") + r)), t.push(i)), 1;
      r = 0;
      var u = l === "" ? "." : l + ":";
      if (pd(e))
        for (var d = 0; d < e.length; d++) l = e[d], o = u + vr(l, d), r += ya(l, t, n, o, i);
      else if (d = np(e), typeof d == "function")
        for (e = d.call(e), d = 0; !(l = e.next()).done;) l = l.value, o = u + vr(l, d++), r += ya(l, t, n, o, i);
      else if (o === "object") {
        if (typeof e.then == "function") return ya(ip(e), t, n, l, i);
        throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.")
      }
      return r
    }

    function Eo(e, t, n) {
      if (e == null) return e;
      var l = [],
        i = 0;
      return ya(e, l, "", "", function(o) {
        return t.call(n, o, i++)
      }), l
    }

    function op(e) {
      if (e._status === -1) {
        var t = e._result;
        t = t(), t.then(function(n) {
          (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n)
        }, function(n) {
          (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n)
        }), e._status === -1 && (e._status = 0, e._result = t)
      }
      if (e._status === 1) return e._result.default;
      throw e._result
    }
    var vd = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
          var t = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
            error: e
          });
          if (!window.dispatchEvent(t)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", e);
          return
        }
        console.error(e)
      },
      sp = {
        map: Eo,
        forEach: function(e, t, n) {
          Eo(e, function() {
            t.apply(this, arguments)
          }, n)
        },
        count: function(e) {
          var t = 0;
          return Eo(e, function() {
            t++
          }), t
        },
        toArray: function(e) {
          return Eo(e, function(t) {
            return t
          }) || []
        },
        only: function(e) {
          if (!Tr(e)) throw Error("React.Children.only expected to receive a single React element child.");
          return e
        }
      };
    se.Activity = tp;
    se.Children = sp;
    se.Component = pa;
    se.Fragment = Qy;
    se.Profiler = Iy;
    se.PureComponent = xr;
    se.StrictMode = Vy;
    se.Suspense = Py;
    se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = je;
    se.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(e) {
        return je.H.useMemoCache(e)
      }
    };
    se.cache = function(e) {
      return function() {
        return e.apply(null, arguments)
      }
    };
    se.cacheSignal = function() {
      return null
    };
    se.cloneElement = function(e, t, n) {
      if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
      var l = xd({}, e.props),
        i = e.key;
      if (t != null)
        for (o in t.key !== void 0 && (i = "" + t.key), t) !Td.call(t, o) || o === "key" || o === "__self" || o === "__source" || o === "ref" && t.ref === void 0 || (l[o] = t[o]);
      var o = arguments.length - 2;
      if (o === 1) l.children = n;
      else if (1 < o) {
        for (var r = Array(o), u = 0; u < o; u++) r[u] = arguments[u + 2];
        l.children = r
      }
      return wr(e.type, i, l)
    };
    se.createContext = function(e) {
      return e = {
        $$typeof: Jy,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, e.Provider = e, e.Consumer = {
        $$typeof: Zy,
        _context: e
      }, e
    };
    se.createElement = function(e, t, n) {
      var l, i = {},
        o = null;
      if (t != null)
        for (l in t.key !== void 0 && (o = "" + t.key), t) Td.call(t, l) && l !== "key" && l !== "__self" && l !== "__source" && (i[l] = t[l]);
      var r = arguments.length - 2;
      if (r === 1) i.children = n;
      else if (1 < r) {
        for (var u = Array(r), d = 0; d < r; d++) u[d] = arguments[d + 2];
        i.children = u
      }
      if (e && e.defaultProps)
        for (l in r = e.defaultProps, r) i[l] === void 0 && (i[l] = r[l]);
      return wr(e, o, i)
    };
    se.createRef = function() {
      return {
        current: null
      }
    };
    se.forwardRef = function(e) {
      return {
        $$typeof: Fy,
        render: e
      }
    };
    se.isValidElement = Tr;
    se.lazy = function(e) {
      return {
        $$typeof: bd,
        _payload: {
          _status: -1,
          _result: e
        },
        _init: op
      }
    };
    se.memo = function(e, t) {
      return {
        $$typeof: ep,
        type: e,
        compare: t === void 0 ? null : t
      }
    };
    se.startTransition = function(e) {
      var t = je.T,
        n = {};
      je.T = n;
      try {
        var l = e(),
          i = je.S;
        i !== null && i(n, l), typeof l == "object" && l !== null && typeof l.then == "function" && l.then(br, vd)
      } catch (o) {
        vd(o)
      } finally {
        t !== null && n.types !== null && (t.types = n.types), je.T = t
      }
    };
    se.unstable_useCacheRefresh = function() {
      return je.H.useCacheRefresh()
    };
    se.use = function(e) {
      return je.H.use(e)
    };
    se.useActionState = function(e, t, n) {
      return je.H.useActionState(e, t, n)
    };
    se.useCallback = function(e, t) {
      return je.H.useCallback(e, t)
    };
    se.useContext = function(e) {
      return je.H.useContext(e)
    };
    se.useDebugValue = function() {};
    se.useDeferredValue = function(e, t) {
      return je.H.useDeferredValue(e, t)
    };
    se.useEffect = function(e, t) {
      return je.H.useEffect(e, t)
    };
    se.useEffectEvent = function(e) {
      return je.H.useEffectEvent(e)
    };
    se.useId = function() {
      return je.H.useId()
    };
    se.useImperativeHandle = function(e, t, n) {
      return je.H.useImperativeHandle(e, t, n)
    };
    se.useInsertionEffect = function(e, t) {
      return je.H.useInsertionEffect(e, t)
    };
    se.useLayoutEffect = function(e, t) {
      return je.H.useLayoutEffect(e, t)
    };
    se.useMemo = function(e, t) {
      return je.H.useMemo(e, t)
    };
    se.useOptimistic = function(e, t) {
      return je.H.useOptimistic(e, t)
    };
    se.useReducer = function(e, t, n) {
      return je.H.useReducer(e, t, n)
    };
    se.useRef = function(e) {
      return je.H.useRef(e)
    };
    se.useState = function(e) {
      return je.H.useState(e)
    };
    se.useSyncExternalStore = function(e, t, n) {
      return je.H.useSyncExternalStore(e, t, n)
    };
    se.useTransition = function() {
      return je.H.useTransition()
    };
    se.version = "19.2.7"
  });
  var pi = Tn((jv, zd) => {
    "use strict";
    zd.exports = Bd()
  });
  var Wd = Tn(Ke => {
    "use strict";

    function Cr(e, t) {
      var n = e.length;
      e.push(t);
      e: for (; 0 < n;) {
        var l = n - 1 >>> 1,
          i = e[l];
        if (0 < Co(i, t)) e[l] = t, e[n] = i, n = l;
        else break e
      }
    }

    function Bn(e) {
      return e.length === 0 ? null : e[0]
    }

    function Oo(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        e: for (var l = 0, i = e.length, o = i >>> 1; l < o;) {
          var r = 2 * (l + 1) - 1,
            u = e[r],
            d = r + 1,
            f = e[d];
          if (0 > Co(u, n)) d < i && 0 > Co(f, u) ? (e[l] = f, e[d] = n, l = d) : (e[l] = u, e[r] = n, l = r);
          else if (d < i && 0 > Co(f, n)) e[l] = f, e[d] = n, l = d;
          else break e
        }
      }
      return t
    }

    function Co(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n !== 0 ? n : e.id - t.id
    }
    Ke.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (Ed = performance, Ke.unstable_now = function() {
      return Ed.now()
    }) : (Br = Date, Cd = Br.now(), Ke.unstable_now = function() {
      return Br.now() - Cd
    });
    var Ed, Br, Cd, Dn = [],
      ol = [],
      rp = 1,
      an = null,
      Rt = 3,
      kr = !1,
      mi = !1,
      vi = !1,
      Or = !1,
      Rd = typeof setTimeout == "function" ? setTimeout : null,
      Md = typeof clearTimeout == "function" ? clearTimeout : null,
      kd = typeof setImmediate < "u" ? setImmediate : null;

    function ko(e) {
      for (var t = Bn(ol); t !== null;) {
        if (t.callback === null) Oo(ol);
        else if (t.startTime <= e) Oo(ol), t.sortIndex = t.expirationTime, Cr(Dn, t);
        else break;
        t = Bn(ol)
      }
    }

    function Rr(e) {
      if (vi = !1, ko(e), !mi)
        if (Bn(Dn) !== null) mi = !0, va || (va = !0, ma());
        else {
          var t = Bn(ol);
          t !== null && Mr(Rr, t.startTime - e)
        }
    }
    var va = !1,
      bi = -1,
      Nd = 5,
      Ld = -1;

    function Dd() {
      return Or ? !0 : !(Ke.unstable_now() - Ld < Nd)
    }

    function zr() {
      if (Or = !1, va) {
        var e = Ke.unstable_now();
        Ld = e;
        var t = !0;
        try {
          e: {
            mi = !1,
            vi && (vi = !1, Md(bi), bi = -1),
            kr = !0;
            var n = Rt;
            try {
              t: {
                for (ko(e), an = Bn(Dn); an !== null && !(an.expirationTime > e && Dd());) {
                  var l = an.callback;
                  if (typeof l == "function") {
                    an.callback = null, Rt = an.priorityLevel;
                    var i = l(an.expirationTime <= e);
                    if (e = Ke.unstable_now(), typeof i == "function") {
                      an.callback = i, ko(e), t = !0;
                      break t
                    }
                    an === Bn(Dn) && Oo(Dn), ko(e)
                  } else Oo(Dn);
                  an = Bn(Dn)
                }
                if (an !== null) t = !0;
                else {
                  var o = Bn(ol);
                  o !== null && Mr(Rr, o.startTime - e), t = !1
                }
              }
              break e
            }
            finally {
              an = null, Rt = n, kr = !1
            }
            t = void 0
          }
        }
        finally {
          t ? ma() : va = !1
        }
      }
    }
    var ma;
    typeof kd == "function" ? ma = function() {
      kd(zr)
    } : typeof MessageChannel < "u" ? (Er = new MessageChannel, Od = Er.port2, Er.port1.onmessage = zr, ma = function() {
      Od.postMessage(null)
    }) : ma = function() {
      Rd(zr, 0)
    };
    var Er, Od;

    function Mr(e, t) {
      bi = Rd(function() {
        e(Ke.unstable_now())
      }, t)
    }
    Ke.unstable_IdlePriority = 5;
    Ke.unstable_ImmediatePriority = 1;
    Ke.unstable_LowPriority = 4;
    Ke.unstable_NormalPriority = 3;
    Ke.unstable_Profiling = null;
    Ke.unstable_UserBlockingPriority = 2;
    Ke.unstable_cancelCallback = function(e) {
      e.callback = null
    };
    Ke.unstable_forceFrameRate = function(e) {
      0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Nd = 0 < e ? Math.floor(1e3 / e) : 5
    };
    Ke.unstable_getCurrentPriorityLevel = function() {
      return Rt
    };
    Ke.unstable_next = function(e) {
      switch (Rt) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = Rt
      }
      var n = Rt;
      Rt = t;
      try {
        return e()
      } finally {
        Rt = n
      }
    };
    Ke.unstable_requestPaint = function() {
      Or = !0
    };
    Ke.unstable_runWithPriority = function(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3
      }
      var n = Rt;
      Rt = e;
      try {
        return t()
      } finally {
        Rt = n
      }
    };
    Ke.unstable_scheduleCallback = function(e, t, n) {
      var l = Ke.unstable_now();
      switch (typeof n == "object" && n !== null ? (n = n.delay, n = typeof n == "number" && 0 < n ? l + n : l) : n = l, e) {
        case 1:
          var i = -1;
          break;
        case 2:
          i = 250;
          break;
        case 5:
          i = 1073741823;
          break;
        case 4:
          i = 1e4;
          break;
        default:
          i = 5e3
      }
      return i = n + i, e = {
        id: rp++,
        callback: t,
        priorityLevel: e,
        startTime: n,
        expirationTime: i,
        sortIndex: -1
      }, n > l ? (e.sortIndex = n, Cr(ol, e), Bn(Dn) === null && e === Bn(ol) && (vi ? (Md(bi), bi = -1) : vi = !0, Mr(Rr, n - l))) : (e.sortIndex = i, Cr(Dn, e), mi || kr || (mi = !0, va || (va = !0, ma()))), e
    };
    Ke.unstable_shouldYield = Dd;
    Ke.unstable_wrapCallback = function(e) {
      var t = Rt;
      return function() {
        var n = Rt;
        Rt = t;
        try {
          return e.apply(this, arguments)
        } finally {
          Rt = n
        }
      }
    }
  });
  var _d = Tn(($v, Hd) => {
    "use strict";
    Hd.exports = Wd()
  });
  var jd = Tn(Lt => {
    "use strict";
    var up = pi();

    function Ud(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n])
      }
      return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function sl() {}
    var Nt = {
        d: {
          f: sl,
          r: function() {
            throw Error(Ud(522))
          },
          D: sl,
          C: sl,
          L: sl,
          m: sl,
          X: sl,
          S: sl,
          M: sl
        },
        p: 0,
        findDOMNode: null
      },
      cp = Symbol.for("react.portal");

    function dp(e, t, n) {
      var l = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: cp,
        key: l == null ? null : "" + l,
        children: e,
        containerInfo: t,
        implementation: n
      }
    }
    var Si = up.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function Ro(e, t) {
      if (e === "font") return "";
      if (typeof t == "string") return t === "use-credentials" ? t : ""
    }
    Lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Nt;
    Lt.createPortal = function(e, t) {
      var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(Ud(299));
      return dp(e, t, null, n)
    };
    Lt.flushSync = function(e) {
      var t = Si.T,
        n = Nt.p;
      try {
        if (Si.T = null, Nt.p = 2, e) return e()
      } finally {
        Si.T = t, Nt.p = n, Nt.d.f()
      }
    };
    Lt.preconnect = function(e, t) {
      typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, Nt.d.C(e, t))
    };
    Lt.prefetchDNS = function(e) {
      typeof e == "string" && Nt.d.D(e)
    };
    Lt.preinit = function(e, t) {
      if (typeof e == "string" && t && typeof t.as == "string") {
        var n = t.as,
          l = Ro(n, t.crossOrigin),
          i = typeof t.integrity == "string" ? t.integrity : void 0,
          o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
        n === "style" ? Nt.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
          crossOrigin: l,
          integrity: i,
          fetchPriority: o
        }) : n === "script" && Nt.d.X(e, {
          crossOrigin: l,
          integrity: i,
          fetchPriority: o,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0
        })
      }
    };
    Lt.preinitModule = function(e, t) {
      if (typeof e == "string")
        if (typeof t == "object" && t !== null) {
          if (t.as == null || t.as === "script") {
            var n = Ro(t.as, t.crossOrigin);
            Nt.d.M(e, {
              crossOrigin: n,
              integrity: typeof t.integrity == "string" ? t.integrity : void 0,
              nonce: typeof t.nonce == "string" ? t.nonce : void 0
            })
          }
        } else t == null && Nt.d.M(e)
    };
    Lt.preload = function(e, t) {
      if (typeof e == "string" && typeof t == "object" && t !== null && typeof t.as == "string") {
        var n = t.as,
          l = Ro(n, t.crossOrigin);
        Nt.d.L(e, n, {
          crossOrigin: l,
          integrity: typeof t.integrity == "string" ? t.integrity : void 0,
          nonce: typeof t.nonce == "string" ? t.nonce : void 0,
          type: typeof t.type == "string" ? t.type : void 0,
          fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
          referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
          imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
          imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
          media: typeof t.media == "string" ? t.media : void 0
        })
      }
    };
    Lt.preloadModule = function(e, t) {
      if (typeof e == "string")
        if (t) {
          var n = Ro(t.as, t.crossOrigin);
          Nt.d.m(e, {
            as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
            crossOrigin: n,
            integrity: typeof t.integrity == "string" ? t.integrity : void 0
          })
        } else Nt.d.m(e)
    };
    Lt.requestFormReset = function(e) {
      Nt.d.r(e)
    };
    Lt.unstable_batchedUpdates = function(e, t) {
      return e(t)
    };
    Lt.useFormState = function(e, t, n) {
      return Si.H.useFormState(e, t, n)
    };
    Lt.useFormStatus = function() {
      return Si.H.useHostTransitionStatus()
    };
    Lt.version = "19.2.7"
  });
  var qd = Tn((Yv, $d) => {
    "use strict";

    function Gd() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gd)
      } catch (e) {
        console.error(e)
      }
    }
    Gd(), $d.exports = jd()
  });
  var ny = Tn(nr => {
    "use strict";
    var yt = _d(),
      pg = pi(),
      fp = qd();

    function L(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n])
      }
      return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function mg(e) {
      return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }

    function oo(e) {
      var t = e,
        n = e;
      if (e.alternate)
        for (; t.return;) t = t.return;
      else {
        e = t;
        do t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return; while (e)
      }
      return t.tag === 3 ? n : null
    }

    function vg(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
      }
      return null
    }

    function bg(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
      }
      return null
    }

    function Yd(e) {
      if (oo(e) !== e) throw Error(L(188))
    }

    function gp(e) {
      var t = e.alternate;
      if (!t) {
        if (t = oo(e), t === null) throw Error(L(188));
        return t !== e ? null : e
      }
      for (var n = e, l = t;;) {
        var i = n.return;
        if (i === null) break;
        var o = i.alternate;
        if (o === null) {
          if (l = i.return, l !== null) {
            n = l;
            continue
          }
          break
        }
        if (i.child === o.child) {
          for (o = i.child; o;) {
            if (o === n) return Yd(i), e;
            if (o === l) return Yd(i), t;
            o = o.sibling
          }
          throw Error(L(188))
        }
        if (n.return !== l.return) n = i, l = o;
        else {
          for (var r = !1, u = i.child; u;) {
            if (u === n) {
              r = !0, n = i, l = o;
              break
            }
            if (u === l) {
              r = !0, l = i, n = o;
              break
            }
            u = u.sibling
          }
          if (!r) {
            for (u = o.child; u;) {
              if (u === n) {
                r = !0, n = o, l = i;
                break
              }
              if (u === l) {
                r = !0, l = o, n = i;
                break
              }
              u = u.sibling
            }
            if (!r) throw Error(L(189))
          }
        }
        if (n.alternate !== l) throw Error(L(190))
      }
      if (n.tag !== 3) throw Error(L(188));
      return n.stateNode.current === n ? e : t
    }

    function Sg(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (t = Sg(e), t !== null) return t;
        e = e.sibling
      }
      return null
    }
    var qe = Object.assign,
      hp = Symbol.for("react.element"),
      Mo = Symbol.for("react.transitional.element"),
      Ci = Symbol.for("react.portal"),
      Ta = Symbol.for("react.fragment"),
      xg = Symbol.for("react.strict_mode"),
      fu = Symbol.for("react.profiler"),
      Ag = Symbol.for("react.consumer"),
      qn = Symbol.for("react.context"),
      sc = Symbol.for("react.forward_ref"),
      gu = Symbol.for("react.suspense"),
      hu = Symbol.for("react.suspense_list"),
      rc = Symbol.for("react.memo"),
      rl = Symbol.for("react.lazy"),
      yu = Symbol.for("react.activity"),
      yp = Symbol.for("react.memo_cache_sentinel"),
      Kd = Symbol.iterator;

    function xi(e) {
      return e === null || typeof e != "object" ? null : (e = Kd && e[Kd] || e["@@iterator"], typeof e == "function" ? e : null)
    }
    var pp = Symbol.for("react.client.reference");

    function pu(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.$$typeof === pp ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case Ta:
          return "Fragment";
        case fu:
          return "Profiler";
        case xg:
          return "StrictMode";
        case gu:
          return "Suspense";
        case hu:
          return "SuspenseList";
        case yu:
          return "Activity"
      }
      if (typeof e == "object") switch (e.$$typeof) {
        case Ci:
          return "Portal";
        case qn:
          return e.displayName || "Context";
        case Ag:
          return (e._context.displayName || "Context") + ".Consumer";
        case sc:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case rc:
          return t = e.displayName || null, t !== null ? t : pu(e.type) || "Memo";
        case rl:
          t = e._payload, e = e._init;
          try {
            return pu(e(t))
          } catch {}
      }
      return null
    }
    var ki = Array.isArray,
      le = pg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Be = fp.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Vl = {
        pending: !1,
        data: null,
        method: null,
        action: null
      },
      mu = [],
      Ba = -1;

    function On(e) {
      return {
        current: e
      }
    }

    function St(e) {
      0 > Ba || (e.current = mu[Ba], mu[Ba] = null, Ba--)
    }

    function _e(e, t) {
      Ba++, mu[Ba] = e.current, e.current = t
    }
    var kn = On(null),
      Xi = On(null),
      bl = On(null),
      ds = On(null);

    function fs(e, t) {
      switch (_e(bl, t), _e(Xi, e), _e(kn, null), t.nodeType) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Pf(e) : 0;
          break;
        default:
          if (e = t.tagName, t = t.namespaceURI) t = Pf(t), e = $0(t, e);
          else switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0
          }
      }
      St(kn), _e(kn, e)
    }

    function qa() {
      St(kn), St(Xi), St(bl)
    }

    function vu(e) {
      e.memoizedState !== null && _e(ds, e);
      var t = kn.current,
        n = $0(t, e.type);
      t !== n && (_e(Xi, e), _e(kn, n))
    }

    function gs(e) {
      Xi.current === e && (St(kn), St(Xi)), ds.current === e && (St(ds), lo._currentValue = Vl)
    }
    var Nr, Xd;

    function Yl(e) {
      if (Nr === void 0) try {
        throw Error()
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Nr = t && t[1] || "", Xd = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
      }
      return `
` + Nr + e + Xd
    }
    var Lr = !1;

    function Dr(e, t) {
      if (!e || Lr) return "";
      Lr = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var l = {
          DetermineComponentFrameRoot: function() {
            try {
              if (t) {
                var g = function() {
                  throw Error()
                };
                if (Object.defineProperty(g.prototype, "props", {
                    set: function() {
                      throw Error()
                    }
                  }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(g, [])
                  } catch (v) {
                    var h = v
                  }
                  Reflect.construct(e, [], g)
                } else {
                  try {
                    g.call()
                  } catch (v) {
                    h = v
                  }
                  e.call(g.prototype)
                }
              } else {
                try {
                  throw Error()
                } catch (v) {
                  h = v
                }(g = e()) && typeof g.catch == "function" && g.catch(function() {})
              }
            } catch (v) {
              if (v && h && typeof v.stack == "string") return [v.stack, h.stack]
            }
            return [null, null]
          }
        };
        l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var i = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
        i && i.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot"
        });
        var o = l.DetermineComponentFrameRoot(),
          r = o[0],
          u = o[1];
        if (r && u) {
          var d = r.split(`
`),
            f = u.split(`
`);
          for (i = l = 0; l < d.length && !d[l].includes("DetermineComponentFrameRoot");) l++;
          for (; i < f.length && !f[i].includes("DetermineComponentFrameRoot");) i++;
          if (l === d.length || i === f.length)
            for (l = d.length - 1, i = f.length - 1; 1 <= l && 0 <= i && d[l] !== f[i];) i--;
          for (; 1 <= l && 0 <= i; l--, i--)
            if (d[l] !== f[i]) {
              if (l !== 1 || i !== 1)
                do
                  if (l--, i--, 0 > i || d[l] !== f[i]) {
                    var c = `
` + d[l].replace(" at new ", " at ");
                    return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c
                  } while (1 <= l && 0 <= i);
              break
            }
        }
      } finally {
        Lr = !1, Error.prepareStackTrace = n
      }
      return (n = e ? e.displayName || e.name : "") ? Yl(n) : ""
    }

    function mp(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Yl(e.type);
        case 16:
          return Yl("Lazy");
        case 13:
          return e.child !== t && t !== null ? Yl("Suspense Fallback") : Yl("Suspense");
        case 19:
          return Yl("SuspenseList");
        case 0:
        case 15:
          return Dr(e.type, !1);
        case 11:
          return Dr(e.type.render, !1);
        case 1:
          return Dr(e.type, !0);
        case 31:
          return Yl("Activity");
        default:
          return ""
      }
    }

    function Qd(e) {
      try {
        var t = "",
          n = null;
        do t += mp(e, n), n = e, e = e.return; while (e);
        return t
      } catch (l) {
        return `
Error generating stack: ` + l.message + `
` + l.stack
      }
    }
    var bu = Object.prototype.hasOwnProperty,
      uc = yt.unstable_scheduleCallback,
      Wr = yt.unstable_cancelCallback,
      vp = yt.unstable_shouldYield,
      bp = yt.unstable_requestPaint,
      Zt = yt.unstable_now,
      Sp = yt.unstable_getCurrentPriorityLevel,
      wg = yt.unstable_ImmediatePriority,
      Tg = yt.unstable_UserBlockingPriority,
      hs = yt.unstable_NormalPriority,
      xp = yt.unstable_LowPriority,
      Bg = yt.unstable_IdlePriority,
      Ap = yt.log,
      wp = yt.unstable_setDisableYieldValue,
      so = null,
      Jt = null;

    function hl(e) {
      if (typeof Ap == "function" && wp(e), Jt && typeof Jt.setStrictMode == "function") try {
        Jt.setStrictMode(so, e)
      } catch {}
    }
    var Ft = Math.clz32 ? Math.clz32 : zp,
      Tp = Math.log,
      Bp = Math.LN2;

    function zp(e) {
      return e >>>= 0, e === 0 ? 32 : 31 - (Tp(e) / Bp | 0) | 0
    }
    var No = 256,
      Lo = 262144,
      Do = 4194304;

    function Kl(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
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
          return e
      }
    }

    function js(e, t, n) {
      var l = e.pendingLanes;
      if (l === 0) return 0;
      var i = 0,
        o = e.suspendedLanes,
        r = e.pingedLanes;
      e = e.warmLanes;
      var u = l & 134217727;
      return u !== 0 ? (l = u & ~o, l !== 0 ? i = Kl(l) : (r &= u, r !== 0 ? i = Kl(r) : n || (n = u & ~e, n !== 0 && (i = Kl(n))))) : (u = l & ~o, u !== 0 ? i = Kl(u) : r !== 0 ? i = Kl(r) : n || (n = l & ~e, n !== 0 && (i = Kl(n)))), i === 0 ? 0 : t !== 0 && t !== i && (t & o) === 0 && (o = i & -i, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : i
    }

    function ro(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }

    function Ep(e, t) {
      switch (e) {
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
          return -1
      }
    }

    function zg() {
      var e = Do;
      return Do <<= 1, (Do & 62914560) === 0 && (Do = 4194304), e
    }

    function Hr(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t
    }

    function uo(e, t) {
      e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0)
    }

    function Cp(e, t, n, l, i, o) {
      var r = e.pendingLanes;
      e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
      var u = e.entanglements,
        d = e.expirationTimes,
        f = e.hiddenUpdates;
      for (n = r & ~n; 0 < n;) {
        var c = 31 - Ft(n),
          g = 1 << c;
        u[c] = 0, d[c] = -1;
        var h = f[c];
        if (h !== null)
          for (f[c] = null, c = 0; c < h.length; c++) {
            var v = h[c];
            v !== null && (v.lane &= -536870913)
          }
        n &= ~g
      }
      l !== 0 && Eg(e, l, 0), o !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(r & ~t))
    }

    function Eg(e, t, n) {
      e.pendingLanes |= t, e.suspendedLanes &= ~t;
      var l = 31 - Ft(t);
      e.entangledLanes |= t, e.entanglements[l] = e.entanglements[l] | 1073741824 | n & 261930
    }

    function Cg(e, t) {
      var n = e.entangledLanes |= t;
      for (e = e.entanglements; n;) {
        var l = 31 - Ft(n),
          i = 1 << l;
        i & t | e[l] & t && (e[l] |= t), n &= ~i
      }
    }

    function kg(e, t) {
      var n = t & -t;
      return n = (n & 42) !== 0 ? 1 : cc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    }

    function cc(e) {
      switch (e) {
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
          e = 0
      }
      return e
    }

    function dc(e) {
      return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function Og() {
      var e = Be.p;
      return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : P0(e.type))
    }

    function Vd(e, t) {
      var n = Be.p;
      try {
        return Be.p = e, t()
      } finally {
        Be.p = n
      }
    }
    var Ml = Math.random().toString(36).slice(2),
      wt = "__reactFiber$" + Ml,
      $t = "__reactProps$" + Ml,
      ei = "__reactContainer$" + Ml,
      Su = "__reactEvents$" + Ml,
      kp = "__reactListeners$" + Ml,
      Op = "__reactHandles$" + Ml,
      Id = "__reactResources$" + Ml,
      co = "__reactMarker$" + Ml;

    function fc(e) {
      delete e[wt], delete e[$t], delete e[Su], delete e[kp], delete e[Op]
    }

    function za(e) {
      var t = e[wt];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if (t = n[ei] || n[wt]) {
          if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
            for (e = ag(e); e !== null;) {
              if (n = e[wt]) return n;
              e = ag(e)
            }
          return t
        }
        e = n, n = e.parentNode
      }
      return null
    }

    function ti(e) {
      if (e = e[wt] || e[ei]) {
        var t = e.tag;
        if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e
      }
      return null
    }

    function Oi(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(L(33))
    }

    function Wa(e) {
      var t = e[Id];
      return t || (t = e[Id] = {
        hoistableStyles: new Map,
        hoistableScripts: new Map
      }), t
    }

    function bt(e) {
      e[co] = !0
    }
    var Rg = new Set,
      Mg = {};

    function aa(e, t) {
      Ya(e, t), Ya(e + "Capture", t)
    }

    function Ya(e, t) {
      for (Mg[e] = t, e = 0; e < t.length; e++) Rg.add(t[e])
    }
    var Rp = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
      Zd = {},
      Jd = {};

    function Mp(e) {
      return bu.call(Jd, e) ? !0 : bu.call(Zd, e) ? !1 : Rp.test(e) ? Jd[e] = !0 : (Zd[e] = !0, !1)
    }

    function Zo(e, t, n) {
      if (Mp(t))
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
              e.removeAttribute(t);
              return;
            case "boolean":
              var l = t.toLowerCase().slice(0, 5);
              if (l !== "data-" && l !== "aria-") {
                e.removeAttribute(t);
                return
              }
          }
          e.setAttribute(t, "" + n)
        }
    }

    function Wo(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(t);
            return
        }
        e.setAttribute(t, "" + n)
      }
    }

    function Wn(e, t, n, l) {
      if (l === null) e.removeAttribute(n);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            e.removeAttribute(n);
            return
        }
        e.setAttributeNS(t, n, "" + l)
      }
    }

    function sn(e) {
      switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return ""
      }
    }

    function Ng(e) {
      var t = e.type;
      return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }

    function Np(e, t, n) {
      var l = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (!e.hasOwnProperty(t) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
        var i = l.get,
          o = l.set;
        return Object.defineProperty(e, t, {
          configurable: !0,
          get: function() {
            return i.call(this)
          },
          set: function(r) {
            n = "" + r, o.call(this, r)
          }
        }), Object.defineProperty(e, t, {
          enumerable: l.enumerable
        }), {
          getValue: function() {
            return n
          },
          setValue: function(r) {
            n = "" + r
          },
          stopTracking: function() {
            e._valueTracker = null, delete e[t]
          }
        }
      }
    }

    function xu(e) {
      if (!e._valueTracker) {
        var t = Ng(e) ? "checked" : "value";
        e._valueTracker = Np(e, t, "" + e[t])
      }
    }

    function Lg(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        l = "";
      return e && (l = Ng(e) ? e.checked ? "true" : "false" : e.value), e = l, e !== n ? (t.setValue(e), !0) : !1
    }

    function ys(e) {
      if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
      try {
        return e.activeElement || e.body
      } catch {
        return e.body
      }
    }
    var Lp = /[\n"\\]/g;

    function cn(e) {
      return e.replace(Lp, function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " "
      })
    }

    function Au(e, t, n, l, i, o, r, u) {
      e.name = "", r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.type = r : e.removeAttribute("type"), t != null ? r === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + sn(t)) : e.value !== "" + sn(t) && (e.value = "" + sn(t)) : r !== "submit" && r !== "reset" || e.removeAttribute("value"), t != null ? wu(e, r, sn(t)) : n != null ? wu(e, r, sn(n)) : l != null && e.removeAttribute("value"), i == null && o != null && (e.defaultChecked = !!o), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? e.name = "" + sn(u) : e.removeAttribute("name")
    }

    function Dg(e, t, n, l, i, o, r, u) {
      if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
        if (!(o !== "submit" && o !== "reset" || t != null)) {
          xu(e);
          return
        }
        n = n != null ? "" + sn(n) : "", t = t != null ? "" + sn(t) : n, u || t === e.value || (e.value = t), e.defaultValue = t
      }
      l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, e.checked = u ? e.checked : !!l, e.defaultChecked = !!l, r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.name = r), xu(e)
    }

    function wu(e, t, n) {
      t === "number" && ys(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
    }

    function Ha(e, t, n, l) {
      if (e = e.options, t) {
        t = {};
        for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && l && (e[n].defaultSelected = !0)
      } else {
        for (n = "" + sn(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            e[i].selected = !0, l && (e[i].defaultSelected = !0);
            return
          }
          t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
      }
    }

    function Wg(e, t, n) {
      if (t != null && (t = "" + sn(t), t !== e.value && (e.value = t), n == null)) {
        e.defaultValue !== t && (e.defaultValue = t);
        return
      }
      e.defaultValue = n != null ? "" + sn(n) : ""
    }

    function Hg(e, t, n, l) {
      if (t == null) {
        if (l != null) {
          if (n != null) throw Error(L(92));
          if (ki(l)) {
            if (1 < l.length) throw Error(L(93));
            l = l[0]
          }
          n = l
        }
        n == null && (n = ""), t = n
      }
      n = sn(t), e.defaultValue = n, l = e.textContent, l === n && l !== "" && l !== null && (e.value = l), xu(e)
    }

    function Ka(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return
        }
      }
      e.textContent = t
    }
    var Dp = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function Fd(e, t, n) {
      var l = t.indexOf("--") === 0;
      n == null || typeof n == "boolean" || n === "" ? l ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : l ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Dp.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
    }

    function _g(e, t, n) {
      if (t != null && typeof t != "object") throw Error(L(62));
      if (e = e.style, n != null) {
        for (var l in n) !n.hasOwnProperty(l) || t != null && t.hasOwnProperty(l) || (l.indexOf("--") === 0 ? e.setProperty(l, "") : l === "float" ? e.cssFloat = "" : e[l] = "");
        for (var i in t) l = t[i], t.hasOwnProperty(i) && n[i] !== l && Fd(e, i, l)
      } else
        for (var o in t) t.hasOwnProperty(o) && Fd(e, o, t[o])
    }

    function gc(e) {
      if (e.indexOf("-") === -1) return !1;
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0
      }
    }
    var Wp = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"]
      ]),
      Hp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function Jo(e) {
      return Hp.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }

    function Yn() {}
    var Tu = null;

    function hc(e) {
      return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
    }
    var Ea = null,
      _a = null;

    function Pd(e) {
      var t = ti(e);
      if (t && (e = t.stateNode)) {
        var n = e[$t] || null;
        e: switch (e = t.stateNode, t.type) {
          case "input":
            if (Au(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (n = n.querySelectorAll('input[name="' + cn("" + t) + '"][type="radio"]'), t = 0; t < n.length; t++) {
                var l = n[t];
                if (l !== e && l.form === e.form) {
                  var i = l[$t] || null;
                  if (!i) throw Error(L(90));
                  Au(l, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name)
                }
              }
              for (t = 0; t < n.length; t++) l = n[t], l.form === e.form && Lg(l)
            }
            break e;
          case "textarea":
            Wg(e, n.value, n.defaultValue);
            break e;
          case "select":
            t = n.value, t != null && Ha(e, !!n.multiple, t, !1)
        }
      }
    }
    var _r = !1;

    function Ug(e, t, n) {
      if (_r) return e(t, n);
      _r = !0;
      try {
        var l = e(t);
        return l
      } finally {
        if (_r = !1, (Ea !== null || _a !== null) && (Fs(), Ea && (t = Ea, e = _a, _a = Ea = null, Pd(t), e)))
          for (t = 0; t < e.length; t++) Pd(e[t])
      }
    }

    function Qi(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var l = n[$t] || null;
      if (l === null) return null;
      n = l[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (l = !l.disabled) || (e = e.type, l = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !l;
          break e;
        default:
          e = !1
      }
      if (e) return null;
      if (n && typeof n != "function") throw Error(L(231, t, typeof n));
      return n
    }
    var In = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
      Bu = !1;
    if (In) try {
      ba = {}, Object.defineProperty(ba, "passive", {
        get: function() {
          Bu = !0
        }
      }), window.addEventListener("test", ba, ba), window.removeEventListener("test", ba, ba)
    } catch {
      Bu = !1
    }
    var ba, yl = null,
      yc = null,
      Fo = null;

    function jg() {
      if (Fo) return Fo;
      var e, t = yc,
        n = t.length,
        l, i = "value" in yl ? yl.value : yl.textContent,
        o = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var r = n - e;
      for (l = 1; l <= r && t[n - l] === i[o - l]; l++);
      return Fo = i.slice(e, 1 < l ? 1 - l : void 0)
    }

    function Po(e) {
      var t = e.keyCode;
      return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
    }

    function Ho() {
      return !0
    }

    function ef() {
      return !1
    }

    function qt(e) {
      function t(n, l, i, o, r) {
        this._reactName = n, this._targetInst = i, this.type = l, this.nativeEvent = o, this.target = r, this.currentTarget = null;
        for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ho : ef, this.isPropagationStopped = ef, this
      }
      return qe(t.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ho)
        },
        stopPropagation: function() {
          var n = this.nativeEvent;
          n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ho)
        },
        persist: function() {},
        isPersistent: Ho
      }), t
    }
    var ia = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
          return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
      },
      Gs = qt(ia),
      fo = qe({}, ia, {
        view: 0,
        detail: 0
      }),
      _p = qt(fo),
      Ur, jr, Ai, $s = qe({}, fo, {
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
        getModifierState: pc,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
          return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
          return "movementX" in e ? e.movementX : (e !== Ai && (Ai && e.type === "mousemove" ? (Ur = e.screenX - Ai.screenX, jr = e.screenY - Ai.screenY) : jr = Ur = 0, Ai = e), Ur)
        },
        movementY: function(e) {
          return "movementY" in e ? e.movementY : jr
        }
      }),
      tf = qt($s),
      Up = qe({}, $s, {
        dataTransfer: 0
      }),
      jp = qt(Up),
      Gp = qe({}, fo, {
        relatedTarget: 0
      }),
      Gr = qt(Gp),
      $p = qe({}, ia, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      }),
      qp = qt($p),
      Yp = qe({}, ia, {
        clipboardData: function(e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
      }),
      Kp = qt(Yp),
      Xp = qe({}, ia, {
        data: 0
      }),
      nf = qt(Xp),
      Qp = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      },
      Vp = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      },
      Ip = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
      };

    function Zp(e) {
      var t = this.nativeEvent;
      return t.getModifierState ? t.getModifierState(e) : (e = Ip[e]) ? !!t[e] : !1
    }

    function pc() {
      return Zp
    }
    var Jp = qe({}, fo, {
        key: function(e) {
          if (e.key) {
            var t = Qp[e.key] || e.key;
            if (t !== "Unidentified") return t
          }
          return e.type === "keypress" ? (e = Po(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vp[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: pc,
        charCode: function(e) {
          return e.type === "keypress" ? Po(e) : 0
        },
        keyCode: function(e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
          return e.type === "keypress" ? Po(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
      }),
      Fp = qt(Jp),
      Pp = qe({}, $s, {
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
      }),
      lf = qt(Pp),
      em = qe({}, fo, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: pc
      }),
      tm = qt(em),
      nm = qe({}, ia, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
      }),
      lm = qt(nm),
      am = qe({}, $s, {
        deltaX: function(e) {
          return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
          return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
      }),
      im = qt(am),
      om = qe({}, ia, {
        newState: 0,
        oldState: 0
      }),
      sm = qt(om),
      rm = [9, 13, 27, 32],
      mc = In && "CompositionEvent" in window,
      Ni = null;
    In && "documentMode" in document && (Ni = document.documentMode);
    var um = In && "TextEvent" in window && !Ni,
      Gg = In && (!mc || Ni && 8 < Ni && 11 >= Ni),
      af = " ",
      of = !1;

    function $g(e, t) {
      switch (e) {
        case "keyup":
          return rm.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1
      }
    }

    function qg(e) {
      return e = e.detail, typeof e == "object" && "data" in e ? e.data : null
    }
    var Ca = !1;

    function cm(e, t) {
      switch (e) {
        case "compositionend":
          return qg(t);
        case "keypress":
          return t.which !== 32 ? null : (of = !0, af);
        case "textInput":
          return e = t.data, e === af && of ? null : e;
        default:
          return null
      }
    }

    function dm(e, t) {
      if (Ca) return e === "compositionend" || !mc && $g(e, t) ? (e = jg(), Fo = yc = yl = null, Ca = !1, e) : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which)
          }
          return null;
        case "compositionend":
          return Gg && t.locale !== "ko" ? null : t.data;
        default:
          return null
      }
    }
    var fm = {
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

    function sf(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!fm[e.type] : t === "textarea"
    }

    function Yg(e, t, n, l) {
      Ea ? _a ? _a.push(l) : _a = [l] : Ea = l, t = Ns(t, "onChange"), 0 < t.length && (n = new Gs("onChange", "change", null, n, l), e.push({
        event: n,
        listeners: t
      }))
    }
    var Li = null,
      Vi = null;

    function gm(e) {
      U0(e, 0)
    }

    function qs(e) {
      var t = Oi(e);
      if (Lg(t)) return e
    }

    function rf(e, t) {
      if (e === "change") return t
    }
    var Kg = !1;
    In && (In ? (Uo = "oninput" in document, Uo || ($r = document.createElement("div"), $r.setAttribute("oninput", "return;"), Uo = typeof $r.oninput == "function"), _o = Uo) : _o = !1, Kg = _o && (!document.documentMode || 9 < document.documentMode));
    var _o, Uo, $r;

    function uf() {
      Li && (Li.detachEvent("onpropertychange", Xg), Vi = Li = null)
    }

    function Xg(e) {
      if (e.propertyName === "value" && qs(Vi)) {
        var t = [];
        Yg(t, Vi, e, hc(e)), Ug(gm, t)
      }
    }

    function hm(e, t, n) {
      e === "focusin" ? (uf(), Li = t, Vi = n, Li.attachEvent("onpropertychange", Xg)) : e === "focusout" && uf()
    }

    function ym(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown") return qs(Vi)
    }

    function pm(e, t) {
      if (e === "click") return qs(t)
    }

    function mm(e, t) {
      if (e === "input" || e === "change") return qs(t)
    }

    function vm(e, t) {
      return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var en = typeof Object.is == "function" ? Object.is : vm;

    function Ii(e, t) {
      if (en(e, t)) return !0;
      if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
      var n = Object.keys(e),
        l = Object.keys(t);
      if (n.length !== l.length) return !1;
      for (l = 0; l < n.length; l++) {
        var i = n[l];
        if (!bu.call(t, i) || !en(e[i], t[i])) return !1
      }
      return !0
    }

    function cf(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e
    }

    function df(e, t) {
      var n = cf(e);
      e = 0;
      for (var l; n;) {
        if (n.nodeType === 3) {
          if (l = e + n.textContent.length, e <= t && l >= t) return {
            node: n,
            offset: t - e
          };
          e = l
        }
        e: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break e
            }
            n = n.parentNode
          }
          n = void 0
        }
        n = cf(n)
      }
    }

    function Qg(e, t) {
      return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Qg(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }

    function Vg(e) {
      e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
      for (var t = ys(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == "string"
        } catch {
          n = !1
        }
        if (n) e = t.contentWindow;
        else break;
        t = ys(e.document)
      }
      return t
    }

    function vc(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var bm = In && "documentMode" in document && 11 >= document.documentMode,
      ka = null,
      zu = null,
      Di = null,
      Eu = !1;

    function ff(e, t, n) {
      var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Eu || ka == null || ka !== ys(l) || (l = ka, "selectionStart" in l && vc(l) ? l = {
        start: l.selectionStart,
        end: l.selectionEnd
      } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
        anchorNode: l.anchorNode,
        anchorOffset: l.anchorOffset,
        focusNode: l.focusNode,
        focusOffset: l.focusOffset
      }), Di && Ii(Di, l) || (Di = l, l = Ns(zu, "onSelect"), 0 < l.length && (t = new Gs("onSelect", "select", null, t, n), e.push({
        event: t,
        listeners: l
      }), t.target = ka)))
    }

    function ql(e, t) {
      var n = {};
      return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n
    }
    var Oa = {
        animationend: ql("Animation", "AnimationEnd"),
        animationiteration: ql("Animation", "AnimationIteration"),
        animationstart: ql("Animation", "AnimationStart"),
        transitionrun: ql("Transition", "TransitionRun"),
        transitionstart: ql("Transition", "TransitionStart"),
        transitioncancel: ql("Transition", "TransitionCancel"),
        transitionend: ql("Transition", "TransitionEnd")
      },
      qr = {},
      Ig = {};
    In && (Ig = document.createElement("div").style, "AnimationEvent" in window || (delete Oa.animationend.animation, delete Oa.animationiteration.animation, delete Oa.animationstart.animation), "TransitionEvent" in window || delete Oa.transitionend.transition);

    function oa(e) {
      if (qr[e]) return qr[e];
      if (!Oa[e]) return e;
      var t = Oa[e],
        n;
      for (n in t)
        if (t.hasOwnProperty(n) && n in Ig) return qr[e] = t[n];
      return e
    }
    var Zg = oa("animationend"),
      Jg = oa("animationiteration"),
      Fg = oa("animationstart"),
      Sm = oa("transitionrun"),
      xm = oa("transitionstart"),
      Am = oa("transitioncancel"),
      Pg = oa("transitionend"),
      eh = new Map,
      Cu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    Cu.push("scrollEnd");

    function bn(e, t) {
      eh.set(e, t), aa(t, [e])
    }
    var ps = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
          var t = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
            error: e
          });
          if (!window.dispatchEvent(t)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", e);
          return
        }
        console.error(e)
      },
      on = [],
      Ra = 0,
      bc = 0;

    function Ys() {
      for (var e = Ra, t = bc = Ra = 0; t < e;) {
        var n = on[t];
        on[t++] = null;
        var l = on[t];
        on[t++] = null;
        var i = on[t];
        on[t++] = null;
        var o = on[t];
        if (on[t++] = null, l !== null && i !== null) {
          var r = l.pending;
          r === null ? i.next = i : (i.next = r.next, r.next = i), l.pending = i
        }
        o !== 0 && th(n, i, o)
      }
    }

    function Ks(e, t, n, l) {
      on[Ra++] = e, on[Ra++] = t, on[Ra++] = n, on[Ra++] = l, bc |= l, e.lanes |= l, e = e.alternate, e !== null && (e.lanes |= l)
    }

    function Sc(e, t, n, l) {
      return Ks(e, t, n, l), ms(e)
    }

    function sa(e, t) {
      return Ks(e, null, null, t), ms(e)
    }

    function th(e, t, n) {
      e.lanes |= n;
      var l = e.alternate;
      l !== null && (l.lanes |= n);
      for (var i = !1, o = e.return; o !== null;) o.childLanes |= n, l = o.alternate, l !== null && (l.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (i = !0)), e = o, o = o.return;
      return e.tag === 3 ? (o = e.stateNode, i && t !== null && (i = 31 - Ft(n), e = o.hiddenUpdates, l = e[i], l === null ? e[i] = [t] : l.push(t), t.lane = n | 536870912), o) : null
    }

    function ms(e) {
      if (50 < Yi) throw Yi = 0, Iu = null, Error(L(185));
      for (var t = e.return; t !== null;) e = t, t = e.return;
      return e.tag === 3 ? e.stateNode : null
    }
    var Ma = {};

    function wm(e, t, n, l) {
      this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function Vt(e, t, n, l) {
      return new wm(e, t, n, l)
    }

    function xc(e) {
      return e = e.prototype, !(!e || !e.isReactComponent)
    }

    function Xn(e, t) {
      var n = e.alternate;
      return n === null ? (n = Vt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n
    }

    function nh(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
      }), e
    }

    function es(e, t, n, l, i, o) {
      var r = 0;
      if (l = e, typeof e == "function") xc(e) && (r = 1);
      else if (typeof e == "string") r = z1(e, n, kn.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
      else e: switch (e) {
        case yu:
          return e = Vt(31, n, t, i), e.elementType = yu, e.lanes = o, e;
        case Ta:
          return Il(n.children, i, o, t);
        case xg:
          r = 8, i |= 24;
          break;
        case fu:
          return e = Vt(12, n, t, i | 2), e.elementType = fu, e.lanes = o, e;
        case gu:
          return e = Vt(13, n, t, i), e.elementType = gu, e.lanes = o, e;
        case hu:
          return e = Vt(19, n, t, i), e.elementType = hu, e.lanes = o, e;
        default:
          if (typeof e == "object" && e !== null) switch (e.$$typeof) {
            case qn:
              r = 10;
              break e;
            case Ag:
              r = 9;
              break e;
            case sc:
              r = 11;
              break e;
            case rc:
              r = 14;
              break e;
            case rl:
              r = 16, l = null;
              break e
          }
          r = 29, n = Error(L(130, e === null ? "null" : typeof e, "")), l = null
      }
      return t = Vt(r, n, t, i), t.elementType = e, t.type = l, t.lanes = o, t
    }

    function Il(e, t, n, l) {
      return e = Vt(7, e, l, t), e.lanes = n, e
    }

    function Yr(e, t, n) {
      return e = Vt(6, e, null, t), e.lanes = n, e
    }

    function lh(e) {
      var t = Vt(18, null, null, 0);
      return t.stateNode = e, t
    }

    function Kr(e, t, n) {
      return t = Vt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }, t
    }
    var gf = new WeakMap;

    function dn(e, t) {
      if (typeof e == "object" && e !== null) {
        var n = gf.get(e);
        return n !== void 0 ? n : (t = {
          value: e,
          source: t,
          stack: Qd(t)
        }, gf.set(e, t), t)
      }
      return {
        value: e,
        source: t,
        stack: Qd(t)
      }
    }
    var Na = [],
      La = 0,
      vs = null,
      Zi = 0,
      rn = [],
      un = 0,
      Cl = null,
      zn = 1,
      En = "";

    function Gn(e, t) {
      Na[La++] = Zi, Na[La++] = vs, vs = e, Zi = t
    }

    function ah(e, t, n) {
      rn[un++] = zn, rn[un++] = En, rn[un++] = Cl, Cl = e;
      var l = zn;
      e = En;
      var i = 32 - Ft(l) - 1;
      l &= ~(1 << i), n += 1;
      var o = 32 - Ft(t) + i;
      if (30 < o) {
        var r = i - i % 5;
        o = (l & (1 << r) - 1).toString(32), l >>= r, i -= r, zn = 1 << 32 - Ft(t) + i | n << i | l, En = o + e
      } else zn = 1 << o | n << i | l, En = e
    }

    function Ac(e) {
      e.return !== null && (Gn(e, 1), ah(e, 1, 0))
    }

    function wc(e) {
      for (; e === vs;) vs = Na[--La], Na[La] = null, Zi = Na[--La], Na[La] = null;
      for (; e === Cl;) Cl = rn[--un], rn[un] = null, En = rn[--un], rn[un] = null, zn = rn[--un], rn[un] = null
    }

    function ih(e, t) {
      rn[un++] = zn, rn[un++] = En, rn[un++] = Cl, zn = t.id, En = t.overflow, Cl = e
    }
    var Tt = null,
      $e = null,
      ve = !1,
      Sl = null,
      fn = !1,
      ku = Error(L(519));

    function kl(e) {
      var t = Error(L(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw Ji(dn(t, e)), ku
    }

    function hf(e) {
      var t = e.stateNode,
        n = e.type,
        l = e.memoizedProps;
      switch (t[wt] = e, t[$t] = l, n) {
        case "dialog":
          he("cancel", t), he("close", t);
          break;
        case "iframe":
        case "object":
        case "embed":
          he("load", t);
          break;
        case "video":
        case "audio":
          for (n = 0; n < to.length; n++) he(to[n], t);
          break;
        case "source":
          he("error", t);
          break;
        case "img":
        case "image":
        case "link":
          he("error", t), he("load", t);
          break;
        case "details":
          he("toggle", t);
          break;
        case "input":
          he("invalid", t), Dg(t, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
          break;
        case "select":
          he("invalid", t);
          break;
        case "textarea":
          he("invalid", t), Hg(t, l.value, l.defaultValue, l.children)
      }
      n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || l.suppressHydrationWarning === !0 || G0(t.textContent, n) ? (l.popover != null && (he("beforetoggle", t), he("toggle", t)), l.onScroll != null && he("scroll", t), l.onScrollEnd != null && he("scrollend", t), l.onClick != null && (t.onclick = Yn), t = !0) : t = !1, t || kl(e, !0)
    }

    function yf(e) {
      for (Tt = e.return; Tt;) switch (Tt.tag) {
        case 5:
        case 31:
        case 13:
          fn = !1;
          return;
        case 27:
        case 3:
          fn = !0;
          return;
        default:
          Tt = Tt.return
      }
    }

    function Sa(e) {
      if (e !== Tt) return !1;
      if (!ve) return yf(e), ve = !0, !1;
      var t = e.tag,
        n;
      if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ec(e.type, e.memoizedProps)), n = !n), n && $e && kl(e), yf(e), t === 13) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(317));
        $e = lg(e)
      } else if (t === 31) {
        if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(317));
        $e = lg(e)
      } else t === 27 ? (t = $e, Nl(e.type) ? (e = ac, ac = null, $e = e) : $e = t) : $e = Tt ? hn(e.stateNode.nextSibling) : null;
      return !0
    }

    function Pl() {
      $e = Tt = null, ve = !1
    }

    function Xr() {
      var e = Sl;
      return e !== null && (jt === null ? jt = e : jt.push.apply(jt, e), Sl = null), e
    }

    function Ji(e) {
      Sl === null ? Sl = [e] : Sl.push(e)
    }
    var Ou = On(null),
      ra = null,
      Kn = null;

    function cl(e, t, n) {
      _e(Ou, t._currentValue), t._currentValue = n
    }

    function Qn(e) {
      e._currentValue = Ou.current, St(Ou)
    }

    function Ru(e, t, n) {
      for (; e !== null;) {
        var l = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t, l !== null && (l.childLanes |= t)) : l !== null && (l.childLanes & t) !== t && (l.childLanes |= t), e === n) break;
        e = e.return
      }
    }

    function Mu(e, t, n, l) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null;) {
        var o = i.dependencies;
        if (o !== null) {
          var r = i.child;
          o = o.firstContext;
          e: for (; o !== null;) {
            var u = o;
            o = i;
            for (var d = 0; d < t.length; d++)
              if (u.context === t[d]) {
                o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), Ru(o.return, n, e), l || (r = null);
                break e
              } o = u.next
          }
        } else if (i.tag === 18) {
          if (r = i.return, r === null) throw Error(L(341));
          r.lanes |= n, o = r.alternate, o !== null && (o.lanes |= n), Ru(r, n, e), r = null
        } else r = i.child;
        if (r !== null) r.return = i;
        else
          for (r = i; r !== null;) {
            if (r === e) {
              r = null;
              break
            }
            if (i = r.sibling, i !== null) {
              i.return = r.return, r = i;
              break
            }
            r = r.return
          }
        i = r
      }
    }

    function ni(e, t, n, l) {
      e = null;
      for (var i = t, o = !1; i !== null;) {
        if (!o) {
          if ((i.flags & 524288) !== 0) o = !0;
          else if ((i.flags & 262144) !== 0) break
        }
        if (i.tag === 10) {
          var r = i.alternate;
          if (r === null) throw Error(L(387));
          if (r = r.memoizedProps, r !== null) {
            var u = i.type;
            en(i.pendingProps.value, r.value) || (e !== null ? e.push(u) : e = [u])
          }
        } else if (i === ds.current) {
          if (r = i.alternate, r === null) throw Error(L(387));
          r.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(lo) : e = [lo])
        }
        i = i.return
      }
      e !== null && Mu(t, e, n, l), t.flags |= 262144
    }

    function bs(e) {
      for (e = e.firstContext; e !== null;) {
        if (!en(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next
      }
      return !1
    }

    function ea(e) {
      ra = e, Kn = null, e = e.dependencies, e !== null && (e.firstContext = null)
    }

    function Bt(e) {
      return oh(ra, e)
    }

    function jo(e, t) {
      return ra === null && ea(e), oh(e, t)
    }

    function oh(e, t) {
      var n = t._currentValue;
      if (t = {
          context: t,
          memoizedValue: n,
          next: null
        }, Kn === null) {
        if (e === null) throw Error(L(308));
        Kn = t, e.dependencies = {
          lanes: 0,
          firstContext: t
        }, e.flags |= 524288
      } else Kn = Kn.next = t;
      return n
    }
    var Tm = typeof AbortController < "u" ? AbortController : function() {
        var e = [],
          t = this.signal = {
            aborted: !1,
            addEventListener: function(n, l) {
              e.push(l)
            }
          };
        this.abort = function() {
          t.aborted = !0, e.forEach(function(n) {
            return n()
          })
        }
      },
      Bm = yt.unstable_scheduleCallback,
      zm = yt.unstable_NormalPriority,
      dt = {
        $$typeof: qn,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      };

    function Tc() {
      return {
        controller: new Tm,
        data: new Map,
        refCount: 0
      }
    }

    function go(e) {
      e.refCount--, e.refCount === 0 && Bm(zm, function() {
        e.controller.abort()
      })
    }
    var Wi = null,
      Nu = 0,
      Xa = 0,
      Ua = null;

    function Em(e, t) {
      if (Wi === null) {
        var n = Wi = [];
        Nu = 0, Xa = Ic(), Ua = {
          status: "pending",
          value: void 0,
          then: function(l) {
            n.push(l)
          }
        }
      }
      return Nu++, t.then(pf, pf), t
    }

    function pf() {
      if (--Nu === 0 && Wi !== null) {
        Ua !== null && (Ua.status = "fulfilled");
        var e = Wi;
        Wi = null, Xa = 0, Ua = null;
        for (var t = 0; t < e.length; t++)(0, e[t])()
      }
    }

    function Cm(e, t) {
      var n = [],
        l = {
          status: "pending",
          value: null,
          reason: null,
          then: function(i) {
            n.push(i)
          }
        };
      return e.then(function() {
        l.status = "fulfilled", l.value = t;
        for (var i = 0; i < n.length; i++)(0, n[i])(t)
      }, function(i) {
        for (l.status = "rejected", l.reason = i, i = 0; i < n.length; i++)(0, n[i])(void 0)
      }), l
    }
    var mf = le.S;
    le.S = function(e, t) {
      S0 = Zt(), typeof t == "object" && t !== null && typeof t.then == "function" && Em(e, t), mf !== null && mf(e, t)
    };
    var Zl = On(null);

    function Bc() {
      var e = Zl.current;
      return e !== null ? e : We.pooledCache
    }

    function ts(e, t) {
      t === null ? _e(Zl, Zl.current) : _e(Zl, t.pool)
    }

    function sh() {
      var e = Bc();
      return e === null ? null : {
        parent: dt._currentValue,
        pool: e
      }
    }
    var li = Error(L(460)),
      zc = Error(L(474)),
      Xs = Error(L(542)),
      Ss = {
        then: function() {}
      };

    function vf(e) {
      return e = e.status, e === "fulfilled" || e === "rejected"
    }

    function rh(e, t, n) {
      switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Yn, Yn), t = n), t.status) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw e = t.reason, Sf(e), e;
        default:
          if (typeof t.status == "string") t.then(Yn, Yn);
          else {
            if (e = We, e !== null && 100 < e.shellSuspendCounter) throw Error(L(482));
            e = t, e.status = "pending", e.then(function(l) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = l
              }
            }, function(l) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = l
              }
            })
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw e = t.reason, Sf(e), e
          }
          throw Jl = t, li
      }
    }

    function Xl(e) {
      try {
        var t = e._init;
        return t(e._payload)
      } catch (n) {
        throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Jl = n, li) : n
      }
    }
    var Jl = null;

    function bf() {
      if (Jl === null) throw Error(L(459));
      var e = Jl;
      return Jl = null, e
    }

    function Sf(e) {
      if (e === li || e === Xs) throw Error(L(483))
    }
    var ja = null,
      Fi = 0;

    function Go(e) {
      var t = Fi;
      return Fi += 1, ja === null && (ja = []), rh(ja, e, t)
    }

    function wi(e, t) {
      t = t.props.ref, e.ref = t !== void 0 ? t : null
    }

    function $o(e, t) {
      throw t.$$typeof === hp ? Error(L(525)) : (e = Object.prototype.toString.call(t), Error(L(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }

    function uh(e) {
      function t(b, p) {
        if (e) {
          var x = b.deletions;
          x === null ? (b.deletions = [p], b.flags |= 16) : x.push(p)
        }
      }

      function n(b, p) {
        if (!e) return null;
        for (; p !== null;) t(b, p), p = p.sibling;
        return null
      }

      function l(b) {
        for (var p = new Map; b !== null;) b.key !== null ? p.set(b.key, b) : p.set(b.index, b), b = b.sibling;
        return p
      }

      function i(b, p) {
        return b = Xn(b, p), b.index = 0, b.sibling = null, b
      }

      function o(b, p, x) {
        return b.index = x, e ? (x = b.alternate, x !== null ? (x = x.index, x < p ? (b.flags |= 67108866, p) : x) : (b.flags |= 67108866, p)) : (b.flags |= 1048576, p)
      }

      function r(b) {
        return e && b.alternate === null && (b.flags |= 67108866), b
      }

      function u(b, p, x, T) {
        return p === null || p.tag !== 6 ? (p = Yr(x, b.mode, T), p.return = b, p) : (p = i(p, x), p.return = b, p)
      }

      function d(b, p, x, T) {
        var E = x.type;
        return E === Ta ? c(b, p, x.props.children, T, x.key) : p !== null && (p.elementType === E || typeof E == "object" && E !== null && E.$$typeof === rl && Xl(E) === p.type) ? (p = i(p, x.props), wi(p, x), p.return = b, p) : (p = es(x.type, x.key, x.props, null, b.mode, T), wi(p, x), p.return = b, p)
      }

      function f(b, p, x, T) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== x.containerInfo || p.stateNode.implementation !== x.implementation ? (p = Kr(x, b.mode, T), p.return = b, p) : (p = i(p, x.children || []), p.return = b, p)
      }

      function c(b, p, x, T, E) {
        return p === null || p.tag !== 7 ? (p = Il(x, b.mode, T, E), p.return = b, p) : (p = i(p, x), p.return = b, p)
      }

      function g(b, p, x) {
        if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint") return p = Yr("" + p, b.mode, x), p.return = b, p;
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case Mo:
              return x = es(p.type, p.key, p.props, null, b.mode, x), wi(x, p), x.return = b, x;
            case Ci:
              return p = Kr(p, b.mode, x), p.return = b, p;
            case rl:
              return p = Xl(p), g(b, p, x)
          }
          if (ki(p) || xi(p)) return p = Il(p, b.mode, x, null), p.return = b, p;
          if (typeof p.then == "function") return g(b, Go(p), x);
          if (p.$$typeof === qn) return g(b, jo(b, p), x);
          $o(b, p)
        }
        return null
      }

      function h(b, p, x, T) {
        var E = p !== null ? p.key : null;
        if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint") return E !== null ? null : u(b, p, "" + x, T);
        if (typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case Mo:
              return x.key === E ? d(b, p, x, T) : null;
            case Ci:
              return x.key === E ? f(b, p, x, T) : null;
            case rl:
              return x = Xl(x), h(b, p, x, T)
          }
          if (ki(x) || xi(x)) return E !== null ? null : c(b, p, x, T, null);
          if (typeof x.then == "function") return h(b, p, Go(x), T);
          if (x.$$typeof === qn) return h(b, p, jo(b, x), T);
          $o(b, x)
        }
        return null
      }

      function v(b, p, x, T, E) {
        if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint") return b = b.get(x) || null, u(p, b, "" + T, E);
        if (typeof T == "object" && T !== null) {
          switch (T.$$typeof) {
            case Mo:
              return b = b.get(T.key === null ? x : T.key) || null, d(p, b, T, E);
            case Ci:
              return b = b.get(T.key === null ? x : T.key) || null, f(p, b, T, E);
            case rl:
              return T = Xl(T), v(b, p, x, T, E)
          }
          if (ki(T) || xi(T)) return b = b.get(x) || null, c(p, b, T, E, null);
          if (typeof T.then == "function") return v(b, p, x, Go(T), E);
          if (T.$$typeof === qn) return v(b, p, x, jo(p, T), E);
          $o(p, T)
        }
        return null
      }

      function A(b, p, x, T) {
        for (var E = null, z = null, k = p, m = p = 0, B = null; k !== null && m < x.length; m++) {
          k.index > m ? (B = k, k = null) : B = k.sibling;
          var C = h(b, k, x[m], T);
          if (C === null) {
            k === null && (k = B);
            break
          }
          e && k && C.alternate === null && t(b, k), p = o(C, p, m), z === null ? E = C : z.sibling = C, z = C, k = B
        }
        if (m === x.length) return n(b, k), ve && Gn(b, m), E;
        if (k === null) {
          for (; m < x.length; m++) k = g(b, x[m], T), k !== null && (p = o(k, p, m), z === null ? E = k : z.sibling = k, z = k);
          return ve && Gn(b, m), E
        }
        for (k = l(k); m < x.length; m++) B = v(k, b, m, x[m], T), B !== null && (e && B.alternate !== null && k.delete(B.key === null ? m : B.key), p = o(B, p, m), z === null ? E = B : z.sibling = B, z = B);
        return e && k.forEach(function(H) {
          return t(b, H)
        }), ve && Gn(b, m), E
      }

      function w(b, p, x, T) {
        if (x == null) throw Error(L(151));
        for (var E = null, z = null, k = p, m = p = 0, B = null, C = x.next(); k !== null && !C.done; m++, C = x.next()) {
          k.index > m ? (B = k, k = null) : B = k.sibling;
          var H = h(b, k, C.value, T);
          if (H === null) {
            k === null && (k = B);
            break
          }
          e && k && H.alternate === null && t(b, k), p = o(H, p, m), z === null ? E = H : z.sibling = H, z = H, k = B
        }
        if (C.done) return n(b, k), ve && Gn(b, m), E;
        if (k === null) {
          for (; !C.done; m++, C = x.next()) C = g(b, C.value, T), C !== null && (p = o(C, p, m), z === null ? E = C : z.sibling = C, z = C);
          return ve && Gn(b, m), E
        }
        for (k = l(k); !C.done; m++, C = x.next()) C = v(k, b, m, C.value, T), C !== null && (e && C.alternate !== null && k.delete(C.key === null ? m : C.key), p = o(C, p, m), z === null ? E = C : z.sibling = C, z = C);
        return e && k.forEach(function($) {
          return t(b, $)
        }), ve && Gn(b, m), E
      }

      function R(b, p, x, T) {
        if (typeof x == "object" && x !== null && x.type === Ta && x.key === null && (x = x.props.children), typeof x == "object" && x !== null) {
          switch (x.$$typeof) {
            case Mo:
              e: {
                for (var E = x.key; p !== null;) {
                  if (p.key === E) {
                    if (E = x.type, E === Ta) {
                      if (p.tag === 7) {
                        n(b, p.sibling), T = i(p, x.props.children), T.return = b, b = T;
                        break e
                      }
                    } else if (p.elementType === E || typeof E == "object" && E !== null && E.$$typeof === rl && Xl(E) === p.type) {
                      n(b, p.sibling), T = i(p, x.props), wi(T, x), T.return = b, b = T;
                      break e
                    }
                    n(b, p);
                    break
                  } else t(b, p);
                  p = p.sibling
                }
                x.type === Ta ? (T = Il(x.props.children, b.mode, T, x.key), T.return = b, b = T) : (T = es(x.type, x.key, x.props, null, b.mode, T), wi(T, x), T.return = b, b = T)
              }
              return r(b);
            case Ci:
              e: {
                for (E = x.key; p !== null;) {
                  if (p.key === E)
                    if (p.tag === 4 && p.stateNode.containerInfo === x.containerInfo && p.stateNode.implementation === x.implementation) {
                      n(b, p.sibling), T = i(p, x.children || []), T.return = b, b = T;
                      break e
                    } else {
                      n(b, p);
                      break
                    }
                  else t(b, p);
                  p = p.sibling
                }
                T = Kr(x, b.mode, T),
                T.return = b,
                b = T
              }
              return r(b);
            case rl:
              return x = Xl(x), R(b, p, x, T)
          }
          if (ki(x)) return A(b, p, x, T);
          if (xi(x)) {
            if (E = xi(x), typeof E != "function") throw Error(L(150));
            return x = E.call(x), w(b, p, x, T)
          }
          if (typeof x.then == "function") return R(b, p, Go(x), T);
          if (x.$$typeof === qn) return R(b, p, jo(b, x), T);
          $o(b, x)
        }
        return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, p !== null && p.tag === 6 ? (n(b, p.sibling), T = i(p, x), T.return = b, b = T) : (n(b, p), T = Yr(x, b.mode, T), T.return = b, b = T), r(b)) : n(b, p)
      }
      return function(b, p, x, T) {
        try {
          Fi = 0;
          var E = R(b, p, x, T);
          return ja = null, E
        } catch (k) {
          if (k === li || k === Xs) throw k;
          var z = Vt(29, k, null, b.mode);
          return z.lanes = T, z.return = b, z
        }
      }
    }
    var ta = uh(!0),
      ch = uh(!1),
      ul = !1;

    function Ec(e) {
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
      }
    }

    function Lu(e, t) {
      e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null
      })
    }

    function xl(e) {
      return {
        lane: e,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      }
    }

    function Al(e, t, n) {
      var l = e.updateQueue;
      if (l === null) return null;
      if (l = l.shared, (Te & 2) !== 0) {
        var i = l.pending;
        return i === null ? t.next = t : (t.next = i.next, i.next = t), l.pending = t, t = ms(e), th(e, null, n), t
      }
      return Ks(e, l, t, n), ms(e)
    }

    function Hi(e, t, n) {
      if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
        var l = t.lanes;
        l &= e.pendingLanes, n |= l, t.lanes = n, Cg(e, n)
      }
    }

    function Qr(e, t) {
      var n = e.updateQueue,
        l = e.alternate;
      if (l !== null && (l = l.updateQueue, n === l)) {
        var i = null,
          o = null;
        if (n = n.firstBaseUpdate, n !== null) {
          do {
            var r = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null
            };
            o === null ? i = o = r : o = o.next = r, n = n.next
          } while (n !== null);
          o === null ? i = o = t : o = o.next = t
        } else i = o = t;
        n = {
          baseState: l.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: o,
          shared: l.shared,
          callbacks: l.callbacks
        }, e.updateQueue = n;
        return
      }
      e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
    }
    var Du = !1;

    function _i() {
      if (Du) {
        var e = Ua;
        if (e !== null) throw e
      }
    }

    function Ui(e, t, n, l) {
      Du = !1;
      var i = e.updateQueue;
      ul = !1;
      var o = i.firstBaseUpdate,
        r = i.lastBaseUpdate,
        u = i.shared.pending;
      if (u !== null) {
        i.shared.pending = null;
        var d = u,
          f = d.next;
        d.next = null, r === null ? o = f : r.next = f, r = d;
        var c = e.alternate;
        c !== null && (c = c.updateQueue, u = c.lastBaseUpdate, u !== r && (u === null ? c.firstBaseUpdate = f : u.next = f, c.lastBaseUpdate = d))
      }
      if (o !== null) {
        var g = i.baseState;
        r = 0, c = f = d = null, u = o;
        do {
          var h = u.lane & -536870913,
            v = h !== u.lane;
          if (v ? (me & h) === h : (l & h) === h) {
            h !== 0 && h === Xa && (Du = !0), c !== null && (c = c.next = {
              lane: 0,
              tag: u.tag,
              payload: u.payload,
              callback: null,
              next: null
            });
            e: {
              var A = e,
                w = u;h = t;
              var R = n;
              switch (w.tag) {
                case 1:
                  if (A = w.payload, typeof A == "function") {
                    g = A.call(R, g, h);
                    break e
                  }
                  g = A;
                  break e;
                case 3:
                  A.flags = A.flags & -65537 | 128;
                case 0:
                  if (A = w.payload, h = typeof A == "function" ? A.call(R, g, h) : A, h == null) break e;
                  g = qe({}, g, h);
                  break e;
                case 2:
                  ul = !0
              }
            }
            h = u.callback, h !== null && (e.flags |= 64, v && (e.flags |= 8192), v = i.callbacks, v === null ? i.callbacks = [h] : v.push(h))
          } else v = {
            lane: h,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          }, c === null ? (f = c = v, d = g) : c = c.next = v, r |= h;
          if (u = u.next, u === null) {
            if (u = i.shared.pending, u === null) break;
            v = u, u = v.next, v.next = null, i.lastBaseUpdate = v, i.shared.pending = null
          }
        } while (!0);
        c === null && (d = g), i.baseState = d, i.firstBaseUpdate = f, i.lastBaseUpdate = c, o === null && (i.shared.lanes = 0), Rl |= r, e.lanes = r, e.memoizedState = g
      }
    }

    function dh(e, t) {
      if (typeof e != "function") throw Error(L(191, e));
      e.call(t)
    }

    function fh(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) dh(n[e], t)
    }
    var Qa = On(null),
      xs = On(0);

    function xf(e, t) {
      e = Pn, _e(xs, e), _e(Qa, t), Pn = e | t.baseLanes
    }

    function Wu() {
      _e(xs, Pn), _e(Qa, Qa.current)
    }

    function Cc() {
      Pn = xs.current, St(Qa), St(xs)
    }
    var tn = On(null),
      gn = null;

    function dl(e) {
      var t = e.alternate;
      _e(et, et.current & 1), _e(tn, e), gn === null && (t === null || Qa.current !== null || t.memoizedState !== null) && (gn = e)
    }

    function Hu(e) {
      _e(et, et.current), _e(tn, e), gn === null && (gn = e)
    }

    function gh(e) {
      e.tag === 22 ? (_e(et, et.current), _e(tn, e), gn === null && (gn = e)) : fl(e)
    }

    function fl() {
      _e(et, et.current), _e(tn, tn.current)
    }

    function Qt(e) {
      St(tn), gn === e && (gn = null), St(et)
    }
    var et = On(0);

    function As(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && (n = n.dehydrated, n === null || nc(n) || lc(n))) return t
        } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
          if ((t.flags & 128) !== 0) return t
        } else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return
        }
        t.sibling.return = t.return, t = t.sibling
      }
      return null
    }
    var Zn = 0,
      ue = null,
      Le = null,
      ut = null,
      ws = !1,
      Ga = !1,
      na = !1,
      Ts = 0,
      Pi = 0,
      $a = null,
      km = 0;

    function Je() {
      throw Error(L(321))
    }

    function kc(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!en(e[n], t[n])) return !1;
      return !0
    }

    function Oc(e, t, n, l, i, o) {
      return Zn = o, ue = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, le.H = e === null || e.memoizedState === null ? Yh : Gc, na = !1, o = n(l, i), na = !1, Ga && (o = yh(t, n, l, i)), hh(e), o
    }

    function hh(e) {
      le.H = eo;
      var t = Le !== null && Le.next !== null;
      if (Zn = 0, ut = Le = ue = null, ws = !1, Pi = 0, $a = null, t) throw Error(L(300));
      e === null || ft || (e = e.dependencies, e !== null && bs(e) && (ft = !0))
    }

    function yh(e, t, n, l) {
      ue = e;
      var i = 0;
      do {
        if (Ga && ($a = null), Pi = 0, Ga = !1, 25 <= i) throw Error(L(301));
        if (i += 1, ut = Le = null, e.updateQueue != null) {
          var o = e.updateQueue;
          o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0)
        }
        le.H = Kh, o = t(n, l)
      } while (Ga);
      return o
    }

    function Om() {
      var e = le.H,
        t = e.useState()[0];
      return t = typeof t.then == "function" ? ho(t) : t, e = e.useState()[0], (Le !== null ? Le.memoizedState : null) !== e && (ue.flags |= 1024), t
    }

    function Rc() {
      var e = Ts !== 0;
      return Ts = 0, e
    }

    function Mc(e, t, n) {
      t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n
    }

    function Nc(e) {
      if (ws) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          t !== null && (t.pending = null), e = e.next
        }
        ws = !1
      }
      Zn = 0, ut = Le = ue = null, Ga = !1, Pi = Ts = 0, $a = null
    }

    function Dt() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return ut === null ? ue.memoizedState = ut = e : ut = ut.next = e, ut
    }

    function tt() {
      if (Le === null) {
        var e = ue.alternate;
        e = e !== null ? e.memoizedState : null
      } else e = Le.next;
      var t = ut === null ? ue.memoizedState : ut.next;
      if (t !== null) ut = t, Le = e;
      else {
        if (e === null) throw ue.alternate === null ? Error(L(467)) : Error(L(310));
        Le = e, e = {
          memoizedState: Le.memoizedState,
          baseState: Le.baseState,
          baseQueue: Le.baseQueue,
          queue: Le.queue,
          next: null
        }, ut === null ? ue.memoizedState = ut = e : ut = ut.next = e
      }
      return ut
    }

    function Qs() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      }
    }

    function ho(e) {
      var t = Pi;
      return Pi += 1, $a === null && ($a = []), e = rh($a, e, t), t = ue, (ut === null ? t.memoizedState : ut.next) === null && (t = t.alternate, le.H = t === null || t.memoizedState === null ? Yh : Gc), e
    }

    function Vs(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return ho(e);
        if (e.$$typeof === qn) return Bt(e)
      }
      throw Error(L(438, String(e)))
    }

    function Lc(e) {
      var t = null,
        n = ue.updateQueue;
      if (n !== null && (t = n.memoCache), t == null) {
        var l = ue.alternate;
        l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (t = {
          data: l.data.map(function(i) {
            return i.slice()
          }),
          index: 0
        })))
      }
      if (t == null && (t = {
          data: [],
          index: 0
        }), n === null && (n = Qs(), ue.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
        for (n = t.data[t.index] = Array(e), l = 0; l < e; l++) n[l] = yp;
      return t.index++, n
    }

    function Jn(e, t) {
      return typeof t == "function" ? t(e) : t
    }

    function ns(e) {
      var t = tt();
      return Dc(t, Le, e)
    }

    function Dc(e, t, n) {
      var l = e.queue;
      if (l === null) throw Error(L(311));
      l.lastRenderedReducer = n;
      var i = e.baseQueue,
        o = l.pending;
      if (o !== null) {
        if (i !== null) {
          var r = i.next;
          i.next = o.next, o.next = r
        }
        t.baseQueue = i = o, l.pending = null
      }
      if (o = e.baseState, i === null) e.memoizedState = o;
      else {
        t = i.next;
        var u = r = null,
          d = null,
          f = t,
          c = !1;
        do {
          var g = f.lane & -536870913;
          if (g !== f.lane ? (me & g) === g : (Zn & g) === g) {
            var h = f.revertLane;
            if (h === 0) d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: f.action,
              hasEagerState: f.hasEagerState,
              eagerState: f.eagerState,
              next: null
            }), g === Xa && (c = !0);
            else if ((Zn & h) === h) {
              f = f.next, h === Xa && (c = !0);
              continue
            } else g = {
              lane: 0,
              revertLane: f.revertLane,
              gesture: null,
              action: f.action,
              hasEagerState: f.hasEagerState,
              eagerState: f.eagerState,
              next: null
            }, d === null ? (u = d = g, r = o) : d = d.next = g, ue.lanes |= h, Rl |= h;
            g = f.action, na && n(o, g), o = f.hasEagerState ? f.eagerState : n(o, g)
          } else h = {
            lane: g,
            revertLane: f.revertLane,
            gesture: f.gesture,
            action: f.action,
            hasEagerState: f.hasEagerState,
            eagerState: f.eagerState,
            next: null
          }, d === null ? (u = d = h, r = o) : d = d.next = h, ue.lanes |= g, Rl |= g;
          f = f.next
        } while (f !== null && f !== t);
        if (d === null ? r = o : d.next = u, !en(o, e.memoizedState) && (ft = !0, c && (n = Ua, n !== null))) throw n;
        e.memoizedState = o, e.baseState = r, e.baseQueue = d, l.lastRenderedState = o
      }
      return i === null && (l.lanes = 0), [e.memoizedState, l.dispatch]
    }

    function Vr(e) {
      var t = tt(),
        n = t.queue;
      if (n === null) throw Error(L(311));
      n.lastRenderedReducer = e;
      var l = n.dispatch,
        i = n.pending,
        o = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var r = i = i.next;
        do o = e(o, r.action), r = r.next; while (r !== i);
        en(o, t.memoizedState) || (ft = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o
      }
      return [o, l]
    }

    function ph(e, t, n) {
      var l = ue,
        i = tt(),
        o = ve;
      if (o) {
        if (n === void 0) throw Error(L(407));
        n = n()
      } else n = t();
      var r = !en((Le || i).memoizedState, n);
      if (r && (i.memoizedState = n, ft = !0), i = i.queue, Wc(bh.bind(null, l, i, e), [e]), i.getSnapshot !== t || r || ut !== null && ut.memoizedState.tag & 1) {
        if (l.flags |= 2048, Va(9, {
            destroy: void 0
          }, vh.bind(null, l, i, n, t), null), We === null) throw Error(L(349));
        o || (Zn & 127) !== 0 || mh(l, t, n)
      }
      return n
    }

    function mh(e, t, n) {
      e.flags |= 16384, e = {
        getSnapshot: t,
        value: n
      }, t = ue.updateQueue, t === null ? (t = Qs(), ue.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
    }

    function vh(e, t, n, l) {
      t.value = n, t.getSnapshot = l, Sh(t) && xh(e)
    }

    function bh(e, t, n) {
      return n(function() {
        Sh(t) && xh(e)
      })
    }

    function Sh(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !en(e, n)
      } catch {
        return !0
      }
    }

    function xh(e) {
      var t = sa(e, 2);
      t !== null && Gt(t, e, 2)
    }

    function _u(e) {
      var t = Dt();
      if (typeof e == "function") {
        var n = e;
        if (e = n(), na) {
          hl(!0);
          try {
            n()
          } finally {
            hl(!1)
          }
        }
      }
      return t.memoizedState = t.baseState = e, t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jn,
        lastRenderedState: e
      }, t
    }

    function Ah(e, t, n, l) {
      return e.baseState = n, Dc(e, Le, typeof l == "function" ? l : Jn)
    }

    function Rm(e, t, n, l, i) {
      if (Zs(e)) throw Error(L(485));
      if (e = t.action, e !== null) {
        var o = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(r) {
            o.listeners.push(r)
          }
        };
        le.T !== null ? n(!0) : o.isTransition = !1, l(o), n = t.pending, n === null ? (o.next = t.pending = o, wh(t, o)) : (o.next = n.next, t.pending = n.next = o)
      }
    }

    function wh(e, t) {
      var n = t.action,
        l = t.payload,
        i = e.state;
      if (t.isTransition) {
        var o = le.T,
          r = {};
        le.T = r;
        try {
          var u = n(i, l),
            d = le.S;
          d !== null && d(r, u), Af(e, t, u)
        } catch (f) {
          Uu(e, t, f)
        } finally {
          o !== null && r.types !== null && (o.types = r.types), le.T = o
        }
      } else try {
        o = n(i, l), Af(e, t, o)
      } catch (f) {
        Uu(e, t, f)
      }
    }

    function Af(e, t, n) {
      n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
        wf(e, t, l)
      }, function(l) {
        return Uu(e, t, l)
      }) : wf(e, t, n)
    }

    function wf(e, t, n) {
      t.status = "fulfilled", t.value = n, Th(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, wh(e, n)))
    }

    function Uu(e, t, n) {
      var l = e.pending;
      if (e.pending = null, l !== null) {
        l = l.next;
        do t.status = "rejected", t.reason = n, Th(t), t = t.next; while (t !== l)
      }
      e.action = null
    }

    function Th(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++)(0, e[t])()
    }

    function Bh(e, t) {
      return t
    }

    function Tf(e, t) {
      if (ve) {
        var n = We.formState;
        if (n !== null) {
          e: {
            var l = ue;
            if (ve) {
              if ($e) {
                t: {
                  for (var i = $e, o = fn; i.nodeType !== 8;) {
                    if (!o) {
                      i = null;
                      break t
                    }
                    if (i = hn(i.nextSibling), i === null) {
                      i = null;
                      break t
                    }
                  }
                  o = i.data,
                  i = o === "F!" || o === "F" ? i : null
                }
                if (i) {
                  $e = hn(i.nextSibling), l = i.data === "F!";
                  break e
                }
              }
              kl(l)
            }
            l = !1
          }
          l && (t = n[0])
        }
      }
      return n = Dt(), n.memoizedState = n.baseState = t, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Bh,
        lastRenderedState: t
      }, n.queue = l, n = Gh.bind(null, ue, l), l.dispatch = n, l = _u(!1), o = jc.bind(null, ue, !1, l.queue), l = Dt(), i = {
        state: t,
        dispatch: null,
        action: e,
        pending: null
      }, l.queue = i, n = Rm.bind(null, ue, i, o, n), i.dispatch = n, l.memoizedState = e, [t, n, !1]
    }

    function Bf(e) {
      var t = tt();
      return zh(t, Le, e)
    }

    function zh(e, t, n) {
      if (t = Dc(e, t, Bh)[0], e = ns(Jn)[0], typeof t == "object" && t !== null && typeof t.then == "function") try {
        var l = ho(t)
      } catch (r) {
        throw r === li ? Xs : r
      } else l = t;
      t = tt();
      var i = t.queue,
        o = i.dispatch;
      return n !== t.memoizedState && (ue.flags |= 2048, Va(9, {
        destroy: void 0
      }, Mm.bind(null, i, n), null)), [l, o, e]
    }

    function Mm(e, t) {
      e.action = t
    }

    function zf(e) {
      var t = tt(),
        n = Le;
      if (n !== null) return zh(t, n, e);
      tt(), t = t.memoizedState, n = tt();
      var l = n.queue.dispatch;
      return n.memoizedState = e, [t, l, !1]
    }

    function Va(e, t, n, l) {
      return e = {
        tag: e,
        create: n,
        deps: l,
        inst: t,
        next: null
      }, t = ue.updateQueue, t === null && (t = Qs(), ue.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (l = n.next, n.next = e, e.next = l, t.lastEffect = e), e
    }

    function Eh() {
      return tt().memoizedState
    }

    function ls(e, t, n, l) {
      var i = Dt();
      ue.flags |= e, i.memoizedState = Va(1 | t, {
        destroy: void 0
      }, n, l === void 0 ? null : l)
    }

    function Is(e, t, n, l) {
      var i = tt();
      l = l === void 0 ? null : l;
      var o = i.memoizedState.inst;
      Le !== null && l !== null && kc(l, Le.memoizedState.deps) ? i.memoizedState = Va(t, o, n, l) : (ue.flags |= e, i.memoizedState = Va(1 | t, o, n, l))
    }

    function Ef(e, t) {
      ls(8390656, 8, e, t)
    }

    function Wc(e, t) {
      Is(2048, 8, e, t)
    }

    function Nm(e) {
      ue.flags |= 4;
      var t = ue.updateQueue;
      if (t === null) t = Qs(), ue.updateQueue = t, t.events = [e];
      else {
        var n = t.events;
        n === null ? t.events = [e] : n.push(e)
      }
    }

    function Ch(e) {
      var t = tt().memoizedState;
      return Nm({
          ref: t,
          nextImpl: e
        }),
        function() {
          if ((Te & 2) !== 0) throw Error(L(440));
          return t.impl.apply(void 0, arguments)
        }
    }

    function kh(e, t) {
      return Is(4, 2, e, t)
    }

    function Oh(e, t) {
      return Is(4, 4, e, t)
    }

    function Rh(e, t) {
      if (typeof t == "function") {
        e = e();
        var n = t(e);
        return function() {
          typeof n == "function" ? n() : t(null)
        }
      }
      if (t != null) return e = e(), t.current = e,
        function() {
          t.current = null
        }
    }

    function Mh(e, t, n) {
      n = n != null ? n.concat([e]) : null, Is(4, 4, Rh.bind(null, t, e), n)
    }

    function Hc() {}

    function Nh(e, t) {
      var n = tt();
      t = t === void 0 ? null : t;
      var l = n.memoizedState;
      return t !== null && kc(t, l[1]) ? l[0] : (n.memoizedState = [e, t], e)
    }

    function Lh(e, t) {
      var n = tt();
      t = t === void 0 ? null : t;
      var l = n.memoizedState;
      if (t !== null && kc(t, l[1])) return l[0];
      if (l = e(), na) {
        hl(!0);
        try {
          e()
        } finally {
          hl(!1)
        }
      }
      return n.memoizedState = [l, t], l
    }

    function _c(e, t, n) {
      return n === void 0 || (Zn & 1073741824) !== 0 && (me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = A0(), ue.lanes |= e, Rl |= e, n)
    }

    function Dh(e, t, n, l) {
      return en(n, t) ? n : Qa.current !== null ? (e = _c(e, n, l), en(e, t) || (ft = !0), e) : (Zn & 42) === 0 || (Zn & 1073741824) !== 0 && (me & 261930) === 0 ? (ft = !0, e.memoizedState = n) : (e = A0(), ue.lanes |= e, Rl |= e, t)
    }

    function Wh(e, t, n, l, i) {
      var o = Be.p;
      Be.p = o !== 0 && 8 > o ? o : 8;
      var r = le.T,
        u = {};
      le.T = u, jc(e, !1, t, n);
      try {
        var d = i(),
          f = le.S;
        if (f !== null && f(u, d), d !== null && typeof d == "object" && typeof d.then == "function") {
          var c = Cm(d, l);
          ji(e, t, c, Pt(e))
        } else ji(e, t, l, Pt(e))
      } catch (g) {
        ji(e, t, {
          then: function() {},
          status: "rejected",
          reason: g
        }, Pt())
      } finally {
        Be.p = o, r !== null && u.types !== null && (r.types = u.types), le.T = r
      }
    }

    function Lm() {}

    function ju(e, t, n, l) {
      if (e.tag !== 5) throw Error(L(476));
      var i = Hh(e).queue;
      Wh(e, i, t, Vl, n === null ? Lm : function() {
        return _h(e), n(l)
      })
    }

    function Hh(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: Vl,
        baseState: Vl,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Jn,
          lastRenderedState: Vl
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
          lastRenderedReducer: Jn,
          lastRenderedState: n
        },
        next: null
      }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t
    }

    function _h(e) {
      var t = Hh(e);
      t.next === null && (t = e.alternate.memoizedState), ji(e, t.next.queue, {}, Pt())
    }

    function Uc() {
      return Bt(lo)
    }

    function Uh() {
      return tt().memoizedState
    }

    function jh() {
      return tt().memoizedState
    }

    function Dm(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = Pt();
            e = xl(n);
            var l = Al(t, e, n);
            l !== null && (Gt(l, t, n), Hi(l, t, n)), t = {
              cache: Tc()
            }, e.payload = t;
            return
        }
        t = t.return
      }
    }

    function Wm(e, t, n) {
      var l = Pt();
      n = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Zs(e) ? $h(t, n) : (n = Sc(e, t, n, l), n !== null && (Gt(n, e, l), qh(n, t, l)))
    }

    function Gh(e, t, n) {
      var l = Pt();
      ji(e, t, n, l)
    }

    function ji(e, t, n, l) {
      var i = {
        lane: l,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Zs(e)) $h(t, i);
      else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
          var r = t.lastRenderedState,
            u = o(r, n);
          if (i.hasEagerState = !0, i.eagerState = u, en(u, r)) return Ks(e, t, i, 0), We === null && Ys(), !1
        } catch {}
        if (n = Sc(e, t, i, l), n !== null) return Gt(n, e, l), qh(n, t, l), !0
      }
      return !1
    }

    function jc(e, t, n, l) {
      if (l = {
          lane: 2,
          revertLane: Ic(),
          gesture: null,
          action: l,
          hasEagerState: !1,
          eagerState: null,
          next: null
        }, Zs(e)) {
        if (t) throw Error(L(479))
      } else t = Sc(e, n, l, 2), t !== null && Gt(t, e, 2)
    }

    function Zs(e) {
      var t = e.alternate;
      return e === ue || t !== null && t === ue
    }

    function $h(e, t) {
      Ga = ws = !0;
      var n = e.pending;
      n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
    }

    function qh(e, t, n) {
      if ((n & 4194048) !== 0) {
        var l = t.lanes;
        l &= e.pendingLanes, n |= l, t.lanes = n, Cg(e, n)
      }
    }
    var eo = {
      readContext: Bt,
      use: Vs,
      useCallback: Je,
      useContext: Je,
      useEffect: Je,
      useImperativeHandle: Je,
      useLayoutEffect: Je,
      useInsertionEffect: Je,
      useMemo: Je,
      useReducer: Je,
      useRef: Je,
      useState: Je,
      useDebugValue: Je,
      useDeferredValue: Je,
      useTransition: Je,
      useSyncExternalStore: Je,
      useId: Je,
      useHostTransitionStatus: Je,
      useFormState: Je,
      useActionState: Je,
      useOptimistic: Je,
      useMemoCache: Je,
      useCacheRefresh: Je
    };
    eo.useEffectEvent = Je;
    var Yh = {
        readContext: Bt,
        use: Vs,
        useCallback: function(e, t) {
          return Dt().memoizedState = [e, t === void 0 ? null : t], e
        },
        useContext: Bt,
        useEffect: Ef,
        useImperativeHandle: function(e, t, n) {
          n = n != null ? n.concat([e]) : null, ls(4194308, 4, Rh.bind(null, t, e), n)
        },
        useLayoutEffect: function(e, t) {
          return ls(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
          ls(4, 2, e, t)
        },
        useMemo: function(e, t) {
          var n = Dt();
          t = t === void 0 ? null : t;
          var l = e();
          if (na) {
            hl(!0);
            try {
              e()
            } finally {
              hl(!1)
            }
          }
          return n.memoizedState = [l, t], l
        },
        useReducer: function(e, t, n) {
          var l = Dt();
          if (n !== void 0) {
            var i = n(t);
            if (na) {
              hl(!0);
              try {
                n(t)
              } finally {
                hl(!1)
              }
            }
          } else i = t;
          return l.memoizedState = l.baseState = i, e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: i
          }, l.queue = e, e = e.dispatch = Wm.bind(null, ue, e), [l.memoizedState, e]
        },
        useRef: function(e) {
          var t = Dt();
          return e = {
            current: e
          }, t.memoizedState = e
        },
        useState: function(e) {
          e = _u(e);
          var t = e.queue,
            n = Gh.bind(null, ue, t);
          return t.dispatch = n, [e.memoizedState, n]
        },
        useDebugValue: Hc,
        useDeferredValue: function(e, t) {
          var n = Dt();
          return _c(n, e, t)
        },
        useTransition: function() {
          var e = _u(!1);
          return e = Wh.bind(null, ue, e.queue, !0, !1), Dt().memoizedState = e, [!1, e]
        },
        useSyncExternalStore: function(e, t, n) {
          var l = ue,
            i = Dt();
          if (ve) {
            if (n === void 0) throw Error(L(407));
            n = n()
          } else {
            if (n = t(), We === null) throw Error(L(349));
            (me & 127) !== 0 || mh(l, t, n)
          }
          i.memoizedState = n;
          var o = {
            value: n,
            getSnapshot: t
          };
          return i.queue = o, Ef(bh.bind(null, l, o, e), [e]), l.flags |= 2048, Va(9, {
            destroy: void 0
          }, vh.bind(null, l, o, n, t), null), n
        },
        useId: function() {
          var e = Dt(),
            t = We.identifierPrefix;
          if (ve) {
            var n = En,
              l = zn;
            n = (l & ~(1 << 32 - Ft(l) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ts++, 0 < n && (t += "H" + n.toString(32)), t += "_"
          } else n = km++, t = "_" + t + "r_" + n.toString(32) + "_";
          return e.memoizedState = t
        },
        useHostTransitionStatus: Uc,
        useFormState: Tf,
        useActionState: Tf,
        useOptimistic: function(e) {
          var t = Dt();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null
          };
          return t.queue = n, t = jc.bind(null, ue, !0, n), n.dispatch = t, [e, t]
        },
        useMemoCache: Lc,
        useCacheRefresh: function() {
          return Dt().memoizedState = Dm.bind(null, ue)
        },
        useEffectEvent: function(e) {
          var t = Dt(),
            n = {
              impl: e
            };
          return t.memoizedState = n,
            function() {
              if ((Te & 2) !== 0) throw Error(L(440));
              return n.impl.apply(void 0, arguments)
            }
        }
      },
      Gc = {
        readContext: Bt,
        use: Vs,
        useCallback: Nh,
        useContext: Bt,
        useEffect: Wc,
        useImperativeHandle: Mh,
        useInsertionEffect: kh,
        useLayoutEffect: Oh,
        useMemo: Lh,
        useReducer: ns,
        useRef: Eh,
        useState: function() {
          return ns(Jn)
        },
        useDebugValue: Hc,
        useDeferredValue: function(e, t) {
          var n = tt();
          return Dh(n, Le.memoizedState, e, t)
        },
        useTransition: function() {
          var e = ns(Jn)[0],
            t = tt().memoizedState;
          return [typeof e == "boolean" ? e : ho(e), t]
        },
        useSyncExternalStore: ph,
        useId: Uh,
        useHostTransitionStatus: Uc,
        useFormState: Bf,
        useActionState: Bf,
        useOptimistic: function(e, t) {
          var n = tt();
          return Ah(n, Le, e, t)
        },
        useMemoCache: Lc,
        useCacheRefresh: jh
      };
    Gc.useEffectEvent = Ch;
    var Kh = {
      readContext: Bt,
      use: Vs,
      useCallback: Nh,
      useContext: Bt,
      useEffect: Wc,
      useImperativeHandle: Mh,
      useInsertionEffect: kh,
      useLayoutEffect: Oh,
      useMemo: Lh,
      useReducer: Vr,
      useRef: Eh,
      useState: function() {
        return Vr(Jn)
      },
      useDebugValue: Hc,
      useDeferredValue: function(e, t) {
        var n = tt();
        return Le === null ? _c(n, e, t) : Dh(n, Le.memoizedState, e, t)
      },
      useTransition: function() {
        var e = Vr(Jn)[0],
          t = tt().memoizedState;
        return [typeof e == "boolean" ? e : ho(e), t]
      },
      useSyncExternalStore: ph,
      useId: Uh,
      useHostTransitionStatus: Uc,
      useFormState: zf,
      useActionState: zf,
      useOptimistic: function(e, t) {
        var n = tt();
        return Le !== null ? Ah(n, Le, e, t) : (n.baseState = e, [e, n.queue.dispatch])
      },
      useMemoCache: Lc,
      useCacheRefresh: jh
    };
    Kh.useEffectEvent = Ch;

    function Ir(e, t, n, l) {
      t = e.memoizedState, n = n(l, t), n = n == null ? t : qe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
    }
    var Gu = {
      enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var l = Pt(),
          i = xl(l);
        i.payload = t, n != null && (i.callback = n), t = Al(e, i, l), t !== null && (Gt(t, e, l), Hi(t, e, l))
      },
      enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var l = Pt(),
          i = xl(l);
        i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Al(e, i, l), t !== null && (Gt(t, e, l), Hi(t, e, l))
      },
      enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Pt(),
          l = xl(n);
        l.tag = 2, t != null && (l.callback = t), t = Al(e, l, n), t !== null && (Gt(t, e, n), Hi(t, e, n))
      }
    };

    function Cf(e, t, n, l, i, o, r) {
      return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(l, o, r) : t.prototype && t.prototype.isPureReactComponent ? !Ii(n, l) || !Ii(i, o) : !0
    }

    function kf(e, t, n, l) {
      e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, l), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, l), t.state !== e && Gu.enqueueReplaceState(t, t.state, null)
    }

    function la(e, t) {
      var n = t;
      if ("ref" in t) {
        n = {};
        for (var l in t) l !== "ref" && (n[l] = t[l])
      }
      if (e = e.defaultProps) {
        n === t && (n = qe({}, n));
        for (var i in e) n[i] === void 0 && (n[i] = e[i])
      }
      return n
    }

    function Xh(e) {
      ps(e)
    }

    function Qh(e) {
      console.error(e)
    }

    function Vh(e) {
      ps(e)
    }

    function Bs(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, {
          componentStack: t.stack
        })
      } catch (l) {
        setTimeout(function() {
          throw l
        })
      }
    }

    function Of(e, t, n) {
      try {
        var l = e.onCaughtError;
        l(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null
        })
      } catch (i) {
        setTimeout(function() {
          throw i
        })
      }
    }

    function $u(e, t, n) {
      return n = xl(n), n.tag = 3, n.payload = {
        element: null
      }, n.callback = function() {
        Bs(e, t)
      }, n
    }

    function Ih(e) {
      return e = xl(e), e.tag = 3, e
    }

    function Zh(e, t, n, l) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == "function") {
        var o = l.value;
        e.payload = function() {
          return i(o)
        }, e.callback = function() {
          Of(t, n, l)
        }
      }
      var r = n.stateNode;
      r !== null && typeof r.componentDidCatch == "function" && (e.callback = function() {
        Of(t, n, l), typeof i != "function" && (wl === null ? wl = new Set([this]) : wl.add(this));
        var u = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: u !== null ? u : ""
        })
      })
    }

    function Hm(e, t, n, l, i) {
      if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
        if (t = n.alternate, t !== null && ni(t, n, i, !0), n = tn.current, n !== null) {
          switch (n.tag) {
            case 31:
            case 13:
              return gn === null ? Os() : n.alternate === null && Fe === 0 && (Fe = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, l === Ss ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([l]) : t.add(l), ou(e, l, i)), !1;
            case 22:
              return n.flags |= 65536, l === Ss ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
                transitions: null,
                markerInstances: null,
                retryQueue: new Set([l])
              }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([l]) : n.add(l)), ou(e, l, i)), !1
          }
          throw Error(L(435, n.tag))
        }
        return ou(e, l, i), Os(), !1
      }
      if (ve) return t = tn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, l !== ku && (e = Error(L(422), {
        cause: l
      }), Ji(dn(e, n)))) : (l !== ku && (t = Error(L(423), {
        cause: l
      }), Ji(dn(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, l = dn(l, n), i = $u(e.stateNode, l, i), Qr(e, i), Fe !== 4 && (Fe = 2)), !1;
      var o = Error(L(520), {
        cause: l
      });
      if (o = dn(o, n), qi === null ? qi = [o] : qi.push(o), Fe !== 4 && (Fe = 2), t === null) return !0;
      l = dn(l, n), n = t;
      do {
        switch (n.tag) {
          case 3:
            return n.flags |= 65536, e = i & -i, n.lanes |= e, e = $u(n.stateNode, l, e), Qr(n, e), !1;
          case 1:
            if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (wl === null || !wl.has(o)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Ih(i), Zh(i, e, n, l), Qr(n, i), !1
        }
        n = n.return
      } while (n !== null);
      return !1
    }
    var $c = Error(L(461)),
      ft = !1;

    function At(e, t, n, l) {
      t.child = e === null ? ch(t, null, n, l) : ta(t, e.child, n, l)
    }

    function Rf(e, t, n, l, i) {
      n = n.render;
      var o = t.ref;
      if ("ref" in l) {
        var r = {};
        for (var u in l) u !== "ref" && (r[u] = l[u])
      } else r = l;
      return ea(t), l = Oc(e, t, n, r, o, i), u = Rc(), e !== null && !ft ? (Mc(e, t, i), Fn(e, t, i)) : (ve && u && Ac(t), t.flags |= 1, At(e, t, l, i), t.child)
    }

    function Mf(e, t, n, l, i) {
      if (e === null) {
        var o = n.type;
        return typeof o == "function" && !xc(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, Jh(e, t, o, l, i)) : (e = es(n.type, null, l, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e)
      }
      if (o = e.child, !qc(e, i)) {
        var r = o.memoizedProps;
        if (n = n.compare, n = n !== null ? n : Ii, n(r, l) && e.ref === t.ref) return Fn(e, t, i)
      }
      return t.flags |= 1, e = Xn(o, l), e.ref = t.ref, e.return = t, t.child = e
    }

    function Jh(e, t, n, l, i) {
      if (e !== null) {
        var o = e.memoizedProps;
        if (Ii(o, l) && e.ref === t.ref)
          if (ft = !1, t.pendingProps = l = o, qc(e, i))(e.flags & 131072) !== 0 && (ft = !0);
          else return t.lanes = e.lanes, Fn(e, t, i)
      }
      return qu(e, t, n, l, i)
    }

    function Fh(e, t, n, l) {
      var i = l.children,
        o = e !== null ? e.memoizedState : null;
      if (e === null && t.stateNode === null && (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        }), l.mode === "hidden") {
        if ((t.flags & 128) !== 0) {
          if (o = o !== null ? o.baseLanes | n : n, e !== null) {
            for (l = t.child = e.child, i = 0; l !== null;) i = i | l.lanes | l.childLanes, l = l.sibling;
            l = i & ~o
          } else l = 0, t.child = null;
          return Nf(e, t, o, n, l)
        }
        if ((n & 536870912) !== 0) t.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, e !== null && ts(t, o !== null ? o.cachePool : null), o !== null ? xf(t, o) : Wu(), gh(t);
        else return l = t.lanes = 536870912, Nf(e, t, o !== null ? o.baseLanes | n : n, n, l)
      } else o !== null ? (ts(t, o.cachePool), xf(t, o), fl(t), t.memoizedState = null) : (e !== null && ts(t, null), Wu(), fl(t));
      return At(e, t, i, n), t.child
    }

    function Ri(e, t) {
      return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), t.sibling
    }

    function Nf(e, t, n, l, i) {
      var o = Bc();
      return o = o === null ? null : {
        parent: dt._currentValue,
        pool: o
      }, t.memoizedState = {
        baseLanes: n,
        cachePool: o
      }, e !== null && ts(t, null), Wu(), gh(t), e !== null && ni(e, t, l, !0), t.childLanes = i, null
    }

    function as(e, t) {
      return t = zs({
        mode: t.mode,
        children: t.children
      }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t
    }

    function Lf(e, t, n) {
      return ta(t, e.child, null, n), e = as(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e
    }

    function _m(e, t, n) {
      var l = t.pendingProps,
        i = (t.flags & 128) !== 0;
      if (t.flags &= -129, e === null) {
        if (ve) {
          if (l.mode === "hidden") return e = as(t, l), t.lanes = 536870912, Ri(null, e);
          if (Hu(t), (e = $e) ? (e = Y0(e, fn), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
              dehydrated: e,
              treeContext: Cl !== null ? {
                id: zn,
                overflow: En
              } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, n = lh(e), n.return = t, t.child = n, Tt = t, $e = null)) : e = null, e === null) throw kl(t);
          return t.lanes = 536870912, null
        }
        return as(t, l)
      }
      var o = e.memoizedState;
      if (o !== null) {
        var r = o.dehydrated;
        if (Hu(t), i)
          if (t.flags & 256) t.flags &= -257, t = Lf(e, t, n);
          else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
        else throw Error(L(558));
        else if (ft || ni(e, t, n, !1), i = (n & e.childLanes) !== 0, ft || i) {
          if (l = We, l !== null && (r = kg(l, n), r !== 0 && r !== o.retryLane)) throw o.retryLane = r, sa(e, r), Gt(l, e, r), $c;
          Os(), t = Lf(e, t, n)
        } else e = o.treeContext, $e = hn(r.nextSibling), Tt = t, ve = !0, Sl = null, fn = !1, e !== null && ih(t, e), t = as(t, l), t.flags |= 4096;
        return t
      }
      return e = Xn(e.child, {
        mode: l.mode,
        children: l.children
      }), e.ref = t.ref, t.child = e, e.return = t, e
    }

    function is(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != "function" && typeof n != "object") throw Error(L(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816)
      }
    }

    function qu(e, t, n, l, i) {
      return ea(t), n = Oc(e, t, n, l, void 0, i), l = Rc(), e !== null && !ft ? (Mc(e, t, i), Fn(e, t, i)) : (ve && l && Ac(t), t.flags |= 1, At(e, t, n, i), t.child)
    }

    function Df(e, t, n, l, i, o) {
      return ea(t), t.updateQueue = null, n = yh(t, l, n, i), hh(e), l = Rc(), e !== null && !ft ? (Mc(e, t, o), Fn(e, t, o)) : (ve && l && Ac(t), t.flags |= 1, At(e, t, n, o), t.child)
    }

    function Wf(e, t, n, l, i) {
      if (ea(t), t.stateNode === null) {
        var o = Ma,
          r = n.contextType;
        typeof r == "object" && r !== null && (o = Bt(r)), o = new n(l, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Gu, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = l, o.state = t.memoizedState, o.refs = {}, Ec(t), r = n.contextType, o.context = typeof r == "object" && r !== null ? Bt(r) : Ma, o.state = t.memoizedState, r = n.getDerivedStateFromProps, typeof r == "function" && (Ir(t, n, r, l), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (r = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), r !== o.state && Gu.enqueueReplaceState(o, o.state, null), Ui(t, l, o, i), _i(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), l = !0
      } else if (e === null) {
        o = t.stateNode;
        var u = t.memoizedProps,
          d = la(n, u);
        o.props = d;
        var f = o.context,
          c = n.contextType;
        r = Ma, typeof c == "object" && c !== null && (r = Bt(c));
        var g = n.getDerivedStateFromProps;
        c = typeof g == "function" || typeof o.getSnapshotBeforeUpdate == "function", u = t.pendingProps !== u, c || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u || f !== r) && kf(t, o, l, r), ul = !1;
        var h = t.memoizedState;
        o.state = h, Ui(t, l, o, i), _i(), f = t.memoizedState, u || h !== f || ul ? (typeof g == "function" && (Ir(t, n, g, l), f = t.memoizedState), (d = ul || Cf(t, n, d, l, h, f, r)) ? (c || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = l, t.memoizedState = f), o.props = l, o.state = f, o.context = r, l = d) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), l = !1)
      } else {
        o = t.stateNode, Lu(e, t), r = t.memoizedProps, c = la(n, r), o.props = c, g = t.pendingProps, h = o.context, f = n.contextType, d = Ma, typeof f == "object" && f !== null && (d = Bt(f)), u = n.getDerivedStateFromProps, (f = typeof u == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (r !== g || h !== d) && kf(t, o, l, d), ul = !1, h = t.memoizedState, o.state = h, Ui(t, l, o, i), _i();
        var v = t.memoizedState;
        r !== g || h !== v || ul || e !== null && e.dependencies !== null && bs(e.dependencies) ? (typeof u == "function" && (Ir(t, n, u, l), v = t.memoizedState), (c = ul || Cf(t, n, c, l, h, v, d) || e !== null && e.dependencies !== null && bs(e.dependencies)) ? (f || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(l, v, d), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(l, v, d)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || r === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || r === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = l, t.memoizedState = v), o.props = l, o.state = v, o.context = d, l = c) : (typeof o.componentDidUpdate != "function" || r === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || r === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), l = !1)
      }
      return o = l, is(e, t), l = (t.flags & 128) !== 0, o || l ? (o = t.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && l ? (t.child = ta(t, e.child, null, i), t.child = ta(t, null, n, i)) : At(e, t, n, i), t.memoizedState = o.state, e = t.child) : e = Fn(e, t, i), e
    }

    function Hf(e, t, n, l) {
      return Pl(), t.flags |= 256, At(e, t, n, l), t.child
    }
    var Zr = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };

    function Jr(e) {
      return {
        baseLanes: e,
        cachePool: sh()
      }
    }

    function Fr(e, t, n) {
      return e = e !== null ? e.childLanes & ~n : 0, t && (e |= It), e
    }

    function Ph(e, t, n) {
      var l = t.pendingProps,
        i = !1,
        o = (t.flags & 128) !== 0,
        r;
      if ((r = o) || (r = e !== null && e.memoizedState === null ? !1 : (et.current & 2) !== 0), r && (i = !0, t.flags &= -129), r = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
        if (ve) {
          if (i ? dl(t) : fl(t), (e = $e) ? (e = Y0(e, fn), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
              dehydrated: e,
              treeContext: Cl !== null ? {
                id: zn,
                overflow: En
              } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, n = lh(e), n.return = t, t.child = n, Tt = t, $e = null)) : e = null, e === null) throw kl(t);
          return lc(e) ? t.lanes = 32 : t.lanes = 536870912, null
        }
        var u = l.children;
        return l = l.fallback, i ? (fl(t), i = t.mode, u = zs({
          mode: "hidden",
          children: u
        }, i), l = Il(l, i, n, null), u.return = t, l.return = t, u.sibling = l, t.child = u, l = t.child, l.memoizedState = Jr(n), l.childLanes = Fr(e, r, n), t.memoizedState = Zr, Ri(null, l)) : (dl(t), Yu(t, u))
      }
      var d = e.memoizedState;
      if (d !== null && (u = d.dehydrated, u !== null)) {
        if (o) t.flags & 256 ? (dl(t), t.flags &= -257, t = Pr(e, t, n)) : t.memoizedState !== null ? (fl(t), t.child = e.child, t.flags |= 128, t = null) : (fl(t), u = l.fallback, i = t.mode, l = zs({
          mode: "visible",
          children: l.children
        }, i), u = Il(u, i, n, null), u.flags |= 2, l.return = t, u.return = t, l.sibling = u, t.child = l, ta(t, e.child, null, n), l = t.child, l.memoizedState = Jr(n), l.childLanes = Fr(e, r, n), t.memoizedState = Zr, t = Ri(null, l));
        else if (dl(t), lc(u)) {
          if (r = u.nextSibling && u.nextSibling.dataset, r) var f = r.dgst;
          r = f, l = Error(L(419)), l.stack = "", l.digest = r, Ji({
            value: l,
            source: null,
            stack: null
          }), t = Pr(e, t, n)
        } else if (ft || ni(e, t, n, !1), r = (n & e.childLanes) !== 0, ft || r) {
          if (r = We, r !== null && (l = kg(r, n), l !== 0 && l !== d.retryLane)) throw d.retryLane = l, sa(e, l), Gt(r, e, l), $c;
          nc(u) || Os(), t = Pr(e, t, n)
        } else nc(u) ? (t.flags |= 192, t.child = e.child, t = null) : (e = d.treeContext, $e = hn(u.nextSibling), Tt = t, ve = !0, Sl = null, fn = !1, e !== null && ih(t, e), t = Yu(t, l.children), t.flags |= 4096);
        return t
      }
      return i ? (fl(t), u = l.fallback, i = t.mode, d = e.child, f = d.sibling, l = Xn(d, {
        mode: "hidden",
        children: l.children
      }), l.subtreeFlags = d.subtreeFlags & 65011712, f !== null ? u = Xn(f, u) : (u = Il(u, i, n, null), u.flags |= 2), u.return = t, l.return = t, l.sibling = u, t.child = l, Ri(null, l), l = t.child, u = e.child.memoizedState, u === null ? u = Jr(n) : (i = u.cachePool, i !== null ? (d = dt._currentValue, i = i.parent !== d ? {
        parent: d,
        pool: d
      } : i) : i = sh(), u = {
        baseLanes: u.baseLanes | n,
        cachePool: i
      }), l.memoizedState = u, l.childLanes = Fr(e, r, n), t.memoizedState = Zr, Ri(e.child, l)) : (dl(t), n = e.child, e = n.sibling, n = Xn(n, {
        mode: "visible",
        children: l.children
      }), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n)
    }

    function Yu(e, t) {
      return t = zs({
        mode: "visible",
        children: t
      }, e.mode), t.return = e, e.child = t
    }

    function zs(e, t) {
      return e = Vt(22, e, null, t), e.lanes = 0, e
    }

    function Pr(e, t, n) {
      return ta(t, e.child, null, n), e = Yu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
    }

    function _f(e, t, n) {
      e.lanes |= t;
      var l = e.alternate;
      l !== null && (l.lanes |= t), Ru(e.return, t, n)
    }

    function eu(e, t, n, l, i, o) {
      var r = e.memoizedState;
      r === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: l,
        tail: n,
        tailMode: i,
        treeForkCount: o
      } : (r.isBackwards = t, r.rendering = null, r.renderingStartTime = 0, r.last = l, r.tail = n, r.tailMode = i, r.treeForkCount = o)
    }

    function e0(e, t, n) {
      var l = t.pendingProps,
        i = l.revealOrder,
        o = l.tail;
      l = l.children;
      var r = et.current,
        u = (r & 2) !== 0;
      if (u ? (r = r & 1 | 2, t.flags |= 128) : r &= 1, _e(et, r), At(e, t, l, n), l = ve ? Zi : 0, !u && e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && _f(e, n, t);
        else if (e.tag === 19) _f(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return
        }
        e.sibling.return = e.return, e = e.sibling
      }
      switch (i) {
        case "forwards":
          for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && As(e) === null && (i = n), n = n.sibling;
          n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), eu(t, !1, i, n, o, l);
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (e = i.alternate, e !== null && As(e) === null) {
              t.child = i;
              break
            }
            e = i.sibling, i.sibling = n, n = i, i = e
          }
          eu(t, !0, n, null, o, l);
          break;
        case "together":
          eu(t, !1, null, null, void 0, l);
          break;
        default:
          t.memoizedState = null
      }
      return t.child
    }

    function Fn(e, t, n) {
      if (e !== null && (t.dependencies = e.dependencies), Rl |= t.lanes, (n & t.childLanes) === 0)
        if (e !== null) {
          if (ni(e, t, n, !1), (n & t.childLanes) === 0) return null
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(L(153));
      if (t.child !== null) {
        for (e = t.child, n = Xn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Xn(e, e.pendingProps), n.return = t;
        n.sibling = null
      }
      return t.child
    }

    function qc(e, t) {
      return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && bs(e)))
    }

    function Um(e, t, n) {
      switch (t.tag) {
        case 3:
          fs(t, t.stateNode.containerInfo), cl(t, dt, e.memoizedState.cache), Pl();
          break;
        case 27:
        case 5:
          vu(t);
          break;
        case 4:
          fs(t, t.stateNode.containerInfo);
          break;
        case 10:
          cl(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return t.flags |= 128, Hu(t), null;
          break;
        case 13:
          var l = t.memoizedState;
          if (l !== null) return l.dehydrated !== null ? (dl(t), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ph(e, t, n) : (dl(t), e = Fn(e, t, n), e !== null ? e.sibling : null);
          dl(t);
          break;
        case 19:
          var i = (e.flags & 128) !== 0;
          if (l = (n & t.childLanes) !== 0, l || (ni(e, t, n, !1), l = (n & t.childLanes) !== 0), i) {
            if (l) return e0(e, t, n);
            t.flags |= 128
          }
          if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), _e(et, et.current), l) break;
          return null;
        case 22:
          return t.lanes = 0, Fh(e, t, n, t.pendingProps);
        case 24:
          cl(t, dt, e.memoizedState.cache)
      }
      return Fn(e, t, n)
    }

    function t0(e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) ft = !0;
        else {
          if (!qc(e, n) && (t.flags & 128) === 0) return ft = !1, Um(e, t, n);
          ft = (e.flags & 131072) !== 0
        }
      else ft = !1, ve && (t.flags & 1048576) !== 0 && ah(t, Zi, t.index);
      switch (t.lanes = 0, t.tag) {
        case 16:
          e: {
            var l = t.pendingProps;
            if (e = Xl(t.elementType), t.type = e, typeof e == "function") xc(e) ? (l = la(e, l), t.tag = 1, t = Wf(null, t, e, l, n)) : (t.tag = 0, t = qu(null, t, e, l, n));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === sc) {
                  t.tag = 11, t = Rf(null, t, e, l, n);
                  break e
                } else if (i === rc) {
                  t.tag = 14, t = Mf(null, t, e, l, n);
                  break e
                }
              }
              throw t = pu(e) || e, Error(L(306, t, ""))
            }
          }
          return t;
        case 0:
          return qu(e, t, t.type, t.pendingProps, n);
        case 1:
          return l = t.type, i = la(l, t.pendingProps), Wf(e, t, l, i, n);
        case 3:
          e: {
            if (fs(t, t.stateNode.containerInfo), e === null) throw Error(L(387));l = t.pendingProps;
            var o = t.memoizedState;i = o.element,
            Lu(e, t),
            Ui(t, l, null, n);
            var r = t.memoizedState;
            if (l = r.cache, cl(t, dt, l), l !== o.cache && Mu(t, [dt], n, !0), _i(), l = r.element, o.isDehydrated)
              if (o = {
                  element: l,
                  isDehydrated: !1,
                  cache: r.cache
                }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
                t = Hf(e, t, l, n);
                break e
              } else if (l !== i) {
              i = dn(Error(L(424)), t), Ji(i), t = Hf(e, t, l, n);
              break e
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, $e = hn(e.firstChild), Tt = t, ve = !0, Sl = null, fn = !0, n = ch(t, null, l, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
            else {
              if (Pl(), l === i) {
                t = Fn(e, t, n);
                break e
              }
              At(e, t, l, n)
            }
            t = t.child
          }
          return t;
        case 26:
          return is(e, t), e === null ? (n = og(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : ve || (n = t.type, e = t.pendingProps, l = Ls(bl.current).createElement(n), l[wt] = t, l[$t] = e, zt(l, n, e), bt(l), t.stateNode = l) : t.memoizedState = og(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
        case 27:
          return vu(t), e === null && ve && (l = t.stateNode = K0(t.type, t.pendingProps, bl.current), Tt = t, fn = !0, i = $e, Nl(t.type) ? (ac = i, $e = hn(l.firstChild)) : $e = i), At(e, t, t.pendingProps.children, n), is(e, t), e === null && (t.flags |= 4194304), t.child;
        case 5:
          return e === null && ve && ((i = l = $e) && (l = g1(l, t.type, t.pendingProps, fn), l !== null ? (t.stateNode = l, Tt = t, $e = hn(l.firstChild), fn = !1, i = !0) : i = !1), i || kl(t)), vu(t), i = t.type, o = t.pendingProps, r = e !== null ? e.memoizedProps : null, l = o.children, ec(i, o) ? l = null : r !== null && ec(i, r) && (t.flags |= 32), t.memoizedState !== null && (i = Oc(e, t, Om, null, null, n), lo._currentValue = i), is(e, t), At(e, t, l, n), t.child;
        case 6:
          return e === null && ve && ((e = n = $e) && (n = h1(n, t.pendingProps, fn), n !== null ? (t.stateNode = n, Tt = t, $e = null, e = !0) : e = !1), e || kl(t)), null;
        case 13:
          return Ph(e, t, n);
        case 4:
          return fs(t, t.stateNode.containerInfo), l = t.pendingProps, e === null ? t.child = ta(t, null, l, n) : At(e, t, l, n), t.child;
        case 11:
          return Rf(e, t, t.type, t.pendingProps, n);
        case 7:
          return At(e, t, t.pendingProps, n), t.child;
        case 8:
          return At(e, t, t.pendingProps.children, n), t.child;
        case 12:
          return At(e, t, t.pendingProps.children, n), t.child;
        case 10:
          return l = t.pendingProps, cl(t, t.type, l.value), At(e, t, l.children, n), t.child;
        case 9:
          return i = t.type._context, l = t.pendingProps.children, ea(t), i = Bt(i), l = l(i), t.flags |= 1, At(e, t, l, n), t.child;
        case 14:
          return Mf(e, t, t.type, t.pendingProps, n);
        case 15:
          return Jh(e, t, t.type, t.pendingProps, n);
        case 19:
          return e0(e, t, n);
        case 31:
          return _m(e, t, n);
        case 22:
          return Fh(e, t, n, t.pendingProps);
        case 24:
          return ea(t), l = Bt(dt), e === null ? (i = Bc(), i === null && (i = We, o = Tc(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = {
            parent: l,
            cache: i
          }, Ec(t), cl(t, dt, i)) : ((e.lanes & n) !== 0 && (Lu(e, t), Ui(t, null, null, n), _i()), i = e.memoizedState, o = t.memoizedState, i.parent !== l ? (i = {
            parent: l,
            cache: l
          }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), cl(t, dt, l)) : (l = o.cache, cl(t, dt, l), l !== i.cache && Mu(t, [dt], n, !0))), At(e, t, t.pendingProps.children, n), t.child;
        case 29:
          throw t.pendingProps
      }
      throw Error(L(156, t.tag))
    }

    function Hn(e) {
      e.flags |= 4
    }

    function tu(e, t, n, l, i) {
      if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
        if (e.flags |= 16777216, (i & 335544128) === i)
          if (e.stateNode.complete) e.flags |= 8192;
          else if (B0()) e.flags |= 8192;
        else throw Jl = Ss, zc
      } else e.flags &= -16777217
    }

    function Uf(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0) e.flags &= -16777217;
      else if (e.flags |= 16777216, !V0(t))
        if (B0()) e.flags |= 8192;
        else throw Jl = Ss, zc
    }

    function qo(e, t) {
      t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? zg() : 536870912, e.lanes |= t, Ia |= t)
    }

    function Ti(e, t) {
      if (!ve) switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
          break;
        case "collapsed":
          n = e.tail;
          for (var l = null; n !== null;) n.alternate !== null && (l = n), n = n.sibling;
          l === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : l.sibling = null
      }
    }

    function Ge(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        l = 0;
      if (t)
        for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, l |= i.subtreeFlags & 65011712, l |= i.flags & 65011712, i.return = e, i = i.sibling;
      else
        for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = e, i = i.sibling;
      return e.subtreeFlags |= l, e.childLanes = n, t
    }

    function jm(e, t, n) {
      var l = t.pendingProps;
      switch (wc(t), t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return Ge(t), null;
        case 1:
          return Ge(t), null;
        case 3:
          return n = t.stateNode, l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Qn(dt), qa(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Sa(t) ? Hn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Xr())), Ge(t), null;
        case 26:
          var i = t.type,
            o = t.memoizedState;
          return e === null ? (Hn(t), o !== null ? (Ge(t), Uf(t, o)) : (Ge(t), tu(t, i, null, l, n))) : o ? o !== e.memoizedState ? (Hn(t), Ge(t), Uf(t, o)) : (Ge(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== l && Hn(t), Ge(t), tu(t, i, e, l, n)), null;
        case 27:
          if (gs(t), n = bl.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== l && Hn(t);
          else {
            if (!l) {
              if (t.stateNode === null) throw Error(L(166));
              return Ge(t), null
            }
            e = kn.current, Sa(t) ? hf(t, e) : (e = K0(i, l, n), t.stateNode = e, Hn(t))
          }
          return Ge(t), null;
        case 5:
          if (gs(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== l && Hn(t);
          else {
            if (!l) {
              if (t.stateNode === null) throw Error(L(166));
              return Ge(t), null
            }
            if (o = kn.current, Sa(t)) hf(t, o);
            else {
              var r = Ls(bl.current);
              switch (o) {
                case 1:
                  o = r.createElementNS("http://www.w3.org/2000/svg", i);
                  break;
                case 2:
                  o = r.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                  break;
                default:
                  switch (i) {
                    case "svg":
                      o = r.createElementNS("http://www.w3.org/2000/svg", i);
                      break;
                    case "math":
                      o = r.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                      break;
                    case "script":
                      o = r.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
                      break;
                    case "select":
                      o = typeof l.is == "string" ? r.createElement("select", {
                        is: l.is
                      }) : r.createElement("select"), l.multiple ? o.multiple = !0 : l.size && (o.size = l.size);
                      break;
                    default:
                      o = typeof l.is == "string" ? r.createElement(i, {
                        is: l.is
                      }) : r.createElement(i)
                  }
              }
              o[wt] = t, o[$t] = l;
              e: for (r = t.child; r !== null;) {
                if (r.tag === 5 || r.tag === 6) o.appendChild(r.stateNode);
                else if (r.tag !== 4 && r.tag !== 27 && r.child !== null) {
                  r.child.return = r, r = r.child;
                  continue
                }
                if (r === t) break e;
                for (; r.sibling === null;) {
                  if (r.return === null || r.return === t) break e;
                  r = r.return
                }
                r.sibling.return = r.return, r = r.sibling
              }
              t.stateNode = o;
              e: switch (zt(o, i, l), i) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  l = !!l.autoFocus;
                  break e;
                case "img":
                  l = !0;
                  break e;
                default:
                  l = !1
              }
              l && Hn(t)
            }
          }
          return Ge(t), tu(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== l && Hn(t);
          else {
            if (typeof l != "string" && t.stateNode === null) throw Error(L(166));
            if (e = bl.current, Sa(t)) {
              if (e = t.stateNode, n = t.memoizedProps, l = null, i = Tt, i !== null) switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps
              }
              e[wt] = t, e = !!(e.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || G0(e.nodeValue, n)), e || kl(t, !0)
            } else e = Ls(e).createTextNode(l), e[wt] = t, t.stateNode = e
          }
          return Ge(t), null;
        case 31:
          if (n = t.memoizedState, e === null || e.memoizedState !== null) {
            if (l = Sa(t), n !== null) {
              if (e === null) {
                if (!l) throw Error(L(318));
                if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(557));
                e[wt] = t
              } else Pl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              Ge(t), e = !1
            } else n = Xr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
            if (!e) return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
            if ((t.flags & 128) !== 0) throw Error(L(558))
          }
          return Ge(t), null;
        case 13:
          if (l = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (i = Sa(t), l !== null && l.dehydrated !== null) {
              if (e === null) {
                if (!i) throw Error(L(318));
                if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(L(317));
                i[wt] = t
              } else Pl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
              Ge(t), i = !1
            } else i = Xr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
            if (!i) return t.flags & 256 ? (Qt(t), t) : (Qt(t), null)
          }
          return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = l !== null, e = e !== null && e.memoizedState !== null, n && (l = t.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), o = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (o = l.memoizedState.cachePool.pool), o !== i && (l.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), qo(t, t.updateQueue), Ge(t), null);
        case 4:
          return qa(), e === null && Zc(t.stateNode.containerInfo), Ge(t), null;
        case 10:
          return Qn(t.type), Ge(t), null;
        case 19:
          if (St(et), l = t.memoizedState, l === null) return Ge(t), null;
          if (i = (t.flags & 128) !== 0, o = l.rendering, o === null)
            if (i) Ti(l, !1);
            else {
              if (Fe !== 0 || e !== null && (e.flags & 128) !== 0)
                for (e = t.child; e !== null;) {
                  if (o = As(e), o !== null) {
                    for (t.flags |= 128, Ti(l, !1), e = o.updateQueue, t.updateQueue = e, qo(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) nh(n, e), n = n.sibling;
                    return _e(et, et.current & 1 | 2), ve && Gn(t, l.treeForkCount), t.child
                  }
                  e = e.sibling
                }
              l.tail !== null && Zt() > Cs && (t.flags |= 128, i = !0, Ti(l, !1), t.lanes = 4194304)
            }
          else {
            if (!i)
              if (e = As(o), e !== null) {
                if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, qo(t, e), Ti(l, !0), l.tail === null && l.tailMode === "hidden" && !o.alternate && !ve) return Ge(t), null
              } else 2 * Zt() - l.renderingStartTime > Cs && n !== 536870912 && (t.flags |= 128, i = !0, Ti(l, !1), t.lanes = 4194304);
            l.isBackwards ? (o.sibling = t.child, t.child = o) : (e = l.last, e !== null ? e.sibling = o : t.child = o, l.last = o)
          }
          return l.tail !== null ? (e = l.tail, l.rendering = e, l.tail = e.sibling, l.renderingStartTime = Zt(), e.sibling = null, n = et.current, _e(et, i ? n & 1 | 2 : n & 1), ve && Gn(t, l.treeForkCount), e) : (Ge(t), null);
        case 22:
        case 23:
          return Qt(t), Cc(), l = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== l && (t.flags |= 8192) : l && (t.flags |= 8192), l ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ge(t), n = t.updateQueue, n !== null && qo(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== n && (t.flags |= 2048), e !== null && St(Zl), null;
        case 24:
          return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Qn(dt), Ge(t), null;
        case 25:
          return null;
        case 30:
          return null
      }
      throw Error(L(156, t.tag))
    }

    function Gm(e, t) {
      switch (wc(t), t.tag) {
        case 1:
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 3:
          return Qn(dt), qa(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
        case 26:
        case 27:
        case 5:
          return gs(t), null;
        case 31:
          if (t.memoizedState !== null) {
            if (Qt(t), t.alternate === null) throw Error(L(340));
            Pl()
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 13:
          if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
            if (t.alternate === null) throw Error(L(340));
            Pl()
          }
          return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 19:
          return St(et), null;
        case 4:
          return qa(), null;
        case 10:
          return Qn(t.type), null;
        case 22:
        case 23:
          return Qt(t), Cc(), e !== null && St(Zl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
        case 24:
          return Qn(dt), null;
        case 25:
          return null;
        default:
          return null
      }
    }

    function n0(e, t) {
      switch (wc(t), t.tag) {
        case 3:
          Qn(dt), qa();
          break;
        case 26:
        case 27:
        case 5:
          gs(t);
          break;
        case 4:
          qa();
          break;
        case 31:
          t.memoizedState !== null && Qt(t);
          break;
        case 13:
          Qt(t);
          break;
        case 19:
          St(et);
          break;
        case 10:
          Qn(t.type);
          break;
        case 22:
        case 23:
          Qt(t), Cc(), e !== null && St(Zl);
          break;
        case 24:
          Qn(dt)
      }
    }

    function yo(e, t) {
      try {
        var n = t.updateQueue,
          l = n !== null ? n.lastEffect : null;
        if (l !== null) {
          var i = l.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              l = void 0;
              var o = n.create,
                r = n.inst;
              l = o(), r.destroy = l
            }
            n = n.next
          } while (n !== i)
        }
      } catch (u) {
        ke(t, t.return, u)
      }
    }

    function Ol(e, t, n) {
      try {
        var l = t.updateQueue,
          i = l !== null ? l.lastEffect : null;
        if (i !== null) {
          var o = i.next;
          l = o;
          do {
            if ((l.tag & e) === e) {
              var r = l.inst,
                u = r.destroy;
              if (u !== void 0) {
                r.destroy = void 0, i = t;
                var d = n,
                  f = u;
                try {
                  f()
                } catch (c) {
                  ke(i, d, c)
                }
              }
            }
            l = l.next
          } while (l !== o)
        }
      } catch (c) {
        ke(t, t.return, c)
      }
    }

    function l0(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          fh(t, n)
        } catch (l) {
          ke(e, e.return, l)
        }
      }
    }

    function a0(e, t, n) {
      n.props = la(e.type, e.memoizedProps), n.state = e.memoizedState;
      try {
        n.componentWillUnmount()
      } catch (l) {
        ke(e, t, l)
      }
    }

    function Gi(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var l = e.stateNode;
              break;
            case 30:
              l = e.stateNode;
              break;
            default:
              l = e.stateNode
          }
          typeof n == "function" ? e.refCleanup = n(l) : n.current = l
        }
      } catch (i) {
        ke(e, t, i)
      }
    }

    function Cn(e, t) {
      var n = e.ref,
        l = e.refCleanup;
      if (n !== null)
        if (typeof l == "function") try {
          l()
        } catch (i) {
          ke(e, t, i)
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null)
        } else if (typeof n == "function") try {
          n(null)
        } catch (i) {
          ke(e, t, i)
        } else n.current = null
    }

    function i0(e) {
      var t = e.type,
        n = e.memoizedProps,
        l = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            n.autoFocus && l.focus();
            break e;
          case "img":
            n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
        }
      }
      catch (i) {
        ke(e, e.return, i)
      }
    }

    function nu(e, t, n) {
      try {
        var l = e.stateNode;
        s1(l, e.type, n, t), l[$t] = t
      } catch (i) {
        ke(e, e.return, i)
      }
    }

    function o0(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Nl(e.type) || e.tag === 4
    }

    function lu(e) {
      e: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || o0(e.return)) return null;
          e = e.return
        }
        for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
          if (e.tag === 27 && Nl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
          e.child.return = e, e = e.child
        }
        if (!(e.flags & 2)) return e.stateNode
      }
    }

    function Ku(e, t, n) {
      var l = e.tag;
      if (l === 5 || l === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Yn));
      else if (l !== 4 && (l === 27 && Nl(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
        for (Ku(e, t, n), e = e.sibling; e !== null;) Ku(e, t, n), e = e.sibling
    }

    function Es(e, t, n) {
      var l = e.tag;
      if (l === 5 || l === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
      else if (l !== 4 && (l === 27 && Nl(e.type) && (n = e.stateNode), e = e.child, e !== null))
        for (Es(e, t, n), e = e.sibling; e !== null;) Es(e, t, n), e = e.sibling
    }

    function s0(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var l = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
        zt(t, l, n), t[wt] = e, t[$t] = n
      } catch (o) {
        ke(e, e.return, o)
      }
    }
    var $n = !1,
      ct = !1,
      au = !1,
      jf = typeof WeakSet == "function" ? WeakSet : Set,
      vt = null;

    function $m(e, t) {
      if (e = e.containerInfo, Fu = _s, e = Vg(e), vc(e)) {
        if ("selectionStart" in e) var n = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
        else e: {
          n = (n = e.ownerDocument) && n.defaultView || window;
          var l = n.getSelection && n.getSelection();
          if (l && l.rangeCount !== 0) {
            n = l.anchorNode;
            var i = l.anchorOffset,
              o = l.focusNode;
            l = l.focusOffset;
            try {
              n.nodeType, o.nodeType
            } catch {
              n = null;
              break e
            }
            var r = 0,
              u = -1,
              d = -1,
              f = 0,
              c = 0,
              g = e,
              h = null;
            t: for (;;) {
              for (var v; g !== n || i !== 0 && g.nodeType !== 3 || (u = r + i), g !== o || l !== 0 && g.nodeType !== 3 || (d = r + l), g.nodeType === 3 && (r += g.nodeValue.length), (v = g.firstChild) !== null;) h = g, g = v;
              for (;;) {
                if (g === e) break t;
                if (h === n && ++f === i && (u = r), h === o && ++c === l && (d = r), (v = g.nextSibling) !== null) break;
                g = h, h = g.parentNode
              }
              g = v
            }
            n = u === -1 || d === -1 ? null : {
              start: u,
              end: d
            }
          } else n = null
        }
        n = n || {
          start: 0,
          end: 0
        }
      } else n = null;
      for (Pu = {
          focusedElem: e,
          selectionRange: n
        }, _s = !1, vt = t; vt !== null;)
        if (t = vt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, vt = e;
        else
          for (; vt !== null;) {
            switch (t = vt, o = t.alternate, e = t.flags, t.tag) {
              case 0:
                if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                  for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((e & 1024) !== 0 && o !== null) {
                  e = void 0, n = t, i = o.memoizedProps, o = o.memoizedState, l = n.stateNode;
                  try {
                    var A = la(n.type, i);
                    e = l.getSnapshotBeforeUpdate(A, o), l.__reactInternalSnapshotBeforeUpdate = e
                  } catch (w) {
                    ke(n, n.return, w)
                  }
                }
                break;
              case 3:
                if ((e & 1024) !== 0) {
                  if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) tc(e);
                  else if (n === 1) switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      tc(e);
                      break;
                    default:
                      e.textContent = ""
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
                if ((e & 1024) !== 0) throw Error(L(163))
            }
            if (e = t.sibling, e !== null) {
              e.return = t.return, vt = e;
              break
            }
            vt = t.return
          }
    }

    function r0(e, t, n) {
      var l = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Un(e, n), l & 4 && yo(5, n);
          break;
        case 1:
          if (Un(e, n), l & 4)
            if (e = n.stateNode, t === null) try {
              e.componentDidMount()
            } catch (r) {
              ke(n, n.return, r)
            } else {
              var i = la(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate)
              } catch (r) {
                ke(n, n.return, r)
              }
            }
          l & 64 && l0(n), l & 512 && Gi(n, n.return);
          break;
        case 3:
          if (Un(e, n), l & 64 && (e = n.updateQueue, e !== null)) {
            if (t = null, n.child !== null) switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode
            }
            try {
              fh(e, t)
            } catch (r) {
              ke(n, n.return, r)
            }
          }
          break;
        case 27:
          t === null && l & 4 && s0(n);
        case 26:
        case 5:
          Un(e, n), t === null && l & 4 && i0(n), l & 512 && Gi(n, n.return);
          break;
        case 12:
          Un(e, n);
          break;
        case 31:
          Un(e, n), l & 4 && d0(e, n);
          break;
        case 13:
          Un(e, n), l & 4 && f0(e, n), l & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Jm.bind(null, n), y1(e, n))));
          break;
        case 22:
          if (l = n.memoizedState !== null || $n, !l) {
            t = t !== null && t.memoizedState !== null || ct, i = $n;
            var o = ct;
            $n = l, (ct = t) && !o ? jn(e, n, (n.subtreeFlags & 8772) !== 0) : Un(e, n), $n = i, ct = o
          }
          break;
        case 30:
          break;
        default:
          Un(e, n)
      }
    }

    function u0(e) {
      var t = e.alternate;
      t !== null && (e.alternate = null, u0(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && fc(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
    }
    var Xe = null,
      Ut = !1;

    function _n(e, t, n) {
      for (n = n.child; n !== null;) c0(e, t, n), n = n.sibling
    }

    function c0(e, t, n) {
      if (Jt && typeof Jt.onCommitFiberUnmount == "function") try {
        Jt.onCommitFiberUnmount(so, n)
      } catch {}
      switch (n.tag) {
        case 26:
          ct || Cn(n, t), _n(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
          break;
        case 27:
          ct || Cn(n, t);
          var l = Xe,
            i = Ut;
          Nl(n.type) && (Xe = n.stateNode, Ut = !1), _n(e, t, n), Ki(n.stateNode), Xe = l, Ut = i;
          break;
        case 5:
          ct || Cn(n, t);
        case 6:
          if (l = Xe, i = Ut, Xe = null, _n(e, t, n), Xe = l, Ut = i, Xe !== null)
            if (Ut) try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(n.stateNode)
            } catch (o) {
              ke(n, t, o)
            } else try {
              Xe.removeChild(n.stateNode)
            } catch (o) {
              ke(n, t, o)
            }
          break;
        case 18:
          Xe !== null && (Ut ? (e = Xe, tg(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Pa(e)) : tg(Xe, n.stateNode));
          break;
        case 4:
          l = Xe, i = Ut, Xe = n.stateNode.containerInfo, Ut = !0, _n(e, t, n), Xe = l, Ut = i;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Ol(2, n, t), ct || Ol(4, n, t), _n(e, t, n);
          break;
        case 1:
          ct || (Cn(n, t), l = n.stateNode, typeof l.componentWillUnmount == "function" && a0(n, t, l)), _n(e, t, n);
          break;
        case 21:
          _n(e, t, n);
          break;
        case 22:
          ct = (l = ct) || n.memoizedState !== null, _n(e, t, n), ct = l;
          break;
        default:
          _n(e, t, n)
      }
    }

    function d0(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
        e = e.dehydrated;
        try {
          Pa(e)
        } catch (n) {
          ke(t, t.return, n)
        }
      }
    }

    function f0(e, t) {
      if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
        Pa(e)
      } catch (n) {
        ke(t, t.return, n)
      }
    }

    function qm(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return t === null && (t = e.stateNode = new jf), t;
        case 22:
          return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new jf), t;
        default:
          throw Error(L(435, e.tag))
      }
    }

    function Yo(e, t) {
      var n = qm(e);
      t.forEach(function(l) {
        if (!n.has(l)) {
          n.add(l);
          var i = Fm.bind(null, e, l);
          l.then(i, i)
        }
      })
    }

    function Ht(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var l = 0; l < n.length; l++) {
          var i = n[l],
            o = e,
            r = t,
            u = r;
          e: for (; u !== null;) {
            switch (u.tag) {
              case 27:
                if (Nl(u.type)) {
                  Xe = u.stateNode, Ut = !1;
                  break e
                }
                break;
              case 5:
                Xe = u.stateNode, Ut = !1;
                break e;
              case 3:
              case 4:
                Xe = u.stateNode.containerInfo, Ut = !0;
                break e
            }
            u = u.return
          }
          if (Xe === null) throw Error(L(160));
          c0(o, r, i), Xe = null, Ut = !1, o = i.alternate, o !== null && (o.return = null), i.return = null
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) g0(t, e), t = t.sibling
    }
    var vn = null;

    function g0(e, t) {
      var n = e.alternate,
        l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ht(t, e), _t(e), l & 4 && (Ol(3, e, e.return), yo(3, e), Ol(5, e, e.return));
          break;
        case 1:
          Ht(t, e), _t(e), l & 512 && (ct || n === null || Cn(n, n.return)), l & 64 && $n && (e = e.updateQueue, e !== null && (l = e.callbacks, l !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
          break;
        case 26:
          var i = vn;
          if (Ht(t, e), _t(e), l & 512 && (ct || n === null || Cn(n, n.return)), l & 4) {
            var o = n !== null ? n.memoizedState : null;
            if (l = e.memoizedState, n === null)
              if (l === null)
                if (e.stateNode === null) {
                  e: {
                    l = e.type,
                    n = e.memoizedProps,
                    i = i.ownerDocument || i;t: switch (l) {
                      case "title":
                        o = i.getElementsByTagName("title")[0], (!o || o[co] || o[wt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = i.createElement(l), i.head.insertBefore(o, i.querySelector("head > title"))), zt(o, l, n), o[wt] = e, bt(o), l = o;
                        break e;
                      case "link":
                        var r = rg("link", "href", i).get(l + (n.href || ""));
                        if (r) {
                          for (var u = 0; u < r.length; u++)
                            if (o = r[u], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              r.splice(u, 1);
                              break t
                            }
                        }
                        o = i.createElement(l), zt(o, l, n), i.head.appendChild(o);
                        break;
                      case "meta":
                        if (r = rg("meta", "content", i).get(l + (n.content || ""))) {
                          for (u = 0; u < r.length; u++)
                            if (o = r[u], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              r.splice(u, 1);
                              break t
                            }
                        }
                        o = i.createElement(l), zt(o, l, n), i.head.appendChild(o);
                        break;
                      default:
                        throw Error(L(468, l))
                    }
                    o[wt] = e,
                    bt(o),
                    l = o
                  }
                  e.stateNode = l
                }
            else ug(i, e.type, e.stateNode);
            else e.stateNode = sg(i, l, e.memoizedProps);
            else o !== l ? (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, l === null ? ug(i, e.type, e.stateNode) : sg(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && nu(e, e.memoizedProps, n.memoizedProps)
          }
          break;
        case 27:
          Ht(t, e), _t(e), l & 512 && (ct || n === null || Cn(n, n.return)), n !== null && l & 4 && nu(e, e.memoizedProps, n.memoizedProps);
          break;
        case 5:
          if (Ht(t, e), _t(e), l & 512 && (ct || n === null || Cn(n, n.return)), e.flags & 32) {
            i = e.stateNode;
            try {
              Ka(i, "")
            } catch (A) {
              ke(e, e.return, A)
            }
          }
          l & 4 && e.stateNode != null && (i = e.memoizedProps, nu(e, i, n !== null ? n.memoizedProps : i)), l & 1024 && (au = !0);
          break;
        case 6:
          if (Ht(t, e), _t(e), l & 4) {
            if (e.stateNode === null) throw Error(L(162));
            l = e.memoizedProps, n = e.stateNode;
            try {
              n.nodeValue = l
            } catch (A) {
              ke(e, e.return, A)
            }
          }
          break;
        case 3:
          if (rs = null, i = vn, vn = Ds(t.containerInfo), Ht(t, e), vn = i, _t(e), l & 4 && n !== null && n.memoizedState.isDehydrated) try {
            Pa(t.containerInfo)
          } catch (A) {
            ke(e, e.return, A)
          }
          au && (au = !1, h0(e));
          break;
        case 4:
          l = vn, vn = Ds(e.stateNode.containerInfo), Ht(t, e), _t(e), vn = l;
          break;
        case 12:
          Ht(t, e), _t(e);
          break;
        case 31:
          Ht(t, e), _t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Yo(e, l)));
          break;
        case 13:
          Ht(t, e), _t(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Js = Zt()), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Yo(e, l)));
          break;
        case 22:
          i = e.memoizedState !== null;
          var d = n !== null && n.memoizedState !== null,
            f = $n,
            c = ct;
          if ($n = f || i, ct = c || d, Ht(t, e), ct = c, $n = f, _t(e), l & 8192) e: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || d || $n || ct || Ql(e)), n = null, t = e;;) {
            if (t.tag === 5 || t.tag === 26) {
              if (n === null) {
                d = n = t;
                try {
                  if (o = d.stateNode, i) r = o.style, typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
                  else {
                    u = d.stateNode;
                    var g = d.memoizedProps.style,
                      h = g != null && g.hasOwnProperty("display") ? g.display : null;
                    u.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim()
                  }
                } catch (A) {
                  ke(d, d.return, A)
                }
              }
            } else if (t.tag === 6) {
              if (n === null) {
                d = t;
                try {
                  d.stateNode.nodeValue = i ? "" : d.memoizedProps
                } catch (A) {
                  ke(d, d.return, A)
                }
              }
            } else if (t.tag === 18) {
              if (n === null) {
                d = t;
                try {
                  var v = d.stateNode;
                  i ? ng(v, !0) : ng(d.stateNode, !1)
                } catch (A) {
                  ke(d, d.return, A)
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              n === t && (n = null), t = t.return
            }
            n === t && (n = null), t.sibling.return = t.return, t = t.sibling
          }
          l & 4 && (l = e.updateQueue, l !== null && (n = l.retryQueue, n !== null && (l.retryQueue = null, Yo(e, n))));
          break;
        case 19:
          Ht(t, e), _t(e), l & 4 && (l = e.updateQueue, l !== null && (e.updateQueue = null, Yo(e, l)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          Ht(t, e), _t(e)
      }
    }

    function _t(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, l = e.return; l !== null;) {
            if (o0(l)) {
              n = l;
              break
            }
            l = l.return
          }
          if (n == null) throw Error(L(160));
          switch (n.tag) {
            case 27:
              var i = n.stateNode,
                o = lu(e);
              Es(e, o, i);
              break;
            case 5:
              var r = n.stateNode;
              n.flags & 32 && (Ka(r, ""), n.flags &= -33);
              var u = lu(e);
              Es(e, u, r);
              break;
            case 3:
            case 4:
              var d = n.stateNode.containerInfo,
                f = lu(e);
              Ku(e, f, d);
              break;
            default:
              throw Error(L(161))
          }
        } catch (c) {
          ke(e, e.return, c)
        }
        e.flags &= -3
      }
      t & 4096 && (e.flags &= -4097)
    }

    function h0(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
          var t = e;
          h0(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling
        }
    }

    function Un(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) r0(e, t.alternate, t), t = t.sibling
    }

    function Ql(e) {
      for (e = e.child; e !== null;) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Ol(4, t, t.return), Ql(t);
            break;
          case 1:
            Cn(t, t.return);
            var n = t.stateNode;
            typeof n.componentWillUnmount == "function" && a0(t, t.return, n), Ql(t);
            break;
          case 27:
            Ki(t.stateNode);
          case 26:
          case 5:
            Cn(t, t.return), Ql(t);
            break;
          case 22:
            t.memoizedState === null && Ql(t);
            break;
          case 30:
            Ql(t);
            break;
          default:
            Ql(t)
        }
        e = e.sibling
      }
    }

    function jn(e, t, n) {
      for (n = n && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
        var l = t.alternate,
          i = e,
          o = t,
          r = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            jn(i, o, n), yo(4, o);
            break;
          case 1:
            if (jn(i, o, n), l = o, i = l.stateNode, typeof i.componentDidMount == "function") try {
              i.componentDidMount()
            } catch (f) {
              ke(l, l.return, f)
            }
            if (l = o, i = l.updateQueue, i !== null) {
              var u = l.stateNode;
              try {
                var d = i.shared.hiddenCallbacks;
                if (d !== null)
                  for (i.shared.hiddenCallbacks = null, i = 0; i < d.length; i++) dh(d[i], u)
              } catch (f) {
                ke(l, l.return, f)
              }
            }
            n && r & 64 && l0(o), Gi(o, o.return);
            break;
          case 27:
            s0(o);
          case 26:
          case 5:
            jn(i, o, n), n && l === null && r & 4 && i0(o), Gi(o, o.return);
            break;
          case 12:
            jn(i, o, n);
            break;
          case 31:
            jn(i, o, n), n && r & 4 && d0(i, o);
            break;
          case 13:
            jn(i, o, n), n && r & 4 && f0(i, o);
            break;
          case 22:
            o.memoizedState === null && jn(i, o, n), Gi(o, o.return);
            break;
          case 30:
            break;
          default:
            jn(i, o, n)
        }
        t = t.sibling
      }
    }

    function Yc(e, t) {
      var n = null;
      e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && go(n))
    }

    function Kc(e, t) {
      e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && go(e))
    }

    function mn(e, t, n, l) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) y0(e, t, n, l), t = t.sibling
    }

    function y0(e, t, n, l) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          mn(e, t, n, l), i & 2048 && yo(9, t);
          break;
        case 1:
          mn(e, t, n, l);
          break;
        case 3:
          mn(e, t, n, l), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && go(e)));
          break;
        case 12:
          if (i & 2048) {
            mn(e, t, n, l), e = t.stateNode;
            try {
              var o = t.memoizedProps,
                r = o.id,
                u = o.onPostCommit;
              typeof u == "function" && u(r, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
            } catch (d) {
              ke(t, t.return, d)
            }
          } else mn(e, t, n, l);
          break;
        case 31:
          mn(e, t, n, l);
          break;
        case 13:
          mn(e, t, n, l);
          break;
        case 23:
          break;
        case 22:
          o = t.stateNode, r = t.alternate, t.memoizedState !== null ? o._visibility & 2 ? mn(e, t, n, l) : $i(e, t) : o._visibility & 2 ? mn(e, t, n, l) : (o._visibility |= 2, Aa(e, t, n, l, (t.subtreeFlags & 10256) !== 0 || !1)), i & 2048 && Yc(r, t);
          break;
        case 24:
          mn(e, t, n, l), i & 2048 && Kc(t.alternate, t);
          break;
        default:
          mn(e, t, n, l)
      }
    }

    function Aa(e, t, n, l, i) {
      for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null;) {
        var o = e,
          r = t,
          u = n,
          d = l,
          f = r.flags;
        switch (r.tag) {
          case 0:
          case 11:
          case 15:
            Aa(o, r, u, d, i), yo(8, r);
            break;
          case 23:
            break;
          case 22:
            var c = r.stateNode;
            r.memoizedState !== null ? c._visibility & 2 ? Aa(o, r, u, d, i) : $i(o, r) : (c._visibility |= 2, Aa(o, r, u, d, i)), i && f & 2048 && Yc(r.alternate, r);
            break;
          case 24:
            Aa(o, r, u, d, i), i && f & 2048 && Kc(r.alternate, r);
            break;
          default:
            Aa(o, r, u, d, i)
        }
        t = t.sibling
      }
    }

    function $i(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var n = e,
            l = t,
            i = l.flags;
          switch (l.tag) {
            case 22:
              $i(n, l), i & 2048 && Yc(l.alternate, l);
              break;
            case 24:
              $i(n, l), i & 2048 && Kc(l.alternate, l);
              break;
            default:
              $i(n, l)
          }
          t = t.sibling
        }
    }
    var Mi = 8192;

    function xa(e, t, n) {
      if (e.subtreeFlags & Mi)
        for (e = e.child; e !== null;) p0(e, t, n), e = e.sibling
    }

    function p0(e, t, n) {
      switch (e.tag) {
        case 26:
          xa(e, t, n), e.flags & Mi && e.memoizedState !== null && E1(n, vn, e.memoizedState, e.memoizedProps);
          break;
        case 5:
          xa(e, t, n);
          break;
        case 3:
        case 4:
          var l = vn;
          vn = Ds(e.stateNode.containerInfo), xa(e, t, n), vn = l;
          break;
        case 22:
          e.memoizedState === null && (l = e.alternate, l !== null && l.memoizedState !== null ? (l = Mi, Mi = 16777216, xa(e, t, n), Mi = l) : xa(e, t, n));
          break;
        default:
          xa(e, t, n)
      }
    }

    function m0(e) {
      var t = e.alternate;
      if (t !== null && (e = t.child, e !== null)) {
        t.child = null;
        do t = e.sibling, e.sibling = null, e = t; while (e !== null)
      }
    }

    function Bi(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var l = t[n];
            vt = l, b0(l, e)
          }
        m0(e)
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) v0(e), e = e.sibling
    }

    function v0(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Bi(e), e.flags & 2048 && Ol(9, e, e.return);
          break;
        case 3:
          Bi(e);
          break;
        case 12:
          Bi(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, os(e)) : Bi(e);
          break;
        default:
          Bi(e)
      }
    }

    function os(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var l = t[n];
            vt = l, b0(l, e)
          }
        m0(e)
      }
      for (e = e.child; e !== null;) {
        switch (t = e, t.tag) {
          case 0:
          case 11:
          case 15:
            Ol(8, t, t.return), os(t);
            break;
          case 22:
            n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, os(t));
            break;
          default:
            os(t)
        }
        e = e.sibling
      }
    }

    function b0(e, t) {
      for (; vt !== null;) {
        var n = vt;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Ol(8, n, t);
            break;
          case 23:
          case 22:
            if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
              var l = n.memoizedState.cachePool.pool;
              l != null && l.refCount++
            }
            break;
          case 24:
            go(n.memoizedState.cache)
        }
        if (l = n.child, l !== null) l.return = n, vt = l;
        else e: for (n = e; vt !== null;) {
          l = vt;
          var i = l.sibling,
            o = l.return;
          if (u0(l), l === n) {
            vt = null;
            break e
          }
          if (i !== null) {
            i.return = o, vt = i;
            break e
          }
          vt = o
        }
      }
    }
    var Ym = {
        getCacheForType: function(e) {
          var t = Bt(dt),
            n = t.data.get(e);
          return n === void 0 && (n = e(), t.data.set(e, n)), n
        },
        cacheSignal: function() {
          return Bt(dt).controller.signal
        }
      },
      Km = typeof WeakMap == "function" ? WeakMap : Map,
      Te = 0,
      We = null,
      ye = null,
      me = 0,
      Ce = 0,
      Xt = null,
      pl = !1,
      ai = !1,
      Xc = !1,
      Pn = 0,
      Fe = 0,
      Rl = 0,
      Fl = 0,
      Qc = 0,
      It = 0,
      Ia = 0,
      qi = null,
      jt = null,
      Xu = !1,
      Js = 0,
      S0 = 0,
      Cs = 1 / 0,
      ks = null,
      wl = null,
      ht = 0,
      Tl = null,
      Za = null,
      Vn = 0,
      Qu = 0,
      Vu = null,
      x0 = null,
      Yi = 0,
      Iu = null;

    function Pt() {
      return (Te & 2) !== 0 && me !== 0 ? me & -me : le.T !== null ? Ic() : Og()
    }

    function A0() {
      if (It === 0)
        if ((me & 536870912) === 0 || ve) {
          var e = Lo;
          Lo <<= 1, (Lo & 3932160) === 0 && (Lo = 262144), It = e
        } else It = 536870912;
      return e = tn.current, e !== null && (e.flags |= 32), It
    }

    function Gt(e, t, n) {
      (e === We && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null) && (Ja(e, 0), ml(e, me, It, !1)), uo(e, n), ((Te & 2) === 0 || e !== We) && (e === We && ((Te & 2) === 0 && (Fl |= n), Fe === 4 && ml(e, me, It, !1)), Rn(e))
    }

    function w0(e, t, n) {
      if ((Te & 6) !== 0) throw Error(L(327));
      var l = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ro(e, t),
        i = l ? Vm(e, t) : iu(e, t, !0),
        o = l;
      do {
        if (i === 0) {
          ai && !l && ml(e, t, 0, !1);
          break
        } else {
          if (n = e.current.alternate, o && !Xm(n)) {
            i = iu(e, t, !1), o = !1;
            continue
          }
          if (i === 2) {
            if (o = t, e.errorRecoveryDisabledLanes & o) var r = 0;
            else r = e.pendingLanes & -536870913, r = r !== 0 ? r : r & 536870912 ? 536870912 : 0;
            if (r !== 0) {
              t = r;
              e: {
                var u = e;i = qi;
                var d = u.current.memoizedState.isDehydrated;
                if (d && (Ja(u, r).flags |= 256), r = iu(u, r, !1), r !== 2) {
                  if (Xc && !d) {
                    u.errorRecoveryDisabledLanes |= o, Fl |= o, i = 4;
                    break e
                  }
                  o = jt, jt = i, o !== null && (jt === null ? jt = o : jt.push.apply(jt, o))
                }
                i = r
              }
              if (o = !1, i !== 2) continue
            }
          }
          if (i === 1) {
            Ja(e, 0), ml(e, t, 0, !0);
            break
          }
          e: {
            switch (l = e, o = i, o) {
              case 0:
              case 1:
                throw Error(L(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                ml(l, t, It, !pl);
                break e;
              case 2:
                jt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(L(329))
            }
            if ((t & 62914560) === t && (i = Js + 300 - Zt(), 10 < i)) {
              if (ml(l, t, It, !pl), js(l, 0, !0) !== 0) break e;
              Vn = t, l.timeoutHandle = q0(Gf.bind(null, l, n, jt, ks, Xu, t, It, Fl, Ia, pl, o, "Throttled", -0, 0), i);
              break e
            }
            Gf(l, n, jt, ks, Xu, t, It, Fl, Ia, pl, o, null, -0, 0)
          }
        }
        break
      } while (!0);
      Rn(e)
    }

    function Gf(e, t, n, l, i, o, r, u, d, f, c, g, h, v) {
      if (e.timeoutHandle = -1, g = t.subtreeFlags, g & 8192 || (g & 16785408) === 16785408) {
        g = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: Yn
        }, p0(t, o, g);
        var A = (o & 62914560) === o ? Js - Zt() : (o & 4194048) === o ? S0 - Zt() : 0;
        if (A = C1(g, A), A !== null) {
          Vn = o, e.cancelPendingCommit = A(qf.bind(null, e, t, o, n, l, i, r, u, d, c, g, null, h, v)), ml(e, o, r, !f);
          return
        }
      }
      qf(e, t, o, n, l, i, r, u, d)
    }

    function Xm(e) {
      for (var t = e;;) {
        var n = t.tag;
        if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
          for (var l = 0; l < n.length; l++) {
            var i = n[l],
              o = i.getSnapshot;
            i = i.value;
            try {
              if (!en(o(), i)) return !1
            } catch {
              return !1
            }
          }
        if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return
          }
          t.sibling.return = t.return, t = t.sibling
        }
      }
      return !0
    }

    function ml(e, t, n, l) {
      t &= ~Qc, t &= ~Fl, e.suspendedLanes |= t, e.pingedLanes &= ~t, l && (e.warmLanes |= t), l = e.expirationTimes;
      for (var i = t; 0 < i;) {
        var o = 31 - Ft(i),
          r = 1 << o;
        l[o] = -1, i &= ~r
      }
      n !== 0 && Eg(e, n, t)
    }

    function Fs() {
      return (Te & 6) === 0 ? (po(0, !1), !1) : !0
    }

    function Vc() {
      if (ye !== null) {
        if (Ce === 0) var e = ye.return;
        else e = ye, Kn = ra = null, Nc(e), ja = null, Fi = 0, e = ye;
        for (; e !== null;) n0(e.alternate, e), e = e.return;
        ye = null
      }
    }

    function Ja(e, t) {
      var n = e.timeoutHandle;
      n !== -1 && (e.timeoutHandle = -1, c1(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Vn = 0, Vc(), We = e, ye = n = Xn(e.current, null), me = t, Ce = 0, Xt = null, pl = !1, ai = ro(e, t), Xc = !1, Ia = It = Qc = Fl = Rl = Fe = 0, jt = qi = null, Xu = !1, (t & 8) !== 0 && (t |= t & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= t; 0 < l;) {
          var i = 31 - Ft(l),
            o = 1 << i;
          t |= e[i], l &= ~o
        }
      return Pn = t, Ys(), n
    }

    function T0(e, t) {
      ue = null, le.H = eo, t === li || t === Xs ? (t = bf(), Ce = 3) : t === zc ? (t = bf(), Ce = 4) : Ce = t === $c ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, ye === null && (Fe = 1, Bs(e, dn(t, e.current)))
    }

    function B0() {
      var e = tn.current;
      return e === null ? !0 : (me & 4194048) === me ? gn === null : (me & 62914560) === me || (me & 536870912) !== 0 ? e === gn : !1
    }

    function z0() {
      var e = le.H;
      return le.H = eo, e === null ? eo : e
    }

    function E0() {
      var e = le.A;
      return le.A = Ym, e
    }

    function Os() {
      Fe = 4, pl || (me & 4194048) !== me && tn.current !== null || (ai = !0), (Rl & 134217727) === 0 && (Fl & 134217727) === 0 || We === null || ml(We, me, It, !1)
    }

    function iu(e, t, n) {
      var l = Te;
      Te |= 2;
      var i = z0(),
        o = E0();
      (We !== e || me !== t) && (ks = null, Ja(e, t)), t = !1;
      var r = Fe;
      e: do try {
          if (Ce !== 0 && ye !== null) {
            var u = ye,
              d = Xt;
            switch (Ce) {
              case 8:
                Vc(), r = 6;
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                tn.current === null && (t = !0);
                var f = Ce;
                if (Ce = 0, Xt = null, Da(e, u, d, f), n && ai) {
                  r = 0;
                  break e
                }
                break;
              default:
                f = Ce, Ce = 0, Xt = null, Da(e, u, d, f)
            }
          }
          Qm(), r = Fe;
          break
        } catch (c) {
          T0(e, c)
        }
        while (!0);
        return t && e.shellSuspendCounter++, Kn = ra = null, Te = l, le.H = i, le.A = o, ye === null && (We = null, me = 0, Ys()), r
    }

    function Qm() {
      for (; ye !== null;) C0(ye)
    }

    function Vm(e, t) {
      var n = Te;
      Te |= 2;
      var l = z0(),
        i = E0();
      We !== e || me !== t ? (ks = null, Cs = Zt() + 500, Ja(e, t)) : ai = ro(e, t);
      e: do try {
          if (Ce !== 0 && ye !== null) {
            t = ye;
            var o = Xt;
            t: switch (Ce) {
              case 1:
                Ce = 0, Xt = null, Da(e, t, o, 1);
                break;
              case 2:
              case 9:
                if (vf(o)) {
                  Ce = 0, Xt = null, $f(t);
                  break
                }
                t = function() {
                  Ce !== 2 && Ce !== 9 || We !== e || (Ce = 7), Rn(e)
                }, o.then(t, t);
                break e;
              case 3:
                Ce = 7;
                break e;
              case 4:
                Ce = 5;
                break e;
              case 7:
                vf(o) ? (Ce = 0, Xt = null, $f(t)) : (Ce = 0, Xt = null, Da(e, t, o, 7));
                break;
              case 5:
                var r = null;
                switch (ye.tag) {
                  case 26:
                    r = ye.memoizedState;
                  case 5:
                  case 27:
                    var u = ye;
                    if (r ? V0(r) : u.stateNode.complete) {
                      Ce = 0, Xt = null;
                      var d = u.sibling;
                      if (d !== null) ye = d;
                      else {
                        var f = u.return;
                        f !== null ? (ye = f, Ps(f)) : ye = null
                      }
                      break t
                    }
                }
                Ce = 0, Xt = null, Da(e, t, o, 5);
                break;
              case 6:
                Ce = 0, Xt = null, Da(e, t, o, 6);
                break;
              case 8:
                Vc(), Fe = 6;
                break e;
              default:
                throw Error(L(462))
            }
          }
          Im();
          break
        } catch (c) {
          T0(e, c)
        }
        while (!0);
        return Kn = ra = null, le.H = l, le.A = i, Te = n, ye !== null ? 0 : (We = null, me = 0, Ys(), Fe)
    }

    function Im() {
      for (; ye !== null && !vp();) C0(ye)
    }

    function C0(e) {
      var t = t0(e.alternate, e, Pn);
      e.memoizedProps = e.pendingProps, t === null ? Ps(e) : ye = t
    }

    function $f(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Df(n, t, t.pendingProps, t.type, void 0, me);
          break;
        case 11:
          t = Df(n, t, t.pendingProps, t.type.render, t.ref, me);
          break;
        case 5:
          Nc(t);
        default:
          n0(n, t), t = ye = nh(t, Pn), t = t0(n, t, Pn)
      }
      e.memoizedProps = e.pendingProps, t === null ? Ps(e) : ye = t
    }

    function Da(e, t, n, l) {
      Kn = ra = null, Nc(t), ja = null, Fi = 0;
      var i = t.return;
      try {
        if (Hm(e, i, t, n, me)) {
          Fe = 1, Bs(e, dn(n, e.current)), ye = null;
          return
        }
      } catch (o) {
        if (i !== null) throw ye = i, o;
        Fe = 1, Bs(e, dn(n, e.current)), ye = null;
        return
      }
      t.flags & 32768 ? (ve || l === 1 ? e = !0 : ai || (me & 536870912) !== 0 ? e = !1 : (pl = e = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = tn.current, l !== null && l.tag === 13 && (l.flags |= 16384))), k0(t, e)) : Ps(t)
    }

    function Ps(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          k0(t, pl);
          return
        }
        e = t.return;
        var n = jm(t.alternate, t, Pn);
        if (n !== null) {
          ye = n;
          return
        }
        if (t = t.sibling, t !== null) {
          ye = t;
          return
        }
        ye = t = e
      } while (t !== null);
      Fe === 0 && (Fe = 5)
    }

    function k0(e, t) {
      do {
        var n = Gm(e.alternate, e);
        if (n !== null) {
          n.flags &= 32767, ye = n;
          return
        }
        if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
          ye = e;
          return
        }
        ye = e = n
      } while (e !== null);
      Fe = 6, ye = null
    }

    function qf(e, t, n, l, i, o, r, u, d) {
      e.cancelPendingCommit = null;
      do er(); while (ht !== 0);
      if ((Te & 6) !== 0) throw Error(L(327));
      if (t !== null) {
        if (t === e.current) throw Error(L(177));
        if (o = t.lanes | t.childLanes, o |= bc, Cp(e, n, o, r, u, d), e === We && (ye = We = null, me = 0), Za = t, Tl = e, Vn = n, Qu = o, Vu = i, x0 = l, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Pm(hs, function() {
            return L0(), null
          })) : (e.callbackNode = null, e.callbackPriority = 0), l = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || l) {
          l = le.T, le.T = null, i = Be.p, Be.p = 2, r = Te, Te |= 4;
          try {
            $m(e, t, n)
          } finally {
            Te = r, Be.p = i, le.T = l
          }
        }
        ht = 1, O0(), R0(), M0()
      }
    }

    function O0() {
      if (ht === 1) {
        ht = 0;
        var e = Tl,
          t = Za,
          n = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || n) {
          n = le.T, le.T = null;
          var l = Be.p;
          Be.p = 2;
          var i = Te;
          Te |= 4;
          try {
            g0(t, e);
            var o = Pu,
              r = Vg(e.containerInfo),
              u = o.focusedElem,
              d = o.selectionRange;
            if (r !== u && u && u.ownerDocument && Qg(u.ownerDocument.documentElement, u)) {
              if (d !== null && vc(u)) {
                var f = d.start,
                  c = d.end;
                if (c === void 0 && (c = f), "selectionStart" in u) u.selectionStart = f, u.selectionEnd = Math.min(c, u.value.length);
                else {
                  var g = u.ownerDocument || document,
                    h = g && g.defaultView || window;
                  if (h.getSelection) {
                    var v = h.getSelection(),
                      A = u.textContent.length,
                      w = Math.min(d.start, A),
                      R = d.end === void 0 ? w : Math.min(d.end, A);
                    !v.extend && w > R && (r = R, R = w, w = r);
                    var b = df(u, w),
                      p = df(u, R);
                    if (b && p && (v.rangeCount !== 1 || v.anchorNode !== b.node || v.anchorOffset !== b.offset || v.focusNode !== p.node || v.focusOffset !== p.offset)) {
                      var x = g.createRange();
                      x.setStart(b.node, b.offset), v.removeAllRanges(), w > R ? (v.addRange(x), v.extend(p.node, p.offset)) : (x.setEnd(p.node, p.offset), v.addRange(x))
                    }
                  }
                }
              }
              for (g = [], v = u; v = v.parentNode;) v.nodeType === 1 && g.push({
                element: v,
                left: v.scrollLeft,
                top: v.scrollTop
              });
              for (typeof u.focus == "function" && u.focus(), u = 0; u < g.length; u++) {
                var T = g[u];
                T.element.scrollLeft = T.left, T.element.scrollTop = T.top
              }
            }
            _s = !!Fu, Pu = Fu = null
          } finally {
            Te = i, Be.p = l, le.T = n
          }
        }
        e.current = t, ht = 2
      }
    }

    function R0() {
      if (ht === 2) {
        ht = 0;
        var e = Tl,
          t = Za,
          n = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || n) {
          n = le.T, le.T = null;
          var l = Be.p;
          Be.p = 2;
          var i = Te;
          Te |= 4;
          try {
            r0(e, t.alternate, t)
          } finally {
            Te = i, Be.p = l, le.T = n
          }
        }
        ht = 3
      }
    }

    function M0() {
      if (ht === 4 || ht === 3) {
        ht = 0, bp();
        var e = Tl,
          t = Za,
          n = Vn,
          l = x0;
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? ht = 5 : (ht = 0, Za = Tl = null, N0(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (i === 0 && (wl = null), dc(n), t = t.stateNode, Jt && typeof Jt.onCommitFiberRoot == "function") try {
          Jt.onCommitFiberRoot(so, t, void 0, (t.current.flags & 128) === 128)
        } catch {}
        if (l !== null) {
          t = le.T, i = Be.p, Be.p = 2, le.T = null;
          try {
            for (var o = e.onRecoverableError, r = 0; r < l.length; r++) {
              var u = l[r];
              o(u.value, {
                componentStack: u.stack
              })
            }
          } finally {
            le.T = t, Be.p = i
          }
        }(Vn & 3) !== 0 && er(), Rn(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Iu ? Yi++ : (Yi = 0, Iu = e) : Yi = 0, po(0, !1)
      }
    }

    function N0(e, t) {
      (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, go(t)))
    }

    function er() {
      return O0(), R0(), M0(), L0()
    }

    function L0() {
      if (ht !== 5) return !1;
      var e = Tl,
        t = Qu;
      Qu = 0;
      var n = dc(Vn),
        l = le.T,
        i = Be.p;
      try {
        Be.p = 32 > n ? 32 : n, le.T = null, n = Vu, Vu = null;
        var o = Tl,
          r = Vn;
        if (ht = 0, Za = Tl = null, Vn = 0, (Te & 6) !== 0) throw Error(L(331));
        var u = Te;
        if (Te |= 4, v0(o.current), y0(o, o.current, r, n), Te = u, po(0, !1), Jt && typeof Jt.onPostCommitFiberRoot == "function") try {
          Jt.onPostCommitFiberRoot(so, o)
        } catch {}
        return !0
      } finally {
        Be.p = i, le.T = l, N0(e, t)
      }
    }

    function Yf(e, t, n) {
      t = dn(n, t), t = $u(e.stateNode, t, 2), e = Al(e, t, 2), e !== null && (uo(e, 2), Rn(e))
    }

    function ke(e, t, n) {
      if (e.tag === 3) Yf(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            Yf(t, e, n);
            break
          } else if (t.tag === 1) {
            var l = t.stateNode;
            if (typeof t.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (wl === null || !wl.has(l))) {
              e = dn(n, e), n = Ih(2), l = Al(t, n, 2), l !== null && (Zh(n, l, t, e), uo(l, 2), Rn(l));
              break
            }
          }
          t = t.return
        }
    }

    function ou(e, t, n) {
      var l = e.pingCache;
      if (l === null) {
        l = e.pingCache = new Km;
        var i = new Set;
        l.set(t, i)
      } else i = l.get(t), i === void 0 && (i = new Set, l.set(t, i));
      i.has(n) || (Xc = !0, i.add(n), e = Zm.bind(null, e, t, n), t.then(e, e))
    }

    function Zm(e, t, n) {
      var l = e.pingCache;
      l !== null && l.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, We === e && (me & n) === n && (Fe === 4 || Fe === 3 && (me & 62914560) === me && 300 > Zt() - Js ? (Te & 2) === 0 && Ja(e, 0) : Qc |= n, Ia === me && (Ia = 0)), Rn(e)
    }

    function D0(e, t) {
      t === 0 && (t = zg()), e = sa(e, t), e !== null && (uo(e, t), Rn(e))
    }

    function Jm(e) {
      var t = e.memoizedState,
        n = 0;
      t !== null && (n = t.retryLane), D0(e, n)
    }

    function Fm(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var l = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          l = e.stateNode;
          break;
        case 22:
          l = e.stateNode._retryCache;
          break;
        default:
          throw Error(L(314))
      }
      l !== null && l.delete(t), D0(e, n)
    }

    function Pm(e, t) {
      return uc(e, t)
    }
    var Rs = null,
      wa = null,
      Zu = !1,
      Ms = !1,
      su = !1,
      vl = 0;

    function Rn(e) {
      e !== wa && e.next === null && (wa === null ? Rs = wa = e : wa = wa.next = e), Ms = !0, Zu || (Zu = !0, t1())
    }

    function po(e, t) {
      if (!su && Ms) {
        su = !0;
        do
          for (var n = !1, l = Rs; l !== null;) {
            if (!t)
              if (e !== 0) {
                var i = l.pendingLanes;
                if (i === 0) var o = 0;
                else {
                  var r = l.suspendedLanes,
                    u = l.pingedLanes;
                  o = (1 << 31 - Ft(42 | e) + 1) - 1, o &= i & ~(r & ~u), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0
                }
                o !== 0 && (n = !0, Kf(l, o))
              } else o = me, o = js(l, l === We ? o : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (o & 3) === 0 || ro(l, o) || (n = !0, Kf(l, o));
            l = l.next
          }
        while (n);
        su = !1
      }
    }

    function e1() {
      W0()
    }

    function W0() {
      Ms = Zu = !1;
      var e = 0;
      vl !== 0 && u1() && (e = vl);
      for (var t = Zt(), n = null, l = Rs; l !== null;) {
        var i = l.next,
          o = H0(l, t);
        o === 0 ? (l.next = null, n === null ? Rs = i : n.next = i, i === null && (wa = n)) : (n = l, (e !== 0 || (o & 3) !== 0) && (Ms = !0)), l = i
      }
      ht !== 0 && ht !== 5 || po(e, !1), vl !== 0 && (vl = 0)
    }

    function H0(e, t) {
      for (var n = e.suspendedLanes, l = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o;) {
        var r = 31 - Ft(o),
          u = 1 << r,
          d = i[r];
        d === -1 ? ((u & n) === 0 || (u & l) !== 0) && (i[r] = Ep(u, t)) : d <= t && (e.expiredLanes |= u), o &= ~u
      }
      if (t = We, n = me, n = js(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l = e.callbackNode, n === 0 || e === t && (Ce === 2 || Ce === 9) || e.cancelPendingCommit !== null) return l !== null && l !== null && Wr(l), e.callbackNode = null, e.callbackPriority = 0;
      if ((n & 3) === 0 || ro(e, n)) {
        if (t = n & -n, t === e.callbackPriority) return t;
        switch (l !== null && Wr(l), dc(n)) {
          case 2:
          case 8:
            n = Tg;
            break;
          case 32:
            n = hs;
            break;
          case 268435456:
            n = Bg;
            break;
          default:
            n = hs
        }
        return l = _0.bind(null, e), n = uc(n, l), e.callbackPriority = t, e.callbackNode = n, t
      }
      return l !== null && l !== null && Wr(l), e.callbackPriority = 2, e.callbackNode = null, 2
    }

    function _0(e, t) {
      if (ht !== 0 && ht !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
      var n = e.callbackNode;
      if (er() && e.callbackNode !== n) return null;
      var l = me;
      return l = js(e, e === We ? l : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), l === 0 ? null : (w0(e, l, t), H0(e, Zt()), e.callbackNode != null && e.callbackNode === n ? _0.bind(null, e) : null)
    }

    function Kf(e, t) {
      if (er()) return null;
      w0(e, t, !0)
    }

    function t1() {
      d1(function() {
        (Te & 6) !== 0 ? uc(wg, e1) : W0()
      })
    }

    function Ic() {
      if (vl === 0) {
        var e = Xa;
        e === 0 && (e = No, No <<= 1, (No & 261888) === 0 && (No = 256)), vl = e
      }
      return vl
    }

    function Xf(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Jo("" + e)
    }

    function Qf(e, t) {
      var n = t.ownerDocument.createElement("input");
      return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e
    }

    function n1(e, t, n, l, i) {
      if (t === "submit" && n && n.stateNode === i) {
        var o = Xf((i[$t] || null).action),
          r = l.submitter;
        r && (t = (t = r[$t] || null) ? Xf(t.formAction) : r.getAttribute("formAction"), t !== null && (o = t, r = null));
        var u = new Gs("action", "action", null, l, i);
        e.push({
          event: u,
          listeners: [{
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (vl !== 0) {
                  var d = r ? Qf(i, r) : new FormData(i);
                  ju(n, {
                    pending: !0,
                    data: d,
                    method: i.method,
                    action: o
                  }, null, d)
                }
              } else typeof o == "function" && (u.preventDefault(), d = r ? Qf(i, r) : new FormData(i), ju(n, {
                pending: !0,
                data: d,
                method: i.method,
                action: o
              }, o, d))
            },
            currentTarget: i
          }]
        })
      }
    }
    for (Ko = 0; Ko < Cu.length; Ko++) Xo = Cu[Ko], Vf = Xo.toLowerCase(), If = Xo[0].toUpperCase() + Xo.slice(1), bn(Vf, "on" + If);
    var Xo, Vf, If, Ko;
    bn(Zg, "onAnimationEnd");
    bn(Jg, "onAnimationIteration");
    bn(Fg, "onAnimationStart");
    bn("dblclick", "onDoubleClick");
    bn("focusin", "onFocus");
    bn("focusout", "onBlur");
    bn(Sm, "onTransitionRun");
    bn(xm, "onTransitionStart");
    bn(Am, "onTransitionCancel");
    bn(Pg, "onTransitionEnd");
    Ya("onMouseEnter", ["mouseout", "mouseover"]);
    Ya("onMouseLeave", ["mouseout", "mouseover"]);
    Ya("onPointerEnter", ["pointerout", "pointerover"]);
    Ya("onPointerLeave", ["pointerout", "pointerover"]);
    aa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
    aa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
    aa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    aa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
    aa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
    aa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var to = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
      l1 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(to));

    function U0(e, t) {
      t = (t & 4) !== 0;
      for (var n = 0; n < e.length; n++) {
        var l = e[n],
          i = l.event;
        l = l.listeners;
        e: {
          var o = void 0;
          if (t)
            for (var r = l.length - 1; 0 <= r; r--) {
              var u = l[r],
                d = u.instance,
                f = u.currentTarget;
              if (u = u.listener, d !== o && i.isPropagationStopped()) break e;
              o = u, i.currentTarget = f;
              try {
                o(i)
              } catch (c) {
                ps(c)
              }
              i.currentTarget = null, o = d
            } else
              for (r = 0; r < l.length; r++) {
                if (u = l[r], d = u.instance, f = u.currentTarget, u = u.listener, d !== o && i.isPropagationStopped()) break e;
                o = u, i.currentTarget = f;
                try {
                  o(i)
                } catch (c) {
                  ps(c)
                }
                i.currentTarget = null, o = d
              }
        }
      }
    }

    function he(e, t) {
      var n = t[Su];
      n === void 0 && (n = t[Su] = new Set);
      var l = e + "__bubble";
      n.has(l) || (j0(t, e, 2, !1), n.add(l))
    }

    function ru(e, t, n) {
      var l = 0;
      t && (l |= 4), j0(n, e, l, t)
    }
    var Qo = "_reactListening" + Math.random().toString(36).slice(2);

    function Zc(e) {
      if (!e[Qo]) {
        e[Qo] = !0, Rg.forEach(function(n) {
          n !== "selectionchange" && (l1.has(n) || ru(n, !1, e), ru(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Qo] || (t[Qo] = !0, ru("selectionchange", !1, t))
      }
    }

    function j0(e, t, n, l) {
      switch (P0(t)) {
        case 2:
          var i = R1;
          break;
        case 8:
          i = M1;
          break;
        default:
          i = ed
      }
      n = i.bind(null, t, n, e), i = void 0, !Bu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), l ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
      }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
      }) : e.addEventListener(t, n, !1)
    }

    function uu(e, t, n, l, i) {
      var o = l;
      if ((t & 1) === 0 && (t & 2) === 0 && l !== null) e: for (;;) {
        if (l === null) return;
        var r = l.tag;
        if (r === 3 || r === 4) {
          var u = l.stateNode.containerInfo;
          if (u === i) break;
          if (r === 4)
            for (r = l.return; r !== null;) {
              var d = r.tag;
              if ((d === 3 || d === 4) && r.stateNode.containerInfo === i) return;
              r = r.return
            }
          for (; u !== null;) {
            if (r = za(u), r === null) return;
            if (d = r.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              l = o = r;
              continue e
            }
            u = u.parentNode
          }
        }
        l = l.return
      }
      Ug(function() {
        var f = o,
          c = hc(n),
          g = [];
        e: {
          var h = eh.get(e);
          if (h !== void 0) {
            var v = Gs,
              A = e;
            switch (e) {
              case "keypress":
                if (Po(n) === 0) break e;
              case "keydown":
              case "keyup":
                v = Fp;
                break;
              case "focusin":
                A = "focus", v = Gr;
                break;
              case "focusout":
                A = "blur", v = Gr;
                break;
              case "beforeblur":
              case "afterblur":
                v = Gr;
                break;
              case "click":
                if (n.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                v = tf;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                v = jp;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                v = tm;
                break;
              case Zg:
              case Jg:
              case Fg:
                v = qp;
                break;
              case Pg:
                v = lm;
                break;
              case "scroll":
              case "scrollend":
                v = _p;
                break;
              case "wheel":
                v = im;
                break;
              case "copy":
              case "cut":
              case "paste":
                v = Kp;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                v = lf;
                break;
              case "toggle":
              case "beforetoggle":
                v = sm
            }
            var w = (t & 4) !== 0,
              R = !w && (e === "scroll" || e === "scrollend"),
              b = w ? h !== null ? h + "Capture" : null : h;
            w = [];
            for (var p = f, x; p !== null;) {
              var T = p;
              if (x = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || x === null || b === null || (T = Qi(p, b), T != null && w.push(no(p, T, x))), R) break;
              p = p.return
            }
            0 < w.length && (h = new v(h, A, null, n, c), g.push({
              event: h,
              listeners: w
            }))
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (h = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", h && n !== Tu && (A = n.relatedTarget || n.fromElement) && (za(A) || A[ei])) break e;
            if ((v || h) && (h = c.window === c ? c : (h = c.ownerDocument) ? h.defaultView || h.parentWindow : window, v ? (A = n.relatedTarget || n.toElement, v = f, A = A ? za(A) : null, A !== null && (R = oo(A), w = A.tag, A !== R || w !== 5 && w !== 27 && w !== 6) && (A = null)) : (v = null, A = f), v !== A)) {
              if (w = tf, T = "onMouseLeave", b = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (w = lf, T = "onPointerLeave", b = "onPointerEnter", p = "pointer"), R = v == null ? h : Oi(v), x = A == null ? h : Oi(A), h = new w(T, p + "leave", v, n, c), h.target = R, h.relatedTarget = x, T = null, za(c) === f && (w = new w(b, p + "enter", A, n, c), w.target = x, w.relatedTarget = R, T = w), R = T, v && A) t: {
                for (w = a1, b = v, p = A, x = 0, T = b; T; T = w(T)) x++;T = 0;
                for (var E = p; E; E = w(E)) T++;
                for (; 0 < x - T;) b = w(b),
                x--;
                for (; 0 < T - x;) p = w(p),
                T--;
                for (; x--;) {
                  if (b === p || p !== null && b === p.alternate) {
                    w = b;
                    break t
                  }
                  b = w(b), p = w(p)
                }
                w = null
              }
              else w = null;
              v !== null && Zf(g, h, v, w, !1), A !== null && R !== null && Zf(g, R, A, w, !0)
            }
          }
          e: {
            if (h = f ? Oi(f) : window, v = h.nodeName && h.nodeName.toLowerCase(), v === "select" || v === "input" && h.type === "file") var z = rf;
            else if (sf(h))
              if (Kg) z = mm;
              else {
                z = ym;
                var k = hm
              }
            else v = h.nodeName,
            !v || v.toLowerCase() !== "input" || h.type !== "checkbox" && h.type !== "radio" ? f && gc(f.elementType) && (z = rf) : z = pm;
            if (z && (z = z(e, f))) {
              Yg(g, z, n, c);
              break e
            }
            k && k(e, h, f),
            e === "focusout" && f && h.type === "number" && f.memoizedProps.value != null && wu(h, "number", h.value)
          }
          switch (k = f ? Oi(f) : window, e) {
            case "focusin":
              (sf(k) || k.contentEditable === "true") && (ka = k, zu = f, Di = null);
              break;
            case "focusout":
              Di = zu = ka = null;
              break;
            case "mousedown":
              Eu = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              Eu = !1, ff(g, n, c);
              break;
            case "selectionchange":
              if (bm) break;
            case "keydown":
            case "keyup":
              ff(g, n, c)
          }
          var m;
          if (mc) e: {
            switch (e) {
              case "compositionstart":
                var B = "onCompositionStart";
                break e;
              case "compositionend":
                B = "onCompositionEnd";
                break e;
              case "compositionupdate":
                B = "onCompositionUpdate";
                break e
            }
            B = void 0
          }
          else Ca ? $g(e, n) && (B = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (B = "onCompositionStart");B && (Gg && n.locale !== "ko" && (Ca || B !== "onCompositionStart" ? B === "onCompositionEnd" && Ca && (m = jg()) : (yl = c, yc = "value" in yl ? yl.value : yl.textContent, Ca = !0)), k = Ns(f, B), 0 < k.length && (B = new nf(B, e, null, n, c), g.push({
            event: B,
            listeners: k
          }), m ? B.data = m : (m = qg(n), m !== null && (B.data = m)))),
          (m = um ? cm(e, n) : dm(e, n)) && (B = Ns(f, "onBeforeInput"), 0 < B.length && (k = new nf("onBeforeInput", "beforeinput", null, n, c), g.push({
            event: k,
            listeners: B
          }), k.data = m)),
          n1(g, e, f, n, c)
        }
        U0(g, t)
      })
    }

    function no(e, t, n) {
      return {
        instance: e,
        listener: t,
        currentTarget: n
      }
    }

    function Ns(e, t) {
      for (var n = t + "Capture", l = []; e !== null;) {
        var i = e,
          o = i.stateNode;
        if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || o === null || (i = Qi(e, n), i != null && l.unshift(no(e, i, o)), i = Qi(e, t), i != null && l.push(no(e, i, o))), e.tag === 3) return l;
        e = e.return
      }
      return []
    }

    function a1(e) {
      if (e === null) return null;
      do e = e.return; while (e && e.tag !== 5 && e.tag !== 27);
      return e || null
    }

    function Zf(e, t, n, l, i) {
      for (var o = t._reactName, r = []; n !== null && n !== l;) {
        var u = n,
          d = u.alternate,
          f = u.stateNode;
        if (u = u.tag, d !== null && d === l) break;
        u !== 5 && u !== 26 && u !== 27 || f === null || (d = f, i ? (f = Qi(n, o), f != null && r.unshift(no(n, f, d))) : i || (f = Qi(n, o), f != null && r.push(no(n, f, d)))), n = n.return
      }
      r.length !== 0 && e.push({
        event: t,
        listeners: r
      })
    }
    var i1 = /\r\n?/g,
      o1 = /\u0000|\uFFFD/g;

    function Jf(e) {
      return (typeof e == "string" ? e : "" + e).replace(i1, `
`).replace(o1, "")
    }

    function G0(e, t) {
      return t = Jf(t), Jf(e) === t
    }

    function Ne(e, t, n, l, i, o) {
      switch (n) {
        case "children":
          typeof l == "string" ? t === "body" || t === "textarea" && l === "" || Ka(e, l) : (typeof l == "number" || typeof l == "bigint") && t !== "body" && Ka(e, "" + l);
          break;
        case "className":
          Wo(e, "class", l);
          break;
        case "tabIndex":
          Wo(e, "tabindex", l);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          Wo(e, n, l);
          break;
        case "style":
          _g(e, l, o);
          break;
        case "data":
          if (t !== "object") {
            Wo(e, "data", l);
            break
          }
        case "src":
        case "href":
          if (l === "" && (t !== "a" || n !== "href")) {
            e.removeAttribute(n);
            break
          }
          if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(n);
            break
          }
          l = Jo("" + l), e.setAttribute(n, l);
          break;
        case "action":
        case "formAction":
          if (typeof l == "function") {
            e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
            break
          } else typeof o == "function" && (n === "formAction" ? (t !== "input" && Ne(e, t, "name", i.name, i, null), Ne(e, t, "formEncType", i.formEncType, i, null), Ne(e, t, "formMethod", i.formMethod, i, null), Ne(e, t, "formTarget", i.formTarget, i, null)) : (Ne(e, t, "encType", i.encType, i, null), Ne(e, t, "method", i.method, i, null), Ne(e, t, "target", i.target, i, null)));
          if (l == null || typeof l == "symbol" || typeof l == "boolean") {
            e.removeAttribute(n);
            break
          }
          l = Jo("" + l), e.setAttribute(n, l);
          break;
        case "onClick":
          l != null && (e.onclick = Yn);
          break;
        case "onScroll":
          l != null && he("scroll", e);
          break;
        case "onScrollEnd":
          l != null && he("scrollend", e);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(L(61));
            if (n = l.__html, n != null) {
              if (i.children != null) throw Error(L(60));
              e.innerHTML = n
            }
          }
          break;
        case "multiple":
          e.multiple = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "muted":
          e.muted = l && typeof l != "function" && typeof l != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
            e.removeAttribute("xlink:href");
            break
          }
          n = Jo("" + l), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "" + l) : e.removeAttribute(n);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          l && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
          break;
        case "capture":
        case "download":
          l === !0 ? e.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? e.setAttribute(n, l) : e.removeAttribute(n);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? e.setAttribute(n, l) : e.removeAttribute(n);
          break;
        case "rowSpan":
        case "start":
          l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? e.removeAttribute(n) : e.setAttribute(n, l);
          break;
        case "popover":
          he("beforetoggle", e), he("toggle", e), Zo(e, "popover", l);
          break;
        case "xlinkActuate":
          Wn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
          break;
        case "xlinkArcrole":
          Wn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
          break;
        case "xlinkRole":
          Wn(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
          break;
        case "xlinkShow":
          Wn(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
          break;
        case "xlinkTitle":
          Wn(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
          break;
        case "xlinkType":
          Wn(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
          break;
        case "xmlBase":
          Wn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
          break;
        case "xmlLang":
          Wn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
          break;
        case "xmlSpace":
          Wn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
          break;
        case "is":
          Zo(e, "is", l);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Wp.get(n) || n, Zo(e, n, l))
      }
    }

    function Ju(e, t, n, l, i, o) {
      switch (n) {
        case "style":
          _g(e, l, o);
          break;
        case "dangerouslySetInnerHTML":
          if (l != null) {
            if (typeof l != "object" || !("__html" in l)) throw Error(L(61));
            if (n = l.__html, n != null) {
              if (i.children != null) throw Error(L(60));
              e.innerHTML = n
            }
          }
          break;
        case "children":
          typeof l == "string" ? Ka(e, l) : (typeof l == "number" || typeof l == "bigint") && Ka(e, "" + l);
          break;
        case "onScroll":
          l != null && he("scroll", e);
          break;
        case "onScrollEnd":
          l != null && he("scrollend", e);
          break;
        case "onClick":
          l != null && (e.onclick = Yn);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!Mg.hasOwnProperty(n)) e: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), o = e[$t] || null, o = o != null ? o[n] : null, typeof o == "function" && e.removeEventListener(t, o, i), typeof l == "function")) {
              typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, l, i);
              break e
            }
            n in e ? e[n] = l : l === !0 ? e.setAttribute(n, "") : Zo(e, n, l)
          }
      }
    }

    function zt(e, t, n) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          he("error", e), he("load", e);
          var l = !1,
            i = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var r = n[o];
              if (r != null) switch (o) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(L(137, t));
                default:
                  Ne(e, t, o, r, n, null)
              }
            } i && Ne(e, t, "srcSet", n.srcSet, n, null), l && Ne(e, t, "src", n.src, n, null);
          return;
        case "input":
          he("invalid", e);
          var u = o = r = i = null,
            d = null,
            f = null;
          for (l in n)
            if (n.hasOwnProperty(l)) {
              var c = n[l];
              if (c != null) switch (l) {
                case "name":
                  i = c;
                  break;
                case "type":
                  r = c;
                  break;
                case "checked":
                  d = c;
                  break;
                case "defaultChecked":
                  f = c;
                  break;
                case "value":
                  o = c;
                  break;
                case "defaultValue":
                  u = c;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (c != null) throw Error(L(137, t));
                  break;
                default:
                  Ne(e, t, l, c, n, null)
              }
            } Dg(e, o, u, d, f, r, i, !1);
          return;
        case "select":
          he("invalid", e), l = r = o = null;
          for (i in n)
            if (n.hasOwnProperty(i) && (u = n[i], u != null)) switch (i) {
              case "value":
                o = u;
                break;
              case "defaultValue":
                r = u;
                break;
              case "multiple":
                l = u;
              default:
                Ne(e, t, i, u, n, null)
            }
          t = o, n = r, e.multiple = !!l, t != null ? Ha(e, !!l, t, !1) : n != null && Ha(e, !!l, n, !0);
          return;
        case "textarea":
          he("invalid", e), o = i = l = null;
          for (r in n)
            if (n.hasOwnProperty(r) && (u = n[r], u != null)) switch (r) {
              case "value":
                l = u;
                break;
              case "defaultValue":
                i = u;
                break;
              case "children":
                o = u;
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(L(91));
                break;
              default:
                Ne(e, t, r, u, n, null)
            }
          Hg(e, l, i, o);
          return;
        case "option":
          for (d in n) n.hasOwnProperty(d) && (l = n[d], l != null) && (d === "selected" ? e.selected = l && typeof l != "function" && typeof l != "symbol" : Ne(e, t, d, l, n, null));
          return;
        case "dialog":
          he("beforetoggle", e), he("toggle", e), he("cancel", e), he("close", e);
          break;
        case "iframe":
        case "object":
          he("load", e);
          break;
        case "video":
        case "audio":
          for (l = 0; l < to.length; l++) he(to[l], e);
          break;
        case "image":
          he("error", e), he("load", e);
          break;
        case "details":
          he("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          he("error", e), he("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (f in n)
            if (n.hasOwnProperty(f) && (l = n[f], l != null)) switch (f) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(L(137, t));
              default:
                Ne(e, t, f, l, n, null)
            }
          return;
        default:
          if (gc(t)) {
            for (c in n) n.hasOwnProperty(c) && (l = n[c], l !== void 0 && Ju(e, t, c, l, n, void 0));
            return
          }
      }
      for (u in n) n.hasOwnProperty(u) && (l = n[u], l != null && Ne(e, t, u, l, n, null))
    }

    function s1(e, t, n, l) {
      switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var i = null,
            o = null,
            r = null,
            u = null,
            d = null,
            f = null,
            c = null;
          for (v in n) {
            var g = n[v];
            if (n.hasOwnProperty(v) && g != null) switch (v) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = g;
              default:
                l.hasOwnProperty(v) || Ne(e, t, v, null, l, g)
            }
          }
          for (var h in l) {
            var v = l[h];
            if (g = n[h], l.hasOwnProperty(h) && (v != null || g != null)) switch (h) {
              case "type":
                o = v;
                break;
              case "name":
                i = v;
                break;
              case "checked":
                f = v;
                break;
              case "defaultChecked":
                c = v;
                break;
              case "value":
                r = v;
                break;
              case "defaultValue":
                u = v;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(L(137, t));
                break;
              default:
                v !== g && Ne(e, t, h, v, l, g)
            }
          }
          Au(e, r, u, d, f, c, o, i);
          return;
        case "select":
          v = r = u = h = null;
          for (o in n)
            if (d = n[o], n.hasOwnProperty(o) && d != null) switch (o) {
              case "value":
                break;
              case "multiple":
                v = d;
              default:
                l.hasOwnProperty(o) || Ne(e, t, o, null, l, d)
            }
          for (i in l)
            if (o = l[i], d = n[i], l.hasOwnProperty(i) && (o != null || d != null)) switch (i) {
              case "value":
                h = o;
                break;
              case "defaultValue":
                u = o;
                break;
              case "multiple":
                r = o;
              default:
                o !== d && Ne(e, t, i, o, l, d)
            }
          t = u, n = r, l = v, h != null ? Ha(e, !!n, h, !1) : !!l != !!n && (t != null ? Ha(e, !!n, t, !0) : Ha(e, !!n, n ? [] : "", !1));
          return;
        case "textarea":
          v = h = null;
          for (u in n)
            if (i = n[u], n.hasOwnProperty(u) && i != null && !l.hasOwnProperty(u)) switch (u) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ne(e, t, u, null, l, i)
            }
          for (r in l)
            if (i = l[r], o = n[r], l.hasOwnProperty(r) && (i != null || o != null)) switch (r) {
              case "value":
                h = i;
                break;
              case "defaultValue":
                v = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(L(91));
                break;
              default:
                i !== o && Ne(e, t, r, i, l, o)
            }
          Wg(e, h, v);
          return;
        case "option":
          for (var A in n) h = n[A], n.hasOwnProperty(A) && h != null && !l.hasOwnProperty(A) && (A === "selected" ? e.selected = !1 : Ne(e, t, A, null, l, h));
          for (d in l) h = l[d], v = n[d], l.hasOwnProperty(d) && h !== v && (h != null || v != null) && (d === "selected" ? e.selected = h && typeof h != "function" && typeof h != "symbol" : Ne(e, t, d, h, l, v));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var w in n) h = n[w], n.hasOwnProperty(w) && h != null && !l.hasOwnProperty(w) && Ne(e, t, w, null, l, h);
          for (f in l)
            if (h = l[f], v = n[f], l.hasOwnProperty(f) && h !== v && (h != null || v != null)) switch (f) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(L(137, t));
                break;
              default:
                Ne(e, t, f, h, l, v)
            }
          return;
        default:
          if (gc(t)) {
            for (var R in n) h = n[R], n.hasOwnProperty(R) && h !== void 0 && !l.hasOwnProperty(R) && Ju(e, t, R, void 0, l, h);
            for (c in l) h = l[c], v = n[c], !l.hasOwnProperty(c) || h === v || h === void 0 && v === void 0 || Ju(e, t, c, h, l, v);
            return
          }
      }
      for (var b in n) h = n[b], n.hasOwnProperty(b) && h != null && !l.hasOwnProperty(b) && Ne(e, t, b, null, l, h);
      for (g in l) h = l[g], v = n[g], !l.hasOwnProperty(g) || h === v || h == null && v == null || Ne(e, t, g, h, l, v)
    }

    function Ff(e) {
      switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1
      }
    }

    function r1() {
      if (typeof performance.getEntriesByType == "function") {
        for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
          var i = n[l],
            o = i.transferSize,
            r = i.initiatorType,
            u = i.duration;
          if (o && u && Ff(r)) {
            for (r = 0, u = i.responseEnd, l += 1; l < n.length; l++) {
              var d = n[l],
                f = d.startTime;
              if (f > u) break;
              var c = d.transferSize,
                g = d.initiatorType;
              c && Ff(g) && (d = d.responseEnd, r += c * (d < u ? 1 : (u - f) / (d - f)))
            }
            if (--l, t += 8 * (o + r) / (i.duration / 1e3), e++, 10 < e) break
          }
        }
        if (0 < e) return t / e / 1e6
      }
      return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5
    }
    var Fu = null,
      Pu = null;

    function Ls(e) {
      return e.nodeType === 9 ? e : e.ownerDocument
    }

    function Pf(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0
      }
    }

    function $0(e, t) {
      if (e === 0) switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0
      }
      return e === 1 && t === "foreignObject" ? 0 : e
    }

    function ec(e, t) {
      return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var cu = null;

    function u1() {
      var e = window.event;
      return e && e.type === "popstate" ? e === cu ? !1 : (cu = e, !0) : (cu = null, !1)
    }
    var q0 = typeof setTimeout == "function" ? setTimeout : void 0,
      c1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
      eg = typeof Promise == "function" ? Promise : void 0,
      d1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof eg < "u" ? function(e) {
        return eg.resolve(null).then(e).catch(f1)
      } : q0;

    function f1(e) {
      setTimeout(function() {
        throw e
      })
    }

    function Nl(e) {
      return e === "head"
    }

    function tg(e, t) {
      var n = t,
        l = 0;
      do {
        var i = n.nextSibling;
        if (e.removeChild(n), i && i.nodeType === 8)
          if (n = i.data, n === "/$" || n === "/&") {
            if (l === 0) {
              e.removeChild(i), Pa(t);
              return
            }
            l--
          } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") l++;
        else if (n === "html") Ki(e.ownerDocument.documentElement);
        else if (n === "head") {
          n = e.ownerDocument.head, Ki(n);
          for (var o = n.firstChild; o;) {
            var r = o.nextSibling,
              u = o.nodeName;
            o[co] || u === "SCRIPT" || u === "STYLE" || u === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = r
          }
        } else n === "body" && Ki(e.ownerDocument.body);
        n = i
      } while (n);
      Pa(t)
    }

    function ng(e, t) {
      var n = e;
      e = 0;
      do {
        var l = n.nextSibling;
        if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), l && l.nodeType === 8)
          if (n = l.data, n === "/$") {
            if (e === 0) break;
            e--
          } else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
        n = l
      } while (n)
    }

    function tc(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (t = t.nextSibling, n.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            tc(n), fc(n);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (n.rel.toLowerCase() === "stylesheet") continue
        }
        e.removeChild(n)
      }
    }

    function g1(e, t, n, l) {
      for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break
        } else if (l) {
          if (!e[co]) switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence")) break;
              if (o !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
              return e;
            default:
              return e
          }
        } else if (t === "input" && e.type === "hidden") {
          var o = i.name == null ? null : "" + i.name;
          if (i.type === "hidden" && e.getAttribute("name") === o) return e
        } else return e;
        if (e = hn(e.nextSibling), e === null) break
      }
      return null
    }

    function h1(e, t, n) {
      if (t === "") return null;
      for (; e.nodeType !== 3;)
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = hn(e.nextSibling), e === null)) return null;
      return e
    }

    function Y0(e, t) {
      for (; e.nodeType !== 8;)
        if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = hn(e.nextSibling), e === null)) return null;
      return e
    }

    function nc(e) {
      return e.data === "$?" || e.data === "$~"
    }

    function lc(e) {
      return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading"
    }

    function y1(e, t) {
      var n = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = t;
      else if (e.data !== "$?" || n.readyState !== "loading") t();
      else {
        var l = function() {
          t(), n.removeEventListener("DOMContentLoaded", l)
        };
        n.addEventListener("DOMContentLoaded", l), e._reactRetry = l
      }
    }

    function hn(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
          if (t === "/$" || t === "/&") return null
        }
      }
      return e
    }
    var ac = null;

    function lg(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$" || n === "/&") {
            if (t === 0) return hn(e.nextSibling);
            t--
          } else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++
        }
        e = e.nextSibling
      }
      return null
    }

    function ag(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
            if (t === 0) return e;
            t--
          } else n !== "/$" && n !== "/&" || t++
        }
        e = e.previousSibling
      }
      return null
    }

    function K0(e, t, n) {
      switch (t = Ls(n), e) {
        case "html":
          if (e = t.documentElement, !e) throw Error(L(452));
          return e;
        case "head":
          if (e = t.head, !e) throw Error(L(453));
          return e;
        case "body":
          if (e = t.body, !e) throw Error(L(454));
          return e;
        default:
          throw Error(L(451))
      }
    }

    function Ki(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      fc(e)
    }
    var yn = new Map,
      ig = new Set;

    function Ds(e) {
      return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var el = Be.d;
    Be.d = {
      f: p1,
      r: m1,
      D: v1,
      C: b1,
      L: S1,
      m: x1,
      X: w1,
      S: A1,
      M: T1
    };

    function p1() {
      var e = el.f(),
        t = Fs();
      return e || t
    }

    function m1(e) {
      var t = ti(e);
      t !== null && t.tag === 5 && t.type === "form" ? _h(t) : el.r(e)
    }
    var ii = typeof document > "u" ? null : document;

    function X0(e, t, n) {
      var l = ii;
      if (l && typeof t == "string" && t) {
        var i = cn(t);
        i = 'link[rel="' + e + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), ig.has(i) || (ig.add(i), e = {
          rel: e,
          crossOrigin: n,
          href: t
        }, l.querySelector(i) === null && (t = l.createElement("link"), zt(t, "link", e), bt(t), l.head.appendChild(t)))
      }
    }

    function v1(e) {
      el.D(e), X0("dns-prefetch", e, null)
    }

    function b1(e, t) {
      el.C(e, t), X0("preconnect", e, t)
    }

    function S1(e, t, n) {
      el.L(e, t, n);
      var l = ii;
      if (l && e && t) {
        var i = 'link[rel="preload"][as="' + cn(t) + '"]';
        t === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + cn(n.imageSrcSet) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + cn(n.imageSizes) + '"]')) : i += '[href="' + cn(e) + '"]';
        var o = i;
        switch (t) {
          case "style":
            o = Fa(e);
            break;
          case "script":
            o = oi(e)
        }
        yn.has(o) || (e = qe({
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        }, n), yn.set(o, e), l.querySelector(i) !== null || t === "style" && l.querySelector(mo(o)) || t === "script" && l.querySelector(vo(o)) || (t = l.createElement("link"), zt(t, "link", e), bt(t), l.head.appendChild(t)))
      }
    }

    function x1(e, t) {
      el.m(e, t);
      var n = ii;
      if (n && e) {
        var l = t && typeof t.as == "string" ? t.as : "script",
          i = 'link[rel="modulepreload"][as="' + cn(l) + '"][href="' + cn(e) + '"]',
          o = i;
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            o = oi(e)
        }
        if (!yn.has(o) && (e = qe({
            rel: "modulepreload",
            href: e
          }, t), yn.set(o, e), n.querySelector(i) === null)) {
          switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (n.querySelector(vo(o))) return
          }
          l = n.createElement("link"), zt(l, "link", e), bt(l), n.head.appendChild(l)
        }
      }
    }

    function A1(e, t, n) {
      el.S(e, t, n);
      var l = ii;
      if (l && e) {
        var i = Wa(l).hoistableStyles,
          o = Fa(e);
        t = t || "default";
        var r = i.get(o);
        if (!r) {
          var u = {
            loading: 0,
            preload: null
          };
          if (r = l.querySelector(mo(o))) u.loading = 5;
          else {
            e = qe({
              rel: "stylesheet",
              href: e,
              "data-precedence": t
            }, n), (n = yn.get(o)) && Jc(e, n);
            var d = r = l.createElement("link");
            bt(d), zt(d, "link", e), d._p = new Promise(function(f, c) {
              d.onload = f, d.onerror = c
            }), d.addEventListener("load", function() {
              u.loading |= 1
            }), d.addEventListener("error", function() {
              u.loading |= 2
            }), u.loading |= 4, ss(r, t, l)
          }
          r = {
            type: "stylesheet",
            instance: r,
            count: 1,
            state: u
          }, i.set(o, r)
        }
      }
    }

    function w1(e, t) {
      el.X(e, t);
      var n = ii;
      if (n && e) {
        var l = Wa(n).hoistableScripts,
          i = oi(e),
          o = l.get(i);
        o || (o = n.querySelector(vo(i)), o || (e = qe({
          src: e,
          async: !0
        }, t), (t = yn.get(i)) && Fc(e, t), o = n.createElement("script"), bt(o), zt(o, "link", e), n.head.appendChild(o)), o = {
          type: "script",
          instance: o,
          count: 1,
          state: null
        }, l.set(i, o))
      }
    }

    function T1(e, t) {
      el.M(e, t);
      var n = ii;
      if (n && e) {
        var l = Wa(n).hoistableScripts,
          i = oi(e),
          o = l.get(i);
        o || (o = n.querySelector(vo(i)), o || (e = qe({
          src: e,
          async: !0,
          type: "module"
        }, t), (t = yn.get(i)) && Fc(e, t), o = n.createElement("script"), bt(o), zt(o, "link", e), n.head.appendChild(o)), o = {
          type: "script",
          instance: o,
          count: 1,
          state: null
        }, l.set(i, o))
      }
    }

    function og(e, t, n, l) {
      var i = (i = bl.current) ? Ds(i) : null;
      if (!i) throw Error(L(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Fa(n.href), n = Wa(i).hoistableStyles, l = n.get(t), l || (l = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, n.set(t, l)), l) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        case "link":
          if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
            e = Fa(n.href);
            var o = Wa(i).hoistableStyles,
              r = o.get(e);
            if (r || (i = i.ownerDocument || i, r = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: {
                  loading: 0,
                  preload: null
                }
              }, o.set(e, r), (o = i.querySelector(mo(e))) && !o._p && (r.instance = o, r.state.loading = 5), yn.has(e) || (n = {
                rel: "preload",
                as: "style",
                href: n.href,
                crossOrigin: n.crossOrigin,
                integrity: n.integrity,
                media: n.media,
                hrefLang: n.hrefLang,
                referrerPolicy: n.referrerPolicy
              }, yn.set(e, n), o || B1(i, e, n, r.state))), t && l === null) throw Error(L(528, ""));
            return r
          }
          if (t && l !== null) throw Error(L(529, ""));
          return null;
        case "script":
          return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = oi(n), n = Wa(i).hoistableScripts, l = n.get(t), l || (l = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, n.set(t, l)), l) : {
            type: "void",
            instance: null,
            count: 0,
            state: null
          };
        default:
          throw Error(L(444, e))
      }
    }

    function Fa(e) {
      return 'href="' + cn(e) + '"'
    }

    function mo(e) {
      return 'link[rel="stylesheet"][' + e + "]"
    }

    function Q0(e) {
      return qe({}, e, {
        "data-precedence": e.precedence,
        precedence: null
      })
    }

    function B1(e, t, n, l) {
      e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? l.loading = 1 : (t = e.createElement("link"), l.preload = t, t.addEventListener("load", function() {
        return l.loading |= 1
      }), t.addEventListener("error", function() {
        return l.loading |= 2
      }), zt(t, "link", n), bt(t), e.head.appendChild(t))
    }

    function oi(e) {
      return '[src="' + cn(e) + '"]'
    }

    function vo(e) {
      return "script[async]" + e
    }

    function sg(e, t, n) {
      if (t.count++, t.instance === null) switch (t.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + cn(n.href) + '"]');
          if (l) return t.instance = l, bt(l), l;
          var i = qe({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return l = (e.ownerDocument || e).createElement("style"), bt(l), zt(l, "style", i), ss(l, n.precedence, e), t.instance = l;
        case "stylesheet":
          i = Fa(n.href);
          var o = e.querySelector(mo(i));
          if (o) return t.state.loading |= 4, t.instance = o, bt(o), o;
          l = Q0(n), (i = yn.get(i)) && Jc(l, i), o = (e.ownerDocument || e).createElement("link"), bt(o);
          var r = o;
          return r._p = new Promise(function(u, d) {
            r.onload = u, r.onerror = d
          }), zt(o, "link", l), t.state.loading |= 4, ss(o, n.precedence, e), t.instance = o;
        case "script":
          return o = oi(n.src), (i = e.querySelector(vo(o))) ? (t.instance = i, bt(i), i) : (l = n, (i = yn.get(o)) && (l = qe({}, n), Fc(l, i)), e = e.ownerDocument || e, i = e.createElement("script"), bt(i), zt(i, "link", l), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(L(443, t.type))
      } else t.type === "stylesheet" && (t.state.loading & 4) === 0 && (l = t.instance, t.state.loading |= 4, ss(l, n.precedence, e));
      return t.instance
    }

    function ss(e, t, n) {
      for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), i = l.length ? l[l.length - 1] : null, o = i, r = 0; r < l.length; r++) {
        var u = l[r];
        if (u.dataset.precedence === t) o = u;
        else if (o !== i) break
      }
      o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild))
    }

    function Jc(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title)
    }

    function Fc(e, t) {
      e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity)
    }
    var rs = null;

    function rg(e, t, n) {
      if (rs === null) {
        var l = new Map,
          i = rs = new Map;
        i.set(n, l)
      } else i = rs, l = i.get(n), l || (l = new Map, i.set(n, l));
      if (l.has(e)) return l;
      for (l.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
        var o = n[i];
        if (!(o[co] || o[wt] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
          var r = o.getAttribute(t) || "";
          r = e + r;
          var u = l.get(r);
          u ? u.push(o) : l.set(r, [o])
        }
      }
      return l
    }

    function ug(e, t, n) {
      e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null)
    }

    function z1(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
          return !0;
        case "link":
          if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
          return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
        case "script":
          if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0
      }
      return !1
    }

    function V0(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }

    function E1(e, t, n, l) {
      if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
        if (n.instance === null) {
          var i = Fa(l.href),
            o = t.querySelector(mo(i));
          if (o) {
            t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ws.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, bt(o);
            return
          }
          o = t.ownerDocument || t, l = Q0(l), (i = yn.get(i)) && Jc(l, i), o = o.createElement("link"), bt(o);
          var r = o;
          r._p = new Promise(function(u, d) {
            r.onload = u, r.onerror = d
          }), zt(o, "link", l), n.instance = o
        }
        e.stylesheets === null && (e.stylesheets = new Map), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Ws.bind(e), t.addEventListener("load", n), t.addEventListener("error", n))
      }
    }
    var du = 0;

    function C1(e, t) {
      return e.stylesheets && e.count === 0 && us(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
        var l = setTimeout(function() {
          if (e.stylesheets && us(e, e.stylesheets), e.unsuspend) {
            var o = e.unsuspend;
            e.unsuspend = null, o()
          }
        }, 6e4 + t);
        0 < e.imgBytes && du === 0 && (du = 62500 * r1());
        var i = setTimeout(function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && us(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o()
          }
        }, (e.imgBytes > du ? 50 : 800) + t);
        return e.unsuspend = n,
          function() {
            e.unsuspend = null, clearTimeout(l), clearTimeout(i)
          }
      } : null
    }

    function Ws() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) us(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          this.unsuspend = null, e()
        }
      }
    }
    var Hs = null;

    function us(e, t) {
      e.stylesheets = null, e.unsuspend !== null && (e.count++, Hs = new Map, t.forEach(k1, e), Hs = null, Ws.call(e))
    }

    function k1(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Hs.get(e);
        if (n) var l = n.get(null);
        else {
          n = new Map, Hs.set(e, n);
          for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), o = 0; o < i.length; o++) {
            var r = i[o];
            (r.nodeName === "LINK" || r.getAttribute("media") !== "not all") && (n.set(r.dataset.precedence, r), l = r)
          }
          l && n.set(null, l)
        }
        i = t.instance, r = i.getAttribute("data-precedence"), o = n.get(r) || l, o === l && n.set(null, i), n.set(r, i), this.count++, l = Ws.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), o ? o.parentNode.insertBefore(i, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4
      }
    }
    var lo = {
      $$typeof: qn,
      Provider: null,
      Consumer: null,
      _currentValue: Vl,
      _currentValue2: Vl,
      _threadCount: 0
    };

    function O1(e, t, n, l, i, o, r, u, d) {
      this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Hr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Hr(0), this.hiddenUpdates = Hr(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = o, this.onRecoverableError = r, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.incompleteTransitions = new Map
    }

    function I0(e, t, n, l, i, o, r, u, d, f, c, g) {
      return e = new O1(e, t, n, r, d, f, c, g, u), t = 1, o === !0 && (t |= 24), o = Vt(3, null, null, t), e.current = o, o.stateNode = e, t = Tc(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
        element: l,
        isDehydrated: n,
        cache: t
      }, Ec(o), e
    }

    function Z0(e) {
      return e ? (e = Ma, e) : Ma
    }

    function J0(e, t, n, l, i, o) {
      i = Z0(i), l.context === null ? l.context = i : l.pendingContext = i, l = xl(t), l.payload = {
        element: n
      }, o = o === void 0 ? null : o, o !== null && (l.callback = o), n = Al(e, l, t), n !== null && (Gt(n, e, t), Hi(n, e, t))
    }

    function cg(e, t) {
      if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
      }
    }

    function Pc(e, t) {
      cg(e, t), (e = e.alternate) && cg(e, t)
    }

    function F0(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = sa(e, 67108864);
        t !== null && Gt(t, e, 67108864), Pc(e, 67108864)
      }
    }

    function dg(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Pt();
        t = cc(t);
        var n = sa(e, t);
        n !== null && Gt(n, e, t), Pc(e, t)
      }
    }
    var _s = !0;

    function R1(e, t, n, l) {
      var i = le.T;
      le.T = null;
      var o = Be.p;
      try {
        Be.p = 2, ed(e, t, n, l)
      } finally {
        Be.p = o, le.T = i
      }
    }

    function M1(e, t, n, l) {
      var i = le.T;
      le.T = null;
      var o = Be.p;
      try {
        Be.p = 8, ed(e, t, n, l)
      } finally {
        Be.p = o, le.T = i
      }
    }

    function ed(e, t, n, l) {
      if (_s) {
        var i = ic(l);
        if (i === null) uu(e, t, l, Us, n), fg(e, l);
        else if (L1(i, e, t, n, l)) l.stopPropagation();
        else if (fg(e, l), t & 4 && -1 < N1.indexOf(e)) {
          for (; i !== null;) {
            var o = ti(i);
            if (o !== null) switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var r = Kl(o.pendingLanes);
                  if (r !== 0) {
                    var u = o;
                    for (u.pendingLanes |= 2, u.entangledLanes |= 2; r;) {
                      var d = 1 << 31 - Ft(r);
                      u.entanglements[1] |= d, r &= ~d
                    }
                    Rn(o), (Te & 6) === 0 && (Cs = Zt() + 500, po(0, !1))
                  }
                }
                break;
              case 31:
              case 13:
                u = sa(o, 2), u !== null && Gt(u, o, 2), Fs(), Pc(o, 2)
            }
            if (o = ic(l), o === null && uu(e, t, l, Us, n), o === i) break;
            i = o
          }
          i !== null && l.stopPropagation()
        } else uu(e, t, l, null, n)
      }
    }

    function ic(e) {
      return e = hc(e), td(e)
    }
    var Us = null;

    function td(e) {
      if (Us = null, e = za(e), e !== null) {
        var t = oo(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (e = vg(t), e !== null) return e;
            e = null
          } else if (n === 31) {
            if (e = bg(t), e !== null) return e;
            e = null
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
          } else t !== e && (e = null)
        }
      }
      return Us = e, null
    }

    function P0(e) {
      switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (Sp()) {
            case wg:
              return 2;
            case Tg:
              return 8;
            case hs:
            case xp:
              return 32;
            case Bg:
              return 268435456;
            default:
              return 32
          }
        default:
          return 32
      }
    }
    var oc = !1,
      Bl = null,
      zl = null,
      El = null,
      ao = new Map,
      io = new Map,
      gl = [],
      N1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function fg(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Bl = null;
          break;
        case "dragenter":
        case "dragleave":
          zl = null;
          break;
        case "mouseover":
        case "mouseout":
          El = null;
          break;
        case "pointerover":
        case "pointerout":
          ao.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          io.delete(t.pointerId)
      }
    }

    function zi(e, t, n, l, i, o) {
      return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: l,
        nativeEvent: o,
        targetContainers: [i]
      }, t !== null && (t = ti(t), t !== null && F0(t)), e) : (e.eventSystemFlags |= l, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e)
    }

    function L1(e, t, n, l, i) {
      switch (t) {
        case "focusin":
          return Bl = zi(Bl, e, t, n, l, i), !0;
        case "dragenter":
          return zl = zi(zl, e, t, n, l, i), !0;
        case "mouseover":
          return El = zi(El, e, t, n, l, i), !0;
        case "pointerover":
          var o = i.pointerId;
          return ao.set(o, zi(ao.get(o) || null, e, t, n, l, i)), !0;
        case "gotpointercapture":
          return o = i.pointerId, io.set(o, zi(io.get(o) || null, e, t, n, l, i)), !0
      }
      return !1
    }

    function ey(e) {
      var t = za(e.target);
      if (t !== null) {
        var n = oo(t);
        if (n !== null) {
          if (t = n.tag, t === 13) {
            if (t = vg(n), t !== null) {
              e.blockedOn = t, Vd(e.priority, function() {
                dg(n)
              });
              return
            }
          } else if (t === 31) {
            if (t = bg(n), t !== null) {
              e.blockedOn = t, Vd(e.priority, function() {
                dg(n)
              });
              return
            }
          } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return
          }
        }
      }
      e.blockedOn = null
    }

    function cs(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = ic(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var l = new n.constructor(n.type, n);
          Tu = l, n.target.dispatchEvent(l), Tu = null
        } else return t = ti(n), t !== null && F0(t), e.blockedOn = n, !1;
        t.shift()
      }
      return !0
    }

    function gg(e, t, n) {
      cs(e) && n.delete(t)
    }

    function D1() {
      oc = !1, Bl !== null && cs(Bl) && (Bl = null), zl !== null && cs(zl) && (zl = null), El !== null && cs(El) && (El = null), ao.forEach(gg), io.forEach(gg)
    }

    function Vo(e, t) {
      e.blockedOn === t && (e.blockedOn = null, oc || (oc = !0, yt.unstable_scheduleCallback(yt.unstable_NormalPriority, D1)))
    }
    var Io = null;

    function hg(e) {
      Io !== e && (Io = e, yt.unstable_scheduleCallback(yt.unstable_NormalPriority, function() {
        Io === e && (Io = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t],
            l = e[t + 1],
            i = e[t + 2];
          if (typeof l != "function") {
            if (td(l || n) === null) continue;
            break
          }
          var o = ti(n);
          o !== null && (e.splice(t, 3), t -= 3, ju(o, {
            pending: !0,
            data: i,
            method: n.method,
            action: l
          }, l, i))
        }
      }))
    }

    function Pa(e) {
      function t(d) {
        return Vo(d, e)
      }
      Bl !== null && Vo(Bl, e), zl !== null && Vo(zl, e), El !== null && Vo(El, e), ao.forEach(t), io.forEach(t);
      for (var n = 0; n < gl.length; n++) {
        var l = gl[n];
        l.blockedOn === e && (l.blockedOn = null)
      }
      for (; 0 < gl.length && (n = gl[0], n.blockedOn === null);) ey(n), n.blockedOn === null && gl.shift();
      if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
        for (l = 0; l < n.length; l += 3) {
          var i = n[l],
            o = n[l + 1],
            r = i[$t] || null;
          if (typeof o == "function") r || hg(n);
          else if (r) {
            var u = null;
            if (o && o.hasAttribute("formAction")) {
              if (i = o, r = o[$t] || null) u = r.formAction;
              else if (td(i) !== null) continue
            } else u = r.action;
            typeof u == "function" ? n[l + 1] = u : (n.splice(l, 3), l -= 3), hg(n)
          }
        }
    }

    function ty() {
      function e(o) {
        o.canIntercept && o.info === "react-transition" && o.intercept({
          handler: function() {
            return new Promise(function(r) {
              return i = r
            })
          },
          focusReset: "manual",
          scroll: "manual"
        })
      }

      function t() {
        i !== null && (i(), i = null), l || setTimeout(n, 20)
      }

      function n() {
        if (!l && !navigation.transition) {
          var o = navigation.currentEntry;
          o && o.url != null && navigation.navigate(o.url, {
            state: o.getState(),
            info: "react-transition",
            history: "replace"
          })
        }
      }
      if (typeof navigation == "object") {
        var l = !1,
          i = null;
        return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100),
          function() {
            l = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null)
          }
      }
    }

    function nd(e) {
      this._internalRoot = e
    }
    tr.prototype.render = nd.prototype.render = function(e) {
      var t = this._internalRoot;
      if (t === null) throw Error(L(409));
      var n = t.current,
        l = Pt();
      J0(n, l, e, t, null, null)
    };
    tr.prototype.unmount = nd.prototype.unmount = function() {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        J0(e.current, 2, null, e, null, null), Fs(), t[ei] = null
      }
    };

    function tr(e) {
      this._internalRoot = e
    }
    tr.prototype.unstable_scheduleHydration = function(e) {
      if (e) {
        var t = Og();
        e = {
          blockedOn: null,
          target: e,
          priority: t
        };
        for (var n = 0; n < gl.length && t !== 0 && t < gl[n].priority; n++);
        gl.splice(n, 0, e), n === 0 && ey(e)
      }
    };
    var yg = pg.version;
    if (yg !== "19.2.7") throw Error(L(527, yg, "19.2.7"));
    Be.findDOMNode = function(e) {
      var t = e._reactInternals;
      if (t === void 0) throw typeof e.render == "function" ? Error(L(188)) : (e = Object.keys(e).join(","), Error(L(268, e)));
      return e = gp(t), e = e !== null ? Sg(e) : null, e = e === null ? null : e.stateNode, e
    };
    var W1 = {
      bundleType: 0,
      version: "19.2.7",
      rendererPackageName: "react-dom",
      currentDispatcherRef: le,
      reconcilerVersion: "19.2.7"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (Ei = __REACT_DEVTOOLS_GLOBAL_HOOK__, !Ei.isDisabled && Ei.supportsFiber)) try {
      so = Ei.inject(W1), Jt = Ei
    } catch {}
    var Ei;
    nr.createRoot = function(e, t) {
      if (!mg(e)) throw Error(L(299));
      var n = !1,
        l = "",
        i = Xh,
        o = Qh,
        r = Vh;
      return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (l = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (r = t.onRecoverableError)), t = I0(e, 1, !1, null, null, n, l, null, i, o, r, ty), e[ei] = t.current, Zc(e), new nd(t)
    };
    nr.hydrateRoot = function(e, t, n) {
      if (!mg(e)) throw Error(L(299));
      var l = !1,
        i = "",
        o = Xh,
        r = Qh,
        u = Vh,
        d = null;
      return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (r = n.onCaughtError), n.onRecoverableError !== void 0 && (u = n.onRecoverableError), n.formState !== void 0 && (d = n.formState)), t = I0(e, 1, !0, t, n ?? null, l, i, d, o, r, u, ty), t.context = Z0(null), n = t.current, l = Pt(), l = cc(l), i = xl(l), i.callback = null, Al(n, i, l), n = l, t.current.lanes = n, uo(t, n), Rn(t), e[ei] = t.current, Zc(e), new tr(t)
    };
    nr.version = "19.2.7"
  });
  var iy = Tn((Xv, ay) => {
    "use strict";

    function ly() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ly)
      } catch (e) {
        console.error(e)
      }
    }
    ly(), ay.exports = ny()
  });
  var sy = Tn(lr => {
    "use strict";
    var H1 = Symbol.for("react.transitional.element"),
      _1 = Symbol.for("react.fragment");

    function oy(e, t, n) {
      var l = null;
      if (n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), "key" in t) {
        n = {};
        for (var i in t) i !== "key" && (n[i] = t[i])
      } else n = t;
      return t = n.ref, {
        $$typeof: H1,
        type: e,
        key: l,
        ref: t !== void 0 ? t : null,
        props: n
      }
    }
    lr.Fragment = _1;
    lr.jsx = oy;
    lr.jsxs = oy
  });
  var bo = Tn((Vv, ry) => {
    "use strict";
    ry.exports = sy()
  });
  var Zv = $l(pi()),
    _y = $l(iy());
  var D = $l(pi()),
    a = $l(bo()),
    wy = "v2.2",
    U1 = {
      MUM: {
        name: "Mumbai",
        short: "MUM",
        color: "#1A6BB5",
        dark: "#001C38",
        captain: "Hardik Pandey",
        ground: "Mumbai Central Ground",
        city: "Mumbai",
        coach: {
          name: "Mahela Jayawardenee",
          nationality: "Sri Lanka",
          style: "\u{1F3CF} Batting-focused",
          rating: 88
        },
        p: [
          ["Rohit Varma", "BAT", 88, 15, 3, 16.3],
          ["Suryakant Yadav", "BAT", 90, 10, 4, 16.3],
          ["Hardik Pandey", "AR", 78, 76, 3, 16.3],
          ["Jaspreet Bhumra", "BOWL", 15, 97, 5, 18],
          ["Trent Bolte", "BOWL", 18, 82, 3, 8.5],
          ["Quinton du Koch", "WKB", 82, 5, 2, 5.75],
          ["Ryan Rickleton", "WKB", 76, 5, 3, 3.4],
          ["Tilak Verma", "AR", 78, 30, 4, 16.3],
          ["Will Jacobs", "AR", 72, 65, 2, 1],
          ["Keshav Mahraj", "BOWL", 25, 78, 2, 4],
          ["Allah Ghazanfer", "BOWL", 15, 75, 3, 3.75],
          ["Shardul Thakkar", "AR", 58, 72, 1, 4],
          ["Deepak Chaahar", "AR", 35, 76, 2, 1],
          ["Sherfane Rutherfield", "BAT", 68, 15, 2, 2.4],
          ["Naman Dheer", "AR", 65, 50, 2, 5.25],
          ["Robin Mintz", "BAT", 65, 10, 1, 4.6],
          ["Mayank Markanday", "BOWL", 12, 68, 1, 1],
          ["Raj Angad Bawa", "AR", 62, 55, 1, 6]
        ]
      },
      CHN: {
        name: "Chennai",
        short: "CHN",
        color: "#D4B000",
        dark: "#3A2C00",
        captain: "Ruturaj Gaikwaad",
        ground: "Chennai Cricket Ground",
        city: "Chennai",
        coach: {
          name: "Stephen Flemming",
          nationality: "New Zealand",
          style: "\u2696\uFE0F Balanced approach",
          rating: 95
        },
        p: [
          ["Ruturaj Gaikwaad", "BAT", 84, 10, 4, 18],
          ["M.S. Dhonii", "WK", 80, 5, 2, 4],
          ["Sanju Samsan", "WKB", 83, 5, 5, 14],
          ["Shivam Dubbe", "AR", 74, 55, 2, 7],
          ["Noor Ahamed", "BOWL", 15, 82, 4, 10],
          ["Matt Hendry", "BOWL", 15, 78, 3, 2],
          ["Spencer Johnston", "BOWL", 15, 76, 2, 4],
          ["Rahul Chaahar", "BOWL", 18, 74, 1, 3],
          ["Anshul Kambhoj", "BOWL", 15, 75, 3, 3],
          ["Shreyas Gopaal", "BOWL", 20, 75, 2, 2],
          ["Matthew Shortt", "AR", 68, 60, 1, 5],
          ["Sarfaraaz Khan", "BAT", 75, 5, 3, 6],
          ["Dewald Breeves", "BAT", 72, 10, 2, 3],
          ["Amaan Khan", "AR", 58, 55, 0, 1],
          ["Kartik Sharman", "WKB", 78, 10, 4, 14.2],
          ["Urvil Patell", "WKB", 75, 5, 4, 3.5],
          ["Akeal Hussain", "BOWL", 15, 70, 1, 1],
          ["Ayush Mhaatre", "BAT", 78, 45, 5, 3]
        ]
      },
      BNG: {
        name: "Bengaluru",
        short: "BNG",
        color: "#C41E28",
        dark: "#3A0002",
        captain: "Rajat Patidaar",
        ground: "Bengaluru Cricket Ground",
        city: "Bengaluru",
        coach: {
          name: "Andy Flowaar",
          nationality: "Zimbabwe",
          style: "\u{1F3CF} Batting-focused",
          rating: 80
        },
        p: [
          ["Virat Kohali", "BAT", 92, 10, 5, 21],
          ["Rajat Patidaar", "BAT", 80, 10, 5, 11],
          ["Phil Saltt", "WKB", 78, 5, 3, 11.5],
          ["Jitesh Sharman", "WK", 72, 5, 3, 11],
          ["Josh Hazelwood", "BOWL", 15, 85, 3, 12.5],
          ["Bhuvneshver Kumar", "BOWL", 20, 78, 2, 10.75],
          ["Yash Dayyal", "BOWL", 12, 72, 3, 5],
          ["Krunal Pandey", "AR", 65, 72, 3, 5.75],
          ["Tim Davids", "AR", 76, 30, 2, 3.4],
          ["Venkatesh Aiyer", "AR", 72, 60, 2, 3],
          ["Devdutt Padikkel", "BAT", 76, 10, 3, 6.5],
          ["Jacob Bethall", "AR", 68, 60, 2, 2.8],
          ["Romario Sheppard", "AR", 62, 68, 2, 1],
          ["Rasikh Darr", "BOWL", 15, 70, 2, 1.5],
          ["Suyash Sharman", "BOWL", 12, 68, 2, 2],
          ["Mangesh Yadaw", "BOWL", 10, 68, 2, 1],
          ["Swapneel Singh", "AR", 55, 65, 1, 1],
          ["Jordan Coxe", "BAT", 65, 5, 1, 1]
        ]
      },
      GJ: {
        name: "Gujarat",
        short: "GJ",
        color: "#2E3B5E",
        dark: "#0A0E20",
        captain: "Shubhman Gill",
        ground: "Gujarat International Ground",
        city: "Gujarat",
        coach: {
          name: "Ashish Nehhraa",
          nationality: "India",
          style: "\u{1F3B3} Bowling-focused",
          rating: 85
        },
        p: [
          ["Shubhman Gill", "BAT", 88, 10, 6, 16.5],
          ["Jos Buttlar", "WKB", 86, 5, 3, 15],
          ["Sai Sudhaarsan", "BAT", 80, 20, 5, 4],
          ["Rasheed Khan", "AR", 55, 93, 5, 18],
          ["Kagiso Rabaada", "BOWL", 30, 90, 4, 4],
          ["Mohammad Siraj", "BOWL", 18, 84, 3, 12.25],
          ["Washington Sundarr", "AR", 62, 75, 3, 3.2],
          ["Rahul Tiwatia", "AR", 70, 60, 2, 4],
          ["Kumar Kushaagraa", "WK", 65, 5, 1, 7.6],
          ["Prasidh Krishnaa", "BOWL", 15, 76, 2, 9.5],
          ["Glenn Philips", "AR", 72, 55, 2, 2],
          ["Shah Rukh Khaan", "AR", 68, 40, 1, 5],
          ["Jason Holdaar", "AR", 62, 72, 2, 5],
          ["Sai Kishorr", "BOWL", 20, 72, 3, 5.25],
          ["Nishant Sindhuu", "AR", 60, 60, 2, 6.5],
          ["Gurnoor Braar", "BOWL", 15, 75, 4, 6],
          ["Manav Suthaar", "BOWL", 28, 82, 5, 4.5],
          ["Jayant Yadaw", "AR", 45, 65, 1, 1]
        ]
      },
      KOL: {
        name: "Kolkata",
        short: "KOL",
        color: "#432268",
        dark: "#1C0A30",
        captain: "Ajinkya Raahane",
        ground: "Kolkata Cricket Ground",
        city: "Kolkata",
        coach: {
          name: "Abhishek Nayyar",
          nationality: "India",
          style: "\u2696\uFE0F Balanced approach",
          rating: 72
        },
        p: [
          ["Sunil Narayan", "AR", 72, 84, 3, 13],
          ["Cameron Greene", "AR", 78, 72, 2, 27.25],
          ["Rinku Singhh", "BAT", 76, 10, 4, 13],
          ["Ajinkya Raahane", "BAT", 72, 10, 2, 1],
          ["Varun Chakravarthi", "BOWL", 20, 82, 4, 12],
          ["Rachin Ravindraa", "AR", 74, 65, 3, 4],
          ["Rovman Powel", "BAT", 75, 20, 2, 1.5],
          ["Finn Allan", "BAT", 72, 10, 2, 2],
          ["Matheesha Pathiranaa", "BOWL", 15, 86, 4, 18],
          ["Vaibhav Aroraa", "BOWL", 15, 72, 2, 5],
          ["Ramandeep Singhh", "AR", 65, 55, 2, 4],
          ["Ankhrish Raghuvanshi", "BAT", 76, 10, 5, 6],
          ["Tim Seifart", "WK", 65, 5, 1, 1],
          ["Anukool Roy", "AR", 45, 65, 1, 1],
          ["Navdeep Sainii", "BOWL", 15, 68, 1, 2],
          ["Blessing Muzarabanni", "BOWL", 15, 76, 2, 1],
          ["Daksh Kaamra", "AR", 52, 58, 1, 1],
          ["Sarthak Ranjaan", "AR", 50, 55, 0, 1]
        ]
      },
      DEL: {
        name: "Delhi",
        short: "DEL",
        color: "#1E50B0",
        dark: "#061430",
        captain: "Axar Patell",
        ground: "Delhi Cricket Ground",
        city: "Delhi",
        coach: {
          name: "Hemang Badaani",
          nationality: "India",
          style: "\u{1F3CF} Batting-focused",
          rating: 68
        },
        p: [
          ["K.L. Raahul", "WKB", 87, 10, 3, 14],
          ["Axar Patell", "AR", 72, 80, 5, 16.5],
          ["Kuldeep Yadaw", "BOWL", 22, 85, 4, 18],
          ["Mitchell Staarc", "BOWL", 25, 84, 3, 11.5],
          ["T. Nataraajan", "BOWL", 12, 76, 3, 10],
          ["David Millar", "BAT", 80, 10, 2, 7],
          ["Prithvi Shaaw", "BAT", 73, 10, 1, 7.5],
          ["Karun Nayar", "BAT", 74, 10, 3, 6],
          ["Ashutosh Sharman", "AR", 70, 55, 3, 3],
          ["Abishek Porall", "WK", 68, 5, 2, 4],
          ["Tristan Stubbz", "BAT", 72, 10, 2, 3],
          ["Sameer Rizwi", "AR", 68, 50, 2, 8.4],
          ["Pathum Nissankaa", "BAT", 76, 15, 3, 4],
          ["Kyle Jamiesun", "BOWL", 30, 75, 2, 2],
          ["Mukesh Kumaar", "BOWL", 12, 70, 2, 2],
          ["Rehan Ahamed", "AR", 45, 72, 2, 1.5],
          ["Vipraj Nigaam", "BOWL", 15, 72, 4, 3],
          ["Lungi Ngidii", "BOWL", 15, 74, 2, 2]
        ]
      },
      LKO: {
        name: "Lucknow",
        short: "LKO",
        color: "#B01E52",
        dark: "#38001C",
        captain: "Rishabh Paant",
        ground: "Lucknow Cricket Ground",
        city: "Lucknow",
        coach: {
          name: "Justin Langaar",
          nationality: "Australia",
          style: "\u{1F3CF} Batting-focused",
          rating: 76
        },
        p: [
          ["Rishabh Paant", "WKB", 87, 5, 4, 27],
          ["Nicholas Poohraan", "WKB", 82, 5, 3, 21],
          ["Mohammad Shaamii", "BOWL", 15, 84, 3, 10],
          ["Mayank Yadaw", "BOWL", 15, 82, 3, 11],
          ["Anrich Nortjee", "BOWL", 15, 82, 2, 6.75],
          ["Aiden Markraam", "BAT", 78, 50, 2, 2],
          ["Mitchell Marrsh", "AR", 76, 70, 2, 1.5],
          ["Avesh Khaan", "BOWL", 12, 74, 2, 1],
          ["Abdul Samaad", "AR", 68, 50, 2, 4],
          ["Ayush Baadoni", "AR", 68, 40, 2, 4],
          ["Josh Ingliss", "WK", 72, 5, 2, 2],
          ["Matthew Breetzky", "BAT", 68, 10, 2, 1.4],
          ["Arshin Kulkarnee", "AR", 62, 60, 2, 4],
          ["Digvesh Singhh", "BOWL", 12, 68, 3, 8],
          ["George Lindee", "AR", 55, 65, 1, 1.6],
          ["Himmat Singhh", "BAT", 65, 10, 1, 3.4],
          ["Prince Yadaw", "BOWL", 15, 76, 5, 4],
          ["Mohsin Khaan", "BOWL", 12, 68, 1, 4]
        ]
      },
      PJB: {
        name: "Punjab",
        short: "PJB",
        color: "#C01C20",
        dark: "#3A0002",
        captain: "Shreyas Aiyer",
        ground: "Punjab Cricket Ground",
        city: "Punjab",
        coach: {
          name: "Ricky Ponttng",
          nationality: "Australia",
          style: "\u{1F3CF} Batting-focused",
          rating: 84
        },
        p: [
          ["Shreyas Aiyer", "BAT", 85, 10, 4, 26.75],
          ["Arshdeep Singhh", "BOWL", 20, 85, 5, 18],
          ["Yuzvendra Chahall", "BOWL", 12, 83, 4, 18],
          ["Prabhsimran Singhh", "WK", 72, 5, 3, 4],
          ["Marcus Stoyniss", "AR", 74, 68, 2, 11],
          ["Shashank Singhh", "AR", 70, 50, 3, 4.2],
          ["Lockie Fergusson", "BOWL", 15, 78, 3, 2],
          ["Marco Janssen", "AR", 62, 74, 2, 2],
          ["Priyansh Aarya", "BAT", 76, 10, 5, 9.5],
          ["Nehal Wadherra", "BAT", 68, 10, 2, 4.2],
          ["Musheer Khaan", "AR", 72, 55, 4, 4],
          ["Azmatullah Omarzaii", "AR", 65, 65, 2, 2],
          ["Xavier Bartlitt", "BOWL", 15, 68, 2, 2],
          ["Harprit Braar", "AR", 55, 62, 2, 2],
          ["Mitch Owenn", "AR", 65, 50, 1, 1],
          ["Cooper Connelly", "AR", 62, 60, 1, 1],
          ["Vyshak Vijaykumaar", "BOWL", 15, 70, 2, 2],
          ["Vishnu Vinodd", "BAT", 65, 5, 1, 2]
        ]
      },
      RJN: {
        name: "Rajasthan",
        short: "RJN",
        color: "#2E52B8",
        dark: "#0E1C40",
        captain: "Riyan Paarag",
        ground: "Rajasthan Cricket Ground",
        city: "Rajasthan",
        coach: {
          name: "Kumar Sangaakkaraa",
          nationality: "Sri Lanka",
          style: "\u2696\uFE0F Balanced approach",
          rating: 82
        },
        p: [
          ["Yashasvi Jaiswaal", "BAT", 89, 10, 6, 18],
          ["Vaibhav Suryavanshii", "BAT", 85, 10, 8, 14],
          ["Ravindra Jaadeja", "AR", 72, 82, 3, 18],
          ["Jofra Archhar", "BOWL", 25, 88, 3, 17],
          ["Ravi Bishnoy", "BOWL", 15, 80, 4, 11],
          ["Dhruv Jurall", "WK", 72, 5, 3, 14],
          ["Riyan Paarag", "AR", 75, 55, 4, 14],
          ["Shimron Hetmier", "BAT", 76, 10, 2, 4.2],
          ["Tushar Deshpaande", "BOWL", 15, 74, 2, 5.75],
          ["Kwena Maphaaka", "BOWL", 12, 72, 2, 1],
          ["Shubham Dubbey", "BAT", 68, 10, 2, 1.6],
          ["Dasun Shanaaka", "AR", 65, 60, 1, 1],
          ["Nandre Burgar", "BOWL", 15, 72, 2, 1],
          ["Yudhvir Singh Chaarak", "AR", 55, 65, 2, 1],
          ["Donovan Ferreiraa", "BAT", 65, 10, 1, 1],
          ["Adam Milnee", "BOWL", 15, 70, 1, 1],
          ["Sandeep Sharman", "BOWL", 12, 70, 1, 1],
          ["Lhuan-Dre Pretorious", "BAT", 62, 10, 1, 1]
        ]
      },
      HYD: {
        name: "Hyderabad",
        short: "HYD",
        color: "#E8641E",
        dark: "#3A1600",
        captain: "Pat Cummans",
        ground: "Hyderabad Cricket Ground",
        city: "Hyderabad",
        coach: {
          name: "Daniel Vettorii",
          nationality: "New Zealand",
          style: "\u{1F3B3} Bowling-focused",
          rating: 78
        },
        p: [
          ["Travis Hedd", "BAT", 86, 20, 4, 6.8],
          ["Abhishek Sharman", "AR", 80, 60, 5, 14],
          ["Heinrich Klaassen", "WKB", 85, 5, 4, 23],
          ["Ishan Kishaan", "WKB", 78, 5, 3, 11.25],
          ["Pat Cummans", "AR", 45, 85, 3, 18],
          ["Liam Livingstonne", "AR", 74, 60, 2, 8.75],
          ["Nitish Kumar Reddii", "AR", 72, 65, 4, 6],
          ["Kamindu Mendiss", "AR", 75, 62, 3, 3.8],
          ["Harshal Patell", "AR", 35, 76, 2, 4.2],
          ["Brydon Caarse", "AR", 55, 72, 2, 1],
          ["Shivam Maavii", "BOWL", 20, 72, 1, 1],
          ["Jaydev Unadkatt", "BOWL", 20, 68, 1, 1],
          ["Zeeshan Ansarii", "BOWL", 12, 68, 2, 2],
          ["Harsh Dubbey", "AR", 45, 72, 4, 3.5],
          ["Salil Aroraa", "WK", 60, 5, 1, 1],
          ["Ravichandran Smaaran", "BAT", 62, 10, 1, 1],
          ["Shivang Kumaar", "AR", 55, 60, 1, 1],
          ["Aniket Vermaa", "BAT", 72, 10, 4, 3.5]
        ]
      }
    },
    M = Object.fromEntries(Object.entries(U1).map(([e, t]) => [e, {
      ...t,
      id: e,
      players: t.p.map(([n, l, i, o, r, u]) => ({
        name: n,
        role: l,
        bat: i,
        bowl: o,
        form: r,
        price: u
      }))
    }])),
    j1 = new Set(["Trent Bolte", "Quinton du Koch", "Ryan Rickleton", "Will Jacobs", "Keshav Mahraj", "Allah Ghazanfer", "Sherfane Rutherfield", "Noor Ahamed", "Matt Hendry", "Spencer Johnston", "Matthew Shortt", "Dewald Breeves", "Akeal Hussain", "Phil Saltt", "Josh Hazelwood", "Tim Davids", "Jacob Bethall", "Romario Sheppard", "Jordan Coxe", "Jos Buttlar", "Rasheed Khan", "Kagiso Rabaada", "Glenn Philips", "Jason Holdaar", "Tom Banton", "Sunil Narayan", "Cameron Greene", "Rachin Ravindraa", "Rovman Powel", "Finn Allan", "Matheesha Pathiranaa", "Blessing Muzarabanni", "Tim Seifart", "Mitchell Staarc", "David Millar", "Tristan Stubbz", "Pathum Nissankaa", "Kyle Jamiesun", "Lungi Ngidii", "Rehan Ahamed", "Nicholas Poohraan", "Anrich Nortjee", "Aiden Markraam", "Mitchell Marrsh", "Josh Ingliss", "Matthew Breetzky", "George Lindee", "Marcus Stoyniss", "Lockie Fergusson", "Marco Janssen", "Azmatullah Omarzaii", "Xavier Bartlitt", "Mitch Owenn", "Cooper Connelly", "Jofra Archhar", "Shimron Hetmier", "Kwena Maphaaka", "Dasun Shanaaka", "Nandre Burgar", "Donovan Ferreiraa", "Adam Milnee", "Lhuan-Dre Pretorious", "Travis Hedd", "Heinrich Klaassen", "Pat Cummans", "Liam Livingstonne", "Kamindu Mendiss", "Brydon Caarse", "Jamie Ovartun", "Sam Curraan"]);
  Object.values(M).forEach(e => e.players.forEach(t => {
    t.overseas = j1.has(t.name)
  }));
  var ur = Object.fromEntries(Object.entries(M).map(([e, t]) => [e, t.players.map(n => ({
    ...n
  }))]));

  function or() {
    Object.keys(M).forEach(e => {
      M[e].players = ur[e].map(t => ({
        ...t
      })), delete M[e]._retainedNames
    })
  }
  var Ty = [{
    name: "Jamie Ovartun",
    role: "BOWL",
    bat: 25,
    bowl: 78,
    form: 0,
    price: 3,
    overseas: !0
  }, {
    name: "Sam Curraan",
    role: "AR",
    bat: 65,
    bowl: 72,
    form: 2,
    price: 6,
    overseas: !0
  }, {
    name: "Mayank Agaarwal",
    role: "BAT",
    bat: 74,
    bowl: 10,
    form: 1,
    price: 2,
    overseas: !1
  }, {
    name: "Ishan Porall",
    role: "BOWL",
    bat: 12,
    bowl: 72,
    form: 1,
    price: 1,
    overseas: !1
  }, {
    name: "Khaleel Ahamed",
    role: "BOWL",
    bat: 10,
    bowl: 70,
    form: 1,
    price: 1.5,
    overseas: !1
  }, {
    name: "Srikar Bhaarath",
    role: "WK",
    bat: 68,
    bowl: 5,
    form: 1,
    price: 2,
    overseas: !1
  }, {
    name: "Eshan Maalinga",
    role: "BOWL",
    bat: 12,
    bowl: 76,
    form: 4,
    price: 2,
    overseas: !0
  }, {
    name: "Dilshan Madushankaa",
    role: "BOWL",
    bat: 12,
    bowl: 73,
    form: 3,
    price: 1.8,
    overseas: !0
  }, {
    name: "Sakib Hussaain",
    role: "BOWL",
    bat: 14,
    bowl: 70,
    form: 3,
    price: .3,
    overseas: !1
  }, {
    name: "Praful Hingee",
    role: "BOWL",
    bat: 10,
    bowl: 68,
    form: 3,
    price: .3,
    overseas: !1
  }, {
    name: "Saurabh Dubbey",
    role: "BOWL",
    bat: 8,
    bowl: 66,
    form: 1,
    price: .3,
    overseas: !1
  }, {
    name: "Kulwant Khejroliyaa",
    role: "BOWL",
    bat: 8,
    bowl: 65,
    form: 1,
    price: .3,
    overseas: !1
  }];
  Ty.forEach(e => {
    e.overseas = e.overseas || !1
  });
  var gt = {
    SCO: {
      name: "Perth",
      short: "SCO",
      league: "Australia League",
      country: "Australia",
      color: "#FF6B00",
      dark: "#8B3000",
      ground: "Perth Cricket Ground",
      city: "Perth",
      captain: "Ashton Turnaar",
      coach: "Adam Vogess",
      players: [
        ["Ashton Turnaar", "BAT", 75, 15, 3, 8, !1],
        ["Josh Ingliss", "WK", 80, 5, 3, 9, !1],
        ["Mitch Marrsh", "AR", 78, 72, 4, 14, !0],
        ["Finn Allan", "WK", 80, 10, 4, 6, !0],
        ["Ashton Agaar", "AR", 55, 72, 3, 5, !1],
        ["Cooper Connelly", "AR", 68, 60, 2, 3, !1],
        ["Aaron Hardii", "AR", 70, 65, 3, 6, !1],
        ["Jhye Richardsun", "BOWL", 15, 80, 3, 7, !1],
        ["Lance Morriss", "BOWL", 12, 76, 3, 4, !1],
        ["David Paynee", "BOWL", 14, 72, 2, 2, !0],
        ["Nick Hobsun", "BAT", 65, 10, 2, 2, !1],
        ["Joel Pariss", "BOWL", 12, 70, 2, 1.5, !1],
        ["Bryce Jacksun", "BAT", 62, 10, 2, 1, !1],
        ["Matthew Kellee", "BOWL", 10, 68, 1, 1, !1],
        ["Laurie Evanss", "BAT", 68, 15, 2, 2, !0]
      ]
    },
    SEC: {
      name: "Cape Town",
      short: "SEC",
      league: "South Africa League",
      country: "South Africa",
      color: "#FF4500",
      dark: "#8B1A00",
      ground: "Cape Town Cricket Ground",
      city: "Gqeberha",
      captain: "Tristan Stubbz",
      coach: "Adrian Birrill",
      players: [
        ["Tristan Stubbz", "BAT", 76, 15, 3, 8, !1],
        ["Quinton du Koch", "WK", 82, 5, 4, 12, !0],
        ["Jonny Bairstaw", "WK", 80, 5, 3, 9, !0],
        ["Marco Janssen", "AR", 65, 80, 4, 10, !1],
        ["Anrich Nortjee", "BOWL", 15, 88, 4, 12, !1],
        ["Adam Milnee", "BOWL", 14, 76, 3, 5, !0],
        ["Ottneil Baartmaan", "BOWL", 12, 74, 4, 3, !1],
        ["Matthew Breetzky", "BAT", 72, 10, 3, 5, !1],
        ["Jordan Hermaan", "BAT", 65, 10, 2, 2, !1],
        ["Mitchell Van Buuran", "AR", 58, 55, 2, 1.5, !1],
        ["Beyers Swaanepoel", "AR", 52, 58, 1, 1, !1],
        ["Daryn Dupavillan", "BOWL", 12, 68, 2, 2, !1],
        ["Evan Jonnes", "WK", 60, 5, 1, 1, !1],
        ["Gysbert Wegee", "BAT", 58, 8, 1, 1, !1],
        ["Dayyaan Gaaliem", "AR", 55, 55, 1, 1, !1]
      ]
    },
    PZA: {
      name: "Peshawar",
      short: "PZA",
      league: "Pakistan League",
      country: "Pakistan",
      color: "#FFC200",
      dark: "#7A5C00",
      ground: "Peshawar Cricket Ground",
      city: "Peshawar",
      captain: "Babur Azaam",
      coach: "Mohammad Yoosuf",
      players: [
        ["Babur Azaam", "BAT", 88, 10, 4, 16, !1],
        ["Mohammad Haaris", "WK", 74, 5, 3, 5, !1],
        ["Kusal Mendiss", "WK", 76, 5, 3, 6, !0],
        ["James Vincee", "BAT", 74, 10, 3, 6, !0],
        ["Michael Bracewill", "AR", 68, 65, 3, 4, !0],
        ["Aaron Hardii", "AR", 70, 65, 3, 6, !0],
        ["Aamir Jamaal", "AR", 55, 72, 3, 3, !1],
        ["Sufiyan Muqeeem", "BOWL", 15, 78, 4, 4, !1],
        ["Khurram Shaahzad", "BOWL", 15, 74, 3, 3, !1],
        ["Shahnawaz Dahaani", "BOWL", 18, 76, 3, 5, !1],
        ["Nahid Raana", "BOWL", 14, 72, 2, 2, !1],
        ["Abdul Samaad", "BAT", 70, 45, 3, 4, !1],
        ["Iftikhar Ahamed", "AR", 65, 55, 3, 3, !1],
        ["Khalid Usmaan", "AR", 30, 68, 2, 2, !1],
        ["Abdul Subhaan", "BOWL", 10, 65, 1, 1, !1]
      ]
    },
    DVI: {
      name: "Sharjah",
      short: "DVI",
      league: "UAE League",
      country: "UAE",
      color: "#C0392B",
      dark: "#6B1A13",
      ground: "Sharjah International Ground",
      city: "Sharjah",
      captain: "Lockie Fergusson",
      coach: "James Fosterr",
      players: [
        ["Lockie Fergusson", "BOWL", 18, 84, 4, 8, !0],
        ["Sam Curraan", "AR", 68, 78, 4, 8, !0],
        ["Fakhaar Zaman", "BAT", 80, 10, 3, 8, !1],
        ["Shimron Hetmier", "BAT", 78, 10, 4, 7, !0],
        ["Wanindu Hasarangaa", "AR", 60, 82, 4, 9, !0],
        ["Dan Lawrencee", "BAT", 72, 20, 3, 5, !0],
        ["Naseem Shaah", "BOWL", 15, 80, 3, 5, !1],
        ["Jason Royy", "BAT", 74, 10, 2, 4, !0],
        ["Hasan Nawaaz", "AR", 55, 65, 2, 2, !1],
        ["Bilal Taahir", "AR", 50, 62, 2, 1.5, !1],
        ["Vriitya Aravindh", "WK", 65, 5, 3, 3, !1],
        ["Faisal Khaan", "BAT", 60, 10, 1, 1, !1],
        ["Tom Brucee", "BAT", 68, 15, 2, 2, !0],
        ["Tawanda Muyeyee", "BAT", 65, 10, 2, 2, !0],
        ["Matiullah Khaan", "BOWL", 12, 65, 1, 1, !1]
      ]
    },
    TKR: {
      name: "Trinidad",
      short: "TKR",
      league: "West Indies League",
      country: "West Indies",
      color: "#7B2D8B",
      dark: "#3D1245",
      ground: "Trinidad Cricket Ground",
      city: "Port of Spain",
      captain: "Nicholas Poohraan",
      coach: "Dwayne Braavo",
      players: [
        ["Nicholas Poohraan", "WK", 84, 5, 4, 12, !0],
        ["Kieron Pollaard", "AR", 72, 68, 3, 6, !0],
        ["Sunil Narayan", "AR", 65, 82, 4, 12, !0],
        ["Andre Russall", "AR", 80, 78, 5, 14, !0],
        ["Akeal Hussain", "BOWL", 20, 74, 3, 4, !1],
        ["Alex Haalez", "BAT", 78, 10, 3, 8, !0],
        ["Colin Munroo", "BAT", 74, 10, 3, 5, !0],
        ["Nicholas Kirtun", "BAT", 65, 10, 2, 2, !1],
        ["Terrance Hindss", "AR", 60, 55, 2, 2, !1],
        ["Bryan Charlezz", "BAT", 62, 10, 1, 1.5, !1],
        ["Keacy Kartii", "BAT", 65, 12, 2, 2, !1],
        ["Usman Tariqq", "BOWL", 15, 68, 2, 1.5, !1],
        ["Mohammad Aamir", "BOWL", 18, 74, 2, 3, !0],
        ["Darren Bravoo", "BAT", 65, 10, 2, 2, !1],
        ["Shaqkere Parriss", "BAT", 62, 8, 1, 1, !1]
      ]
    },
    MINY: {
      name: "New York",
      short: "MINY",
      league: "USA League",
      country: "USA",
      color: "#006DB7",
      dark: "#003A66",
      ground: "New York Cricket Ground",
      city: "New York",
      captain: "Nicholas Poohraan",
      coach: "Robin Petarson",
      players: [
        ["Kieron Pollaard", "AR", 72, 68, 3, 6, !0],
        ["Azmatullah Omarzaii", "AR", 68, 72, 3, 5, !0],
        ["George Lindee", "AR", 55, 72, 3, 4, !0],
        ["Fabian Allenn", "AR", 58, 65, 2, 3, !0],
        ["Delano Potgietar", "BAT", 68, 15, 2, 3, !0],
        ["Quinton du Koch", "WK", 82, 5, 4, 10, !0],
        ["Monank Patell", "WK", 68, 5, 3, 4, !1],
        ["Saurabh Netravalkarr", "BOWL", 15, 72, 3, 2, !1],
        ["Ali Khaan", "BOWL", 12, 70, 2, 2, !1],
        ["Nosthush Kenjigee", "BOWL", 10, 65, 2, 1, !1],
        ["Heath Richardss", "BAT", 60, 10, 1, 1, !1],
        ["Agni Chopraa", "BAT", 62, 8, 1, 1, !1],
        ["Sharad Lumbaa", "AR", 55, 52, 1, 1, !1],
        ["Tejinder Dhillun", "BOWL", 10, 62, 1, 1, !1],
        ["Kunwarjeet Singhh", "AR", 52, 55, 1, 1, !1]
      ]
    },
    RJW: {
      name: "Dhaka",
      short: "RJW",
      league: "Bangladesh League",
      country: "Bangladesh",
      color: "#F5A623",
      dark: "#7A5200",
      ground: "Dhaka Cricket Ground",
      city: "Dhaka",
      captain: "Najmul Hossain Shaantoo",
      coach: "Hannan Sarkaar",
      players: [
        ["Najmul Hossain Shaantoo", "BAT", 74, 10, 4, 5, !1],
        ["Tanzid Hasaan", "BAT", 72, 5, 3, 4, !1],
        ["Mushfiqur Raheem", "WK", 72, 5, 4, 5, !1],
        ["Pathum Nissankaa", "BAT", 74, 10, 3, 5, !0],
        ["Dunith Wellalaage", "AR", 60, 72, 3, 4, !0],
        ["Binura Fernandoo", "BOWL", 14, 74, 3, 3, !0],
        ["Sandeep Lamichhaane", "BOWL", 15, 78, 3, 4, !0],
        ["Mohammad Nawaaz", "AR", 58, 68, 3, 3, !0],
        ["Sahibzada Farhaan", "BAT", 68, 8, 2, 3, !0],
        ["Tanzim Hasan Saakib", "BOWL", 15, 72, 3, 2, !1],
        ["Mahedi Hasaan", "AR", 50, 65, 2, 2, !1],
        ["Ripon Mondall", "BAT", 60, 8, 2, 1.5, !1],
        ["Sharifullaah", "BOWL", 10, 65, 1, 1, !1],
        ["Nayeem Hasaan", "BOWL", 15, 68, 2, 2, !1],
        ["Parvez Hossain Emoon", "BAT", 65, 8, 2, 2, !1]
      ]
    }
  };
  Object.values(gt).forEach(e => {
    e.players = e.players.map(([t, n, l, i, o, r, u]) => ({
      name: t,
      role: n,
      bat: l,
      bowl: i,
      form: o,
      price: r,
      overseas: u || !1
    }))
  });
  var cr = {
    A: ["IPL_CHAMP", "DVI", "TKR", "RJW"],
    B: ["SCO", "SEC", "PZA", "MINY"]
  };

  function G1(e) {
    let t = new Set(M[e]?.players.map(n => n.name) || []);
    Object.values(gt).forEach(n => {
      for (n.players = n.players.map(l => t.has(l.name) ? {
          ...l,
          _replaced: !0,
          _replacedBy: l.name + "*"
        } : l).filter(l => !l._replaced); n.players.length < 11;) n.players.push({
        name: `${n.short} Local ${n.players.length+1}`,
        role: "AR",
        bat: 55,
        bowl: 55,
        form: 1,
        price: 1,
        overseas: !1
      })
    })
  }
  var ca = 18,
    ri = 20,
    Mn = 8,
    od = .3,
    si = 120,
    uy = {
      wk: 2,
      bat: 6,
      ar: 4,
      bowl: 6
    },
    nt = e => Math.round(e * 10) / 10;

  function dr(e) {
    let t = e.price || .3;
    return t >= 15 ? 2 : t >= 8 ? 1.5 : t >= 4 ? 1 : t >= 1.5 ? .75 : t >= .5 ? .4 : .2
  }

  function ua(e) {
    return e < 1 ? .1 : e < 2 ? .2 : e < 5 ? .25 : e < 10 ? .5 : 1
  }

  function Sn(e) {
    return e.role === "WK" || e.role === "WKB" ? "wk" : e.role === "BOWL" ? "bowl" : e.role === "AR" ? "ar" : "bat"
  }

  function Et(e) {
    let t = {
      wk: 0,
      bat: 0,
      ar: 0,
      bowl: 0,
      ov: 0
    };
    return e.forEach(n => {
      t[Sn(n)]++, n.overseas && t.ov++
    }), t
  }

  function $1(e) {
    let t = Et(e),
      n = t.bowl + t.ar,
      l = [...e].filter(A => A.role !== "BOWL").sort((A, w) => w.bat - A.bat).slice(0, 7),
      i = l.length ? Math.round(l.reduce((A, w) => A + w.bat, 0) / l.length) : 0,
      o = [...e].filter(A => A.role === "BOWL" || A.role === "AR").sort((A, w) => w.bowl - A.bowl).slice(0, 5),
      r = o.length ? Math.round(o.reduce((A, w) => A + w.bowl, 0) / o.length) : 0,
      u = Math.min(35, Math.max(0, (i - 45) / 45 * 35)) + Math.min(35, Math.max(0, (r - 45) / 45 * 35));
    u += t.wk >= 2 ? 12 : t.wk >= 1 ? 8 : 0, u += n >= 6 ? 10 : n >= 5 ? 7 : 0, u += e.length >= ca ? 8 : 0, t.ov > 8 && (u -= 15), u = Math.max(0, Math.min(100, Math.round(u)));
    let d = u >= 85 ? "A+" : u >= 75 ? "A" : u >= 65 ? "B+" : u >= 55 ? "B" : u >= 45 ? "C+" : u >= 35 ? "C" : "D",
      f = [],
      c = [];
    i >= 75 ? f.push("Elite top order") : i >= 65 && f.push("Solid batting"), r >= 72 ? f.push("Strong bowling attack") : r >= 63 && f.push("Decent bowling"), t.ar >= 4 && f.push("Great all-round balance"), t.wk >= 2 && f.push("Good keeper cover"), i < 60 && c.push("Light batting"), r < 60 && c.push("Thin bowling"), n < 5 && c.push("Short of bowling options"), t.wk < 1 ? c.push("No specialist keeper") : t.wk < 2 && c.push("No backup keeper"), t.ar < 2 && c.push("Lacks all-rounders"), e.length < ca && c.push("Squad short of numbers");
    let g = e.filter(A => A.paid > 0),
      h = null,
      v = null;
    return g.length && (h = [...g].sort((A, w) => (w.bat + w.bowl) / Math.max(.5, w.paid) - (A.bat + A.bowl) / Math.max(.5, A.paid))[0], v = [...g].sort((A, w) => w.paid - (w.bat + w.bowl) / 8 - (A.paid - (A.bat + A.bowl) / 8))[0]), {
      grade: d,
      score: u,
      strengths: f,
      weaknesses: c,
      bestValue: h,
      overpaid: v,
      topBat: i,
      topBowl: r
    }
  }

  function cy(e) {
    let t = Math.max(e.bat, e.bowl) + e.form;
    return t >= 92 ? 4 : t >= 82 ? 2.8 : t >= 72 ? 1.8 : 1.1
  }

  function dy(e) {
    return {
      galacticos: "\u{1F31F} Star Hunters",
      bargain: "\u{1F4B0} Bargain Hunters",
      needdriven: "\u{1F9E9} Gap Fillers",
      balanced: "\u2696\uFE0F Balanced"
    } [e] || ""
  }

  function q1(e, t) {
    let n = e.squad.length;
    if (n >= ri || n >= ca) return 0;
    let l = Et(e.squad);
    if (t.overseas && l.ov >= Mn) return 0;
    let i = Sn(t),
      o;
    i === "wk" ? o = l.wk === 0 ? 3 : l.wk === 1 ? 1.1 : .1 : l[i] === 0 && (i === "bat" || i === "bowl") ? o = 2 : l[i] < uy[i] ? o = 1.3 : l[i] < uy[i] + 2 ? o = .9 : o = .4, t.overseas && l.ov >= 6 && (o *= .82);
    let r = 1 + (t.form - 3) * .025,
      u = .85 + Math.random() * .3,
      f = Math.max(1, t.price / dr(t)) * .45,
      c = dr(t) * f * o * r * u,
      g = Math.max(1, ca - n),
      h = e.purse - Math.max(0, g - 1) * od,
      v = e.purse / g * cy(t),
      A = cy(t),
      w = e.persona;
    return w === "galacticos" ? A >= 2.8 ? (c *= 1.5, v *= 1.6) : A >= 1.8 ? c *= 1.15 : c *= .8 : w === "bargain" ? (t.price >= 8 ? (c *= .68, v *= .8) : A < 1.8 && (c *= 1.18), v *= .92) : w === "needdriven" && (c *= o >= 1.3 ? 1.4 : o <= .4 ? .55 : 1), Math.max(0, Math.min(c, h, v))
  }
  var yr = new Set(["Rasheed Khan", "Varun Chakravarthi", "Noor Ahamed", "Kuldeep Yadaw", "Ravi Bishnoy", "Yuzvendra Chahall", "Piyush Chawla", "Rahul Chaahar", "Shreyas Gopaal", "Anukool Roy", "Kumar Kartikeya", "Karn Sharma", "Akash Maharaj Singh", "Sai Kishorr", "Tanvir Sangha", "Mayank Markanday", "Vipraj Nigaam", "Mahesh Theekshana", "M Siddharth", "Naman Teotia", "Wanindu Hasarangaa", "Maheesh Theekshana", "Adam Zampa", "Sandeep Lamichhaane", "Mitchell Santner", "Ish Sodhi", "Tabraiz Shamsi", "Keshav Mahraj", "Shadab Khan", "Imad Wasim", "Sufiyan Muqeeem", "Khalid Usmaan", "Nayeem Hasaan", "Mehidy Hasan Miraz", "Dunith Wellalaage", "Mohammad Nawaaz", "Akeal Hussain", "Mahedi Hasaan", "Mujeeb Ur Rahman", "Qais Ahmad", "Zahir Khan", "Abrar Ahmed", "Usama Mir", "Michael Bracewill", "Rachin Ravindraa", "Glenn Philips", "Washington Sundarr", "Krunal Pandey", "Krishnappa Gowtham", "Harpreet Brar", "Shivam Dubbe", "Akash Deep", "Manav Suthaar", "Swapneel Singh", "Allah Ghazanfer", "Zeeshan Ansarii", "Suyash Sharman", "Digvesh Singhh", "Riyan Paarag", "M. Siddharth", "George Lindee", "Mahipal Lomror", "Harsh Dubbey", "Rehan Ahamed", "Jayant Yadaw", "Will Jacobs", "Musheer Khaan", "Harprit Braar", "Nitish Rana", "Ravi Jadeja", "Axar Patell"]);

  function Y1(e) {
    let t = [];
    Object.values(M).forEach(i => i.players.forEach(o => t.push(o))), (e || Ty).forEach(i => {
      t.some(o => o.name === i.name) || t.push({
        ...i
      })
    });
    let n = {
      BAT: [],
      FAST: [],
      SPIN: [],
      AR: [],
      WK: []
    };
    t.forEach(i => {
      let o = i.role || "BAT";
      o === "WK" || o === "WKB" ? n.WK.push(i) : o === "AR" ? n.AR.push(i) : o === "BAT" ? n.BAT.push(i) : o === "BOWL" ? yr.has(i.name) ? n.SPIN.push(i) : n.FAST.push(i) : n.BAT.push(i)
    });
    let l = (i, o) => o.price - i.price;
    return Object.values(n).forEach(i => i.sort(l)), [...n.BAT, ...n.FAST, ...n.SPIN, ...n.AR, ...n.WK]
  }

  function K1(e, t, n) {
    let l = Object.keys(e),
      i = [...t].sort((c, g) => c.price - g.price),
      o = (c, g) => !(g.overseas && Et(e[c].squad).ov >= Mn) && e[c].squad.length < ri;
    l.forEach(c => {
      if (Et(e[c].squad).wk > 0) return;
      let g = i.findIndex(h => Sn(h) === "wk" && o(c, h));
      if (g >= 0) {
        e[c].squad.push(i.splice(g, 1)[0]);
        return
      }
      for (let h of l)
        if (h !== c && Et(e[h].squad).wk >= 2) {
          let v = e[h].squad.findIndex(w => Sn(w) === "wk");
          if (e[h].squad[v].overseas && Et(e[c].squad).ov >= Mn) continue;
          e[c].squad.push(e[h].squad.splice(v, 1)[0]);
          break
        }
    }), l.forEach(c => {
      let g = 0;
      for (; Et(e[c].squad).bowl + Et(e[c].squad).ar < 5 && g++ < 12;) {
        let h = Et(e[c].squad),
          v = i.findIndex(w => (Sn(w) === "bowl" || Sn(w) === "ar") && !(w.overseas && h.ov >= Mn) && e[c].squad.length < ri);
        if (v >= 0) {
          e[c].squad.push(i.splice(v, 1)[0]);
          continue
        }
        let A = !1;
        for (let w of l) {
          if (w === c) continue;
          let R = Et(e[w].squad);
          if (R.bowl + R.ar >= 6) {
            let b = e[w].squad.findIndex(p => (Sn(p) === "bowl" || Sn(p) === "ar") && !(p.overseas && h.ov >= Mn));
            if (b >= 0) {
              e[c].squad.push(e[w].squad.splice(b, 1)[0]), A = !0;
              break
            }
          }
        }
        if (!A) break
      }
    });
    let r = () => [...l].sort((c, g) => {
        let h = e[c].squad.length - e[g].squad.length;
        return h !== 0 ? h : c === n ? -1 : g === n ? 1 : 0
      }),
      u = c => {
        let g = 0;
        for (; i.length && g++ < 900;) {
          let h = !1;
          for (let v of r()) {
            if (e[v].squad.length >= ri) continue;
            let A = Et(e[v].squad),
              w = i.findIndex(R => c(R) && !(R.overseas && A.ov >= Mn));
            if (!(w < 0)) {
              e[v].squad.push(i.splice(w, 1)[0]), h = !0;
              break
            }
          }
          if (!h) break
        }
      };
    u(c => c.overseas), u(() => !0);
    let d = 16,
      f = 0;
    for (; f++ < 400;) {
      let c = l.filter(A => e[A].squad.length < d).sort((A, w) => e[A].squad.length - e[w].squad.length)[0];
      if (!c) break;
      let g = l.filter(A => A !== c && e[A].squad.length > d).sort((A, w) => e[w].squad.length - e[A].squad.length),
        h = [...g.filter(A => A !== n), ...g.filter(A => A === n)],
        v = !1;
      for (let A of h) {
        let w = Et(e[c].squad),
          R = e[A].squad,
          b = Et(R),
          p = -1;
        for (let x = 0; x < R.length; x++) {
          let T = R[x];
          if (!(T.overseas && w.ov >= Mn) && !(Sn(T) === "wk" && b.wk <= 1) && !((Sn(T) === "bowl" || Sn(T) === "ar") && b.bowl + b.ar <= 5)) {
            p = x;
            break
          }
        }
        if (p < 0 && (p = R.findIndex(x => !(x.overseas && w.ov >= Mn))), p >= 0) {
          e[c].squad.push(R.splice(p, 1)[0]), v = !0;
          break
        }
      }
      if (!v) break
    }
    return i
  }

  function X1(e) {
    Object.keys(e).forEach(t => {
      let n = e[t].squad;
      !n || n.length === 0 ? M[t].players = ur[t]?.map(i => ({
        ...i
      })) || [] : M[t].players = n.map(i => ({
        ...i
      }));
      let l = [...n].sort((i, o) => Math.max(o.bat, o.bowl) + o.form - (Math.max(i.bat, i.bowl) + i.form))[0];
      l && (M[t].captain = l.name)
    })
  }
  var al = {
      "Bengaluru Cricket Ground": {
        city: "Bengaluru",
        avg: 186,
        spin: !1,
        pitchType: "flat",
        weather: "clear",
        dew: !1,
        note: "Flat, tiny boundary. Carnage expected. Bowlers need variations \u2014 pace alone won't work here."
      },
      "Mumbai Central Ground": {
        city: "Mumbai",
        avg: 181,
        spin: !1,
        pitchType: "flat",
        weather: "humid",
        dew: !0,
        note: "Pace-friendly early, flat later. Heavy dew likely in the 2nd innings \u2014 spinners will struggle."
      },
      "Kolkata Cricket Ground": {
        city: "Kolkata",
        avg: 172,
        spin: !0,
        pitchType: "spin",
        weather: "humid",
        dew: !0,
        note: "Slow track. Spinners dominate mid-overs. Grip and turn from over 6 onward."
      },
      "Gujarat International Ground": {
        city: "Gujarat",
        avg: 168,
        spin: !1,
        pitchType: "flat",
        weather: "clear",
        dew: !1,
        note: "Biggest ground in the world. Good all-round surface \u2014 no extreme favours."
      },
      "Chennai Cricket Ground": {
        city: "Chennai",
        avg: 152,
        spin: !0,
        pitchType: "dry",
        weather: "humid",
        dew: !0,
        note: "Spin paradise. Dry surface turns square from over 8. Low totals expected."
      },
      "Delhi Cricket Ground": {
        city: "Delhi",
        avg: 170,
        spin: !1,
        pitchType: "dry",
        weather: "clear",
        dew: !1,
        note: "Dusty pitch \u2014 improves for batting in the death. Pack spinners for overs 7-14."
      },
      "Hyderabad Cricket Ground": {
        city: "Hyderabad",
        avg: 168,
        spin: !1,
        pitchType: "flat",
        weather: "clear",
        dew: !1,
        note: "Good batting surface. Even contest \u2014 no strong advantage for either side."
      },
      "Rajasthan Cricket Ground": {
        city: "Rajasthan",
        avg: 163,
        spin: !1,
        pitchType: "seam",
        weather: "clear",
        dew: !1,
        note: "Dry but with slight seam movement early. Pacers effective in the powerplay."
      },
      "Lucknow Cricket Ground": {
        city: "Lucknow",
        avg: 160,
        spin: !0,
        pitchType: "spin",
        weather: "overcast",
        dew: !1,
        note: "Slowish track. Spinners effective from over 6. Variable bounce keeps batters guessing."
      },
      "Punjab Cricket Ground": {
        city: "Punjab",
        avg: 164,
        spin: !1,
        pitchType: "bouncy",
        weather: "overcast",
        dew: !1,
        note: "Good bounce and carry. Overcast skies bring swing early. Pacers love this ground."
      },
      "Maharaja YS Stadium": {
        city: "Mullanpur",
        avg: 163,
        spin: !1,
        pitchType: "flat",
        weather: "clear",
        dew: !1,
        note: "Balanced surface. Good contest between bat and ball. All-rounders thrive here."
      },
      "HPCA Stadium": {
        city: "Dharamshala",
        avg: 159,
        spin: !1,
        pitchType: "bouncy",
        weather: "overcast",
        dew: !1,
        note: "High altitude gives extra pace to the ball. Pacers get extra zip \u2014 short balls are dangerous."
      },
      "ACA Stadium": {
        city: "Guwahati",
        avg: 161,
        spin: !0,
        pitchType: "spin",
        weather: "overcast",
        dew: !0,
        note: "Humid conditions. Spinners effective but dew makes the 2nd innings tricky for them."
      },
      "Perth Cricket Ground": {
        city: "Perth",
        avg: 174,
        spin: !1,
        pitchType: "bouncy",
        weather: "clear",
        dew: !1,
        note: "Hard, fast pitch. Short balls fly through. Pacers dominate."
      },
      "Cape Town Cricket Ground": {
        city: "Cape Town",
        avg: 158,
        spin: !1,
        pitchType: "seam",
        weather: "overcast",
        dew: !1,
        note: "Seam movement all day. Overcast skies \u2014 swing bowlers in their element."
      },
      "Peshawar Cricket Ground": {
        city: "Peshawar",
        avg: 165,
        spin: !0,
        pitchType: "dry",
        weather: "clear",
        dew: !1,
        note: "Dry and dusty. Spinners get purchase from early on."
      },
      "Sharjah International Ground": {
        city: "Sharjah",
        avg: 155,
        spin: !0,
        pitchType: "spin",
        weather: "clear",
        dew: !1,
        note: "Small ground but slow pitch. Spinners control the middle overs."
      },
      "Trinidad Cricket Ground": {
        city: "Trinidad",
        avg: 163,
        spin: !1,
        pitchType: "seam",
        weather: "overcast",
        dew: !1,
        note: "Caribbean conditions. Seam movement and humidity. Swing available early."
      },
      "New York Cricket Ground": {
        city: "New York",
        avg: 148,
        spin: !1,
        pitchType: "bouncy",
        weather: "overcast",
        dew: !1,
        note: "Drop-in pitch with uneven bounce. Pacers take advantage of the extra carry."
      },
      "Dhaka Cricket Ground": {
        city: "Dhaka",
        avg: 156,
        spin: !0,
        pitchType: "spin",
        weather: "humid",
        dew: !0,
        note: "Slow and low. Spin from both ends. Dew a factor in the 2nd innings."
      }
    },
    tl = {
      yorker: {
        label: "Yorker",
        emoji: "\u{1F3AF}",
        types: ["pace"],
        wicket: 1.45,
        boundary: .55,
        dot: 1.35,
        risk: {
          threshold: 68,
          misfire: {
            boundary: 2.1,
            wicket: .4
          }
        },
        desc: "Toe-crusher. Lethal when it lands. Full toss if it doesn't."
      },
      short_pitch: {
        label: "Short Pitch",
        emoji: "\u{1F4A5}",
        types: ["pace"],
        wicket: 1.3,
        boundary: 1.4,
        dot: .85,
        risk: {
          threshold: 62,
          misfire: {
            boundary: 1.8,
            wicket: .7
          }
        },
        desc: "Goes for runs or takes a wicket. Pacers thrive, spinner trap."
      },
      outswing: {
        label: "Outswing",
        emoji: "\u{1F300}",
        types: ["pace"],
        wicket: 1.25,
        boundary: .8,
        dot: 1.2,
        risk: {
          threshold: 60,
          misfire: {
            boundary: 1.3,
            wicket: .8
          }
        },
        desc: "Best in powerplay and overcast conditions. Fades later."
      },
      seam_up: {
        label: "Seam Up",
        emoji: "\u26A1",
        types: ["pace"],
        wicket: 1.1,
        boundary: .9,
        dot: 1.1,
        risk: {
          threshold: 55,
          misfire: {
            boundary: 1.1,
            wicket: .95
          }
        },
        desc: "Steady and reliable. Works on most surfaces."
      },
      tossed_up: {
        label: "Tossed Up",
        emoji: "\u{1F504}",
        types: ["spin"],
        wicket: 1.35,
        boundary: 1.2,
        dot: .9,
        risk: {
          threshold: 60,
          misfire: {
            boundary: 1.5,
            wicket: .6
          }
        },
        desc: "Invites the drive. High risk, high reward. Spinner's main weapon."
      },
      flat: {
        label: "Flat & Fast",
        emoji: "\u27A1\uFE0F",
        types: ["spin"],
        wicket: .8,
        boundary: .75,
        dot: 1.3,
        risk: {
          threshold: 55,
          misfire: {
            boundary: 1,
            wicket: .9
          }
        },
        desc: "No flight, no purchase. Defensive \u2014 stops the bleeding."
      },
      googly: {
        label: "Googly/Carrom",
        emoji: "\u{1F3B2}",
        types: ["spin"],
        skill_req: 72,
        wicket: 1.6,
        boundary: .7,
        dot: 1.15,
        risk: {
          threshold: 72,
          misfire: {
            boundary: 1.8,
            wicket: .5
          }
        },
        desc: "Wrong'un. Unlocks only for elite spinners. Devastating when disguised."
      },
      arm_ball: {
        label: "Arm Ball",
        emoji: "\u2197\uFE0F",
        types: ["spin"],
        wicket: 1.15,
        boundary: .85,
        dot: 1.1,
        risk: {
          threshold: 60,
          misfire: {
            boundary: 1.2,
            wicket: .9
          }
        },
        desc: "Skids on straight. Catches batters playing for turn."
      }
    };

  function fd(e) {
    return e && yr.has(e.name) ? "spin" : "pace"
  }

  function fy(e) {
    let t = fd(e);
    return Object.entries(tl).filter(([, n]) => n.types.includes(t)).filter(([, n]) => !n.skill_req || e.bowl >= n.skill_req).map(([n, l]) => ({
      key: n,
      ...l
    }))
  }

  function gy(e) {
    return e ? fd(e) === "spin" ? e.bowl >= 80 ? "Elite Spinner" : e.bowl >= 68 ? "Quality Spinner" : "Part-time Spinner" : e.bowl >= 85 ? "Express Pacer" : e.bowl >= 72 ? "Quality Pacer" : e.bowl >= 58 ? "Steady Pacer" : "Part-time Pacer" : ""
  }

  function hy(e, t) {
    let n = e * .25,
      l = t / 10 * 100 * .3,
      i = e * (.8 + Math.random() * .4) * .2,
      o = Math.random() * 100 * .25;
    return n + l + i + o
  }

  function Q1(e) {
    let t = [...e];
    for (let n = t.length - 1; n > 0; n--) {
      let l = Math.floor(Math.random() * (n + 1));
      [t[n], t[l]] = [t[l], t[n]]
    }
    return t
  }

  function wo(e) {
    return [...e].sort((t, n) => {
      let l = {
        WKB: 0,
        WK: 1,
        BAT: 2,
        AR: 3,
        BOWL: 4
      };
      return (l[t.role] ?? 3) - (l[n.role] ?? 3) || n.bat - t.bat
    })
  }

  function Ll(e) {
    let t = c => c.bat * .55 + c.bowl * .5 + c.form * 5,
      n = c => c.role === "WK" || c.role === "WKB",
      l = c => c.role === "BOWL" || c.role === "AR",
      i = [...e].sort((c, g) => (c.injuredFor > 0) - (g.injuredFor > 0) || t(g) - t(c)),
      o = [],
      r = 0,
      u = c => !o.includes(c) && (!c.overseas || r < 4),
      d = c => {
        o.push(c), c.overseas && r++
      },
      f = i.find(c => n(c) && !c.overseas && !(c.injuredFor > 0)) || i.find(c => n(c) && !(c.injuredFor > 0)) || i.find(c => n(c) && !c.overseas) || i.find(n);
    f && d(f);
    for (let c of i) {
      if (o.filter(l).length >= 5) break;
      l(c) && u(c) && d(c)
    }
    for (let c of i) {
      if (o.length >= 11) break;
      u(c) && d(c)
    }
    if (o.length < 11)
      for (let c of i) {
        if (o.length >= 11) break;
        !o.includes(c) && !c.overseas && d(c)
      }
    return o.slice(0, 11)
  }

  function By(e, t) {
    return !t || !e ? e : e.map(n => n.name === t ? {
      ...n,
      form: Math.min(10, (n.form || 0) + 1.5),
      isCaptain: !0
    } : n)
  }

  function sd(e, t) {
    let n = new Set,
      l = [];
    for (let r of e) n.has(r.name) || (n.add(r.name), l.push(r));
    let i = l.filter(r => (r.bowl >= 52 || r.role === "BOWL") && (t[r.name] || 0) < 4);
    if (i.length) return i;
    let o = l.filter(r => (t[r.name] || 0) < 4);
    return o.length ? o : l.sort((r, u) => u.bowl - r.bowl)
  }

  function V1(e, t) {
    let n = new Set,
      l = [];
    for (let i of e) n.has(i.name) || (n.add(i.name), l.push(i));
    return !l.some(i => (i.bowl >= 52 || i.role === "BOWL") && (t[i.name] || 0) < 4)
  }

  function rd(e, t, n, l) {
    let i = sd(e, t).filter(o => o.name !== l);
    return i.length || (i = sd(e, t)), i.length ? n <= 3 || n >= 17 ? i.sort((o, r) => r.bowl - o.bowl)[0] : i.sort((o, r) => r.bowl + r.form * 3 - (t[r.name] || 0) * 15 - (o.bowl + o.form * 3 - (t[o.name] || 0) * 15))[0] : e.find(o => (t[o.name] || 0) < 4 && o.name !== l) || e.find(o => (t[o.name] || 0) < 4) || e[0]
  }
  var yy = {
      Attack: {
        boundary: 1.38,
        wicket: 1.55,
        rotate: .88
      },
      Balanced: {
        boundary: 1,
        wicket: 1,
        rotate: 1
      },
      Anchor: {
        boundary: .66,
        wicket: .6,
        rotate: 1.15
      }
    },
    ll = 0,
    I1 = "Pro";

  function py(e) {
    I1 = e, ll = {
      Easy: -7,
      Pro: 0,
      Legend: 8
    } [e] || 0
  }

  function zy(e, t, n, l, i, o, r, u) {
    let d = hy(e.bat, e.form) + (o || 0),
      f = hy(t.bowl, t.form) + (r || 0),
      c = (d - f) / 100,
      g = l?.avg || 168,
      h = yy[i] || yy.Balanced,
      v = !!(l && l.spin),
      A = v ? 1.12 : 1,
      w = v ? .84 : 1,
      R = v ? 1.12 : 1,
      b = l?.dew && !v ? 0 : l?.dew ? .85 : 1,
      p = 1,
      x = 1,
      T = 1;
    if (u) {
      let V = tl[u];
      V && (V.risk && t.bowl < V.risk.threshold ? (p = V.risk.misfire.wicket, x = V.risk.misfire.boundary, T = .7) : (p = V.wicket, x = V.boundary, T = V.dot))
    }
    let E = Math.max(.02, Math.min(.35, (.042 + (f - d) / 100 * .08) * h.wicket * A * p * b));
    if (Math.random() < E) return {
      r: "W",
      runs: 0
    };
    let z = Math.pow(g / 168, 1.35),
      k = n <= 6 ? 1.12 : n >= 16 ? 1.27 : .92,
      m = Math.max(.03, Math.min(.38, (.123 + c * .06) * k * z * h.boundary * w * x)),
      B = Math.max(.01, Math.min(.26, (.066 + c * .04) * k * z * h.boundary * w * x)),
      C = .01,
      H = .085,
      $ = Math.max(.18, (.33 - c * .04) * h.rotate * R),
      W = Math.max(.06, (1 - (m + B + C + H + $)) * T),
      Y = W + $ + H + C + m + B,
      K = Math.random() * Y,
      re = 0;
    return K < (re += W) ? {
      r: "\xB7",
      runs: 0
    } : K < (re += $) ? {
      r: "1",
      runs: 1
    } : K < (re += H) ? {
      r: "2",
      runs: 2
    } : K < (re += C) ? {
      r: "3",
      runs: 3
    } : K < (re += m) ? {
      r: "4",
      runs: 4
    } : {
      r: "6",
      runs: 6
    }
  }

  function Ey(e, t, n, l, i, o, r, u, d, f, c, g, h, v) {
    let A = [],
      w = 0,
      R = 0,
      b = n,
      p = l,
      x = t;
    for (let T = 1; T <= 6 && !(r + R >= 10 || d !== null && u + w >= d); T++) {
      let E = zy(b, i, o, f, c, g, h, v);
      A.push({
        b: T,
        r: E.r,
        runs: E.runs,
        batter: b.name
      }), E.r === "W" ? (R++, r + R < 10 && x < e.length && (b = e[x], x++)) : (w += E.runs, E.runs % 2 === 1 && ([b, p] = [p, b]))
    }
    return [b, p] = [p, b], {
      balls: A,
      runs: w,
      wkts: R,
      nextStriker: b,
      nextNonStriker: p,
      nextBatIdx: x
    }
  }

  function fr(e, t, n, l, i = null, o = 0, r = 0) {
    let u = wo(e),
      d = u[0],
      f = u[1],
      c = 2,
      g = 0,
      h = 0,
      v = [],
      A = {},
      w = null;
    for (let R = 1; R <= 20 && !(h >= 10 || i !== null && g >= i); R++) {
      let b = rd(t, A, R, w);
      A[b.name] = (A[b.name] || 0) + 1, w = b.name;
      let p = Ey(u, c, d, f, b, R, h, g, i, l, "Balanced", o, r);
      if (g += p.runs, h += p.wkts, d = p.nextStriker, f = p.nextNonStriker, c = p.nextBatIdx, v.push({
          over: R,
          runs: p.runs,
          wkts: p.wkts,
          bowler: b.name,
          total: g,
          totalWkts: h,
          balls: p.balls
        }), h >= 10 || i !== null && g >= i) break
    }
    return {
      total: g,
      wickets: h,
      overs: v.length,
      overHistory: v
    }
  }

  function Cy(e, t, n) {
    M[e]?.players?.length || (M[e].players = ur[e]?.map(v => ({
      ...v
    })) || []), M[t]?.players?.length || (M[t].players = ur[t]?.map(v => ({
      ...v
    })) || []);
    let l = M[e],
      i = M[t],
      o = Ll(l.players),
      r = Ll(i.players),
      u = al[n] || al["Gujarat International Ground"],
      d = Math.random() < .5,
      f = fr(d ? o : r, d ? r : o, 1, u),
      c = fr(d ? r : o, d ? o : r, 2, u, f.total + 1),
      g, h;
    return c.total > f.total ? (g = d ? t : e, h = `${M[g].name} won by ${10-c.wickets}W`) : c.total === f.total ? (g = null, h = "Match tied") : (g = d ? e : t, h = `${M[g].name} won by ${f.total-c.total}R`), {
      winner: g,
      result: h,
      inn1Score: f.total,
      inn1Wkts: f.wickets,
      inn2Score: c.total,
      inn2Wkts: c.wickets,
      homeRuns: (d ? f : c).total,
      homeOvers: (d ? f : c).overHistory.length,
      homeAllOut: (d ? f : c).wickets >= 10,
      awayRuns: (d ? c : f).total,
      awayOvers: (d ? c : f).overHistory.length,
      awayAllOut: (d ? c : f).wickets >= 10,
      sc1: il(f.overHistory),
      sc2: il(c.overHistory)
    }
  }

  function il(e) {
    let t = {},
      n = {};
    return (e || []).forEach(l => {
      let i = l.bowler;
      n[i] = n[i] || {
        name: i,
        balls: 0,
        runs: 0,
        wkts: 0
      }, l.balls.forEach(o => {
        t[o.batter] = t[o.batter] || {
          name: o.batter,
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          out: !1
        }, t[o.batter].balls++, n[i].balls++, o.r === "W" ? (t[o.batter].out = !0, n[i].wkts++) : (t[o.batter].runs += o.runs, n[i].runs += o.runs, o.r === "4" && t[o.batter].fours++, o.r === "6" && t[o.batter].sixes++)
      })
    }), {
      batting: Object.values(t),
      bowling: Object.values(n)
    }
  }

  function Z1(e, t, n, l, i) {
    try {
      let c = function(w) {
          let R = w.runs + w.fours + w.sixes * 2 + (w.runs >= 50 ? 15 : w.runs >= 30 ? 6 : 0),
            b = w.bballs / 6,
            p = b > 0 ? w.conceded / b : 99,
            x = w.wkts * 22 + (b >= 1 ? Math.max(0, 8.5 - p) * b * 1.5 : 0) + (w.wkts >= 3 ? 12 : 0);
          return R + x
        },
        o = il(e.overHistory),
        r = il(t.overHistory),
        u = {},
        d = (w, R) => (u[w] || (u[w] = {
          name: w,
          team: R,
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          wkts: 0,
          conceded: 0,
          bballs: 0
        }), u[w]);
      o.batting.forEach(w => {
        let R = d(w.name, n);
        R.runs += w.runs, R.balls += w.balls, R.fours += w.fours, R.sixes += w.sixes
      }), r.batting.forEach(w => {
        let R = d(w.name, l);
        R.runs += w.runs, R.balls += w.balls, R.fours += w.fours, R.sixes += w.sixes
      }), o.bowling.forEach(w => {
        let R = d(w.name, l);
        R.wkts += w.wkts, R.conceded += w.runs, R.bballs += w.balls
      }), r.bowling.forEach(w => {
        let R = d(w.name, n);
        R.wkts += w.wkts, R.conceded += w.runs, R.bballs += w.balls
      });
      let f = Object.values(u);
      f.forEach(w => {
        w._imp = c(w)
      });
      let g = i ? new Set([i, ...Object.keys(M).filter(w => M[w].short === i), ...Object.keys(M).filter(w => w === i)]) : null,
        h = g ? f.filter(w => g.has(w.team)) : f,
        v = h.length > 0 ? h : f,
        A = null;
      return v.forEach(w => {
        (!A || w._imp > A._imp) && (A = w)
      }), A
    } catch {
      return null
    }
  }

  function my(e) {
    return {
      name: e,
      runs: 0,
      balls: 0,
      fours: 0,
      sixes: 0,
      outs: 0,
      inns: 0,
      wkts: 0,
      ballsBowled: 0,
      runsConceded: 0,
      spells: 0
    }
  }

  function gr(e, t) {
    return t && (t.batting.forEach(n => {
      let l = e[n.name] || (e[n.name] = my(n.name));
      l.runs += n.runs, l.balls += n.balls, l.fours += n.fours, l.sixes += n.sixes, l.inns++, n.out && l.outs++
    }), t.bowling.forEach(n => {
      let l = e[n.name] || (e[n.name] = my(n.name));
      l.wkts += n.wkts, l.ballsBowled += n.balls, l.runsConceded += n.runs, l.spells++
    })), e
  }

  function ci(e) {
    for (let t of Object.keys(M))
      if (M[t].players.some(n => n.name === e)) return t;
    return null
  }

  function J1(e, t, n) {
    let l = (t || "").split(" ").pop(),
      i = (e.batter || "").split(" ").pop(),
      o = r => r[n % r.length];
    return e.r === "W" ? o([`${l} strikes! ${i} has to go.`, `Got him! ${i} departs.`, `Big wicket \u2014 ${i} falls to ${l}.`, `That's out! ${l} celebrates.`, `${i} walks back. What a ball from ${l}!`]) : e.r === "6" ? o([`SIX! ${i} launches ${l} into the stands.`, `Maximum! ${i} goes downtown.`, `Huge from ${i} \u2014 that's gone all the way.`, `${i} clears the ropes with ease!`, `SIX! ${l} won't want to see that one again.`]) : e.r === "4" ? o([`FOUR! ${i} finds the gap off ${l}.`, `Crisp boundary from ${i}.`, `${i} times ${l} beautifully \u2014 four.`, "Driven hard, racing away for four!", `Poor delivery from ${l}, punished for four.`]) : e.r === "3" ? o(["Three! Great running between the wickets.", `${i} pushes hard \u2014 they'll run three.`]) : e.r === "2" ? o([`${i} works it for two.`, "Good running, two more.", "Pushed into the gap \u2014 two runs."]) : e.r === "1" ? o([`${i} nudges a single.`, "Quick single taken.", "Just the one \u2014 smart cricket.", "Rotates the strike, one run."]) : o([`Dot ball \u2014 ${l} keeps it tight.`, `No run, good pressure from ${l}.`, `Beaten! ${l} asks the question.`, `Excellent line and length from ${l}.`, `${i} plays and misses \u2014 dot.`])
  }
  var ud = ["CHN", "KOL", "RJN", "BNG", "PJB"],
    vy = ["MUM", "HYD", "GJ", "DEL", "LKO"];

  function F1() {
    let e = [],
      t = o => {
        for (let r = 0; r < o.length; r++)
          for (let u = r + 1; u < o.length; u++) {
            let [d, f] = Math.random() < .5 ? [o[r], o[u]] : [o[u], o[r]];
            e.push({
              home: d,
              away: f
            })
          }
      };
    t(ud), t(vy);
    for (let o of ud)
      for (let r of vy) e.push({
        home: o,
        away: r
      }), e.push({
        home: r,
        away: o
      });
    let n = Q1(e),
      l = new Date("2026-03-28"),
      i = 0;
    return n.map((o, r) => {
      let u = {
        ...o,
        id: r + 1,
        venue: M[o.home].ground,
        date: new Date(l),
        isEvening: Math.random() > .25,
        result: null
      };
      return i++, i >= 2 && (l = new Date(l), l.setDate(l.getDate() + 1), i = 0), u
    })
  }

  function So() {
    let e = {};
    return Object.keys(M).forEach(t => {
      e[t] = {
        p: 0,
        w: 0,
        l: 0,
        nr: 0,
        pts: 0,
        runsFor: 0,
        oversFor: 0,
        runsAgainst: 0,
        oversAgainst: 0,
        nrr: 0
      }
    }), e
  }

  function ky(e, t, n) {
    let l = JSON.parse(JSON.stringify(e)),
      i = t.home,
      o = t.away;
    if (l[i].p++, l[o].p++, n.winner === null ? (l[i].nr++, l[o].nr++, l[i].pts += 1, l[o].pts += 1) : n.winner === i ? (l[i].w++, l[i].pts += 2, l[o].l++) : (l[o].w++, l[o].pts += 2, l[i].l++), n.homeRuns != null && n.awayRuns != null) {
      let r = n.homeAllOut ? 20 : n.homeOvers || 20,
        u = n.awayAllOut ? 20 : n.awayOvers || 20;
      l[i].runsFor += n.homeRuns, l[i].oversFor += r, l[i].runsAgainst += n.awayRuns, l[i].oversAgainst += u, l[o].runsFor += n.awayRuns, l[o].oversFor += u, l[o].runsAgainst += n.homeRuns, l[o].oversAgainst += r, [i, o].forEach(d => {
        l[d].nrr = l[d].oversFor > 0 && l[d].oversAgainst > 0 ? l[d].runsFor / l[d].oversFor - l[d].runsAgainst / l[d].oversAgainst : 0
      })
    }
    return l
  }

  function ld(e, t, n, l) {
    let i = [...e],
      o = JSON.parse(JSON.stringify(t)),
      r = l ? JSON.parse(JSON.stringify(l)) : {},
      u = 0;
    for (let d = 0; d < i.length; d++) {
      let f = i[d];
      if (f.result) continue;
      if (f.home === n || f.away === n) break;
      let c = Cy(f.home, f.away, f.venue);
      i[d] = {
        ...f,
        result: {
          winner: c.winner,
          summary: c.result
        }
      }, o = ky(o, f, c), gr(r, c.sc1), gr(r, c.sc2), Oy([c.sc1, c.sc2]), u++
    }
    return {
      fixtures: i,
      table: o,
      simCount: u,
      stats: r
    }
  }

  function Oy(e) {
    let t = {};
    Object.values(M).forEach(l => l.players.forEach(i => {
      t[i.name] = i
    }));
    let n = (l, i) => {
      let o = t[l];
      o && (o.form = Math.max(0, Math.min(10, Math.round((o.form + i) * 10) / 10)))
    };
    (e || []).forEach(l => {
      l && (l.batting.forEach(i => {
        i.runs >= 50 ? n(i.name, .6) : i.runs >= 30 ? n(i.name, .3) : i.balls >= 8 && i.out && i.runs < 10 ? n(i.name, -.5) : i.balls >= 15 && i.runs < i.balls * .9 && n(i.name, -.2)
      }), l.bowling.forEach(i => {
        let o = i.balls / 6;
        i.wkts >= 3 ? n(i.name, .6) : i.wkts === 2 ? n(i.name, .3) : o >= 3 && i.wkts === 0 && i.runs / o > 10 && n(i.name, -.4)
      }))
    })
  }

  function P1(e) {
    return !(e.injuredFor > 0)
  }

  function ev(e) {
    let t = M[e]?.players || [];
    t.forEach(l => {
      l.injuredFor > 0 && (l.injuredFor -= 1)
    });
    let n = null;
    if (Math.random() < .16) {
      let l = t.filter(P1);
      if (l.length > 12) {
        let i = l[Math.floor(Math.random() * l.length)],
          o = 1 + Math.floor(Math.random() * 2);
        i.injuredFor = o, n = `\u{1F915} ${i.name} is injured \u2014 out for ${o} match${o>1?"es":""}.`
      }
    }
    return n
  }

  function tv(e, t) {
    let n = {
        ...e
      },
      l = (i, o, r) => {
        if (!i) return;
        (!n.topTotal || i.total > n.topTotal.runs) && (n.topTotal = {
          team: o,
          runs: i.total,
          wkts: i.wickets,
          opp: r
        });
        let u = il(i.overHistory);
        u.batting.forEach(d => {
          (!n.topScore || d.runs > n.topScore.runs) && (n.topScore = {
            name: d.name,
            runs: d.runs,
            balls: d.balls,
            opp: r
          })
        }), u.bowling.forEach(d => {
          d.wkts > 0 && (!n.topBowl || d.wkts > n.topBowl.wkts || d.wkts === n.topBowl.wkts && d.runs < n.topBowl.runs) && (n.topBowl = {
            name: d.name,
            wkts: d.wkts,
            runs: d.runs,
            opp: r
          })
        })
      };
    return l(t.inn1, t.bat1, t.bat2), l(t.inn2, t.bat2, t.bat1), n
  }

  function To(e) {
    let t = Object.values(e || {});
    if (!t.length) return null;
    let n = {};
    Object.values(M).forEach(c => c.players.forEach(g => {
      n[g.name] = g.price
    }));
    let l = c => c.runs + c.wkts * 22,
      i = [...t].sort((c, g) => g.runs - c.runs),
      o = [...t].sort((c, g) => g.wkts - c.wkts),
      r = [...t].sort((c, g) => l(g) - l(c)),
      u = [...t].filter(c => (n[c.name] || 99) <= 2).sort((c, g) => l(g) - l(c)),
      d = [...t].filter(c => c.balls >= 60).sort((c, g) => g.runs / g.balls - c.runs / c.balls),
      f = [...t].filter(c => c.ballsBowled >= 48).sort((c, g) => c.runsConceded / c.ballsBowled - g.runsConceded / g.ballsBowled);
    return {
      orange: i[0],
      purple: o[0],
      mvp: r[0],
      emerging: u[0] || null,
      bestSR: d[0] || null,
      bestEcon: f[0] || null
    }
  }
  var ui = {
    MUM: 6,
    CHN: 5,
    KOL: 3,
    BNG: 2,
    HYD: 1,
    RJN: 1,
    GJ: 1,
    DEL: 0,
    LKO: 0,
    PJB: 0
  };

  function nv(e, t, n, l, i, o, r) {
    let d = (t[e]?.w || 0) * 2,
      f = i.includes(e);
    f && (d += 15), e === n ? d += 30 : e === l ? d += 15 : f && (d += 8);
    let c = o || {};
    c.orange && ci(c.orange.name) === e && (d += 5), c.purple && ci(c.purple.name) === e && (d += 5);
    let g = ui[e] || 0;
    f ? (g === 0 && (d += 10), e === n && g === 0 && (d += 20)) : g >= 5 ? d -= 20 : g >= 3 ? d -= 12 : g >= 2 ? d -= 8 : g >= 1 && (d -= 5);
    let h = r || {
      season: [],
      cumulative: 0
    };
    return {
      season: [...h.season, d],
      cumulative: (h.cumulative || 0) + d
    }
  }

  function Ry(e, t, n) {
    let l = n || M[e]?.players || [];
    if (!l.length) return {
      retained: [],
      deduction: 0
    };

    function i(f) {
      let c = t[f.name] || {},
        g = (c.runs || 0) / 10,
        h = (c.wkts || 0) * 4 + (c.ballsBowled >= 12 ? Math.max(0, 8 - (c.runsConceded || 0) / (c.ballsBowled || 1) * 6) * 2 : 0);
      return Math.max(f.bat, f.bowl) * .7 + f.form * 8 + g + h + (f.price >= 18 ? -6 : f.price >= 12 ? -2 : 0) + (f.overseas ? -3 : 0)
    }
    let o = [...l].map(f => ({
        ...f,
        _s: i(f)
      })).sort((f, c) => c._s - f._s),
      r = o.slice(0, 4);
    if (!r.some(f => f.bowl >= 55 || f.role === "BOWL")) {
      let f = o.find(c => (c.bowl >= 55 || c.role === "BOWL") && !r.some(g => g.name === c.name));
      f && (r = [...r.slice(0, 3), f])
    }
    let u = [18, 14, 11, 18],
      d = r.reduce((f, c, g) => f + (u[g] || 4), 0);
    return {
      retained: r.map(f => f.name),
      deduction: Math.min(d, si - 20)
    }
  }

  function lv(e, t, n, l) {
    let i = {};
    if (Object.keys(M).forEach(o => {
        i[o] = [...M[o].players]
      }), or(), Object.keys(M).forEach(o => {
        if (o === t) return;
        let r = i[o] || [],
          {
            retained: u
          } = Ry(o, n || {}, r);
        M[o]._retainedObjects = r.filter(d => u.includes(d.name)), M[o]._retainedNames = u
      }), e) {
      M[t]._retainedNames = e;
      let o = i[t] || [];
      M[t]._retainedObjects = l || o.filter(r => e.includes(r.name))
    }
  }
  var My = "lcb_save_v2";

  function av() {
    try {
      let e = localStorage.getItem(My);
      return e ? JSON.parse(e) : null
    } catch {
      return null
    }
  }

  function ad() {
    try {
      localStorage.removeItem(My)
    } catch {}
  }
  var iv = "iplmgr_slot_",
    Ny = 4;

  function hr(e) {
    return iv + e
  }

  function ar(e, t, n) {
    try {
      let i = {
        meta: {
          name: n || (e === 0 ? "Autosave" : "Save " + e),
          savedAt: Date.now(),
          team: t && t.playerTeamId,
          played: t && t.fixtures ? t.fixtures.filter(o => o.result).length : 0,
          seasonYear: t && t.seasonYear || 1
        },
        state: t
      };
      return localStorage.setItem(hr(e), JSON.stringify(i)), dv(e, i), localStorage.getItem(hr(e)) != null
    } catch {
      return !1
    }
  }

  function xo(e) {
    try {
      let t = localStorage.getItem(hr(e));
      return t ? JSON.parse(t) : null
    } catch {
      return null
    }
  }

  function id(e) {
    try {
      return localStorage.removeItem(hr(e)), !0
    } catch {
      return !1
    }
  }

  function nl() {
    let e = [];
    for (let t = 0; t < Ny; t++) {
      let n = xo(t);
      e.push({
        i: t,
        meta: n && n.meta,
        has: !!(n && n.state)
      })
    }
    return e
  }

  function ov(e) {
    try {
      return btoa(unescape(encodeURIComponent(JSON.stringify(e))))
    } catch {
      return ""
    }
  }

  function sv(e) {
    try {
      return JSON.parse(decodeURIComponent(escape(atob((e || "").trim()))))
    } catch {
      return null
    }
  }
  var pr = "lcb_auction_v2";

  function rv() {
    try {
      return !!localStorage.getItem(pr)
    } catch {
      return !1
    }
  }

  function by(e) {
    try {
      return localStorage.setItem(pr, JSON.stringify(e)), !0
    } catch {
      return !1
    }
  }

  function uv() {
    try {
      let e = localStorage.getItem(pr);
      return e ? JSON.parse(e) : null
    } catch {
      return null
    }
  }

  function cv() {
    try {
      localStorage.removeItem(pr)
    } catch {}
  }

  function dv(e, t) {
    try {
      let n = window.FB_SP_UID;
      if (!n || !window.firebase) return;
      window.firebase.database().ref(`lcb_sp_saves/${n}/slot_${e}`).set(t ? JSON.stringify(t) : null)
    } catch {}
  }

  function ir(e, t, n, l, i) {
    return `${e} posted ${t} before ${n} replied with ${l}. ${i}. A hard-fought contest that kept the contest alive until the final overs.`
  }
  async function fv(e, t, n, l, i) {
    if (typeof navigator < "u" && navigator.onLine === !1) return ir(e, t, n, l, i);
    let o = typeof localStorage < "u" && localStorage.getItem("lcb_api_key") || "";
    if (!o) return ir(e, t, n, l, i);
    try {
      let r = typeof AbortController < "u" ? new AbortController : null,
        u = r ? setTimeout(() => r.abort(), 5e3) : null,
        d = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          signal: r ? r.signal : void 0,
          headers: {
            "Content-Type": "application/json",
            "x-api-key": o,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-allow-browser": "true"
          },
          body: JSON.stringify({
            model: "claude-sonnet-4-6",
            max_tokens: 300,
            messages: [{
              role: "user",
              content: `Write a punchy 3-sentence T20 League match report (ESPNcricinfo style): ${e} scored ${t}. ${n} scored ${l}. Result: ${i}. Use cricket vocabulary. No bullet points.`
            }]
          })
        });
      return u && clearTimeout(u), (await d.json()).content?.[0]?.text || ir(e, t, n, l, i)
    } catch {
      return ir(e, t, n, l, i)
    }
  }
  var s = {
      bg: "#05070E",
      card: "#0C1422",
      cardHi: "#111C30",
      border: "#1A2840",
      borderHi: "#243650",
      gold: "#F5A623",
      goldDim: "#B87B10",
      green: "#0FD99A",
      greenDim: "#0A9E70",
      red: "#FF4D4D",
      redDim: "#B52A2A",
      blue: "#4F8EF7",
      blueDim: "#2355A8",
      purple: "#A855F7",
      purpleDim: "#6B21A8",
      muted: "#546480",
      text: "#E8EEF8",
      soft: "#8FA3BF",
      faint: "#2A3A52"
    },
    y = {
      app: {
        fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif",
        background: s.bg,
        minHeight: "100dvh",
        color: s.text,
        maxWidth: 480,
        margin: "0 auto"
      },
      hdr: {
        background: "linear-gradient(180deg,#0B1020 0%,#070C18 100%)",
        padding: "14px 18px 10px",
        borderBottom: `1px solid ${s.border}`,
        position: "sticky",
        top: 0,
        zIndex: 20,
        backdropFilter: "blur(8px)"
      },
      card: {
        background: `linear-gradient(145deg,${s.cardHi},${s.card})`,
        border: `1px solid ${s.border}`,
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        boxShadow: "0 2px 12px rgba(0,0,0,.35)"
      },
      cardGlow: e => ({
        background: `linear-gradient(145deg,${e}14,${s.card})`,
        border: `1px solid ${e}44`,
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        boxShadow: `0 2px 20px ${e}20`
      }),
      btn: (e, t, n = 1) => ({
        display: "block",
        width: "100%",
        padding: "13px 18px",
        borderRadius: 12,
        border: "none",
        cursor: n < 1 ? "not-allowed" : "pointer",
        fontSize: 16,
        fontWeight: 700,
        fontFamily: "inherit",
        letterSpacing: .6,
        transition: "all .18s",
        background: e,
        color: t,
        opacity: n,
        boxShadow: n === 1 && e.includes("gradient") ? "0 4px 16px rgba(0,0,0,.4)" : "none"
      }),
      tag: e => ({
        background: e + "28",
        color: e,
        border: `1px solid ${e}55`,
        borderRadius: 8,
        padding: "3px 10px",
        fontSize: 12,
        fontWeight: 700,
        display: "inline-block",
        letterSpacing: .3
      }),
      label: {
        fontSize: 10,
        letterSpacing: 2.5,
        color: s.muted,
        fontWeight: 700,
        textTransform: "uppercase"
      },
      overCard: {
        background: "linear-gradient(145deg,#0E1A28,#0B1320)",
        border: `1px solid ${s.border}`,
        borderRadius: 12,
        padding: "10px 12px",
        marginBottom: 7,
        boxShadow: "0 1px 8px rgba(0,0,0,.3)"
      },
      ballChip: e => {
        let t = e === "W" ? s.red : e === "6" ? s.gold : e === "4" ? s.green : e === "\xB7" ? s.faint : s.soft;
        return {
          width: 28,
          height: 28,
          borderRadius: 8,
          background: t + "2A",
          border: `1.5px solid ${t}66`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
          fontWeight: 700,
          color: t,
          boxShadow: `0 0 6px ${t}22`
        }
      },
      modal: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,.88)",
        zIndex: 100,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center"
      },
      modalBox: {
        background: "linear-gradient(180deg,#0F1A2A,#0A1220)",
        borderTop: `2px solid ${s.borderHi}`,
        borderRadius: "22px 22px 0 0",
        padding: 20,
        width: "100%",
        maxWidth: 480,
        maxHeight: "80vh",
        overflowY: "auto"
      },
      divider: {
        height: 1,
        background: `linear-gradient(90deg,transparent,${s.border},transparent)`,
        margin: "10px 0"
      },
      statBox: {
        background: s.card,
        border: `1px solid ${s.border}`,
        borderRadius: 12,
        padding: "10px 14px",
        textAlign: "center"
      }
    };

  function Ao(e) {
    return {
      MUM: "\u{1F499}",
      CHN: "\u{1F49B}",
      BNG: "\u2764\uFE0F",
      GJ: "\u26AB",
      KOL: "\u{1F49C}",
      DEL: "\u{1F535}",
      LKO: "\u{1F338}",
      PJB: "\u2764\uFE0F",
      RJN: "\u{1F535}",
      HYD: "\u{1F9E1}"
    } [e] || "\u{1F3CF}"
  }

  function lt({
    id: e,
    size: t = 34,
    ring: n = !1
  }) {
    let l = M[e];
    if (!l) return null;
    let i = Math.max(9, Math.round(t * .32));
    return (0, a.jsx)("div", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `2px ${Math.round(t*.28)}px`,
        borderRadius: 6,
        flexShrink: 0,
        background: `${l.color}1A`,
        border: `1.5px solid ${l.color}${n?"CC":"55"}`,
        boxShadow: n ? `0 0 8px ${l.color}66` : void 0
      },
      children: (0, a.jsx)("span", {
        style: {
          fontSize: i,
          fontWeight: 800,
          color: l.color,
          letterSpacing: .5,
          fontFamily: "system-ui,-apple-system,sans-serif"
        },
        children: l.short
      })
    })
  }

  function gv({
    teamId: e,
    onBegin: t
  }) {
    let [n, l] = (0, D.useState)(0), i = M[e], o = [{
      icon: "\u{1F3CF}",
      title: "Three Seasons. One Legacy.",
      body: `You've just been appointed Director of Cricket at ${i.name}. This is not a one-season contract. This is a mandate to build a dynasty.

You have three T20L seasons. Three chances to prove you belong among the all-time greats. Your squad. Your tactics. Your decisions at the auction table. Everything that follows is on you.`,
      cta: "What's at stake \u2192"
    }, {
      icon: "\u{1F3C6}",
      title: "The Ultimate Prize",
      body: `Win the T20L \u2014 and you earn respect. Win it twice across your three seasons \u2014 and you earn the right to represent your league on the world stage.

The International Champions League. Eight champions from eight leagues. One tournament to determine the greatest coaching mind in world cricket.

This is not just another trophy. This is immortality.`,
      cta: "How to qualify \u2192"
    }, {
      icon: "\u{1F4CB}",
      title: "The Qualification Rule",
      body: `To qualify for the International Champions League, you must win the T20 League in at least 2 of your 3 seasons.

Win Season 1 and Season 2 \u2192 ICL triggers after Season 2.
Win Season 1 and Season 3 \u2192 ICL triggers after Season 3.
Win Season 2 and Season 3 \u2192 ICL triggers after Season 3.

Fail to win 2 T20Ls across three seasons \u2014 the ICL stays locked. Greatness must be earned, not gifted.`,
      cta: "The competition \u2192"
    }, {
      icon: "\u{1F30D}",
      title: "Eight Leagues. One Champion.",
      body: `The ICL brings together the eight league champions of the year:

\u{1F3CF} Australia League Champion \xB7 \u{1F3CF} Pakistan League Champion \xB7 \u{1F3CF} South Africa League Champion
\u{1F3CF} UAE League Champion \xB7 \u{1F3CF} West Indies League Champion \xB7 \u{1F3CF} USA League Champion \xB7 \u{1F3CF} Bangladesh League Champion

Group stage. Semi-finals. Final at Ahmedabad International Ground \u2014 130,000 fans.

You and your squad against the world. This is what you were built for.`,
      cta: "Begin your legacy \u2192"
    }], r = o[n];
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: `radial-gradient(ellipse at 50% 20%,${i.color}1A 0%,${s.bg} 65%)`
      },
      children: [(0, a.jsx)("div", {
        style: {
          display: "flex",
          justifyContent: "center",
          gap: 8,
          padding: "20px 0 0"
        },
        children: o.map((u, d) => (0, a.jsx)("div", {
          style: {
            width: d === n ? 24 : 8,
            height: 8,
            borderRadius: 4,
            background: d === n ? i.color : d < n ? `${i.color}66` : s.faint,
            transition: "all .3s"
          }
        }, d))
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px 24px 16px",
          textAlign: "center"
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 64,
            marginBottom: 20
          },
          children: r.icon
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 24,
            fontWeight: 800,
            color: s.gold,
            marginBottom: 16,
            lineHeight: 1.3,
            letterSpacing: .3
          },
          children: r.title
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 14,
            color: s.soft,
            lineHeight: 1.9,
            maxWidth: 400,
            whiteSpace: "pre-line"
          },
          children: r.body
        })]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "16px 24px 32px"
        },
        children: [n < o.length - 1 ? (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${i.color},${i.dark})`, "#fff"),
            fontSize: 17,
            letterSpacing: .4
          },
          onClick: () => l(u => u + 1),
          children: r.cta
        }) : (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},${s.goldDim})`, "#000"),
            fontSize: 18,
            letterSpacing: .5,
            boxShadow: `0 8px 32px ${s.gold}44`
          },
          onClick: t,
          children: "\u{1F3CF} Begin Season 1 \u2192"
        }), n > 0 && (0, a.jsx)("button", {
          onClick: () => l(u => u - 1),
          style: {
            display: "block",
            width: "100%",
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 13,
            marginTop: 12,
            cursor: "pointer",
            fontFamily: "inherit"
          },
          children: "\u2190 Back"
        })]
      })]
    })
  }

  function hv({
    playerTeamId: e,
    seasonYear: t,
    coachLog: n,
    iplWins: l,
    onRestart: i
  }) {
    let o = M[e],
      r = n[e] || {
        season: [],
        cumulative: 0
      },
      u = Object.entries(n).map(([c, g]) => ({
        id: c,
        name: c === e ? o.name : M[c]?.name || c,
        cumulative: g.cumulative || 0,
        isPlayer: c === e
      })).sort((c, g) => g.cumulative - c.cumulative),
      d = u.findIndex(c => c.isPlayer) + 1,
      f = l >= 2;
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: `radial-gradient(ellipse at 50% 0%,${s.gold}0E 0%,${s.bg} 60%)`
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${s.card},${s.bg})`,
          borderBottom: `1px solid ${s.border}`,
          textAlign: "center",
          padding: "20px 18px 16px"
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 11,
            letterSpacing: 3,
            color: s.muted,
            fontWeight: 700
          },
          children: "THE VERDICT"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 22,
            fontWeight: 800,
            color: s.text,
            marginTop: 4
          },
          children: "Three Seasons Complete"
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "20px 18px"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(l >= 1 ? s.gold : s.muted),
            textAlign: "center",
            marginBottom: 16,
            padding: 20
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 48,
              marginBottom: 8
            },
            children: l === 0 ? "\u{1F4CB}" : l === 1 ? "\u{1F3C6}" : "\u{1F3C6}\u{1F3C6}"
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 32,
              fontWeight: 800,
              color: l >= 2 ? s.gold : l === 1 ? s.soft : s.muted
            },
            children: [l, " / 3 T20L", l !== 1 ? "s" : "", " won"]
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              color: s.soft,
              marginTop: 8,
              lineHeight: 1.6
            },
            children: l === 0 ? "The T20 League title eluded you in all three seasons. The International Champions League remains a dream." : l === 1 ? "One T20L title \u2014 a fine achievement. But to represent your league on the world stage, you needed two. The ICL stays locked." : "Two T20Ls \u2014 you qualified for the ICL. A remarkable career."
          }), l < 2 && (0, a.jsx)("div", {
            style: {
              fontSize: 13,
              color: s.red,
              marginTop: 10,
              fontWeight: 600
            },
            children: "International Champions League: Not Qualified"
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 16
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 12,
              color: s.gold
            },
            children: "3-SEASON FINAL STANDINGS"
          }), u.slice(0, 10).map((c, g) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 0",
              borderBottom: g < 9 ? `1px solid ${s.border}` : "",
              background: c.isPlayer ? `${o.color}08` : void 0
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 15,
                width: 28,
                textAlign: "center",
                fontWeight: 700,
                color: g === 0 ? s.gold : g === 1 ? "#C0C0C0" : g === 2 ? "#CD7F32" : s.muted
              },
              children: ["\u{1F947}", "\u{1F948}", "\u{1F949}"][g] || g + 1
            }), (0, a.jsx)("div", {
              style: {
                flex: 1
              },
              children: (0, a.jsxs)("div", {
                style: {
                  fontSize: 13,
                  fontWeight: c.isPlayer ? 700 : 500,
                  color: c.isPlayer ? o.color : s.text
                },
                children: [c.name, c.isPlayer ? " (You)" : ""]
              })
            }), (0, a.jsxs)("span", {
              style: {
                fontSize: 14,
                fontWeight: 700,
                color: g === 0 ? s.gold : s.soft
              },
              children: [c.cumulative, " pts"]
            })]
          }, c.id))]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 16,
            background: `${o.color}0A`,
            border: `1px solid ${o.color}33`
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 14,
              color: o.color,
              fontWeight: 700,
              marginBottom: 6
            },
            children: "Your 3-Season Record"
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 13,
              color: s.soft,
              lineHeight: 1.8
            },
            children: ["Rank: #", d, " of 10 coaches", `
`, "Cumulative Points: ", r.cumulative, " pts", `
`, "T20L Titles: ", l]
          })]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "16px 18px 24px",
          borderTop: `1px solid ${s.border}`
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},${s.goldDim})`, "#000"),
            fontSize: 16
          },
          onClick: i,
          children: "\u{1F504} Start New 3-Season Cycle"
        })
      })]
    })
  }

  function yv({
    playerTeamId: e,
    seasonYear: t,
    coachLog: n,
    table: l,
    fixtures: i,
    onContinue: o,
    onBack: r,
    iplWins: u,
    playerCoachName: d
  }) {
    let f = M[e],
      c = n[e] || {
        season: [],
        cumulative: 0
      },
      g = c.cumulative || 0,
      h = t > 1 && c.season.length > 0 && c.season[c.season.length - 1] > 0,
      v = t > 1 && c.season[c.season.length - 1] >= 30,
      A = Ly(e, t, g, h, v, ui[e] || 0),
      w = A.persona,
      R = Dy(e, l || {}, i || [], n),
      b = {
        warm: s.green,
        celebratory: s.gold,
        neutral: s.blue,
        urgent: s.gold,
        cold: s.red
      } [A.tone] || s.blue,
      p = {
        warm: "Positive",
        celebratory: "Celebratory",
        neutral: "Business as Usual",
        urgent: "Under Pressure",
        cold: "On Notice"
      } [A.tone] || "Neutral",
      x = {
        warm: "\u{1F91D}",
        celebratory: "\u{1F3C6}",
        neutral: "\u{1F4CB}",
        urgent: "\u26A0\uFE0F",
        cold: "\u2744\uFE0F"
      } [A.tone] || "\u{1F4CB}",
      [T, E] = (0, D.useState)(!1);
    return (0, D.useEffect)(() => {
      let z = setTimeout(() => E(!0), 300);
      return () => clearTimeout(z)
    }, []), (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: `radial-gradient(ellipse at 50% 0%,${f.color}14 0%,${s.bg} 55%)`
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${f.color}28,#07090F)`,
          borderBottom: `1px solid ${f.color}55`,
          flexShrink: 0
        },
        children: [r && (0, a.jsxs)("button", {
          onClick: r,
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 20,
            cursor: "pointer",
            padding: "0 0 4px 0",
            fontFamily: "inherit",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 22
            },
            children: "\u2039"
          }), " Back"]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10
          },
          children: [(0, a.jsx)(lt, {
            id: e,
            size: 36,
            ring: !0
          }), (0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: y.label,
              children: "MANAGEMENT BRIEFING"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 17,
                fontWeight: 800,
                color: f.color,
                marginTop: 1
              },
              children: [f.name, " \u2014 Season ", t]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              marginLeft: "auto",
              textAlign: "right"
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 9,
                color: s.muted,
                letterSpacing: 1.5
              },
              children: "BOARD TONE"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 13,
                fontWeight: 700,
                color: b
              },
              children: [x, " ", p]
            })]
          })]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "16px 16px 8px"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(f.color),
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 14,
            transition: "opacity .5s",
            opacity: T ? 1 : 0
          },
          children: [(0, a.jsx)("div", {
            style: {
              width: 52,
              height: 52,
              borderRadius: 14,
              background: `linear-gradient(135deg,${f.color}55,${s.card})`,
              border: `1px solid ${f.color}66`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              flexShrink: 0
            },
            children: w.thumb
          }), (0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted,
                letterSpacing: 1.5,
                fontWeight: 600
              },
              children: w.title.toUpperCase()
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 16,
                fontWeight: 800,
                color: s.text,
                marginTop: 2
              },
              children: w.name
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 11,
                color: b,
                marginTop: 2,
                fontWeight: 600
              },
              children: [x, " ", p, " outlook"]
            })]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${b}44`,
            background: `linear-gradient(145deg,${b}0A,${s.card})`,
            marginBottom: 12,
            transition: "opacity .5s",
            opacity: T ? 1 : 0
          },
          children: [(0, a.jsxs)("div", {
            style: {
              fontSize: 17,
              fontWeight: 700,
              color: b,
              lineHeight: 1.4,
              marginBottom: 12,
              fontStyle: "italic",
              borderLeft: `3px solid ${b}`,
              paddingLeft: 12
            },
            children: ['"', A.opening, '"']
          }), (0, a.jsx)("div", {
            style: {
              height: 1,
              background: `linear-gradient(90deg,${b}44,transparent)`,
              marginBottom: 12
            }
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              color: s.soft,
              lineHeight: 1.7,
              marginBottom: 12
            },
            children: A.body
          }), (0, a.jsx)("div", {
            style: {
              height: 1,
              background: `linear-gradient(90deg,transparent,${b}44)`,
              marginBottom: 12
            }
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 13,
              fontWeight: 600,
              color: s.text,
              fontStyle: "italic",
              textAlign: "right",
              paddingRight: 4
            },
            children: ['"', A.closing, '"']
          }), (0, a.jsxs)("div", {
            style: {
              textAlign: "right",
              marginTop: 6,
              fontSize: 11,
              color: s.muted
            },
            children: ["\u2014 ", w.title, ", ", f.name]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            },
            children: [(0, a.jsx)("div", {
              style: y.label,
              children: "OWNER CONFIDENCE"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 16,
                fontWeight: 800,
                color: R >= 70 ? s.green : R >= 45 ? s.gold : s.red
              },
              children: [R, "%"]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              height: 8,
              borderRadius: 5,
              background: s.faint,
              overflow: "hidden",
              position: "relative"
            },
            children: [(0, a.jsx)("div", {
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                bottom: 0,
                borderRadius: 5,
                width: `${R}%`,
                background: R >= 70 ? `linear-gradient(90deg,${s.green},${s.green}88)` : R >= 45 ? `linear-gradient(90deg,${s.gold},${s.gold}88)` : `linear-gradient(90deg,${s.red},${s.red}88)`,
                transition: "width 1s ease"
              }
            }), [30, 50, 70].map(z => (0, a.jsx)("div", {
              style: {
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${z}%`,
                width: 1,
                background: s.border,
                opacity: .8
              }
            }, z))]
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              marginTop: 4,
              fontSize: 9,
              color: s.muted
            },
            children: [(0, a.jsx)("span", {
              children: "On notice"
            }), (0, a.jsx)("span", {
              children: "Stable"
            }), (0, a.jsx)("span", {
              children: "Strong"
            }), (0, a.jsx)("span", {
              children: "Unassailable"
            })]
          }), t > 1 && (0, a.jsx)("div", {
            style: {
              marginTop: 8,
              fontSize: 12,
              color: s.soft
            },
            children: R >= 80 ? "The board is fully behind you. Deliver the title." : R >= 60 ? "The board is satisfied. Maintain standards." : R >= 40 ? "There are questions being asked. Results matter." : "The board is concerned. A slow start will not be tolerated."
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [t > 1 && (() => {
            let z = 2 - (u || 0),
              k = (u || 0) >= 2,
              m = 4 - t;
            return (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10,
                background: k ? `${s.gold}14` : (u || 0) === 1 ? `${s.blue}10` : s.card,
                border: `1px solid ${k?s.gold:(u||0)===1?s.blue:s.border}`
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label,
                  marginBottom: 4,
                  color: k ? s.gold : (u || 0) === 1 ? s.blue : s.muted
                },
                children: ["\u{1F30D} ICL QUALIFICATION \u2014 ", u || 0, "/2 T20L TITLES"]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: s.soft,
                  lineHeight: 1.6
                },
                children: k ? "You have qualified for the International Champions League. Win this season to cement your legacy." : (u || 0) === 1 ? `One down, one to go. Win this T20L and the International Champions League awaits. ${m} season${m!==1?"s":""} remain.` : `No T20L titles yet. You need 2 wins from ${m} remaining season${m!==1?"s":""}. Everything is on the line.`
              })]
            })
          })(), (0, a.jsxs)("div", {
            style: {
              ...y.label,
              marginBottom: 8,
              color: f.color
            },
            children: ["T20 SEASON ", t, " TARGETS"]
          }), (() => {
            let z = ui[e] || 0,
              k = u || 0,
              m = Math.max(z, k),
              B = k > 0 && t > 1,
              C = [];
            return B ? (C.push({
              icon: "\u{1F3C6}",
              label: "Title defence",
              detail: "You are the reigning champion. The standard has been set.",
              col: s.gold
            }), C.push({
              icon: "\u{1F3AF}",
              label: "Top-2 finish minimum",
              detail: "Champions reload, not rebuild. Reach the final.",
              col: s.gold
            })) : m >= 5 ? C.push({
              icon: "\u{1F3AF}",
              label: "Playoff qualification",
              detail: "Non-negotiable for a dynasty team",
              col: s.red
            }) : m >= 3 ? C.push({
              icon: "\u{1F3AF}",
              label: "Playoff qualification",
              detail: "Expected from a team with your history",
              col: s.gold
            }) : m >= 1 ? C.push({
              icon: "\u{1F3AF}",
              label: "Top-4 finish",
              detail: "Former champions must reach the playoffs",
              col: s.blue
            }) : C.push({
              icon: "\u{1F3AF}",
              label: "Playoff qualification",
              detail: "Make the top 4 \u2014 the minimum for this franchise",
              col: s.blue
            }), B || C.push({
              icon: "\u{1F3C6}",
              label: "Title if possible",
              detail: m === 0 ? "Would be historic for this franchise" : m >= 5 ? "The bar for this team is always the title" : "Win it \u2014 every season is a chance",
              col: s.gold
            }), k === 1 && t === 2 && C.push({
              icon: "\u{1F30D}",
              label: "ICL Qualification",
              detail: "Win this T20L \u2014 second title qualifies you for the International Champions League",
              col: "#A855F7"
            }), t === 3 && C.push({
              icon: "\u{1F4DD}",
              label: "Contract season",
              detail: "Results determine the next cycle",
              col: b
            }), C.map((H, $) => (0, a.jsxs)("div", {
              style: {
                display: "flex",
                gap: 10,
                padding: "6px 0",
                borderBottom: $ < C.length - 1 ? `1px solid ${s.border}` : ""
              },
              children: [(0, a.jsx)("span", {
                style: {
                  fontSize: 16,
                  flexShrink: 0
                },
                children: H.icon
              }), (0, a.jsxs)("div", {
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: H.col
                  },
                  children: H.label
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted
                  },
                  children: H.detail
                })]
              })]
            }, $))
          })()]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0,
          background: s.bg
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${f.color},${f.dark})`, "#fff"),
            fontSize: 16,
            letterSpacing: .5,
            boxShadow: `0 4px 20px ${f.color}44`
          },
          onClick: o,
          children: "Understood. Let's get to work \u2192"
        })
      })]
    })
  }

  function Bo({
    id: e,
    size: t = 34
  }) {
    let n = gt[e];
    if (!n && e !== "IPL_CHAMP" || e === "IPL_CHAMP") return null;
    let l = n.color,
      i = Math.max(9, Math.round(t * .3));
    return (0, a.jsx)("div", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: `2px ${Math.round(t*.28)}px`,
        borderRadius: 6,
        flexShrink: 0,
        background: `${l}1A`,
        border: `1.5px solid ${l}55`
      },
      children: (0, a.jsx)("span", {
        style: {
          fontSize: i,
          fontWeight: 800,
          color: l,
          letterSpacing: .5,
          fontFamily: "system-ui,-apple-system,sans-serif"
        },
        children: n.short
      })
    })
  }

  function pv({
    playerTeamId: e,
    clTeamsResolved: t,
    onStart: n
  }) {
    let l = M[e],
      i = cr.A.map(f => f === "IPL_CHAMP" ? {
        ...l,
        id: e,
        isIPL: !0
      } : t[f]).filter(Boolean),
      o = cr.B.map(f => t[f]).filter(Boolean),
      r = ({
        teamId: f,
        isIPL: c
      }) => {
        let g = c ? l : gt[f];
        return g ? (0, a.jsxs)("div", {
          style: {
            ...y.card,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            border: `1px solid ${c?l.color+"88":s.border}`,
            background: c ? `${l.color}14` : s.card
          },
          children: [c ? (0, a.jsx)(lt, {
            id: e,
            size: 32,
            ring: c
          }) : (0, a.jsx)(Bo, {
            id: f,
            size: 32
          }), (0, a.jsxs)("div", {
            style: {
              flex: 1,
              minWidth: 0
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 14,
                fontWeight: 700,
                color: c ? l.color : s.text,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap"
              },
              children: c ? `${l.name} (You)` : g.name
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted
              },
              children: c ? "League Champions" : g.league + " \xB7 " + g.country
            })]
          })]
        }) : null
      },
      u = new Set(M[e]?.players.map(f => f.name) || []),
      d = [];
    return Object.entries(gt).forEach(([f, c]) => {
      c.players.forEach(g => {
        u.has(g.name) && d.push({
          player: g.name,
          team: c.name,
          short: c.short
        })
      })
    }), (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: `radial-gradient(ellipse at 50% 0%,${s.gold}0E 0%,${s.bg} 60%)`
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${s.gold}44,#07090F)`,
          borderBottom: `1px solid ${s.gold}88`,
          flexShrink: 0,
          textAlign: "center",
          padding: "20px 18px 14px"
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 11,
            letterSpacing: 3,
            color: s.gold,
            fontWeight: 700,
            marginBottom: 6
          },
          children: "YOU EARNED THIS"
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginBottom: 8
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 28
            },
            children: "\u{1F30D}"
          }), (0, a.jsx)("span", {
            style: {
              fontSize: 36
            },
            children: "\u{1F3C6}"
          }), (0, a.jsx)("span", {
            style: {
              fontSize: 28
            },
            children: "\u{1F30D}"
          })]
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 20,
            fontWeight: 800,
            color: s.gold,
            letterSpacing: .5
          },
          children: "INTERNATIONAL CHAMPIONS LEAGUE"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 12,
            color: s.soft,
            marginTop: 6
          },
          children: "2 T20L titles. You belong on the world stage."
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "14px 16px"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(s.gold),
            textAlign: "center",
            marginBottom: 14,
            padding: 20
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 32,
              marginBottom: 8
            },
            children: "\u{1F30F}"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              color: s.gold,
              fontWeight: 700,
              letterSpacing: 1,
              marginBottom: 6
            },
            children: "THE GRANDEST STAGE IN CRICKET"
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 13,
              color: s.soft,
              lineHeight: 1.8
            },
            children: ["8 league champions. 14 group matches. Semi-finals. A final at Ahmedabad International Ground.", (0, a.jsx)("br", {}), (0, a.jsx)("br", {}), "Win this and you will be remembered as the greatest coaching mind of your generation."]
          })]
        }), [
          ["GROUP A", i, !0],
          ["GROUP B", o, !1]
        ].map(([f, c, g]) => (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 8,
              color: g ? s.gold : s.blue
            },
            children: f
          }), c.map((h, v) => (0, a.jsx)(r, {
            teamId: h.id || h.short,
            isIPL: h.isIPL
          }, v))]
        }, f)), d.length > 0 && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12,
            border: `1px solid ${s.gold}44`,
            background: `${s.gold}08`
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 8,
              color: s.gold
            },
            children: "\u26A1 PLAYER CONFLICTS RESOLVED"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 12,
              color: s.soft,
              marginBottom: 8,
              lineHeight: 1.5
            },
            children: "These players are in your squad, so they compete for you \u2014 not their home league team."
          }), d.map((f, c) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "5px 0",
              borderBottom: c < d.length - 1 ? `1px solid ${s.border}` : ""
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 13,
                fontWeight: 600,
                color: s.text
              },
              children: f.player
            }), (0, a.jsxs)("span", {
              style: {
                fontSize: 11,
                color: s.muted
              },
              children: ["Stays with you \xB7 ", f.short, " replaced him"]
            })]
          }, c))]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 8
            },
            children: "HOW IT WORKS"
          }), ["Each team plays 3 group stage matches. Top 2 from each group advance.", "Semi-final 1: Group A winner vs Group B runner-up.", "Semi-final 2: Group B winner vs Group A runner-up.", "The two SF winners meet in the International Champions League Final."].map((f, c) => (0, a.jsxs)("div", {
            style: {
              fontSize: 12,
              color: s.soft,
              padding: "4px 0",
              borderBottom: c < 3 ? `1px solid ${s.border}` : "",
              lineHeight: 1.5
            },
            children: [
              ["\u{1F3CF}", "\u26A1", "\u26A1", "\u{1F3C6}"][c], " ", f
            ]
          }, c))]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},${s.goldDim})`, "#000"),
            fontSize: 17,
            letterSpacing: .5,
            boxShadow: `0 6px 24px ${s.gold}44`
          },
          onClick: n,
          children: "\u{1F30D} Begin International Champions League \u2192"
        })
      })]
    })
  }

  // Champions League: a level knockout goes to the side that finished higher in its
// group (then more group points, then the first-named side).
// A visiting Champions League side in the same shape as a league team, so the
// match screens can show it. Its coach has no reputation score.
function lcbVisitor(team,id){return{...team,id,players:team.players||[],coach:typeof team.coach==="string"?{name:team.coach,rating:"\u2014"}:team.coach}}
function lcbGroupHigher(a,b,results,me){
const rank=t=>{const id=t===me?"IPL_CHAMP":t,g=cr.A.includes(id)?"A":"B",pts=x=>Object.values(results?.[g]||{}).reduce((n,r)=>n+(r.winner===x?2:!r.winner&&r.result&&(r.t1===x||r.t2===x)?1:0),0);
return[[...cr[g]].sort((x,z)=>pts(z)-pts(x)).indexOf(id),-pts(id)]};
const x=rank(a),z=rank(b);return(x[0]-z[0]||x[1]-z[1])<=0?a:b}
// Records one knockout result; the final is set once both semi-finals are known.
function lcbKnockout(bracket,key,row){
let n={...bracket,[key]:row};
if(key!=="final"&&n.sf1?.winner&&n.sf2?.winner)n.final={t1:n.sf1.winner,t2:n.sf2.winner,winner:null,result:null,mom:null};
return n}
function mv({playerTeamId:e,
    clTeamsResolved: t,
    groupResults: n,
    onUpdateResults: l,
    onAdvance: i,
    onPlayMatch: o
  }) {
    let r = M[e],
      [u, d] = (0, D.useState)("");

    function f(T) {
      return T === "IPL_CHAMP" || T === e ? {
        ...r,
        id: e,
        short: r.short,
        isIPL: !0
      } : {
        ...t[T] || gt[T],
        id: T
      }
    }
    let c = {
      A: cr.A,
      B: cr.B
    };

    function g(T) {
      let E = c[T],
        z = [];
      for (let k = 0; k < E.length; k++)
        for (let m = k + 1; m < E.length; m++) z.push([E[k], E[m]]);
      return z
    }

    function h(T) {
      let E = c[T],
        z = Object.fromEntries(E.map(m => [m, {
          id: m,
          w: 0,
          l: 0,
          pts: 0,
          nrr: 0
        }])),
        k = n[T] || {};
      return Object.entries(k).forEach(([m, B]) => {
        if (B && B.winner) {
          z[B.winner].w++, z[B.winner].pts += 2;
          let C=B.t1===B.winner?B.t2:B.t1;z[C]&&z[C].l++}else B&&B.result&&[B.t1,B.t2].forEach(C=>{z[C]&&z[C].pts++})
      }), Object.values(z).sort((m, B) => B.pts - m.pts || B.nrr - m.nrr)
    }

    function v(T, E, z, k) {
      let m = f(E),
        B = f(z),
        C = m.isIPL ? M[e].players : (t[E] || gt[E])?.players || [],
        H = B.isIPL ? M[e].players : (t[z] || gt[z])?.players || [],
        $ = C.reduce((Qe, ie) => Qe + Math.max(ie.bat, ie.bowl) * ie.form, 0),
        W = H.reduce((Qe, ie) => Qe + Math.max(ie.bat, ie.bowl) * ie.form, 0),
        Y = Math.random() < $ / ($ + W + .001) ? E : z,
        K = Y === E ? z : E,
        re = Math.floor(Math.random() * 30) + 5,
        V = Math.random() > .5,
        X = `${f(Y).name||f(Y).short} won by ${V?Math.floor(Math.random()*7)+2+" wkts":re+" runs"}`,
        ce = (Y === E ? C : H).filter(Qe => Qe && Qe.name),
        be = ce.length ? [...ce].sort((Qe, ie) => Math.max(ie.bat, ie.bowl) * ie.form - Math.max(Qe.bat, Qe.bowl) * Qe.form)[0]?.name : "",
        Ie = {
          ...n[T] || {},
          [k]: {
            t1: E,
            t2: z,
            winner: Y,
            result: X,
            mom: be
          }
        };
      l(T, Ie), d(`${X}${be?" \xB7 \u2B50"+be:""}`), setTimeout(() => d(""), 3e3)
    }

    function A() {
      ["A", "B"].forEach(T => {
        g(T).forEach(([E, z]) => {
          let k = `${E}_${z}`;
          (n[T] || {})[k] || v(T, E, z, k)
        })
      })
    }
    let w = 12,
      R = Object.values(n).reduce((T, E) => T + Object.keys(E || {}).length, 0),
      b = R >= w,
      p = b ? h("A").slice(0, 2) : [],
      x = b ? h("B").slice(0, 2) : [];
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${s.gold}22,#07090F)`,
          borderBottom: `1px solid ${s.gold}55`,
          flexShrink: 0
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: y.label,
              children: "\u{1F30D} INTERNATIONAL CHAMPIONS LEAGUE \xB7 GROUP STAGE"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 17,
                fontWeight: 800,
                color: s.gold,
                marginTop: 1
              },
              children: [R, "/", w, " matches played", R < w && (0, a.jsxs)("span", {
                style: {
                  fontSize: 12,
                  color: s.blue,
                  marginLeft: 8,
                  fontWeight: 500
                },
                children: ["Match Day ", Math.ceil((R + 1) / 4), " of 3"]
              })]
            })]
          }), !b && (0, a.jsx)("button", {
            onClick: A,
            style: {
              background: `${s.gold}22`,
              border: `1px solid ${s.gold}55`,
              borderRadius: 9,
              color: s.gold,
              padding: "7px 12px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer"
            },
            children: "\u23E9 Sim All"
          })]
        }), u && (0, a.jsx)("div", {
          style: {
            marginTop: 6,
            fontSize: 12,
            color: s.green
          },
          children: u
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: [
          ["A", "B"].map(T => {
            let E = h(T),
              z = g(T);
            return (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 12
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8,
                  color: T === "A" ? s.gold : s.blue
                },
                children: ["GROUP ", T]
              }), (0, a.jsx)("div", {
                style: {
                  marginBottom: 10
                },
                children: E.map((k, m) => {
                  let B = f(k.id),
                    C = b && m < 2;
                  return (0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "5px 0",
                      borderBottom: m < 3 ? `1px solid ${s.border}` : "",
                      background: C ? `${s.green}08` : ""
                    },
                    children: [(0, a.jsx)("span", {
                      style: {
                        fontSize: 11,
                        color: C ? s.green : s.muted,
                        width: 16,
                        fontWeight: C ? 700 : 400
                      },
                      children: m + 1
                    }), B.isIPL ? (0, a.jsx)(lt, {
                      id: e,
                      size: 22
                    }) : (0, a.jsx)(Bo, {
                      id: k.id,
                      size: 22
                    }), (0, a.jsx)("span", {
                      style: {
                        flex: 1,
                        fontSize: 13,
                        fontWeight: B.isIPL ? 700 : 500,
                        color: B.isIPL ? r.color : s.text,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      },
                      children: B.isIPL ? `${B.name||B.short} \u2B50` : B.name || B.short
                    }), (0, a.jsxs)("span", {
                      style: {
                        fontSize: 12,
                        color: s.soft
                      },
                      children: [k.w, "W ", k.l, "L"]
                    }), (0, a.jsxs)("span", {
                      style: {
                        fontSize: 13,
                        fontWeight: 700,
                        color: C ? s.green : s.soft,
                        marginLeft: 4
                      },
                      children: [k.pts, "pts"]
                    })]
                  }, k.id)
                })
              }), [
                [
                  [z[0]], 1
                ],
                [
                  [z[1]], 2
                ],
                [
                  [z[2]], 3
                ]
              ].map(([m, B]) => {
                let [C, H] = m[0], $ = `${C}_${H}`, W = (n[T] || {})[$], Y = f(C), K = f(H), re = C === e || H === e || C === "IPL_CHAMP" || H === "IPL_CHAMP", V = !!W;
                return (0, a.jsxs)("div", {
                  style: {
                    borderTop: `1px solid ${s.border}`,
                    padding: "6px 0"
                  },
                  children: [(0, a.jsxs)("div", {
                    style: {
                      fontSize: 9,
                      letterSpacing: 1.5,
                      color: V ? s.faint : re ? s.green : s.muted,
                      fontWeight: 700,
                      marginBottom: 3
                    },
                    children: ["MATCH DAY ", B, re && !V ? " \xB7 YOUR MATCH" : ""]
                  }), (0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12
                    },
                    children: [(0, a.jsx)("span", {
                      style: {
                        color: W?.winner === C ? s.green : s.muted,
                        fontWeight: W?.winner === C ? 700 : 400,
                        flex: 1
                      },
                      children: Y.name || Y.short
                    }), (0, a.jsx)("span", {
                      style: {
                        color: s.faint,
                        fontSize: 10
                      },
                      children: "vs"
                    }), (0, a.jsx)("span", {
                      style: {
                        color: W?.winner === H ? s.green : s.muted,
                        fontWeight: W?.winner === H ? 700 : 400,
                        flex: 1,
                        textAlign: "right"
                      },
                      children: K.name || K.short
                    }), (0, a.jsx)("div", {
                      style: {
                        width: 90,
                        textAlign: "right"
                      },
                      children: W ? (0, a.jsx)("span", {
                        style: {
                          fontSize: 10,
                          color: s.soft
                        },
                        children: W.result && W.winner ? (f(W.winner)?.name || W.winner) + " \u2713" : W.result || "Result pending"
                      }) : re ? (0, a.jsx)("button", {
                        onClick: () => o && o(T, C, H, $),
                        style: {
                          background: `linear-gradient(135deg,${s.green},#059669)`,
                          border: "none",
                          borderRadius: 6,
                          color: "#fff",
                          padding: "3px 10px",
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: "pointer"
                        },
                        children: "\u25B6 Play"
                      }) : (0, a.jsx)("button", {
                        onClick: () => v(T, C, H, $),
                        style: {
                          background: `${s.blue}22`,
                          border: `1px solid ${s.blue}44`,
                          borderRadius: 6,
                          color: s.blue,
                          padding: "3px 8px",
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: "pointer"
                        },
                        children: "Sim"
                      })
                    })]
                  }), W?.mom && (0, a.jsxs)("div", {
                    style: {
                      fontSize: 10,
                      color: s.gold,
                      marginTop: 2
                    },
                    children: ["\u2B50 ", W.mom]
                  })]
                }, $)
              })]
            }, T)
          }), b && (0, a.jsxs)("div", {
            style: {
              ...y.cardGlow(s.gold),
              textAlign: "center",
              marginBottom: 12
            },
            children: [(0, a.jsx)("div", {
              style: {
                ...y.label,
                marginBottom: 6,
                color: s.gold
              },
              children: "SEMI-FINALISTS"
            }), (0, a.jsx)("div", {
              style: {
                display: "flex",
                justifyContent: "center",
                gap: 12,
                flexWrap: "wrap"
              },
              children: [...p, ...x].map(T => {
                let E = f(T.id);
                return (0, a.jsxs)("div", {
                  style: {
                    textAlign: "center"
                  },
                  children: [E.isIPL ? (0, a.jsx)(lt, {
                    id: e,
                    size: 36
                  }) : (0, a.jsx)(Bo, {
                    id: T.id,
                    size: 36
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 12,
                      color: E.isIPL ? r.color : s.text,
                      marginTop: 4,
                      fontWeight: 600
                    },
                    children: E.isIPL ? `${E.name||E.short} \u2B50` : E.name || E.short
                  })]
                }, T.id)
              })
            })]
          })
        ]
      }), b && (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},${s.goldDim})`, "#000"),
            fontSize: 16
          },
          onClick: () => i(p, x),
          children: "\u26A1 Proceed to Semi-Finals \u2192"
        })
      })]
    })
  }

  function vv({
    playerTeamId: e,
    clTeamsResolved: t,
    bracket: n,
    onUpdateBracket: l,
    onSeasonEnd: i,
    onPlayBracket: o
  }) {
    let r = M[e];

    function u(g) {
      return g ? g === e ? {
        ...r,
        id: e,
        isIPL: !0
      } : {
        ...t[g] || gt[g],
        id: g
      } : null
    }

    function d(g, h, v) {
      let A = u(h),
        w = u(v);
      if (!A || !w) return;
      let R = A.isIPL ? M[e].players : (t[h] || gt[h])?.players || [],
        b = w.isIPL ? M[e].players : (t[v] || gt[v])?.players || [],
        p = R.reduce((W, Y) => W + Math.max(Y.bat, Y.bowl) * Y.form, 0),
        x = b.reduce((W, Y) => W + Math.max(Y.bat, Y.bowl) * Y.form, 0),
        T = Math.random() < p / (p + x + .001) ? h : v,
        E = Math.floor(Math.random() * 30) + 5,
        z = Math.random() > .5,
        k = `${u(T).name||u(T).short} won by ${z?Math.floor(Math.random()*7)+2+" wkts":E+" runs"}`,
        m = (T === h ? R : b).filter(W => W && W.name),
        B = m.length ? [...m].sort((W, Y) => Math.max(Y.bat, Y.bowl) * Y.form - Math.max(W.bat, W.bowl) * W.form)[0]?.name : "",
        C = {
          ...n,
          [g]: {
            t1: h,
            t2: v,
            winner: T,
            result: k,
            mom: B
          }
        },
        H = g === "sf1" ? T : C.sf1?.winner,
        $=g==="sf2"?T:C.sf2?.winner;g!=="final"&&H&&$&&(C.final={
        t1: H,
        t2: $,
        winner: null,
        result: null,
        mom: null
      }), l(C)
    }
    let f = [{
        key: "sf1",
        label: "SEMI-FINAL 1",
        venue: "Group A Winner vs Group B Runner-up"
      }, {
        key: "sf2",
        label: "SEMI-FINAL 2",
        venue: "Group B Winner vs Group A Runner-up"
      }, {
        key: "final",
        label: "\u{1F3C6} INTERNATIONAL CHAMPIONS LEAGUE FINAL",
        venue: "Gujarat International Ground"
      }],
      c = n.final?.winner;
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsx)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${s.gold}22,#07090F)`,
          borderBottom: `1px solid ${s.gold}55`,
          flexShrink: 0
        },
        children: (0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: y.label,
              children: "\u{1F30D} INTERNATIONAL CHAMPIONS LEAGUE"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 18,
                fontWeight: 800,
                color: s.gold,
                marginTop: 1
              },
              children: "Knockouts"
            })]
          }), !c && (0, a.jsx)("button", {
            onClick: () => {
              let g = {
                ...n
              };

              function h(v, A, w) {
                if (!A || !w) return;
                let R = u(A),
                  b = u(w),
                  p = R.isIPL ? M[e].players : (t[A] || gt[A])?.players || [],
                  x = b.isIPL ? M[e].players : (t[w] || gt[w])?.players || [],
                  T = p.reduce(($, W) => $ + Math.max(W.bat, W.bowl) * W.form, 0),
                  E = x.reduce(($, W) => $ + Math.max(W.bat, W.bowl) * W.form, 0),
                  z = Math.random() < T / (T + E + .001) ? A : w,
                  k = Math.floor(Math.random() * 30) + 5,
                  m = Math.random() > .5,
                  B = `${u(z).name||u(z).short} won by ${m?Math.floor(Math.random()*7)+2+" wkts":k+" runs"}`,
                  C = (z === A ? p : x).filter($ => $ && $.name),
                  H = C.length ? [...C].sort(($, W) => Math.max(W.bat, W.bowl) * W.form - Math.max($.bat, $.bowl) * $.form)[0]?.name : "";
                return g = {
                  ...g,
                  [v]: {
                    t1: A,
                    t2: w,
                    winner: z,
                    result: B,
                    mom: H
                  }
                }, z
              }
              g.sf1?.t1 && !g.sf1?.winner && h("sf1", g.sf1.t1, g.sf1.t2), g.sf2?.t1 && !g.sf2?.winner && h("sf2", g.sf2.t1, g.sf2.t2), g.sf1?.winner && g.sf2?.winner && !g.final?.t1 && (g = {
                ...g,
                final: {
                  t1: g.sf1.winner,
                  t2: g.sf2.winner,
                  winner: null,
                  result: null
                }
              }), g.final?.t1 && g.final?.t2 && !g.final?.winner && h("final", g.final.t1, g.final.t2), l(g)
            },
            style: {
              background: `${s.gold}22`,
              border: `1px solid ${s.gold}55`,
              borderRadius: 9,
              color: s.gold,
              padding: "7px 12px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer"
            },
            children: "\u23E9 Sim All"
          })]
        })
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "14px 16px"
        },
        children: [f.map(({
          key: g,
          label: h,
          venue: v
        }) => {
          let A = n[g] || {},
            w = u(A.t1),
            R = u(A.t2),
            b = A.t1 && A.t2 && !A.winner;
          return (0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 12,
              border: `1.5px solid ${A.winner?s.gold+"44":s.border}`
            },
            children: [(0, a.jsx)("div", {
              style: {
                ...y.label,
                marginBottom: 8,
                color: g === "final" ? s.gold : s.blue
              },
              children: h
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted,
                marginBottom: 10
              },
              children: v
            }), w && R ? (0, a.jsx)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10
              },
              children: [w, R].map((p, x) => (0, a.jsxs)("div", {
                style: {
                  flex: 1,
                  textAlign: "center"
                },
                children: [p.isIPL ? (0, a.jsx)(lt, {
                  id: e,
                  size: 40,
                  ring: A.winner === e
                }) : (0, a.jsx)(Bo, {
                  id: p.id,
                  size: 40
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 14,
                    fontWeight: 700,
                    color: p.isIPL ? r.color : s.text
                  },
                  children: p.isIPL ? `${p.name||p.short} \u2B50` : p.name || p.short
                }), A.winner && (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    marginTop: 2,
                    color: A.winner === p.id || A.winner === e && p.isIPL ? s.green : s.red,
                    fontWeight: 600
                  },
                  children: A.winner === p.id || A.winner === e && p.isIPL ? "\u2713 Won" : "\u2717 Lost"
                })]
              }, x))
            }) : (0, a.jsx)("div", {
              style: {
                color: s.muted,
                fontSize: 12,
                textAlign: "center",
                padding: "8px 0"
              },
              children: "Awaiting SF results\u2026"
            }), A.result && (0, a.jsxs)("div", {
              style: {
                fontSize: 12,
                color: s.soft,
                textAlign: "center",
                marginTop: 8,
                borderTop: `1px solid ${s.border}`,
                paddingTop: 8
              },
              children: [A.result, A.mom && (0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: s.gold,
                  marginTop: 4
                },
                children: ["\u2B50 Man of the Match: ", A.mom]
              })]
            }), b && (() => {
              let p = u(A.t1),
                x = u(A.t2),
                T = A.t1 === e || A.t2 === e;
              return (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 8,
                  marginTop: 10
                },
                children: [T && (0, a.jsx)("button", {
                  onClick: () => {
                    let E = {
                      id: `cl_${g}`,
                      home: A.t1 === e ? e : A.t1 || "",
                      away: A.t2 === e ? e : A.t2 || "",
                      clMatch: !0,
                      clBracketKey: g
                    };
                    typeof o == "function" && o(E)
                  },
                  style: {
                    ...y.btn(`linear-gradient(135deg,${s.green},#059669)`, "#fff"),
                    flex: 1,
                    fontSize: 14
                  },
                  children: "\u25B6 Play Match"
                }), (0, a.jsx)("button", {
                  onClick: () => d(g, A.t1, A.t2),
                  style: {
                    ...y.btn(`linear-gradient(135deg,${s.blue},${s.blueDim})`, "#fff"),
                    flex: 1,
                    fontSize: 14
                  },
                  children: "\u26A1 Simulate"
                })]
              })
            })()]
          }, g)
        }), c && (() => {
          let g = n.final.winner,
            h = u(g),
            v = g === e;
          return (0, a.jsxs)("div", {
            style: {
              ...y.cardGlow(s.gold),
              textAlign: "center",
              marginBottom: 12
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 36,
                marginBottom: 8
              },
              children: "\u{1F3C6}"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 10,
                letterSpacing: 3,
                color: s.gold,
                fontWeight: 700,
                marginBottom: 4
              },
              children: "THE GREATEST COACH OF THE GENERATION"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                letterSpacing: 2,
                color: s.soft,
                marginBottom: 8
              },
              children: "INTERNATIONAL CHAMPIONS LEAGUE WINNER"
            }), (0, a.jsx)("div", {
              style: {
                display: "flex",
                justifyContent: "center",
                marginBottom: 8
              },
              children: v ? (0, a.jsx)(lt, {
                id: e,
                size: 54,
                ring: !0
              }) : (0, a.jsx)(Bo, {
                id: g,
                size: 54
              })
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 22,
                fontWeight: 800,
                color: v ? s.green : s.gold
              },
              children: h?.name || g
            }), v && (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 18,
                  color: s.gold,
                  marginTop: 10,
                  fontWeight: 800,
                  letterSpacing: .3
                },
                children: "\u{1F389} You did it. You are a legend."
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 13,
                  color: s.soft,
                  marginTop: 6,
                  lineHeight: 1.6
                },
                children: "2 T20L titles. 1 International Champions League. The greatest coaching career in the history of this franchise."
              })]
            })]
          })
        })()]
      }), c && (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},${s.goldDim})`, "#000"),
            fontSize: 16
          },
          onClick: () => i(n.final.winner),
          children: "\u{1F3C1} End International Champions League \u2192"
        })
      })]
    })
  }

  function bv({
    teamId: e,
    compact: t = !1,
    nameOverride: n
  }) {
    let l = M[e];
    if (!l || !l.coach) return null;
    let i = l.coach,
      o = i.rating >= 90 ? s.gold : i.rating >= 80 ? s.green : i.rating >= 70 ? s.blue : s.soft;
    return t ? (0, a.jsxs)("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      },
      children: [(0, a.jsx)("div", {
        style: {
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: `linear-gradient(135deg,${l.color}44,${s.card})`,
          border: `1px solid ${l.color}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 13,
          flexShrink: 0
        },
        children: "\u{1F468}\u200D\u{1F4BC}"
      }), (0, a.jsxs)("div", {
        children: [(0, a.jsx)("span", {
          style: {
            fontSize: 12,
            color: s.text,
            fontWeight: 600
          },
          children: n || i.name
        }), (0, a.jsx)("span", {
          style: {
            fontSize: 9,
            color: s.muted,
            marginLeft: 5
          },
          children: "REP"
        }), (0, a.jsx)("span", {
          style: {
            fontSize: 11,
            color: o,
            marginLeft: 3,
            fontWeight: 700
          },
          children: i.rating
        })]
      })]
    }) : (0, a.jsxs)("div", {
      style: {
        ...y.cardGlow(l.color),
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        gap: 12
      },
      children: [(0, a.jsx)("div", {
        style: {
          width: 44,
          height: 44,
          borderRadius: 12,
          background: `linear-gradient(135deg,${l.color}33,${s.card})`,
          border: `1px solid ${l.color}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          flexShrink: 0
        },
        children: "\u{1F468}\u200D\u{1F4BC}"
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          minWidth: 0
        },
        children: [(0, a.jsx)("div", {
          style: y.label,
          children: "Head Coach"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 15,
            fontWeight: 700,
            color: s.text,
            marginTop: 2
          },
          children: n || i.name
        }), (0, a.jsxs)("div", {
          style: {
            fontSize: 11,
            color: s.muted,
            marginTop: 1
          },
          children: [i.nationality, " \xB7 ", i.style]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          textAlign: "center",
          flexShrink: 0
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 22,
            fontWeight: 800,
            color: o,
            lineHeight: 1
          },
          children: i.rating
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 9,
            color: s.muted,
            letterSpacing: 1
          },
          children: "REPUTATION"
        })]
      })]
    })
  }

  function Dl(e) {
    let t = {
      WKB: s.gold,
      WK: s.gold,
      BAT: s.blue,
      AR: s.green,
      BOWL: s.red
    } [e] || s.muted;
    return (0, a.jsx)("span", {
      style: y.tag(t),
      children: e
    })
  }
  var Sv = yr;

  function xv(e) {
    return e.role === "BOWL" || e.bowl >= 50 ? Sv.has(e.name) ? "Spin" : "Pace" : null
  }

  function cd(e) {
    let t = xv(e);
    if (e.role === "WKB") return "Keeper-Batter";
    if (e.role === "WK") return "Wicketkeeper";
    if (e.role === "BAT") return "Batter";
    if (e.role === "AR") {
      let n = e.bowl >= e.bat ? "Bowling all-rounder" : "Batting all-rounder";
      return t ? `${n} \xB7 ${t}` : n
    }
    return e.role === "BOWL" ? t ? `${t} bowler` : "Bowler" : e.role
  }

  function sr({
    size: e = 1,
    glow: t = !1
  }) {
    let n = e;
    return (0, a.jsxs)("div", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        filter: t ? `drop-shadow(0 0 ${12*n}px #F5A62388)` : void 0
      },
      children: [(0, a.jsx)("div", {
        style: {
          width: 24 * n,
          height: 6 * n,
          borderRadius: `${3*n}px ${3*n}px 0 0`,
          background: "linear-gradient(135deg,#FFD700,#E8870A)",
          boxShadow: `0 0 ${8*n}px #F5A62366`
        }
      }), (0, a.jsxs)("div", {
        style: {
          width: 34 * n,
          height: 28 * n,
          background: "linear-gradient(160deg,#FFD700 0%,#F5A623 40%,#B8620A 100%)",
          borderRadius: `${2*n}px ${2*n}px ${5*n}px ${5*n}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: `inset -${4*n}px 0 ${8*n}px rgba(0,0,0,.3),inset ${2*n}px 0 ${4*n}px rgba(255,255,255,.2)`
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 10 * n,
            lineHeight: 1
          },
          children: "\u{1F3CF}"
        }), (0, a.jsx)("div", {
          style: {
            position: "absolute",
            left: -8 * n,
            top: 6 * n,
            width: 8 * n,
            height: 14 * n,
            borderRadius: `${4*n}px 0 0 ${4*n}px`,
            border: `${2.5*n}px solid #D4A017`,
            borderRight: "none",
            background: "transparent"
          }
        }), (0, a.jsx)("div", {
          style: {
            position: "absolute",
            right: -8 * n,
            top: 6 * n,
            width: 8 * n,
            height: 14 * n,
            borderRadius: `0 ${4*n}px ${4*n}px 0`,
            border: `${2.5*n}px solid #D4A017`,
            borderLeft: "none",
            background: "transparent"
          }
        })]
      }), (0, a.jsx)("div", {
        style: {
          width: 6 * n,
          height: 14 * n,
          background: "linear-gradient(180deg,#D4A017,#8B5E03)"
        }
      }), (0, a.jsx)("div", {
        style: {
          width: 32 * n,
          height: 6 * n,
          background: "linear-gradient(135deg,#D4A017,#7A4F00)",
          borderRadius: `0 0 ${3*n}px ${3*n}px`
        }
      })]
    })
  }

  function rr({
    size: e = 1,
    glow: t = !1
  }) {
    let n = e;
    return (0, a.jsxs)("div", {
      style: {
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        filter: t ? `drop-shadow(0 0 ${16*n}px #4F8EF788) drop-shadow(0 0 ${28*n}px #9B59B644)` : void 0
      },
      children: [(0, a.jsx)("div", {
        style: {
          display: "flex",
          gap: 3 * n,
          marginBottom: 2 * n,
          justifyContent: "center"
        },
        children: ["\u2B50", "\u{1F31F}", "\u2B50"].map((l, i) => (0, a.jsx)("span", {
          style: {
            fontSize: 7 * n
          },
          children: l
        }, i))
      }), (0, a.jsxs)("div", {
        style: {
          width: 16 * n,
          height: 16 * n,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%,#7EC8E3,#0057A8)",
          border: `${1.5*n}px solid #4F8EF7`,
          marginBottom: -2 * n,
          position: "relative",
          zIndex: 1,
          boxShadow: `0 0 ${8*n}px #4F8EF766`
        },
        children: [(0, a.jsx)("div", {
          style: {
            position: "absolute",
            top: "30%",
            left: 0,
            right: 0,
            height: 1.5 * n,
            background: "rgba(255,255,255,.3)",
            borderRadius: 1
          }
        }), (0, a.jsx)("div", {
          style: {
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "40%",
            width: 1.5 * n,
            background: "rgba(255,255,255,.2)",
            borderRadius: 1
          }
        })]
      }), (0, a.jsxs)("div", {
        style: {
          width: 44 * n,
          height: 36 * n,
          background: "linear-gradient(160deg,#C0C0C0 0%,#8892B0 30%,#4F8EF7 60%,#2E4A9B 100%)",
          borderRadius: `${2*n}px ${2*n}px ${6*n}px ${6*n}px`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          boxShadow: `inset -${5*n}px 0 ${10*n}px rgba(0,0,0,.4),inset ${3*n}px 0 ${6*n}px rgba(255,255,255,.25),0 ${4*n}px ${16*n}px #4F8EF744`
        },
        children: [(0, a.jsx)("div", {
          style: {
            position: "absolute",
            top: 6 * n,
            left: 4 * n,
            right: 4 * n,
            height: 1.5 * n,
            background: "linear-gradient(90deg,transparent,rgba(255,255,255,.4),transparent)"
          }
        }), (0, a.jsx)("div", {
          style: {
            position: "absolute",
            bottom: 8 * n,
            left: 4 * n,
            right: 4 * n,
            height: 1.5 * n,
            background: "linear-gradient(90deg,transparent,rgba(255,255,255,.3),transparent)"
          }
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 13 * n,
            lineHeight: 1
          },
          children: "\u{1F30D}"
        }), (0, a.jsx)("div", {
          style: {
            position: "absolute",
            left: -11 * n,
            top: 8 * n,
            width: 11 * n,
            height: 18 * n,
            borderRadius: `${5*n}px 0 0 ${5*n}px`,
            border: `${3*n}px solid #6B88C0`,
            borderRight: "none",
            background: "transparent"
          }
        }), (0, a.jsx)("div", {
          style: {
            position: "absolute",
            right: -11 * n,
            top: 8 * n,
            width: 11 * n,
            height: 18 * n,
            borderRadius: `0 ${5*n}px ${5*n}px 0`,
            border: `${3*n}px solid #6B88C0`,
            borderLeft: "none",
            background: "transparent"
          }
        })]
      }), (0, a.jsx)("div", {
        style: {
          width: 34 * n,
          height: 8 * n,
          background: "linear-gradient(180deg,#8892B0,#4A5568)"
        }
      }), (0, a.jsx)("div", {
        style: {
          width: 44 * n,
          height: 6 * n,
          background: "linear-gradient(180deg,#6B7280,#374151)",
          borderRadius: `0 0 ${2*n}px ${2*n}px`
        }
      })]
    })
  }

  function Av({
    onNext: e
  }) {
    let [t, n] = (0, D.useState)(0), [l, i] = (0, D.useState)(0);
    (0, D.useEffect)(() => {
      setTimeout(() => i(1), 60)
    }, []);
    let o = () => {
      let [r, u] = (0, D.useState)(null), d = [{
        id: "real",
        icon: "\u{1F3DF}\uFE0F",
        color: "#F5A623",
        label: "Real Squads",
        tagline: "Jump straight in",
        flow: ["Pick your city franchise", "Review current squad", "Set your XI", "70-match tournament \u2014 your team plays 14 fixtures", "Playoffs (QF1 \u2192 Eliminator \u2192 QF2 \u2192 Final) \u2192 T20L Champion"],
        detail: "Your squad is pre-built from real 2026 rosters. Focus on tactics, match decisions, and the race for the trophy. Best for first-timers."
      }, {
        id: "auction",
        icon: "\u{1F528}",
        color: "#4F8EF7",
        label: "Mega Auction",
        tagline: "Build from scratch",
        flow: ["All 180 players go under the hammer", "\u20B9120 Cr purse each \u2014 10 teams bidding", "You vs 9 AI personas (Gal\xE1cticos, Bargain, Need-Driven\u2026)", "Build your dream XI from your squad", "Take it through the full T20L season"],
        detail: "The complete coach experience. Every squad decision is yours. Categories: Batsmen \u2192 Fast Bowlers \u2192 Spinners \u2192 All-Rounders \u2192 Keepers."
      }], f = [{
        label: "S1",
        sub: "Season 1",
        desc: "70 league matches (your team: 14) \u2192 4 Playoffs \u2192 T20L Final",
        col: s.blue
      }, {
        label: "S2",
        sub: "Season 2",
        desc: "Retentions \u2192 Auction \u2192 Season \u2192 Playoffs \u2192 T20L",
        col: s.gold
      }, {
        label: "S3",
        sub: "Season 3",
        desc: "Retentions \u2192 Auction \u2192 Season \u2192 Playoffs \u2192 T20L",
        col: s.green
      }, {
        label: "\u{1F30D}",
        sub: "ICL",
        desc: "Win 2/3 T20Ls to qualify. 8 leagues. The ultimate prize.",
        col: "#A855F7"
      }];
      return (0, a.jsxs)("div", {
        style: {
          height: "100dvh",
          display: "flex",
          flexDirection: "column",
          background: s.bg,
          overflowY: "auto"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            padding: "16px 18px 12px",
            borderBottom: `1px solid ${s.border}`,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          },
          children: [(0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 10,
                letterSpacing: 3,
                color: s.muted,
                fontWeight: 700
              },
              children: "LEAGUE CRICKET BOSS"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 17,
                fontWeight: 800,
                color: s.gold,
                marginTop: 2
              },
              children: "How to Play"
            })]
          }), (0, a.jsx)("button", {
            onClick: () => n(0),
            style: {
              background: `${s.gold}22`,
              border: `1px solid ${s.gold}55`,
              borderRadius: 8,
              color: s.gold,
              padding: "6px 12px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer"
            },
            children: "\u2190 Back"
          })]
        }), (0, a.jsxs)("div", {
          style: {
            flex: 1,
            padding: "14px 16px",
            overflowY: "auto"
          },
          children: [(0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 14,
              background: `linear-gradient(135deg,#0A1030,${s.card})`
            },
            children: [(0, a.jsx)("div", {
              style: {
                ...y.label,
                marginBottom: 12,
                color: s.gold
              },
              children: "THE 3-SEASON ARC \u2014 YOUR JOURNEY TO GREATNESS"
            }), (0, a.jsx)("div", {
              style: {
                display: "flex",
                alignItems: "stretch",
                gap: 0
              },
              children: f.map((c, g) => (0, a.jsxs)("div", {
                style: {
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  position: "relative"
                },
                children: [g < f.length - 1 && (0, a.jsx)("div", {
                  style: {
                    position: "absolute",
                    top: 24,
                    left: "50%",
                    right: "-50%",
                    height: 2,
                    background: `linear-gradient(90deg,${c.col}88,${f[g+1].col}88)`,
                    zIndex: 0
                  }
                }), (0, a.jsx)("div", {
                  style: {
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: `radial-gradient(circle at 35% 35%,${c.col}CC,${c.col}44)`,
                    border: `2px solid ${c.col}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: g === 3 ? 20 : 13,
                    fontWeight: 800,
                    color: "#fff",
                    zIndex: 1,
                    boxShadow: `0 0 16px ${c.col}44`,
                    position: "relative"
                  },
                  children: c.label
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 10,
                    fontWeight: 700,
                    color: c.col,
                    marginTop: 6,
                    letterSpacing: .5
                  },
                  children: c.sub
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 10,
                    color: s.muted,
                    textAlign: "center",
                    marginTop: 3,
                    lineHeight: 1.4,
                    padding: "0 2px"
                  },
                  children: c.desc
                })]
              }, g))
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginTop: 16,
                padding: "12px 14px",
                background: "#0A0820",
                borderRadius: 12,
                border: "1px solid #A855F744"
              },
              children: [(0, a.jsx)(rr, {
                size: 1.2,
                glow: !0
              }), (0, a.jsxs)("div", {
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#A855F7"
                  },
                  children: "Win 2 T20Ls \u2192 International Champions League"
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted,
                    marginTop: 4,
                    lineHeight: 1.5
                  },
                  children: "8 league champions. One tournament. Gujarat International Ground. Become the greatest coach of your generation."
                })]
              })]
            })]
          }), (0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 10
            },
            children: "CHOOSE YOUR MODE"
          }), d.map(c => (0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 10,
              border: `1.5px solid ${r===c.id?c.color+"88":s.border}`,
              background: r === c.id ? `linear-gradient(135deg,${c.color}0E,${s.card})` : `linear-gradient(145deg,${s.cardHi},${s.card})`,
              cursor: "pointer",
              transition: "all .2s"
            },
            onClick: () => u(r === c.id ? null : c.id),
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 8
              },
              children: [(0, a.jsx)("div", {
                style: {
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: `${c.color}22`,
                  border: `1.5px solid ${c.color}55`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  flexShrink: 0
                },
                children: c.icon
              }), (0, a.jsxs)("div", {
                style: {
                  flex: 1
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 16,
                    fontWeight: 800,
                    color: c.color
                  },
                  children: c.label
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 12,
                    color: s.muted,
                    marginTop: 1
                  },
                  children: c.tagline
                })]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 18,
                  color: r === c.id ? c.color : s.muted,
                  transition: "transform .2s",
                  transform: r === c.id ? "rotate(90deg)" : "none"
                },
                children: "\u203A"
              })]
            }), r === c.id && (0, a.jsx)("div", {
              children: (0, a.jsxs)("div", {
                style: {
                  borderTop: `1px solid ${s.border}`,
                  paddingTop: 10,
                  marginBottom: 10
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.soft,
                    lineHeight: 1.7,
                    marginBottom: 10
                  },
                  children: c.detail
                }), (0, a.jsx)("div", {
                  style: {
                    ...y.label,
                    marginBottom: 6,
                    fontSize: 9
                  },
                  children: "HOW IT WORKS"
                }), c.flow.map((g, h) => (0, a.jsxs)("div", {
                  style: {
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 8,
                    marginBottom: 6
                  },
                  children: [(0, a.jsx)("div", {
                    style: {
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: `${c.color}22`,
                      border: `1px solid ${c.color}66`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      fontWeight: 700,
                      color: c.color,
                      flexShrink: 0,
                      marginTop: 1
                    },
                    children: h + 1
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 12,
                      color: s.soft,
                      lineHeight: 1.5,
                      paddingTop: 2
                    },
                    children: g
                  })]
                }, h))]
              })
            })]
          }, c.id)), (0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 14,
              background: "linear-gradient(135deg,#080510,#0C0A1A)"
            },
            children: [(0, a.jsx)("div", {
              style: {
                ...y.label,
                marginBottom: 16,
                color: s.gold
              },
              children: "THE PRIZES"
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-around",
                alignItems: "flex-end",
                marginBottom: 16
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  textAlign: "center"
                },
                children: [(0, a.jsx)(sr, {
                  size: 1.6,
                  glow: !0
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: s.gold,
                    marginTop: 10
                  },
                  children: "T20L Trophy"
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 10,
                    color: s.muted,
                    marginTop: 2
                  },
                  children: "Win 2 to qualify"
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 9,
                    color: s.muted
                  },
                  children: "for the ICL"
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  textAlign: "center"
                },
                children: [(0, a.jsx)(rr, {
                  size: 1.8,
                  glow: !0
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#A855F7",
                    marginTop: 10
                  },
                  children: "ICL Trophy"
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 10,
                    color: s.muted,
                    marginTop: 2
                  },
                  children: "The ultimate prize"
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 9,
                    color: s.muted
                  },
                  children: "in world cricket"
                })]
              })]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 14
            },
            children: [(0, a.jsx)("div", {
              style: {
                ...y.label,
                marginBottom: 10
              },
              children: "KEY RULES TO KNOW"
            }), [{
              icon: "\u{1F4B0}",
              t: "\u20B9120 Cr purse",
              d: "Your budget for the auction. Use it wisely \u2014 you can't spend what you don't have."
            }, {
              icon: "\u2708\uFE0F",
              t: "Max 4 overseas players",
              d: "Up to 8 overseas in squad, but only 4 in the playing XI at any time."
            }, {
              icon: "\u26A1",
              t: "Impact Player",
              d: "Each team gets one substitution per match. Introduce an extra batter or bowler at a key moment."
            }, {
              icon: "\u{1F3C5}",
              t: "T20L Retention",
              d: "Before each new auction, keep up to 6 players from your squad at fixed slab prices (\u20B918Cr, \u20B914Cr, \u20B911Cr\u2026)."
            }, {
              icon: "\u{1F30D}",
              t: "ICL Qualification",
              d: "Win the T20 League in at least 2 of your 3 seasons. Then face the world at the International Champions League."
            }, {
              icon: "\u{1F9E0}",
              t: "Coach Points",
              d: "Every season earns you points based on results. Cumulative tally over 3 seasons decides your legacy."
            }].map((c, g) => (0, a.jsxs)("div", {
              style: {
                display: "flex",
                gap: 10,
                padding: "8px 0",
                borderBottom: g < 5 ? `1px solid ${s.border}` : ""
              },
              children: [(0, a.jsx)("span", {
                style: {
                  fontSize: 18,
                  flexShrink: 0,
                  marginTop: 2
                },
                children: c.icon
              }), (0, a.jsxs)("div", {
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: s.text,
                    marginBottom: 2
                  },
                  children: c.t
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted,
                    lineHeight: 1.5
                  },
                  children: c.d
                })]
              })]
            }, g))]
          })]
        })]
      })
    };
    return t === 1 ? (0, a.jsx)(o, {}) : (0, a.jsxs)("div", {
      style: {
        ...y.app,
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        transition: "opacity .6s",
        opacity: l,
        background: `radial-gradient(ellipse at 50% 100%,#0D1540 0%,${s.bg} 55%)`
      },
      children: [(0, a.jsxs)("div", {
        style: {
          background: "linear-gradient(180deg,#030508,transparent)",
          padding: "10px 18px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 9,
            letterSpacing: 2.5,
            color: s.muted,
            fontWeight: 700
          },
          children: "T20 LEAGUE 2026"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 9,
            color: s.faint,
            letterSpacing: 1
          },
          children: wy
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px",
          textAlign: "center"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            gap: 32,
            marginBottom: 32,
            position: "relative"
          },
          children: [(0, a.jsx)("div", {
            style: {
              position: "absolute",
              inset: -20,
              background: "radial-gradient(ellipse at 50% 80%,#F5A62318 0%,transparent 60%)",
              pointerEvents: "none"
            }
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0
            },
            children: [(0, a.jsx)(sr, {
              size: 1.4,
              glow: !0
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 9,
                letterSpacing: 1.5,
                color: s.gold,
                marginTop: 8,
                fontWeight: 700,
                opacity: .7
              },
              children: "T20L"
            })]
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0
            },
            children: [(0, a.jsx)(rr, {
              size: 1.9,
              glow: !0
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 9,
                letterSpacing: 1.5,
                color: "#A855F7",
                marginTop: 8,
                fontWeight: 700,
                opacity: .7
              },
              children: "ICL"
            })]
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0
            },
            children: [(0, a.jsx)(sr, {
              size: 1.4,
              glow: !0
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 9,
                letterSpacing: 1.5,
                color: s.gold,
                marginTop: 8,
                fontWeight: 700,
                opacity: .7
              },
              children: "T20L"
            })]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            fontSize: 46,
            fontWeight: 800,
            lineHeight: .92,
            letterSpacing: -1.5,
            marginBottom: 10,
            background: `linear-gradient(160deg,${s.gold} 0%,#FF9A00 45%,${s.gold} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          },
          children: ["LEAGUE", (0, a.jsx)("br", {}), "CRICKET", (0, a.jsx)("br", {}), "BOSS"]
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 12,
            letterSpacing: 2,
            color: s.muted,
            fontWeight: 700,
            marginBottom: 6
          },
          children: "WIN 2 T20Ls \xB7 CONQUER THE WORLD"
        }), (0, a.jsxs)("div", {
          style: {
            fontSize: 11,
            color: s.faint,
            marginBottom: 36,
            lineHeight: 1.6
          },
          children: ["3 seasons \xB7 Fictional squads \xB7 Interactive matches", (0, a.jsx)("br", {}), "Coach Points \xB7 International Champions League"]
        }), (0, a.jsx)("div", {
          style: {
            color: s.gold,
            fontSize: 10,
            letterSpacing: 1,
            marginBottom: 14
          },
          children: "BUILD 2026-12-27-F \xB7 Champions League saves itself"
        }), (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},#E8870A)`, "#000"),
            maxWidth: 340,
            fontSize: 17,
            letterSpacing: .6,
            boxShadow: `0 8px 28px ${s.gold}44,0 2px 8px rgba(0,0,0,.6)`,
            marginBottom: 12
          },
          onClick: e,
          children: "\u{1F3CF} START SEASON"
        }), (0, a.jsx)("button", {
          style: {
            background: "none",
            border: `1px solid ${s.border}`,
            borderRadius: 12,
            color: s.soft,
            fontSize: 13,
            cursor: "pointer",
            padding: "10px 24px",
            fontFamily: "inherit",
            width: "100%",
            maxWidth: 340
          },
          onClick: () => n(1),
          children: "\u{1F4CB} How to Play \xB7 Game Flow"
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 0 20px",
          textAlign: "center"
        },
        children: (0, a.jsx)("div", {
          style: {
            fontSize: 10,
            color: s.faint,
            letterSpacing: 1
          },
          children: "\xA9 2026 Sunil Shenoy \xB7 All rights reserved"
        })
      })]
    })
  }
  var di = {
    MUM: {
      title: "The Director of Cricket",
      name: "The Management",
      style: "corporate",
      gender: "neutral",
      thumb: "\u{1F535}"
    },
    CHN: {
      title: "The Chairman",
      name: "The Chairman",
      style: "patriarch",
      gender: "male",
      thumb: "\u{1F49B}"
    },
    BNG: {
      title: "The President",
      name: "The President",
      style: "desperate",
      gender: "male",
      thumb: "\u2764\uFE0F"
    },
    GJ: {
      title: "The Principal Owner",
      name: "The Principal Owner",
      style: "builder",
      gender: "neutral",
      thumb: "\u26AB"
    },
    KOL: {
      title: "The Owner",
      name: "The Owner",
      style: "showman",
      gender: "male",
      thumb: "\u{1F49C}"
    },
    DEL: {
      title: "The Board",
      name: "The Board",
      style: "corporate",
      gender: "neutral",
      thumb: "\u{1F535}"
    },
    LKO: {
      title: "The Chairperson",
      name: "The Chairperson",
      style: "ambitious",
      gender: "neutral",
      thumb: "\u{1F338}"
    },
    PJB: {
      title: "The Co-owners",
      name: "The Co-owners",
      style: "desperate",
      gender: "neutral",
      thumb: "\u2764\uFE0F"
    },
    RJN: {
      title: "The Ownership Group",
      name: "The Ownership Group",
      style: "romantic",
      gender: "neutral",
      thumb: "\u{1F535}"
    },
    HYD: {
      title: "The Management Committee",
      name: "The Committee",
      style: "builder",
      gender: "neutral",
      thumb: "\u{1F9E1}"
    }
  };

  function Ly(e, t, n, l, i, o) {
    let r = di[e] || di.DC,
      u = t || 1,
      d = M[e],
      f = d?.name || e,
      c = d?.short || e,
      g = "neutral";
    i ? g = "celebratory" : u > 1 && !l ? g = u === 3 ? "cold" : "urgent" : u > 1 && l && (g = "warm");
    let h = {
        corporate: {
          year1: {
            opening: "Welcome, Coach. We don't do sentiment here \u2014 we do results.",
            body: `${f} has the resources, the squad depth, and the infrastructure to compete for the title. We expect you to use them. The minimum bar is a playoff qualification. Anything below that will be reviewed.`,
            closing: "We back our coaches fully \u2014 as long as the numbers stack up. Good luck.",
            tone: "neutral"
          },
          year2_good: {
            opening: "The board has noted last season's performance with approval.",
            body: "You've built trust. Now we expect you to build on it. A playoff finish is no longer a target \u2014 it is the floor. The title is the ceiling. The squad you build at auction must reflect that ambition.",
            closing: "Keep the standards high. We're watching.",
            tone: "warm"
          },
          year2_bad: {
            opening: "Coach, the board met last week. The conversation was not comfortable.",
            body: `Missing the playoffs is not something ${f} budgets for. We have invested heavily in this squad and in your vision. We need to see that investment reflected on the points table. This season is critical.`,
            closing: "We are not in the habit of making the same mistake twice.",
            tone: "urgent"
          },
          year3_good: {
            opening: "Two seasons in, the board is satisfied \u2014 but satisfaction is not celebration.",
            body: "You have one final season on this contract. The expectation is simple: a title or a final. We do not hand out extensions for near-misses.",
            closing: "Deliver, and this is just the beginning of a longer conversation.",
            tone: "neutral"
          },
          year3_bad: {
            opening: "Coach, I will be direct. This is your last season on this contract.",
            body: "The numbers have not justified the faith we placed in you. We need the playoffs at minimum \u2014 a title would be transformative. Without either, we will be forced to make changes going into the next cycle.",
            closing: "Go into that auction room and build something worthy. Are you ready?",
            tone: "cold"
          }
        },
        patriarch: {
          year1: {
            opening: `Coach, welcome to ${f}. We do things differently here.`,
            body: `This is a family. The players know that. The fans know that. We expect you to learn that too. ${f} has won ${o} title${o!==1?"s":""} because we never panic, never rebuild needlessly, and never stop believing. That philosophy is not optional \u2014 it is the job.`,
            closing: "Win with grace. The rest will follow.",
            tone: "warm"
          },
          year2_good: {
            opening: `I told the board at the start of last season that you understood ${f}'s way. You proved me right.`,
            body: "This year the expectation is the same \u2014 calm, consistent, clinical. No heroics needed. Build a squad that respects the jersey. Now make them champions.",
            closing: "I back you completely. Don't make me regret it.",
            tone: "warm"
          },
          year2_bad: {
            opening: "I won't pretend last season was acceptable. It wasn't.",
            body: `${f} does not miss playoffs. Not in our culture, not with our resources, not with our history. Something broke last year. I need you to find it and fix it before the first ball is bowled.`,
            closing: "I still believe in you. But even my patience has limits.",
            tone: "urgent"
          },
          year3_good: {
            opening: "Two strong seasons. The board is pleased, and so am I.",
            body: `One last push. ${f} deserves another title \u2014 the fans deserve it, the players deserve it. Go get it.`,
            closing: "Make it count, Coach.",
            tone: "celebratory"
          },
          year3_bad: {
            opening: "We need to talk honestly, coach to chairman.",
            body: `This is the final year of your contract, and the position is not comfortable. ${f} has a legacy that demands playoffs every season. We haven't had that from you yet. I need it this year.`,
            closing: "Prove the doubters wrong. Including me.",
            tone: "cold"
          }
        },
        desperate: {
          year1: {
            opening: "This. Is. The. Year.",
            body: `I know every coach hears that. But I mean it differently. ${f} has come so close so many times. Build the squad right this time. Get the stars in. The fans have waited long enough. We are not here to compete \u2014 we are here to win.`,
            closing: "Don't let us down. We believe in you completely.",
            tone: "urgent"
          },
          year2_good: {
            opening: "Last season gave us hope. Real hope. Not the hollow kind.",
            body: "Now we need to convert that hope. The playoff run showed what this team is capable of. This season, good is not good enough. We go all the way or we go home.",
            closing: "The fans are with you. The board is with you. Go.",
            tone: "warm"
          },
          year2_bad: {
            opening: "I told the board you were the right person. Please don't make me wrong.",
            body: "Missing the playoffs was painful. More painful than I can express in a professional setting. We have the players \u2014 if you pick them right. Something needs to change. Tactically, mentally, something. Start in that auction room.",
            closing: `We're running out of seasons to say "next year."`,
            tone: "urgent"
          },
          year3_good: {
            opening: "Two seasons of progress. The tide is turning.",
            body: "This is your contract year. This is our window. We have the players, we have momentum, and we have a fanbase that has been waiting their entire lives for this. Don't let the moment pass.",
            closing: "Win it for them. Win it for us.",
            tone: "celebratory"
          },
          year3_bad: {
            opening: "I'm going to be brutally honest because we have no time for anything else.",
            body: "Two seasons without a playoff finish is a crisis. I have defended you to people who wanted you gone after year one. That goodwill has been spent. This season, playoff minimum \u2014 title preferred. There is no middle ground.",
            closing: "This is not a threat. This is a reality.",
            tone: "cold"
          }
        },
        showman: {
          year1: {
            opening: "My friend, welcome to the greatest show in cricket.",
            body: `${f} is not just a team \u2014 it is an emotion. Forty million fans don't just watch us play, they feel every ball. When we win, they win. When we lose, I feel it personally. We've won three titles and every time it felt like the first time. I want that feeling again.`,
            closing: "Make them believe. Make me believe. Let's go make history.",
            tone: "warm"
          },
          year2_good: {
            opening: "Last season you gave the fans something to cheer about. I was cheering too.",
            body: `Now I want them on their feet for the entire tournament. ${f} wins with style, with passion, with heart. More of that this year. More of everything.`,
            closing: "Dream big, coach. We dream big here.",
            tone: "celebratory"
          },
          year2_bad: {
            opening: "I have to be honest \u2014 last season broke my heart a little.",
            body: `Not because we didn't win \u2014 we've lost before. But because we didn't fight the way ${f} teams fight. I need that hunger back. Every player, every match, every ball. That is what this franchise stands for.`,
            closing: "Bring the fire back. The rest will take care of itself.",
            tone: "urgent"
          },
          year3_good: {
            opening: "Two seasons. One more to write the story the right way.",
            body: "A third title would make you a legend at this club. Alongside the players, alongside the coaches who came before. That is what I am offering you \u2014 a place in this club's history.",
            closing: "Go earn it.",
            tone: "celebratory"
          },
          year3_bad: {
            opening: "My friend, I say this with genuine affection \u2014 this has to be different.",
            body: "I have believed in you, I have backed you publicly and privately. But two seasons without a playoff finish is something I cannot defend to forty million people. This year, we fight for glory \u2014 or we part as friends who gave it our best shot.",
            closing: "Either way, I respect you. But I need this.",
            tone: "cold"
          }
        },
        builder: {
          year1: {
            opening: "Coach, we don't believe in shortcuts here.",
            body: `${f} was built on process \u2014 squad depth, system cricket, marginal gains. That philosophy won us a title and it will win us more. We don't want flash. We want consistency, discipline, and a team that peaks in May. Build the system, and results will follow.`,
            closing: "We're patient people. But we expect the process to show.",
            tone: "neutral"
          },
          year2_good: {
            opening: "The process is working. That's all we needed to see.",
            body: "Last season confirmed that the system you've built is sound. Now let's sharpen it. We want to see the team playing their best cricket in the knockouts, not just the league stage.",
            closing: "Build on it. Don't change what works.",
            tone: "warm"
          },
          year2_bad: {
            opening: "Let's look at the data from last season without sentiment.",
            body: "The system broke down at key moments. Whether that's selection, tactics, or preparation \u2014 something needs to be reviewed. We trust your process, but a process that doesn't produce results needs to evolve.",
            closing: "Fix it before the tournament starts, not during it.",
            tone: "urgent"
          },
          year3_good: {
            opening: "Two seasons of solid results. The foundation is strong.",
            body: "This is the season to build the penthouse. Playoffs are expected. A title run is the goal. Build on the experience you've accumulated \u2014 use it wisely in the auction.",
            closing: "Peak when it matters most.",
            tone: "neutral"
          },
          year3_bad: {
            opening: "At the end of this season, we review everything.",
            body: "Two cycles without playoffs is a structural problem, not a luck problem. We need a top-four finish as the minimum outcome. If the process still isn't delivering by May, we will need to reconsider the process.",
            closing: "Results matter. They always do.",
            tone: "cold"
          }
        },
        ambitious: {
          year1: {
            opening: "Coach, we are a young franchise with old ambitions.",
            body: `${f} was built to be a title contender fast. We don't have decades of legacy \u2014 we have resources, hunger, and no ceiling. Every player on this squad was selected to win, not to participate. We want playoffs minimum, a title as the dream.`,
            closing: "Show this league that new blood can win it all.",
            tone: "neutral"
          },
          year2_good: {
            opening: "Last season proved we belong at the top table.",
            body: "The league noticed us. The other coaches are preparing differently because of how we played. That's the reputation we want \u2014 dangerous, ambitious, relentless. More of that this year. Turn respect into trophies.",
            closing: "We're just getting started.",
            tone: "warm"
          },
          year2_bad: {
            opening: "We haven't broken through yet. That changes this season.",
            body: "Last season showed the potential is there. Something in execution fell short. Fix it in how you build the squad and how you deploy them. We did not build this franchise to be a mid-table side.",
            closing: "Prove that last season was the anomaly, not the norm.",
            tone: "urgent"
          },
          year3_good: {
            opening: "Two seasons of growing pains and growing results.",
            body: `Contract year. Title window. Build the right squad and show the league that ${f} is not just ambitious, we're ready.`,
            closing: "Go win it.",
            tone: "celebratory"
          },
          year3_bad: {
            opening: "We need to have a difficult conversation.",
            body: "We have invested heavily. Results have not matched investment. A top-four finish is not optional this season \u2014 it is the minimum condition for a contract renewal conversation. I say that with respect and with urgency.",
            closing: "The window is open. Step through it.",
            tone: "cold"
          }
        },
        romantic: {
          year1: {
            opening: "Coach, welcome to the franchise that never stopped believing.",
            body: `${f} was born as underdogs and we have worn that badge proudly. We don't have the biggest budgets or the flashiest names, but we have a way of playing cricket that is worth watching. Be bold, be imaginative, give young players a chance \u2014 and win while doing it.`,
            closing: "Play beautiful cricket. The trophies will come if you do.",
            tone: "warm"
          },
          year2_good: {
            opening: `Last season reminded everyone what ${f} cricket looks like at its best.`,
            body: "Brave selections, exciting cricket, results when it mattered. That is our identity. Protect it and build on it. The fans didn't just watch \u2014 they were proud. Give them more of that.",
            closing: "We trust you with our brand of cricket. Don't lose it.",
            tone: "warm"
          },
          year2_bad: {
            opening: "Last season, we lost something beyond just matches.",
            body: `We stopped playing the cricket that makes ${f} special. Cautious selections, passive tactics, results that didn't reflect the talent available. This season, I want us to be brave again \u2014 even if bravery costs us occasionally.`,
            closing: "Cricket is not just about winning. It's about how you win.",
            tone: "urgent"
          },
          year3_good: {
            opening: "Two seasons of cricket that made us proud.",
            body: `Now for the storybook ending. ${f} winning the title would be one of the great cricket stories of our time. You have the squad for it. Play your cricket and let the story write itself.`,
            closing: "Make it a summer people remember.",
            tone: "celebratory"
          },
          year3_bad: {
            opening: "I don't believe in pressure speeches. But I believe in honesty.",
            body: `The results haven't been there. But more than that, the cricket hasn't been ours. I need to see ${f} DNA in every match \u2014 bold, fearless, exciting. If we go down, let's go down swinging.`,
            closing: "Leave everything on the field. That's all I ask.",
            tone: "cold"
          }
        }
      },
      v = h[r.style] || h.corporate,
      A = "year1";
    if (u === 2) A = l ? "year2_good" : "year2_bad";
    else if (u === 3) {
      let b = {
        MUM: 80,
        CHN: 80,
        KOL: 60,
        BNG: 50,
        HYD: 50,
        RJN: 50,
        GJ: 50,
        DEL: 40,
        LKO: 40,
        PJB: 40
      } [e] || 50;
      A = n >= b * .6 ? "year3_good" : "year3_bad"
    }
    let w = v[A] || v.year1;
    return {
      ...w,
      persona: r,
      tone: w.tone || "neutral"
    }
  }

  function Dy(e, t, n, l) {
    let i = t[e] || {
        p: 0,
        w: 0,
        pts: 0
      },
      o = i.p || 0;
    if (!o) return 65;
    let r = i.w / (o || 1),
      u = Object.keys(M).length,
      f = Object.entries(t).sort(([, R], [, b]) => b.pts - R.pts || b.nrr - R.nrr).findIndex(([R]) => R === e) + 1,
      c = (u - f + 1) / u,
      h = n.filter(R => R.result && (R.home === e || R.away === e)).slice(-5),
      v = h.filter(R => R.result?.winner === e).length,
      A = h.length ? v / h.length : .5,
      w = Math.round(40 + r * 25 + c * 20 + A * 15);
    return Math.max(10, Math.min(98, w))
  }

  function wv(e, t, n, l, i, o) {
    let u = (di[e] || di.DC).style,
      d = M[e]?.name || e;
    if (o) {
      let v = {
        corporate: `This is what the franchise was built for. Not just a win \u2014 a statement. ${d} are champions and everyone knows what that took.`,
        patriarch: "I've been part of this franchise for many years. I've seen the lows. I know what this moment means to every person who ever wore this jersey. Thank you.",
        desperate: "I'm not going to pretend I'm calm right now. We did it. WE DID IT. Every year of heartbreak was worth this one night. I'm overwhelmed. Genuinely.",
        showman: "This is the greatest night in the history of this franchise. Not because we won \u2014 because of HOW we won. Dramatic, brilliant, unforgettable. A night for the ages.",
        builder: "The process delivered the ultimate result. Every decision, every retention, every training session \u2014 it compounded into this. That's what system cricket looks like at its finest.",
        ambitious: `People said we were too new, too raw, too ambitious. Let them say that now. ${d} are champions and this is only the beginning.`,
        romantic: "Cricket gave us this. After everything \u2014 all the close calls, the heartbreaks \u2014 cricket gave us this beautiful evening. I will never forget it. Never."
      };
      return v[u] || v.corporate
    }
    if (i) {
      let v = {
        corporate: "One step closer. The process continues. Stay focused.",
        patriarch: "A crucial win. The spirit was right. Now finish the job.",
        desperate: "We're in the final! Don't stop now \u2014 we're SO close!",
        showman: "The stage is set! My friend, the final awaits us. Make it a show.",
        builder: "Progression confirmed. Now the real test begins.",
        ambitious: "Finals cricket. This is where ambitions are tested. Rise to it.",
        romantic: "One match from immortality. Play it like you mean it."
      };
      return v[u] || v.corporate
    }
    let f = {
        corporate: ["Result logged. Keep the consistency.", "That's what we expect. Do it again.", "Good. Move on.", "Solid performance. Standards maintained."],
        patriarch: ["Well played. The team looked like themselves today.", `That's the ${d} way. Proud of you.`, "Good win. Stay humble.", "The players delivered. So did you."],
        desperate: ["YES! That's what I'm talking about!", "Finally! More of this. Please.", "The fans are celebrating. So am I!", "THIS is the team I believed in!"],
        showman: ["MAGNIFICENT! The fans are on their feet!", "That's entertainment AND cricket. Perfect.", "Beautiful. Simply beautiful.", "My friend, you made forty million people very happy today."],
        builder: ["Process delivered result. Good.", "That's how the system should work.", "Efficient. Clinical. Exactly right.", "The preparation showed."],
        ambitious: ["That's the standard we're building towards.", "Good win. Keep climbing.", "Now that's how an ambitious team plays.", "Results like this change perceptions."],
        romantic: ["Beautiful cricket. Win or lose, that's what we play for. Today we had both.", "The fans sang all the way home tonight.", "That's why cricket is the greatest game.", "Brave, bold, brilliant. That's us."]
      },
      c = {
        corporate: ["Unacceptable. Review the tape tonight.", "That cost us. Fix it before the next one.", "The numbers don't lie. We were poor.", "We'll discuss this properly. Privately."],
        patriarch: [`That wasn't us. I don't know what that was, but it wasn't ${d}.`, "Disappointing. We're better than that.", "Find out what happened and fix it.", "The players look confused. Help them."],
        desperate: ["I can't... I just can't. We'll talk tomorrow.", "After everything... How?", "I'm trying to be calm. I'm not calm.", "We NEED to fix this. Now."],
        showman: ["My heart is broken. Forty million hearts are broken.", "That performance was unworthy of this jersey.", "I will not sleep tonight. I hope you won't either.", "Where was the fight? Where was the pride?"],
        builder: ["The system broke down. Identify where.", "Tactically we were exposed. Adjust.", "Data will tell us what happened. It won't be comfortable.", "Process failure. We need to diagnose this."],
        ambitious: ["That is not who we are. Remind yourself of that.", "We're better than that result suggests. Prove it next match.", "Unacceptable for a franchise with our ambitions.", "That set us back. How far back depends on the next game."],
        romantic: ["We lost. But did we play our cricket? That's the question.", "The scoreline hurt. The cricket was forgettable.", "Come back braver. That's all I ask.", "Even our losses should have character. That one didn't."]
      },
      g = t ? f[u] || f.corporate : c[u] || c.corporate,
      h = (n || "").split("").reduce((v, A) => v + A.charCodeAt(0), 0);
    return g[h % g.length]
  }

  function Tv({
    onSelect: e,
    onBack: t,
    coachName: n,
    onCoachNameChange: l
  }) {
    return (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 6
        },
        children: [t && (0, a.jsxs)("button", {
          onClick: t,
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 20,
            cursor: "pointer",
            padding: "0 0 6px 0",
            fontFamily: "inherit",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 22
            },
            children: "\u2039"
          }), " Back"]
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "PICK YOUR FRANCHISE"
        }), (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: "You'll manage this team for the full T20 League season"
        }), (0, a.jsxs)("div", {
          style: {
            marginTop: 8,
            width: "100%"
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 1,
              marginBottom: 4
            },
            children: "YOUR COACH NAME"
          }), (0, a.jsx)("input", {
            type: "text",
            placeholder: "Enter your name\u2026",
            value: n || "",
            onChange: i => l && l(i.target.value.slice(0, 24)),
            style: {
              width: "100%",
              background: s.card,
              border: `1.5px solid ${s.border}`,
              borderRadius: 10,
              padding: "9px 12px",
              fontSize: 14,
              color: s.text,
              fontFamily: "inherit",
              outline: "none",
              boxSizing: "border-box"
            }
          })]
        }), (0, a.jsxs)("div", {
          style: {
            marginTop: 6,
            fontSize: 10,
            color: s.muted,
            background: s.cardHi,
            borderRadius: 8,
            padding: "5px 10px"
          },
          children: [(0, a.jsx)("span", {
            style: {
              color: s.blue,
              fontWeight: 700
            },
            children: "REP"
          }), " = coach reputation (fixed ability rating) \xA0\xB7\xA0", (0, a.jsx)("span", {
            style: {
              color: s.gold,
              fontWeight: 700
            },
            children: "Coach Points"
          }), " = earned each season, all start at 0"]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "14px 16px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10
        },
        children: Object.values(M).map(i => (0, a.jsxs)("div", {
          onClick: () => e(i.id),
          style: {
            background: `linear-gradient(145deg,${i.color}28,${i.dark})`,
            border: `1.5px solid ${i.color}66`,
            borderRadius: 16,
            padding: "14px 10px",
            cursor: "pointer",
            textAlign: "center",
            boxShadow: `0 4px 16px ${i.color}22`,
            transition: "transform .15s"
          },
          children: [(0, a.jsx)("div", {
            style: {
              marginBottom: 6
            },
            children: (0, a.jsx)(lt, {
              id: i.id,
              size: 32,
              ring: !0
            })
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              fontWeight: 800,
              color: s.text,
              letterSpacing: .3
            },
            children: i.name
          }), (0, a.jsx)("div", {
            style: {
              color: i.color,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1.5,
              marginTop: 2
            },
            children: i.city.toUpperCase()
          }), i.coach && (0, a.jsxs)("div", {
            style: {
              marginTop: 7,
              paddingTop: 7,
              borderTop: `1px solid ${i.color}33`,
              fontSize: 10,
              color: s.muted,
              lineHeight: 1.6,
              textAlign: "center"
            },
            children: [(0, a.jsx)("div", {
              style: {
                color: s.soft,
                fontWeight: 600
              },
              children: i.coach.name.split(" ").pop()
            }), (0, a.jsxs)("div", {
              style: {
                display: "inline-flex",
                alignItems: "center",
                gap: 3,
                marginTop: 2,
                background: (i.coach.rating >= 85 ? s.gold : i.coach.rating >= 75 ? s.green : s.blue) + "22",
                border: `1px solid ${i.coach.rating>=85?s.gold:i.coach.rating>=75?s.green:s.blue}44`,
                borderRadius: 6,
                padding: "2px 7px"
              },
              children: [(0, a.jsx)("span", {
                style: {
                  fontSize: 9,
                  color: s.muted,
                  letterSpacing: .5
                },
                children: "REP"
              }), (0, a.jsx)("span", {
                style: {
                  fontSize: 11,
                  fontWeight: 800,
                  color: i.coach.rating >= 85 ? s.gold : i.coach.rating >= 75 ? s.green : s.blue
                },
                children: i.coach.rating
              })]
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 8,
                color: s.faint,
                marginTop: 2,
                letterSpacing: .3
              },
              children: "Pts start at 0"
            })]
          })]
        }, i.id))
      })]
    })
  }

  function Sy({
    teamId: e,
    onConfirm: t,
    initialXI: n,
    initialSubs: l,
    editMode: i,
    onCancel: o,
    onBack: r
  }) {
    let u = M[e],
      [d, f] = (0, D.useState)(1),
      [c, g] = (0, D.useState)(() => n && n.length === 11 ? [...n] : Ll(u.players).map(m => m.name)),
      [h, v] = (0, D.useState)(() => l ? [...l] : []),
      A = [...u.players].sort((m, B) => {
        let C = {
          WKB: 0,
          WK: 1,
          BAT: 2,
          AR: 3,
          BOWL: 4
        };
        return (C[m.role] || 3) - (C[B.role] || 3) || B.bat + B.bowl - (m.bat + m.bowl)
      }),
      w = A.filter(m => c.includes(m.name)),
      R = A.filter(m => !c.includes(m.name)),
      b = w.some(m => m.role === "WK" || m.role === "WKB"),
      p = w.filter(m => m.bowl >= 55 || m.role === "BOWL").length,
      x = w.filter(m => m.overseas).length,
      T = c.length === 11 && b && p >= 5 && x <= 4,
      E = m => {
        let B = u.players.find(C => C.name === m);
        return B && B.overseas
      },
      z = m => {
        if (c.includes(m)) {
          g(B => B.filter(C => C !== m));
          return
        }
        c.length >= 11 || E(m) && x >= 4 || g(B => [...B, m])
      },
      k = m => h.includes(m) ? v(B => B.filter(C => C !== m)) : h.length < 4 ? v(B => [...B, m]) : null;
    return d === 2 ? (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: y.hdr,
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "NAME 4 IMPACT SUBS"
        }), (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: "One can replace a player mid-match as Impact Player"
        }), (0, a.jsxs)("div", {
          style: {
            marginTop: 6,
            ...y.tag(h.length === 4 ? s.green : s.gold)
          },
          children: [h.length, "/4 selected"]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          overflowY: "auto",
          height: "calc(100dvh - 180px)",
          padding: "8px 16px"
        },
        children: [(0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 12,
            letterSpacing: 2,
            padding: "10px 0 6px"
          },
          children: "BENCH PLAYERS"
        }), R.map(m => {
          let B = h.includes(m.name);
          return (0, a.jsxs)("div", {
            onClick: () => k(m.name),
            style: {
              ...y.card,
              padding: "10px 12px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: `1.5px solid ${B?u.color+"88":s.border}`,
              background: B ? u.color + "18" : s.card,
              cursor: "pointer",
              marginBottom: 7
            },
            children: [(0, a.jsx)("div", {
              style: {
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: B ? u.color : "#1A2235",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 15,
                flexShrink: 0
              },
              children: B ? "\u2713" : "+"
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 15,
                  fontWeight: 700,
                  color: B ? s.text : s.soft
                },
                children: m.name
              }), (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 5,
                  marginTop: 2,
                  flexWrap: "wrap"
                },
                children: [Dl(m.role), m.bat > 65 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.blue
                  },
                  children: ["BAT ", m.bat]
                }), m.bowl > 65 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.green
                  },
                  children: ["BWL ", m.bowl]
                }), m.form > 5 && (0, a.jsx)("span", {
                  style: {
                    fontSize: 11,
                    color: s.gold
                  },
                  children: "\u{1F525}"
                })]
              })]
            })]
          }, m.name)
        })]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`
        },
        children: [i && (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.soft),
            marginBottom: 8,
            fontSize: 13,
            padding: "10px"
          },
          onClick: () => o && o(),
          children: "\u2715 Cancel \u2014 keep current XI"
        }), (0, a.jsx)("button", {
          style: {
            ...y.btn(h.length === 4 ? "linear-gradient(135deg,#F4A200,#E8870A)" : "#1A2235", h.length === 4 ? "#000" : s.muted)
          },
          onClick: () => h.length === 4 && t(w, R.filter(m => h.includes(m.name))),
          children: h.length === 4 ? i ? "\u2713 Confirm XI for this match \u2192" : "\u2713 Confirm & Start Season \u2192" : "Select 4 subs to continue"
        })]
      })]
    }) : (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexDirection: "column",
          alignItems: "flex-start"
        },
        children: [r && (0, a.jsxs)("button", {
          onClick: r,
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 20,
            cursor: "pointer",
            padding: "0 0 4px 0",
            fontFamily: "inherit",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 22
            },
            children: "\u2039"
          }), " Back"]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%"
          },
          children: [(0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 21,
                fontWeight: 700,
                color: s.gold
              },
              children: "BUILD YOUR XI"
            }), (0, a.jsx)("div", {
              style: {
                color: s.muted,
                fontSize: 13
              },
              children: u.name
            })]
          }), (0, a.jsx)("div", {
            style: {
              textAlign: "right"
            },
            children: (0, a.jsxs)("div", {
              style: {
                fontSize: 30,
                fontWeight: 700,
                color: c.length === 11 ? s.green : s.gold
              },
              children: [c.length, "/11"]
            })
          })]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 6,
            marginTop: 6
          },
          children: [(0, a.jsx)("span", {
            style: {
              ...y.tag(b ? s.green : s.red)
            },
            children: b ? "\u2713 WK" : "\u2717 Need WK"
          }), (0, a.jsx)("span", {
            style: {
              ...y.tag(p >= 5 ? s.green : s.red)
            },
            children: p >= 5 ? `\u2713 ${p} bowlers` : `\u2717 Need ${5-p} more`
          }), (0, a.jsx)("span", {
            style: {
              ...y.tag(x <= 4 ? s.green : s.red)
            },
            children: x <= 4 ? `\u2708\uFE0F ${x}/4 overseas` : `\u2717 ${x} overseas (max 4)`
          })]
        })]
      }), (0, a.jsx)("div", {
        style: {
          overflowY: "auto",
          height: "calc(100dvh - 200px)",
          padding: "6px 16px"
        },
        children: ["WKB", "WK", "BAT", "AR", "BOWL"].map(m => {
          let B = A.filter(C => C.role === m);
          return B.length ? (0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                color: s.muted,
                fontSize: 11,
                letterSpacing: 2,
                padding: "10px 0 5px"
              },
              children: {
                WKB: "WK BATTERS",
                WK: "WICKET KEEPERS",
                BAT: "BATTERS",
                AR: "ALL-ROUNDERS",
                BOWL: "BOWLERS"
              } [m]
            }), B.map(C => {
              let H = c.includes(C.name),
                $ = C.injuredFor > 0,
                W = !H && C.overseas && x >= 4,
                Y = $ || W;
              return (0, a.jsxs)("div", {
                onClick: () => {
                  Y || z(C.name)
                },
                style: {
                  ...y.card,
                  padding: "10px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  border: `1.5px solid ${H?u.color+"88":s.border}`,
                  background: H ? u.color + "18" : s.card,
                  cursor: Y ? "not-allowed" : "pointer",
                  opacity: Y ? .45 : 1,
                  marginBottom: 6
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: H ? u.color : "#1A2235",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    flexShrink: 0
                  },
                  children: H ? "\u2713" : ""
                }), (0, a.jsxs)("div", {
                  style: {
                    flex: 1,
                    minWidth: 0
                  },
                  children: [(0, a.jsxs)("div", {
                    style: {
                      fontSize: 15,
                      fontWeight: 700,
                      color: H ? s.text : s.soft,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap"
                    },
                    children: [C.name, C.overseas && (0, a.jsx)("span", {
                      title: "Overseas player",
                      style: {
                        fontSize: 12,
                        marginLeft: 5
                      },
                      children: "\u2708\uFE0F"
                    })]
                  }), (0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      gap: 5,
                      marginTop: 2
                    },
                    children: [$ && (0, a.jsxs)("span", {
                      style: {
                        fontSize: 11,
                        color: s.red
                      },
                      children: ["\u{1F915} Injured (", C.injuredFor, ")"]
                    }), W && (0, a.jsx)("span", {
                      style: {
                        fontSize: 11,
                        color: s.red
                      },
                      children: "\u{1F512} Overseas full (4)"
                    }), C.bat > 60 && (0, a.jsxs)("span", {
                      style: {
                        fontSize: 11,
                        color: s.blue
                      },
                      children: ["BAT ", C.bat]
                    }), C.bowl > 60 && (0, a.jsxs)("span", {
                      style: {
                        fontSize: 11,
                        color: s.green
                      },
                      children: ["BWL ", C.bowl]
                    }), C.form > 5 && (0, a.jsx)("span", {
                      style: {
                        fontSize: 11,
                        color: s.gold
                      },
                      children: "\u{1F525}"
                    })]
                  })]
                }), (0, a.jsxs)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted
                  },
                  children: ["\u20B9", C.price, "Cr"]
                })]
              }, C.name)
            })]
          }, m) : null
        })
      }), (0, a.jsxs)("div", {
        style: {
          padding: "12px 16px",
          background: s.bg,
          borderTop: `1px solid ${s.border}`
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginBottom: 8
          },
          children: [i && (0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.soft),
              flex: 1,
              fontSize: 13,
              padding: "10px"
            },
            onClick: () => o && o(),
            children: "\u2715 Cancel"
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.soft),
              flex: 1,
              fontSize: 13,
              padding: "10px"
            },
            onClick: () => g(Ll(u.players).map(m => m.name)),
            children: "\u26A1 Auto XI"
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn(T ? "linear-gradient(135deg,#F4A200,#E8870A)" : "#1A2235", T ? "#000" : s.muted),
              flex: 2
            },
            onClick: () => T && f(2),
            children: "Next: Pick Subs \u2192"
          })]
        }), !T && (0, a.jsx)("div", {
          style: {
            color: s.red,
            fontSize: 12,
            textAlign: "center"
          },
          children: "Need 11 players, 1 WK, 5+ bowling options, max 4 overseas"
        })]
      })]
    })
  }

  function Bv({
    teamId: e,
    fixtures: t,
    table: n,
    onPlayMatch: l,
    onSimulateToNext: i,
    allFixtures: o,
    seasonStats: r,
    onSaveExit: u,
    onManageSaves: d,
    seasonYear: f,
    coachLog: c
  }) {
    let g = M[e],
      [h, v] = (0, D.useState)("schedule"),
      [A, w] = (0, D.useState)(!1),
      R = t,
      b = R.find(z => !z.result),
      p = Object.entries(n).sort(([, z], [, k]) => k.pts - z.pts || k.nrr - z.nrr),
      x = p.findIndex(([z]) => z === e) + 1,
      T = o.some(z => !z.result && z.home !== e && z.away !== e && o.findIndex(k => !k.result && (k.home === e || k.away === e)) > o.findIndex(k => k === z)),
      E = R.every(z => z.result);
    return (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${g.color}22 0%,#070C18 100%)`,
          borderBottom: `1px solid ${g.color}44`
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10
            },
            children: [(0, a.jsx)(lt, {
              id: e,
              size: 42,
              ring: !0
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label
                },
                children: ["SEASON HUB \xB7 ", wy]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 20,
                  fontWeight: 800,
                  color: g.color,
                  marginTop: 2,
                  letterSpacing: .5
                },
                children: [g.name, " \u2014 ", (0, a.jsxs)("span", {
                  style: {
                    color: s.gold
                  },
                  children: ["#", x]
                })]
              })]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              textAlign: "right"
            },
            children: [(0, a.jsxs)("div", {
              style: {
                fontSize: 13,
                color: s.soft,
                fontWeight: 600
              },
              children: ["P:", n[e]?.p || 0, " W:", n[e]?.w || 0, " Pts:", n[e]?.pts || 0]
            }), (0, a.jsx)("button", {
              onClick: () => {
                w(!0), setTimeout(() => w(!1), 1600)
              },
              style: {
                ...y.btn("#1A2235", A ? s.green : s.gold),
                width: "auto",
                padding: "4px 10px",
                fontSize: 11,
                marginTop: 4
              },
              children: A ? "\u2713 Saved automatically" : "\u{1F4BE} Progress auto-saves"
            })]
          })]
        }), g.coach && (0, a.jsx)(bv, {
          teamId: e,
          compact: !0
        }), (() => {
          let z = Dy(e, n, t, c || {}),
            k = z >= 70 ? s.green : z >= 45 ? s.gold : s.red;
          return (0, a.jsxs)("div", {
            style: {
              marginTop: 8
            },
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 4
              },
              children: [(0, a.jsx)("span", {
                style: {
                  ...y.label
                },
                children: "OWNER CONFIDENCE"
              }), (0, a.jsxs)("span", {
                style: {
                  fontSize: 13,
                  fontWeight: 800,
                  color: k
                },
                children: [z, "%"]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                height: 5,
                borderRadius: 3,
                background: s.faint,
                overflow: "hidden",
                position: "relative"
              },
              children: [(0, a.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  left: 0,
                  bottom: 0,
                  borderRadius: 3,
                  width: z + "%",
                  background: k,
                  opacity: .85,
                  transition: "width .6s ease"
                }
              }), [30, 50, 70].map(m => (0, a.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: m + "%",
                  width: 1,
                  background: s.border,
                  opacity: .6
                }
              }, m))]
            })]
          })
        })(), (0, a.jsx)("div", {
          style: {
            display: "flex",
            gap: 6,
            marginTop: 10
          },
          children: [
            ["schedule", "\u{1F4C5}"],
            ["table", "\u{1F4CA}"],
            ["squad", "\u{1F465}"],
            ["stats", "\u{1F3C6}"]
          ].map(([z, k]) => (0, a.jsxs)("button", {
            onClick: () => v(z),
            style: {
              flex: 1,
              ...y.btn(h === z ? `linear-gradient(135deg,${g.color},${g.dark})` : s.cardHi, h === z ? "#fff" : s.soft),
              padding: "8px 4px",
              fontSize: 11,
              borderRadius: 10
            },
            children: [(0, a.jsx)("div", {
              children: k
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 9,
                marginTop: 2,
                opacity: .8
              },
              children: z === "schedule" ? "Fixtures" : z === "table" ? "Standings" : z === "squad" ? "My Squad" : "Caps"
            })]
          }, z))
        }), d && (0, a.jsx)("button", {
          onClick: d,
          style: {
            ...y.btn("#1A2235", s.gold),
            marginTop: 8,
            fontSize: 12,
            padding: "8px",
            border: `1px solid ${s.border}`
          },
          children: "\u{1F4C2} Saves & Backup (slots \xB7 export \xB7 import)"
        }), u && (0, a.jsx)("button", {
          onClick: u,
          style: {
            ...y.btn("#1A2235", s.soft),
            marginTop: 8,
            fontSize: 12,
            padding: "8px",
            border: `1px solid ${s.border}`
          },
          children: "\u{1F4BE} Save & Exit to Menu"
        })]
      }), (0, a.jsxs)("div", {
        style: {
          overflowY: "auto",
          height: "calc(100dvh - 178px)",
          padding: "10px 16px"
        },
        children: [(() => {
          let z = g.players.filter(k => k.injuredFor > 0);
          return z.length ? (0, a.jsxs)("div", {
            style: {
              ...y.card,
              border: `1px solid ${s.red}44`,
              background: `${s.red}10`,
              marginBottom: 10
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 12,
                color: s.red,
                letterSpacing: 1,
                marginBottom: 4
              },
              children: "\u{1F915} INJURY LIST"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 13,
                color: s.soft
              },
              children: z.map(k => `${k.name} (${k.injuredFor})`).join(" \xB7 ")
            })]
          }) : null
        })(), h === "schedule" && (0, a.jsxs)(a.Fragment, {
          children: [b && (0, a.jsxs)("div", {
            style: {
              ...y.card,
              border: `1.5px solid ${s.gold}55`,
              marginBottom: 12
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.gold,
                letterSpacing: 2,
                marginBottom: 6
              },
              children: "YOUR NEXT MATCH"
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  textAlign: "center"
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 22
                  },
                  children: Ao(b.home)
                }), (0, a.jsx)("div", {
                  style: {
                    fontWeight: 700,
                    fontSize: 15
                  },
                  children: b.home
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  textAlign: "center"
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 12,
                    color: s.muted
                  },
                  children: "vs"
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.soft,
                    marginTop: 2
                  },
                  children: b.venue.split(" ").slice(0, 3).join(" ")
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  textAlign: "center"
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 22
                  },
                  children: Ao(b.away)
                }), (0, a.jsx)("div", {
                  style: {
                    fontWeight: 700,
                    fontSize: 15
                  },
                  children: b.away
                })]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                padding: "8px 12px",
                marginBottom: 8,
                background: "#0A1020",
                border: `1px solid ${s.border}`
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: s.gold,
                  fontWeight: 600
                },
                children: ["\u26F3 ", b.venue]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: s.soft,
                  marginTop: 2
                },
                children: al[b.venue]?.note || "Good surface"
              })]
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                gap: 8
              },
              children: [T && (0, a.jsx)("button", {
                style: {
                  ...y.btn("#1A2235", s.gold),
                  flex: 1,
                  fontSize: 13,
                  padding: "11px"
                },
                onClick: i,
                children: "\u23E9 Skip to this match"
              }), (0, a.jsx)("button", {
                style: {
                  ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
                  flex: 2
                },
                onClick: () => l(b),
                children: "\u25B6 PLAY NOW"
              })]
            })]
          }), E && (0, a.jsxs)("div", {
            style: {
              ...y.card,
              textAlign: "center",
              border: `1.5px solid ${s.gold}55`
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 18,
                fontWeight: 700,
                color: s.gold
              },
              children: "League Stage Complete!"
            }), (0, a.jsx)("div", {
              style: {
                color: s.soft,
                fontSize: 14,
                marginTop: 4
              },
              children: "Check standings \u2014 Top 4 go to Playoffs"
            })]
          }), (0, a.jsx)("div", {
            style: {
              color: s.muted,
              fontSize: 11,
              letterSpacing: 2,
              marginBottom: 8
            },
            children: "YOUR 14 FIXTURES"
          }), R.map(z => (0, a.jsxs)("div", {
            style: {
              ...y.card,
              padding: "10px 12px",
              marginBottom: 6,
              opacity: z.result ? .7 : 1
            },
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 6
                },
                children: [(0, a.jsx)("span", {
                  style: {
                    fontSize: 16
                  },
                  children: Ao(z.home)
                }), (0, a.jsx)("span", {
                  style: {
                    fontWeight: 600,
                    fontSize: 14
                  },
                  children: z.home
                }), (0, a.jsx)("span", {
                  style: {
                    color: s.muted,
                    fontSize: 12
                  },
                  children: "vs"
                }), (0, a.jsx)("span", {
                  style: {
                    fontSize: 16
                  },
                  children: Ao(z.away)
                }), (0, a.jsx)("span", {
                  style: {
                    fontWeight: 600,
                    fontSize: 14
                  },
                  children: z.away
                })]
              }), z.result && (0, a.jsx)("span", {
                style: {
                  ...y.tag(z.result.winner === e ? s.green : z.result.winner === null ? s.gold : s.red),
                  fontSize: 11
                },
                children: z.result.winner === e ? "WIN" : z.result.winner === null ? "NR" : "LOSS"
              })]
            }), z.result && (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.soft,
                marginTop: 3
              },
              children: z.result.summary
            }), !z.result && (0, a.jsxs)("div", {
              style: {
                fontSize: 11,
                color: s.muted,
                marginTop: 2
              },
              children: [z.date.toDateString(), " \xB7 ", z.venue.split(" ").slice(0, 3).join(" ")]
            })]
          }, z.id))]
        }), h === "table" && (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)("div", {
            style: {
              color: s.muted,
              fontSize: 11,
              letterSpacing: 2,
              marginBottom: 8
            },
            children: "T20 LEAGUE STANDINGS"
          }), (0, a.jsx)("div", {
            style: {
              ...y.card,
              padding: "8px 4px",
              overflowX: "auto"
            },
            children: (0, a.jsxs)("table", {
              style: {
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 13
              },
              children: [(0, a.jsx)("thead", {
                children: (0, a.jsxs)("tr", {
                  style: {
                    color: s.muted
                  },
                  children: [(0, a.jsx)("th", {
                    style: {
                      textAlign: "left",
                      padding: "4px 8px"
                    },
                    children: "#"
                  }), (0, a.jsx)("th", {
                    style: {
                      textAlign: "left",
                      padding: "4px 6px"
                    },
                    children: "Team"
                  }), (0, a.jsx)("th", {
                    style: {
                      padding: "4px 4px"
                    },
                    children: "P"
                  }), (0, a.jsx)("th", {
                    style: {
                      padding: "4px 4px"
                    },
                    children: "W"
                  }), (0, a.jsx)("th", {
                    style: {
                      padding: "4px 4px"
                    },
                    children: "L"
                  }), (0, a.jsx)("th", {
                    style: {
                      padding: "4px 4px"
                    },
                    children: "Pts"
                  }), (0, a.jsx)("th", {
                    style: {
                      padding: "4px 4px"
                    },
                    children: "NRR"
                  })]
                })
              }), (0, a.jsx)("tbody", {
                children: p.map(([z, k], m) => (0, a.jsxs)("tr", {
                  style: {
                    borderTop: `1px solid ${s.border}`,
                    background: z === e ? M[z].color + "18" : m < 4 ? "#0A1520" : "transparent"
                  },
                  children: [(0, a.jsx)("td", {
                    style: {
                      padding: "7px 8px",
                      color: m < 4 ? s.green : s.muted,
                      fontWeight: 700
                    },
                    children: m + 1
                  }), (0, a.jsx)("td", {
                    style: {
                      padding: "7px 6px",
                      fontWeight: z === e ? 700 : 400,
                      color: z === e ? M[z].color : s.text
                    },
                    children: z
                  }), (0, a.jsx)("td", {
                    style: {
                      padding: "7px 4px",
                      textAlign: "center"
                    },
                    children: k.p
                  }), (0, a.jsx)("td", {
                    style: {
                      padding: "7px 4px",
                      textAlign: "center",
                      color: s.green
                    },
                    children: k.w
                  }), (0, a.jsx)("td", {
                    style: {
                      padding: "7px 4px",
                      textAlign: "center",
                      color: s.red
                    },
                    children: k.l
                  }), (0, a.jsx)("td", {
                    style: {
                      padding: "7px 4px",
                      textAlign: "center",
                      fontWeight: 700,
                      color: s.gold
                    },
                    children: k.pts
                  }), (0, a.jsxs)("td", {
                    style: {
                      padding: "7px 4px",
                      textAlign: "center",
                      fontSize: 11,
                      color: k.nrr >= 0 ? s.green : s.red
                    },
                    children: [k.nrr >= 0 ? "+" : "", (k.nrr || 0).toFixed(3)]
                  })]
                }, z))
              })]
            })
          }), (0, a.jsx)("div", {
            style: {
              marginTop: 6,
              ...y.tag(s.green)
            },
            children: "Top 4 qualify for playoffs"
          })]
        }), h === "squad" && (() => {
          let z = [...g.players].sort(($, W) => W.form - $.form || Math.max(W.bat, W.bowl) - Math.max($.bat, $.bowl)),
            k = z.filter($ => $.role === "BAT" || $.role === "WKB"),
            m = z.filter($ => $.role === "AR"),
            B = z.filter($ => $.role === "BOWL"),
            C = z.filter($ => $.role === "WK"),
            H = ({
              title: $,
              players: W,
              col: Y
            }) => W.length === 0 ? null : (0, a.jsxs)("div", {
              style: {
                marginBottom: 12
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 6,
                  color: Y
                },
                children: $
              }), W.map(K => {
                let re = r?.[K.name] || {};
                return (0, a.jsxs)("div", {
                  style: {
                    ...y.card,
                    padding: "8px 10px",
                    marginBottom: 4,
                    border: `1px solid ${K.form>=7?Y+"44":s.border}`,
                    opacity: K.injuredFor > 0 ? .5 : 1
                  },
                  children: [(0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 8
                    },
                    children: [(0, a.jsxs)("div", {
                      style: {
                        flex: 1
                      },
                      children: [(0, a.jsxs)("div", {
                        style: {
                          fontSize: 13,
                          fontWeight: 600,
                          color: K.injuredFor > 0 ? s.red : s.text
                        },
                        children: [K.name, K.overseas ? " \u2708\uFE0F" : "", K.injuredFor > 0 ? " \u{1F915}" : ""]
                      }), (0, a.jsx)("div", {
                        style: {
                          fontSize: 10,
                          color: s.muted,
                          marginTop: 1
                        },
                        children: cd(K)
                      })]
                    }), (0, a.jsxs)("div", {
                      style: {
                        display: "flex",
                        gap: 6,
                        alignItems: "center"
                      },
                      children: [K.bat >= 55 && (0, a.jsxs)("span", {
                        style: {
                          ...y.tag(s.gold),
                          fontSize: 9,
                          padding: "2px 5px"
                        },
                        children: ["BAT ", K.bat]
                      }), K.bowl >= 55 && (0, a.jsxs)("span", {
                        style: {
                          ...y.tag(s.blue),
                          fontSize: 9,
                          padding: "2px 5px"
                        },
                        children: ["BWL ", K.bowl]
                      }), (0, a.jsx)("div", {
                        style: {
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: `conic-gradient(${K.form>=7?s.green:K.form>=4?s.gold:s.red} ${K.form*36}deg,${s.faint} 0)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 9,
                          fontWeight: 700,
                          color: s.text
                        },
                        children: K.form
                      })]
                    })]
                  }), (re.runs > 0 || re.wkts > 0) && (0, a.jsxs)("div", {
                    style: {
                      fontSize: 10,
                      color: s.muted,
                      marginTop: 4
                    },
                    children: [re.runs > 0 && `${re.runs} runs`, re.runs > 0 && re.wkts > 0 && " \xB7 ", re.wkts > 0 && `${re.wkts} wkts`]
                  })]
                }, K.name)
              })]
            });
          return (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsx)("div", {
              style: {
                ...y.card,
                marginBottom: 10,
                background: "#060A12"
              },
              children: (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-around",
                  textAlign: "center"
                },
                children: [(0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 18,
                      fontWeight: 700,
                      color: s.gold
                    },
                    children: z.length
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 9,
                      color: s.muted
                    },
                    children: "PLAYERS"
                  })]
                }), (0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 18,
                      fontWeight: 700,
                      color: s.blue
                    },
                    children: z.filter($ => $.overseas).length
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 9,
                      color: s.muted
                    },
                    children: "OVERSEAS"
                  })]
                }), (0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 18,
                      fontWeight: 700,
                      color: s.green
                    },
                    children: z.filter($ => $.form >= 7).length
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 9,
                      color: s.muted
                    },
                    children: "IN FORM"
                  })]
                }), (0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 18,
                      fontWeight: 700,
                      color: s.red
                    },
                    children: z.filter($ => $.injuredFor > 0).length
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 9,
                      color: s.muted
                    },
                    children: "INJURED"
                  })]
                })]
              })
            }), (0, a.jsx)(H, {
              title: "BATTERS & WK-BATTERS",
              players: [...k, ...C],
              col: s.gold
            }), (0, a.jsx)(H, {
              title: "ALL-ROUNDERS",
              players: m,
              col: s.green
            }), (0, a.jsx)(H, {
              title: "BOWLERS",
              players: B,
              col: s.blue
            })]
          })
        })(), h === "stats" && (() => {
          let z = Object.values(r || {}).map(B => ({
              ...B,
              team: ci(B.name)
            })),
            k = [...z].filter(B => B.balls > 0).sort((B, C) => C.runs - B.runs).slice(0, 10),
            m = [...z].filter(B => B.ballsBowled > 0).sort((B, C) => C.wkts - B.wkts || B.runsConceded - C.runsConceded).slice(0, 10);
          return z.length ? (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsx)("div", {
              style: {
                color: s.gold,
                fontSize: 12,
                letterSpacing: 2,
                marginBottom: 8
              },
              children: "\u{1F7E0} ORANGE CAP \xB7 MOST RUNS"
            }), (0, a.jsx)("div", {
              style: {
                ...y.card,
                padding: "8px 4px"
              },
              children: (0, a.jsxs)("table", {
                style: {
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 12
                },
                children: [(0, a.jsx)("thead", {
                  children: (0, a.jsxs)("tr", {
                    style: {
                      color: s.muted
                    },
                    children: [(0, a.jsx)("th", {
                      style: {
                        textAlign: "left",
                        padding: "4px 8px"
                      },
                      children: "#"
                    }), (0, a.jsx)("th", {
                      style: {
                        textAlign: "left",
                        padding: "4px 4px"
                      },
                      children: "Batter"
                    }), (0, a.jsx)("th", {
                      style: {
                        padding: "4px"
                      },
                      children: "Runs"
                    }), (0, a.jsx)("th", {
                      style: {
                        padding: "4px"
                      },
                      children: "SR"
                    }), (0, a.jsx)("th", {
                      style: {
                        padding: "4px"
                      },
                      children: "4/6"
                    })]
                  })
                }), (0, a.jsx)("tbody", {
                  children: k.map((B, C) => (0, a.jsxs)("tr", {
                    style: {
                      borderTop: `1px solid ${s.border}`,
                      background: B.team === e ? (M[B.team]?.color || s.gold) + "18" : C === 0 ? s.gold + "14" : "transparent"
                    },
                    children: [(0, a.jsx)("td", {
                      style: {
                        padding: "6px 8px",
                        color: C === 0 ? s.gold : s.muted,
                        fontWeight: 700
                      },
                      children: C + 1
                    }), (0, a.jsxs)("td", {
                      style: {
                        padding: "6px 4px",
                        fontWeight: B.team === e ? 700 : 500
                      },
                      children: [B.name, " ", (0, a.jsx)("span", {
                        style: {
                          color: s.muted,
                          fontSize: 10
                        },
                        children: B.team
                      })]
                    }), (0, a.jsx)("td", {
                      style: {
                        padding: "6px",
                        textAlign: "center",
                        fontWeight: 700,
                        color: s.gold
                      },
                      children: B.runs
                    }), (0, a.jsx)("td", {
                      style: {
                        padding: "6px",
                        textAlign: "center",
                        color: s.soft
                      },
                      children: B.balls ? (B.runs / B.balls * 100).toFixed(0) : 0
                    }), (0, a.jsxs)("td", {
                      style: {
                        padding: "6px",
                        textAlign: "center",
                        color: s.soft
                      },
                      children: [B.fours, "/", B.sixes]
                    })]
                  }, B.name))
                })]
              })
            }), (0, a.jsx)("div", {
              style: {
                color: s.blue,
                fontSize: 12,
                letterSpacing: 2,
                margin: "14px 0 8px"
              },
              children: "\u{1F7E3} PURPLE CAP \xB7 MOST WICKETS"
            }), (0, a.jsx)("div", {
              style: {
                ...y.card,
                padding: "8px 4px"
              },
              children: (0, a.jsxs)("table", {
                style: {
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: 12
                },
                children: [(0, a.jsx)("thead", {
                  children: (0, a.jsxs)("tr", {
                    style: {
                      color: s.muted
                    },
                    children: [(0, a.jsx)("th", {
                      style: {
                        textAlign: "left",
                        padding: "4px 8px"
                      },
                      children: "#"
                    }), (0, a.jsx)("th", {
                      style: {
                        textAlign: "left",
                        padding: "4px 4px"
                      },
                      children: "Bowler"
                    }), (0, a.jsx)("th", {
                      style: {
                        padding: "4px"
                      },
                      children: "Wkts"
                    }), (0, a.jsx)("th", {
                      style: {
                        padding: "4px"
                      },
                      children: "Econ"
                    })]
                  })
                }), (0, a.jsx)("tbody", {
                  children: m.map((B, C) => (0, a.jsxs)("tr", {
                    style: {
                      borderTop: `1px solid ${s.border}`,
                      background: B.team === e ? (M[B.team]?.color || s.blue) + "18" : C === 0 ? s.blue + "14" : "transparent"
                    },
                    children: [(0, a.jsx)("td", {
                      style: {
                        padding: "6px 8px",
                        color: C === 0 ? s.blue : s.muted,
                        fontWeight: 700
                      },
                      children: C + 1
                    }), (0, a.jsxs)("td", {
                      style: {
                        padding: "6px 4px",
                        fontWeight: B.team === e ? 700 : 500
                      },
                      children: [B.name, " ", (0, a.jsx)("span", {
                        style: {
                          color: s.muted,
                          fontSize: 10
                        },
                        children: B.team
                      })]
                    }), (0, a.jsx)("td", {
                      style: {
                        padding: "6px",
                        textAlign: "center",
                        fontWeight: 700,
                        color: s.blue
                      },
                      children: B.wkts
                    }), (0, a.jsx)("td", {
                      style: {
                        padding: "6px",
                        textAlign: "center",
                        color: s.soft
                      },
                      children: B.ballsBowled ? (B.runsConceded / (B.ballsBowled / 6)).toFixed(2) : "0.00"
                    })]
                  }, B.name))
                })]
              })
            })]
          }) : (0, a.jsx)("div", {
            style: {
              ...y.card,
              textAlign: "center",
              color: s.soft,
              padding: "24px 14px"
            },
            children: "No stats yet \u2014 play or simulate some matches, then check back."
          })
        })()]
      })]
    })
  }

  function zv({
    fix: e,
    playerTeamId: t,
    playerXI: n,
    onStart: l,
    onEditXI: i,
    onEditOrder: o,
    onEditCaptain: r,
    captainName: u,
    onQuickSim: d,
    injuryNote: f,
    batOrderNames: c,
    // The caller passes onCancel (see the Season Hub's render of this
    // component), but it was missing from this destructuring, so the
    // "Back to Hub" button's onClick referenced an undefined global and
    // threw "onCancel is not defined" instead of navigating back.
    onCancel
  }) {
    let g = M[t],
      h = M[e.home === t ? e.away : e.home],
      v = al[e.venue] || al["Gujarat International Ground"],
      A = (() => {
        if (c && c.length) {
          let m = {};
          n.forEach(C => {
            m[C.name] = C
          });
          let B = c.map(C => m[C]).filter(Boolean);
          if (n.forEach(C => {
              B.some(H => H.name === C.name) || B.push(C)
            }), B.length === n.length) return B
        }
        return wo(n)
      })(),
      [w, R] = (0, D.useState)(null),
      [b, p] = (0, D.useState)(null),
      [x, T] = (0, D.useState)(!1),
      [E, z] = (0, D.useState)(null),
      k = () => {
        T(!0), setTimeout(() => {
          let m = Math.random() < .5 ? "won" : "lost";
          R(m), m === "lost" && z(Math.random() < .55 ? "bowl" : "bat"), T(!1)
        }, 700)
      };
    return (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(135deg,${g.color}18 0%,#07090F 100%)`,
          borderBottom: `1px solid ${g.color}33`
        },
        children: [(0, a.jsxs)("button", {
          onClick: () => onCancel && onCancel(),
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 20,
            cursor: "pointer",
            padding: "0 0 4px 0",
            fontFamily: "inherit",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 22
            },
            children: "\u2039"
          }), " Back to Hub"]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 4
          },
          children: [(0, a.jsx)(lt, {
            id: g.id,
            size: 30
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 18,
              fontWeight: 800,
              color: s.text
            },
            children: "MATCH DAY"
          }), (0, a.jsx)("div", {
            style: {
              flex: 1
            }
          }), (0, a.jsx)(lt, {
            id: h.id,
            size: 30
          })]
        }), (0, a.jsxs)("div", {
          style: {
            fontSize: 13,
            color: s.muted,
            textAlign: "center"
          },
          children: [g.name, " ", (0, a.jsx)("span", {
            style: {
              color: s.gold
            },
            children: "vs"
          }), " ", h.name]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "14px 16px",
          overflowY: "auto"
        },
        children: [f && (0, a.jsx)("div", {
          style: {
            ...y.card,
            border: `1px solid ${s.red}55`,
            background: `${s.red}14`,
            fontSize: 13,
            color: s.soft
          },
          children: f
        }), (0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(s.blue),
            marginBottom: 10
          },
          children: [(0, a.jsxs)("div", {
            style: {
              fontSize: 13,
              color: s.gold,
              fontWeight: 700
            },
            children: ["\u26F3 ", e.venue]
          }), (() => {
            let m = v.weather || "clear",
              B = v.pitchType || "flat",
              C = {
                clear: "\u2600\uFE0F",
                overcast: "\u26C5",
                humid: "\u{1F4A7}",
                drizzle: "\u{1F327}\uFE0F"
              } [m] || "\u2600\uFE0F",
              H = {
                clear: "Clear",
                overcast: "Overcast",
                humid: "Humid",
                drizzle: "Light Drizzle"
              } [m] || "Clear",
              $ = {
                flat: "\u{1F7EB}",
                seam: "\u{1F331}",
                spin: "\u{1F300}",
                dry: "\u{1F3DC}\uFE0F",
                bouncy: "\u2B06\uFE0F"
              } [B] || "\u{1F7EB}",
              W = {
                flat: "Flat",
                seam: "Seam",
                spin: "Spin-friendly",
                dry: "Dry/Dusty",
                bouncy: "Bouncy"
              } [B] || "Flat",
              Y = B === "spin" ? "Pack spinners. Bat first if you win the toss." : B === "seam" || m === "overcast" ? "Swing available early. Use pacers in powerplay." : B === "bouncy" ? "Short-pitch effective. Bounce will trouble batters." : B === "dry" ? "Spinners come in from over 8. Keep powerplay tight." : m === "humid" ? "Swing all day for pacers. Deceptive conditions." : "Balanced surface \u2014 your XI depth matters most.";
            return (0, a.jsxs)(a.Fragment, {
              children: [(0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 6,
                  marginTop: 6,
                  flexWrap: "wrap"
                },
                children: [(0, a.jsxs)("div", {
                  style: {
                    ...y.tag(s.blue),
                    display: "flex",
                    alignItems: "center",
                    gap: 3
                  },
                  children: [(0, a.jsx)("span", {
                    children: C
                  }), (0, a.jsx)("span", {
                    children: H
                  })]
                }), (0, a.jsxs)("div", {
                  style: {
                    ...y.tag(v.spin ? s.gold : s.green),
                    display: "flex",
                    alignItems: "center",
                    gap: 3
                  },
                  children: [(0, a.jsx)("span", {
                    children: $
                  }), (0, a.jsx)("span", {
                    children: W
                  })]
                }), (0, a.jsxs)("span", {
                  style: {
                    ...y.tag(s.blue)
                  },
                  children: ["Avg: ", v.avg]
                }), v.dew && (0, a.jsx)("div", {
                  style: {
                    ...y.tag(s.red),
                    fontSize: 10
                  },
                  children: "\u{1F4A6} Dew risk"
                })]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: s.soft,
                  marginTop: 8,
                  lineHeight: 1.6
                },
                children: v.note
              }), (0, a.jsxs)("div", {
                style: {
                  marginTop: 8,
                  padding: "7px 10px",
                  background: `${s.gold}0A`,
                  borderRadius: 9,
                  border: `1px solid ${s.gold}22`
                },
                children: [(0, a.jsx)("span", {
                  style: {
                    fontSize: 10,
                    color: s.gold,
                    fontWeight: 700
                  },
                  children: "\u{1F4A1} "
                }), (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.muted
                  },
                  children: [Y, v.dew ? " Dew likely in 2nd innings \u2014 plan spin overs early." : ""]
                })]
              })]
            })
          })()]
        }), (0, a.jsx)("div", {
          style: {
            display: "flex",
            gap: 10,
            marginBottom: 12
          },
          children: [g, h].map(m => (0, a.jsxs)("div", {
            style: {
              ...y.cardGlow(m.color),
              flex: 1,
              textAlign: "center",
              padding: 12
            },
            children: [(0, a.jsx)(lt, {
              id: m.id,
              size: 36
            }), (0, a.jsx)("div", {
              style: {
                fontWeight: 800,
                fontSize: 15,
                color: m.color
              },
              children: m.name
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 11,
                color: s.muted,
                marginTop: 2
              },
              children:e.clMatch?e.clGrp?["GROUP ",e.clGrp]:"KNOCKOUT":["GRP ",ud.includes(m.id)?"A":"B"]
            }), m.coach && (0, a.jsxs)("div", {
              style: {
                fontSize: 10,
                color: s.soft,
                marginTop: 3,
                borderTop: `1px solid ${s.border}`,
                paddingTop: 4
              },
              children: [m.coach.name.split(" ").pop(), (0, a.jsx)("span", {
                style: {
                  color: s.muted,
                  marginLeft: 4,
                  fontSize: 9
                },
                children: "REP"
              }), (0, a.jsx)("span", {
                style: {
                  color: m.color,
                  marginLeft: 2,
                  fontWeight: 700
                },
                children: m.coach.rating
              })]
            })]
          }, m.id))
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 2,
              marginBottom: 8
            },
            children: "YOUR XI"
          }), A.map((m, B) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 0",
              borderBottom: B < 10 ? `1px solid ${s.border}` : ""
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 11,
                color: s.muted,
                width: 16
              },
              children: B + 1
            }), (0, a.jsxs)("span", {
              style: {
                flex: 1,
                fontSize: 14,
                fontWeight: 600
              },
              children: [m.name, m.name === u && (0, a.jsx)("span", {
                style: {
                  color: s.gold,
                  fontWeight: 800
                },
                children: " (C)"
              })]
            }), Dl(m.role), m.form > 5 && (0, a.jsx)("span", {
              style: {
                fontSize: 12,
                color: s.gold
              },
              children: "\u{1F525}"
            })]
          }, m.name))]
        }), !w && i && (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.gold),
            marginBottom: 10,
            fontSize: 14,
            padding: "11px"
          },
          onClick: i,
          children: "\u270F\uFE0F Change XI for this match"
        }), !w && r && (0, a.jsxs)("button", {
          style: {
            ...y.btn("#1A2235", s.gold),
            marginBottom: 10,
            fontSize: 14,
            padding: "11px"
          },
          onClick: r,
          children: ["\u{1F451} Choose captain", u ? ` (${u.split(" ").pop()})` : ""]
        }), !w && o && (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.gold),
            marginBottom: 10,
            fontSize: 14,
            padding: "11px"
          },
          onClick: o,
          children: "\u{1F4CB} Set batting order"
        }), !w && (0, a.jsx)("button", {
          style: {
            ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
          },
          onClick: k,
          disabled: x,
          children: x ? "\u{1FA99} Flipping..." : "\u{1FA99} TOSS"
        }), !w && d && (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.soft),
            marginTop: 10,
            fontSize: 13,
            padding: "10px",
            border: `1px solid ${s.border}`
          },
          onClick: d,
          children: "\u26A1 Quick Sim (skip to result)"
        }), w === "won" && !b && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            textAlign: "center",
            padding: 16
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 18,
              fontWeight: 700,
              color: s.green,
              marginBottom: 8
            },
            children: "\u{1F389} You Won the Toss!"
          }), (0, a.jsx)("div", {
            style: {
              color: s.soft,
              fontSize: 14,
              marginBottom: 14
            },
            children: "Choose to:"
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 10
            },
            children: [(0, a.jsx)("button", {
              style: {
                ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
                flex: 1
              },
              onClick: () => p("bat"),
              children: "\u{1F3CF} BAT FIRST"
            }), (0, a.jsx)("button", {
              style: {
                ...y.btn("#1A2235", s.soft),
                flex: 1
              },
              onClick: () => p("bowl"),
              children: "\u{1F3B3} BOWL FIRST"
            })]
          })]
        }), w === "lost" && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            textAlign: "center",
            padding: 16
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 18,
              fontWeight: 700,
              color: s.red,
              marginBottom: 8
            },
            children: "\u{1F624} Toss Lost"
          }), (0, a.jsxs)("div", {
            style: {
              color: s.soft,
              fontSize: 14,
              marginBottom: 14
            },
            children: [h.name, " won the toss and elected to ", (0, a.jsxs)("strong", {
              style: {
                color: s.gold
              },
              children: [E === "bat" ? "bat" : "bowl", " first"]
            }), "."]
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
            },
            onClick: () => l({
              batFirst: E === "bat" ? "opp" : "player",
              oppTeamId: h.id
            }),
            children: "\u26A1 START MATCH \u2192"
          })]
        }), b && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            textAlign: "center",
            border: `1.5px solid ${s.green}44`
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 14,
              color: s.green,
              fontWeight: 700,
              marginBottom: 6
            },
            children: "\u2713 Ready"
          }), (0, a.jsxs)("div", {
            style: {
              color: s.soft,
              fontSize: 13,
              marginBottom: 12
            },
            children: [g.name, " ", b === "bat" ? "bat" : "bowl", " first vs ", h.name]
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
            },
            onClick: () => l({
              batFirst: b === "bat" ? "player" : "opp",
              oppTeamId: h.id
            }),
            children: "\u26A1 START MATCH \u2192"
          })]
        })]
      })]
    })
  }

  function Ev({
    players: e,
    initialOrder: t,
    onConfirm: n,
    onCancel: l
  }) {
    let i = {};
    e.forEach(f => {
      i[f.name] = f
    });
    let o = t && t.length === e.length && t.every(f => i[f]) ? t : wo(e).map(f => f.name),
      [r, u] = (0, D.useState)(o),
      d = (f, c) => {
        let g = f + c;
        if (g < 0 || g >= r.length) return;
        let h = [...r];
        [h[f], h[g]] = [h[g], h[f]], u(h)
      };
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexShrink: 0
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "SET BATTING ORDER"
        }), (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: "Top of the list opens the batting. New batsmen walk in in this order."
        })]
      }), (0, a.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "8px 16px"
        },
        children: r.map((f, c) => {
          let g = i[f];
          return g ? (0, a.jsxs)("div", {
            style: {
              ...y.card,
              padding: "9px 12px",
              marginBottom: 6,
              display: "flex",
              alignItems: "center",
              gap: 10
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 16,
                fontWeight: 700,
                color: s.gold,
                width: 24,
                textAlign: "center"
              },
              children: c + 1
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 15,
                  fontWeight: 700
                },
                children: g.name
              }), (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 6,
                  marginTop: 2
                },
                children: [Dl(g.role), (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.blue
                  },
                  children: ["BAT ", g.bat]
                }), g.form > 5 && (0, a.jsx)("span", {
                  style: {
                    fontSize: 11,
                    color: s.gold
                  },
                  children: "\u{1F525}"
                })]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: 4
              },
              children: [(0, a.jsx)("button", {
                onClick: () => d(c, -1),
                disabled: c === 0,
                style: {
                  ...y.btn("#1A2235", c === 0 ? s.muted : s.soft, c === 0 ? .4 : 1),
                  width: 42,
                  padding: "5px"
                },
                children: "\u25B2"
              }), (0, a.jsx)("button", {
                onClick: () => d(c, 1),
                disabled: c === r.length - 1,
                style: {
                  ...y.btn("#1A2235", c === r.length - 1 ? s.muted : s.soft, c === r.length - 1 ? .4 : 1),
                  width: 42,
                  padding: "5px"
                },
                children: "\u25BC"
              })]
            })]
          }, f) : null
        })
      }), (0, a.jsxs)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0,
          display: "flex",
          gap: 8
        },
        children: [(0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.soft),
            flex: 1
          },
          onClick: l,
          children: "Cancel"
        }), (0, a.jsx)("button", {
          style: {
            ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
            flex: 2
          },
          onClick: () => n(r),
          children: "\u2713 Confirm Order"
        })]
      })]
    })
  }

  function Wy({
    fix: e,
    playerTeamId: t,
    playerXI: n,
    playerSubs: l,
    batFirst: i,
    oppTeamId: o,
    onComplete: r,
    batOrderNames: u,
    captainName: d
  }) {
    let f = M[t],
      c = M[o],
      g = al[e.venue] || al["Gujarat International Ground"],
      h = (0, D.useMemo)(() => Ll(c.players), [o]),
      v = (0, D.useMemo)(() => By(n, d), [n, d]),
      A = i === "player",
      w = A ? v : h,
      R = A ? h : v,
      b = A ? h : v,
      p = A ? v : h;

    function x(O, _, P, Re = null, He, st) {
      let xe;
      if (He && u && u.length) {
        let ln = {};
        O.forEach(S => {
          ln[S.name] = S
        }), xe = u.map(S => ln[S]).filter(Boolean), O.forEach(S => {
          xe.some(U => U.name === S.name) || xe.push(S)
        }), xe.length !== O.length && (xe = wo(O))
      } else xe = wo(O);
      let Me = {};
      return xe.forEach(ln => {
        Me[ln.name] = {
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          out: !1
        }
      }), {
        inningsNum: P,
        target: Re,
        playerBats: He,
        playerBowls: st,
        batXI: O,
        bowlXI: _,
        order: xe,
        striker: xe[0],
        nonStriker: xe[1],
        nextBatIdx: 2,
        batScores: Me,
        bowlerUsage: {},
        bowlerFigures: {},
        total: 0,
        wickets: 0,
        overNum: 1,
        overHistory: [],
        impactUsed: !1,
        phase: st ? "PICK_BOWLER" : "AWAIT_OVER",
        currentBowler: null,
        lastOver: null
      }
    }
    let [T, E] = (0, D.useState)(() => x(w, R, 1, null, A, !A)), [z, k] = (0, D.useState)(null), [m, B] = (0, D.useState)("INN1"), [C, H] = (0, D.useState)(() => !A), [$, W] = (0, D.useState)(null), [Y, K] = (0, D.useState)(null), [re, V] = (0, D.useState)("plan"), [X, ce] = (0, D.useState)(null), [be, Ie] = (0, D.useState)(!1), [Qe, ie] = (0, D.useState)(!1), [Ue, ze] = (0, D.useState)(!1), [de, Yt] = (0, D.useState)("Balanced"), [fe, nn] = (0, D.useState)("BATSMAN"), Mt = (0, D.useRef)(null), te = m === "INN1" ? T : z, Ae = m === "INN1" ? E : k;
    (0, D.useEffect)(() => {
      Mt.current && (Mt.current.scrollTop = Mt.current.scrollHeight)
    }, [te?.overHistory?.length]);

    function De(O, _, P) {
      let {
        order: Re,
        nextBatIdx: He,
        striker: st,
        nonStriker: xe,
        bowlerUsage: Me,
        bowlerFigures: ln,
        total: S,
        wickets: U,
        overNum: j,
        batScores: ee,
        inningsNum: oe,
        target: ae,
        playerBats: ge
      } = O, ne = Ey(Re, He, st, xe, _, j, U, S, ae, g, ge ? de : "Balanced", ge ? 0 : ll, ge ? ll : 0, ge ? null : P || null), rt = {
        ...Me,
        [_.name]: (Me[_.name] || 0) + 1
      }, mt = {
        ...ln
      };
      mt[_.name] || (mt[_.name] = {
        overs: 0,
        runs: 0,
        wickets: 0
      }), mt[_.name] = {
        overs: mt[_.name].overs + 1,
        runs: mt[_.name].runs + ne.runs,
        wickets: mt[_.name].wickets + ne.wkts
      };
      let fa = S + ne.runs,
        Ul = U + ne.wkts,
        xt = {
          ...ee
        };
      ne.balls.forEach(pe => {
        xt[pe.batter] || (xt[pe.batter] = {
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          out: !1
        }), pe.r === "W" ? xt[pe.batter] = {
          ...xt[pe.batter],
          out: !0
        } : xt[pe.batter] = {
          ...xt[pe.batter],
          runs: xt[pe.batter].runs + pe.runs,
          balls: xt[pe.batter].balls + 1,
          fours: xt[pe.batter].fours + (pe.r === "4" ? 1 : 0),
          sixes: xt[pe.batter].sixes + (pe.r === "6" ? 1 : 0)
        }
      });
      let jl = [];
      Object.keys(xt).forEach(pe => {
        let Ln = ee[pe] && ee[pe].runs || 0,
          ga = xt[pe].runs,
          ha = pe.split(" ").pop();
        Ln < 50 && ga >= 50 && ga < 100 && jl.push(`\u2B50 Fifty for ${ha} (${ga})`), Ln < 100 && ga >= 100 && jl.push(`\u{1F4AF} Hundred for ${ha}!`)
      }), [50, 100, 150, 200, 250].forEach(pe => {
        S < pe && fa >= pe && jl.push(`\u{1F522} ${pe} up`)
      });
      {
        let pe = ln[_.name] && ln[_.name].wickets || 0,
          Ln = mt[_.name].wickets,
          ga = _.name.split(" ").pop();
        [3, 4, 5].forEach(ha => {
          pe < ha && Ln >= ha && jl.push(`\u{1F3AF} ${ga} \u2014 ${ha} wickets!`)
        })
      }
      let Pe = _.name.split(" ").pop(),
        yi = ne.balls.filter(pe => pe.r === "6").length,
        kt = null;
      if (P && !ge) {
        let pe = tl[P],
          Ln = pe && _.bowl < pe.risk?.threshold;
        Ln && ne.runs >= 14 ? kt = `${pe?.label} gone wrong \u2014 ${Pe} couldn't execute it and the batter capitalised.` : Ln && ne.wkts >= 1 ? kt = `Wayward ${pe?.label} from ${Pe} but it catches the edge \u2014 luck of the game!` : pe && !Ln && ne.wkts >= 1 ? kt = `The ${pe?.label} works perfectly \u2014 ${Pe} finds the breakthrough!` : pe && !Ln && ne.runs <= 3 && (kt = `Brilliant execution \u2014 ${Pe}'s ${pe?.label} keeps them quiet.`)
      }
      kt || (ne.wkts >= 2 ? kt = `Double blow! ${Pe} tears through the order.` : ne.wkts === 1 && ne.runs >= 12 ? kt = "A wicket but plenty of runs \u2014 a wild, see-sawing over." : ne.wkts === 1 ? kt = `The breakthrough \u2014 ${Pe} gets the wicket.` : ne.runs >= 20 ? kt = `Mayhem! ${ne.runs} off the over and ${Pe} is rattled.` : ne.runs >= 15 ? kt = `Huge over \u2014 ${ne.runs} runs, and the momentum swings.` : yi >= 2 ? kt = `Maximum carnage \u2014 ${yi} sixes launched.` : ne.runs <= 2 ? kt = `Superb over from ${Pe}, just ${ne.runs} off it \u2014 pressure building.` : ne.runs <= 5 && (kt = `Tight from ${Pe}, only ${ne.runs}.`));
      let Gl = {
          over: j,
          runs: ne.runs,
          wkts: ne.wkts,
          bowler: _.name,
          total: fa,
          totalWkts: Ul,
          balls: ne.balls,
          striker: st.name,
          note: kt,
          milestones: jl,
          ballType: P || null
        },
        Ot = Ul >= 10 || j >= 20 || ae !== null && fa >= ae;
      return {
        ...O,
        striker: ne.nextStriker,
        nonStriker: ne.nextNonStriker,
        nextBatIdx: ne.nextBatIdx,
        bowlerUsage: rt,
        bowlerFigures: mt,
        total: fa,
        wickets: Ul,
        overNum: j + 1,
        overHistory: [...O.overHistory, Gl],
        batScores: xt,
        currentBowler: _,
        lastOver: Gl,
        phase: Ot ? "COMPLETE" : O.playerBowls ? "PICK_BOWLER" : "AWAIT_OVER"
      }
    }

    function Ee(O, _) {
      if (H(!1), W(null), K(null), ce(null), Ie(!1), re === "ball") {
        let P = te;
        ce({
          bowler: O,
          ballNum: 1,
          runsTally: 0,
          wktsTally: 0,
          balls: [],
          striker: P.striker,
          nonStriker: P.nonStriker,
          nextBatIdx: P.nextBatIdx,
          ballTypeKey: _ || null
        }), Ie(!0), K(null)
      } else {
        let P = De(te, O, _);
        Ae(P), P.phase === "PICK_BOWLER" ? H(!0) : P.phase === "COMPLETE" && Ct(P)
      }
    }

    function at(O) {
      if (!X) return;
      let {
        bowler: _,
        ballNum: P,
        runsTally: Re,
        wktsTally: He,
        balls: st,
        striker: xe,
        nonStriker: Me,
        nextBatIdx: ln
      } = X, S = te, U = S.playerBats ? 0 : ll, j = S.playerBats ? ll : 0, ee = zy(xe, _, S.overNum, g, S.battingIntent || de, U, j, O || null), oe = [...st, {
        b: P,
        r: ee.r,
        runs: ee.runs,
        batter: xe.name,
        ballType: O
      }], ae = Re, ge = He, Ye = xe, Ze = Me, pt = ln;
      if (ee.r === "W" ? (ge++, S.wickets + ge < 10 && pt < S.order.length && (Ye = S.order[pt], pt++)) : (ae += ee.runs, ee.runs % 2 === 1 && ([Ye, Ze] = [Ze, Ye])), P >= 6 || S.wickets + ge >= 10 || S.target !== null && S.total + ae >= S.target) {
        let ne = ae,
          rt = ge;
        [Ye, Ze] = [Ze, Ye];
        let mt = {
          ...S.bowlerFigures
        };
        mt[_.name] || (mt[_.name] = {
          overs: 0,
          runs: 0,
          wickets: 0
        }), mt[_.name] = {
          overs: mt[_.name].overs + 1,
          runs: mt[_.name].runs + ne,
          wickets: mt[_.name].wickets + rt
        };
        let fa = {
            ...S.bowlerUsage,
            [_.name]: (S.bowlerUsage[_.name] || 0) + 1
          },
          Ul = S.total + ne,
          xt = S.wickets + rt,
          jl = S.overNum + 1,
          Pe = {
            ...S.batScores
          };
        oe.forEach(Ot => {
          Pe[Ot.batter] || (Pe[Ot.batter] = {
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            out: !1
          }), Ot.r === "W" ? Pe[Ot.batter] = {
            ...Pe[Ot.batter],
            out: !0
          } : Pe[Ot.batter] = {
            ...Pe[Ot.batter],
            runs: Pe[Ot.batter].runs + Ot.runs,
            balls: Pe[Ot.batter].balls + 1,
            fours: Pe[Ot.batter].fours + (Ot.r === "4" ? 1 : 0),
            sixes: Pe[Ot.batter].sixes + (Ot.r === "6" ? 1 : 0)
          }
        });
        let yi = {
            over: S.overNum,
            runs: ne,
            wkts: rt,
            bowler: _.name,
            total: Ul,
            totalWkts: xt,
            balls: oe,
            striker: xe.name,
            note: null,
            milestones: [],
            ballType: "ball-by-ball"
          },
          kt = xt >= 10 || S.overNum >= 20 || S.target !== null && Ul >= S.target,
          Gl = {
            ...S,
            striker: Ye,
            nonStriker: Ze,
            nextBatIdx: pt,
            bowlerUsage: fa,
            bowlerFigures: mt,
            total: Ul,
            wickets: xt,
            overNum: jl,
            overHistory: [...S.overHistory, yi],
            batScores: Pe,
            currentBowler: _,
            lastOver: yi,
            phase: kt ? "COMPLETE" : S.playerBowls ? "PICK_BOWLER" : "AWAIT_OVER"
          };
        ce(null), Ie(!1), K(null), Ae(Gl), Gl.phase === "PICK_BOWLER" ? H(!0) : Gl.phase === "COMPLETE" && Ct(Gl)
      } else ce({
        bowler: _,
        ballNum: P + 1,
        runsTally: ae,
        wktsTally: ge,
        balls: oe,
        striker: Ye,
        nonStriker: Ze,
        nextBatIdx: pt,
        ballTypeKey: null
      }), K(null), Ie(!0)
    }

    function fi() {
      let O = rd(te.bowlXI, te.bowlerUsage, te.overNum, te.currentBowler?.name),
        _ = De(te, O);
      Ae(_), _.phase === "COMPLETE" && Ct(_)
    }

    function xn() {
      H(!1);
      let O = te,
        _ = 0;
      for (; O.phase !== "COMPLETE" && _ < 60;) {
        let P = rd(O.bowlXI, O.bowlerUsage, O.overNum, O.currentBowler?.name);
        O = De(O, P), _++
      }
      Ae(O), O.phase === "COMPLETE" && Ct(O)
    }

    function Wl(O) {
      ze(!1), ie(!1), Ae(_ => {
        if (_.impactUsed) return _;
        let P = {
          ..._.batScores,
          [O.name]: {
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            out: !1
          }
        };
        return {
          ..._,
          impactUsed: !0,
          striker: O,
          batScores: P,
          phase: _.playerBowls ? "PICK_BOWLER" : "AWAIT_OVER"
        }
      })
    }

    function An(O, _) {
      ze(!1), Ae(P => {
        if (P.impactUsed) return P;
        let Re = [...P.bowlXI.filter(He => He.name !== _.name && He.name !== O.name), O];
        return {
          ...P,
          impactUsed: !0,
          bowlXI: Re,
          phase: "PICK_BOWLER"
        }
      }), H(!0)
    }

    function Hl(O) {
      nn(O), H(!1), ie(!1), ze(!0)
    }

    function Ct(O) {
      if (m === "INN1") B("INTERVAL"), setTimeout(() => {
        let _ = x(b, p, 2, O.total + 1, !A, A);
        k(_), B("INN2"), H(A)
      }, 300);
      else {
        let _ = T,
          P = O,
          Re = A ? f.short : c.short,
          He = A ? c.short : f.short,
          st, xe;
        P.total > _.total ? (xe = A ? o : t, st = `${He} won by ${10-P.wickets} wickets`) : P.total === _.total ? (xe = null, st = "Match tied") : (xe = A ? t : o, st = `${Re} won by ${_.total-P.total} runs`), B("DONE"), r({
          inn1: _,
          inn2: P,
          result: st,
          winner: xe,
          bat1: Re,
          bat2: He,
          fix: e,
          firstBatTeamId: A ? t : o
        })
      }
    }
    if (m === "DONE" || m === "INTERVAL" || !te) return (0, a.jsx)("div", {
      style: {
        ...y.app,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100dvh"
      },
      children: (0, a.jsxs)("div", {
        style: {
          textAlign: "center",
          padding: 24
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 32,
            marginBottom: 8
          },
          children: m === "DONE" ? "\u2705" : "\u{1F501}"
        }), (0, a.jsx)("div", {
          style: {
            color: s.gold
          },
          children: m === "DONE" ? "Match Complete" : "Starting 2nd Innings..."
        })]
      })
    });
    let {
      total: it,
      wickets: Kt,
      overHistory: N,
      overNum: q,
      striker: I,
      nonStriker: J,
      batScores: Q,
      bowlerFigures: Z,
      bowlerUsage: Se,
      target: G,
      playerBats: F,
      playerBowls: Oe,
      impactUsed: Ve,
      phase: ot
    } = te, wn = sd(te.bowlXI, Se).filter(O => O.name !== te.currentBowler?.name), pn = V1(te.bowlXI, Se), da = te.order.slice(te.nextBatIdx).filter(O => O.name !== I?.name && O.name !== J?.name), Wt = te.bowlXI.filter(O => (Se[O.name] || 0) === 0 && O.name !== I?.name && O.name !== J?.name), Nn = q - 1, _l = Nn > 0 ? (it / Nn).toFixed(2) : "0.00", gi = Math.max(0, (21 - q) * 6), hi = G ? Math.max(0, G - it) : null, mr = hi !== null && gi > 0 ? (hi * 6 / gi).toFixed(2) : null, zo = F ? f.short : c.short;
    return (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${(F?f:c).color}1A 0%,#070B14 100%)`,
          borderBottom: `1px solid ${(F?f:c).color}44`
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start"
          },
          children: [(0, a.jsxs)("div", {
            children: [(0, a.jsxs)("div", {
              style: {
                ...y.label
              },
              children: [m === "INN1" ? "1ST" : "2ND", " INNINGS \xB7 ", F ? f.name : c.name, " BATTING"]
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 12,
                color: s.soft,
                marginTop: 2
              },
              children: e.venue.split(" ").slice(0, 3).join(" ")
            })]
          }), (0, a.jsxs)("div", {
            style: {
              textAlign: "right"
            },
            children: [(0, a.jsxs)("div", {
              style: {
                fontSize: 44,
                fontWeight: 800,
                color: s.gold,
                lineHeight: 1,
                textShadow: `0 0 20px ${s.gold}55`
              },
              children: [it, (0, a.jsxs)("span", {
                style: {
                  fontSize: 26,
                  color: s.soft
                },
                children: ["/", Kt]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 12,
                color: s.muted
              },
              children: [q - 1, " overs"]
            })]
          })]
        }), G && (0, a.jsxs)("div", {
          style: {
            marginTop: 6,
            background: `${s.blue}18`,
            borderRadius: 10,
            padding: "7px 12px",
            display: "flex",
            justifyContent: "space-between",
            border: `1px solid ${s.blue}33`
          },
          children: [(0, a.jsxs)("span", {
            style: {
              fontSize: 13,
              color: s.soft
            },
            children: ["Target ", (0, a.jsx)("strong", {
              style: {
                color: s.gold
              },
              children: G
            })]
          }), (0, a.jsxs)("span", {
            style: {
              fontSize: 13,
              color: s.soft
            },
            children: ["Need ", (0, a.jsx)("strong", {
              style: {
                color: G - it <= 0 ? s.green : s.gold
              },
              children: Math.max(0, G - it)
            }), " off ", Math.max(0, (21 - q) * 6), "b"]
          })]
        }), (I || J) && (0, a.jsx)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginTop: 8
          },
          children: [I, J].filter(Boolean).map((O, _) => (0, a.jsxs)("div", {
            style: {
              flex: 1,
              background: _ === 0 ? `${s.gold}14` : s.card,
              borderRadius: 10,
              padding: "6px 10px",
              border: _ === 0 ? `1px solid ${s.gold}44` : `1px solid ${s.border}`
            },
            children: [(0, a.jsx)("div", {
              style: {
                ...y.label,
                color: _ === 0 ? s.gold : s.muted
              },
              children: _ === 0 ? "\u2605 STRIKER" : "NON-STRIKER"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 14,
                fontWeight: 700,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                marginTop: 2
              },
              children: (O.name || "").split(" ").pop()
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 13,
                color: s.soft
              },
              children: [Q[O.name]?.runs || 0, " ", (0, a.jsxs)("span", {
                style: {
                  color: s.muted,
                  fontSize: 11
                },
                children: ["(", Q[O.name]?.balls || 0, ")"]
              })]
            })]
          }, O.name))
        }), N.length > 0 && (() => {
          let O = N.flatMap(He => He.balls).slice(-12),
            _ = 0;
          O.forEach(He => {
            He.r === "6" ? _ += 22 : He.r === "4" ? _ += 14 : He.r === "W" ? _ -= 30 : He.r === "0" ? _ -= 5 : _ += (He.runs || 0) * 3
          }), _ = Math.max(-100, Math.min(100, _));
          let P = (_ + 100) / 2,
            Re = _ >= 0;
          return (0, a.jsxs)("div", {
            style: {
              marginTop: 10
            },
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
                marginBottom: 3
              },
              children: [(0, a.jsx)("span", {
                style: {
                  color: Re ? s.muted : s.red,
                  fontWeight: 600
                },
                children: "\u25C0 BOWLING"
              }), (0, a.jsx)("span", {
                style: {
                  color: s.gold,
                  letterSpacing: 1.5,
                  fontWeight: 700
                },
                children: "MOMENTUM"
              }), (0, a.jsx)("span", {
                style: {
                  color: Re ? s.green : s.muted,
                  fontWeight: 600
                },
                children: "BATTING \u25B6"
              })]
            }), (0, a.jsxs)("div", {
              style: {
                height: 8,
                borderRadius: 5,
                background: s.card,
                position: "relative",
                overflow: "hidden",
                boxShadow: "inset 0 1px 4px rgba(0,0,0,.5)"
              },
              children: [(0, a.jsx)("div", {
                style: {
                  position: "absolute",
                  left: "50%",
                  top: 0,
                  bottom: 0,
                  width: 1,
                  background: s.borderHi
                }
              }), (0, a.jsx)("div", {
                style: {
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  borderRadius: 5,
                  left: Re ? "50%" : `${P}%`,
                  right: Re ? `${100-P}%` : "50%",
                  background: Re ? `linear-gradient(90deg,${s.green},${s.green}88)` : `linear-gradient(90deg,${s.red}88,${s.red})`,
                  transition: "all .4s"
                }
              })]
            })]
          })
        })()]
      }), (0, a.jsxs)("div", {
        ref: Mt,
        style: {
          overflowY: "auto",
          height: "calc(100dvh - 280px)",
          padding: "8px 16px"
        },
        children: [N.map((O, _) => (0, a.jsxs)("div", {
          style: {
            ...y.overCard,
            opacity: _ === N.length - 1 ? 1 : .65
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 6
            },
            children: [(0, a.jsxs)("div", {
              style: {
                fontSize: 13,
                color: s.muted
              },
              children: ["Ov ", O.over, " \xB7 ", (0, a.jsx)("span", {
                style: {
                  color: s.soft
                },
                children: (O.bowler || "").split(" ").pop()
              }), O.ballType && tl[O.ballType] && (0, a.jsx)("span", {
                style: {
                  fontSize: 10,
                  color: s.gold,
                  marginLeft: 4
                },
                children: tl[O.ballType].emoji
              }), (0, a.jsxs)("span", {
                style: {
                  color: s.text
                },
                children: [" to ", (O.striker || "").split(" ").pop()]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 8
              },
              children: [O.wkts > 0 && (0, a.jsxs)("span", {
                style: {
                  color: s.red,
                  fontSize: 13,
                  fontWeight: 700
                },
                children: ["-", O.wkts, "W"]
              }), (0, a.jsx)("span", {
                style: {
                  fontSize: 16,
                  fontWeight: 700,
                  color: O.runs >= 14 ? s.green : O.runs <= 4 ? s.red : s.text
                },
                children: O.runs
              })]
            })]
          }), (0, a.jsx)("div", {
            style: {
              display: "flex",
              gap: 4,
              flexWrap: "wrap"
            },
            children: O.balls.map((P, Re) => (0, a.jsx)("div", {
              style: y.ballChip(P.r),
              children: P.r
            }, Re))
          }), _ === N.length - 1 && O.balls.length > 0 && (0, a.jsx)("div", {
            style: {
              marginTop: 8,
              borderTop: `1px solid ${s.border}`,
              paddingTop: 7,
              display: "flex",
              flexDirection: "column",
              gap: 4
            },
            children: O.balls.map((P, Re) => {
              let He = P.r === "W",
                st = P.r === "6",
                xe = P.r === "4",
                Me = He ? s.red : st ? s.gold : xe ? s.green : s.muted;
              return (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 6
                },
                children: [(0, a.jsxs)("span", {
                  style: {
                    fontSize: 10,
                    color: s.muted,
                    minWidth: 32,
                    paddingTop: 2,
                    fontVariantNumeric: "tabular-nums"
                  },
                  children: [O.over - 1, ".", Re + 1]
                }), (0, a.jsx)("span", {
                  style: {
                    fontSize: 12,
                    color: Me,
                    lineHeight: 1.4
                  },
                  children: J1(P, O.bowler, Re)
                })]
              }, Re)
            })
          }), O.milestones && O.milestones.length > 0 && (0, a.jsx)("div", {
            style: {
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
              marginTop: 6
            },
            children: O.milestones.map((P, Re) => (0, a.jsx)("span", {
              style: {
                fontSize: 11,
                fontWeight: 700,
                color: s.gold,
                background: `${s.gold}1A`,
                border: `1px solid ${s.gold}44`,
                borderRadius: 6,
                padding: "2px 7px"
              },
              children: P
            }, Re))
          }), O.note && (0, a.jsxs)("div", {
            style: {
              marginTop: 6,
              fontSize: 12,
              color: s.soft,
              fontStyle: "italic"
            },
            children: ["\u201C", O.note, "\u201D"]
          }), (0, a.jsxs)("div", {
            style: {
              marginTop: 4,
              fontSize: 12,
              color: s.muted
            },
            children: [O.total, "/", O.totalWkts, " after ", O.over, " overs"]
          })]
        }, _)), ot === "COMPLETE" && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginTop: 8,
            textAlign: "center",
            border: `1.5px solid ${s.gold}44`
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 18,
              fontWeight: 700,
              color: s.gold
            },
            children: "INNINGS COMPLETE"
          }), (0, a.jsxs)("div", {
            style: {
              color: s.soft,
              fontSize: 14
            },
            children: [it, "/", Kt, " (", N.length, " overs)"]
          }), m === "INN1" && (0, a.jsxs)("div", {
            style: {
              color: s.muted,
              fontSize: 13,
              marginTop: 4
            },
            children: ["Target: ", (0, a.jsx)("strong", {
              style: {
                color: s.gold
              },
              children: it + 1
            })]
          })]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "10px 16px",
          background: s.bg,
          borderTop: `1px solid ${s.border}`
        },
        children: [ot === "AWAIT_OVER" && (0, a.jsxs)(a.Fragment, {
          children: [(0, a.jsx)("div", {
            style: {
              display: "flex",
              gap: 6,
              marginBottom: 8
            },
            children: ["Attack", "Balanced", "Anchor"].map(O => (0, a.jsx)("button", {
              onClick: () => Yt(O),
              style: {
                flex: 1,
                ...y.btn(de === O ? O === "Attack" ? s.red : O === "Anchor" ? s.blue : s.green : "#1A2235", de === O ? "#fff" : s.soft),
                fontSize: 12,
                padding: "8px"
              },
              children: O === "Attack" ? "\u{1F525} Attack" : O === "Anchor" ? "\u{1F6E1} Anchor" : "\u2696 Balanced"
            }, O))
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 8
            },
            children: [!Ve && l.length > 0 && (0, a.jsx)("button", {
              style: {
                ...y.btn("#1A2235", s.gold),
                flex: 1,
                fontSize: 13,
                padding: "10px"
              },
              onClick: () => Hl("BATSMAN"),
              children: "\u26A1 Impact"
            }), (0, a.jsx)("button", {
              style: {
                ...y.btn("#1A2235", s.soft),
                flex: 1,
                fontSize: 13,
                padding: "10px"
              },
              onClick: xn,
              children: "\u23E9 Sim innings"
            }), (0, a.jsx)("button", {
              style: {
                ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
                flex: 2
              },
              onClick: fi,
              children: "Next Over \u2192"
            })]
          })]
        }), ot === "PICK_BOWLER" && !C && (0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8
          },
          children: [(0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.soft),
              flex: 1,
              fontSize: 13,
              padding: "10px"
            },
            onClick: xn,
            children: "\u23E9 Sim innings"
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
              flex: 2
            },
            onClick: () => H(!0),
            children: "\u{1F3B3} Pick Your Bowler \u2192"
          })]
        }), ot === "COMPLETE" && (0, a.jsx)("button", {
          style: {
            ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
          },
          onClick: () => Ct(te),
          children: m === "INN1" ? "\u{1F501} Start 2nd Innings \u2192" : "\u{1F3C1} See Result \u2192"
        })]
      }), be && X && (0, a.jsx)("div", {
        style: y.modal,
        children: (0, a.jsxs)("div", {
          style: y.modalBox,
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            },
            children: [(0, a.jsxs)("div", {
              style: {
                fontSize: 16,
                fontWeight: 700,
                color: s.gold
              },
              children: ["Over ", te.overNum, " \xB7 Ball ", X.ballNum]
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 13,
                color: s.soft
              },
              children: [X.runsTally, "/", X.wktsTally, " this over"]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 4,
              marginBottom: 12
            },
            children: [X.balls.map((O, _) => (0, a.jsx)("div", {
              style: {
                ...y.ballChip(O.r)
              },
              children: O.r
            }, _)), Array.from({
              length: 6 - X.balls.length
            }).map((O, _) => (0, a.jsx)("div", {
              style: {
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: s.faint,
                border: `1px dashed ${s.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 9,
                color: s.muted
              },
              children: X.balls.length + _ + 1 === X.ballNum ? "\u2022" : ""
            }, `e${_}`))]
          }), (0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 10,
              background: "#060A12",
              display: "flex",
              justifyContent: "space-between"
            },
            children: [(0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 10,
                  color: s.muted
                },
                children: "STRIKER"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 14,
                  fontWeight: 700,
                  color: s.gold
                },
                children: X.striker?.name?.split(" ").pop()
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 11,
                  color: s.soft
                },
                children: [te.batScores[X.striker?.name]?.runs || 0, "(", te.batScores[X.striker?.name]?.balls || 0, ")"]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                textAlign: "right"
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 10,
                  color: s.muted
                },
                children: "BOWLER"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 14,
                  fontWeight: 700
                },
                children: X.bowler?.name?.split(" ").pop()
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.soft
                },
                children: gy(X.bowler)
              })]
            })]
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.gold,
              fontWeight: 700,
              marginBottom: 8,
              letterSpacing: 1
            },
            children: "PICK NEXT DELIVERY"
          }), (0, a.jsx)("div", {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 5,
              marginBottom: 12
            },
            children: fy(X.bowler).map(O => (0, a.jsxs)("div", {
              onClick: () => K(Y === O.key ? null : O.key),
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 10px",
                borderRadius: 10,
                cursor: "pointer",
                border: `1.5px solid ${Y===O.key?s.gold+"88":s.border}`,
                background: Y === O.key ? `${s.gold}0E` : s.cardHi
              },
              children: [(0, a.jsx)("span", {
                style: {
                  fontSize: 20,
                  flexShrink: 0
                },
                children: O.emoji
              }), (0, a.jsxs)("div", {
                style: {
                  flex: 1
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: Y === O.key ? s.gold : s.text
                  },
                  children: O.label
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 10,
                    color: s.muted
                  },
                  children: O.desc
                }), O.risk && X.bowler?.bowl < O.risk.threshold && (0, a.jsxs)("div", {
                  style: {
                    fontSize: 10,
                    color: s.red
                  },
                  children: ["\u26A0\uFE0F Misfire risk at BWL ", X.bowler?.bowl]
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 10,
                  color: s.muted,
                  textAlign: "right",
                  flexShrink: 0,
                  minWidth: 36
                },
                children: [O.wicket > 1.2 && (0, a.jsx)("div", {
                  style: {
                    color: s.green
                  },
                  children: "\u2191 wkt"
                }), O.boundary > 1.2 && (0, a.jsx)("div", {
                  style: {
                    color: s.red
                  },
                  children: "\u2191 bdry"
                }), O.dot > 1.2 && (0, a.jsx)("div", {
                  style: {
                    color: s.blue
                  },
                  children: "\u2191 dots"
                }), O.boundary < .8 && (0, a.jsx)("div", {
                  style: {
                    color: s.blue
                  },
                  children: "\u2193 bdry"
                })]
              })]
            }, O.key))
          }), (0, a.jsx)("button", {
            disabled: !Y,
            style: {
              ...y.btn(Y ? `linear-gradient(135deg,${s.gold},#E8870A)` : "#1A2235", Y ? "#000" : s.muted),
              fontSize: 15,
              opacity: Y ? 1 : .5
            },
            onClick: () => {
              Y && at(Y)
            },
            children: Y ? `\u{1F3CF} Bowl Ball ${X.ballNum}: ${tl[Y]?.emoji} ${tl[Y]?.label}` : "\u2190 Select a delivery first"
          })]
        })
      }), C && (0, a.jsx)("div", {
        style: y.modal,
        children: (0, a.jsxs)("div", {
          style: y.modalBox,
          children: [(0, a.jsxs)("div", {
            style: {
              fontSize: 18,
              fontWeight: 700,
              color: s.gold,
              marginBottom: 4
            },
            children: ["\u{1F3B3} PICK BOWLER \u2014 Over ", q]
          }), (0, a.jsxs)("div", {
            style: {
              ...y.card,
              marginBottom: 10,
              background: "#060A12",
              padding: "10px 12px"
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 10,
                letterSpacing: 1.5,
                color: s.muted,
                fontWeight: 700,
                marginBottom: 8
              },
              children: "BOWLING MODE"
            }), (0, a.jsx)("div", {
              style: {
                display: "flex",
                gap: 6
              },
              children: [{
                key: "simple",
                label: "Bowler Only",
                icon: "\u{1F3B3}",
                desc: "Pick bowler, over auto-sims"
              }, {
                key: "plan",
                label: "Bowler + Plan",
                icon: "\u{1F4CB}",
                desc: "Choose delivery type for the over"
              }, {
                key: "ball",
                label: "Ball by Ball",
                icon: "\u{1F3CF}",
                desc: "Pick delivery before every ball"
              }].map(O => (0, a.jsxs)("button", {
                onClick: () => V(O.key),
                style: {
                  flex: 1,
                  ...y.btn(re === O.key ? `linear-gradient(135deg,${s.gold},#E8870A)` : "#1A2235", re === O.key ? "#000" : s.muted),
                  padding: "7px 4px",
                  fontSize: 10,
                  borderRadius: 9,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2
                },
                children: [(0, a.jsx)("span", {
                  style: {
                    fontSize: 16
                  },
                  children: O.icon
                }), (0, a.jsx)("span", {
                  style: {
                    fontWeight: 700,
                    fontSize: 10
                  },
                  children: O.label
                }), (0, a.jsx)("span", {
                  style: {
                    fontSize: 8,
                    opacity: .8,
                    textAlign: "center"
                  },
                  children: O.desc
                })]
              }, O.key))
            })]
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 13,
              color: s.muted,
              marginBottom: 10
            },
            children: re === "simple" ? "Select your bowler \u2014 the over will auto-simulate." : re === "plan" ? "Select your bowler, then choose a delivery type for the over." : "Select your bowler, then choose your delivery before each ball."
          }), (0, a.jsxs)("div", {
            style: {
              background: "#0D1120",
              borderRadius: 8,
              padding: "10px 12px",
              marginBottom: 10
            },
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline"
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 700,
                  color: s.text
                },
                children: [zo, " ", it, "/", Kt]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: s.muted
                },
                children: [Nn, " ov \xB7 CRR ", _l]
              })]
            }), G && (0, a.jsxs)("div", {
              style: {
                fontSize: 13,
                color: s.gold,
                marginTop: 4
              },
              children: ["Target ", G, " \xB7 Need ", hi, " off ", gi, "b \xB7 RRR ", mr]
            }), (0, a.jsx)("div", {
              style: {
                display: "flex",
                gap: 10,
                marginTop: 8
              },
              children: [I, J].filter(Boolean).map((O, _) => (0, a.jsxs)("div", {
                style: {
                  flex: 1,
                  fontSize: 13
                },
                children: [(0, a.jsxs)("span", {
                  style: {
                    color: _ === 0 ? s.gold : s.muted
                  },
                  children: [_ === 0 ? "\u2605 " : "", (O.name || "").split(" ").pop()]
                }), (0, a.jsxs)("span", {
                  style: {
                    color: s.soft
                  },
                  children: [" ", Q[O.name]?.runs || 0, "(", Q[O.name]?.balls || 0, ")"]
                })]
              }, O.name))
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 11,
                color: s.muted,
                marginTop: 6
              },
              children: ["Yet to bat: ", da.length ? da.map(O => O.name.split(" ").pop()).join(", ") : "\u2014 none left \u2014"]
            })]
          }), !Ve && l.length > 0 && (0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.gold),
              marginBottom: 10,
              fontSize: 13,
              padding: "9px"
            },
            onClick: () => Hl("BOWLER"),
            children: "\u26A1 Use Impact Player (extra bowler)"
          }), pn && (0, a.jsx)("div", {
            style: {
              background: `${s.gold}18`,
              border: `1px solid ${s.gold}44`,
              borderRadius: 10,
              padding: "8px 12px",
              marginBottom: 8,
              fontSize: 12,
              color: s.gold
            },
            children: "\u26A0\uFE0F All regular bowlers have completed their 4 overs. Any player can bowl \u2014 choose wisely."
          }), wn.map(O => {
            let _ = Z[O.name],
              P = 4 - (Se[O.name] || 0),
              Re = fy(O),
              He = gy(O),
              st = fd(O),
              xe = $?.name === O.name;
            return (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 8,
                border: `1.5px solid ${xe?s.gold+"88":pn&&O.bowl<52?s.gold+"44":s.border}`,
                background: xe ? `${s.gold}0A` : void 0
              },
              children: [(0, a.jsxs)("div", {
                onClick: () => {
                  re === "simple" ? Ee(O, null) : xe ? W(null) : (W(O), K(null))
                },
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  cursor: "pointer"
                },
                children: [(0, a.jsxs)("div", {
                  style: {
                    flex: 1
                  },
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 16,
                      fontWeight: 700
                    },
                    children: O.name
                  }), (0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      gap: 6,
                      marginTop: 2,
                      flexWrap: "wrap"
                    },
                    children: [(0, a.jsx)("span", {
                      style: {
                        ...y.tag(st === "spin" ? s.gold : s.blue),
                        fontSize: 9,
                        padding: "1px 6px"
                      },
                      children: st === "spin" ? "\u{1F300} Spin" : "\u{1F4A8} Pace"
                    }), (0, a.jsx)("span", {
                      style: {
                        fontSize: 12,
                        color: O.bowl >= 52 ? s.green : s.muted
                      },
                      children: He
                    }), (0, a.jsxs)("span", {
                      style: {
                        fontSize: 11,
                        color: s.muted
                      },
                      children: ["BWL ", O.bowl]
                    }), pn && O.bowl < 52 && (0, a.jsx)("span", {
                      style: {
                        ...y.tag(s.gold),
                        fontSize: 9,
                        padding: "1px 5px"
                      },
                      children: "Part-timer"
                    }), O.form > 5 && (0, a.jsx)("span", {
                      style: {
                        fontSize: 12,
                        color: s.gold
                      },
                      children: "\u{1F525}"
                    })]
                  })]
                }), (0, a.jsxs)("div", {
                  style: {
                    textAlign: "right"
                  },
                  children: [_ && (0, a.jsxs)("div", {
                    style: {
                      fontSize: 12,
                      color: s.soft
                    },
                    children: [_.overs, "-", _.runs, "-", _.wickets]
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 12,
                      color: P > 0 ? s.green : s.muted
                    },
                    children: P > 0 ? P + " ov left" : "open"
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 11,
                      color: xe ? s.gold : s.muted,
                      marginTop: 2
                    },
                    children: xe ? "\u25B2 pick delivery" : "\u25BC select"
                  })]
                })]
              }), xe && (0, a.jsxs)("div", {
                style: {
                  marginTop: 10,
                  borderTop: `1px solid ${s.border}`,
                  paddingTop: 10
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted,
                    marginBottom: 8,
                    letterSpacing: 1
                  },
                  children: "PICK YOUR DELIVERY"
                }), (0, a.jsx)("div", {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 6
                  },
                  children: Re.map(Me => (0, a.jsxs)("div", {
                    onClick: () => K(Y === Me.key ? null : Me.key),
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 10px",
                      borderRadius: 10,
                      cursor: "pointer",
                      border: `1.5px solid ${Y===Me.key?s.gold+"88":s.border}`,
                      background: Y === Me.key ? `${s.gold}0E` : s.cardHi
                    },
                    children: [(0, a.jsx)("span", {
                      style: {
                        fontSize: 20,
                        flexShrink: 0
                      },
                      children: Me.emoji
                    }), (0, a.jsxs)("div", {
                      style: {
                        flex: 1
                      },
                      children: [(0, a.jsx)("div", {
                        style: {
                          fontSize: 13,
                          fontWeight: 700,
                          color: Y === Me.key ? s.gold : s.text
                        },
                        children: Me.label
                      }), (0, a.jsx)("div", {
                        style: {
                          fontSize: 10,
                          color: s.muted,
                          marginTop: 1
                        },
                        children: Me.desc
                      }), Me.risk && O.bowl < Me.risk.threshold && (0, a.jsxs)("div", {
                        style: {
                          fontSize: 10,
                          color: s.red,
                          marginTop: 2
                        },
                        children: ["\u26A0\uFE0F Risky \u2014 ", O.name.split(" ")[0], " may misfire at BWL ", O.bowl]
                      })]
                    }), (0, a.jsxs)("div", {
                      style: {
                        fontSize: 10,
                        color: s.muted,
                        textAlign: "right",
                        flexShrink: 0,
                        minWidth: 40
                      },
                      children: [Me.wicket > 1.2 && (0, a.jsx)("div", {
                        style: {
                          color: s.green
                        },
                        children: "\u2191 wkt"
                      }), Me.wicket < .9 && (0, a.jsx)("div", {
                        style: {
                          color: s.muted
                        },
                        children: "\u2193 wkt"
                      }), Me.boundary > 1.2 && (0, a.jsx)("div", {
                        style: {
                          color: s.red
                        },
                        children: "\u2191 bdry"
                      }), Me.boundary < .8 && (0, a.jsx)("div", {
                        style: {
                          color: s.blue
                        },
                        children: "\u2193 bdry"
                      }), Me.dot > 1.2 && (0, a.jsx)("div", {
                        style: {
                          color: s.green
                        },
                        children: "\u2191 dots"
                      })]
                    })]
                  }, Me.key))
                }), (0, a.jsx)("button", {
                  style: {
                    ...y.btn(`linear-gradient(135deg,${s.gold},#E8870A)`, "#000"),
                    marginTop: 10,
                    fontSize: 14
                  },
                  onClick: () => Ee(O, Y || "seam_up"),
                  children: re === "ball" ? `\u{1F3CF} Start Over \u2014 Ball 1: ${Y?tl[Y]?.label:"pick a delivery first"}` : `\u{1F3B3} Bowl ${Y?tl[Y]?.label:"(default \u2014 seam up)"}`
                })]
              })]
            }, O.name)
          })]
        })
      }), Ue && (0, a.jsx)("div", {
        style: y.modal,
        children: (0, a.jsxs)("div", {
          style: y.modalBox,
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 18,
              fontWeight: 700,
              color: s.gold,
              marginBottom: 4
            },
            children: "\u26A1 IMPACT PLAYER"
          }), fe === "BATSMAN" ? (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 13,
                color: s.soft,
                marginBottom: 10
              },
              children: "Select your substitute. They come in to bat immediately \u2014 one-time use."
            }), l.map(O => (0, a.jsx)("div", {
              onClick: () => Wl(O),
              style: {
                ...y.card,
                cursor: "pointer",
                marginBottom: 8,
                border: `1px solid ${s.gold}33`
              },
              children: (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 10
                },
                children: [(0, a.jsxs)("div", {
                  style: {
                    flex: 1
                  },
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 16,
                      fontWeight: 700,
                      color: s.gold
                    },
                    children: O.name
                  }), (0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      gap: 6,
                      marginTop: 2
                    },
                    children: [Dl(O.role), (0, a.jsxs)("span", {
                      style: {
                        fontSize: 12,
                        color: s.blue
                      },
                      children: ["BAT ", O.bat]
                    }), O.form > 5 && (0, a.jsx)("span", {
                      style: {
                        fontSize: 12,
                        color: s.gold
                      },
                      children: "\u{1F525}"
                    })]
                  })]
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    color: s.green,
                    fontWeight: 700
                  },
                  children: "SEND IN \u2192"
                })]
              })
            }, O.name))]
          }) : (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 13,
                color: s.soft,
                marginBottom: 4
              },
              children: "Bring in an extra bowler. They replace someone who hasn't bowled yet."
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 12,
                color: s.muted,
                marginBottom: 10
              },
              children: "Choose sub \u2192 then choose who they replace:"
            }), l.map(O => (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 8,
                border: `1px solid ${s.gold}22`
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontWeight: 700,
                  fontSize: 15,
                  color: s.gold,
                  marginBottom: 6
                },
                children: [O.name, " ", (0, a.jsxs)("span", {
                  style: {
                    color: s.muted,
                    fontWeight: 400,
                    fontSize: 12
                  },
                  children: ["BWL ", O.bowl]
                })]
              }), Wt.length === 0 ? (0, a.jsx)("div", {
                style: {
                  color: s.muted,
                  fontSize: 13
                },
                children: "All players have bowled \u2014 cannot replace anyone"
              }) : Wt.slice(0, 4).map(_ => (0, a.jsxs)("button", {
                onClick: () => An(O, _),
                style: {
                  ...y.btn("#1A2235", s.soft),
                  marginBottom: 4,
                  fontSize: 13,
                  padding: "8px",
                  textAlign: "left"
                },
                children: ["\u2190 Replace ", _.name]
              }, _.name))]
            }, O.name))]
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("#0A0E1A", s.muted),
              marginTop: 4,
              fontSize: 13,
              padding: "10px"
            },
            onClick: () => {
              ze(!1), H(te.phase === "PICK_BOWLER"), ie(te.phase === "PICK_BATSMAN")
            },
            children: "\u2715 Cancel"
          })]
        })
      })]
    })
  }

  function Hy({
    matchData: e,
    playerTeamId: t,
    onContinue: n,
    seasonYear: l,
    coachLog: i
  }) {
    let {
      inn1: o,
      inn2: r,
      result: u,
      winner: d,
      bat1: f,
      bat2: c,
      report: g
    } = e, h = d === t, [v, A] = (0, D.useState)(!0), w = il(o.overHistory), R = il(r.overHistory), b = d ? M[d]?.short || d : null, p = Z1(o, r, f, c, b), x = p ? [p.runs > 0 || p.balls > 0 ? `${p.runs}(${p.balls})` : null, p.wkts > 0 ? `${p.wkts}/${p.conceded}` : null].filter(Boolean).join("  &  ") : "", T = (E, z, k) => (0, a.jsxs)("div", {
      style: {
        ...y.card,
        marginBottom: 10
      },
      children: [(0, a.jsxs)("div", {
        style: {
          fontSize: 13,
          fontWeight: 700,
          color: k,
          marginBottom: 6
        },
        children: [z, " \u2014 Batting"]
      }), (0, a.jsxs)("table", {
        style: {
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 12
        },
        children: [(0, a.jsx)("thead", {
          children: (0, a.jsxs)("tr", {
            style: {
              color: s.muted
            },
            children: [(0, a.jsx)("th", {
              style: {
                textAlign: "left",
                padding: "3px 4px"
              },
              children: "Batter"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "R"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "B"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "4/6"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "SR"
            })]
          })
        }), (0, a.jsx)("tbody", {
          children: [...E.batting].sort((m, B) => B.runs - m.runs).map(m => (0, a.jsxs)("tr", {
            style: {
              borderTop: `1px solid ${s.border}`
            },
            children: [(0, a.jsxs)("td", {
              style: {
                padding: "4px",
                fontWeight: 500
              },
              children: [m.name, " ", m.out ? "" : (0, a.jsx)("span", {
                style: {
                  color: s.green,
                  fontSize: 10
                },
                children: "not out"
              })]
            }), (0, a.jsx)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                fontWeight: 700
              },
              children: m.runs
            }), (0, a.jsx)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                color: s.soft
              },
              children: m.balls
            }), (0, a.jsxs)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                color: s.soft
              },
              children: [m.fours, "/", m.sixes]
            }), (0, a.jsx)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                color: s.soft
              },
              children: m.balls ? (m.runs / m.balls * 100).toFixed(0) : 0
            })]
          }, m.name))
        })]
      }), (0, a.jsx)("div", {
        style: {
          fontSize: 13,
          fontWeight: 700,
          color: k,
          margin: "10px 0 6px"
        },
        children: "Bowling"
      }), (0, a.jsxs)("table", {
        style: {
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 12
        },
        children: [(0, a.jsx)("thead", {
          children: (0, a.jsxs)("tr", {
            style: {
              color: s.muted
            },
            children: [(0, a.jsx)("th", {
              style: {
                textAlign: "left",
                padding: "3px 4px"
              },
              children: "Bowler"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "O"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "R"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "W"
            }), (0, a.jsx)("th", {
              style: {
                padding: "3px"
              },
              children: "Econ"
            })]
          })
        }), (0, a.jsx)("tbody", {
          children: [...E.bowling].sort((m, B) => B.wkts - m.wkts || m.runs - B.runs).map(m => (0, a.jsxs)("tr", {
            style: {
              borderTop: `1px solid ${s.border}`
            },
            children: [(0, a.jsx)("td", {
              style: {
                padding: "4px",
                fontWeight: 500
              },
              children: m.name
            }), (0, a.jsxs)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                color: s.soft
              },
              children: [Math.floor(m.balls / 6), ".", m.balls % 6]
            }), (0, a.jsx)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                color: s.soft
              },
              children: m.runs
            }), (0, a.jsx)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                fontWeight: 700,
                color: s.red
              },
              children: m.wkts
            }), (0, a.jsx)("td", {
              style: {
                padding: "4px",
                textAlign: "center",
                color: s.soft
              },
              children: m.balls ? (m.runs / (m.balls / 6)).toFixed(1) : "0.0"
            })]
          }, m.name))
        })]
      })]
    });
    return (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsx)("div", {
        style: y.hdr,
        children: (0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "MATCH RESULT"
        })
      }), (0, a.jsxs)("div", {
        style: {
          padding: "16px",
          overflowY: "auto"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.card,
            background: `linear-gradient(135deg,${h?s.green:s.red}22,${h?"#064E3B":"#3D0000"})`,
            border: `1.5px solid ${h?s.green:s.red}55`,
            textAlign: "center",
            padding: 20,
            marginBottom: 14
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 40,
              marginBottom: 6
            },
            children: h ? "\u{1F3C6}" : "\u{1F614}"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 22,
              fontWeight: 700,
              color: h ? s.green : s.red
            },
            children: h ? "VICTORY!" : d === null ? "TIED" : "DEFEAT"
          }), (0, a.jsx)("div", {
            style: {
              color: "#94A3B8",
              fontSize: 15,
              marginTop: 4,
              fontWeight: 600
            },
            children: u
          })]
        }), (() => {
          let E = di[t];
          if (!E) return null;
          let z = h && (e?.fix?.isPlayoff === !0 || e?.fix?.isPlayoffMatch === !0),
            k = h && (e?.fix?.isFinal === !0 || e?.fix?.playoffStage === "FINAL" || e?.fix?.label === "Final"),
            m = wv(t, h, u, l || 1, z, k),
            B = h ? s.green : s.red;
          return (0, a.jsxs)("div", {
            style: {
              ...y.card,
              border: `1px solid ${B}33`,
              background: `${B}0A`,
              marginBottom: 14,
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              padding: "12px 14px"
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 22,
                flexShrink: 0
              },
              children: E.thumb
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 10,
                  color: s.muted,
                  letterSpacing: 1.5,
                  fontWeight: 700,
                  marginBottom: 4
                },
                children: [E.title.toUpperCase(), " \xB7 ", M[t]?.name || t]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 14,
                  color: s.soft,
                  lineHeight: 1.5,
                  fontStyle: "italic"
                },
                children: ['"', m, '"']
              })]
            })]
          })
        })(), p && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${s.gold}66`,
            background: `${s.gold}11`,
            marginBottom: 14,
            display: "flex",
            alignItems: "center",
            gap: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 30
            },
            children: "\u{1F3C5}"
          }), (0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.gold,
                letterSpacing: 1,
                fontWeight: 700
              },
              children: "PLAYER OF THE MATCH"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 16,
                fontWeight: 700,
                color: s.text
              },
              children: [p.name, " ", (0, a.jsxs)("span", {
                style: {
                  fontSize: 12,
                  color: s.muted,
                  fontWeight: 500
                },
                children: ["(", p.team, ")"]
              })]
            }), x && (0, a.jsx)("div", {
              style: {
                fontSize: 13,
                color: s.soft,
                marginTop: 1
              },
              children: x
            })]
          })]
        }), (0, a.jsx)("div", {
          style: {
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginBottom: 14
          },
          children: [
            [f, o],
            [c, r]
          ].map(([E, z]) => (0, a.jsxs)("div", {
            style: {
              ...y.card,
              textAlign: "center"
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted
              },
              children: E
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 28,
                fontWeight: 700,
                color: s.gold
              },
              children: [z.total, "/", z.wickets]
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 12,
                color: s.muted
              },
              children: ["(", z.overHistory.length, " ov)"]
            })]
          }, E))
        }), [{
          inn: o,
          name: f,
          col: s.gold
        }, {
          inn: r,
          name: c,
          col: s.blue
        }].map(({
          inn: E,
          name: z,
          col: k
        }) => (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 10
          },
          children: [(0, a.jsxs)("div", {
            style: {
              fontSize: 12,
              color: s.muted,
              marginBottom: 6
            },
            children: [z, " \u2014 over by over"]
          }), (0, a.jsx)("div", {
            style: {
              display: "flex",
              flexWrap: "wrap",
              gap: 3
            },
            children: E.overHistory.map(m => (0, a.jsx)("div", {
              style: {
                width: 30,
                height: 26,
                borderRadius: 6,
                background: m.wkts > 0 ? s.red + "22" : m.runs >= 12 ? k + "33" : "#1A2235",
                border: `1px solid ${m.wkts>0?s.red+"55":m.runs>=12?k+"55":"#2A3A50"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                color: m.wkts > 0 ? s.red : m.runs >= 12 ? k : s.muted
              },
              children: m.runs
            }, m.over))
          })]
        }, z)), (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.gold),
            marginBottom: 12,
            fontSize: 13,
            padding: "10px"
          },
          onClick: () => A(E => !E),
          children: v ? "\u25B2 Hide full scorecard" : "\u25BC Show full scorecard"
        }), v && (0, a.jsxs)(a.Fragment, {
          children: [T(w, f, s.gold), T(R, c, s.blue)]
        }), g && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1px solid ${s.gold}33`,
            marginBottom: 14
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              marginBottom: 6
            },
            children: "\u{1F4DD} MATCH REPORT"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              lineHeight: 1.7,
              color: s.soft
            },
            children: g
          })]
        }), !g && (0, a.jsx)("div", {
          style: {
            ...y.card,
            color: s.muted,
            fontSize: 13,
            textAlign: "center",
            padding: 16
          },
          children: "Generating match report..."
        }), (0, a.jsx)("button", {
          style: {
            ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
          },
          onClick: n,
          children: "\u2190 Back to Season"
        }), (0, a.jsx)("div", {
          style: {
            height: 20
          }
        })]
      })]
    })
  }

  // Playoffs cannot end level: a tie goes to the team that finished higher in the
// league. Also repairs brackets saved before this rule, which had no winner.
function lcbSettle(p,x,order,name){
const higher=(a,b)=>order.indexOf(a)<=order.indexOf(b)?a:b;
const done=m=>m&&m.t1&&m.t2&&m.result&&!m.winner?{...m,winner:higher(m.t1,m.t2),result:`Match tied \u2014 ${name(higher(m.t1,m.t2))} go through (higher league finish)`}:m;
let q={...p,qf1:done(p.qf1),eli:done(p.eli)},stage=x;
if(q.qf1.winner&&q.eli.winner){
const loser=q.qf1.winner===q.qf1.t1?q.qf1.t2:q.qf1.t1;
if(q.qf2.t1!==loser||q.qf2.t2!==q.eli.winner){q.qf2={t1:loser,t2:q.eli.winner,winner:null,result:null};q.final={t1:null,t2:null,winner:null,result:null};stage="QF2"}
}
q.qf2=done(q.qf2);
if(q.qf1.winner&&q.qf2.winner&&(q.final.t1!==q.qf1.winner||q.final.t2!==q.qf2.winner)){q.final={t1:q.qf1.winner,t2:q.qf2.winner,winner:null,result:null};stage="FINAL"}
q.final=done(q.final);
return[q,stage]}
function Cv({
    table: e,
    playerTeamId: t,
    playerXI: n,
    playerSubs: l,
    onSeasonEnd: i,
    onMatchDone: o,
    onBracketUpdate: r,
    onSave: u,
    bracket: d,
    stage: f,
    seasonYear: c,
    coachLog: g
  }) {
    let h = Object.entries(e).sort(([, V], [, X]) => X.pts - V.pts || X.nrr - V.nrr),
      v = Object.keys(M),
      A = h.map(([V]) => V),
      w = (() => {
        let V = A.slice(0, 4);
        for (; V.length < 4;) {
          let X = v.find(ce => !V.includes(ce));
          if (!X) break;
          V.push(X)
        }
        return V
      })(),
      R = M[t],
      b = {
        qf1: {
          t1: w[0] || v[0],
          t2: w[1] || v[1],
          winner: null,
          result: null
        },
        eli: {
          t1: w[2] || v[2],
          t2: w[3] || v[3],
          winner: null,
          result: null
        },
        qf2: {
          t1: null,
          t2: null,
          winner: null,
          result: null
        },
        final: {
          t1: null,
          t2: null,
          winner: null,
          result: null
        }
      },
      [p,x]=lcbSettle(d||b,f||"QF1",A,V=>M[V]?.name||V);function lcbWin(V,X,ce){if(ce.winner)return ce;let Ie=A.indexOf(V)<=A.indexOf(X)?V:X;return{...ce,winner:Ie,result:`Match tied \u2014 ${M[Ie]?.name||Ie} go through (higher league finish)`}}function T(V) {
      let X = typeof V == "function" ? V(p) : V;
      r?.(X, x)
    }

    function E(V) {
      r?.(p, V)
    }
    let [z, k] = (0, D.useState)(null), [m, B] = (0, D.useState)(null);

    function C(V, X, ce) {
      if (V === t || X === t) k({
        t1id: V,
        t2id: X,
        fix: {
          home: V,
          away: X,
          venue: M[V].ground,
          date: new Date,
          id: 99
        },
        onDone: ce
      });
      else {
        let be=lcbWin(V,X,Cy(V,X,M[V].ground));ce(be.winner,be.result)
      }
    }

    function H() {
      C(p.qf1.t1, p.qf1.t2, (V, X) => {
        let ce = {
          ...p,
          qf1: {
            ...p.qf1,
            winner: V,
            result: X
          }
        };
        r?.(ce, "ELI"), o?.(ce, "ELI")
      })
    }

    function $() {
      C(p.eli.t1, p.eli.t2, (V, X) => {
        let ce = p.qf1.winner,
          be = p.qf1.t1 === ce ? p.qf1.t2 : p.qf1.t1,
          Ie = {
            ...p,
            eli: {
              ...p.eli,
              winner: V,
              result: X
            },
            qf2: {
              t1: be,
              t2: V,
              winner: null,
              result: null
            }
          };
        r?.(Ie, "QF2"), o?.(Ie, "QF2")
      })
    }

    function W() {
      C(p.qf2.t1, p.qf2.t2, (V, X) => {
        let ce = {
          ...p,
          qf2: {
            ...p.qf2,
            winner: V,
            result: X
          },
          final: {
            t1: p.qf1.winner,
            t2: V,
            winner: null,
            result: null
          }
        };
        r?.(ce, "FINAL"), o?.(ce, "FINAL")
      })
    }

    function Y() {
      C(p.final.t1, p.final.t2, (V, X) => {
        let ce = {
          ...p,
          final: {
            ...p.final,
            winner: V,
            result: X
          }
        };
        r?.(ce, "DONE"), o?.(ce, "DONE")
      })
    }
    if (z && !m) {
      let V = z.t1id === t;
      return (0, a.jsx)(Wy, {
        fix: z.fix,
        playerTeamId: t,
        playerXI: n,
        playerSubs: l,
        batFirst: "player",
        oppTeamId: V ? z.t2id : z.t1id,
        onComplete: X => {
          let ce=z.onDone;X=lcbWin(z.t1id,z.t2id,X),ce(X.winner,X.result),B(X),k(null)
        }
      })
    }
    if (m && !z) return (0, a.jsx)(Hy, {
      matchData: m,
      playerTeamId: t,
      seasonYear: c,
      coachLog: g,
      onContinue: () => {
        B(null)
      }
    });
    let K = x === "DONE" ? p.final.winner : null,
      re = [{
        key: "qf1",
        label: "QUALIFIER 1",
        info: "Winner \u2192 Final. Loser gets 2nd chance.",
        m: p.qf1,
        action: H,
        active: x === "QF1"
      }, {
        key: "eli",
        label: "ELIMINATOR",
        info: "Loser eliminated.",
        m: p.eli,
        action: $,
        active: x === "ELI"
      }, {
        key: "qf2",
        label: "QUALIFIER 2",
        info: "Winner \u2192 Final.",
        m: p.qf2,
        action: W,
        active: x === "QF2"
      }, {
        key: "final",
        label: "\u{1F3C6} FINAL",
        info: "T20 Champion",
        m: p.final,
        action: Y,
        active: x === "FINAL"
      }];
    return (0, a.jsxs)("div", {
      style: y.app,
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        },
        children: [(0, a.jsxs)("div", {
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 21,
              fontWeight: 700,
              color: s.gold
            },
            children: "T20 PLAYOFFS"
          }), (0, a.jsx)("div", {
            style: {
              color: s.muted,
              fontSize: 13
            },
            children: "Top 4 teams battle for the trophy"
          })]
        }), (0, a.jsx)("button", {
          onClick: () => u?.(p, x),
          style: {
            background: `linear-gradient(135deg,${s.green},#059669)`,
            border: "none",
            borderRadius: 10,
            color: "#fff",
            padding: "7px 14px",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: .3,
            boxShadow: `0 2px 10px ${s.green}44`
          },
          children: "\u{1F4BE} Save"
        })]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "14px 16px",
          overflowY: "auto"
        },
        children: [K && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            textAlign: "center",
            padding: 24,
            border: `2px solid ${s.gold}`,
            marginBottom: 14
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 48,
              marginBottom: 8
            },
            children: "\u{1F3C6}"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 22,
              fontWeight: 700,
              color: s.gold
            },
            children: "T20 CHAMPION \u{1F3C6}"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 28,
              fontWeight: 700,
              marginTop: 4,
              color: K === t ? s.green : s.text
            },
            children: M[K]?.name || K || "Champion"
          }), K === t && (0, a.jsx)("div", {
            style: {
              color: s.green,
              fontSize: 18,
              marginTop: 8
            },
            children: "\u{1F389} YOU DID IT!"
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
              marginTop: 16
            },
            onClick: () => {
              let V = p.final.t1 === K ? p.final.t2 : p.final.t1;
              i(K, V, w)
            },
            children: "\u{1F3C1} End Season"
          })]
        }), re.map(({
          key: V,
          label: X,
          info: ce,
          m: be,
          action: Ie,
          active: Qe
        }) => {
          if (!be?.t1) return null;
          let ie = be.t1 === t || be.t2 === t;
          return (0, a.jsxs)("div", {
            style: {
              ...y.card,
              border: `1.5px solid ${Qe?s.gold+"55":s.border}`,
              marginBottom: 10
            },
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8
              },
              children: [(0, a.jsxs)("div", {
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: Qe ? s.gold : s.muted
                  },
                  children: X
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted
                  },
                  children: ce
                })]
              }), be.result && (0, a.jsx)("span", {
                style: {
                  ...y.tag(be.winner === t ? s.green : be.winner === null ? s.gold : s.red),
                  fontSize: 11
                },
                children: be.winner === t ? "WIN" : be.winner === null ? "NR" : "LOSS"
              })]
            }), (0, a.jsx)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 10
              },
              children: [be.t1, be.t2].map((Ue, ze) => Ue ? (0, a.jsxs)("div", {
                style: {
                  flex: 1,
                  textAlign: "center"
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 20
                  },
                  children: Ue && Ao(Ue)
                }), (0, a.jsx)("div", {
                  style: {
                    fontWeight: 700,
                    fontSize: 14,
                    color: Ue === t ? R.color : s.text
                  },
                  children: Ue
                }), be.winner === Ue && (0, a.jsx)("div", {
                  style: {
                    fontSize: 11,
                    color: s.green,
                    marginTop: 2
                  },
                  children: "\u2713 Won"
                })]
              }, Ue) : (0, a.jsx)("div", {
                style: {
                  flex: 1,
                  textAlign: "center",
                  color: s.muted
                },
                children: "TBD"
              }, ze))
            }), be.result && (0, a.jsx)("div", {
              style: {
                fontSize: 12,
                color: s.soft,
                marginTop: 6,
                textAlign: "center"
              },
              children: be.result
            }), Qe && !be.result && be.t1 && be.t2 && (0, a.jsx)("button", {
              style: {
                ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
                marginTop: 10
              },
              onClick: Ie,
              children: ie ? "\u25B6 PLAY THIS MATCH" : "\u26A1 Simulate Match"
            })]
          }, V)
        })]
      })]
    })
  }

  function kv({
    onSelect: e,
    hasSave: t,
    onResume: n,
    onManageSaves: l,
    hasAuctionSave: i,
    onResumeAuction: o,
    difficulty: r,
    onSetDifficulty: u,
    onBack: d
  }) {
    let [f, c] = (0, D.useState)(0), g = {
      Easy: {
        label: "Easy",
        desc: "Your players get the rub of the green. AI bids conservatively. Match outcomes favour you on the margins.",
        col: s.green
      },
      Pro: {
        label: "Pro",
        desc: "A fair contest. AI bids at market value. Matches go to the better side on the day.",
        col: s.gold
      },
      Legend: {
        label: "Legend",
        desc: "The AI plays out of its skin. Squads are optimised against you. Every decision costs.",
        col: s.red
      }
    };
    return f === 1 ? (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${s.gold}18,#07090F)`,
          borderBottom: `1px solid ${s.gold}44`,
          flexShrink: 0
        },
        children: [(0, a.jsxs)("button", {
          onClick: () => c(0),
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 18,
            cursor: "pointer",
            padding: "0 0 8px 0",
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 20
            },
            children: "\u2039"
          }), " Back"]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10
          },
          children: [(0, a.jsx)("div", {
            style: {
              width: 40,
              height: 40,
              borderRadius: 10,
              background: `${s.gold}22`,
              border: `1.5px solid ${s.gold}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20
            },
            children: "\u{1F3DF}\uFE0F"
          }), (0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 18,
                fontWeight: 800,
                color: s.gold
              },
              children: "Fictional Squads"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted
              },
              children: "Jump straight into the season"
            })]
          })]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "14px 16px"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(s.gold),
            marginBottom: 14,
            textAlign: "center",
            padding: 18
          },
          children: [(0, a.jsx)(sr, {
            size: 1.5,
            glow: !0
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              fontWeight: 700,
              color: s.gold,
              marginTop: 12
            },
            children: "Win the T20L"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.soft,
              marginTop: 4
            },
            children: "Win 2 of 3 seasons \u2192 qualify for the ICL"
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 12,
              color: s.gold
            },
            children: "HOW IT WORKS \u2014 STEP BY STEP"
          }), [{
            n: 1,
            icon: "\u{1F3D9}\uFE0F",
            t: "Pick your franchise",
            d: "Choose from 10 city teams. Each has a fictional 2026-style squad, a coach, and an owner with specific expectations."
          }, {
            n: 2,
            icon: "\u{1F4CB}",
            t: "Grand Mission briefing",
            d: "Before Season 1, you're told the full 3-season arc. Win 2 T20Ls to reach the International Champions League."
          }, {
            n: 3,
            icon: "\u{1F9E2}",
            t: "Owner briefing",
            d: "Each season starts with your owner setting targets. Make the playoffs at minimum. Win the title if possible."
          }, {
            n: 4,
            icon: "\u{1F3CF}",
            t: "Build your XI",
            d: "Select 11 players from your squad plus 4 Impact Subs. Choose your captain and batting order."
          }, {
            n: 5,
            icon: "\u26A1",
            t: "The 70-match season",
            d: "The T20 League has 70 league matches across all 10 teams \u2014 your franchise plays 14 of them. Add 4 playoff matches and the full tournament runs to 74. Every one of your 14 fixtures is interactive \u2014 you pick batting intent and bowlers ball by ball."
          }, {
            n: 6,
            icon: "\u{1F3AF}",
            t: "Impact Player",
            d: "Once per match, swap a player mid-game. Use it to bring in an extra bowler or a power hitter at the right moment."
          }, {
            n: 7,
            icon: "\u{1F3C6}",
            t: "Playoffs",
            d: "Top 4 teams enter QF1 \u2192 Eliminator \u2192 QF2 \u2192 Final. Win the T20L Final to add to your title tally."
          }, {
            n: 8,
            icon: "\u{1F4CA}",
            t: "Coach Report",
            d: "After each season: points breakdown, cumulative leaderboard vs all 9 coaches, owner verdict on your contract."
          }, {
            n: 9,
            icon: "\u{1F504}",
            t: "Retentions (Season 2+)",
            d: "Keep up to 6 players at fixed slab prices (\u20B918Cr, \u20B914Cr, \u20B911Cr\u2026). Rest go back into the auction pool."
          }].map((h, v) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 10,
              padding: "8px 0",
              borderBottom: v < 8 ? `1px solid ${s.border}` : ""
            },
            children: [(0, a.jsx)("div", {
              style: {
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: `${s.gold}22`,
                border: `1px solid ${s.gold}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 700,
                color: s.gold,
                flexShrink: 0,
                marginTop: 2
              },
              children: h.n
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  color: s.text,
                  marginBottom: 2
                },
                children: [h.icon, " ", h.t]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted,
                  lineHeight: 1.6
                },
                children: h.d
              })]
            })]
          }, v))]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12,
            background: "#080510"
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 10,
              color: "#A855F7"
            },
            children: "THE ULTIMATE PRIZE"
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 14
            },
            children: [(0, a.jsx)(rr, {
              size: 1.3,
              glow: !0
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 12,
                color: s.soft,
                lineHeight: 1.7
              },
              children: ["Win the T20L in 2 of your 3 seasons and you qualify for the ", (0, a.jsx)("strong", {
                style: {
                  color: "#A855F7"
                },
                children: "International Champions League"
              }), " \u2014 8 league champions, one tournament, the grandest stage in world cricket."]
            })]
          })]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.gold},#E8870A)`, "#000"),
            fontSize: 17,
            boxShadow: `0 6px 20px ${s.gold}44`
          },
          onClick: () => e("real"),
          children: "\u{1F3DF}\uFE0F Play with Real Squads \u2192"
        })
      })]
    }) : f === 2 ? (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${s.blue}18,#07090F)`,
          borderBottom: `1px solid ${s.blue}44`,
          flexShrink: 0
        },
        children: [(0, a.jsxs)("button", {
          onClick: () => c(0),
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 18,
            cursor: "pointer",
            padding: "0 0 8px 0",
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 20
            },
            children: "\u2039"
          }), " Back"]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10
          },
          children: [(0, a.jsx)("div", {
            style: {
              width: 40,
              height: 40,
              borderRadius: 10,
              background: `${s.blue}22`,
              border: `1.5px solid ${s.blue}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20
            },
            children: "\u{1F528}"
          }), (0, a.jsxs)("div", {
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 18,
                fontWeight: 800,
                color: s.blue
              },
              children: "Mega Auction"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted
              },
              children: "Build your dream squad from scratch"
            })]
          })]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "14px 16px"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(s.blue),
            marginBottom: 14,
            textAlign: "center",
            padding: 18
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 48,
              marginBottom: 8
            },
            children: "\u{1F528}"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              fontWeight: 700,
              color: s.blue
            },
            children: "\u20B9120 Cr. 180+ players. 10 teams."
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.soft,
              marginTop: 4
            },
            children: "Outbid 9 AI personas to build your perfect XI."
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 12,
              color: s.blue
            },
            children: "AUCTION MECHANICS"
          }), [{
            n: 1,
            icon: "\u{1F4E6}",
            t: "Category order",
            d: "Players come up in structured sets: \u{1F3CF} Batsmen \u2192 \u{1F4A8} Fast Bowlers \u2192 \u{1F300} Spinners \u2192 \u{1F504} All-rounders \u2192 \u{1F9E4} Wicket-keepers. Within each set, most expensive first."
          }, {
            n: 2,
            icon: "\u{1F4B0}",
            t: "Reserve prices",
            d: "Every player opens at their reserve price \u2014 max \u20B92 Cr for elites like Kohli or Bumrah. Bidding starts there and climbs through competition."
          }, {
            n: 3,
            icon: "\u2B06\uFE0F",
            t: "Bidding",
            d: "Tap 'Bid' to raise by the fixed increment. Tap 'Pass' to skip. Set a 'Max' ceiling and let Auto-bid run the war for you step by step."
          }, {
            n: 4,
            icon: "\u{1F916}",
            t: "9 AI personas",
            d: "Each AI team has a personality: Gal\xE1cticos (spend big on stars), Bargain Hunters (underbid and hope), Need-Driven (fill gaps at any price), Balanced (market value bidders)."
          }, {
            n: 5,
            icon: "\u2708\uFE0F",
            t: "Overseas limit",
            d: "Max 8 overseas players in squad, but only 4 can play in any XI. Balance your slots carefully at the auction table."
          }, {
            n: 6,
            icon: "\u26A0\uFE0F",
            t: "Purse discipline",
            d: "Never exhaust your purse early. Reserve \u20B920-30 Cr for keepers and bowlers \u2014 they come in the final sets when most teams are desperate."
          }, {
            n: 7,
            icon: "\u2705",
            t: "Done bidding",
            d: "Tap 'AI takes the rest' when satisfied. The phone completes all remaining squads automatically."
          }, {
            n: 8,
            icon: "\u{1F4BE}",
            t: "Save the auction",
            d: "Tap 'Save' at any time to save your progress. You can resume from the main menu later \u2014 your bids and the entire pool state are preserved."
          }].map((h, v) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 10,
              padding: "8px 0",
              borderBottom: v < 7 ? `1px solid ${s.border}` : ""
            },
            children: [(0, a.jsx)("div", {
              style: {
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: `${s.blue}22`,
                border: `1px solid ${s.blue}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 700,
                color: s.blue,
                flexShrink: 0,
                marginTop: 2
              },
              children: h.n
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 13,
                  fontWeight: 700,
                  color: s.text,
                  marginBottom: 2
                },
                children: [h.icon, " ", h.t]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted,
                  lineHeight: 1.6
                },
                children: h.d
              })]
            })]
          }, v))]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 8
            },
            children: "AUCTION STRATEGY TIPS"
          }), ["Bid aggressively on your first-choice captain \u2014 you can't undo a loss at the top of the pool.", "Let AI overpay for the top 3-4 stars. Your edge is in the middle overs \u2014 spinners and all-rounders.", "A \u20B92 Cr keeper at the end of the auction is often worth more than a \u20B912 Cr opener if you're short on bowling.", "Auto-bid with a ceiling \u2014 it frees you to watch the pool while the system fights on your behalf."].map((h, v) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 8,
              padding: "5px 0",
              borderBottom: v < 3 ? `1px solid ${s.border}` : ""
            },
            children: [(0, a.jsx)("span", {
              style: {
                color: s.gold,
                fontSize: 13,
                flexShrink: 0
              },
              children: "\u{1F4A1}"
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.soft,
                lineHeight: 1.6
              },
              children: h
            })]
          }, v))]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${s.blue},#2355A8)`, "#fff"),
            fontSize: 17,
            boxShadow: `0 6px 20px ${s.blue}44`
          },
          onClick: () => e("auction"),
          children: "\u{1F528} Enter the Auction \u2192"
        })
      })]
    }) : (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexDirection: "column",
          alignItems: "flex-start",
          flexShrink: 0
        },
        children: [(0, a.jsxs)("button", {
          onClick: d,
          style: {
            background: "none",
            border: "none",
            color: s.muted,
            fontSize: 18,
            cursor: "pointer",
            padding: "0 0 8px 0",
            fontFamily: "inherit",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            gap: 4
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 20
            },
            children: "\u2039"
          }), " Back"]
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 800,
            color: s.gold
          },
          children: "Choose Your Path"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 12,
            color: s.muted,
            marginTop: 2
          },
          children: "How do you want to build your squad?"
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "14px 16px"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 14
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 10
            },
            children: "DIFFICULTY"
          }), (0, a.jsx)("div", {
            style: {
              display: "flex",
              gap: 6,
              marginBottom: 8
            },
            children: ["Easy", "Pro", "Legend"].map(h => (0, a.jsx)("button", {
              onClick: () => u && u(h),
              style: {
                flex: 1,
                ...y.btn((r || "Pro") === h ? g[h].col : "#1A2235", (r || "Pro") === h ? "#000" : s.soft),
                fontSize: 13,
                padding: "9px",
                border: "none"
              },
              children: h
            }, h))
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 12,
              color: s.muted,
              lineHeight: 1.5
            },
            children: g[r || "Pro"].desc
          })]
        }), t && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${s.green}66`,
            background: `linear-gradient(135deg,${s.green}10,${s.card})`,
            marginBottom: 12
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 28
              },
              children: "\u23EF\uFE0F"
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 700,
                  color: s.green
                },
                children: "Resume Season"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "Continue your saved campaign"
              })]
            })]
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#10B981,#059669)", "#fff"),
              fontSize: 14
            },
            onClick: n,
            children: "\u25B6 Continue Saved Season"
          })]
        }), i && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${s.blue}66`,
            background: `linear-gradient(135deg,${s.blue}10,${s.card})`,
            marginBottom: 12
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 10
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 28
              },
              children: "\u{1F528}"
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 700,
                  color: s.blue
                },
                children: "Resume Auction"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "Pick up your auction where you left off"
              })]
            })]
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#2D7DD2,#17479E)", "#fff"),
              fontSize: 14
            },
            onClick: o,
            children: "\u25B6 Continue Auction"
          })]
        }), l && (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.gold),
            marginBottom: 14,
            fontSize: 13,
            padding: "11px"
          },
          onClick: l,
          children: "\u{1F4C2} Manage Saves"
        }), (0, a.jsx)("div", {
          style: {
            ...y.label,
            marginBottom: 10
          },
          children: "NEW GAME"
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${s.gold}55`,
            marginBottom: 12,
            background: `linear-gradient(145deg,${s.gold}08,${s.card})`
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12
            },
            children: [(0, a.jsx)("div", {
              style: {
                width: 48,
                height: 48,
                borderRadius: 12,
                background: `${s.gold}18`,
                border: `1.5px solid ${s.gold}44`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                flexShrink: 0
              },
              children: "\u{1F3DF}\uFE0F"
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 17,
                  fontWeight: 800,
                  color: s.gold
                },
                children: "Real Squads"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "Current 2026 rosters \xB7 Jump straight in"
              })]
            })]
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 12,
              color: s.soft,
              lineHeight: 1.7,
              marginBottom: 12
            },
            children: "Your squad is pre-built from real 2026 player data. Focus on match strategy and the race for the title. Perfect for first-time players."
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 8
            },
            children: [(0, a.jsx)("button", {
              style: {
                ...y.btn(`linear-gradient(135deg,${s.gold},#E8870A)`, "#000"),
                flex: 2,
                fontSize: 14
              },
              onClick: () => e("real"),
              children: "\u25B6 Play Now"
            }), (0, a.jsx)("button", {
              style: {
                flex: 1,
                background: `${s.gold}15`,
                border: `1px solid ${s.gold}44`,
                borderRadius: 10,
                color: s.gold,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit"
              },
              onClick: () => c(1),
              children: "How it works"
            })]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${s.blue}55`,
            marginBottom: 12,
            background: `linear-gradient(145deg,${s.blue}08,${s.card})`
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12
            },
            children: [(0, a.jsx)("div", {
              style: {
                width: 48,
                height: 48,
                borderRadius: 12,
                background: `${s.blue}18`,
                border: `1.5px solid ${s.blue}44`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                flexShrink: 0
              },
              children: "\u{1F528}"
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 17,
                  fontWeight: 800,
                  color: s.blue
                },
                children: "Mega Auction"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "180 players \xB7 \u20B9120 Cr \xB7 10 teams bidding"
              })]
            })]
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 12,
              color: s.soft,
              lineHeight: 1.7,
              marginBottom: 12
            },
            children: "All players go under the hammer. You and 9 AI teams each have \u20B9120 Cr. Outbid them to build your dream squad \u2014 then take it through the full season."
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 8
            },
            children: [(0, a.jsx)("button", {
              style: {
                ...y.btn(`linear-gradient(135deg,${s.blue},#2355A8)`, "#fff"),
                flex: 2,
                fontSize: 14
              },
              onClick: () => e("auction"),
              children: "\u{1F528} Enter Auction"
            }), (0, a.jsx)("button", {
              style: {
                flex: 1,
                background: `${s.blue}15`,
                border: `1px solid ${s.blue}44`,
                borderRadius: 10,
                color: s.blue,
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit"
              },
              onClick: () => c(2),
              children: "How it works"
            })]
          })]
        })]
      })]
    })
  }

  function Ov({
    playerTeamId: e,
    onComplete: t,
    resumeState: n,
    onExit: l,
    seasonYear: i,
    lastSeasonStats: o,
    lastTable: r,
    lastChampion: u,
    lastFinalist: d,
    playerRetainedNames:f,playerRetainedObjects:c,lcbCareer:lcbCareer}){let g=M[e],
      h = (0, D.useRef)(null);
    if (!h.current) {
      if (n) h.current = {
        teams: n.teams,
        pool: n.pool,
        idx: n.idx || 0,
        unsold: n.unsold || [],
        log: n.log || []
      };
      else {
        let J = {},
          Q = ["galacticos", "bargain", "needdriven", "balanced", "needdriven", "galacticos", "bargain", "balanced", "needdriven"],
          Z = 0;
        Object.keys(M).forEach(F => {
          let Oe = F === e ? f || M[F]._retainedNames || [] : M[F]._retainedNames || [],
            Ve = F === e && c || M[F]._retainedObjects,
            ot = Ve && Ve.length > 0 ? Ve.filter(Wt => Oe.includes(Wt.name)) : F === e ? [] : M[F].players.filter(Wt => Oe.includes(Wt.name)),
            wn = [18, 14, 11, 18, 14],
            pn = ot.reduce((Wt, Nn, _l) => Wt + (wn[_l] || 4), 0),
            da = Math.max(20, si - pn);
          J[F] = {
            id: F,
            purse: da,
            squad: ot.map(Wt => ({
              ...Wt,
              paid: wn[Math.min(ot.indexOf(Wt), 4)] || 4
            })),
            persona: F === e ? null : Q[Z++ % Q.length],
            retained: Oe
          }
        });
        let Se = new Set(Object.values(J).flatMap(F => F.retained || [])),
          G = Y1().filter(F => !Se.has(F.name));
        h.current = {
          teams: J,
          pool: G,
          idx: 0,
          unsold: [],
          log: []
        }
      }
      let N = h.current.teams[e],
        q = f || M[e]._retainedNames || [],
        I = c || M[e]._retainedObjects;
      if (N && q.length > 0 && N.squad.length < q.length) {
        let J = [18, 14, 11, 18, 14],
          Q = I && I.length > 0 ? I.filter(Z => q.includes(Z.name)) : [];
        if (Q.length > 0) {
          N.squad = Q.map((Se, G) => ({
            ...Se,
            paid: J[G] || 4
          })), N.retained = q;
          let Z = Q.reduce((Se, G, F) => Se + (J[F] || 4), 0);
          N.purse = Math.max(20, si - Z)
        }
      }
    }
    let [v, A] = (0, D.useState)(null), [w, R] = (0, D.useState)(!1), [b, p] = (0, D.useState)(!1), [x, T] = (0, D.useState)(e), [, E] = (0, D.useState)(0), z = () => E(N => N + 1), [lcbMsg,lcbSetMsg]=(0,D.useState)(""),[k,m]=(0,D.useState)(!n),[B,C]= (0, D.useState)(null), [H, $] = (0, D.useState)(!1), [W, Y] = (0, D.useState)(""), K = (0, D.useRef)(!1), re = (0, D.useRef)(null), V = (0, D.useRef)(null);
    (0, D.useEffect)(() => {
      k || Ie(h.current.idx || 0)
    }, [k]);

    function X(){try{let N=h.current;return N?(by({career:lcbCareer&&lcbCareer(),playerTeamId:e,
          pool: N.pool,
          idx: N.idx,
          teams: N.teams,
          unsold: N.unsold,
          log: N.log
        }), !0) : !1
      } catch {
        return !1
      }
    }

    function ce() {
      let N = h.current;
      if (by({
          playerTeamId: e,
          pool: N.pool,
          idx: N.idx,
          teams: N.teams,
          unsold: N.unsold,
          log: N.log
        }), typeof window < "u") try {
        window.alert("Auction saved. Resume it from the main menu.")
      } catch {}
      l && l()
    }

    function be(N) {
      let q = h.current,
        I = {};
      return Object.keys(q.teams).forEach(J => {
        J !== e && (I[J] = q1(q.teams[J], N))
      }), I
    }

    function Ie(N) {
      let q = h.current;
      if(N>=q.pool.length){q.idx=N;de();return}q.idx=N,X();
      let I = q.pool[N],
        J = dr(I),
        Q = be(I),
        Z = Object.entries(Q).filter(([, Ve]) => Ve >= J).sort((Ve, ot) => ot[1] - Ve[1]),
        Se = Z[0] ? Z[0][0] : null,
        G = Z[0] ? Z[0][1] : 0,
        F = Z[1] ? Z[1][1] : 0,
        Oe = {
          player: I,
          bid: J,
          bidder: Se,
          baseP: J,
          aiMaxes: Q,
          topAI: Se,
          topMax: G,
          secondMax: F
        };
      V.current = Oe, A(Oe)
    }

    function Qe(N, q, I) {
      let J = h.current;
      q && (q.paid = I, J.teams[N].squad.push(q), J.teams[N].purse = nt(J.teams[N].purse - I), J.log.unshift({
        name: q.name,
        team: N,
        price: I,
        you: N === e
      }), J.log.length > 6 && J.log.pop())
    }

    function ie() {
      K.current = !1, $(!1), re.current = null, C(null), Y(""), Ie(h.current.idx + 1)
    }

    function Ue(N) {
      let q = h.current,
        I = N || V.current || v;
      if (!I || !I.player) return;
      let J = I.bidder === null ? I.baseP : nt(I.bid + ua(I.bid)),
        Q = nt(J + ua(J));
      if (I.topMax >= I.baseP && Q <= I.topMax) {
        let Z = {
          ...I,
          bid: Q,
          bidder: I.topAI
        };
        if (V.current = Z, A(Z), K.current && re.current) {
          let Se = q.teams[e],
            G = nt(Q + ua(Q)),
            F = Math.max(0, ca - (Se.squad.length + 1)),
            Oe = nt(F * od),
            Ve = G <= nt(Se.purse - Oe),
            ot = I.player.overseas && Et(Se.squad).ov >= Mn,
            wn = Se.squad.length >= ri;
          G <= re.current && Ve && !ot && !wn ? setTimeout(() => Ue(Z), 320) : (K.current = !1, $(!1))
        }
      } else Qe(e, I.player, J), ie()
    }

    function ze() {
      let N = h.current,
        q = V.current || v;
      if (q.bidder === null || q.topMax < q.baseP) N.unsold.push(q.player);
      else {
        let I = Math.max(q.bid, Math.min(q.topMax, nt(q.secondMax + ua(q.secondMax))));
        Qe(q.topAI, q.player, nt(Math.max(q.baseP, I)))
      }
      ie()
    }

    function de() {
      let N = h.current;
      if (N) {
        try {
          N.unsold = K1(N.teams, N.unsold, e)
        } catch (q) {
          console.warn("aucAutoFill error:",q)}X(),fe(!1),R(!0)}
    }
    let [Yt, fe] = (0, D.useState)(!1), nn = (0, D.useRef)(!1);

    function Mt() {
      fe(!0), requestAnimationFrame(() => {
        setTimeout(() => {
          if (nn.current) return;
          let N = h.current;
          if (N) {
            for (let q = N.idx; q < N.pool.length; q++) {
              let I = N.pool[q],
                J = dr(I),
                Q = be(I),
                Z = Object.entries(Q).filter(([, Oe]) => Oe >= J).sort((Oe, Ve) => Ve[1] - Oe[1]),
                Se = Z[0] ? Z[0][0] : null,
                G = Z[0] ? Z[0][1] : 0,
                F = Z[1] ? Z[1][1] : 0;
              if (Se === null || G < J) N.unsold.push(I);
              else {
                let Oe = Math.max(J, Math.min(G, nt(F + ua(F))));
                Qe(Se, I, nt(Oe))
              }
            }
            N.idx = N.pool.length, nn.current = !0, de()
          }
        }, 250)
      })
    }
    if (k) {
      let N = i || 1,
        q = N === 1,
        I = o ? To(o) : null,
        J = r ? Object.entries(r).sort(([, G], [, F]) => F.pts - G.pts || F.nrr - G.nrr).slice(0, 4).map(([G, F]) => ({
          id: G,
          ...F
        })) : [],
        Q = (M[e]._retainedNames || []).length,
        Z = M[e]._retainedNames || [],
        Se = h.current.teams[e]?.purse || si;
      return (0, a.jsxs)("div", {
        style: {
          ...y.app,
          height: "100dvh",
          display: "flex",
          flexDirection: "column"
        },
        children: [(0, a.jsx)("div", {
          style: {
            ...y.hdr,
            background: `linear-gradient(180deg,${g.color}22,#07090F)`,
            borderBottom: `1px solid ${g.color}44`,
            flexShrink: 0
          },
          children: (0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 10
            },
            children: [(0, a.jsx)(lt, {
              id: e,
              size: 36,
              ring: !0
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsx)("div", {
                style: y.label,
                children: q ? "SEASON 1 \xB7 MEGA AUCTION" : `SEASON ${N} \xB7 MEGA AUCTION`
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 19,
                  fontWeight: 800,
                  color: g.color,
                  marginTop: 1
                },
                children: q ? "Welcome to the War Room" : "Auction Briefing"
              })]
            })]
          })
        }), (0, a.jsxs)("div", {
          style: {
            flex: 1,
            overflowY: "auto",
            padding: "14px 16px"
          },
          children: [q && (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsxs)("div", {
              style: {
                ...y.cardGlow(s.gold),
                marginBottom: 12,
                textAlign: "center"
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 32,
                  marginBottom: 6
                },
                children: "\u{1F528}"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 800,
                  color: s.gold
                },
                children: "MEGA AUCTION \u2014 HOW IT WORKS"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 13,
                  color: s.soft,
                  marginTop: 4,
                  lineHeight: 1.6
                },
                children: "180 players go under the hammer. You bid against 9 AI teams, each with a unique strategy. Build the best squad for the season ahead."
              })]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8,
                  color: s.gold
                },
                children: "YOUR BUDGET"
              }), (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                },
                children: [(0, a.jsx)("span", {
                  style: {
                    fontSize: 13,
                    color: s.soft
                  },
                  children: "Starting purse"
                }), (0, a.jsxs)("span", {
                  style: {
                    fontSize: 18,
                    fontWeight: 800,
                    color: s.green
                  },
                  children: ["\u20B9", Se, " Cr"]
                })]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: s.muted,
                  marginTop: 6,
                  lineHeight: 1.5
                },
                children: "Spend wisely \u2014 you need at least 18 players (2 WK \xB7 6 BAT \xB7 4 AR \xB7 6 BOWL). You must keep enough in reserve to fill your minimum squad."
              })]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8,
                  color: s.blue
                },
                children: "AI TEAM PERSONALITIES"
              }), [{
                name: "Gal\xE1cticos",
                icon: "\u2B50",
                desc: "Chase the biggest names regardless of cost. Expect them to blow their budget early."
              }, {
                name: "Bargain Hunters",
                icon: "\u{1F50D}",
                desc: "Only enter bidding wars for value picks. Rarely overpay \u2014 but may miss out on top players."
              }, {
                name: "Need-Driven",
                icon: "\u{1F3AF}",
                desc: "Fill squad gaps aggressively. If they need a keeper they'll pay a premium for one."
              }, {
                name: "Balanced",
                icon: "\u2696\uFE0F",
                desc: "Steady, rational bidders. Hard to read \u2014 they'll compete for any player at fair value."
              }].map(G => (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  padding: "6px 0",
                  borderBottom: `1px solid ${s.border}`
                },
                children: [(0, a.jsx)("span", {
                  style: {
                    fontSize: 18,
                    flexShrink: 0
                  },
                  children: G.icon
                }), (0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 13,
                      fontWeight: 700,
                      color: s.text
                    },
                    children: G.name
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 12,
                      color: s.muted,
                      lineHeight: 1.4
                    },
                    children: G.desc
                  })]
                })]
              }, G.name))]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8,
                  color: s.green
                },
                children: "BIDDING TIPS"
              }), ["\u{1F3CF} Players go in category order: Batsmen \u2192 Fast Bowlers \u2192 Spin Bowlers \u2192 All-rounders \u2192 Wicket-keepers. Within each set, highest base price first.", "\u26A1 Use Auto-bid to set a ceiling and let the system bid for you step by step.", "\u{1F4B0} Never exhaust your purse \u2014 reserve \u20B920\u201330 Cr for the final rounds.", "\u2708\uFE0F Max 8 overseas players per squad. Each costs an overseas slot.", "\u{1F916} Done bidding? Tap 'AI takes the rest' and your squad gets auto-completed."].map((G, F) => (0, a.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: s.soft,
                  padding: "5px 0",
                  borderBottom: F < 4 ? `1px solid ${s.border}` : "",
                  lineHeight: 1.5
                },
                children: G
              }, F))]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8,
                  color: s.purple
                },
                children: "PLAYER RATINGS"
              }), (0, a.jsx)("div", {
                style: {
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap"
                },
                children: [
                  ["BAT", "Batting (1\u201399)", s.blue],
                  ["BWL", "Bowling (1\u201399)", s.green],
                  ["Form", "In-season form", s.gold]
                ].map(([G, F, Oe]) => (0, a.jsxs)("div", {
                  style: {
                    flex: 1,
                    minWidth: 100,
                    ...y.statBox
                  },
                  children: [(0, a.jsx)("div", {
                    style: {
                      ...y.tag(Oe),
                      marginBottom: 4
                    },
                    children: G
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 11,
                      color: s.muted
                    },
                    children: F
                  })]
                }, G))
              })]
            })]
          }), !q && (0, a.jsxs)(a.Fragment, {
            children: [(0, a.jsxs)("div", {
              style: {
                ...y.cardGlow(s.gold),
                textAlign: "center",
                marginBottom: 12
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  letterSpacing: 2,
                  color: s.gold,
                  fontWeight: 700,
                  marginBottom: 4
                },
                children: ["T20 SEASON ", N - 1, " RECAP"]
              }), u && M[u] ? (0, a.jsxs)(a.Fragment, {
                children: [(0, a.jsx)("div", {
                  style: {
                    display: "flex",
                    justifyContent: "center",
                    gap: 8,
                    marginBottom: 8
                  },
                  children: (0, a.jsx)(lt, {
                    id: u,
                    size: 44,
                    ring: !0
                  })
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 18,
                    fontWeight: 800,
                    color: s.gold
                  },
                  children: M[u]?.name || u
                }), (0, a.jsxs)("div", {
                  style: {
                    fontSize: 13,
                    color: s.soft
                  },
                  children: ["T20 League Season ", N - 1, " Champions"]
                }), d && (0, a.jsxs)("div", {
                  style: {
                    fontSize: 12,
                    color: s.muted,
                    marginTop: 4
                  },
                  children: ["Runners-up: ", (0, a.jsx)("span", {
                    style: {
                      color: s.text,
                      fontWeight: 600
                    },
                    children: M[d]?.name || d
                  })]
                })]
              }) : (0, a.jsxs)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 700,
                  color: s.gold
                },
                children: ["Season ", N, " \u2014 New Campaign"]
              })]
            }), J.length > 0 && (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8
                },
                children: ["T20 SEASON ", N - 1, " STANDINGS (TOP 4)"]
              }), J.map((G, F) => (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "6px 0",
                  borderBottom: F < 3 ? `1px solid ${s.border}` : ""
                },
                children: [(0, a.jsx)("span", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: F === 0 ? s.gold : F === 1 ? s.soft : s.muted,
                    width: 20
                  },
                  children: F + 1
                }), (0, a.jsx)(lt, {
                  id: G.id,
                  size: 28
                }), (0, a.jsxs)("div", {
                  style: {
                    flex: 1
                  },
                  children: [(0, a.jsx)("span", {
                    style: {
                      fontSize: 13,
                      fontWeight: G.id === e ? 800 : 600,
                      color: G.id === e ? g.color : s.text
                    },
                    children: M[G.id]?.short || G.id
                  }), G.id === e && (0, a.jsx)("span", {
                    style: {
                      fontSize: 11,
                      color: g.color,
                      marginLeft: 4
                    },
                    children: "(You)"
                  })]
                }), (0, a.jsxs)("span", {
                  style: {
                    fontSize: 12,
                    color: s.soft
                  },
                  children: [G.w, "W \xB7 ", G.pts, "pts"]
                }), G.nrr != null && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: G.nrr >= 0 ? s.green : s.red
                  },
                  children: ["NRR ", G.nrr >= 0 ? "+" : "", (G.nrr || 0).toFixed(3)]
                })]
              }, G.id))]
            }), I && (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8
                },
                children: ["T20 SEASON ", N - 1, " AWARDS"]
              }), [{
                label: "\u{1F7E7} Orange Cap",
                p: I.orange,
                stat: G => `${G.runs} runs`
              }, {
                label: "\u{1F7EA} Purple Cap",
                p: I.purple,
                stat: G => `${G.wkts} wickets`
              }, {
                label: "\u2B50 MVP",
                p: I.mvp,
                stat: G => `${G.runs}r \xB7 ${G.wkts}w`
              }, I.emerging ? {
                label: "\u{1F331} Emerging",
                p: I.emerging,
                stat: G => `${G.runs}r \xB7 ${G.wkts}w`
              } : null].filter(Boolean).map((G, F, Oe) => (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "6px 0",
                  borderBottom: F < Oe.length - 1 ? `1px solid ${s.border}` : ""
                },
                children: [(0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 12,
                      color: s.muted
                    },
                    children: G.label
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 14,
                      fontWeight: 700,
                      color: s.text
                    },
                    children: G.p?.name || "\u2014"
                  }), (0, a.jsx)("div", {
                    style: {
                      fontSize: 11,
                      color: s.soft
                    },
                    children: M[ci(G.p?.name || "")]?.short || ""
                  })]
                }), (0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: s.gold
                  },
                  children: G.p ? G.stat(G.p) : ""
                })]
              }, G.label))]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 8,
                  color: g.color
                },
                children: "YOUR RETENTIONS"
              }), Z.length === 0 ? (0, a.jsx)("div", {
                style: {
                  fontSize: 13,
                  color: s.muted
                },
                children: "No players retained \u2014 full rebuild."
              }) : (0, a.jsxs)(a.Fragment, {
                children: [Z.map((G, F) => {
                  let Oe = M[e].players.find(wn => wn.name === G) || {
                      name: G,
                      role: "",
                      bat: 0,
                      bowl: 0
                    },
                    Ve = o[G] || {},
                    ot = [18, 14, 11, 18, 14];
                  return (0, a.jsxs)("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "5px 0",
                      borderBottom: F < Z.length - 1 ? `1px solid ${s.border}` : ""
                    },
                    children: [(0, a.jsxs)("span", {
                      style: {
                        fontSize: 11,
                        color: s.muted,
                        width: 16
                      },
                      children: ["#", F + 1]
                    }), (0, a.jsxs)("div", {
                      style: {
                        flex: 1
                      },
                      children: [(0, a.jsx)("div", {
                        style: {
                          fontSize: 13,
                          fontWeight: 700
                        },
                        children: G
                      }), (Ve.runs > 0 || Ve.wkts > 0) && (0, a.jsxs)("div", {
                        style: {
                          fontSize: 11,
                          color: s.soft
                        },
                        children: [Ve.runs > 0 ? `${Ve.runs}r` : "", Ve.wkts > 0 ? ` ${Ve.wkts}w` : "", " last season"]
                      })]
                    }), (0, a.jsxs)("span", {
                      style: {
                        fontSize: 13,
                        fontWeight: 700,
                        color: s.gold
                      },
                      children: ["\u20B9", ot[F] || 4, "Cr"]
                    })]
                  }, G)
                }), (0, a.jsx)("div", {
                  style: {
                    ...y.divider
                  }
                }), (0, a.jsxs)("div", {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    paddingTop: 4
                  },
                  children: [(0, a.jsx)("span", {
                    style: {
                      color: s.muted
                    },
                    children: "Remaining purse"
                  }), (0, a.jsxs)("span", {
                    style: {
                      fontWeight: 700,
                      color: s.green
                    },
                    children: ["\u20B9", Se, " Cr"]
                  })]
                })]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 10
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label,
                  marginBottom: 6,
                  color: s.blue
                },
                children: ["T20 AUCTION SEASON ", N, " \u2014 WHAT'S CHANGED"]
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 12,
                  color: s.soft,
                  lineHeight: 1.6
                },
                children: "All unreleased players re-enter the pool. Retained players are pre-assigned to squads and excluded from bidding. Player form ratings have evolved based on last season's performances."
              })]
            })]
          })]
        }), (0, a.jsx)("div", {
          style: {
            padding: "12px 16px",
            borderTop: `1px solid ${s.border}`,
            flexShrink: 0
          },
          children: (0, a.jsx)("button", {
            style: {
              ...y.btn(`linear-gradient(135deg,${g.color},${g.dark})`, "#fff"),
              fontSize: 17
            },
            onClick: () => {
              m(!1), Ie(h.current.idx || 0)
            },
            children: q ? "\u{1F528} Enter the Auction \u2192" : "\u{1F528} Start Season " + N + " Auction \u2192"
          })
        })]
      })
    }
    if (Yt) return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: 24
      },
      children: [(0, a.jsx)("div", {
        style: {
          fontSize: 52,
          marginBottom: 20
        },
        children: "\u{1F528}"
      }), (0, a.jsx)("div", {
        style: {
          fontSize: 20,
          fontWeight: 800,
          color: s.gold,
          marginBottom: 12
        },
        children: "Filling squads\u2026"
      }), (0, a.jsxs)("div", {
        style: {
          fontSize: 13,
          color: s.soft,
          lineHeight: 1.8,
          maxWidth: 300
        },
        children: ["The AI is resolving all remaining players.", (0, a.jsx)("br", {}), "Each franchise gets their squad completed at market value."]
      }), (0, a.jsx)("div", {
        style: {
          display: "flex",
          gap: 8,
          marginTop: 24
        },
        children: [0, 1, 2].map(N => (0, a.jsx)("div", {
          style: {
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: s.gold,
            opacity: .3 + N * .35
          }
        }, N))
      })]
    });
    if (w) {
      let q = h.current.teams[e],
        I = Et(q.squad),
        J = [...q.squad].sort((Q, Z) => {
          let Se = {
            WKB: 0,
            WK: 1,
            BAT: 2,
            AR: 3,
            BOWL: 4
          };
          return (Se[Q.role] ?? 3) - (Se[Z.role] ?? 3) || Z.bat + Z.bowl - (Q.bat + Q.bowl)
        });
      return (0, a.jsxs)("div", {
        style: {
          ...y.app,
          height: "100dvh",
          display: "flex",
          flexDirection: "column"
        },
        children: [(0, a.jsxs)("div", {
          style: {
            ...y.hdr,
            flexShrink: 0
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 21,
              fontWeight: 700,
              color: s.gold
            },
            children: "AUCTION COMPLETE"
          }), (0, a.jsxs)("div", {
            style: {
              color: s.muted,
              fontSize: 13
            },
            children: ["Your ", g.name, " squad"]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            padding: "14px 16px",
            overflowY: "auto",
            flex: 1
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 8,
              marginBottom: 12
            },
            children: [(0, a.jsxs)("div", {
              style: {
                ...y.card,
                flex: 1,
                textAlign: "center",
                margin: 0
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "SQUAD"
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 24,
                  fontWeight: 700,
                  color: s.gold
                },
                children: q.squad.length
              })]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                flex: 1,
                textAlign: "center",
                margin: 0
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "SPENT"
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 24,
                  fontWeight: 700,
                  color: s.green
                },
                children: ["\u20B9", nt(si - q.purse)]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                ...y.card,
                flex: 1,
                textAlign: "center",
                margin: 0
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: "OVERSEAS"
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 24,
                  fontWeight: 700,
                  color: I.ov > 8 ? s.red : s.blue
                },
                children: [I.ov, "/8"]
              })]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 6,
              marginBottom: 12,
              flexWrap: "wrap"
            },
            children: [(0, a.jsxs)("span", {
              style: {
                ...y.tag(I.wk >= 1 ? s.green : s.red)
              },
              children: ["WK ", I.wk]
            }), (0, a.jsxs)("span", {
              style: {
                ...y.tag(s.blue)
              },
              children: ["BAT ", I.bat]
            }), (0, a.jsxs)("span", {
              style: {
                ...y.tag(s.green)
              },
              children: ["AR ", I.ar]
            }), (0, a.jsxs)("span", {
              style: {
                ...y.tag(s.red)
              },
              children: ["BOWL ", I.bowl]
            })]
          }), (() => {
            let Q = $1(q.squad),
              Z = Q.score >= 65 ? s.green : Q.score >= 45 ? s.gold : s.red;
            return (0, a.jsxs)("div", {
              style: {
                ...y.card,
                marginBottom: 12,
                border: `1.5px solid ${Z}66`
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 8
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    background: Z + "22",
                    border: `2px solid ${Z}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontWeight: 800,
                    color: Z,
                    flexShrink: 0
                  },
                  children: Q.grade
                }), (0, a.jsxs)("div", {
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 11,
                      color: s.muted,
                      letterSpacing: 1
                    },
                    children: "AUCTION GRADE"
                  }), (0, a.jsxs)("div", {
                    style: {
                      fontSize: 13,
                      color: s.soft
                    },
                    children: ["Top-order ~", Q.topBat, " \xB7 Attack ~", Q.topBowl]
                  })]
                })]
              }), Q.strengths.length > 0 && (0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: s.green,
                  marginBottom: 3
                },
                children: ["\u2713 ", Q.strengths.join(" \xB7 ")]
              }), Q.weaknesses.length > 0 && (0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: s.red,
                  marginBottom: 3
                },
                children: ["\u26A0 ", Q.weaknesses.join(" \xB7 ")]
              }), Q.bestValue && (0, a.jsxs)("div", {
                style: {
                  fontSize: 12,
                  color: s.muted,
                  marginTop: 5
                },
                children: ["\u{1F48E} Best buy: ", (0, a.jsx)("strong", {
                  style: {
                    color: s.soft
                  },
                  children: Q.bestValue.name
                }), " (\u20B9", nt(Q.bestValue.paid), "Cr) \xB7 \u{1F4B8} Priciest: ", (0, a.jsx)("strong", {
                  style: {
                    color: s.soft
                  },
                  children: Q.overpaid.name
                }), " (\u20B9", nt(Q.overpaid.paid), "Cr)"]
              })]
            })
          })(), J.map((Q, Z) => (0, a.jsxs)("div", {
            style: {
              ...y.card,
              padding: "9px 12px",
              marginBottom: 6,
              display: "flex",
              alignItems: "center",
              gap: 10
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 11,
                color: s.muted,
                width: 18
              },
              children: Z + 1
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 14,
                  fontWeight: 700
                },
                children: [Q.name, " ", Q.overseas && (0, a.jsx)("span", {
                  style: {
                    fontSize: 11,
                    color: s.blue
                  },
                  children: "\u2708"
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 5,
                  marginTop: 2
                },
                children: [Dl(Q.role), Q.bat > 60 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.blue
                  },
                  children: ["BAT ", Q.bat]
                }), Q.bowl > 60 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.green
                  },
                  children: ["BWL ", Q.bowl]
                })]
              })]
            })]
          }, Q.name))]
        }), (0, a.jsx)("div", {
          style: {
            padding: "12px 16px",
            borderTop: `1px solid ${s.border}`,
            flexShrink: 0
          },
          children: (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
            },
            onClick: () => {
              X1(h.current.teams),t()
            },
            children: "\u2713 Confirm Squad \u2192 Build XI"
          })
        })]
      })
    }
    if (!v) return (0, a.jsx)("div", {
      style: {
        ...y.app,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100dvh"
      },
      children: (0, a.jsx)("div", {
        style: {
          color: s.gold
        },
        children: "Preparing auction..."
      })
    });
    let te = h.current,
      Ae = te.teams[e],
      De = Et(Ae.squad),
      Ee = v.player,
      at = v.bidder === null ? v.baseP : nt(v.bid + ua(v.bid)),
      fi = v.bidder === e,
      xn = Ee.overseas && De.ov >= Mn,
      Wl = Math.max(0, ca - (Ae.squad.length + 1)),
      An = nt(Wl * od),
      Hl = at <= nt(Ae.purse - An),
      Ct = Ae.squad.length >= ri,
      it = !xn && Hl && !Ct,
      Kt = te.idx + 1;
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexShrink: 0
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8
            },
            children: [(0, a.jsx)(lt, {
              id: e,
              size: 34
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsxs)("div", {
                style: {
                  ...y.label
                },
                children: ["MEGA AUCTION \xB7 ", Kt, "/", te.pool.length]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 19,
                  fontWeight: 800,
                  color: g.color || s.gold,
                  marginTop: 1
                },
                children: [g.name, " ", (0, a.jsx)("span", {
                  style: {
                    color: s.gold,
                    fontSize: 15
                  },
                  children: "War Room"
                })]
              })]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              textAlign: "right"
            },
            children: [(0, a.jsxs)("div", {
              style: {
                fontSize: 22,
                fontWeight: 700,
                color: s.green
              },
              children: ["\u20B9", nt(Ae.purse), "Cr"]
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 11,
                color: s.muted
              },
              children: "purse left"
            })]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 6,
            marginTop: 8
          },
          children: [(0, a.jsxs)("span", {
            style: {
              ...y.tag(s.gold)
            },
            children: ["Squad ", Ae.squad.length]
          }), (0, a.jsxs)("span", {
            style: {
              ...y.tag(De.wk >= 1 ? s.green : s.red)
            },
            children: ["WK ", De.wk]
          }), (0, a.jsxs)("span", {
            style: {
              ...y.tag(De.bowl + De.ar >= 5 ? s.green : s.gold)
            },
            children: ["Bowl ", De.bowl]
          }), (0, a.jsxs)("span", {
            style: {
              ...y.tag(De.ov >= 8 ? s.red : s.blue)
            },
            children: ["OV ", De.ov, "/8"]
          })]
        }), (() => {
          let N = [],
            q = De.bowl + De.ar,
            I = De.bat + De.wk + De.ar;
          De.wk < 1 ? N.push("a keeper") : De.wk < 2 && N.push("a backup keeper"), q < 5 && N.push(`${5-q} bowling option${5-q>1?"s":""}`), I < 6 && N.push("top-order batting");
          let J = Math.max(0, ca - Ae.squad.length),
            Q = J > 0 ? nt(Ae.purse / J) : 0;
          return (0, a.jsxs)("div", {
            style: {
              marginTop: 8,
              fontSize: 12,
              display: "flex",
              justifyContent: "space-between",
              gap: 8,
              flexWrap: "wrap"
            },
            children: [(0, a.jsx)("span", {
              style: {
                color: N.length ? s.gold : s.green
              },
              children: N.length ? `\u{1F3AF} Still need: ${N.join(" \xB7 ")}` : "\u2713 Squad looks balanced"
            }), J > 0 && (0, a.jsxs)("span", {
              style: {
                color: s.muted
              },
              children: ["~\u20B9", Q, "Cr/slot \xB7 ", J, " to go"]
            })]
          })
        })()]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "16px",
          overflowY: "auto",
          flex: 1
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginBottom: 12
          },
          children: [(0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.gold),
              flex: 1,
              fontSize: 13,
              padding: "9px"
            },
            onClick: () => p(!0),
            children: "\u{1F465} Squads & purses"
          }), l && (0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.green),
              flex: 1,
              fontSize: 13,
              padding: "9px",
              border: `1px solid ${s.green}55`
            },
            onClick: () => {
              let N=X();lcbSetMsg(N?"\u2713 Saved":"Save failed"),setTimeout(()=>lcbSetMsg(""),2e3)
            },
            children:lcbMsg||"\u{1F4BE} Save"})]}),(()=>{let N=o&&o[Ee.name],
            q = (i || 1) > 1 && N && (N.runs > 0 || N.wkts > 0),
            I = (() => {
              let Z = Ee.role || "BAT";
              return Z === "WK" || Z === "WKB" ? {
                label: "\u{1F9E4} WICKET-KEEPERS",
                col: s.gold
              } : Z === "AR" ? {
                label: "\u{1F504} ALL-ROUNDERS",
                col: s.green
              } : Z === "BAT" ? {
                label: "\u{1F3CF} BATSMEN",
                col: s.blue
              } : Z === "BOWL" ? yr.has(Ee.name) ? {
                label: "\u{1F300} SPIN BOWLERS",
                col: s.purple
              } : {
                label: "\u{1F4A8} FAST BOWLERS",
                col: s.red
              } : {
                label: "\u{1F3CF} BATSMEN",
                col: s.blue
              }
            })(),
            J = N && N.balls > 0 ? (N.runs / N.balls * 100).toFixed(0) : null,
            Q = N && N.ballsBowled > 0 ? (N.runsConceded / N.ballsBowled * 6).toFixed(1) : null;
          return (0, a.jsxs)("div", {
            style: {
              ...y.cardGlow(s.gold),
              textAlign: "center",
              padding: 18
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 11,
                fontWeight: 700,
                color: I.col,
                letterSpacing: 1.5,
                marginBottom: 4,
                padding: "3px 10px",
                background: `${I.col}18`,
                borderRadius: 8,
                display: "inline-block"
              },
              children: I.label
            }), (0, a.jsx)("div", {
              style: {
                ...y.label,
                marginBottom: 4,
                marginTop: 4
              },
              children: "ON THE BLOCK"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 22,
                fontWeight: 800
              },
              children: [Ee.name, " ", Ee.overseas && (0, a.jsx)("span", {
                style: {
                  fontSize: 13,
                  color: s.blue
                },
                children: "\u2708"
              })]
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 12,
                color: s.soft,
                marginTop: 2
              },
              children: cd(Ee)
            }), (0, a.jsxs)("div", {
              style: {
                display: "flex",
                justifyContent: "center",
                gap: 8,
                marginTop: 8,
                flexWrap: "wrap"
              },
              children: [Dl(Ee.role), Ee.bat > 50 && (0, a.jsxs)("span", {
                style: {
                  ...y.tag(s.blue)
                },
                children: ["BAT ", Ee.bat]
              }), Ee.bowl > 50 && (0, a.jsxs)("span", {
                style: {
                  ...y.tag(s.green)
                },
                children: ["BWL ", Ee.bowl]
              }), Ee.form > 5 && (0, a.jsx)("span", {
                style: {
                  ...y.tag(s.gold)
                },
                children: "\u{1F525} In Form"
              })]
            }), q && (0, a.jsxs)("div", {
              style: {
                marginTop: 10,
                padding: "8px 12px",
                background: s.card,
                borderRadius: 10,
                border: `1px solid ${s.border}`
              },
              children: [(0, a.jsx)("div", {
                style: {
                  ...y.label,
                  marginBottom: 4,
                  color: s.blue
                },
                children: "LAST SEASON"
              }), (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  gap: 16,
                  flexWrap: "wrap"
                },
                children: [N.runs > 0 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 13,
                    color: s.text
                  },
                  children: [(0, a.jsx)("strong", {
                    style: {
                      color: s.gold
                    },
                    children: N.runs
                  }), " runs", J ? ` \xB7 SR ${J}` : ""]
                }), N.wkts > 0 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 13,
                    color: s.text
                  },
                  children: [(0, a.jsx)("strong", {
                    style: {
                      color: s.green
                    },
                    children: N.wkts
                  }), "w", Q ? ` \xB7 Econ ${Q}` : ""]
                })]
              })]
            }), (0, a.jsxs)("div", {
              style: {
                marginTop: 8,
                fontSize: 12,
                color: s.muted
              },
              children: ["Base price \u20B9", v.baseP, " Cr"]
            })]
          })
        })(), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            textAlign: "center",
            padding: 16
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 2
            },
            children: "CURRENT BID"
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 34,
              fontWeight: 700,
              color: s.gold
            },
            children: ["\u20B9", v.bid, " Cr"]
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 14,
              color: v.bidder ? M[v.bidder].color : s.muted,
              fontWeight: 600,
              marginTop: 2
            },
            children: v.bidder ? `${M[v.bidder].name} leading` : "No bids yet \u2014 opening price"
          }), v.bidder && te.teams[v.bidder] && te.teams[v.bidder].persona && (0, a.jsxs)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              marginTop: 3
            },
            children: [dy(te.teams[v.bidder].persona), " \u2014 ", te.teams[v.bidder].persona === "galacticos" ? "won't blink on a star" : te.teams[v.bidder].persona === "bargain" ? "rarely chases \u2014 may fold soon" : te.teams[v.bidder].persona === "needdriven" ? "filling a gap, will fight" : "steady bidder"]
          })]
        }), te.log.length > 0 && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            padding: "10px 12px"
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 2,
              marginBottom: 6
            },
            children: "RECENT SALES"
          }), te.log.map((N, q) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              fontSize: 13,
              padding: "3px 0",
              color: N.you ? s.green : s.soft
            },
            children: [(0, a.jsxs)("span", {
              children: [N.you ? "\u2713 " : "", N.name]
            }), (0, a.jsxs)("span", {
              style: {
                color: N.you ? s.green : M[N.team].color,
                fontWeight: 600
              },
              children: [M[N.team]?.name, " \u20B9", N.price]
            })]
          }, q))]
        })]
      }), (0, a.jsxs)("div", {
        style: {
          padding: "12px 16px",
          background: s.bg,
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: [!it && !H && (0, a.jsx)("div", {
          style: {
            color: s.red,
            fontSize: 12,
            textAlign: "center",
            marginBottom: 8
          },
          children: xn ? "Overseas limit reached (8/8) \u2014 can't bid" : Ct ? "Squad full (20)" : `Must keep \u20B9${An} Cr in reserve for ${Wl} more player${Wl===1?"":"s"} (min squad)`
        }), H && B && (0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: `${s.blue}18`,
            border: `1px solid ${s.blue}44`,
            borderRadius: 8,
            padding: "6px 10px",
            marginBottom: 8
          },
          children: [(0, a.jsxs)("span", {
            style: {
              fontSize: 12,
              color: s.blue
            },
            children: ["\u26A1 Auto-bidding up to ", (0, a.jsxs)("strong", {
              children: ["\u20B9", B, " Cr"]
            })]
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.red),
              padding: "3px 10px",
              fontSize: 12,
              width: "auto"
            },
            onClick: () => {
              K.current = !1, $(!1), re.current = null, C(null), Y("")
            },
            children: "Stop"
          })]
        }), !H && (0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 6,
            alignItems: "center",
            marginBottom: 8
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 11,
              color: s.muted,
              whiteSpace: "nowrap"
            },
            children: "Max \u20B9"
          }), (0, a.jsx)("input", {
            type: "number",
            min: at,
            step: ua(at),
            value: W,
            onChange: N => Y(N.target.value),
            placeholder: String(nt(at * 2)),
            style: {
              background: "#111C2E",
              border: `1px solid ${s.border}`,
              borderRadius: 7,
              color: s.text,
              fontSize: 14,
              padding: "6px 8px",
              width: 80,
              textAlign: "center"
            }
          }), (0, a.jsx)("span", {
            style: {
              fontSize: 11,
              color: s.muted
            },
            children: "Cr"
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn(it && W && Number(W) >= at ? "linear-gradient(135deg,#3B82F6,#2563EB)" : "#1A2235", it && W && Number(W) >= at ? "#fff" : s.muted),
              flex: 1,
              fontSize: 13,
              padding: "8px"
            },
            disabled: !it || !W || Number(W) < at,
            onClick: () => {
              let N = nt(Number(W));
              N >= at && (re.current = N, C(N), K.current = !0, $(!0), setTimeout(Ue, 0))
            },
            children: "\u26A1 Auto-bid"
          })]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 8
          },
          children: [(0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.soft),
              flex: 1
            },
            onClick: () => {
              K.current = !1, $(!1), re.current = null, C(null), Y(""), ze()
            },
            children: "Pass"
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn(it && !H ? "linear-gradient(135deg,#F4A200,#E8870A)" : "#1A2235", it && !H ? "#000" : s.muted, it && !H ? 1 : .5),
              flex: 2
            },
            disabled: !it || H,
            onClick: () => Ue(),
            children: H ? "Auto-bidding..." : "Bid \u20B9" + at + " Cr"
          })]
        }), (0, a.jsxs)("button", {
          style: {
            ...y.btn(`${s.gold}15`, s.gold),
            marginTop: 8,
            fontSize: 12,
            padding: "10px",
            border: `1px solid ${s.gold}44`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8
          },
          onClick: () => {
            (typeof window > "u" || window.confirm("Done bidding? The AI will auto-resolve all remaining players and your squad will be auto-completed.")) && Mt()
          },
          children: [(0, a.jsx)("span", {
            style: {
              fontSize: 14
            },
            children: "\u23ED"
          }), (0, a.jsx)("span", {
            children: "Done bidding \u2014 AI takes the rest"
          })]
        })]
      }), b && (0, a.jsx)("div", {
        style: y.modal,
        onClick: () => p(!1),
        children: (0, a.jsxs)("div", {
          style: y.modalBox,
          onClick: N => N.stopPropagation(),
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 18,
                fontWeight: 700,
                color: s.gold
              },
              children: "Squads & Purses"
            }), (0, a.jsx)("button", {
              style: {
                ...y.btn("#1A2235", s.soft),
                width: "auto",
                padding: "5px 14px",
                fontSize: 13
              },
              onClick: () => p(!1),
              children: "Close"
            })]
          }), Object.keys(te.teams).sort((N, q) => te.teams[q].squad.length - te.teams[N].squad.length).map(N => {
            let q = te.teams[N],
              I = Et(q.squad),
              J = N === e,
              Q = x === N;
            return (0, a.jsxs)("div", {
              style: {
                ...y.card,
                padding: "10px 12px",
                marginBottom: 6,
                border: `1px solid ${J?M[N].color+"99":s.border}`
              },
              children: [(0, a.jsxs)("div", {
                onClick: () => T(Q ? null : N),
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer"
                },
                children: [(0, a.jsxs)("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 6
                  },
                  children: [(0, a.jsx)(lt, {
                    id: N,
                    size: 26
                  }), (0, a.jsxs)("div", {
                    style: {
                      fontWeight: 700,
                      color: J ? M[N].color : s.text
                    },
                    children: [N, J ? " (You)" : "", !J && q.persona && (0, a.jsx)("span", {
                      style: {
                        fontSize: 10,
                        color: s.muted,
                        fontWeight: 600,
                        marginLeft: 6
                      },
                      children: dy(q.persona)
                    }), M[N]?.coach && (0, a.jsxs)("span", {
                      style: {
                        fontSize: 10,
                        color: s.muted,
                        marginLeft: 6
                      },
                      children: [N === e ? (playerCoachName || M[N].coach.name).split(" ").pop() : M[N].coach.name.split(" ").pop(), " ", (0, a.jsx)("span", {
                        style: {
                          color: s.muted,
                          fontSize: 9
                        },
                        children: "REP "
                      }), (0, a.jsx)("span", {
                        style: {
                          color: M[N].coach.rating >= 85 ? s.gold : s.soft
                        },
                        children: M[N].coach.rating
                      })]
                    })]
                  })]
                }), (0, a.jsxs)("div", {
                  style: {
                    textAlign: "right",
                    fontSize: 12
                  },
                  children: [(0, a.jsxs)("div", {
                    style: {
                      color: s.green,
                      fontWeight: 700
                    },
                    children: ["\u20B9", nt(q.purse), " Cr left"]
                  }), (0, a.jsxs)("div", {
                    style: {
                      color: s.muted
                    },
                    children: [q.squad.length, " players \xB7 ", I.ov, " overseas"]
                  })]
                })]
              }), Q && (q.squad.length > 0 ? (0, a.jsx)("div", {
                style: {
                  marginTop: 8,
                  borderTop: `1px solid ${s.border}`,
                  paddingTop: 6
                },
                children: [...q.squad].sort((Z, Se) => Math.max(Se.bat, Se.bowl) - Math.max(Z.bat, Z.bowl)).map(Z => (0, a.jsxs)("div", {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    padding: "2px 0"
                  },
                  children: [(0, a.jsxs)("span", {
                    children: [Z.name, " ", Z.overseas ? "\u2708" : ""]
                  }), (0, a.jsx)("span", {
                    style: {
                      color: s.muted
                    },
                    children: cd(Z)
                  })]
                }, Z.name))
              }) : (0, a.jsx)("div", {
                style: {
                  marginTop: 6,
                  fontSize: 12,
                  color: s.muted
                },
                children: "No players bought yet."
              }))]
            }, N)
          })]
        })
      })]
    })
  }

  function Rv({
    playerTeamId: e,
    seasonYear: t,
    coachLog: n,
    table: l,
    champion: i,
    finalist: o,
    top4Ids: r,
    awards: u,
    onNext: d,
    isLastSeason: f,
    playerCoachName: c
  }) {
    let g = M[e],
      h = n[e] || {
        season: [],
        cumulative: 0
      },
      v = h.season[h.season.length - 1] || 0,
      A = (t - 1) % 3 + 1,
      w = ui[e] || 0,
      R = v >= 30 ? s.gold : v >= 10 ? s.green : v >= 0 ? s.blue : s.red,
      b = i === e,
      p = o === e,
      x = r.includes(e),
      T = l[e]?.w || 0,
      E = u || {},
      z = E.orange && ci(E.orange.name) === e,
      k = E.purple && ci(E.purple.name) === e,
      m = [];
    m.push({
      label: "Match wins \xD7 2",
      pts: T * 2,
      col: s.green
    }), x && m.push({
      label: "Playoff qualification",
      pts: 15,
      col: s.blue
    }), b ? m.push({
      label: "\u{1F3C6} Champions!",
      pts: 30,
      col: s.gold
    }) : p ? m.push({
      label: "\u{1F948} Runner-up",
      pts: 15,
      col: s.soft
    }) : x && m.push({
      label: "Top 4 finish",
      pts: 8,
      col: s.blue
    }), z && m.push({
      label: `\u{1F7E7} Orange Cap \u2014 ${E.orange?.name||""}`,
      pts: 5,
      col: s.gold
    }), k && m.push({
      label: `\u{1F7EA} Purple Cap \u2014 ${E.purple?.name||""}`,
      pts: 5,
      col: s.purple
    }), x ? w === 0 && (m.push({
      label: "\u2B50 First-time qualifier bonus",
      pts: 10,
      col: s.green
    }), b && m.push({
      label: "\u{1F389} Maiden title bonus",
      pts: 20,
      col: s.gold
    })) : w >= 5 ? m.push({
      label: "\u274C Dynasty missed playoffs",
      pts: -20,
      col: s.red
    }) : w >= 3 ? m.push({
      label: "\u274C Missed playoffs (expected)",
      pts: -12,
      col: s.red
    }) : w >= 2 ? m.push({
      label: "\u274C Defending champs missed playoffs",
      pts: -8,
      col: s.red
    }) : w >= 1 && m.push({
      label: "\u274C Former winners missed playoffs",
      pts: -5,
      col: s.red
    });
    let B = Object.keys(M).filter(C => C !== e).map(C => {
      let H = n[C] || {
        season: [],
        cumulative: 0
      };
      return {
        id: C,
        pts: H.season[H.season.length - 1] || 0,
        cum: H.cumulative || 0
      }
    }).sort((C, H) => H.cum - C.cum);
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsx)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${g.color}22,#07090F)`,
          borderBottom: `1px solid ${g.color}44`,
          flexShrink: 0
        },
        children: (0, a.jsxs)("div", {
          style: {
            display: "flex",
            alignItems: "center",
            gap: 10
          },
          children: [(0, a.jsx)(lt, {
            id: e,
            size: 36,
            ring: !0
          }), (0, a.jsxs)("div", {
            children: [(0, a.jsxs)("div", {
              style: y.label,
              children: ["COACH REPORT \u2014 T20 SEASON ", t]
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 18,
                fontWeight: 800,
                color: g.color,
                marginTop: 1
              },
              children: c || g.coach?.name || "Head Coach"
            })]
          }), (0, a.jsxs)("div", {
            style: {
              marginLeft: "auto",
              textAlign: "center"
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 10,
                color: s.muted,
                letterSpacing: 1.5
              },
              children: "CONTRACT YR"
            }), (0, a.jsxs)("div", {
              style: {
                fontSize: 22,
                fontWeight: 800,
                color: A === 3 ? s.gold : s.text
              },
              children: [A, "/3"]
            })]
          })]
        })
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: [(() => {
          let C = di[e];
          if (!C) return null;
          let H = Ly(e, t, h.cumulative, x, b, ui[e] || 0),
            $ = b ? "celebratory" : p ? "warm" : x ? H.tone : "cold",
            W = {
              warm: s.green,
              celebratory: s.gold,
              neutral: s.blue,
              urgent: s.gold,
              cold: s.red
            } [$] || s.blue,
            Y = {
              warm: "Satisfied",
              celebratory: "CHAMPION \u{1F3C6}",
              neutral: "Neutral",
              urgent: "Concerned",
              cold: "Disappointed"
            } [$] || "Neutral",
            K = ui[e] || 0,
            re = K === 0,
            V = (() => {
              if (b)
                if (re) {
                  let X = {
                    corporate: `This is a historic moment for ${M[e]?.name||e}. The first title. We will remember this night forever. You made it happen.`,
                    patriarch: `I have waited years for this. Years. ${M[e]?.name||e} are champions for the first time, and I could not be more proud of every single person in this dressing room.`,
                    desperate: "I AM SPEECHLESS. We actually did it. After all the heartbreak, all the near-misses \u2014 WE WON THE T20L. I don't care about anything else right now. NOTHING ELSE MATTERS.",
                    showman: "THIS. IS. THE. MOMENT. The greatest night in the history of this franchise. The FIRST title. Put this night in a glass case \u2014 it belongs in a museum.",
                    builder: "The system worked. Every process, every decision, every data point \u2014 it all compounded into a title. First in franchise history. The model is validated.",
                    ambitious: `They said we were too new, too raw, too ambitious. Look at us now. ${M[e]?.name||e} are CHAMPIONS. This is just the beginning.`,
                    romantic: "Cricket gave us this beautiful gift. The first title. After everything \u2014 the fans who waited, the players who believed \u2014 cricket gave it back tonight. I am overwhelmed."
                  };
                  return X[C.style] || X.corporate
                } else {
                  let X = {
                    corporate: "Another title. The standard continues. Well executed, Coach \u2014 the process delivered the ultimate result again.",
                    patriarch: `${K+1} titles now. Each one felt like the first. Tonight felt like the first. Thank you.`,
                    desperate: "AGAIN! We did it AGAIN! Every title feels brand new. I never get tired of this feeling!",
                    showman: `The dynasty continues! Title number ${K+1}. The fans, the players, the coaches \u2014 EVERYONE IS A CHAMPION TONIGHT!`,
                    builder: `Title number ${K+1}. Consistency at the highest level. The model works. We sustain.`,
                    ambitious: `${K+1} titles and counting. This franchise is building something special. You're a key part of it.`,
                    romantic: "Another title. Another chapter in the story of this beautiful club. Cricket keeps giving us moments like this."
                  };
                  return X[C.style] || X.corporate
                } return p ? "A final. You nearly had it \u2014 and the entire franchise felt every ball of it. Come back stronger." : x ? "Playoffs. Good. But we built this squad to win titles, not qualify. Next season, the bar is higher." : v < 0 ? "This season was not what we expected. Not by this franchise's standards. I need to see a response." : "A steady season. The board has noted the effort. But we expect more."
            })();
          return (0, a.jsxs)("div", {
            style: {
              ...y.card,
              border: `1.5px solid ${W}44`,
              background: b ? `${s.gold}0E` : `${W}0C`,
              marginBottom: 12,
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              padding: "12px 14px"
            },
            children: [(0, a.jsx)("div", {
              style: {
                fontSize: 24,
                flexShrink: 0
              },
              children: C.thumb
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 9,
                  color: s.muted,
                  letterSpacing: 1.5,
                  fontWeight: 700,
                  marginBottom: 4
                },
                children: ["END OF SEASON \xB7 ", C.title.toUpperCase()]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 14,
                  color: s.soft,
                  lineHeight: 1.5,
                  fontStyle: "italic"
                },
                children: ['"', V, '"']
              }), (0, a.jsx)("div", {
                style: {
                  marginTop: 6,
                  ...y.tag(W),
                  display: "inline-block"
                },
                children: Y
              })]
            })]
          })
        })(), (0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(R),
            textAlign: "center",
            marginBottom: 12
          },
          children: [(0, a.jsxs)("div", {
            style: y.label,
            children: ["T20 SEASON ", t, " POINTS"]
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 56,
              fontWeight: 800,
              color: R,
              lineHeight: 1,
              marginTop: 4,
              textShadow: `0 0 20px ${R}44`
            },
            children: [v > 0 ? "+" : "", v]
          }), (0, a.jsxs)("div", {
            style: {
              fontSize: 13,
              color: s.soft,
              marginTop: 4
            },
            children: ["Cumulative: ", (0, a.jsx)("strong", {
              style: {
                color: s.text
              },
              children: h.cumulative
            }), " pts over ", h.season.length, " season", h.season.length !== 1 ? "s" : ""]
          }), h.season.length > 1 && (0, a.jsx)("div", {
            style: {
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginTop: 8
            },
            children: h.season.map((C, H) => (0, a.jsxs)("div", {
              style: {
                textAlign: "center"
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  fontSize: 9,
                  color: s.muted
                },
                children: ["S", H + 1]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 14,
                  fontWeight: 700,
                  color: C >= 0 ? s.green : s.red
                },
                children: [C > 0 ? "+" : "", C]
              })]
            }, H))
          })]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 8
            },
            children: "POINTS BREAKDOWN"
          }), m.map((C, H) => (0, a.jsxs)("div", {
            style: {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "5px 0",
              borderBottom: H < m.length - 1 ? `1px solid ${s.border}` : ""
            },
            children: [(0, a.jsx)("span", {
              style: {
                fontSize: 13,
                color: s.soft
              },
              children: C.label
            }), (0, a.jsxs)("span", {
              style: {
                fontSize: 14,
                fontWeight: 700,
                color: C.col
              },
              children: [C.pts > 0 ? "+" : "", C.pts]
            })]
          }, H))]
        }), (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              ...y.label,
              marginBottom: 8
            },
            children: "COACH STANDINGS (CUMULATIVE)"
          }), B.slice(0, 5).map((C, H) => {
            let W = M[C.id]?.coach;
            return (0, a.jsxs)("div", {
              style: {
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 0",
                borderBottom: H < 4 ? `1px solid ${s.border}` : ""
              },
              children: [(0, a.jsx)("span", {
                style: {
                  fontSize: 11,
                  color: s.muted,
                  width: 16
                },
                children: H + 1
              }), (0, a.jsx)(lt, {
                id: C.id,
                size: 22
              }), (0, a.jsx)("div", {
                style: {
                  flex: 1,
                  minWidth: 0
                },
                children: (0, a.jsx)("div", {
                  style: {
                    fontSize: 13,
                    fontWeight: 600,
                    color: s.text,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: W?.name || C.id
                })
              }), (0, a.jsxs)("div", {
                style: {
                  textAlign: "right"
                },
                children: [(0, a.jsxs)("span", {
                  style: {
                    fontSize: 13,
                    fontWeight: 700,
                    color: C.pts >= 0 ? s.green : s.red
                  },
                  children: [C.pts > 0 ? "+" : "", C.pts]
                }), (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.muted,
                    marginLeft: 6
                  },
                  children: [C.cum, " total"]
                })]
              })]
            }, C.id)
          })]
        }), f && (0, a.jsxs)("div", {
          style: {
            ...y.cardGlow(s.gold),
            textAlign: "center",
            marginBottom: 12
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 16,
              fontWeight: 700,
              color: s.gold
            },
            children: "\u{1F504} Season 3 Complete"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 13,
              color: s.soft,
              marginTop: 4
            },
            children: "All contracts auto-renew. The cycle resets after the mega auction."
          })]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${g.color},${g.dark})`, "#fff")
          },
          onClick: d,
          children: f ? "\u{1F504} Reset & Auction" : "\u{1F4CB} Player Retentions \u2192"
        })
      })]
    })
  }
  var xy = [18, 14, 11, 18, 14],
    Ay = 4;

  function Mv({
    playerTeamId: e,
    seasonStats: t,
    statsHistory: n,
    seasonYear: l,
    onConfirm: i
  }) {
    let o = M[e],
      r = To(t) || {},
      [u, d] = (0, D.useState)([]),
      [f, c] = (0, D.useState)(null),
      g = [...o.players].sort((m, B) => {
        let C = H => {
          let $ = t[H.name] || {};
          return Math.max(H.bat, H.bowl) * .7 + H.form * 8 + ($.runs || 0) / 10 + ($.wkts || 0) * 4
        };
        return C(B) - C(m)
      }),
      h = m => {
        if (u.includes(m)) {
          d(W => W.filter(Y => Y !== m));
          return
        }
        let B = u.filter(W => {
            let Y = g.find(K => K.name === W);
            return Y && !Y._uncapped
          }),
          C = u.filter(W => {
            let Y = g.find(K => K.name === W);
            return Y && Y._uncapped
          }),
          H = g.find(W => W.name === m),
          $ = H && H._uncapped;
        u.length >= 6 || $ && C.length >= 2 || !$ && B.length >= 5 || d(W => [...W, m])
      },
      [v, A] = (0, D.useState)(!1),
      w = () => {
        let {
          retained: m
        } = Ry(e, t), B = m.slice(0, 5);
        d(B), A(!0), setTimeout(() => A(!1), 3e3)
      },
      R = u.filter(m => {
        let B = g.find(C => C.name === m);
        return B && !B._uncapped
      }),
      b = u.filter(m => {
        let B = g.find(C => C.name === m);
        return B && B._uncapped
      }),
      p = R.reduce((m, B, C) => m + (xy[C] || 4), 0) + b.length * Ay,
      x = si - p,
      T = 6 - u.length,
      E = {};
    r.orange && (E[r.orange.name] = {
      ...E[r.orange.name] || {},
      "\u{1F7E7} Orange Cap": !0
    }), r.purple && (E[r.purple.name] = {
      ...E[r.purple.name] || {},
      "\u{1F7EA} Purple Cap": !0
    }), r.mvp && (E[r.mvp.name] = {
      ...E[r.mvp.name] || {},
      "\u2B50 MVP": !0
    }), r.emerging && (E[r.emerging.name] = {
      ...E[r.emerging.name] || {},
      "\u{1F331} Emerging": !0
    }), r.bestSR && (E[r.bestSR.name] = {
      ...E[r.bestSR.name] || {},
      "\u26A1 Best SR": !0
    }), r.bestEcon && (E[r.bestEcon.name] = {
      ...E[r.bestEcon.name] || {},
      "\u{1F3AF} Best Econ": !0
    });
    let z = ({
        label: m,
        value: B,
        color: C
      }) => (0, a.jsxs)("div", {
        style: {
          ...y.statBox,
          flex: 1,
          minWidth: 60
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 15,
            fontWeight: 800,
            color: C || s.text
          },
          children: B
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 9,
            color: s.muted,
            marginTop: 2,
            letterSpacing: .5
          },
          children: m
        })]
      }),
      k = ({
        p: m
      }) => {
        let B = u.includes(m.name),
          C = u.indexOf(m.name),
          H = m._uncapped,
          $ = B ? H ? Ay : xy[R.indexOf(m.name)] || 4 : null,
          W = t[m.name] || {},
          Y = W.runs > 0 || W.wkts > 0 || W.balls > 0 || W.ballsBowled > 0,
          K = !Y && (l === 1 || !t || Object.keys(t).length === 0),
          re = W.balls > 0 ? (W.runs / W.balls * 100).toFixed(1) : null,
          V = W.ballsBowled > 0 ? (W.runsConceded / W.ballsBowled * 6).toFixed(2) : null,
          X = f === m.name,
          ce = E[m.name] ? Object.keys(E[m.name]) : [],
          be = (() => {
            function ie(Ue) {
              let ze = t[Ue.name] || {};
              return Math.max(Ue.bat, Ue.bowl) * .7 + Ue.form * 8 + (ze.runs || 0) / 10 + (ze.wkts || 0) * 4
            }
            return ie(m)
          })(),
          Ie = Math.max(...g.map(ie => {
            let Ue = t[ie.name] || {};
            return Math.max(ie.bat, ie.bowl) * .7 + ie.form * 8 + (Ue.runs || 0) / 10 + (Ue.wkts || 0) * 4
          })),
          Qe = Ie > 0 ? Math.round(be / Ie * 100) : 50;
        return (0, a.jsxs)("div", {
          style: {
            marginBottom: 6
          },
          children: [(0, a.jsxs)("div", {
            style: {
              ...y.card,
              padding: "10px 12px",
              border: `1.5px solid ${B?o.color+"99":s.border}`,
              background: B ? `${o.color}18` : s.card,
              marginBottom: 0,
              borderRadius: X ? "12px 12px 0 0" : 12
            },
            children: [(0, a.jsxs)("div", {
              style: {
                display: "flex",
                gap: 10,
                alignItems: "center"
              },
              children: [(0, a.jsx)("div", {
                onClick: () => h(m.name),
                style: {
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: B ? o.color : s.faint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  flexShrink: 0,
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer"
                },
                children: B ? C + 1 : "+"
              }), (0, a.jsxs)("div", {
                style: {
                  flex: 1,
                  minWidth: 0
                },
                onClick: () => h(m.name),
                children: [(0, a.jsxs)("div", {
                  style: {
                    fontSize: 14,
                    fontWeight: 700,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: [m.name, m.overseas && (0, a.jsx)("span", {
                    style: {
                      color: s.blue,
                      fontSize: 11,
                      marginLeft: 4
                    },
                    children: "\u2708"
                  })]
                }), (0, a.jsxs)("div", {
                  style: {
                    display: "flex",
                    gap: 5,
                    marginTop: 2,
                    flexWrap: "wrap",
                    alignItems: "center"
                  },
                  children: [Dl(m.role), m.bat > 50 && (0, a.jsxs)("span", {
                    style: y.tag(s.blue),
                    children: ["BAT ", m.bat]
                  }), m.bowl > 50 && (0, a.jsxs)("span", {
                    style: y.tag(s.green),
                    children: ["BWL ", m.bowl]
                  }), ce.map(ie => (0, a.jsx)("span", {
                    style: {
                      ...y.tag(s.gold),
                      fontSize: 9,
                      padding: "1px 5px"
                    },
                    children: ie
                  }, ie))]
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  textAlign: "right",
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 4
                },
                children: [B ? (0, a.jsxs)("div", {
                  style: {
                    fontSize: 14,
                    fontWeight: 700,
                    color: s.gold
                  },
                  children: ["\u20B9", $, "Cr"]
                }) : (0, a.jsxs)("div", {
                  style: {
                    fontSize: 11,
                    color: s.muted
                  },
                  children: ["\u20B9", m.price, "Cr"]
                }), (0, a.jsx)("button", {
                  onClick: ie => {
                    ie.stopPropagation(), c(X ? null : m.name)
                  },
                  style: {
                    background: X ? `${o.color}33` : `${s.blue}33`,
                    border: `1.5px solid ${X?o.color:s.blue}88`,
                    borderRadius: 8,
                    color: X ? o.color : s.blue,
                    fontSize: 12,
                    fontWeight: 800,
                    padding: "5px 12px",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    letterSpacing: .3,
                    marginTop: 2
                  },
                  children: X ? "\u25B2 Hide" : "\u25BC Stats"
                })]
              })]
            }), (0, a.jsx)("div", {
              style: {
                marginTop: 6,
                height: 3,
                background: s.faint,
                borderRadius: 2,
                overflow: "hidden"
              },
              children: (0, a.jsx)("div", {
                style: {
                  height: "100%",
                  borderRadius: 2,
                  width: Qe + "%",
                  background: B ? o.color : s.blue,
                  opacity: .7,
                  transition: "width .4s"
                }
              })
            })]
          }), X && (() => {
            let ie = [...(n || []).map((ze, de) => ({
                label: `Season ${de+1}`,
                st: ze[m.name] || {},
                achMap: (() => {
                  let Yt = To(ze) || {},
                    fe = {};
                  return Yt.orange?.name === m.name && (fe["\u{1F7E7} Orange Cap"] = !0), Yt.purple?.name === m.name && (fe["\u{1F7EA} Purple Cap"] = !0), Yt.mvp?.name === m.name && (fe["\u2B50 MVP"] = !0), Yt.emerging?.name === m.name && (fe["\u{1F331} Emerging"] = !0), fe
                })()
              })), ...Y ? [{
                label: `Season ${l} (This Season)`,
                st: W,
                achMap: Object.fromEntries(ce.map(ze => [ze, !0]))
              }] : []],
              Ue = ie.some(ze => ze.st.runs > 0 || ze.st.wkts > 0 || ze.st.balls > 0 || ze.st.ballsBowled > 0);
            return (0, a.jsxs)("div", {
              style: {
                background: s.cardHi,
                border: `1px solid ${o.color}44`,
                borderTop: `1px solid ${s.border}`,
                borderRadius: "0 0 12px 12px",
                padding: "10px 12px 12px"
              },
              children: [(0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 6,
                  marginBottom: 10
                },
                children: [m.bat > 30 && (0, a.jsxs)("div", {
                  style: {
                    flex: 1
                  },
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 9,
                      color: s.muted,
                      letterSpacing: 1,
                      marginBottom: 3
                    },
                    children: "BATTING ABILITY"
                  }), (0, a.jsx)("div", {
                    style: {
                      height: 5,
                      background: s.faint,
                      borderRadius: 3,
                      overflow: "hidden"
                    },
                    children: (0, a.jsx)("div", {
                      style: {
                        height: "100%",
                        width: m.bat + "%",
                        background: s.blue,
                        borderRadius: 3
                      }
                    })
                  }), (0, a.jsxs)("div", {
                    style: {
                      fontSize: 10,
                      color: s.blue,
                      marginTop: 2
                    },
                    children: [m.bat, "/99"]
                  })]
                }), m.bowl > 30 && (0, a.jsxs)("div", {
                  style: {
                    flex: 1
                  },
                  children: [(0, a.jsx)("div", {
                    style: {
                      fontSize: 9,
                      color: s.muted,
                      letterSpacing: 1,
                      marginBottom: 3
                    },
                    children: "BOWLING ABILITY"
                  }), (0, a.jsx)("div", {
                    style: {
                      height: 5,
                      background: s.faint,
                      borderRadius: 3,
                      overflow: "hidden"
                    },
                    children: (0, a.jsx)("div", {
                      style: {
                        height: "100%",
                        width: m.bowl + "%",
                        background: s.green,
                        borderRadius: 3
                      }
                    })
                  }), (0, a.jsxs)("div", {
                    style: {
                      fontSize: 10,
                      color: s.green,
                      marginTop: 2
                    },
                    children: [m.bowl, "/99"]
                  })]
                })]
              }), Ue ? (0, a.jsx)(a.Fragment, {
                children: ie.length === 0 ? (0, a.jsx)("div", {
                  style: {
                    fontSize: 12,
                    color: s.muted,
                    textAlign: "center",
                    padding: "8px 0",
                    fontStyle: "italic"
                  },
                  children: "No season data available."
                }) : ie.map(({
                  label: ze,
                  st: de,
                  achMap: Yt
                }, fe) => {
                  let nn = de.runs > 0 || de.balls > 0,
                    Mt = de.wkts > 0 || de.ballsBowled > 0;
                  if (!nn && !Mt) return null;
                  let te = de.balls > 0 ? (de.runs / de.balls * 100).toFixed(1) : null,
                    Ae = de.ballsBowled > 0 ? (de.runsConceded / de.ballsBowled * 6).toFixed(2) : null,
                    De = Object.keys(Yt || {}),
                    Ee = fe === ie.length - 1;
                  return (0, a.jsxs)("div", {
                    style: {
                      marginBottom: 10,
                      paddingBottom: 10,
                      borderBottom: fe < ie.length - 1 ? `1px solid ${s.border}` : ""
                    },
                    children: [(0, a.jsxs)("div", {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 6
                      },
                      children: [(0, a.jsx)("div", {
                        style: {
                          ...y.label,
                          color: Ee ? o.color : s.muted
                        },
                        children: ze
                      }), De.length > 0 && (0, a.jsx)("div", {
                        style: {
                          display: "flex",
                          gap: 4,
                          flexWrap: "wrap",
                          justifyContent: "flex-end"
                        },
                        children: De.map(at => (0, a.jsx)("span", {
                          style: {
                            ...y.tag(s.gold),
                            fontSize: 9,
                            padding: "1px 5px"
                          },
                          children: at
                        }, at))
                      })]
                    }), nn && (0, a.jsxs)("div", {
                      style: {
                        marginBottom: 6
                      },
                      children: [(0, a.jsx)("div", {
                        style: {
                          fontSize: 9,
                          color: s.muted,
                          letterSpacing: 1,
                          marginBottom: 4
                        },
                        children: "BATTING"
                      }), (0, a.jsxs)("div", {
                        style: {
                          display: "flex",
                          gap: 5,
                          flexWrap: "wrap"
                        },
                        children: [(0, a.jsx)(z, {
                          label: "RUNS",
                          value: de.runs || 0,
                          color: s.gold
                        }), te && (0, a.jsx)(z, {
                          label: "SR",
                          value: te,
                          color: parseFloat(te) >= 140 ? s.green : parseFloat(te) >= 110 ? s.text : s.muted
                        }), (0, a.jsx)(z, {
                          label: "INN",
                          value: de.inns || 0,
                          color: s.soft
                        }), de.fours > 0 && (0, a.jsx)(z, {
                          label: "4s",
                          value: de.fours,
                          color: s.green
                        }), de.sixes > 0 && (0, a.jsx)(z, {
                          label: "6s",
                          value: de.sixes,
                          color: s.gold
                        })]
                      })]
                    }), Mt && (0, a.jsxs)("div", {
                      children: [(0, a.jsx)("div", {
                        style: {
                          fontSize: 9,
                          color: s.muted,
                          letterSpacing: 1,
                          marginBottom: 4
                        },
                        children: "BOWLING"
                      }), (0, a.jsxs)("div", {
                        style: {
                          display: "flex",
                          gap: 5,
                          flexWrap: "wrap"
                        },
                        children: [(0, a.jsx)(z, {
                          label: "WKTS",
                          value: de.wkts || 0,
                          color: s.green
                        }), Ae && (0, a.jsx)(z, {
                          label: "ECON",
                          value: Ae,
                          color: parseFloat(Ae) <= 7 ? s.green : parseFloat(Ae) <= 9 ? s.text : s.red
                        }), (0, a.jsx)(z, {
                          label: "OVS",
                          value: de.ballsBowled ? Math.floor(de.ballsBowled / 6) + (de.ballsBowled % 6 ? "." + de.ballsBowled % 6 : "") : "0",
                          color: s.soft
                        }), de.wkts > 0 && de.runsConceded > 0 && (0, a.jsx)(z, {
                          label: "AVG",
                          value: (de.runsConceded / de.wkts).toFixed(1),
                          color: s.blue
                        })]
                      })]
                    })]
                  }, fe)
                })
              }) : (0, a.jsxs)("div", {
                style: {
                  padding: "8px 0"
                },
                children: [(0, a.jsx)("div", {
                  style: {
                    fontSize: 12,
                    color: s.muted,
                    fontStyle: "italic",
                    marginBottom: K ? 6 : 0
                  },
                  children: K ? "No match stats \u2014 ratings as proxy:" : "No stats available."
                }), K && (0, a.jsxs)("div", {
                  style: {
                    display: "flex",
                    gap: 8
                  },
                  children: [m.bat >= 40 && (0, a.jsxs)("div", {
                    style: {
                      flex: 1,
                      background: s.cardHi,
                      borderRadius: 8,
                      padding: "6px 8px",
                      textAlign: "center"
                    },
                    children: [(0, a.jsx)("div", {
                      style: {
                        fontSize: 16,
                        fontWeight: 700,
                        color: s.gold
                      },
                      children: m.bat
                    }), (0, a.jsx)("div", {
                      style: {
                        fontSize: 9,
                        color: s.muted
                      },
                      children: "BAT RATING"
                    })]
                  }), m.bowl >= 50 && (0, a.jsxs)("div", {
                    style: {
                      flex: 1,
                      background: s.cardHi,
                      borderRadius: 8,
                      padding: "6px 8px",
                      textAlign: "center"
                    },
                    children: [(0, a.jsx)("div", {
                      style: {
                        fontSize: 16,
                        fontWeight: 700,
                        color: s.blue
                      },
                      children: m.bowl
                    }), (0, a.jsx)("div", {
                      style: {
                        fontSize: 9,
                        color: s.muted
                      },
                      children: "BOWL RATING"
                    })]
                  }), (0, a.jsxs)("div", {
                    style: {
                      flex: 1,
                      background: s.cardHi,
                      borderRadius: 8,
                      padding: "6px 8px",
                      textAlign: "center"
                    },
                    children: [(0, a.jsxs)("div", {
                      style: {
                        fontSize: 16,
                        fontWeight: 700,
                        color: m.form >= 7 ? s.green : m.form >= 4 ? s.gold : s.red
                      },
                      children: [m.form, "/10"]
                    }), (0, a.jsx)("div", {
                      style: {
                        fontSize: 9,
                        color: s.muted
                      },
                      children: "FORM"
                    })]
                  }), (0, a.jsxs)("div", {
                    style: {
                      flex: 1,
                      background: s.cardHi,
                      borderRadius: 8,
                      padding: "6px 8px",
                      textAlign: "center"
                    },
                    children: [(0, a.jsxs)("div", {
                      style: {
                        fontSize: 16,
                        fontWeight: 700,
                        color: s.soft
                      },
                      children: ["\u20B9", m.price, "Cr"]
                    }), (0, a.jsx)("div", {
                      style: {
                        fontSize: 9,
                        color: s.muted
                      },
                      children: "MARKET"
                    })]
                  })]
                })]
              }), (0, a.jsx)("div", {
                style: {
                  marginTop: 8,
                  display: "flex",
                  gap: 8
                },
                children: (0, a.jsx)("button", {
                  onClick: () => {
                    h(m.name), c(null)
                  },
                  style: {
                    ...y.btn(B ? `${s.red}22` : `linear-gradient(135deg,${o.color},${o.dark})`, B ? s.red : "#fff"),
                    flex: 1,
                    padding: "9px",
                    fontSize: 13
                  },
                  children: B ? "\u2715 Release" : "\u2713 Retain this player"
                })
              })]
            })
          })()]
        })
      };
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          background: `linear-gradient(180deg,${o.color}22,#07090F)`,
          borderBottom: `1px solid ${o.color}44`,
          flexShrink: 0
        },
        children: [(0, a.jsxs)("div", {
          style: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8
            },
            children: [(0, a.jsx)(lt, {
              id: e,
              size: 32
            }), (0, a.jsxs)("div", {
              children: [(0, a.jsxs)("div", {
                style: y.label,
                children: ["PLAYER RETENTIONS ", (0, a.jsx)("span", {
                  style: {
                    color: s.faint,
                    fontSize: 9
                  },
                  children: "v2.4"
                })]
              }), (0, a.jsxs)("div", {
                style: {
                  fontSize: 16,
                  fontWeight: 700,
                  color: o.color,
                  marginTop: 1
                },
                children: ["T20 Season ", l, " \u2192 Mega Auction"]
              })]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              textAlign: "right"
            },
            children: [(0, a.jsxs)("div", {
              style: {
                fontSize: 20,
                fontWeight: 800,
                color: x < 20 ? s.red : s.green
              },
              children: ["\u20B9", x, "Cr"]
            }), (0, a.jsx)("div", {
              style: {
                fontSize: 10,
                color: s.muted
              },
              children: "purse after"
            })]
          })]
        }), (0, a.jsxs)("div", {
          style: {
            display: "flex",
            gap: 6,
            marginTop: 8,
            flexWrap: "wrap",
            alignItems: "center"
          },
          children: [(0, a.jsxs)("span", {
            style: y.tag(u.length >= 6 ? s.gold : s.muted),
            children: [u.length, "/6 retained"]
          }), (0, a.jsxs)("span", {
            style: y.tag(s.blue),
            children: [T, " RTM", T !== 1 ? "s" : ""]
          }), (0, a.jsxs)("span", {
            style: y.tag(s.green),
            children: ["-\u20B9", p, "Cr"]
          })]
        }), (0, a.jsx)("div", {
          style: {
            display: "flex",
            gap: 8,
            marginTop: 8
          },
          children: (0, a.jsxs)("button", {
            onClick: w,
            style: {
              flex: 1,
              background: `linear-gradient(135deg,${s.purple},#7C3AED)`,
              border: "none",
              borderRadius: 10,
              color: "#fff",
              fontSize: 13,
              fontWeight: 700,
              padding: "9px 12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6
            },
            children: ["\u{1F916} Auto-Retain ", (0, a.jsx)("span", {
              style: {
                fontSize: 11,
                opacity: .8
              },
              children: "(AI picks best 4)"
            })]
          })
        }), v && (0, a.jsx)("div", {
          style: {
            marginTop: 6,
            background: `${s.purple}18`,
            border: `1px solid ${s.purple}44`,
            borderRadius: 8,
            padding: "6px 10px",
            fontSize: 11,
            color: s.purple
          },
          children: "\u{1F916} Auto-retained top 4 by: ability rating (70%) + current form + last season output. Ensure your desired XI is covered before confirming."
        }), (0, a.jsxs)("div", {
          style: {
            fontSize: 11,
            color: s.muted,
            marginTop: 6,
            lineHeight: 1.4
          },
          children: ["Tap ", (0, a.jsx)("strong", {
            style: {
              color: s.text
            },
            children: "\u25BC Stats"
          }), " for full season history \xB7 Tap ", (0, a.jsx)("strong", {
            style: {
              color: s.text
            },
            children: "+"
          }), " to retain \xB7 Max 5 capped + 2 uncapped \xB7 ", (0, a.jsxs)("span", {
            style: {
              color: s.blue
            },
            children: [n?.length || 0, " season", (n?.length || 0) !== 1 ? "s" : "", " of data available"]
          })]
        })]
      }), (0, a.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "10px 16px"
        },
        children: g.map(m => (0, a.jsx)(k, {
          p: m
        }, m.name))
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsxs)("button", {
          style: {
            ...y.btn(`linear-gradient(135deg,${o.color},${o.dark})`, "#fff")
          },
          onClick: () => {
            let m = g.filter(B => u.includes(B.name));
            i(u, p, m)
          },
          children: ["\u2713 Confirm \u2014 Retain ", u.length, " player", u.length !== 1 ? "s" : "", " \xB7 Go to Auction \u2192"]
        })
      })]
    })
  }

  function Nv({
    champion: e,
    playerTeamId: t,
    seasonStats: n,
    records: l,
    onFinish: i
  }) {
    let o = To(n) || {},
      r = ({
        icon: u,
        title: d,
        s: f,
        extra: c
      }) => f ? (0, a.jsxs)("div", {
        style: {
          ...y.card,
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 8
        },
        children: [(0, a.jsx)("span", {
          style: {
            fontSize: 24
          },
          children: u
        }), (0, a.jsxs)("div", {
          style: {
            flex: 1,
            minWidth: 0
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 1
            },
            children: d
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 16,
              fontWeight: 700,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            },
            children: f.name
          })]
        }), (0, a.jsx)("div", {
          style: {
            textAlign: "right",
            fontSize: 12,
            color: s.gold,
            whiteSpace: "nowrap"
          },
          children: c(f)
        })]
      }) : null;
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexShrink: 0
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "SEASON AWARDS"
        }), (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: "End-of-season wrap-up"
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "12px 16px"
        },
        children: [e && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            textAlign: "center",
            border: `1.5px solid ${s.gold}55`,
            marginBottom: 12
          },
          children: [(0, a.jsx)(lt, {
            id: e,
            size: 54
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 2
            },
            children: "CHAMPIONS"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 22,
              fontWeight: 700,
              color: e === t ? s.green : s.text
            },
            children: M[e]?.name || e
          }), e === t && (0, a.jsx)("div", {
            style: {
              color: s.green,
              marginTop: 4
            },
            children: "\u{1F389} You are the champions!"
          })]
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 11,
            color: s.muted,
            letterSpacing: 2,
            margin: "4px 0 8px"
          },
          children: "INDIVIDUAL AWARDS"
        }), (0, a.jsx)(r, {
          icon: "\u{1F947}",
          title: "Season MVP",
          s: o.mvp,
          extra: u => `${u.runs}r \xB7 ${u.wkts}w`
        }), (0, a.jsx)(r, {
          icon: "\u{1F7E7}",
          title: "Orange Cap \u2014 most runs",
          s: o.orange,
          extra: u => `${u.runs} runs`
        }), (0, a.jsx)(r, {
          icon: "\u{1F7EA}",
          title: "Purple Cap \u2014 most wickets",
          s: o.purple,
          extra: u => `${u.wkts} wkts`
        }), (0, a.jsx)(r, {
          icon: "\u{1F31F}",
          title: "Emerging Player \u2014 budget pick",
          s: o.emerging,
          extra: u => `${u.runs}r / ${u.wkts}w`
        }), (0, a.jsx)(r, {
          icon: "\u26A1",
          title: "Best Strike Rate",
          s: o.bestSR,
          extra: u => `SR ${(u.runs/u.balls*100).toFixed(1)}`
        }), (0, a.jsx)(r, {
          icon: "\u{1F3AF}",
          title: "Best Economy",
          s: o.bestEcon,
          extra: u => `Econ ${(u.runsConceded/u.ballsBowled*6).toFixed(2)}`
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 11,
            color: s.muted,
            letterSpacing: 2,
            margin: "14px 0 8px"
          },
          children: "ALL-TIME RECORDS (career)"
        }), l?.topTotal && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 8,
            fontSize: 13
          },
          children: ["Highest total \u2014 ", (0, a.jsxs)("strong", {
            style: {
              color: s.gold
            },
            children: [l.topTotal.team, " ", l.topTotal.runs, "/", l.topTotal.wkts]
          }), " vs ", l.topTotal.opp]
        }), l?.topScore && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 8,
            fontSize: 13
          },
          children: ["Best innings \u2014 ", (0, a.jsxs)("strong", {
            style: {
              color: s.gold
            },
            children: [l.topScore.name, " ", l.topScore.runs, "(", l.topScore.balls, ")"]
          }), " vs ", l.topScore.opp]
        }), l?.topBowl && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            marginBottom: 8,
            fontSize: 13
          },
          children: ["Best bowling \u2014 ", (0, a.jsxs)("strong", {
            style: {
              color: s.gold
            },
            children: [l.topBowl.name, " ", l.topBowl.wkts, "/", l.topBowl.runs]
          }), " vs ", l.topBowl.opp]
        }), !l?.topTotal && (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: "No records logged (matches were quick-simmed or skipped)."
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0,
          display: "flex",
          gap: 8
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000")
          },
          onClick: i,
          children: "\u{1F4CA} Coach Report & Next Season \u2192"
        })
      })]
    })
  }

  function Lv({
    inGame: e,
    currentExport: t,
    onLoadSlot: n,
    onSaveSlot: l,
    onDeleteSlot: i,
    onClearAll: o,
    onImport: r,
    storageBlocked: u,
    onClose: d
  }) {
    let [f, c] = (0, D.useState)(0), g = () => c(E => E + 1), [h, v] = (0, D.useState)(""), [A, w] = (0, D.useState)(""), [R, b] = (0, D.useState)(!1), p = nl(), x = E => {
      try {
        let z = new Date(E);
        return z.toLocaleDateString() + " " + z.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      } catch {
        return ""
      }
    }, T = async () => {
      try {
        await navigator.clipboard.writeText(t), w("\u2713 Code copied. Paste it into your Notes app to keep it safe.")
      } catch {
        w("Long-press the code box to select all, then Copy.")
      }
    };
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexShrink: 0
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "SAVES & BACKUP"
        }), (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: e ? "Save, back up, load or delete your games" : "Load, import or delete saved games"
        })]
      }), (0, a.jsxs)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "10px 16px"
        },
        children: [u && (0, a.jsxs)("div", {
          style: {
            ...y.card,
            border: `1.5px solid ${s.red}77`,
            background: s.red + "14",
            marginBottom: 12,
            fontSize: 13
          },
          children: ["\u26A0\uFE0F Your browser is blocking saves for local files, so slot saves may not survive closing the app. Use ", (0, a.jsx)("strong", {
            children: "Export"
          }), " below and keep the code safe \u2014 that always works."]
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 11,
            color: s.muted,
            letterSpacing: 2,
            marginBottom: 8
          },
          children: "SAVE SLOTS"
        }), p.map(E => (0, a.jsxs)("div", {
          style: {
            ...y.card,
            padding: "10px 12px",
            marginBottom: 8
          },
          children: [(0, a.jsxs)("div", {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: E.has || e && E.i > 0 ? 8 : 0
            },
            children: [E.has && E.meta.team ? (0, a.jsx)(lt, {
              id: E.meta.team,
              size: 28
            }) : (0, a.jsx)("div", {
              style: {
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "#1A2235",
                flexShrink: 0
              }
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1,
                minWidth: 0
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 14,
                  fontWeight: 700
                },
                children: E.i === 0 ? "Autosave" : "Slot " + E.i
              }), (0, a.jsx)("div", {
                style: {
                  fontSize: 11,
                  color: s.muted
                },
                children: E.has ? `${M[E.meta.team]?.short||""} \xB7 S${E.meta.seasonYear||1} \xB7 ${E.meta.played} matches \xB7 ${x(E.meta.savedAt)}` : "Empty"
              })]
            })]
          }), (0, a.jsxs)("div", {
            style: {
              display: "flex",
              gap: 6
            },
            children: [e && E.i > 0 && (0, a.jsx)("button", {
              style: {
                ...y.btn("#1A2235", s.gold),
                flex: 1,
                fontSize: 13,
                padding: "9px"
              },
              onClick: () => {
                let z = l(E.i);
                w(z ? `\u2713 Saved to Slot ${E.i}.` : "\u26A0\uFE0F Save failed \u2014 use Export."), g()
              },
              children: E.has ? "Overwrite" : "Save here"
            }), E.has && (0, a.jsx)("button", {
              style: {
                ...y.btn("linear-gradient(135deg,#1F9E5A,#0E6B3A)", "#fff"),
                flex: 1,
                fontSize: 13,
                padding: "9px"
              },
              onClick: () => n(E.i),
              children: "Load"
            }), E.has && (0, a.jsx)("button", {
              style: {
                ...y.btn("#1A2235", s.red),
                flex: 1,
                fontSize: 13,
                padding: "9px"
              },
              onClick: () => {
                i(E.i), w(`Slot ${E.i===0?"Autosave":E.i} deleted.`), g()
              },
              children: "Delete"
            })]
          })]
        }, E.i)), nl().some(E => E.has) && (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.red),
            fontSize: 13,
            padding: "10px",
            border: `1px solid ${s.red}55`,
            marginTop: 2,
            marginBottom: 6
          },
          onClick: () => {
            R ? (o(), b(!1), w("\u2713 All saves cleared."), g()) : (b(!0), w("Tap again to wipe ALL saved games \u2014 this can't be undone."))
          },
          children: R ? "\u26A0\uFE0F Tap again to confirm \u2014 delete everything" : "\u{1F5D1}\uFE0F Clear ALL saves"
        }), e && (0, a.jsxs)("div", {
          style: {
            marginTop: 14
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 2,
              marginBottom: 8
            },
            children: "EXPORT (BACKUP CODE \u2014 SURVIVES ANYTHING)"
          }), (0, a.jsx)("textarea", {
            readOnly: !0,
            value: t,
            onClick: E => E.target.select(),
            style: {
              width: "100%",
              height: 70,
              background: "#0A0E18",
              color: s.soft,
              border: `1px solid ${s.border}`,
              borderRadius: 10,
              padding: 10,
              fontSize: 11,
              fontFamily: "monospace",
              resize: "none",
              boxSizing: "border-box"
            }
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("#1A2235", s.gold),
              marginTop: 8,
              fontSize: 14,
              padding: "11px"
            },
            onClick: T,
            children: "\u{1F4CB} Copy backup code"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              marginTop: 6
            },
            children: "Paste this into your Notes app. To restore later, paste it into the Import box below."
          })]
        }), (0, a.jsxs)("div", {
          style: {
            marginTop: 14
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              letterSpacing: 2,
              marginBottom: 8
            },
            children: "IMPORT A BACKUP CODE"
          }), (0, a.jsx)("textarea", {
            value: h,
            onChange: E => v(E.target.value),
            placeholder: "Paste a backup code here\u2026",
            style: {
              width: "100%",
              height: 70,
              background: "#0A0E18",
              color: s.text,
              border: `1px solid ${s.border}`,
              borderRadius: 10,
              padding: 10,
              fontSize: 11,
              fontFamily: "monospace",
              resize: "none",
              boxSizing: "border-box"
            }
          }), (0, a.jsx)("button", {
            style: {
              ...y.btn("linear-gradient(135deg,#3A7BD5,#1E5BB0)", "#fff"),
              marginTop: 8,
              fontSize: 14,
              padding: "11px"
            },
            onClick: () => {
              if (!h.trim()) {
                w("Paste a code first.");
                return
              }
              r(h) || w("\u274C That code couldn't be read. Check you copied all of it.")
            },
            children: "\u{1F4E5} Load this code"
          })]
        }), A && (0, a.jsx)("div", {
          style: {
            marginTop: 12,
            padding: "10px 12px",
            borderRadius: 10,
            background: s.card,
            border: `1px solid ${s.border}`,
            fontSize: 13,
            color: s.gold
          },
          children: A
        }), (0, a.jsxs)("div", {
          style: {
            marginTop: 16,
            padding: "14px",
            background: "#080D18",
            borderRadius: 12,
            border: `1px solid ${s.border}`
          },
          children: [(0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.gold,
              letterSpacing: 2,
              marginBottom: 8
            },
            children: "\u{1F916} AI COMMENTARY (OPTIONAL)"
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 11,
              color: s.muted,
              marginBottom: 8,
              lineHeight: 1.6
            },
            children: "Enter your Anthropic API key to enable AI-written post-match reports. Leave blank to use built-in summaries. Key stored only on this device."
          }), (0, a.jsx)("input", {
            type: "password",
            placeholder: "sk-ant-... (optional)",
            defaultValue: typeof localStorage < "u" && localStorage.getItem("lcb_api_key") || "",
            onChange: E => {
              try {
                let z = E.target.value.trim();
                z ? localStorage.setItem("lcb_api_key", z) : localStorage.removeItem("lcb_api_key")
              } catch {}
            },
            style: {
              width: "100%",
              background: "#0D1117",
              border: `1.5px solid ${s.border}`,
              borderRadius: 8,
              padding: "8px 10px",
              fontSize: 12,
              color: s.text,
              fontFamily: "monospace",
              outline: "none",
              boxSizing: "border-box"
            }
          }), (0, a.jsx)("div", {
            style: {
              fontSize: 10,
              color: s.muted,
              marginTop: 6
            },
            children: "Get a free key at console.anthropic.com \u2192 API Keys"
          })]
        })]
      }), (0, a.jsx)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0
        },
        children: (0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.soft)
          },
          onClick: d,
          children: "\u2190 Back"
        })
      })]
    })
  }

  function Dv({
    players: e,
    current: t,
    onConfirm: n,
    onCancel: l
  }) {
    let [i, o] = (0, D.useState)(t && e.some(r => r.name === t) ? t : [...e].sort((r, u) => u.bat + u.bowl + u.form * 4 - (r.bat + r.bowl + r.form * 4))[0]?.name);
    return (0, a.jsxs)("div", {
      style: {
        ...y.app,
        height: "100dvh",
        display: "flex",
        flexDirection: "column"
      },
      children: [(0, a.jsxs)("div", {
        style: {
          ...y.hdr,
          flexShrink: 0
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 21,
            fontWeight: 700,
            color: s.gold
          },
          children: "CHOOSE CAPTAIN"
        }), (0, a.jsx)("div", {
          style: {
            color: s.muted,
            fontSize: 13
          },
          children: "Your captain gets a small leadership lift in the match."
        })]
      }), (0, a.jsx)("div", {
        style: {
          flex: 1,
          overflowY: "auto",
          padding: "8px 16px"
        },
        children: e.map(r => {
          let u = i === r.name;
          return (0, a.jsxs)("div", {
            onClick: () => o(r.name),
            style: {
              ...y.card,
              padding: "10px 12px",
              marginBottom: 6,
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: `1.5px solid ${u?s.gold:s.border}`,
              background: u ? s.gold + "14" : s.card,
              cursor: "pointer"
            },
            children: [(0, a.jsx)("div", {
              style: {
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: u ? s.gold : "#1A2235",
                color: u ? "#000" : s.muted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 13,
                flexShrink: 0
              },
              children: u ? "C" : ""
            }), (0, a.jsxs)("div", {
              style: {
                flex: 1,
                minWidth: 0
              },
              children: [(0, a.jsx)("div", {
                style: {
                  fontSize: 15,
                  fontWeight: 700
                },
                children: r.name
              }), (0, a.jsxs)("div", {
                style: {
                  display: "flex",
                  gap: 6,
                  marginTop: 2
                },
                children: [Dl(r.role), r.bat > 60 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.blue
                  },
                  children: ["BAT ", r.bat]
                }), r.bowl > 60 && (0, a.jsxs)("span", {
                  style: {
                    fontSize: 11,
                    color: s.green
                  },
                  children: ["BWL ", r.bowl]
                }), r.form > 5 && (0, a.jsx)("span", {
                  style: {
                    fontSize: 11,
                    color: s.gold
                  },
                  children: "\u{1F525}"
                })]
              })]
            })]
          }, r.name)
        })
      }), (0, a.jsxs)("div", {
        style: {
          padding: "12px 16px",
          borderTop: `1px solid ${s.border}`,
          flexShrink: 0,
          display: "flex",
          gap: 8
        },
        children: [(0, a.jsx)("button", {
          style: {
            ...y.btn("#1A2235", s.soft),
            flex: 1
          },
          onClick: l,
          children: "Cancel"
        }), (0, a.jsx)("button", {
          style: {
            ...y.btn("linear-gradient(135deg,#F4A200,#E8870A)", "#000"),
            flex: 2
          },
          onClick: () => n(i),
          children: "\u2713 Confirm Captain"
        })]
      })]
    })
  }

  function Wv() {
    let [e, t] = (0, D.useState)("splash"), [n, l] = (0, D.useState)("real"), [i, o] = (0, D.useState)(null), [r, u] = (0, D.useState)(""), [d, f] = (0, D.useState)(null), [c, g] = (0, D.useState)([]), [h, v] = (0, D.useState)([]), [A, w] = (0, D.useState)(So()), [R, b] = (0, D.useState)(null), [p, x] = (0, D.useState)(null), [T, E] = (0, D.useState)({}), [z, k] = (0, D.useState)(null), [m, B] = (0, D.useState)(null), [C, H] = (0, D.useState)("Pro"), [$, W] = (0, D.useState)(null), [Y, K] = (0, D.useState)({}), [re, V] = (0, D.useState)(null), [X, ce] = (0, D.useState)(!1), [be, Ie] = (0, D.useState)(!1), [Qe, ie] = (0, D.useState)(null), [Ue, ze] = (0, D.useState)(!1), [de, Yt] = (0, D.useState)(!1), [fe, nn] = (0, D.useState)(1), [Mt, te] = (0, D.useState)([]), [Ae, De] = (0, D.useState)(Object.fromEntries(Object.keys(M).map(S => [S, {
      season: [],
      cumulative: 0
    }]))), [Ee, at] = (0, D.useState)(null), [fi, xn] = (0, D.useState)([]), [Wl, An] = (0, D.useState)(0), [Hl, Ct] = (0, D.useState)(null), [it, Kt] = (0, D.useState)("QF1"), [N, q] = (0, D.useState)(0), [I, J] = (0, D.useState)(!1), [Q, Z] = (0, D.useState)(null), [Se, G] = (0, D.useState)(null), [F, Oe] = (0, D.useState)(null), [Ve, ot] = (0, D.useState)("GROUP"), [wn, pn] = (0, D.useState)(null), [lcbPrev, setLcbPrev] = (0, D.useState)(null);
    (0, D.useEffect)(() => {
      try {
        let S = av();
        S && (xo(0) || ar(0, S, "Autosave"), ad())
      } catch {}
      ce(nl().some(S => S.has)), Ie(rv())
    }, []);

    function da() {
      let S = uv();
      if (!S) return;
      if (!S.career && Object.values(S.teams || {}).some(U => (U.retained || []).length)) {
        window.alert("This auction was saved by an older version, which did not store your season or titles. To keep your career safe it cannot be continued. Tap Continue Saved Season instead, then start the auction again.");
        return
      }
      // Clear whatever was in memory, then put the saved career back.
      or(), nn(1), te([]), xn([]), q(0), J(!1), Z(null), G(null), Oe(null), ot("GROUP"), pn(null), Ct(null), Kt("QF1"), at(null), V(null);
      if (S.career && !_l(S.career)) return;
      setLcbPrev(S.career?.prev || null), o(S.playerTeamId), ie(S), t("auction")
    }

    function Wt(S) {
      if (!S) return S;
      let U = {};
      return Object.values(M).forEach(j => j.players.forEach(ee => {
        U[ee.name] = ee
      })), S.map(j => U[j.name] ? {
        ...U[j.name]
      } : j)
    }

    function Nn() {
      return {
        v: 2,
        mode: n,
        playerTeamId:i,screen:e,clScreen:/^cl(briefing|group|bracket)$/.test(e)?e:R?.clMatch?R.clBracketKey?"clbracket":"clgroup":null,difficulty:C,
        records: Y,
        rosters: Object.fromEntries(Object.keys(M).map(S => [S, M[S].players])),
        captains: Object.fromEntries(Object.keys(M).map(S => [S, M[S].captain])),
        playerXI: d,
        playerSubs: c,
        table: A,
        seasonStats: T,
        playerCaptain: m,
        playerBatOrder: z,
        seasonYear: fe,
        coachLog: Ae,
        playoffResult: Ee,
        retainedNames: fi,
        statsHistory: Mt,
        playerCoachName: r,
        playoffBracket: Hl,
        playoffStage: it,
        iplWins: N,
        clUnlocked: I,
        clTeams: Q,
        clGroupResults: Se,
        clBracket: F,
        clStage: Ve,
        clChampion: wn,
        fixtures: h.map(S => ({
          ...S,
          date: S.date instanceof Date ? S.date.toISOString() : S.date
        }))
      }
    }(0, D.useEffect)(() => {
      if ((e === "season" || e === "playoffs" || e === "postmatch" || e === "awards" || e==="retention"||e==="briefing"||e==="clbriefing"||e==="clgroup"||e==="clbracket")&&i&&d) {
        let S = ar(0, Nn(), "Autosave");
        ce(S || nl().some(U => U.has)), ze(!S)
      }
    }, [e,h,A,T,d,c,m,z,Wl,Se,F]);

    function _l(S) {
      if (!S) return !1;
      try {
        if (Object.keys(S.rosters || {}).forEach(j => {
            M[j] && (M[j].players = S.rosters[j].map(ee => ({
              ...ee
            })), S.captains && S.captains[j] && (M[j].captain = S.captains[j]))
          }), l(S.mode || "real"), o(S.playerTeamId), H(S.difficulty || "Pro"), py(S.difficulty || "Pro"), K(S.records || {}), f(S.playerXI), g(S.playerSubs || []), B(S.playerCaptain || null), w(S.table || So()), E(S.seasonStats || {}), k(S.playerBatOrder || null), nn(S.seasonYear || 1), te(S.statsHistory || []), S.playerCoachName) {
          u(S.playerCoachName);
          let j = S.playerTeamId;
          j && M[j] && (M[j].coach = {
            ...M[j].coach,
            name: S.playerCoachName
          })
        }
        De(S.coachLog || Object.fromEntries(Object.keys(M).map(j => [j, {
          season: [],
          cumulative: 0
        }]))), at(S.playoffResult || null), xn(S.retainedNames || []), S.playoffBracket && Ct(S.playoffBracket), S.playoffStage && Kt(S.playoffStage), S.iplWins && q(S.iplWins || 0), S.clUnlocked && J(!0), S.clTeams && Z(S.clTeams), S.clGroupResults && G(S.clGroupResults), S.clBracket && Oe(S.clBracket), S.clStage && ot(S.clStage), S.clChampion && pn(S.clChampion), v((S.fixtures || []).map(j => ({
          ...j,
          date: j.date ? new Date(j.date) : new Date
        })));
        let U = (S.fixtures || []).length > 0 && (S.fixtures || []).every(j => j.result);
        return t(S.clScreen&&S.clTeams&&S.clBracket?S.clScreen:S.screen==="retention"&&S.clChampion?"retention":S.screen==="playoffs"||U?"playoffs":"season"),!0
      } catch {
        return !1
      }
    }

    function gi() {
      let S = xo(0);
      S && S.state && _l(S.state) || (id(0), ce(nl().some(U => U.has)), t("mode"))
    }

    function hi(S) {
      let U = xo(S);
      U && U.state && _l(U.state)
    }

    function mr(S) {
      let U = sv(S);
      return U ? _l(U) : !1
    }

    function zo(S, U) {
      let j = ar(S, Nn(), U);
      return ce(j || nl().some(ee => ee.has)), ze(!j), j
    }

    function O(S) {
      id(S), S === 0 && ad();
      let U = !xo(S);
      ze(!U), ce(nl().some(j => j.has))
    }

    function _() {
      for (let U = 0; U < Ny; U++) id(U);
      ad();
      let S = !nl().some(U => U.has);
      ze(!S), ce(!1), t("mode")
    }

    function P(S, U) {
      f(S), g(U);
      let j = [...S].sort((ae, ge) => ge.bat + ge.bowl + ge.form * 4 - (ae.bat + ae.bowl + ae.form * 4))[0];
      B(j ? j.name : null);
      let ee = F1(),
        oe = ld(ee, So(), i, {});
      v(oe.fixtures), w(oe.table), E(oe.stats),(n==="auction"||fe>1)&&(cv(),Ie(!1)),t("season")}function Re() {
      let S = ld(h, A, i, T);
      v(S.fixtures), w(S.table), E(S.stats)
    }

    function He(S) {
      let U = Wt(d) || [],
        j = Wt(c) || [],
        ee = M[i].players,
        oe = null;
      if (U.some(ae => ae.injuredFor > 0)) {
        let ae = new Set(U.map(we => we.name)),
          ge = we => we.bat * .55 + we.bowl * .5 + we.form * 5,
          Ye = ee.filter(we => !(we.injuredFor > 0) && !ae.has(we.name)).sort((we, ne) => ge(ne) - ge(we)),
          Ze = U.filter(we => we.overseas && !(we.injuredFor > 0)).length,
          pt = [];
        U = U.map(we => {
          if (we.injuredFor > 0) {
            let ne = Ye.findIndex(rt => rt && (!rt.overseas || Ze < 4));
            if (ne >= 0) {
              let rt = Ye.splice(ne, 1)[0];
              return rt.overseas && Ze++, pt.push(`${rt.name} in for ${we.name}`), {
                ...rt
              }
            }
          }
          return we
        }), pt.length && (oe = `\u{1F915} Injury reshuffle \u2014 ${pt.join("; ")}. Tap "Change XI" to adjust.`)
      }
      f(U), g(j), W(oe), b(S), t("prematch")
    }

    function lcbLeaveCL(){
let S=R?.home===i?R?.away:R?.home,U=R?.clBracketKey;
S&&S!==i&&gt[S]&&!ur[S]&&delete M[S],b(null),W(null),t(U?"clbracket":"clgroup")}
// A Champions League match you played: it counts towards that tournament only,
// never the league table, fixtures or season statistics.
function lcbFinishCL(S){
let U=S.winner,j=S.result;
Oy([il(S.inn1.overHistory),il(S.inn2.overHistory)]),ev(i);
if(!U&&R.clBracketKey)U=lcbGroupHigher(R.home,R.away,Se,i),j=`Match tied \u2014 ${M[U]?.name||U} go through (higher group finish)`;
let ee=Z1(S.inn1,S.inn2,S.bat1,S.bat2,U?M[U]?.short:null)?.name||"",oe=ae=>R.clBracketKey||ae!==i?ae:"IPL_CHAMP",
ge={t1:oe(R.home),t2:oe(R.away),winner:U?oe(U):null,result:j,mom:ee};
if(R.clBracketKey){let ae=R.clBracketKey;Oe(Ye=>lcbKnockout(Ye,ae,ge))}
else{let ae=R.clGrp,Ye=R.clKey;G(Ze=>({...Ze,[ae]:{...Ze?.[ae],[Ye]:ge}}))}
x({...S,winner:U,result:j,report:null}),t("postmatch")}
function st(S){if(R.clMatch)return lcbFinishCL(S);let U=R.home===i?R.away:R.home,
        j = S.firstBatTeamId || (R.batFirst === "opp" ? U : i),
        ee = j === R.home ? S.inn1 : S.inn2,
        oe = j === R.home ? S.inn2 : S.inn1,
        ae = {
          winner: S.winner,
          homeRuns: ee.total,
          homeOvers: ee.overHistory.length,
          homeAllOut: ee.wickets >= 10,
          awayRuns: oe.total,
          awayOvers: oe.overHistory.length,
          awayAllOut: oe.wickets >= 10
        },
        ge = h.map(rt => rt.id === R.id ? {
          ...rt,
          result: {
            winner: S.winner,
            summary: S.result
          }
        } : rt),
        Ye = ky(A, R, ae),
        Ze = il(S.inn1.overHistory),
        pt = il(S.inn2.overHistory),
        we = JSON.parse(JSON.stringify(T));
      gr(we, Ze), gr(we, pt), Oy([Ze, pt]), K(rt => tv(rt, S));
      let ne = ld(ge, Ye, i, we);
      v(ne.fixtures), w(ne.table), E(ne.stats), ev(i), fv(S.bat1, `${S.inn1.total}/${S.inn1.wickets}(${S.inn1.overHistory.length}ov)`, S.bat2, `${S.inn2.total}/${S.inn2.wickets}(${S.inn2.overHistory.length}ov)`, S.result).then(rt => x(mt => ({
        ...mt,
        report: rt
      }))), x({
        ...S,
        report: null
      }), t("postmatch")
    }

    function xe() {
      let S = R;
      if (!S) return;
      let U = S.home === i ? S.away : S.home,
        j = al[S.venue] || al["Gujarat International Ground"],
        ee = By(d, m),
        oe = Ll(M[U].players),
        ae = Math.random() < .5,
        ge = fr(ae ? ee : oe, ae ? oe : ee, 1, j, null, ae ? 0 : ll, ae ? ll : 0),
        Ye = fr(ae ? oe : ee, ae ? ee : oe, 2, j, ge.total + 1, ae ? ll : 0, ae ? 0 : ll),
        Ze = ae ? M[i].short : M[U].short,
        pt = ae ? M[U].short : M[i].short,
        we, ne;
      Ye.total > ge.total ? (we = ae ? U : i, ne = `${pt} won by ${10-Ye.wickets} wickets`) : Ye.total === ge.total ? (we = null, ne = "Match tied") : (we = ae ? i : U, ne = `${Ze} won by ${ge.total-Ye.total} runs`), st({
        inn1: ge,
        inn2: Ye,
        result: ne,
        winner: we,
        bat1: Ze,
        bat2: pt,
        fix: S,
        firstBatTeamId: ae ? i : U
      })
    }
    let Me = h.length > 0 && h.every(S => S.result),
      ln = h.filter(S => S.home === i || S.away === i);
    return (0, a.jsxs)("div", {
      style: {
        background: s.bg,
        minHeight: "100dvh"
      },
      children: [e === "splash" && (0, a.jsx)(Av, {
        onNext: () => t("mode")
      }), e === "mode" && (0, a.jsx)(kv, {
        hasSave: X,
        onResume: gi,
        onManageSaves: () => {
          Yt(!1), t("saves")
        },
        hasAuctionSave: be,
        onResumeAuction: da,
        difficulty: C,
        onSetDifficulty: S => {
          H(S), py(S)
        },
        onBack: () => t("splash"),
        onSelect: S => {
          l(S), or(), Object.keys(M).forEach(U => {
            delete M[U]._retainedNames
          }), ie(null), K({}), V(null), B(null), at(null), Ct(null), Kt("QF1"), An(0), q(0), J(!1), Z(null), G(null), Oe(null), ot("GROUP"), pn(null), te([]), nn(1), De(Object.fromEntries(Object.keys(M).map(U => [U, {
            season: [],
            cumulative: 0
          }]))), xn([]), t("team")
        }
      }), e === "saves" && (0, a.jsx)(Lv, {
        inGame: de,
        storageBlocked: Ue,
        currentExport: de ? ov(Nn()) : "",
        onLoadSlot: hi,
        onSaveSlot: zo,
        onDeleteSlot: O,
        onClearAll: _,
        onImport: mr,
        onClose: () => t(de ? "season" : "mode")
      }), e === "team" && (0, a.jsx)(Tv, {
        onSelect: S => {
          o(S), r && r.trim() && M[S] && (M[S].coach = {
            ...M[S].coach,
            name: r.trim()
          }), t("grandmission")
        },
        onBack: () => t("mode"),
        coachName: r,
        onCoachNameChange: u
      }), e === "auction" && i && (0, a.jsx)(Ov, {
        playerTeamId: i,
        resumeState:Qe,lcbCareer:()=>({...Nn(),prev:lcbPrev}),seasonYear:fe,
        lastSeasonStats: fe > 1 && (Mt.length > 0 ? Mt[Mt.length - 1] : T) || null,
        lastTable: fe > 1 && lcbPrev?.table || null,
        lastChampion: fe > 1 && lcbPrev?.champion || null,
        lastFinalist: fe > 1 && lcbPrev?.finalist || null,
        playerRetainedNames: fe > 1 ? fi : null,
        playerRetainedObjects: fe > 1 && M[i]?._retainedObjects || null,
        onExit: () => {
          Ie(!0), ie(null), t("mode")
        },
        onComplete:()=>{ie(null),Ie(!0),t("xi")}
      }), e === "grandmission" && i && (0, a.jsx)(gv, {
        teamId: i,
        onBegin: () => t("briefing")
      }), e === "briefing" && i && (0, a.jsx)(yv, {
        playerTeamId: i,
        seasonYear: fe,
        coachLog: Ae,
        table: A,
        fixtures: h,
        iplWins: N,
        onContinue: () => {
          fe > 1 ? t("auction") : t(n === "auction" ? "auction" : "xi")
        },
        onBack: fe === 1 ? () => t("grandmission") : null
      }), e === "xi" && i && (0, a.jsx)(Sy, {
        teamId: i,
        onConfirm: (S, U) => P(S, U),
        onBack: () => t("briefing")
      }), e === "matchxi" && i && d && (0, a.jsx)(Sy, {
        teamId: i,
        editMode: !0,
        initialXI: d.map(S => S.name),
        initialSubs: c.map(S => S.name),
        onConfirm: (S, U) => {
          if (f(S), g(U), k(null), !S.some(j => j.name === m)) {
            let j = [...S].sort((ee, oe) => oe.bat + oe.bowl + oe.form * 4 - (ee.bat + ee.bowl + ee.form * 4))[0];
            B(j ? j.name : null)
          }
          t("prematch")
        },
        onCancel: () => t("prematch")
      }), e === "battingorder" && i && d && (0, a.jsx)(Ev, {
        players: d,
        initialOrder: z,
        onConfirm: S => {
          k(S), t("prematch")
        },
        onCancel: () => t("prematch")
      }), e === "captain" && i && d && (0, a.jsx)(Dv, {
        players: d,
        current: m,
        onConfirm: S => {
          B(S), t("prematch")
        },
        onCancel: () => t("prematch")
      }), e === "season" && i && (0, a.jsx)(Bv, {
        teamId: i,
        fixtures: ln,
        allFixtures: h,
        table: A,
        onPlayMatch: He,
        onSimulateToNext: Re,
        seasonStats: T,
        seasonYear: fe,
        coachLog: Ae,
        onManageSaves: () => {
          Yt(!0), t("saves")
        },
        onSaveExit: () => {
          let S = zo(0, "Autosave");
          ze(!S), t("mode")
        }
      }), e === "prematch" && R && i && d && (0, a.jsx)(zv, {
        fix: R,
        playerTeamId: i,
        playerXI: d,
        batOrderNames: z,
        onEditXI: () => t("matchxi"),
        onEditOrder: () => t("battingorder"),
        onEditCaptain: () => t("captain"),
        captainName: m,
        onQuickSim: xe,
        injuryNote: $,
        onCancel:()=>R.clMatch?lcbLeaveCL():t("season"),
        onStart: ({
          batFirst: S,
          oppTeamId: U
        }) => {
          t("match"), b(j => ({
            ...j,
            batFirst: S,
            oppTeamId: U
          }))
        }
      }), e === "match" && R && i && d && (0, a.jsx)(Wy, {
        fix: R,
        playerTeamId: i,
        playerXI: d,
        playerSubs: c,
        batFirst: R.batFirst || "player",
        oppTeamId: R.oppTeamId || Object.keys(M).find(S => S !== i),
        batOrderNames: z,
        captainName: m,
        onComplete: st
      }), e === "postmatch" && p && (0, a.jsx)(Hy, {
        matchData: p,
        playerTeamId: i,
        seasonYear: fe,
        coachLog: Ae,
        onContinue: () => {
          let S = R?.clMatch,
            U = R?.clBracketKey,
            j = R ? R.home === i ? R.away : R.home : null;
          S && j && gt[j] && !["MUM", "CHN", "BNG", "GJ", "KOL", "DEL", "LKO", "PJB", "RJN", "HYD"].includes(j) && delete M[j], b(null), W(null), t(S ? U ? "clbracket" : "clgroup" : Me ? "playoffs" : "season")
        }
      }), e === "playoffs" && i && d && (0, a.jsx)(Cv, {
        table: A,
        playerTeamId: i,
        playerXI: d,
        playerSubs: c,
        seasonYear: fe,
        coachLog: Ae,
        bracket: Hl,
        stage: it,
        onBracketUpdate: (S, U) => {
          Ct(S), Kt(U)
        },
        onMatchDone: (S, U) => {
          S && Ct(S), U && Kt(U), An(j => j + 1)
        },
        onSave: (S, U) => {
          Ct(S), Kt(U), setTimeout(() => {
            let j = ar(0, Nn(), "Autosave");
            ce(j || nl().some(ee => ee.has)), ze(!j)
          }, 50)
        },
        onSeasonEnd: (S, U, j) => {
          V(S), at({
            champion: S,
            finalist: U,
            top4: j || []
          }), t("awards")
        }
      }), e === "awards" && (0, a.jsx)(Nv, {
        champion: re,
        playerTeamId: i,
        seasonStats: T,
        records: Y,
        onFinish: () => t("coachreport")
      }), e === "coachreport" && Ee && (() => {
        let S = Object.values(Ae).some(oe => (oe.season || []).length >= fe),
          U = To(T) || {},
          j = Ee.top4 || [],
          ee = S ? Ae : (() => {
            let oe = {
              ...Ae
            };
            return Object.keys(M).forEach(ae => {
              oe[ae] = nv(ae, A, Ee.champion, Ee.finalist, j, U, Ae[ae])
            }), oe
          })();
        return (0, a.jsx)(Rv, {
          playerTeamId: i,
          seasonYear: fe,
          coachLog: ee,
          playerCoachName: r,
          table: A,
          champion: Ee.champion,
          finalist: Ee.finalist,
          top4Ids: Ee.top4 || [],
          awards: U,
          isLastSeason: fe === 3,
          onNext: () => {
            S || De(ee);
            let oe = Ee?.champion === i,
              ae = Math.min(N, fe - 1),
              ge = oe ? ae + 1 : ae;
            (oe || ae !== N) && q(ge);
            let Ye = ge >= 2,
              Ze = fe === 3,
              pt = fe >= 2 && ge >= 2;
            if (Ye && pt && (Ze || ge === 2)) {
              G1(i);
              let we = {};
              Object.keys(gt).forEach(ne => {
                we[ne] = {
                  ...gt[ne]
                }
              }), Z(we), J(!0), G({
                A: {},
                B: {}
              }), Oe({
                sf1: {
                  t1: null,
                  t2: null,
                  winner: null,
                  result: null
                },
                sf2: {
                  t1: null,
                  t2: null,
                  winner: null,
                  result: null
                },
                final: {
                  t1: null,
                  t2: null,
                  winner: null,
                  result: null
                }
              }), ot("GROUP"), pn(null), t("clbriefing")
            } else t(Ze && !Ye ? "endcycle" : "retention")
          }
        })
      })(), e === "endcycle" && i && (0, a.jsx)(hv, {
        playerTeamId: i,
        seasonYear: fe,
        coachLog: Ae,
        iplWins: N,
        onRestart: () => {
          or(), Object.keys(M).forEach(S => {
            delete M[S]._retainedNames
          }), nn(1), w(So()), E({}), v([]), V(null), at(null), Ct(null), Kt("QF1"), An(0), q(0), J(!1), Z(null), G(null), Oe(null), ot("GROUP"), pn(null), K({}), xn([]), te([]), De(Object.fromEntries(Object.keys(M).map(S => [S, {
            season: [],
            cumulative: 0
          }]))), k(null), B(null), f(null), g([]), W(null), x(null), b(null), t("grandmission")
        }
      }), e === "retention" && i && (0, a.jsx)(Mv, {
        playerTeamId: i,
        seasonStats: T,
        statsHistory: Mt,
        seasonYear: fe,
        onConfirm: (S, U, j) => {
          xn(S), te(oe => [...oe, JSON.parse(JSON.stringify(T))]), lv(S, i, T, j);
          let ee = fe >= 3 ? 1 : fe + 1;
          setLcbPrev({
            table: A,
            champion: Ee?.champion,
            finalist: Ee?.finalist
          }), nn(ee), w(So()), E({}), v([]), V(null), at(null), Ct(null), Kt("QF1"), An(0), K({}), k(null), B(null), f(null), g([]), W(null), t("briefing")
        }
      }), e === "clbriefing" && Q && i && (0, a.jsx)(pv, {
        playerTeamId: i,
        clTeamsResolved: Q,
        onStart: () => t("clgroup")
      }), e === "clgroup" && Q && (0, a.jsx)(mv, {
        playerTeamId: i,
        clTeamsResolved: Q,
        groupResults: Se || {
          A: {},
          B: {}
        },
        onUpdateResults: (S, U) => G(j => ({
          ...j,
          [S]: {
            ...j?.[S],
            ...U
          }
        })),
        onPlayMatch: (S, U, j, ee) => {
          let oe = U === "IPL_CHAMP" ? i : U,
            ae = j === "IPL_CHAMP" ? i : j,
            ge = oe === i ? ae : oe;
          if (gt[ge]) {
            let Ze = Q?.[ge] || gt[ge];
            M[ge]=lcbVisitor(Ze,ge)
          }
          let Ye = {
            id: `cl_${S}_${ee}`,
            home:oe,away:ae,venue:M[oe]?.ground,clMatch:!0,clGrp:S,
            clKey: ee
          };
          b(Ye), f(Ll(M[i].players)), g([]), B(M[i].captain), t("prematch")
        },
        onAdvance: (S, U) => {
          let Ye=Ze=>Ze?.id==="IPL_CHAMP"?i:Ze?.id,j=Ye(S[0]),ee=Ye(S[1]),oe=Ye(U[0]),ae=Ye(U[1]);
          Oe({
            sf1: {
              t1: j,
              t2: ae,
              winner: null,
              result: null
            },
            sf2: {
              t1: oe,
              t2: ee,
              winner: null,
              result: null
            },
            final: {
              t1: null,
              t2: null,
              winner: null,
              result: null
            }
          }), t("clbracket")
        }
      }), e === "clbracket" && Q && F && (0, a.jsx)(vv, {
        playerTeamId: i,
        clTeamsResolved: Q,
        bracket: F,
        onUpdateBracket: S => {
          Oe(S), An(U => U + 1)
        },
        onPlayBracket: S => {
          let U = S.home === "IPL_CHAMP" ? i : S.home,
            j = S.away === "IPL_CHAMP" ? i : S.away,
            ee = U === i ? j : U;
          if (gt[ee]) {
            let oe = Q?.[ee] || gt[ee];
            M[ee]=lcbVisitor(oe,ee)
          }
          b({...S,home:U,away:j,venue:S.clBracketKey==="final"?"Gujarat International Ground":M[U]?.ground,clMatch:!0}), f(Ll(M[i].players)), g([]), B(M[i].captain), t("prematch")
        },
        onSeasonEnd: S => {
          pn(S), J(!1), Z(null), G(null), Oe(null), ot("GROUP"), t("retention")
        }
      })]
    })
  }
  var dd = class extends D.Component {
    constructor(t) {
      super(t), this.state = {
        err: null
      }
    }
    static getDerivedStateFromError(t) {
      return {
        err: t
      }
    }
    componentDidCatch(t, n) {}
    render() {
      return this.state.err ? (0, a.jsxs)("div", {
        style: {
          minHeight: "100dvh",
          background: "#06080F",
          color: "#E2E8F0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          textAlign: "center",
          fontFamily: "system-ui,-apple-system,Segoe UI,Roboto,sans-serif"
        },
        children: [(0, a.jsx)("div", {
          style: {
            fontSize: 40,
            marginBottom: 8
          },
          children: "\u{1F3CF}"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 20,
            fontWeight: 700,
            color: "#F4A200",
            marginBottom: 6
          },
          children: "Something glitched"
        }), (0, a.jsx)("div", {
          style: {
            fontSize: 14,
            color: "#94A3B8",
            maxWidth: 340,
            lineHeight: 1.5
          },
          children: "Your saved games are safe \u2014 they're stored on your device and weren't affected. Reload to continue from your last save."
        }), (0, a.jsx)("button", {
          onClick: () => {
            try {
              location.reload()
            } catch {}
          },
          style: {
            marginTop: 20,
            background: "linear-gradient(135deg,#F4A200,#E8870A)",
            color: "#000",
            border: "none",
            borderRadius: 12,
            padding: "13px 28px",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer"
          },
          children: "\u21BB Reload game"
        }), (0, a.jsxs)("details", {
          style: {
            marginTop: 22,
            maxWidth: 340,
            fontSize: 11,
            color: "#64748B"
          },
          children: [(0, a.jsx)("summary", {
            style: {
              cursor: "pointer"
            },
            children: "Show details (screenshot this for support)"
          }), (0, a.jsx)("div", {
            style: {
              marginTop: 8,
              textAlign: "left",
              wordBreak: "break-word",
              fontFamily: "monospace"
            },
            children: String(this.state.err && this.state.err.message || this.state.err)
          })]
        })]
      }) : this.props.children
    }
  };

  function gd() {
    return (0, a.jsx)(dd, {
      children: (0, a.jsx)(Wv, {})
    })
  }
  var Uy = $l(bo()),
    Hv = (0, _y.createRoot)(document.getElementById("root"));
  Hv.render((0, Uy.jsx)(gd, {}));
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/