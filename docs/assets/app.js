//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function ee() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, te = Object.prototype.hasOwnProperty;
	function w(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function T(e, t) {
		return w(e.type, t, e.props);
	}
	function E(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ne(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var D = /\/+/g;
	function O(e, t) {
		return typeof e == "object" && e && e.key != null ? ne("" + e.key) : t.toString(36);
	}
	function re(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(ee, ee) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function ie(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ie(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + O(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(D, "$&/") + "/"), ie(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = T(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(D, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + O(a, u), c += ie(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + O(a, u++), c += ie(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ie(re(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function k(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ie(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ae(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var A = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, j = {
		map: k,
		forEach: function(e, t, n) {
			k(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return k(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return k(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = j, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !te.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return w(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) te.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return w(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = E, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ae
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = C.T, n = {};
		C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ee, A);
		} catch (e) {
			A(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.2.6";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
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
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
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
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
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
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, E());
		else {
			var t = n(l);
			t !== null && O(x, t.startTime - e);
		}
	}
	var S = !1, ee = -1, C = 5, te = -1;
	function w() {
		return g ? !0 : !(e.unstable_now() - te < C);
	}
	function T() {
		if (g = !1, S) {
			var t = e.unstable_now();
			te = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(ee), ee = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && w());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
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
								u !== null && O(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? E() : S = !1;
			}
		}
	}
	var E;
	if (typeof y == "function") E = function() {
		y(T);
	};
	else if (typeof MessageChannel < "u") {
		var ne = new MessageChannel(), D = ne.port2;
		ne.port1.onmessage = T, E = function() {
			D.postMessage(null);
		};
	} else E = function() {
		_(T, 0);
	};
	function O(t, n) {
		ee = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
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
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ee), ee = -1) : h = !0, O(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, E()))), r;
	}, e.unstable_shouldYield = w, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = c(t.as, t.crossOrigin);
				i.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? i.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") if (t) {
			var n = c(t.as, t.crossOrigin);
			i.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else i.d.m(e);
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.6";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), D = Symbol.for("react.memo_cache_sentinel"), O = Symbol.iterator;
	function re(e) {
		return typeof e != "object" || !e ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ie = Symbol.for("react.client.reference");
	function k(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ie ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case te: return "Suspense";
			case w: return "SuspenseList";
			case ne: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case ee: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case C:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case T: return t = e.displayName || null, t === null ? k(e.type) || "Memo" : t;
			case E:
				t = e._payload, e = e._init;
				try {
					return k(e(t));
				} catch {}
		}
		return null;
	}
	var ae = Array.isArray, A = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, oe = [], se = -1;
	function ce(e) {
		return { current: e };
	}
	function N(e) {
		0 > se || (e.current = oe[se], oe[se] = null, se--);
	}
	function P(e, t) {
		se++, oe[se] = e.current, e.current = t;
	}
	var F = ce(null), le = ce(null), ue = ce(null), I = ce(null);
	function de(e, t) {
		switch (P(ue, t), P(le, e), P(F, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		N(F), P(F, e);
	}
	function fe() {
		N(F), N(le), N(ue);
	}
	function pe(e) {
		e.memoizedState !== null && P(I, e);
		var t = F.current, n = Hd(t, e.type);
		t !== n && (P(le, e), P(F, n));
	}
	function me(e) {
		le.current === e && (N(F), N(le)), I.current === e && (N(I), Qf._currentValue = M);
	}
	var he, ge;
	function _e(e) {
		if (he === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			he = t && t[1] || "", ge = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + he + e + ge;
	}
	var ve = !1;
	function ye(e, t) {
		if (!e || ve) return "";
		ve = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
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
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			ve = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? _e(n) : "";
	}
	function be(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return _e(e.type);
			case 16: return _e("Lazy");
			case 13: return e.child !== t && t !== null ? _e("Suspense Fallback") : _e("Suspense");
			case 19: return _e("SuspenseList");
			case 0:
			case 15: return ye(e.type, !1);
			case 11: return ye(e.type.render, !1);
			case 1: return ye(e.type, !0);
			case 31: return _e("Activity");
			default: return "";
		}
	}
	function xe(e) {
		try {
			var t = "", n = null;
			do
				t += be(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Se = Object.prototype.hasOwnProperty, Ce = t.unstable_scheduleCallback, we = t.unstable_cancelCallback, L = t.unstable_shouldYield, Te = t.unstable_requestPaint, Ee = t.unstable_now, De = t.unstable_getCurrentPriorityLevel, R = t.unstable_ImmediatePriority, Oe = t.unstable_UserBlockingPriority, ke = t.unstable_NormalPriority, Ae = t.unstable_LowPriority, je = t.unstable_IdlePriority, Me = t.log, Ne = t.unstable_setDisableYieldValue, Pe = null, Fe = null;
	function z(e) {
		if (typeof Me == "function" && Ne(e), Fe && typeof Fe.setStrictMode == "function") try {
			Fe.setStrictMode(Pe, e);
		} catch {}
	}
	var Ie = Math.clz32 ? Math.clz32 : ze, Le = Math.log, Re = Math.LN2;
	function ze(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Le(e) / Re | 0) | 0;
	}
	var Be = 256, Ve = 262144, He = 4194304;
	function Ue(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function We(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ue(n))) : i = Ue(o) : i = Ue(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ue(n))) : i = Ue(o)) : i = Ue(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Ge(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Ke(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function qe() {
		var e = He;
		return He <<= 1, !(He & 62914560) && (He = 4194304), e;
	}
	function Je(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Ye(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Xe(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ie(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Ze(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Ze(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ie(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Qe(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ie(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function $e(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : et(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function et(e) {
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
			default: e = 0;
		}
		return e;
	}
	function tt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function nt() {
		var e = j.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function rt(e, t) {
		var n = j.p;
		try {
			return j.p = e, t();
		} finally {
			j.p = n;
		}
	}
	var it = Math.random().toString(36).slice(2), B = "__reactFiber$" + it, at = "__reactProps$" + it, ot = "__reactContainer$" + it, st = "__reactEvents$" + it, ct = "__reactListeners$" + it, lt = "__reactHandles$" + it, ut = "__reactResources$" + it, dt = "__reactMarker$" + it;
	function ft(e) {
		delete e[B], delete e[at], delete e[st], delete e[ct], delete e[lt];
	}
	function pt(e) {
		var t = e[B];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ot] || n[B]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[B]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function mt(e) {
		if (e = e[B] || e[ot]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function V(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function H(e) {
		var t = e[ut];
		return t ||= e[ut] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function U(e) {
		e[dt] = !0;
	}
	var ht = /* @__PURE__ */ new Set(), gt = {};
	function _t(e, t) {
		vt(e, t), vt(e + "Capture", t);
	}
	function vt(e, t) {
		for (gt[e] = t, e = 0; e < t.length; e++) ht.add(t[e]);
	}
	var yt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), bt = {}, xt = {};
	function St(e) {
		return Se.call(xt, e) ? !0 : Se.call(bt, e) ? !1 : yt.test(e) ? xt[e] = !0 : (bt[e] = !0, !1);
	}
	function Ct(e, t, n) {
		if (St(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function wt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Tt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Et(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Dt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Ot(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function kt(e) {
		if (!e._valueTracker) {
			var t = Dt(e) ? "checked" : "value";
			e._valueTracker = Ot(e, t, "" + e[t]);
		}
	}
	function At(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Dt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function jt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Mt = /[\n"\\]/g;
	function Nt(e) {
		return e.replace(Mt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Pt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Et(t)) : e.value !== "" + Et(t) && (e.value = "" + Et(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : It(e, o, Et(n)) : It(e, o, Et(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Et(s) : e.removeAttribute("name");
	}
	function Ft(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				kt(e);
				return;
			}
			n = n == null ? "" : "" + Et(n), t = t == null ? n : "" + Et(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), kt(e);
	}
	function It(e, t, n) {
		t === "number" && jt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Lt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Et(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Rt(e, t, n) {
		if (t != null && (t = "" + Et(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Et(n);
	}
	function zt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ae(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Et(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), kt(e);
	}
	function Bt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Vt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Ht(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Vt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Ut(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && Ht(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && Ht(e, o, t[o]);
	}
	function Wt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Gt = new Map([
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
	]), Kt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function qt(e) {
		return Kt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Jt() {}
	var Yt = null;
	function Xt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Zt = null, Qt = null;
	function $t(e) {
		var t = mt(e);
		if (t && (e = t.stateNode)) {
			var n = e[at] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Pt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Nt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[at] || null;
								if (!a) throw Error(i(90));
								Pt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && At(r);
					}
					break a;
				case "textarea":
					Rt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Lt(e, !!n.multiple, t, !1);
			}
		}
	}
	var en = !1;
	function tn(e, t, n) {
		if (en) return e(t, n);
		en = !0;
		try {
			return e(t);
		} finally {
			if (en = !1, (Zt !== null || Qt !== null) && (vu(), Zt && (t = Zt, e = Qt, Qt = Zt = null, $t(t), e))) for (t = 0; t < e.length; t++) $t(e[t]);
		}
	}
	function nn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[at] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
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
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var rn = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), an = !1;
	if (rn) try {
		var on = {};
		Object.defineProperty(on, "passive", { get: function() {
			an = !0;
		} }), window.addEventListener("test", on, on), window.removeEventListener("test", on, on);
	} catch {
		an = !1;
	}
	var sn = null, cn = null, ln = null;
	function un() {
		if (ln) return ln;
		var e, t = cn, n = t.length, r, i = "value" in sn ? sn.value : sn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ln = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function dn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fn() {
		return !0;
	}
	function pn() {
		return !1;
	}
	function mn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fn : pn, this.isPropagationStopped = pn, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = fn);
			},
			persist: function() {},
			isPersistent: fn
		}), t;
	}
	var hn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, gn = mn(hn), _n = h({}, hn, {
		view: 0,
		detail: 0
	}), vn = mn(_n), yn, bn, xn, Sn = h({}, _n, {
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
		getModifierState: Mn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== xn && (xn && e.type === "mousemove" ? (yn = e.screenX - xn.screenX, bn = e.screenY - xn.screenY) : bn = yn = 0, xn = e), yn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : bn;
		}
	}), Cn = mn(Sn), wn = mn(h({}, Sn, { dataTransfer: 0 })), Tn = mn(h({}, _n, { relatedTarget: 0 })), En = mn(h({}, hn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Dn = mn(h({}, hn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), On = mn(h({}, hn, { data: 0 })), kn = {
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
	}, An = {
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
	}, W = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function jn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = W[e]) ? !!t[e] : !1;
	}
	function Mn() {
		return jn;
	}
	var Nn = mn(h({}, _n, {
		key: function(e) {
			if (e.key) {
				var t = kn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = dn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? An[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Mn,
		charCode: function(e) {
			return e.type === "keypress" ? dn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? dn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Pn = mn(h({}, Sn, {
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
	})), Fn = mn(h({}, _n, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Mn
	})), In = mn(h({}, hn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Ln = mn(h({}, Sn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Rn = mn(h({}, hn, {
		newState: 0,
		oldState: 0
	})), zn = [
		9,
		13,
		27,
		32
	], Bn = rn && "CompositionEvent" in window, Vn = null;
	rn && "documentMode" in document && (Vn = document.documentMode);
	var Hn = rn && "TextEvent" in window && !Vn, Un = rn && (!Bn || Vn && 8 < Vn && 11 >= Vn), Wn = " ", Gn = !1;
	function Kn(e, t) {
		switch (e) {
			case "keyup": return zn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function qn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Jn = !1;
	function Yn(e, t) {
		switch (e) {
			case "compositionend": return qn(t);
			case "keypress": return t.which === 32 ? (Gn = !0, Wn) : null;
			case "textInput": return e = t.data, e === Wn && Gn ? null : e;
			default: return null;
		}
	}
	function Xn(e, t) {
		if (Jn) return e === "compositionend" || !Bn && Kn(e, t) ? (e = un(), ln = cn = sn = null, Jn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Un && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Zn = {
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
	function Qn(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Zn[e.type] : t === "textarea";
	}
	function $n(e, t, n, r) {
		Zt ? Qt ? Qt.push(r) : Qt = [r] : Zt = r, t = Td(t, "onChange"), 0 < t.length && (n = new gn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var er = null, tr = null;
	function nr(e) {
		vd(e, 0);
	}
	function rr(e) {
		if (At(V(e))) return e;
	}
	function ir(e, t) {
		if (e === "change") return t;
	}
	var ar = !1;
	if (rn) {
		var or;
		if (rn) {
			var sr = "oninput" in document;
			if (!sr) {
				var cr = document.createElement("div");
				cr.setAttribute("oninput", "return;"), sr = typeof cr.oninput == "function";
			}
			or = sr;
		} else or = !1;
		ar = or && (!document.documentMode || 9 < document.documentMode);
	}
	function G() {
		er && (er.detachEvent("onpropertychange", lr), tr = er = null);
	}
	function lr(e) {
		if (e.propertyName === "value" && rr(tr)) {
			var t = [];
			$n(t, tr, e, Xt(e)), tn(nr, t);
		}
	}
	function ur(e, t, n) {
		e === "focusin" ? (G(), er = t, tr = n, er.attachEvent("onpropertychange", lr)) : e === "focusout" && G();
	}
	function dr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return rr(tr);
	}
	function fr(e, t) {
		if (e === "click") return rr(t);
	}
	function pr(e, t) {
		if (e === "input" || e === "change") return rr(t);
	}
	function mr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var hr = typeof Object.is == "function" ? Object.is : mr;
	function gr(e, t) {
		if (hr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Se.call(t, i) || !hr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function _r(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function vr(e, t) {
		var n = _r(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = _r(n);
		}
	}
	function yr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? yr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function br(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = jt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = jt(e.document);
		}
		return t;
	}
	function xr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Sr = rn && "documentMode" in document && 11 >= document.documentMode, Cr = null, wr = null, Tr = null, Er = !1;
	function Dr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Er || Cr == null || Cr !== jt(r) || (r = Cr, "selectionStart" in r && xr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Tr && gr(Tr, r) || (Tr = r, r = Td(wr, "onSelect"), 0 < r.length && (t = new gn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Cr)));
	}
	function Or(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var kr = {
		animationend: Or("Animation", "AnimationEnd"),
		animationiteration: Or("Animation", "AnimationIteration"),
		animationstart: Or("Animation", "AnimationStart"),
		transitionrun: Or("Transition", "TransitionRun"),
		transitionstart: Or("Transition", "TransitionStart"),
		transitioncancel: Or("Transition", "TransitionCancel"),
		transitionend: Or("Transition", "TransitionEnd")
	}, K = {}, Ar = {};
	rn && (Ar = document.createElement("div").style, "AnimationEvent" in window || (delete kr.animationend.animation, delete kr.animationiteration.animation, delete kr.animationstart.animation), "TransitionEvent" in window || delete kr.transitionend.transition);
	function jr(e) {
		if (K[e]) return K[e];
		if (!kr[e]) return e;
		var t = kr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Ar) return K[e] = t[n];
		return e;
	}
	var Mr = jr("animationend"), Nr = jr("animationiteration"), Pr = jr("animationstart"), Fr = jr("transitionrun"), Ir = jr("transitionstart"), Lr = jr("transitioncancel"), Rr = jr("transitionend"), zr = /* @__PURE__ */ new Map(), Br = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Br.push("scrollEnd");
	function Vr(e, t) {
		zr.set(e, t), _t(t, [e]);
	}
	var Hr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Ur = [], Wr = 0, Gr = 0;
	function Kr() {
		for (var e = Wr, t = Gr = Wr = 0; t < e;) {
			var n = Ur[t];
			Ur[t++] = null;
			var r = Ur[t];
			Ur[t++] = null;
			var i = Ur[t];
			Ur[t++] = null;
			var a = Ur[t];
			if (Ur[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Xr(n, i, a);
		}
	}
	function qr(e, t, n, r) {
		Ur[Wr++] = e, Ur[Wr++] = t, Ur[Wr++] = n, Ur[Wr++] = r, Gr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Jr(e, t, n, r) {
		return qr(e, t, n, r), Zr(e);
	}
	function Yr(e, t) {
		return qr(e, null, null, t), Zr(e);
	}
	function Xr(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ie(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Zr(e) {
		if (50 < lu) throw lu = 0, uu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Qr = {};
	function $r(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ei(e, t, n, r) {
		return new $r(e, t, n, r);
	}
	function ti(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ni(e, t) {
		var n = e.alternate;
		return n === null ? (n = ei(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ri(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ii(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") ti(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, F.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ne: return e = ei(31, n, t, a), e.elementType = ne, e.lanes = o, e;
			case y: return ai(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = ei(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case te: return e = ei(13, n, t, a), e.elementType = te, e.lanes = o, e;
			case w: return e = ei(19, n, t, a), e.elementType = w, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case ee:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case C:
						s = 11;
						break a;
					case T:
						s = 14;
						break a;
					case E:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ei(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ai(e, t, n, r) {
		return e = ei(7, e, r, t), e.lanes = n, e;
	}
	function oi(e, t, n) {
		return e = ei(6, e, null, t), e.lanes = n, e;
	}
	function si(e) {
		var t = ei(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ci(e, t, n) {
		return t = ei(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var li = /* @__PURE__ */ new WeakMap();
	function ui(e, t) {
		if (typeof e == "object" && e) {
			var n = li.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: xe(t)
			}, li.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: xe(t)
		};
	}
	var di = [], fi = 0, pi = null, mi = 0, hi = [], gi = 0, _i = null, vi = 1, yi = "";
	function q(e, t) {
		di[fi++] = mi, di[fi++] = pi, pi = e, mi = t;
	}
	function bi(e, t, n) {
		hi[gi++] = vi, hi[gi++] = yi, hi[gi++] = _i, _i = e;
		var r = vi;
		e = yi;
		var i = 32 - Ie(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ie(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, vi = 1 << 32 - Ie(t) + i | n << i | r, yi = a + e;
		} else vi = 1 << a | n << i | r, yi = e;
	}
	function J(e) {
		e.return !== null && (q(e, 1), bi(e, 1, 0));
	}
	function xi(e) {
		for (; e === pi;) pi = di[--fi], di[fi] = null, mi = di[--fi], di[fi] = null;
		for (; e === _i;) _i = hi[--gi], hi[gi] = null, yi = hi[--gi], hi[gi] = null, vi = hi[--gi], hi[gi] = null;
	}
	function Si(e, t) {
		hi[gi++] = vi, hi[gi++] = yi, hi[gi++] = _i, vi = t.id, yi = t.overflow, _i = e;
	}
	var Ci = null, wi = null, Y = !1, Ti = null, Ei = !1, Di = Error(i(519));
	function Oi(e) {
		throw Pi(ui(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Di;
	}
	function ki(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[B] = e, t[at] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < gd.length; n++) $(gd[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), Ft(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), zt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || jd(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Oi(e, !0);
	}
	function Ai(e) {
		for (Ci = e.return; Ci;) switch (Ci.tag) {
			case 5:
			case 31:
			case 13:
				Ei = !1;
				return;
			case 27:
			case 3:
				Ei = !0;
				return;
			default: Ci = Ci.return;
		}
	}
	function ji(e) {
		if (e !== Ci) return !1;
		if (!Y) return Ai(e), Y = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ud(e.type, e.memoizedProps)), n = !n), n && wi && Oi(e), Ai(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = uf(e);
		} else t === 27 ? (t = wi, Zd(e.type) ? (e = lf, lf = null, wi = e) : wi = t) : wi = Ci ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Mi() {
		wi = Ci = null, Y = !1;
	}
	function Ni() {
		var e = Ti;
		return e !== null && (Yl === null ? Yl = e : Yl.push.apply(Yl, e), Ti = null), e;
	}
	function Pi(e) {
		Ti === null ? Ti = [e] : Ti.push(e);
	}
	var Fi = ce(null), Ii = null, Li = null;
	function Ri(e, t, n) {
		P(Fi, t._currentValue), t._currentValue = n;
	}
	function zi(e) {
		e._currentValue = Fi.current, N(Fi);
	}
	function Bi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Vi(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Bi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Bi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Hi(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					hr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === I.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && Vi(t, e, n, r), t.flags |= 262144;
	}
	function Ui(e) {
		for (e = e.firstContext; e !== null;) {
			if (!hr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Wi(e) {
		Ii = e, Li = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Gi(e) {
		return qi(Ii, e);
	}
	function Ki(e, t) {
		return Ii === null && Wi(e), qi(e, t);
	}
	function qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Li === null) {
			if (e === null) throw Error(i(308));
			Li = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Li = Li.next = t;
		return n;
	}
	var Ji = typeof AbortController < "u" ? AbortController : function() {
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
	}, Yi = t.unstable_scheduleCallback, Xi = t.unstable_NormalPriority, Zi = {
		$$typeof: ee,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Qi() {
		return {
			controller: new Ji(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function $i(e) {
		e.refCount--, e.refCount === 0 && Yi(Xi, function() {
			e.controller.abort();
		});
	}
	var ea = null, ta = 0, na = 0, ra = null;
	function ia(e, t) {
		if (ea === null) {
			var n = ea = [];
			ta = 0, na = ud(), ra = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ta++, t.then(aa, aa), t;
	}
	function aa() {
		if (--ta === 0 && ea !== null) {
			ra !== null && (ra.status = "fulfilled");
			var e = ea;
			ea = null, na = 0, ra = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function oa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var sa = A.S;
	A.S = function(e, t) {
		Ql = Ee(), typeof t == "object" && t && typeof t.then == "function" && ia(e, t), sa !== null && sa(e, t);
	};
	var ca = ce(null);
	function la() {
		var e = ca.current;
		return e === null ? Fl.pooledCache : e;
	}
	function ua(e, t) {
		t === null ? P(ca, ca.current) : P(ca, t.pool);
	}
	function da() {
		var e = la();
		return e === null ? null : {
			parent: Zi._currentValue,
			pool: e
		};
	}
	var fa = Error(i(460)), pa = Error(i(474)), ma = Error(i(542)), ha = { then: function() {} };
	function ga(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function _a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Jt, Jt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, xa(e), e;
			default:
				if (typeof t.status == "string") t.then(Jt, Jt);
				else {
					if (e = Fl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, xa(e), e;
				}
				throw ya = t, fa;
		}
	}
	function va(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ya = e, fa) : e;
		}
	}
	var ya = null;
	function ba() {
		if (ya === null) throw Error(i(459));
		var e = ya;
		return ya = null, e;
	}
	function xa(e) {
		if (e === fa || e === ma) throw Error(i(483));
	}
	var Sa = null, Ca = 0;
	function wa(e) {
		var t = Ca;
		return Ca += 1, Sa === null && (Sa = []), _a(Sa, e, t);
	}
	function Ta(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ea(e, t) {
		throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Da(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = ni(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = oi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === E && va(i) === t.type) ? (t = a(t, n.props), Ta(t, n), t.return = e, t) : (t = ii(n.type, n.key, n.props, null, e.mode, r), Ta(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = ci(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ai(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = oi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = ii(t.type, t.key, t.props, null, e.mode, n), Ta(n, t), n.return = e, n;
					case v: return t = ci(t, e.mode, n), t.return = e, t;
					case E: return t = va(t), f(e, t, n);
				}
				if (ae(t) || re(t)) return t = ai(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, wa(t), n);
				if (t.$$typeof === ee) return f(e, Ki(e, t), n);
				Ea(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case E: return n = va(n), p(e, t, n, r);
				}
				if (ae(n) || re(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, wa(n), r);
				if (n.$$typeof === ee) return p(e, t, Ki(e, n), r);
				Ea(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case E: return r = va(r), m(e, t, n, r, i);
				}
				if (ae(r) || re(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, wa(r), i);
				if (r.$$typeof === ee) return m(e, t, n, Ki(t, r), i);
				Ea(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Y && q(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Y && q(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Y && q(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Y && q(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Y && q(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Y && q(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === E && va(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ta(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === y ? (c = ai(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ii(o.type, o.key, o.props, null, e.mode, c), Ta(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = ci(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case E: return o = va(o), b(e, r, o, c);
				}
				if (ae(o)) return h(e, r, o, c);
				if (re(o)) {
					if (l = re(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, wa(o), c);
				if (o.$$typeof === ee) return b(e, r, Ki(e, o), c);
				Ea(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = oi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ca = 0;
				var i = b(e, t, n, r);
				return Sa = null, i;
			} catch (t) {
				if (t === fa || t === ma) throw t;
				var a = ei(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Oa = Da(!0), ka = Da(!1), Aa = !1;
	function ja(e) {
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
	function Ma(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Na(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Pa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Pl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Zr(e), Xr(e, null, n), t;
		}
		return qr(e, r, t, n), Zr(e);
	}
	function Fa(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Qe(e, n);
		}
	}
	function Ia(e, t) {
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
				} while (n !== null);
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
	var La = !1;
	function Ra() {
		if (La) {
			var e = ra;
			if (e !== null) throw e;
		}
	}
	function za(e, t, n, r) {
		La = !1;
		var i = e.updateQueue;
		Aa = !1;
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
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Q & f) === f : (r & f) === f) {
					f !== 0 && f === na && (La = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: Aa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Ul |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ba(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Va(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ba(n[e], t);
	}
	var Ha = ce(null), Ua = ce(0);
	function Wa(e, t) {
		e = Vl, P(Ua, e), P(Ha, t), Vl = e | t.baseLanes;
	}
	function Ga() {
		P(Ua, Vl), P(Ha, Ha.current);
	}
	function Ka() {
		Vl = Ua.current, N(Ha), N(Ua);
	}
	var qa = ce(null), Ja = null;
	function Ya(e) {
		var t = e.alternate;
		P(eo, eo.current & 1), P(qa, e), Ja === null && (t === null || Ha.current !== null || t.memoizedState !== null) && (Ja = e);
	}
	function Xa(e) {
		P(eo, eo.current), P(qa, e), Ja === null && (Ja = e);
	}
	function Za(e) {
		e.tag === 22 ? (P(eo, eo.current), P(qa, e), Ja === null && (Ja = e)) : Qa(e);
	}
	function Qa() {
		P(eo, eo.current), P(qa, qa.current);
	}
	function $a(e) {
		N(qa), Ja === e && (Ja = null), N(eo);
	}
	var eo = ce(0);
	function to(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var no = 0, X = null, ro = null, io = null, ao = !1, oo = !1, so = !1, co = 0, lo = 0, uo = null, fo = 0;
	function po() {
		throw Error(i(321));
	}
	function mo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!hr(e[n], t[n])) return !1;
		return !0;
	}
	function ho(e, t, n, r, i, a) {
		return no = a, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, A.H = e === null || e.memoizedState === null ? Ms : Ns, so = !1, a = n(r, i), so = !1, oo && (a = _o(t, n, r, i)), go(e), a;
	}
	function go(e) {
		A.H = js;
		var t = ro !== null && ro.next !== null;
		if (no = 0, io = ro = X = null, ao = !1, lo = 0, uo = null, t) throw Error(i(300));
		e === null || Xs || (e = e.dependencies, e !== null && Ui(e) && (Xs = !0));
	}
	function _o(e, t, n, r) {
		X = e;
		var a = 0;
		do {
			if (oo && (uo = null), lo = 0, oo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, io = ro = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			A.H = Ps, o = t(n, r);
		} while (oo);
		return o;
	}
	function vo() {
		var e = A.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? To(t) : t, e = e.useState()[0], (ro === null ? null : ro.memoizedState) !== e && (X.flags |= 1024), t;
	}
	function yo() {
		var e = co !== 0;
		return co = 0, e;
	}
	function bo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function xo(e) {
		if (ao) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ao = !1;
		}
		no = 0, io = ro = X = null, oo = !1, lo = co = 0, uo = null;
	}
	function So() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return io === null ? X.memoizedState = io = e : io = io.next = e, io;
	}
	function Co() {
		if (ro === null) {
			var e = X.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = ro.next;
		var t = io === null ? X.memoizedState : io.next;
		if (t !== null) io = t, ro = e;
		else {
			if (e === null) throw X.alternate === null ? Error(i(467)) : Error(i(310));
			ro = e, e = {
				memoizedState: ro.memoizedState,
				baseState: ro.baseState,
				baseQueue: ro.baseQueue,
				queue: ro.queue,
				next: null
			}, io === null ? X.memoizedState = io = e : io = io.next = e;
		}
		return io;
	}
	function wo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function To(e) {
		var t = lo;
		return lo += 1, uo === null && (uo = []), e = _a(uo, e, t), t = X, (io === null ? t.memoizedState : io.next) === null && (t = t.alternate, A.H = t === null || t.memoizedState === null ? Ms : Ns), e;
	}
	function Eo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return To(e);
			if (e.$$typeof === ee) return Gi(e);
		}
		throw Error(i(438, String(e)));
	}
	function Do(e) {
		var t = null, n = X.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = X.alternate;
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
		}, n === null && (n = wo(), X.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = D;
		return t.index++, n;
	}
	function Oo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ko(e) {
		return Ao(Co(), ro, e);
	}
	function Ao(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (no & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === na && (d = !0);
					else if ((no & p) === p) {
						u = u.next, p === na && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, X.lanes |= p, Ul |= p;
					f = u.action, so && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, X.lanes |= f, Ul |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !hr(o, e.memoizedState) && (Xs = !0, d && (n = ra, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function jo(e) {
		var t = Co(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			hr(o, t.memoizedState) || (Xs = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Mo(e, t, n) {
		var r = X, a = Co(), o = Y;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !hr((ro || a).memoizedState, n);
		if (s && (a.memoizedState = n, Xs = !0), a = a.queue, rs(Fo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || io !== null && io.memoizedState.tag & 1) {
			if (r.flags |= 2048, Qo(9, { destroy: void 0 }, Po.bind(null, r, a, n, t), null), Fl === null) throw Error(i(349));
			o || no & 127 || No(r, t, n);
		}
		return n;
	}
	function No(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = X.updateQueue, t === null ? (t = wo(), X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Po(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Io(t) && Lo(e);
	}
	function Fo(e, t, n) {
		return n(function() {
			Io(t) && Lo(e);
		});
	}
	function Io(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !hr(e, n);
		} catch {
			return !0;
		}
	}
	function Lo(e) {
		var t = Yr(e, 2);
		t !== null && pu(t, e, 2);
	}
	function Ro(e) {
		var t = So();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), so) {
				z(!0);
				try {
					n();
				} finally {
					z(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Oo,
			lastRenderedState: e
		}, t;
	}
	function zo(e, t, n, r) {
		return e.baseState = n, Ao(e, ro, typeof r == "function" ? r : Oo);
	}
	function Bo(e, t, n, r, a) {
		if (Os(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			A.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Vo(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Vo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = A.T, o = {};
			A.T = o;
			try {
				var s = n(i, r), c = A.S;
				c !== null && c(o, s), Ho(e, t, s);
			} catch (n) {
				Wo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), A.T = a;
			}
		} else try {
			a = n(i, r), Ho(e, t, a);
		} catch (n) {
			Wo(e, t, n);
		}
	}
	function Ho(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Uo(e, t, n);
		}, function(n) {
			return Wo(e, t, n);
		}) : Uo(e, t, n);
	}
	function Uo(e, t, n) {
		t.status = "fulfilled", t.value = n, Go(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Vo(e, n)));
	}
	function Wo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Go(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Go(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Ko(e, t) {
		return t;
	}
	function qo(e, t) {
		if (Y) {
			var n = Fl.formState;
			if (n !== null) {
				a: {
					var r = X;
					if (Y) {
						if (wi) {
							b: {
								for (var i = wi, a = Ei; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = cf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								wi = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Oi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = So(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ko,
			lastRenderedState: t
		}, n.queue = r, n = Ts.bind(null, X, r), r.dispatch = n, r = Ro(!1), a = Ds.bind(null, X, !1, r.queue), r = So(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Bo.bind(null, X, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Jo(e) {
		return Yo(Co(), ro, e);
	}
	function Yo(e, t, n) {
		if (t = Ao(e, t, Ko)[0], e = ko(Oo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = To(t);
		} catch (e) {
			throw e === fa ? ma : e;
		}
		else r = t;
		t = Co();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (X.flags |= 2048, Qo(9, { destroy: void 0 }, Xo.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Xo(e, t) {
		e.action = t;
	}
	function Zo(e) {
		var t = Co(), n = ro;
		if (n !== null) return Yo(t, n, e);
		Co(), t = t.memoizedState, n = Co();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Qo(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = X.updateQueue, t === null && (t = wo(), X.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function $o() {
		return Co().memoizedState;
	}
	function es(e, t, n, r) {
		var i = So();
		X.flags |= e, i.memoizedState = Qo(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ts(e, t, n, r) {
		var i = Co();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		ro !== null && r !== null && mo(r, ro.memoizedState.deps) ? i.memoizedState = Qo(t, a, n, r) : (X.flags |= e, i.memoizedState = Qo(1 | t, a, n, r));
	}
	function ns(e, t) {
		es(8390656, 8, e, t);
	}
	function rs(e, t) {
		ts(2048, 8, e, t);
	}
	function is(e) {
		X.flags |= 4;
		var t = X.updateQueue;
		if (t === null) t = wo(), X.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function as(e) {
		var t = Co().memoizedState;
		return is({
			ref: t,
			nextImpl: e
		}), function() {
			if (Pl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function os(e, t) {
		return ts(4, 2, e, t);
	}
	function ss(e, t) {
		return ts(4, 4, e, t);
	}
	function cs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ls(e, t, n) {
		n = n == null ? null : n.concat([e]), ts(4, 4, cs.bind(null, t, e), n);
	}
	function us() {}
	function ds(e, t) {
		var n = Co();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && mo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function fs(e, t) {
		var n = Co();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && mo(t, r[1])) return r[0];
		if (r = e(), so) {
			z(!0);
			try {
				e();
			} finally {
				z(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ps(e, t, n) {
		return n === void 0 || no & 1073741824 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = fu(), X.lanes |= e, Ul |= e, n);
	}
	function ms(e, t, n, r) {
		return hr(n, t) ? n : Ha.current === null ? !(no & 42) || no & 1073741824 && !(Q & 261930) ? (Xs = !0, e.memoizedState = n) : (e = fu(), X.lanes |= e, Ul |= e, t) : (e = ps(e, n, r), hr(e, t) || (Xs = !0), e);
	}
	function hs(e, t, n, r, i) {
		var a = j.p;
		j.p = a !== 0 && 8 > a ? a : 8;
		var o = A.T, s = {};
		A.T = s, Ds(e, !1, t, n);
		try {
			var c = i(), l = A.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Es(e, t, oa(c, r), du(e)) : Es(e, t, r, du(e));
		} catch (n) {
			Es(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, du());
		} finally {
			j.p = a, o !== null && s.types !== null && (o.types = s.types), A.T = o;
		}
	}
	function gs() {}
	function _s(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = vs(e).queue;
		hs(e, a, t, M, n === null ? gs : function() {
			return ys(e), n(r);
		});
	}
	function vs(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: M,
			baseState: M,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Oo,
				lastRenderedState: M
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
				lastRenderedReducer: Oo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function ys(e) {
		var t = vs(e);
		t.next === null && (t = e.alternate.memoizedState), Es(e, t.next.queue, {}, du());
	}
	function bs() {
		return Gi(Qf);
	}
	function xs() {
		return Co().memoizedState;
	}
	function Ss() {
		return Co().memoizedState;
	}
	function Cs(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = du();
					e = Na(n);
					var r = Pa(t, e, n);
					r !== null && (pu(r, t, n), Fa(r, t, n)), t = { cache: Qi() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ws(e, t, n) {
		var r = du();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Os(e) ? ks(t, n) : (n = Jr(e, t, n, r), n !== null && (pu(n, e, r), As(n, t, r)));
	}
	function Ts(e, t, n) {
		Es(e, t, n, du());
	}
	function Es(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Os(e)) ks(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, hr(s, o)) return qr(e, t, i, 0), Fl === null && Kr(), !1;
			} catch {}
			if (n = Jr(e, t, i, r), n !== null) return pu(n, e, r), As(n, t, r), !0;
		}
		return !1;
	}
	function Ds(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: ud(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Os(e)) {
			if (t) throw Error(i(479));
		} else t = Jr(e, n, r, 2), t !== null && pu(t, e, 2);
	}
	function Os(e) {
		var t = e.alternate;
		return e === X || t !== null && t === X;
	}
	function ks(e, t) {
		oo = ao = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function As(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Qe(e, n);
		}
	}
	var js = {
		readContext: Gi,
		use: Eo,
		useCallback: po,
		useContext: po,
		useEffect: po,
		useImperativeHandle: po,
		useLayoutEffect: po,
		useInsertionEffect: po,
		useMemo: po,
		useReducer: po,
		useRef: po,
		useState: po,
		useDebugValue: po,
		useDeferredValue: po,
		useTransition: po,
		useSyncExternalStore: po,
		useId: po,
		useHostTransitionStatus: po,
		useFormState: po,
		useActionState: po,
		useOptimistic: po,
		useMemoCache: po,
		useCacheRefresh: po
	};
	js.useEffectEvent = po;
	var Ms = {
		readContext: Gi,
		use: Eo,
		useCallback: function(e, t) {
			return So().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Gi,
		useEffect: ns,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), es(4194308, 4, cs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return es(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			es(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = So();
			t = t === void 0 ? null : t;
			var r = e();
			if (so) {
				z(!0);
				try {
					e();
				} finally {
					z(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = So();
			if (n !== void 0) {
				var i = n(t);
				if (so) {
					z(!0);
					try {
						n(t);
					} finally {
						z(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ws.bind(null, X, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = So();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ro(e);
			var t = e.queue, n = Ts.bind(null, X, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: us,
		useDeferredValue: function(e, t) {
			return ps(So(), e, t);
		},
		useTransition: function() {
			var e = Ro(!1);
			return e = hs.bind(null, X, e.queue, !0, !1), So().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = X, a = So();
			if (Y) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Fl === null) throw Error(i(349));
				Q & 127 || No(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ns(Fo.bind(null, r, o, e), [e]), r.flags |= 2048, Qo(9, { destroy: void 0 }, Po.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = So(), t = Fl.identifierPrefix;
			if (Y) {
				var n = yi, r = vi;
				n = (r & ~(1 << 32 - Ie(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = co++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = fo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: bs,
		useFormState: qo,
		useActionState: qo,
		useOptimistic: function(e) {
			var t = So();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ds.bind(null, X, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Do,
		useCacheRefresh: function() {
			return So().memoizedState = Cs.bind(null, X);
		},
		useEffectEvent: function(e) {
			var t = So(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Pl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ns = {
		readContext: Gi,
		use: Eo,
		useCallback: ds,
		useContext: Gi,
		useEffect: rs,
		useImperativeHandle: ls,
		useInsertionEffect: os,
		useLayoutEffect: ss,
		useMemo: fs,
		useReducer: ko,
		useRef: $o,
		useState: function() {
			return ko(Oo);
		},
		useDebugValue: us,
		useDeferredValue: function(e, t) {
			return ms(Co(), ro.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ko(Oo)[0], t = Co().memoizedState;
			return [typeof e == "boolean" ? e : To(e), t];
		},
		useSyncExternalStore: Mo,
		useId: xs,
		useHostTransitionStatus: bs,
		useFormState: Jo,
		useActionState: Jo,
		useOptimistic: function(e, t) {
			return zo(Co(), ro, e, t);
		},
		useMemoCache: Do,
		useCacheRefresh: Ss
	};
	Ns.useEffectEvent = as;
	var Ps = {
		readContext: Gi,
		use: Eo,
		useCallback: ds,
		useContext: Gi,
		useEffect: rs,
		useImperativeHandle: ls,
		useInsertionEffect: os,
		useLayoutEffect: ss,
		useMemo: fs,
		useReducer: jo,
		useRef: $o,
		useState: function() {
			return jo(Oo);
		},
		useDebugValue: us,
		useDeferredValue: function(e, t) {
			var n = Co();
			return ro === null ? ps(n, e, t) : ms(n, ro.memoizedState, e, t);
		},
		useTransition: function() {
			var e = jo(Oo)[0], t = Co().memoizedState;
			return [typeof e == "boolean" ? e : To(e), t];
		},
		useSyncExternalStore: Mo,
		useId: xs,
		useHostTransitionStatus: bs,
		useFormState: Zo,
		useActionState: Zo,
		useOptimistic: function(e, t) {
			var n = Co();
			return ro === null ? (n.baseState = e, [e, n.queue.dispatch]) : zo(n, ro, e, t);
		},
		useMemoCache: Do,
		useCacheRefresh: Ss
	};
	Ps.useEffectEvent = as;
	function Fs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Is = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = du(), i = Na(r);
			i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (pu(t, e, r), Fa(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = du(), i = Na(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (pu(t, e, r), Fa(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = du(), r = Na(n);
			r.tag = 2, t != null && (r.callback = t), t = Pa(e, r, n), t !== null && (pu(t, e, n), Fa(t, e, n));
		}
	};
	function Ls(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !gr(n, r) || !gr(i, a) : !0;
	}
	function Rs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Is.enqueueReplaceState(t, t.state, null);
	}
	function zs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Bs(e) {
		Hr(e);
	}
	function Vs(e) {
		console.error(e);
	}
	function Hs(e) {
		Hr(e);
	}
	function Us(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ws(e, t, n) {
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
	function Gs(e, t, n) {
		return n = Na(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Us(e, t);
		}, n;
	}
	function Ks(e) {
		return e = Na(e), e.tag = 3, e;
	}
	function qs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ws(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ws(t, n, r), typeof i != "function" && (tu === null ? tu = new Set([this]) : tu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Js(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Hi(t, n, a, !0), n = qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return Ja === null ? Tu() : n.alternate === null && Hl === 0 && (Hl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Wu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ha ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Wu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Wu(e, r, a), Tu(), !1;
		}
		if (Y) return t = qa.current, t === null ? (r !== Di && (t = Error(i(423), { cause: r }), Pi(ui(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ui(r, n), a = Gs(e.stateNode, r, a), Ia(e, a), Hl !== 4 && (Hl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Di && (e = Error(i(422), { cause: r }), Pi(ui(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ui(o, n), Jl === null ? Jl = [o] : Jl.push(o), Hl !== 4 && (Hl = 2), t === null) return !0;
		r = ui(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Gs(n.stateNode, r, e), Ia(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (tu === null || !tu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Ks(a), qs(a, e, n, r), Ia(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Ys = Error(i(461)), Xs = !1;
	function Zs(e, t, n, r) {
		t.child = e === null ? ka(t, null, n, r) : Oa(t, e.child, n, r);
	}
	function Qs(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Wi(t), r = ho(e, t, n, o, a, i), s = yo(), e !== null && !Xs ? (bo(e, t, i), Sc(e, t, i)) : (Y && s && J(t), t.flags |= 1, Zs(e, t, r, i), t.child);
	}
	function $s(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ti(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ec(e, t, a, r, i)) : (e = ii(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Cc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? gr : n, n(o, r) && e.ref === t.ref) return Sc(e, t, i);
		}
		return t.flags |= 1, e = ni(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ec(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (gr(a, r) && e.ref === t.ref) if (Xs = !1, t.pendingProps = r = a, Cc(e, i)) e.flags & 131072 && (Xs = !0);
			else return t.lanes = e.lanes, Sc(e, t, i);
		}
		return cc(e, t, n, r, i);
	}
	function tc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return rc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ua(t, a === null ? null : a.cachePool), a === null ? Ga() : Wa(t, a), Za(t);
			else return r = t.lanes = 536870912, rc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ua(t, null), Ga(), Qa(t)) : (ua(t, a.cachePool), Wa(t, a), Qa(t), t.memoizedState = null);
		return Zs(e, t, i, n), t.child;
	}
	function nc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function rc(e, t, n, r, i) {
		var a = la();
		return a = a === null ? null : {
			parent: Zi._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ua(t, null), Ga(), Za(t), e !== null && Hi(e, t, r, !0), t.childLanes = i, null;
	}
	function ic(e, t) {
		return t = _c({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function ac(e, t, n) {
		return Oa(t, e.child, null, n), e = ic(t, t.pendingProps), e.flags |= 2, $a(t), t.memoizedState = null, e;
	}
	function oc(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (Y) {
				if (r.mode === "hidden") return e = ic(t, r), t.lanes = 536870912, nc(null, e);
				if (Xa(t), (e = wi) ? (e = rf(e, Ei), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: _i === null ? null : {
						id: vi,
						overflow: yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = si(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw Oi(t);
				return t.lanes = 536870912, null;
			}
			return ic(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Xa(t), a) if (t.flags & 256) t.flags &= -257, t = ac(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (Xs || Hi(e, t, n, !1), a = (n & e.childLanes) !== 0, Xs || a) {
				if (r = Fl, r !== null && (s = $e(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Yr(e, s), pu(r, e, s), Ys;
				Tu(), t = ac(e, t, n);
			} else e = o.treeContext, wi = cf(s.nextSibling), Ci = t, Y = !0, Ti = null, Ei = !1, e !== null && Si(t, e), t = ic(t, r), t.flags |= 4096;
			return t;
		}
		return e = ni(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function sc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function cc(e, t, n, r, i) {
		return Wi(t), n = ho(e, t, n, r, void 0, i), r = yo(), e !== null && !Xs ? (bo(e, t, i), Sc(e, t, i)) : (Y && r && J(t), t.flags |= 1, Zs(e, t, n, i), t.child);
	}
	function lc(e, t, n, r, i, a) {
		return Wi(t), t.updateQueue = null, n = _o(t, r, n, i), go(e), r = yo(), e !== null && !Xs ? (bo(e, t, a), Sc(e, t, a)) : (Y && r && J(t), t.flags |= 1, Zs(e, t, n, a), t.child);
	}
	function uc(e, t, n, r, i) {
		if (Wi(t), t.stateNode === null) {
			var a = Qr, o = n.contextType;
			typeof o == "object" && o && (a = Gi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Is, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ja(t), o = n.contextType, a.context = typeof o == "object" && o ? Gi(o) : Qr, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Fs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Is.enqueueReplaceState(a, a.state, null), za(t, r, a, i), Ra(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = zs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Qr, typeof u == "object" && u && (o = Gi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Rs(t, a, r, o), Aa = !1;
			var f = t.memoizedState;
			a.state = f, za(t, r, a, i), Ra(), l = t.memoizedState, s || f !== l || Aa ? (typeof d == "function" && (Fs(t, n, d, r), l = t.memoizedState), (c = Aa || Ls(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ma(e, t), o = t.memoizedProps, u = zs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Qr, typeof l == "object" && l && (c = Gi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Rs(t, a, r, c), Aa = !1, f = t.memoizedState, a.state = f, za(t, r, a, i), Ra();
			var p = t.memoizedState;
			o !== d || f !== p || Aa || e !== null && e.dependencies !== null && Ui(e.dependencies) ? (typeof s == "function" && (Fs(t, n, s, r), p = t.memoizedState), (u = Aa || Ls(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ui(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, sc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Oa(t, e.child, null, i), t.child = Oa(t, null, n, i)) : Zs(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Sc(e, t, i), e;
	}
	function dc(e, t, n, r) {
		return Mi(), t.flags |= 256, Zs(e, t, n, r), t.child;
	}
	var fc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function pc(e) {
		return {
			baseLanes: e,
			cachePool: da()
		};
	}
	function mc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Kl), e;
	}
	function hc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (eo.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (Y) {
				if (a ? Ya(t) : Qa(t), (e = wi) ? (e = rf(e, Ei), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: _i === null ? null : {
						id: vi,
						overflow: yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = si(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw Oi(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (Qa(t), a = t.mode, c = _c({
				mode: "hidden",
				children: c
			}, a), r = ai(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = pc(n), r.childLanes = mc(e, s, n), t.memoizedState = fc, nc(null, r)) : (Ya(t), gc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (Ya(t), t.flags &= -257, t = vc(e, t, n)) : t.memoizedState === null ? (Qa(t), c = r.fallback, a = t.mode, r = _c({
				mode: "visible",
				children: r.children
			}, a), c = ai(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Oa(t, e.child, null, n), r = t.child, r.memoizedState = pc(n), r.childLanes = mc(e, s, n), t.memoizedState = fc, t = nc(null, r)) : (Qa(t), t.child = e.child, t.flags |= 128, t = null);
			else if (Ya(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Pi({
					value: r,
					source: null,
					stack: null
				}), t = vc(e, t, n);
			} else if (Xs || Hi(e, t, n, !1), s = (n & e.childLanes) !== 0, Xs || s) {
				if (s = Fl, s !== null && (r = $e(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Yr(e, r), pu(s, e, r), Ys;
				af(c) || Tu(), t = vc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, wi = cf(c.nextSibling), Ci = t, Y = !0, Ti = null, Ei = !1, e !== null && Si(t, e), t = gc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (Qa(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ni(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ai(c, a, n, null), c.flags |= 2) : c = ni(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, nc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = pc(n) : (a = c.cachePool, a === null ? a = da() : (l = Zi._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = mc(e, s, n), t.memoizedState = fc, nc(e.child, r)) : (Ya(t), n = e.child, e = n.sibling, n = ni(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function gc(e, t) {
		return t = _c({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function _c(e, t) {
		return e = ei(22, e, null, t), e.lanes = 0, e;
	}
	function vc(e, t, n) {
		return Oa(t, e.child, null, n), e = gc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function yc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Bi(e.return, t, n);
	}
	function bc(e, t, n, r, i, a) {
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
	function xc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = eo.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, P(eo, o), Zs(e, t, r, n), r = Y ? mi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && yc(e, n, t);
			else if (e.tag === 19) yc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && to(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), bc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && to(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				bc(t, !0, n, null, a, r);
				break;
			case "together":
				bc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Sc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Ul |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (Hi(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ni(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ni(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Cc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Ui(e))) : !0;
	}
	function wc(e, t, n) {
		switch (t.tag) {
			case 3:
				de(t, t.stateNode.containerInfo), Ri(t, Zi, e.memoizedState.cache), Mi();
				break;
			case 27:
			case 5:
				pe(t);
				break;
			case 4:
				de(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ri(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Xa(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (Ya(t), e = Sc(e, t, n), e === null ? null : e.sibling) : hc(e, t, n) : (Ya(t), t.flags |= 128, null);
				Ya(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (Hi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return xc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), P(eo, eo.current), r) break;
				return null;
			case 22: return t.lanes = 0, tc(e, t, n, t.pendingProps);
			case 24: Ri(t, Zi, e.memoizedState.cache);
		}
		return Sc(e, t, n);
	}
	function Tc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) Xs = !0;
		else {
			if (!Cc(e, n) && !(t.flags & 128)) return Xs = !1, wc(e, t, n);
			Xs = !!(e.flags & 131072);
		}
		else Xs = !1, Y && t.flags & 1048576 && bi(t, mi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = va(t.elementType), t.type = e, typeof e == "function") ti(e) ? (r = zs(e, r), t.tag = 1, t = uc(null, t, e, r, n)) : (t.tag = 0, t = cc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === C) {
								t.tag = 11, t = Qs(null, t, e, r, n);
								break a;
							} else if (a === T) {
								t.tag = 14, t = $s(null, t, e, r, n);
								break a;
							}
						}
						throw t = k(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return cc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = zs(r, t.pendingProps), uc(e, t, r, a, n);
			case 3:
				a: {
					if (de(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ma(e, t), za(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Ri(t, Zi, r), r !== o.cache && Vi(t, [Zi], n, !0), Ra(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = dc(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = ui(Error(i(424)), t), Pi(a), t = dc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (wi = cf(e.firstChild), Ci = t, Y = !0, Ti = null, Ei = !0, n = ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Mi(), r === a) {
							t = Sc(e, t, n);
							break a;
						}
						Zs(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return sc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Y || (n = t.type, e = t.pendingProps, r = Bd(ue.current).createElement(n), r[B] = t, r[at] = e, Pd(r, n, e), U(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return pe(t), e === null && Y && (r = t.stateNode = ff(t.type, t.pendingProps, ue.current), Ci = t, Ei = !0, a = wi, Zd(t.type) ? (lf = a, wi = cf(r.firstChild)) : wi = a), Zs(e, t, t.pendingProps.children, n), sc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Y && ((a = r = wi) && (r = tf(r, t.type, t.pendingProps, Ei), r === null ? a = !1 : (t.stateNode = r, Ci = t, wi = cf(r.firstChild), Ei = !1, a = !0)), a || Oi(t)), pe(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(a, o) ? r = null : s !== null && Ud(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = ho(e, t, vo, null, null, n), Qf._currentValue = a), sc(e, t), Zs(e, t, r, n), t.child;
			case 6: return e === null && Y && ((e = n = wi) && (n = nf(n, t.pendingProps, Ei), n === null ? e = !1 : (t.stateNode = n, Ci = t, wi = null, e = !0)), e || Oi(t)), null;
			case 13: return hc(e, t, n);
			case 4: return de(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Oa(t, null, r, n) : Zs(e, t, r, n), t.child;
			case 11: return Qs(e, t, t.type, t.pendingProps, n);
			case 7: return Zs(e, t, t.pendingProps, n), t.child;
			case 8: return Zs(e, t, t.pendingProps.children, n), t.child;
			case 12: return Zs(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ri(t, t.type, r.value), Zs(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Wi(t), a = Gi(a), r = r(a), t.flags |= 1, Zs(e, t, r, n), t.child;
			case 14: return $s(e, t, t.type, t.pendingProps, n);
			case 15: return ec(e, t, t.type, t.pendingProps, n);
			case 19: return xc(e, t, n);
			case 31: return oc(e, t, n);
			case 22: return tc(e, t, n, t.pendingProps);
			case 24: return Wi(t), r = Gi(Zi), e === null ? (a = la(), a === null && (a = Fl, o = Qi(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, ja(t), Ri(t, Zi, a)) : ((e.lanes & n) !== 0 && (Ma(e, t), za(t, null, null, n), Ra()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Ri(t, Zi, r), r !== a.cache && Vi(t, [Zi], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ri(t, Zi, r))), Zs(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Ec(e) {
		e.flags |= 4;
	}
	function Dc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Su()) e.flags |= 8192;
			else throw ya = ha, pa;
		} else e.flags &= -16777217;
	}
	function Oc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (Su()) e.flags |= 8192;
		else throw ya = ha, pa;
	}
	function kc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : qe(), e.lanes |= t, ql |= t);
	}
	function Ac(e, t) {
		if (!Y) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function jc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Mc(e, t, n) {
		var r = t.pendingProps;
		switch (xi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return jc(t), null;
			case 1: return jc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), zi(Zi), fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ji(t) ? Ec(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ni())), jc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Ec(t), o === null ? (jc(t), Dc(t, a, null, r, n)) : (jc(t), Oc(t, o))) : o ? o === e.memoizedState ? (jc(t), t.flags &= -16777217) : (Ec(t), jc(t), Oc(t, o)) : (e = e.memoizedProps, e !== r && Ec(t), jc(t), Dc(t, a, e, r, n)), null;
			case 27:
				if (me(t), n = ue.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ec(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return jc(t), null;
					}
					e = F.current, ji(t) ? ki(t, e) : (e = ff(a, r, n), t.stateNode = e, Ec(t));
				}
				return jc(t), null;
			case 5:
				if (me(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ec(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return jc(t), null;
					}
					if (o = F.current, ji(t)) ki(t, o);
					else {
						var s = Bd(ue.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[B] = t, o[at] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Pd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Ec(t);
					}
				}
				return jc(t), Dc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Ec(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ue.current, ji(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ci, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[B] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || jd(e.nodeValue, n)), e || Oi(t, !0);
					} else e = Bd(e).createTextNode(r), e[B] = t, t.stateNode = e;
				}
				return jc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ji(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[B] = t;
						} else Mi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						jc(t), e = !1;
					} else n = Ni(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return jc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = ji(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[B] = t;
						} else Mi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						jc(t), a = !1;
					} else a = Ni(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
				}
				return $a(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), kc(t, t.updateQueue), jc(t), null);
			case 4: return fe(), e === null && xd(t.stateNode.containerInfo), jc(t), null;
			case 10: return zi(t.type), jc(t), null;
			case 19:
				if (N(eo), r = t.memoizedState, r === null) return jc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) Ac(r, !1);
				else {
					if (Hl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = to(e), o !== null) {
							for (t.flags |= 128, Ac(r, !1), e = o.updateQueue, t.updateQueue = e, kc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ri(n, e), n = n.sibling;
							return P(eo, eo.current & 1 | 2), Y && q(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && Ee() > $l && (t.flags |= 128, a = !0, Ac(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = to(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, kc(t, e), Ac(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !Y) return jc(t), null;
					} else 2 * Ee() - r.renderingStartTime > $l && n !== 536870912 && (t.flags |= 128, a = !0, Ac(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (jc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ee(), e.sibling = null, n = eo.current, P(eo, a ? n & 1 | 2 : n & 1), Y && q(t, r.treeForkCount), e);
			case 22:
			case 23: return $a(t), Ka(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (jc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : jc(t), n = t.updateQueue, n !== null && kc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && N(ca), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), zi(Zi), jc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Nc(e, t) {
		switch (xi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return zi(Zi), fe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return me(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if ($a(t), t.alternate === null) throw Error(i(340));
					Mi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if ($a(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Mi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return N(eo), null;
			case 4: return fe(), null;
			case 10: return zi(t.type), null;
			case 22:
			case 23: return $a(t), Ka(), e !== null && N(ca), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return zi(Zi), null;
			case 25: return null;
			default: return null;
		}
	}
	function Pc(e, t) {
		switch (xi(t), t.tag) {
			case 3:
				zi(Zi), fe();
				break;
			case 26:
			case 27:
			case 5:
				me(t);
				break;
			case 4:
				fe();
				break;
			case 31:
				t.memoizedState !== null && $a(t);
				break;
			case 13:
				$a(t);
				break;
			case 19:
				N(eo);
				break;
			case 10:
				zi(t.type);
				break;
			case 22:
			case 23:
				$a(t), Ka(), e !== null && N(ca);
				break;
			case 24: zi(Zi);
		}
	}
	function Fc(e, t) {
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
				} while (n !== i);
			}
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function Ic(e, t, n) {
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
								Uu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function Lc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Va(t, n);
			} catch (t) {
				Uu(e, e.return, t);
			}
		}
	}
	function Rc(e, t, n) {
		n.props = zs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Uu(e, t, n);
		}
	}
	function zc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Uu(e, t, n);
		}
	}
	function Bc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			Uu(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			Uu(e, t, n);
		}
		else n.current = null;
	}
	function Vc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	function Hc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[at] = t;
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	function Uc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Wc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Uc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Gc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Jt));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Gc(e, t, n), e = e.sibling; e !== null;) Gc(e, t, n), e = e.sibling;
	}
	function Kc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Kc(e, t, n), e = e.sibling; e !== null;) Kc(e, t, n), e = e.sibling;
	}
	function qc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[B] = e, t[at] = n;
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	var Jc = !1, Yc = !1, Xc = !1, Zc = typeof WeakSet == "function" ? WeakSet : Set, Qc = null;
	function $c(e, t) {
		if (e = e.containerInfo, Rd = sp, e = br(e), xr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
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
		for (zd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, Qc = t; Qc !== null;) if (t = Qc, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, Qc = e;
		else for (; Qc !== null;) {
			switch (t = Qc, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = zs(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Uu(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								ef(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, Qc = e;
				break;
			}
			Qc = t.return;
		}
	}
	function el(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				hl(e, n), r & 4 && Fc(5, n);
				break;
			case 1:
				if (hl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Uu(n, n.return, e);
				}
				else {
					var i = zs(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Uu(n, n.return, e);
					}
				}
				r & 64 && Lc(n), r & 512 && zc(n, n.return);
				break;
			case 3:
				if (hl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Va(e, t);
					} catch (e) {
						Uu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && qc(n);
			case 26:
			case 5:
				hl(e, n), t === null && r & 4 && Vc(n), r & 512 && zc(n, n.return);
				break;
			case 12:
				hl(e, n);
				break;
			case 31:
				hl(e, n), r & 4 && ol(e, n);
				break;
			case 13:
				hl(e, n), r & 4 && sl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = qu.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Jc, !r) {
					t = t !== null && t.memoizedState !== null || Yc, i = Jc;
					var a = Yc;
					Jc = r, (Yc = t) && !a ? _l(e, n, (n.subtreeFlags & 8772) != 0) : hl(e, n), Jc = i, Yc = a;
				}
				break;
			case 30: break;
			default: hl(e, n);
		}
	}
	function tl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, tl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ft(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var nl = null, rl = !1;
	function il(e, t, n) {
		for (n = n.child; n !== null;) al(e, t, n), n = n.sibling;
	}
	function al(e, t, n) {
		if (Fe && typeof Fe.onCommitFiberUnmount == "function") try {
			Fe.onCommitFiberUnmount(Pe, n);
		} catch {}
		switch (n.tag) {
			case 26:
				Yc || Bc(n, t), il(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				Yc || Bc(n, t);
				var r = nl, i = rl;
				Zd(n.type) && (nl = n.stateNode, rl = !1), il(e, t, n), pf(n.stateNode), nl = r, rl = i;
				break;
			case 5: Yc || Bc(n, t);
			case 6:
				if (r = nl, i = rl, nl = null, il(e, t, n), nl = r, rl = i, nl !== null) if (rl) try {
					(nl.nodeType === 9 ? nl.body : nl.nodeName === "HTML" ? nl.ownerDocument.body : nl).removeChild(n.stateNode);
				} catch (e) {
					Uu(n, t, e);
				}
				else try {
					nl.removeChild(n.stateNode);
				} catch (e) {
					Uu(n, t, e);
				}
				break;
			case 18:
				nl !== null && (rl ? (e = nl, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(nl, n.stateNode));
				break;
			case 4:
				r = nl, i = rl, nl = n.stateNode.containerInfo, rl = !0, il(e, t, n), nl = r, rl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Ic(2, n, t), Yc || Ic(4, n, t), il(e, t, n);
				break;
			case 1:
				Yc || (Bc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Rc(n, t, r)), il(e, t, n);
				break;
			case 21:
				il(e, t, n);
				break;
			case 22:
				Yc = (r = Yc) || n.memoizedState !== null, il(e, t, n), Yc = r;
				break;
			default: il(e, t, n);
		}
	}
	function ol(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Uu(t, t.return, e);
			}
		}
	}
	function sl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function cl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new Zc()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Zc()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ll(e, t) {
		var n = cl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Ju.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ul(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							nl = c.stateNode, rl = !1;
							break a;
						}
						break;
					case 5:
						nl = c.stateNode, rl = !1;
						break a;
					case 3:
					case 4:
						nl = c.stateNode.containerInfo, rl = !0;
						break a;
				}
				c = c.return;
			}
			if (nl === null) throw Error(i(160));
			al(o, s, a), nl = null, rl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) fl(t, e), t = t.sibling;
	}
	var dl = null;
	function fl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				ul(t, e), pl(e), r & 4 && (Ic(3, e, e.return), Fc(3, e), Ic(5, e, e.return));
				break;
			case 1:
				ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), r & 64 && Jc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = dl;
				if (ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[dt] || o[B] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Pd(o, r, n), o[B] = e, U(o), r = o;
									break a;
								case "link":
									var s = Vf("link", "href", a).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
									break;
								case "meta":
									if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
									break;
								default: throw Error(i(468, r));
							}
							o[B] = e, U(o), r = o;
						}
						e.stateNode = r;
					} else Hf(a, e.type, e.stateNode);
					else e.stateNode = If(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Hc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), n !== null && r & 4 && Hc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Bt(a, "");
					} catch (t) {
						Uu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Hc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (Xc = !0);
				break;
			case 6:
				if (ul(t, e), pl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Uu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = dl, dl = gf(t.containerInfo), ul(t, e), dl = a, pl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Uu(e, e.return, t);
				}
				Xc && (Xc = !1, ml(e));
				break;
			case 4:
				r = dl, dl = gf(e.stateNode.containerInfo), ul(t, e), pl(e), dl = r;
				break;
			case 12:
				ul(t, e), pl(e);
				break;
			case 31:
				ul(t, e), pl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
				break;
			case 13:
				ul(t, e), pl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zl = Ee()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Jc, d = Yc;
				if (Jc = u || a, Yc = d || l, ul(t, e), Yc = d, Jc = u, pl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Jc || Yc || gl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Uu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Uu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								Uu(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ll(e, n))));
				break;
			case 19:
				ul(t, e), pl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: ul(t, e), pl(e);
		}
	}
	function pl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Uc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Kc(e, Wc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Bt(o, ""), n.flags &= -33), Kc(e, Wc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Gc(e, Wc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Uu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function ml(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			ml(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function hl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) el(e, t.alternate, t), t = t.sibling;
	}
	function gl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Ic(4, t, t.return), gl(t);
					break;
				case 1:
					Bc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Rc(t, t.return, n), gl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Bc(t, t.return), gl(t);
					break;
				case 22:
					t.memoizedState === null && gl(t);
					break;
				case 30:
					gl(t);
					break;
				default: gl(t);
			}
			e = e.sibling;
		}
	}
	function _l(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					_l(i, a, n), Fc(4, a);
					break;
				case 1:
					if (_l(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Uu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ba(c[i], s);
						} catch (e) {
							Uu(r, r.return, e);
						}
					}
					n && o & 64 && Lc(a), zc(a, a.return);
					break;
				case 27: qc(a);
				case 26:
				case 5:
					_l(i, a, n), n && r === null && o & 4 && Vc(a), zc(a, a.return);
					break;
				case 12:
					_l(i, a, n);
					break;
				case 31:
					_l(i, a, n), n && o & 4 && ol(i, a);
					break;
				case 13:
					_l(i, a, n), n && o & 4 && sl(i, a);
					break;
				case 22:
					a.memoizedState === null && _l(i, a, n), zc(a, a.return);
					break;
				case 30: break;
				default: _l(i, a, n);
			}
			t = t.sibling;
		}
	}
	function vl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && $i(n));
	}
	function yl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && $i(e));
	}
	function bl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) xl(e, t, n, r), t = t.sibling;
	}
	function xl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				bl(e, t, n, r), i & 2048 && Fc(9, t);
				break;
			case 1:
				bl(e, t, n, r);
				break;
			case 3:
				bl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && $i(e)));
				break;
			case 12:
				if (i & 2048) {
					bl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Uu(t, t.return, e);
					}
				} else bl(e, t, n, r);
				break;
			case 31:
				bl(e, t, n, r);
				break;
			case 13:
				bl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? bl(e, t, n, r) : (a._visibility |= 2, Sl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? bl(e, t, n, r) : Cl(e, t), i & 2048 && vl(o, t);
				break;
			case 24:
				bl(e, t, n, r), i & 2048 && yl(t.alternate, t);
				break;
			default: bl(e, t, n, r);
		}
	}
	function Sl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Sl(a, o, s, c, i), Fc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Sl(a, o, s, c, i)) : u._visibility & 2 ? Sl(a, o, s, c, i) : Cl(a, o), i && l & 2048 && vl(o.alternate, o);
					break;
				case 24:
					Sl(a, o, s, c, i), i && l & 2048 && yl(o.alternate, o);
					break;
				default: Sl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Cl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Cl(n, r), i & 2048 && vl(r.alternate, r);
					break;
				case 24:
					Cl(n, r), i & 2048 && yl(r.alternate, r);
					break;
				default: Cl(n, r);
			}
			t = t.sibling;
		}
	}
	var wl = 8192;
	function Tl(e, t, n) {
		if (e.subtreeFlags & wl) for (e = e.child; e !== null;) El(e, t, n), e = e.sibling;
	}
	function El(e, t, n) {
		switch (e.tag) {
			case 26:
				Tl(e, t, n), e.flags & wl && e.memoizedState !== null && Gf(n, dl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Tl(e, t, n);
				break;
			case 3:
			case 4:
				var r = dl;
				dl = gf(e.stateNode.containerInfo), Tl(e, t, n), dl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = wl, wl = 16777216, Tl(e, t, n), wl = r) : Tl(e, t, n));
				break;
			default: Tl(e, t, n);
		}
	}
	function Dl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ol(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Qc = r, jl(r, e);
			}
			Dl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) kl(e), e = e.sibling;
	}
	function kl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ol(e), e.flags & 2048 && Ic(9, e, e.return);
				break;
			case 3:
				Ol(e);
				break;
			case 12:
				Ol(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Al(e)) : Ol(e);
				break;
			default: Ol(e);
		}
	}
	function Al(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Qc = r, jl(r, e);
			}
			Dl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Ic(8, t, t.return), Al(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Al(t));
					break;
				default: Al(t);
			}
			e = e.sibling;
		}
	}
	function jl(e, t) {
		for (; Qc !== null;) {
			var n = Qc;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Ic(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: $i(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, Qc = r;
			else a: for (n = e; Qc !== null;) {
				r = Qc;
				var i = r.sibling, a = r.return;
				if (tl(r), r === n) {
					Qc = null;
					break a;
				}
				if (i !== null) {
					i.return = a, Qc = i;
					break a;
				}
				Qc = a;
			}
		}
	}
	var Ml = {
		getCacheForType: function(e) {
			var t = Gi(Zi), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Gi(Zi).controller.signal;
		}
	}, Nl = typeof WeakMap == "function" ? WeakMap : Map, Pl = 0, Fl = null, Z = null, Q = 0, Il = 0, Ll = null, Rl = !1, zl = !1, Bl = !1, Vl = 0, Hl = 0, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = null, Yl = null, Xl = !1, Zl = 0, Ql = 0, $l = Infinity, eu = null, tu = null, nu = 0, ru = null, iu = null, au = 0, ou = 0, su = null, cu = null, lu = 0, uu = null;
	function du() {
		return Pl & 2 && Q !== 0 ? Q & -Q : A.T === null ? nt() : ud();
	}
	function fu() {
		if (Kl === 0) if (!(Q & 536870912) || Y) {
			var e = Ve;
			Ve <<= 1, !(Ve & 3932160) && (Ve = 262144), Kl = e;
		} else Kl = 536870912;
		return e = qa.current, e !== null && (e.flags |= 32), Kl;
	}
	function pu(e, t, n) {
		(e === Fl && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) && (bu(e, 0), _u(e, Q, Kl, !1)), Ye(e, n), (!(Pl & 2) || e !== Fl) && (e === Fl && (!(Pl & 2) && (Wl |= n), Hl === 4 && _u(e, Q, Kl, !1)), nd(e));
	}
	function mu(e, t, n) {
		if (Pl & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Ge(e, t), a = r ? Ou(e, t) : Eu(e, t, !0), o = r;
		do {
			if (a === 0) {
				zl && !r && _u(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !gu(n)) {
					a = Eu(e, t, !1), o = !1;
					continue;
				}
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = Jl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (bu(c, s).flags |= 256), s = Eu(c, s, !1), s !== 2) {
								if (Bl && !l) {
									c.errorRecoveryDisabledLanes |= o, Wl |= o, a = 4;
									break a;
								}
								o = Yl, Yl = a, o !== null && (Yl === null ? Yl = o : Yl.push.apply(Yl, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					bu(e, 0), _u(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							_u(r, t, Kl, !Rl);
							break a;
						case 2:
							Yl = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = Zl + 300 - Ee(), 10 < a)) {
						if (_u(r, t, Kl, !Rl), We(r, 0, !0) !== 0) break a;
						au = t, r.timeoutHandle = Kd(hu.bind(null, r, n, Yl, eu, Xl, t, Kl, Wl, ql, Rl, o, "Throttled", -0, 0), a);
						break a;
					}
					hu(r, n, Yl, eu, Xl, t, Kl, Wl, ql, Rl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		nd(e);
	}
	function hu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Jt
			}, El(t, a, d);
			var m = (a & 62914560) === a ? Zl - Ee() : (a & 4194048) === a ? Ql - Ee() : 0;
			if (m = qf(d, m), m !== null) {
				au = a, e.cancelPendingCommit = m(Fu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), _u(e, a, o, !l);
				return;
			}
		}
		Fu(e, t, a, n, r, i, o, s, c);
	}
	function gu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!hr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function _u(e, t, n, r) {
		t &= ~Gl, t &= ~Wl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ie(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Ze(e, n, t);
	}
	function vu() {
		return Pl & 6 ? !0 : (rd(0, !1), !1);
	}
	function yu() {
		if (Z !== null) {
			if (Il === 0) var e = Z.return;
			else e = Z, Li = Ii = null, xo(e), Sa = null, Ca = 0, e = Z;
			for (; e !== null;) Pc(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function bu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), au = 0, yu(), Fl = e, Z = n = ni(e.current, null), Q = t, Il = 0, Ll = null, Rl = !1, zl = Ge(e, t), Bl = !1, ql = Kl = Gl = Wl = Ul = Hl = 0, Yl = Jl = null, Xl = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ie(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Vl = t, Kr(), n;
	}
	function xu(e, t) {
		X = null, A.H = js, t === fa || t === ma ? (t = ba(), Il = 3) : t === pa ? (t = ba(), Il = 4) : Il = t === Ys ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Ll = t, Z === null && (Hl = 1, Us(e, ui(t, e.current)));
	}
	function Su() {
		var e = qa.current;
		return e === null ? !0 : (Q & 4194048) === Q ? Ja === null : (Q & 62914560) === Q || Q & 536870912 ? e === Ja : !1;
	}
	function Cu() {
		var e = A.H;
		return A.H = js, e === null ? js : e;
	}
	function wu() {
		var e = A.A;
		return A.A = Ml, e;
	}
	function Tu() {
		Hl = 4, Rl || (Q & 4194048) !== Q && qa.current !== null || (zl = !0), !(Ul & 134217727) && !(Wl & 134217727) || Fl === null || _u(Fl, Q, Kl, !1);
	}
	function Eu(e, t, n) {
		var r = Pl;
		Pl |= 2;
		var i = Cu(), a = wu();
		(Fl !== e || Q !== t) && (eu = null, bu(e, t)), t = !1;
		var o = Hl;
		a: do
			try {
				if (Il !== 0 && Z !== null) {
					var s = Z, c = Ll;
					switch (Il) {
						case 8:
							yu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							qa.current === null && (t = !0);
							var l = Il;
							if (Il = 0, Ll = null, Mu(e, s, c, l), n && zl) {
								o = 0;
								break a;
							}
							break;
						default: l = Il, Il = 0, Ll = null, Mu(e, s, c, l);
					}
				}
				Du(), o = Hl;
				break;
			} catch (t) {
				xu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Li = Ii = null, Pl = r, A.H = i, A.A = a, Z === null && (Fl = null, Q = 0, Kr()), o;
	}
	function Du() {
		for (; Z !== null;) Au(Z);
	}
	function Ou(e, t) {
		var n = Pl;
		Pl |= 2;
		var r = Cu(), a = wu();
		Fl !== e || Q !== t ? (eu = null, $l = Ee() + 500, bu(e, t)) : zl = Ge(e, t);
		a: do
			try {
				if (Il !== 0 && Z !== null) {
					t = Z;
					var o = Ll;
					b: switch (Il) {
						case 1:
							Il = 0, Ll = null, Mu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ga(o)) {
								Il = 0, Ll = null, ju(t);
								break;
							}
							t = function() {
								Il !== 2 && Il !== 9 || Fl !== e || (Il = 7), nd(e);
							}, o.then(t, t);
							break a;
						case 3:
							Il = 7;
							break a;
						case 4:
							Il = 5;
							break a;
						case 7:
							ga(o) ? (Il = 0, Ll = null, ju(t)) : (Il = 0, Ll = null, Mu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Z.tag) {
								case 26: s = Z.memoizedState;
								case 5:
								case 27:
									var c = Z;
									if (s ? Wf(s) : c.stateNode.complete) {
										Il = 0, Ll = null;
										var l = c.sibling;
										if (l !== null) Z = l;
										else {
											var u = c.return;
											u === null ? Z = null : (Z = u, Nu(u));
										}
										break b;
									}
							}
							Il = 0, Ll = null, Mu(e, t, o, 5);
							break;
						case 6:
							Il = 0, Ll = null, Mu(e, t, o, 6);
							break;
						case 8:
							yu(), Hl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				ku();
				break;
			} catch (t) {
				xu(e, t);
			}
		while (1);
		return Li = Ii = null, A.H = r, A.A = a, Pl = n, Z === null ? (Fl = null, Q = 0, Kr(), Hl) : 0;
	}
	function ku() {
		for (; Z !== null && !L();) Au(Z);
	}
	function Au(e) {
		var t = Tc(e.alternate, e, Vl);
		e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Z = t;
	}
	function ju(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = lc(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = lc(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5: xo(t);
			default: Pc(n, t), t = Z = ri(t, Vl), t = Tc(n, t, Vl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Z = t;
	}
	function Mu(e, t, n, r) {
		Li = Ii = null, xo(t), Sa = null, Ca = 0;
		var i = t.return;
		try {
			if (Js(e, i, t, n, Q)) {
				Hl = 1, Us(e, ui(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			Hl = 1, Us(e, ui(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (Y || r === 1 ? e = !0 : zl || Q & 536870912 ? e = !1 : (Rl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Pu(t, e)) : Nu(t);
	}
	function Nu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Pu(t, Rl);
				return;
			}
			e = t.return;
			var n = Mc(t.alternate, t, Vl);
			if (n !== null) {
				Z = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		Hl === 0 && (Hl = 5);
	}
	function Pu(e, t) {
		do {
			var n = Nc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		Hl = 6, Z = null;
	}
	function Fu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Bu();
		while (nu !== 0);
		if (Pl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Gr, Xe(e, n, o, s, c, l), e === Fl && (Z = Fl = null, Q = 0), iu = t, ru = e, au = n, ou = o, su = a, cu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Yu(ke, function() {
				return Vu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = A.T, A.T = null, a = j.p, j.p = 2, s = Pl, Pl |= 4;
				try {
					$c(e, t, n);
				} finally {
					Pl = s, j.p = a, A.T = r;
				}
			}
			nu = 1, Iu(), Lu(), Ru();
		}
	}
	function Iu() {
		if (nu === 1) {
			nu = 0;
			var e = ru, t = iu, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = A.T, A.T = null;
				var r = j.p;
				j.p = 2;
				var i = Pl;
				Pl |= 4;
				try {
					fl(t, e);
					var a = zd, o = br(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && yr(s.ownerDocument.documentElement, s)) {
						if (c !== null && xr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = vr(s, h), v = vr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Rd, zd = Rd = null;
				} finally {
					Pl = i, j.p = r, A.T = n;
				}
			}
			e.current = t, nu = 2;
		}
	}
	function Lu() {
		if (nu === 2) {
			nu = 0;
			var e = ru, t = iu, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = A.T, A.T = null;
				var r = j.p;
				j.p = 2;
				var i = Pl;
				Pl |= 4;
				try {
					el(e, t.alternate, t);
				} finally {
					Pl = i, j.p = r, A.T = n;
				}
			}
			nu = 3;
		}
	}
	function Ru() {
		if (nu === 4 || nu === 3) {
			nu = 0, Te();
			var e = ru, t = iu, n = au, r = cu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? nu = 5 : (nu = 0, iu = ru = null, zu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (tu = null), tt(n), t = t.stateNode, Fe && typeof Fe.onCommitFiberRoot == "function") try {
				Fe.onCommitFiberRoot(Pe, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = A.T, i = j.p, j.p = 2, A.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					A.T = t, j.p = i;
				}
			}
			au & 3 && Bu(), nd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === uu ? lu++ : (lu = 0, uu = e) : lu = 0, rd(0, !1);
		}
	}
	function zu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, $i(t)));
	}
	function Bu() {
		return Iu(), Lu(), Ru(), Vu();
	}
	function Vu() {
		if (nu !== 5) return !1;
		var e = ru, t = ou;
		ou = 0;
		var n = tt(au), r = A.T, a = j.p;
		try {
			j.p = 32 > n ? 32 : n, A.T = null, n = su, su = null;
			var o = ru, s = au;
			if (nu = 0, iu = ru = null, au = 0, Pl & 6) throw Error(i(331));
			var c = Pl;
			if (Pl |= 4, kl(o.current), xl(o, o.current, s, n), Pl = c, rd(0, !1), Fe && typeof Fe.onPostCommitFiberRoot == "function") try {
				Fe.onPostCommitFiberRoot(Pe, o);
			} catch {}
			return !0;
		} finally {
			j.p = a, A.T = r, zu(e, t);
		}
	}
	function Hu(e, t, n) {
		t = ui(n, t), t = Gs(e.stateNode, t, 2), e = Pa(e, t, 2), e !== null && (Ye(e, 2), nd(e));
	}
	function Uu(e, t, n) {
		if (e.tag === 3) Hu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Hu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (tu === null || !tu.has(r))) {
					e = ui(n, e), n = Ks(2), r = Pa(t, n, 2), r !== null && (qs(n, r, t, e), Ye(r, 2), nd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Wu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Nl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Bl = !0, i.add(n), e = Gu.bind(null, e, t, n), t.then(e, e));
	}
	function Gu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Fl === e && (Q & n) === n && (Hl === 4 || Hl === 3 && (Q & 62914560) === Q && 300 > Ee() - Zl ? !(Pl & 2) && bu(e, 0) : Gl |= n, ql === Q && (ql = 0)), nd(e);
	}
	function Ku(e, t) {
		t === 0 && (t = qe()), e = Yr(e, t), e !== null && (Ye(e, t), nd(e));
	}
	function qu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Ku(e, n);
	}
	function Ju(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Ku(e, n);
	}
	function Yu(e, t) {
		return Ce(e, t);
	}
	var Xu = null, Zu = null, Qu = !1, $u = !1, ed = !1, td = 0;
	function nd(e) {
		e !== Zu && e.next === null && (Zu === null ? Xu = Zu = e : Zu = Zu.next = e), $u = !0, Qu || (Qu = !0, ld());
	}
	function rd(e, t) {
		if (!ed && $u) {
			ed = !0;
			do
				for (var n = !1, r = Xu; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - Ie(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, cd(r, a));
					} else a = Q, a = We(r, r === Fl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Ge(r, a) || (n = !0, cd(r, a));
					r = r.next;
				}
			while (n);
			ed = !1;
		}
	}
	function id() {
		ad();
	}
	function ad() {
		$u = Qu = !1;
		var e = 0;
		td !== 0 && Gd() && (e = td);
		for (var t = Ee(), n = null, r = Xu; r !== null;) {
			var i = r.next, a = od(r, t);
			a === 0 ? (r.next = null, n === null ? Xu = i : n.next = i, i === null && (Zu = n)) : (n = r, (e !== 0 || a & 3) && ($u = !0)), r = i;
		}
		nu !== 0 && nu !== 5 || rd(e, !1), td !== 0 && (td = 0);
	}
	function od(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ie(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ke(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Fl, n = Q, n = We(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && we(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Ge(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && we(r), tt(n)) {
				case 2:
				case 8:
					n = Oe;
					break;
				case 32:
					n = ke;
					break;
				case 268435456:
					n = je;
					break;
				default: n = ke;
			}
			return r = sd.bind(null, e), n = Ce(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && we(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function sd(e, t) {
		if (nu !== 0 && nu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Bu() && e.callbackNode !== n) return null;
		var r = Q;
		return r = We(e, e === Fl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (mu(e, r, t), od(e, Ee()), e.callbackNode != null && e.callbackNode === n ? sd.bind(null, e) : null);
	}
	function cd(e, t) {
		if (Bu()) return null;
		mu(e, t, !0);
	}
	function ld() {
		Yd(function() {
			Pl & 6 ? Ce(R, id) : ad();
		});
	}
	function ud() {
		if (td === 0) {
			var e = na;
			e === 0 && (e = Be, Be <<= 1, !(Be & 261888) && (Be = 256)), td = e;
		}
		return td;
	}
	function dd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : qt("" + e);
	}
	function fd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function pd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = dd((i[at] || null).action), o = r.submitter;
			o && (t = (t = o[at] || null) ? dd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new gn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (td !== 0) {
								var e = o ? fd(i, o) : new FormData(i);
								_s(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? fd(i, o) : new FormData(i), _s(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var md = 0; md < Br.length; md++) {
		var hd = Br[md];
		Vr(hd.toLowerCase(), "on" + (hd[0].toUpperCase() + hd.slice(1)));
	}
	Vr(Mr, "onAnimationEnd"), Vr(Nr, "onAnimationIteration"), Vr(Pr, "onAnimationStart"), Vr("dblclick", "onDoubleClick"), Vr("focusin", "onFocus"), Vr("focusout", "onBlur"), Vr(Fr, "onTransitionRun"), Vr(Ir, "onTransitionStart"), Vr(Lr, "onTransitionCancel"), Vr(Rr, "onTransitionEnd"), vt("onMouseEnter", ["mouseout", "mouseover"]), vt("onMouseLeave", ["mouseout", "mouseover"]), vt("onPointerEnter", ["pointerout", "pointerover"]), vt("onPointerLeave", ["pointerout", "pointerover"]), _t("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), _t("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), _t("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), _t("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), _t("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), _t("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var gd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), _d = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gd));
	function vd(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Hr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Hr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[st];
		n === void 0 && (n = t[st] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Sd(t, e, 2, !1), n.add(r));
	}
	function yd(e, t, n) {
		var r = 0;
		t && (r |= 4), Sd(n, e, r, t);
	}
	var bd = "_reactListening" + Math.random().toString(36).slice(2);
	function xd(e) {
		if (!e[bd]) {
			e[bd] = !0, ht.forEach(function(t) {
				t !== "selectionchange" && (_d.has(t) || yd(t, !1, e), yd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[bd] || (t[bd] = !0, yd("selectionchange", !1, t));
		}
	}
	function Sd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !an || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Cd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = pt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		tn(function() {
			var r = a, i = Xt(n), s = [];
			a: {
				var c = zr.get(e);
				if (c !== void 0) {
					var l = gn, u = e;
					switch (e) {
						case "keypress": if (dn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Nn;
							break;
						case "focusin":
							u = "focus", l = Tn;
							break;
						case "focusout":
							u = "blur", l = Tn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Tn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Cn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = wn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Fn;
							break;
						case Mr:
						case Nr:
						case Pr:
							l = En;
							break;
						case Rr:
							l = In;
							break;
						case "scroll":
						case "scrollend":
							l = vn;
							break;
						case "wheel":
							l = Ln;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Dn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Pn;
							break;
						case "toggle":
						case "beforetoggle": l = Rn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = nn(m, p), g != null && d.push(wd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Yt && (u = n.relatedTarget || n.fromElement) && (pt(u) || u[ot])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? pt(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Cn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Pn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : V(l), h = u == null ? c : V(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, pt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Ed, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Dd(s, c, l, d, !1), u !== null && f !== null && Dd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? V(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = ir;
					else if (Qn(c)) if (ar) v = pr;
					else {
						v = dr;
						var y = ur;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Wt(r.elementType) && (v = ir) : v = fr;
					if (v &&= v(e, r)) {
						$n(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && It(c, "number", c.value);
				}
				switch (y = r ? V(r) : window, e) {
					case "focusin":
						(Qn(y) || y.contentEditable === "true") && (Cr = y, wr = r, Tr = null);
						break;
					case "focusout":
						Tr = wr = Cr = null;
						break;
					case "mousedown":
						Er = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Er = !1, Dr(s, n, i);
						break;
					case "selectionchange": if (Sr) break;
					case "keydown":
					case "keyup": Dr(s, n, i);
				}
				var b;
				if (Bn) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Jn ? Kn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Un && n.locale !== "ko" && (Jn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Jn && (b = un()) : (sn = i, cn = "value" in sn ? sn.value : sn.textContent, Jn = !0)), y = Td(r, x), 0 < y.length && (x = new On(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = qn(n), b !== null && (x.data = b)))), (b = Hn ? Yn(e, n) : Xn(e, n)) && (x = Td(r, "onBeforeInput"), 0 < x.length && (y = new On("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), pd(s, e, r, n, i);
			}
			vd(s, t);
		});
	}
	function wd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Td(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = nn(e, n), i != null && r.unshift(wd(e, i, a)), i = nn(e, t), i != null && r.push(wd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Ed(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Dd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = nn(n, a), l != null && o.unshift(wd(n, l, c))) : i || (l = nn(n, a), l != null && o.push(wd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Od = /\r\n?/g, kd = /\u0000|\uFFFD/g;
	function Ad(e) {
		return (typeof e == "string" ? e : "" + e).replace(Od, "\n").replace(kd, "");
	}
	function jd(e, t) {
		return t = Ad(t), Ad(e) === t;
	}
	function Md(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Bt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Bt(e, "" + r);
				break;
			case "className":
				wt(e, "class", r);
				break;
			case "tabIndex":
				wt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				wt(e, n, r);
				break;
			case "style":
				Ut(e, r, o);
				break;
			case "data": if (t !== "object") {
				wt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Md(e, t, "name", a.name, a, null), Md(e, t, "formEncType", a.formEncType, a, null), Md(e, t, "formMethod", a.formMethod, a, null), Md(e, t, "formTarget", a.formTarget, a, null)) : (Md(e, t, "encType", a.encType, a, null), Md(e, t, "method", a.method, a, null), Md(e, t, "target", a.target, a, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "onScroll":
				r != null && $("scroll", e);
				break;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = qt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				$("beforetoggle", e), $("toggle", e), Ct(e, "popover", r);
				break;
			case "xlinkActuate":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ct(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Gt.get(n) || n, Ct(e, n, r));
		}
	}
	function Nd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Ut(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Bt(e, r) : (typeof r == "number" || typeof r == "bigint") && Bt(e, "" + r);
				break;
			case "onScroll":
				r != null && $("scroll", e);
				break;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!gt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[at] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ct(e, n, r);
			}
		}
	}
	function Pd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Md(e, t, o, s, n, null);
					}
				}
				a && Md(e, t, "srcSet", n.srcSet, n, null), r && Md(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Md(e, t, r, d, n, null);
					}
				}
				Ft(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Md(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Lt(e, !!r, n, !0) : Lt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Md(e, t, s, c, n, null);
				}
				zt(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Md(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < gd.length; r++) $(gd[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Md(e, t, u, r, n, null);
				}
				return;
			default: if (Wt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Md(e, t, c, r, n, null));
	}
	function Fd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Md(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Md(e, t, p, m, r, f);
					}
				}
				Pt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Md(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Md(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Lt(e, !!n, n ? [] : "", !1) : Lt(e, !!n, t, !0)) : Lt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Md(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Md(e, t, s, a, r, o);
				}
				Rt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Md(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Md(e, t, l, p, r, m);
				}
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Md(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Md(e, t, u, p, r, m);
				}
				return;
			default: if (Wt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Md(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Md(e, t, f, p, r, m);
	}
	function Id(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Ld() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Id(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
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
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Rd = null, zd = null;
	function Bd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Vd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Hd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Ud(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Wd = null;
	function Gd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
	}
	var Kd = typeof setTimeout == "function" ? setTimeout : void 0, qd = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
		return Jd.resolve(null).then(e).catch(Xd);
	};
	function Xd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Zd(e) {
		return e === "head";
	}
	function Qd(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Np(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") pf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, pf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[dt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && pf(e.ownerDocument.body);
			n = i;
		} while (n);
		Np(t);
	}
	function $d(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function ef(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					ef(n), ft(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function tf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[dt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function nf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function rf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function of(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lf = null;
	function uf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function df(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ff(e, t, n) {
		switch (t = Bd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function pf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		ft(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = j.d;
	j.d = {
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
		var e = _f.f(), t = vu();
		return e || t;
	}
	function yf(e) {
		var t = mt(e);
		t !== null && t.tag === 5 && t.type === "form" ? ys(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Nt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), U(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		_f.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		_f.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		_f.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Nt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Nt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Nt(n.imageSizes) + "\"]")) : i += "[href=\"" + Nt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			mf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), U(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Nt(r) + "\"][href=\"" + Nt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!mf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Pd(r, "link", e), U(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = H(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = mf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					U(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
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
			var r = H(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), U(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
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
			var r = H(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), U(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = ue.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = H(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = H(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, mf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = H(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + Nt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Pd(t, "link", n), U(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Nt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Nt(n.href) + "\"]");
				if (r) return t.instance = r, U(r), r;
				var a = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), U(r), Pd(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, U(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), U(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Pd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, U(a), a) : (r = n, (a = mf.get(o)) && (r = h({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), U(a), Pd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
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
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[dt] || a[B] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, U(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), U(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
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
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: ee,
		Provider: null,
		Consumer: null,
		_currentValue: M,
		_currentValue2: M,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Je(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Je(0), this.hiddenUpdates = Je(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ei(3, null, null, t), e.current = a, a.stateNode = e, t = Qi(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ja(a), e;
	}
	function tp(e) {
		return e ? (e = Qr, e) : Qr;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Na(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Pa(e, r, t), n !== null && (pu(n, e, t), Fa(n, e, t));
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
			var t = Yr(e, 67108864);
			t !== null && pu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = du();
			t = et(t);
			var n = Yr(e, t);
			n !== null && pu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = A.T;
		A.T = null;
		var a = j.p;
		try {
			j.p = 2, up(e, t, n, r);
		} finally {
			j.p = a, A.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = A.T;
		A.T = null;
		var a = j.p;
		try {
			j.p = 8, up(e, t, n, r);
		} finally {
			j.p = a, A.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) Cd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = mt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ue(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ie(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									nd(a), !(Pl & 6) && ($l = Ee() + 500, rd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Yr(a, 2), s !== null && pu(s, a, 2), vu(), ip(a, 2);
					}
					if (a = dp(r), a === null && Cd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Cd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Xt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = pt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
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
			case "selectstart": return 2;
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
			case "pointerleave": return 8;
			case "message": switch (De()) {
				case R: return 2;
				case Oe: return 8;
				case ke:
				case Ae: return 32;
				case je: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = mt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = pt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, rt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, rt(e.priority, function() {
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
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Yt = r, n.target.dispatchEvent(r), Yt = null;
			} else return t = mt(n), t !== null && ap(t), e.blockedOn = n, !1;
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
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = mt(n);
				a !== null && (e.splice(t, 3), t -= 3, _s(a, {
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
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[at] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[at] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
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
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		np(n, du(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), vu(), t[ot] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = nt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.6") throw Error(i(527, Lp, "19.2.6"));
	j.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: A,
		reconcilerVersion: "19.2.6"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Pe = zp.inject(Rp), Fe = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Bs, s = Vs, c = Hs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[ot] = t.current, xd(e), new Fp(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ c(u(), 1), v = g(), y = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), b = (/* @__PURE__ */ o(((e, t) => {
	t.exports = y();
})))(), x = {
	income: 12500,
	rent: 2750,
	living: 2500,
	parents: 2e3,
	partner: 1e3,
	investment: 3750,
	travel: 2e3,
	learning: 500,
	emergency: 500,
	repayment: 0,
	debt: 2e4,
	deadlineMonths: 0,
	income: 13e3,
	living: 3500,
	investment: 2750,
	travel: 1e3
}, S = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100);
function ee(e) {
	let t = { ...x };
	if (!e || typeof e != "object") return t;
	for (let n of Object.keys(t)) {
		let r = e[n];
		typeof r == "number" && Number.isFinite(r) && r >= 0 && (t[n] = S(Math.min(r, 1e8)) / 100);
	}
	return t.deadlineMonths = Math.floor(t.deadlineMonths), t;
}
//#endregion
//#region app/project-payments.ts
function C(e, t, n) {
	let r = e.filter((e) => e.actualDate && e.actualDate >= t && e.actualDate <= n && !e.includedInLedger && e.current !== 0);
	return {
		rows: r,
		total: r.reduce((e, t) => e + Math.round(t.current * 100), 0) / 100
	};
}
//#endregion
//#region app/plan-year.ts
var te = "2026-11-10", w = "2027-11-09", T = `${te} 至 ${w}`;
function E(e, t, n, r = []) {
	let i = e < "2027-11-09" ? e : w;
	if (e < "2026-11-10") return {
		status: "尚未开始",
		spending: 0,
		undated: !1
	};
	let [a, o, s] = e.split("-").map(Number), c = (a - 2026) * 12 + o - 11 + +(s >= 10), l = e > "2027-11-09" ? "12 个账期已结束" : `第 ${c} / 12 账期`, u = Math.round(C(r, te, i).total * 100), d = !1, f = /* @__PURE__ */ new Map();
	for (let e of n.filter((e) => e.flow === "expense")) {
		let t = Math.round(e.amount * 100);
		e.date >= "2026-11-10" && e.date <= i && (u += t);
		let n = `${e.date.slice(0, 7)}:${e.categoryId}`;
		f.set(n, (f.get(n) ?? 0) + t);
	}
	for (let e of t) {
		if (e.id < "2026-11" || e.id > i.slice(0, 7)) continue;
		let [t, n] = e.id.split("-").map(Number), r = new Date(Date.UTC(t, n, 0)).toISOString().slice(0, 10);
		for (let t of e.budgets) {
			let n = Math.round(t.actual * 100) - (f.get(`${e.id}:${t.id}`) ?? 0);
			if (!n) continue;
			let a = t.reviewPeriod?.start ?? `${e.id}-01`, o = t.reviewPeriod?.end ?? r;
			o < "2026-11-10" || a > i || (a >= "2026-11-10" && o <= i ? u += n : d = !0);
		}
	}
	return {
		status: l,
		spending: u / 100,
		undated: d
	};
}
//#endregion
//#region app/annual-budget-model.ts
var ne = {
	allocationVersion: 3,
	salary: 13e3,
	awayMonths: 3,
	paidDays: 90,
	allowanceUsd: 110,
	dailySpendUsd: 60,
	budgetFx: 6.7,
	emergencyCurrent: 2e3,
	emergencyTargetMonths: 6,
	emergencyMonthlyNeed: 4750,
	bufferMonths: 3,
	bonusAfterTax: null,
	mode: "normal",
	rows: [
		{
			id: "rent",
			name: "房租",
			kind: "consumption",
			normal: 2750,
			trip: 2750,
			note: "个人承担的房租"
		},
		{
			id: "parents",
			name: "家用",
			kind: "consumption",
			normal: 2e3,
			trip: 2e3,
			note: "给父母的家用，不计为个人资产"
		},
		{
			id: "investment",
			name: "投资基金",
			kind: "investment",
			normal: 2750,
			trip: 2750,
			note: "投入本金，不计投资收益或亏损"
		},
		{
			id: "emergency",
			name: "应急储备",
			kind: "emergency",
			normal: 500,
			trip: 500,
			note: "应急&学习金中的应急部分，不计学习消费"
		},
		{
			id: "learning",
			name: "学习基金",
			kind: "consumption",
			normal: 1e3,
			trip: 1e3,
			note: "订阅、书籍和其他会员"
		},
		{
			id: "travel",
			name: "旅游基金",
			kind: "consumption",
			normal: 1e3,
			trip: 1e3,
			note: "实际旅行从中支付，不重复拨款"
		},
		{
			id: "partner",
			name: "伴侣基金",
			kind: "consumption",
			normal: 1e3,
			trip: 1e3,
			note: "水电网、住房额外支出等"
		},
		{
			id: "small",
			name: "小额支付",
			kind: "consumption",
			normal: 1e3,
			trip: 0,
			note: "早餐、地铁通勤、日常小零食"
		},
		{
			id: "daily",
			name: "日常使用",
			kind: "consumption",
			normal: 1e3,
			trip: 1700,
			note: "午晚餐及其余生活消费，不重复包含上列项目"
		}
	]
}, D = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100) / 100, O = (e) => Math.round(D(e) * 100), re = [
	"salary",
	"awayMonths",
	"paidDays",
	"allowanceUsd",
	"dailySpendUsd",
	"budgetFx",
	"emergencyCurrent",
	"emergencyTargetMonths",
	"emergencyMonthlyNeed",
	"bufferMonths"
];
function ie(e) {
	let t = {
		...ne,
		rows: ne.rows.map((e) => ({ ...e }))
	};
	if (!e || typeof e != "object") return t;
	let n = e;
	for (let e of re) {
		let r = n[e];
		typeof r == "number" && Number.isFinite(r) && r >= 0 && (t[e] = D(Math.min(r, 1e8)));
	}
	t.awayMonths = Math.min(12, Math.floor(t.awayMonths)), t.paidDays = Math.min(366, Math.floor(t.paidDays)), t.bufferMonths = Math.min(12, Math.floor(t.bufferMonths)), t.emergencyTargetMonths = Math.min(24, Math.floor(t.emergencyTargetMonths)), t.mode = n.mode === "trip" ? "trip" : "normal", typeof n.bonusAfterTax == "number" && Number.isFinite(n.bonusAfterTax) && n.bonusAfterTax >= 0 && (t.bonusAfterTax = D(Math.min(n.bonusAfterTax, 1e8))), Array.isArray(n.rows) && (t.rows = t.rows.map((e) => {
		let t = n.rows?.find((t) => t && t.id === e.id);
		for (let n of ["normal", "trip"]) {
			let r = t?.[n];
			typeof r == "number" && Number.isFinite(r) && r >= 0 && (e[n] = D(Math.min(r, 1e8)));
		}
		return e;
	}));
	let r = {
		food: [2880, 0],
		transport: [670, 0],
		sports: [400, 400],
		clothes: [300, 300],
		digital: [300, 300],
		medical: [300, 300],
		gifts: [100, 100],
		dates: [300, 300]
	};
	if (Array.isArray(n.rows) && !n.rows.some((e) => e?.id === "small" || e?.id === "daily") && n.rows.some((e) => e && Object.hasOwn(r, e.id))) {
		for (let [e, i] of ["normal", "trip"].entries()) {
			let a = Object.entries(r).reduce((t, [r, a]) => {
				let o = n.rows?.find((e) => e?.id === r)?.[i];
				return t + O(typeof o == "number" && Number.isFinite(o) && o >= 0 ? Math.min(o, 1e8) : a[e]);
			}, 0) / 100, o = i === "normal" ? Math.min(1e3, a) : 0;
			t.rows.find((e) => e.id === "small")[i] = o, t.rows.find((e) => e.id === "daily")[i] = D(a - o);
		}
		t.salary === 13e3 && t.rows.every((e) => {
			let t = ne.rows.find((t) => t.id === e.id);
			return e.normal === (e.id === "daily" ? 4250 : e.id === "emergency" ? 500 : t.normal) && e.trip === (e.id === "emergency" ? 500 : t.trip);
		}) && (t.rows.find((e) => e.id === "daily").normal = 1e3);
	}
	if (n.allocationVersion !== 3) {
		t.emergencyMonthlyNeed = 4750;
		let e = t.rows.find((e) => e.id === "emergency");
		for (let t of ["normal", "trip"]) e[t] = 500;
	}
	return t;
}
function k(e, t, n, r) {
	return !Number.isFinite(r) || r < 0 || r > 1e8 || !e.rows.some((e) => e.id === t) ? e : ie({
		...e,
		rows: e.rows.map((e) => e.id === t ? {
			...e,
			[n]: r
		} : e)
	});
}
function ae(e, t = e.bonusAfterTax ?? 0) {
	let n = j(e), r = D(t), i = D(n.annualIncome + r), a = D(n.annualSaving + r), o = D(n.annualEmergency + n.annualSurplus + r), s = D(n.annualRetained + r);
	return {
		bonus: r,
		incomeWithBonus: i,
		fixedTarget: a,
		projectedCash: o,
		projectedAccumulation: s,
		accumulationRate: i > 0 ? s / i : null
	};
}
function A(e, t = []) {
	let n = j(e)[e.mode], r = D(t.filter((e) => e.direction === "inflow").reduce((e, t) => e + t.amount, 0)), i = D(t.filter((e) => e.direction === "outflow").reduce((e, t) => e + t.amount, 0)), a = D(e.salary + r), o = D(n.totalOutflow + i);
	return {
		inflow: a,
		outflow: o,
		change: D(a - o),
		consumption: n.consumption,
		saving: n.saving,
		extraInflow: r,
		extraOutflow: i
	};
}
function j(e) {
	let t = 12 - e.awayMonths, n = D(e.allowanceUsd - e.dailySpendUsd), r = D(e.salary * 12), i = D(e.paidDays * n * e.budgetFx), a = D(r + i), o = e.rows.map((n) => ({
		...n,
		annual: (O(n.normal) * t + O(n.trip) * e.awayMonths) / 100
	})), s = o.find((e) => e.id === "learning"), c = o.filter((e) => e.id !== "learning").map((e) => e.id === "emergency" ? {
		...e,
		id: "emergencyLearning",
		name: "应急&学习金",
		note: "应急储备与学习消费分别核算",
		normal: D(e.normal + (s?.normal ?? 0)),
		trip: D(e.trip + (s?.trip ?? 0)),
		annual: D(e.annual + (s?.annual ?? 0))
	} : e), l = (e) => o.filter((t) => t.kind === e).reduce((e, t) => e + O(t.annual), 0) / 100, u = l("consumption"), d = l("investment"), f = l("emergency"), p = D(d + f), m = D(u + p), h = D(a - m), g = D(a - u), _ = (t) => {
		let n = o.filter((e) => e.kind === "consumption").reduce((e, n) => e + O(n[t]), 0) / 100, r = o.filter((e) => e.kind !== "consumption").reduce((e, n) => e + O(n[t]), 0) / 100, a = t === "trip" && e.awayMonths > 0 ? D(i / e.awayMonths) : 0, s = D(e.salary + a), c = D(n + r);
		return {
			consumption: n,
			saving: r,
			tripNet: a,
			income: s,
			totalOutflow: c,
			surplus: D(s - c)
		};
	}, v = _("normal"), y = _("trip"), b = D(v.surplus * t), x = D(i + (e.salary - y.totalOutflow) * e.awayMonths), S = Math.max(0, -v.surplus), ee = D(S * e.bufferMonths), C = D(e.emergencyMonthlyNeed), te = D(C * e.emergencyTargetMonths), w = D(e.emergencyCurrent + f), T = D(n * e.budgetFx), E = T > 0 ? Math.ceil(Math.max(0, D(m - r)) / T) : null;
	return {
		rows: o,
		allocationRows: c,
		normalMonths: t,
		annualSalary: r,
		annualTripNet: i,
		annualIncome: a,
		annualConsumption: u,
		annualInvestment: d,
		annualEmergency: f,
		annualSaving: p,
		annualOutflow: m,
		annualSurplus: h,
		annualRetained: g,
		averageIncome: D(a / 12),
		averageSurplus: D(h / 12),
		savingRate: a > 0 ? p / a : 0,
		netUsd: n,
		dailyNetCny: T,
		normal: v,
		trip: y,
		annualNormalSurplus: b,
		annualTripSurplus: x,
		normalDeficit: S,
		buffer: ee,
		basicNeed: C,
		emergencyTarget: te,
		emergencyYearEnd: w,
		emergencyGap: Math.max(0, D(te - w)),
		requiredTripDays: E,
		assumptionsConflict: e.paidDays > e.awayMonths * 31
	};
}
//#endregion
//#region app/annual-budget-plan.tsx
var M = (e) => `¥${e.toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;
function oe({ plan: e, onChange: t }) {
	let n = j(e), r = ae(e), i = e.bonusAfterTax !== null, a = [
		1e4,
		2e4,
		3e4
	].map((t) => ae(e, t)), o = (e) => e === null ? "—" : `${(e * 100).toFixed(1)}%`, s = n.rows.find((e) => e.kind === "investment"), c = n.rows.find((e) => e.kind === "emergency"), l = (e) => e?.normal === e?.trip ? `每月${M(e?.normal ?? 0)}` : `不出差月份${M(e?.normal ?? 0)}、出差月份${M(e?.trip ?? 0)}`;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "annual-accumulation",
		"aria-labelledby": "annual-accumulation-title",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "annual-subheading",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", {
					id: "annual-accumulation-title",
					children: "更新后的年度积累"
				}), /* @__PURE__ */ (0, b.jsx)("p", { children: "沿用上方分配表；年终奖与额外绩效奖金合计记为税后奖金 B，按全部存下测算。" })]
			}),
			/* @__PURE__ */ (0, b.jsxs)("label", {
				className: "annual-bonus-input",
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", { children: "全年税后额外奖金 B（可选测算）" }),
					/* @__PURE__ */ (0, b.jsx)("input", {
						type: "number",
						min: "0",
						step: "1000",
						value: e.bonusAfterTax ?? "",
						placeholder: "未确定时留空，以 B 表示",
						onChange: (n) => t(ie({
							...e,
							bonusAfterTax: n.target.value === "" ? null : Number(n.target.value)
						}))
					}),
					/* @__PURE__ */ (0, b.jsx)("small", { children: "输入金额只用于测算；基础预算及已录入账户余额按原口径显示。" })
				]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "annual-table-scroll",
				tabIndex: 0,
				role: "region",
				"aria-label": "年度积累明细横向滚动区域",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "annual-budget-table annual-accumulation-table",
					"aria-label": "更新后的年度积累",
					children: [
						/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "积累项目"
							}),
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "全年金额"
							}),
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "计算口径"
							})
						] }) }),
						/* @__PURE__ */ (0, b.jsxs)("tbody", { children: [
							/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", {
									scope: "row",
									children: "固定投资"
								}),
								/* @__PURE__ */ (0, b.jsx)("td", { children: M(n.annualInvestment) }),
								/* @__PURE__ */ (0, b.jsxs)("td", { children: [l(s), "，属于投入本金"] })
							] }),
							/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", {
									scope: "row",
									children: "固定应急储蓄"
								}),
								/* @__PURE__ */ (0, b.jsx)("td", { children: M(n.annualEmergency) }),
								/* @__PURE__ */ (0, b.jsxs)("td", { children: [l(c), "，属于新增现金储备"] })
							] }),
							/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", {
									scope: "row",
									children: "基础预算剩余"
								}),
								/* @__PURE__ */ (0, b.jsx)("td", { children: M(n.annualSurplus) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: "年末确实未花掉，才算实际积蓄" })
							] }),
							/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", {
									scope: "row",
									children: "年终奖 + 额外绩效奖金"
								}),
								/* @__PURE__ */ (0, b.jsx)("td", { children: i ? M(r.bonus) : "记为 B（待确认）" }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: "税后金额全部存下" })
							] }),
							/* @__PURE__ */ (0, b.jsxs)("tr", {
								className: "annual-subtotal",
								children: [
									/* @__PURE__ */ (0, b.jsx)("th", {
										scope: "row",
										children: "全年固定储蓄投资目标"
									}),
									/* @__PURE__ */ (0, b.jsx)("td", {
										"data-testid": "annual-fixed-accumulation",
										children: i ? M(r.fixedTarget) : `${M(n.annualSaving)} + B`
									}),
									/* @__PURE__ */ (0, b.jsx)("td", { children: "投资 + 应急储蓄 + B；不依赖基础预算剩余" })
								]
							})
						] }),
						/* @__PURE__ */ (0, b.jsx)("tfoot", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "row",
								children: "按预算预计可积累总额"
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								"data-testid": "annual-projected-accumulation",
								children: i ? M(r.projectedAccumulation) : `${M(n.annualRetained)} + B`
							}),
							/* @__PURE__ */ (0, b.jsx)("td", { children: "包含预计余量，不计投资涨跌" })
						] }) })
					]
				})
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "annual-budget-note",
				children: "这是全年新增投入与留存金额，不含已有应急金或账户余额。投资本金投入不等于资产一定增值，预计余量需等年末核实。"
			}),
			i && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "annual-bonus-result",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						"按 B = ",
						M(r.bonus),
						" 测算"
					] }),
					/* @__PURE__ */ (0, b.jsx)("strong", { children: r.projectedCash >= 0 ? `预计新增现金积蓄 ${M(r.projectedCash)}` : `预计现金缺口 ${M(-r.projectedCash)}` }),
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						"加上投资本金 ",
						M(n.annualInvestment),
						"，预计全年积累 ",
						M(r.projectedAccumulation),
						"，占全年可分配资金 ",
						o(r.accumulationRate),
						"。"
					] })
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "annual-subheading",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "奖金会怎样改变全年储蓄水平？" }), /* @__PURE__ */ (0, b.jsx)("p", { children: "以下仅为不同奖金金额的情景测算，不预测实际奖金金额。" })]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "annual-table-scroll",
				tabIndex: 0,
				role: "region",
				"aria-label": "奖金情景横向滚动区域",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "annual-budget-table annual-bonus-scenarios",
					"aria-label": "税后奖金对全年积累的情景测算",
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "全年税后额外奖金"
						}),
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "预计新增现金积蓄"
						}),
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "加上投资本金后的全年积累"
						}),
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "col",
							children: "占全年可分配资金"
						})
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: a.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", {
							scope: "row",
							children: M(e.bonus)
						}),
						/* @__PURE__ */ (0, b.jsx)("td", { children: M(e.projectedCash) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("strong", { children: M(e.projectedAccumulation) }) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("strong", { children: o(e.accumulationRate) }) })
					] }, e.bonus)) })]
				})
			}),
			/* @__PURE__ */ (0, b.jsxs)("p", {
				className: "annual-budget-note",
				children: [
					"新增现金积蓄 = 应急新增",
					M(n.annualEmergency),
					" + 基础预算余量",
					M(n.annualSurplus),
					" + B；比例的分母 = 工资 + 出差净结余 + 该情景的税后奖金。所有金额随上方预算联动。"
				]
			})
		]
	});
}
function se({ plan: e, onChange: t, titleId: n, saveAction: r, saveStatus: i }) {
	let a = j(e), o = (n, r, i) => t(k(e, n, r, Number(i)));
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "annual-allocation",
		"aria-labelledby": n,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "annual-subheading annual-table-heading",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h3", {
					id: n,
					children: "完整月度与年度分配表"
				}), /* @__PURE__ */ (0, b.jsxs)("p", { children: [
					T,
					" · 全年预算 = 不出差月份金额 × ",
					a.normalMonths,
					" + 出差月份金额 × ",
					e.awayMonths,
					"。",
					/* @__PURE__ */ (0, b.jsx)("span", {
						className: "annual-mobile-hint",
						children: "左右滑动表格查看金额列。"
					})
				] })] }), r]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "annual-table-scroll",
				tabIndex: 0,
				role: "region",
				"aria-label": "完整分配表横向滚动区域",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "annual-budget-table annual-allocation-table",
					"aria-labelledby": n,
					children: [
						/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "项目"
							}),
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "不出差月份"
							}),
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "出差月份"
							}),
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "col",
								children: "全年预算"
							})
						] }) }),
						/* @__PURE__ */ (0, b.jsx)("tbody", { children: a.allocationRows.map((t) => /* @__PURE__ */ (0, b.jsxs)("tr", {
							"data-budget-row": t.id,
							children: [
								/* @__PURE__ */ (0, b.jsxs)("th", {
									scope: "row",
									children: [t.name, [
										"small",
										"daily",
										"emergencyLearning"
									].includes(t.id) && /* @__PURE__ */ (0, b.jsx)("small", { children: t.note })]
								}),
								["normal", "trip"].map((n) => /* @__PURE__ */ (0, b.jsx)("td", {
									className: e.mode === n ? "selected-column" : "",
									children: t.id === "emergencyLearning" ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: M(t[n]) }), ["emergency", "learning"].map((e) => {
										let t = a.rows.find((t) => t.id === e);
										return /* @__PURE__ */ (0, b.jsxs)("label", {
											className: "annual-combined-edit",
											children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e === "emergency" ? "应急" : "学习" }), /* @__PURE__ */ (0, b.jsx)("input", {
												type: "number",
												min: "0",
												max: "100000000",
												step: "0.01",
												inputMode: "decimal",
												"aria-label": `${t.name}${n === "normal" ? "不出差月份" : "出差月份"}预算`,
												value: t[n],
												onChange: (t) => o(e, n, t.target.value)
											})]
										}, e);
									})] }) : /* @__PURE__ */ (0, b.jsx)("input", {
										type: "number",
										min: "0",
										max: "100000000",
										step: "0.01",
										inputMode: "decimal",
										"aria-label": `${t.name}${n === "normal" ? "不出差月份" : "出差月份"}预算`,
										value: t[n],
										onChange: (e) => o(t.id, n, e.target.value)
									})
								}, n)),
								/* @__PURE__ */ (0, b.jsx)("td", { children: M(t.annual) })
							]
						}, t.id)) }),
						/* @__PURE__ */ (0, b.jsx)("tfoot", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", {
								scope: "row",
								children: "全部资金分配"
							}),
							/* @__PURE__ */ (0, b.jsx)("td", { children: M(a.normal.totalOutflow) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: M(a.trip.totalOutflow) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: M(a.annualOutflow) })
						] }) })
					]
				})
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "annual-budget-note",
				role: "status",
				children: i
			}),
			/* @__PURE__ */ (0, b.jsxs)("p", {
				className: "annual-budget-note",
				children: [
					"小额支付普通月",
					M(a.rows.find((e) => e.id === "small")?.normal ?? 0),
					"、出差月",
					M(a.rows.find((e) => e.id === "small")?.trip ?? 0),
					"。日常使用承接其余生活消费；投资与应急基金合计全年",
					M(a.annualSaving),
					"，其余消费及消费预留合计",
					M(a.annualConsumption),
					"。账户间转账不算消费，基金支付不重复记账。"
				]
			})
		]
	});
}
function ce({ plan: e, onChange: t, saveAction: n, saveStatus: r }) {
	let i = j(e), a = i.annualSurplus >= 0 && !i.assumptionsConflict, o = (n, r) => t(ie({
		...e,
		[n]: Number(r)
	})), s = (n) => t({
		...e,
		mode: n
	}), c = [
		{
			key: "salary",
			label: "每月到手工资",
			unit: "元 / 月",
			step: "100"
		},
		{
			key: "awayMonths",
			label: "全年出差月份",
			unit: "个月 / 12个月",
			step: "1"
		},
		{
			key: "paidDays",
			label: "全年实际领补贴天数",
			unit: "自然日",
			step: "1"
		},
		{
			key: "allowanceUsd",
			label: "每天出差补贴",
			unit: "美元 / 天",
			step: "1"
		},
		{
			key: "dailySpendUsd",
			label: "每天出差实际开销",
			unit: "美元 / 天",
			step: "1"
		},
		{
			key: "budgetFx",
			label: "预算汇率",
			unit: "人民币 / 美元",
			step: "0.01"
		},
		{
			key: "emergencyCurrent",
			label: "应急期初参考余额",
			unit: "元，非账户实时余额",
			step: "100"
		},
		{
			key: "emergencyTargetMonths",
			label: "应急覆盖目标",
			unit: "个月",
			step: "1"
		},
		{
			key: "emergencyMonthlyNeed",
			label: "月均必要支出",
			unit: "元 / 月，应急目标统一基数",
			step: "50"
		},
		{
			key: "bufferMonths",
			label: "连续普通月周转测算",
			unit: "个月",
			step: "1"
		}
	], l = [
		{
			label: "生活与消费预留",
			amount: i.annualConsumption,
			className: "consumption"
		},
		{
			label: "投资本金",
			amount: i.annualInvestment,
			className: "investment"
		},
		{
			label: "新增应急现金",
			amount: i.annualEmergency,
			className: "emergency"
		},
		{
			label: "额外现金余量",
			amount: Math.max(0, i.annualSurplus),
			className: "surplus"
		}
	];
	return /* @__PURE__ */ (0, b.jsxs)("details", {
		className: "annual-budget",
		"aria-labelledby": "annual-budget-toggle",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("summary", {
				className: "annual-budget-toggle",
				id: "annual-budget-toggle",
				children: [
					"全年预算参考 · 12个月（",
					T,
					"）"
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("header", {
				className: "annual-budget-heading",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [
					/* @__PURE__ */ (0, b.jsx)("h2", {
						id: "annual-budget-title",
						children: "普通月收支与全年积累"
					}),
					/* @__PURE__ */ (0, b.jsxs)("p", { children: [
						i.normalMonths,
						"个普通月 + ",
						e.awayMonths,
						"个出差月；全年",
						e.paidDays,
						"个领补贴日，出差期间工资照常发放。"
					] }),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "annual-budget-jump-links",
						children: [/* @__PURE__ */ (0, b.jsx)("a", {
							className: "annual-table-link",
							href: "#annual-allocation-title",
							children: "查看完整分配表 ↓"
						}), /* @__PURE__ */ (0, b.jsx)("a", {
							className: "annual-table-link",
							href: "#annual-accumulation-title",
							children: "查看年度积累与奖金 ↓"
						})]
					})
				] }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: `annual-budget-status ${a ? "positive" : "negative"}`,
					role: "status",
					children: i.assumptionsConflict ? "出差条件需校正" : a ? i.normalDeficit > 0 ? "全年可覆盖，需留周转金" : "普通月与全年预算可覆盖" : "全年存在资金缺口"
				})]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "annual-budget-metrics",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("article", { children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "全年可分配资金" }),
						/* @__PURE__ */ (0, b.jsx)("strong", {
							"data-testid": "annual-income",
							children: M(i.annualIncome)
						}),
						/* @__PURE__ */ (0, b.jsxs)("small", { children: [
							"工资 ",
							M(i.annualSalary),
							" + 出差净结余 ",
							M(i.annualTripNet)
						] })
					] }),
					/* @__PURE__ */ (0, b.jsxs)("article", { children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "全年全部安排" }),
						/* @__PURE__ */ (0, b.jsx)("strong", {
							"data-testid": "annual-outflow",
							children: M(i.annualOutflow)
						}),
						/* @__PURE__ */ (0, b.jsx)("small", { children: "含生活消费、投资本金与应急储备" })
					] }),
					/* @__PURE__ */ (0, b.jsxs)("article", { children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "全年投资与应急储备" }),
						/* @__PURE__ */ (0, b.jsx)("strong", {
							"data-testid": "annual-saving",
							children: M(i.annualSaving)
						}),
						/* @__PURE__ */ (0, b.jsxs)("small", { children: [
							"投资 ",
							M(i.annualInvestment),
							" + 应急 ",
							M(i.annualEmergency)
						] })
					] }),
					/* @__PURE__ */ (0, b.jsxs)("article", {
						className: i.annualSurplus < 0 ? "negative" : "positive",
						children: [
							/* @__PURE__ */ (0, b.jsx)("span", { children: "完成以上安排后的余量" }),
							/* @__PURE__ */ (0, b.jsx)("strong", {
								"data-testid": "annual-surplus",
								children: M(i.annualSurplus)
							}),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"平均每月 ",
								M(i.averageSurplus),
								"，尚未计收益或额外还款"
							] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "annual-budget-note",
				children: "以上为基础预算，年终奖与额外绩效奖金另见下方年度积累。"
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "annual-budget-distribution",
				"aria-label": "全年资金分布",
				children: [/* @__PURE__ */ (0, b.jsx)("div", {
					className: "annual-budget-bar",
					"aria-hidden": "true",
					children: l.filter((e) => e.amount > 0).map((e) => /* @__PURE__ */ (0, b.jsx)("span", {
						className: e.className,
						style: { flexGrow: e.amount }
					}, e.label))
				}), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "annual-budget-legend",
					children: l.map((e) => /* @__PURE__ */ (0, b.jsxs)("span", { children: [
						/* @__PURE__ */ (0, b.jsx)("i", { className: e.className }),
						e.label,
						/* @__PURE__ */ (0, b.jsx)("b", { children: M(e.amount) })
					] }, e.label))
				})]
			}),
			/* @__PURE__ */ (0, b.jsx)(se, {
				plan: e,
				onChange: t,
				titleId: "annual-allocation-title",
				saveAction: n,
				saveStatus: r
			}),
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "annual-months",
				"aria-label": "月份类型现金流对比",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "annual-subheading",
						children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "同一套安排，两种月份现金流" }), /* @__PURE__ */ (0, b.jsx)("p", { children: "点击月份类型，下方总览卡片和预算图表同步切换。" })]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "annual-month-grid",
						children: [/* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							"aria-pressed": e.mode === "normal",
							"data-testid": "normal-month-mode",
							onClick: () => s("normal"),
							children: [
								/* @__PURE__ */ (0, b.jsxs)("span", { children: [
									"普通月份 · 全年",
									i.normalMonths,
									"个月"
								] }),
								/* @__PURE__ */ (0, b.jsx)("strong", {
									className: i.normal.surplus < 0 ? "negative" : "positive",
									"data-testid": "normal-month-surplus",
									children: M(i.normal.surplus)
								}),
								/* @__PURE__ */ (0, b.jsxs)("small", { children: [
									"工资 ",
									M(e.salary),
									" − 全部安排 ",
									M(i.normal.totalOutflow)
								] }),
								/* @__PURE__ */ (0, b.jsx)("em", { children: i.normal.surplus < 0 ? "每月需要预留出差结余来补足" : "普通月工资可覆盖当前安排" })
							]
						}), /* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							"aria-pressed": e.mode === "trip",
							"data-testid": "trip-month-mode",
							disabled: e.awayMonths === 0,
							onClick: () => s("trip"),
							children: [
								/* @__PURE__ */ (0, b.jsxs)("span", { children: [
									"出差月份 · 全年",
									e.awayMonths,
									"个月"
								] }),
								/* @__PURE__ */ (0, b.jsx)("strong", {
									className: i.trip.surplus < 0 ? "negative" : "positive",
									"data-testid": "trip-month-surplus",
									children: M(i.trip.surplus)
								}),
								/* @__PURE__ */ (0, b.jsxs)("small", { children: [
									"工资 + 平均出差净结余 ",
									M(i.trip.income),
									" − 安排 ",
									M(i.trip.totalOutflow)
								] }),
								/* @__PURE__ */ (0, b.jsx)("em", { children: "按全年净结余平均分摊；到账时间尚未确定" })
							]
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("p", {
						className: "annual-budget-formula",
						children: [
							"出差每天净留：$",
							e.allowanceUsd,
							" − $",
							e.dailySpendUsd,
							" = $",
							i.netUsd,
							"；全年：",
							e.paidDays,
							"天 × $",
							i.netUsd,
							" × ",
							e.budgetFx.toFixed(2),
							" = ",
							M(i.annualTripNet),
							"。"
						]
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "annual-table-scroll annual-cashflow-summary",
						children: /* @__PURE__ */ (0, b.jsxs)("table", {
							className: "annual-budget-table",
							"aria-label": "按分配表重新计算的现金流",
							children: [
								/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", {
										scope: "col",
										children: "现金流核对"
									}),
									/* @__PURE__ */ (0, b.jsx)("th", {
										scope: "col",
										children: "不出差月份"
									}),
									/* @__PURE__ */ (0, b.jsx)("th", {
										scope: "col",
										children: "出差月份平均"
									}),
									/* @__PURE__ */ (0, b.jsx)("th", {
										scope: "col",
										children: "全年"
									})
								] }) }),
								/* @__PURE__ */ (0, b.jsxs)("tbody", { children: [
									/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", {
											scope: "row",
											children: "到手工资"
										}),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(e.salary) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(e.salary) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.annualSalary) })
									] }),
									/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", {
											scope: "row",
											children: "出差净结余"
										}),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(0) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.trip.tripNet) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.annualTripNet) })
									] }),
									/* @__PURE__ */ (0, b.jsxs)("tr", {
										className: "annual-subtotal",
										children: [
											/* @__PURE__ */ (0, b.jsx)("th", {
												scope: "row",
												children: "可分配资金合计"
											}),
											/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.normal.income) }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.trip.income) }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.annualIncome) })
										]
									}),
									/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", {
											scope: "row",
											children: "生活支出及未来消费预留"
										}),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.normal.consumption) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.trip.consumption) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.annualConsumption) })
									] }),
									/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", {
											scope: "row",
											children: "投资基金 + 应急基金"
										}),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.normal.saving) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.trip.saving) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.annualSaving) })
									] }),
									/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", {
											scope: "row",
											children: "全部资金分配"
										}),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.normal.totalOutflow) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.trip.totalOutflow) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: M(i.annualOutflow) })
									] })
								] }),
								/* @__PURE__ */ (0, b.jsx)("tfoot", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", {
										scope: "row",
										children: "分配后的现金余量"
									}),
									/* @__PURE__ */ (0, b.jsx)("td", {
										className: i.normal.surplus < 0 ? "negative" : "positive",
										children: M(i.normal.surplus)
									}),
									/* @__PURE__ */ (0, b.jsx)("td", {
										className: i.trip.surplus < 0 ? "negative" : "positive",
										children: M(i.trip.surplus)
									}),
									/* @__PURE__ */ (0, b.jsx)("td", {
										className: i.annualSurplus < 0 ? "negative" : "positive",
										children: M(i.annualSurplus)
									})
								] }) })
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsx)(oe, {
				plan: e,
				onChange: t
			}),
			/* @__PURE__ */ (0, b.jsxs)("section", {
				className: "annual-reference",
				"aria-label": "执行参考数据",
				children: [/* @__PURE__ */ (0, b.jsx)("div", {
					className: "annual-subheading",
					children: /* @__PURE__ */ (0, b.jsx)("h3", { children: "执行时，先看这几个数" })
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "annual-reference-grid",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("article", { children: [
							/* @__PURE__ */ (0, b.jsxs)("span", { children: [
								"连续",
								e.bufferMonths,
								"个普通月的周转金"
							] }),
							/* @__PURE__ */ (0, b.jsx)("strong", {
								"data-testid": "ordinary-month-buffer",
								children: M(i.buffer)
							}),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"每月缺口",
								M(i.normalDeficit),
								" × ",
								e.bufferMonths,
								"个月；仅计算预算缺口，不代表无需保留付款周转现金。"
							] })
						] }),
						/* @__PURE__ */ (0, b.jsxs)("article", { children: [
							/* @__PURE__ */ (0, b.jsx)("span", { children: "全年普通月需要补足" }),
							/* @__PURE__ */ (0, b.jsx)("strong", { children: M(i.normalDeficit * i.normalMonths) }),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"出差月份合计余量",
								M(i.annualTripSurplus),
								"；未计额外还款及预算外开销。"
							] })
						] }),
						/* @__PURE__ */ (0, b.jsxs)("article", { children: [
							/* @__PURE__ */ (0, b.jsx)("span", { children: "投资与应急占可分配资金" }),
							/* @__PURE__ */ (0, b.jsxs)("strong", { children: [(i.savingRate * 100).toFixed(1), "%"] }),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"全年投入",
								M(i.annualSaving),
								"；旅游、伴侣基金不计入这项储蓄。"
							] })
						] }),
						/* @__PURE__ */ (0, b.jsxs)("article", { children: [
							/* @__PURE__ */ (0, b.jsx)("span", { children: "全年月均可分配资金" }),
							/* @__PURE__ */ (0, b.jsx)("strong", { children: M(i.averageIncome) }),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"年度平均值；普通月份到账工资仍为",
								M(e.salary),
								"。"
							] })
						] }),
						/* @__PURE__ */ (0, b.jsxs)("article", { children: [
							/* @__PURE__ */ (0, b.jsx)("span", { children: "应急金全年后参考余额" }),
							/* @__PURE__ */ (0, b.jsx)("strong", {
								"data-testid": "emergency-year-end",
								children: M(i.emergencyYearEnd)
							}),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"期初参考",
								M(e.emergencyCurrent),
								" + 全年新增",
								M(i.annualEmergency),
								"，假设不动用、不计收益。"
							] })
						] }),
						/* @__PURE__ */ (0, b.jsxs)("article", { children: [
							/* @__PURE__ */ (0, b.jsxs)("span", { children: [e.emergencyTargetMonths, "个月应急目标"] }),
							/* @__PURE__ */ (0, b.jsx)("strong", {
								"data-testid": "emergency-target-floor",
								children: M(i.emergencyTarget)
							}),
							/* @__PURE__ */ (0, b.jsxs)("small", { children: [
								"统一必要支出基数",
								M(i.basicNeed),
								" / 月 × ",
								e.emergencyTargetMonths,
								"个月。全年参考余额距目标仍差",
								M(i.emergencyGap),
								"。"
							] })
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: `annual-budget-conclusion ${a ? "" : "annual-budget-warning"}`,
				children: [
					/* @__PURE__ */ (0, b.jsx)("strong", { children: i.assumptionsConflict ? "计算条件需校正，暂不判断年度是否覆盖。" : a ? `全年投入${M(i.annualSaving)}后，仍留${M(i.annualSurplus)}额外现金。` : `按当前条件，全年仍缺${M(Math.max(0, -i.annualSurplus))}。` }),
					/* @__PURE__ */ (0, b.jsx)("p", { children: "年度可覆盖不代表每月现金充足。出差结余到账后先保留周转金；实际出差月份及补贴到账日期未确定，因此这里展示月份类型预算，不推定逐月到账余额。" }),
					a && /* @__PURE__ */ (0, b.jsxs)("p", { children: [
						"如果额外余量也保留，全年可用于投资本金和新增现金储备的资金合计",
						M(i.annualRetained),
						"；这是投入与留存金额，不代表投资资产一定增值。"
					] }),
					e.awayMonths > 0 && i.requiredTripDays !== null && /* @__PURE__ */ (0, b.jsxs)("p", { children: [
						i.requiredTripDays > 0 ? `保持当前出差月份和各项预算时，全年至少需约${i.requiredTripDays}个领补贴日才能覆盖` : "按当前月份类型安排，基础工资即可覆盖全年预算",
						"；汇率",
						e.budgetFx.toFixed(2),
						"是预算参数。"
					] }),
					i.assumptionsConflict && /* @__PURE__ */ (0, b.jsx)("p", {
						role: "alert",
						children: "领补贴天数超过所填出差月份可容纳的自然日，请校正计算条件。"
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("details", {
				className: "annual-budget-settings",
				children: [
					/* @__PURE__ */ (0, b.jsx)("summary", { children: "查看和修改计算条件" }),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "annual-budget-inputs",
						children: c.map((t) => /* @__PURE__ */ (0, b.jsxs)("label", { children: [
							/* @__PURE__ */ (0, b.jsx)("span", { children: t.label }),
							/* @__PURE__ */ (0, b.jsx)("input", {
								"aria-label": t.label,
								type: "number",
								min: "0",
								step: t.step,
								value: e[t.key],
								onChange: (e) => o(t.key, e.target.value)
							}),
							/* @__PURE__ */ (0, b.jsx)("small", { children: t.unit })
						] }, t.key))
					}),
					/* @__PURE__ */ (0, b.jsx)("p", { children: "预算汇率仅用于测算。每天出差开销已从补贴中扣除，不再加进人民币支出。本地餐饮与交通按分配表预留；公司旧借款还款未计入此年度方案，实际欠款与账户余额仍在账本记录。" })
				]
			})
		]
	});
}
//#endregion
//#region app/liquidity-model.ts
var N = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100) / 100;
function P(e, t) {
	let n = N(e.filter((e) => e.liquid).reduce((e, t) => e + t.balance, 0)), r = e.filter((e) => e.liquid && e.reserve && e.balance > 0).map((e) => ({
		id: `account-${e.id}`,
		name: e.name,
		amount: e.balance,
		source: e.reserve
	})), i = N(r.reduce((e, t) => e + t.amount, 0)), a = /* @__PURE__ */ new Map(), o = 0;
	for (let n of t.filter((e) => !e.actualDate && e.locked && e.current > 0)) {
		let t = e.find((e) => e.id === n.fundingAccountId);
		t ? a.set(t.id, (a.get(t.id) ?? 0) + n.current) : (o++, r.push({
			id: `project-${n.id}`,
			name: n.name,
			amount: n.current,
			source: "未关联账户，另占通用现金"
		}));
	}
	let s = 0;
	for (let [t, n] of a) {
		let i = e.find((e) => e.id === t), a = Math.max(0, n - Math.max(0, i.balance));
		s += a;
		let o = i.liquid && !i.reserve ? n : a;
		o > 0 && r.push({
			id: `linked-${t}`,
			name: `${i.name} 关联项目`,
			amount: o,
			source: i.reserve || !i.liquid ? "超过关联账户余额的占用" : "项目锁定"
		});
	}
	let c = N(r.reduce((e, t) => e + t.amount, 0));
	return {
		liquidCash: n,
		accountReserved: i,
		projectReserved: N(c - i),
		reserved: c,
		available: N(n - c),
		overallocated: N(s),
		unlinkedCount: o,
		deductions: r
	};
}
//#endregion
//#region app/expense-period.ts
function F(e) {
	if (Number(e.slice(8, 10)) >= 10) return e.slice(0, 7);
	let t = Number(e.slice(0, 4)), n = Number(e.slice(5, 7));
	return `${n === 1 ? t - 1 : t}-${String(n === 1 ? 12 : n - 1).padStart(2, "0")}`;
}
function le(e, t) {
	return new Date(Date.UTC(Number(e.slice(0, 4)), Number(e.slice(5, 7)) - 1 + t, 10)).toISOString().slice(0, 7);
}
function ue(e) {
	return {
		start: `${e}-10`,
		end: `${le(e, 1)}-09`
	};
}
//#endregion
//#region app/finance-review-model.ts
var I = [
	{
		id: "rent",
		name: "房租",
		flow: "expense"
	},
	{
		id: "parents",
		name: "家用",
		flow: "expense"
	},
	{
		id: "investment",
		name: "投资基金",
		flow: "transfer"
	},
	{
		id: "emergency",
		name: "应急储备",
		flow: "transfer"
	},
	{
		id: "learning",
		name: "学习支出",
		flow: "expense"
	},
	{
		id: "travel",
		name: "旅游基金",
		flow: "expense"
	},
	{
		id: "partner",
		name: "伴侣基金",
		flow: "expense"
	},
	{
		id: "small",
		name: "小额支付",
		flow: "expense"
	},
	{
		id: "daily",
		name: "日常使用",
		flow: "expense"
	}
], de = {
	week: "周复盘",
	month: "月复盘",
	quarter: "季度复盘"
}, fe = {
	cash: "现金及存款",
	investments: "证券账户总资产",
	otherAssets: "其他个人资产",
	debt: "个人负债"
};
function pe(e, t) {
	return Math.round(e.value * (e.currency === "USD" ? t.fxUsd : e.currency === "HKD" ? t.fxHkd : 1) * 100) / 100;
}
function me(e) {
	return e.holdings.reduce((t, n) => t + Math.round(pe(n, e) * 100), 0) / 100;
}
function he(e, t) {
	let n = e.investments, r = t?.investments;
	return [...new Set([...(n?.holdings ?? []).map((e) => e.id), ...(r?.holdings ?? []).map((e) => e.id)])].map((e) => {
		let t = n?.holdings.find((t) => t.id === e), i = r?.holdings.find((t) => t.id === e), a = t && n ? pe(t, n) : null, o = i && r ? pe(i, r) : null;
		return {
			id: e,
			name: t?.name ?? i.name,
			current: a,
			previous: o,
			delta: a !== null && o !== null ? Math.round((a - o) * 100) / 100 : null,
			note: t?.note ?? ""
		};
	});
}
var ge = {
	projects: "大花费项目",
	bills: "账单与订阅",
	balance: "资产负债明细"
};
function _e(e, t) {
	return Object.hasOwn(e.payments ?? {}, t.slice(0, 7));
}
function ve(e, t) {
	let n = e.date, r = t.slice(0, 7);
	for (; n && n.slice(0, 7) < r;) {
		let t = n.slice(0, 7), r = e.payments?.[t];
		if (!r || r.slice(0, 7) !== t || Me(r, n) === null) break;
		let i = Ae(n);
		i.setUTCDate(1), i.setUTCMonth(i.getUTCMonth() + 2, 0), i.setUTCDate(Math.min(Number(n.slice(8)), i.getUTCDate())), n = ke(i);
	}
	return n === e.date ? e : {
		...e,
		date: n
	};
}
function ye(e, t, n, r = "") {
	let i = t.slice(0, 7), a = { ...e.payments };
	if (r && (Ae(r), !r.startsWith(i + "-") || r > t)) throw Error("实缴日期须在复盘当月，且不晚于复盘截至日。");
	return n ? a[i] = r : delete a[i], { payments: a };
}
function be(e) {
	return {
		projects: e.projects.map((e) => ({ ...e })),
		bills: e.bills.map((e) => ({ ...e })),
		assets: e.assets.map((e) => ({ ...e })),
		debts: e.debts.map((e) => ({ ...e })),
		holdings: e.holdings,
		checks: {
			projects: !1,
			bills: !1,
			balance: !1
		},
		notes: {}
	};
}
function xe(e, t) {
	return [
		"projects",
		"bills",
		"assets",
		"debts",
		"holdings"
	].every((n) => JSON.stringify(e[n]) === JSON.stringify(t[n]));
}
function Se(e, t) {
	if (!e) return be(t);
	if (xe(e, t)) return e;
	let n = be(t), r = (n) => JSON.stringify(e[n]) === JSON.stringify(t[n]);
	return n.checks = {
		projects: r("projects") && e.checks.projects,
		bills: r("bills") && e.checks.bills,
		balance: r("assets") && r("debts") && r("holdings") && e.checks.balance
	}, n.notes = { ...e.notes }, n;
}
var Ce = 864e5, we = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100), L = (e) => e.reduce((e, t) => e + we(t), 0) / 100;
function Te(e) {
	return e.some((e) => e.balance === null || !Number.isFinite(e.balance) || e.balance < 0) ? null : L(e.filter((e) => e.included).map((e) => e.balance));
}
function Ee(e, t, n) {
	let r = t.map((e) => ({
		...e,
		included: e.includedInPersonal ?? n?.find((t) => t.id === e.id)?.included ?? !0,
		note: ""
	}));
	return {
		...e,
		accounts: r,
		balances: {
			...e.balances,
			cash: Te(r)
		}
	};
}
function De(e, t) {
	let n = e.accounts ?? [], r = t?.accounts ?? [];
	return [...new Set([...n.map((e) => e.id), ...r.map((e) => e.id)])].map((e) => {
		let t = n.find((t) => t.id === e), i = r.find((t) => t.id === e);
		return {
			id: e,
			name: t?.name ?? i.name,
			purpose: t?.purpose ?? i.purpose,
			current: t?.balance ?? null,
			previous: i?.balance ?? null,
			delta: t && i ? L([t.balance, -i.balance]) : null,
			included: t?.included ?? null,
			note: t?.note ?? "",
			status: t ? i ? t.included === i.included ? "同口径" : "计入范围变化" : "无上期账户基准" : "本期未记录"
		};
	});
}
var R = (e) => new Intl.NumberFormat("zh-CN", {
	style: "currency",
	currency: "CNY",
	maximumFractionDigits: 2
}).format(e), Oe = (e) => e === null ? "无上期基准" : `${e > 0 ? "+" : ""}${R(e)}`, ke = (e) => e.toISOString().slice(0, 10);
function Ae(e) {
	if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e)) throw Error("日期须为 YYYY-MM-DD");
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	if (!Number.isFinite(t.getTime()) || ke(t) !== e) throw Error(`无效日期：${e}`);
	return t;
}
function je(e = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Shanghai",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(e);
}
function Me(e, t = je()) {
	try {
		return (Ae(e).getTime() - Ae(t).getTime()) / Ce;
	} catch {
		return null;
	}
}
function Ne(e, t = je()) {
	let n = Me(e, t);
	return n === null ? "日期待补" : n < 0 ? `已过 ${-n} 天，待核实` : n === 0 ? "今天" : `${n} 天后`;
}
function Pe(e, t, n = 1) {
	let r = Ae(t), i, a;
	if (e === "week") i = /* @__PURE__ */ new Date(r.getTime() - (r.getUTCDay() + 6) % 7 * Ce), a = new Date(i.getTime() + 6 * Ce);
	else if (e === "month" && n === 10) {
		let e = r.getUTCMonth() - +(r.getUTCDate() < 10);
		i = new Date(Date.UTC(r.getUTCFullYear(), e, 10)), a = new Date(Date.UTC(r.getUTCFullYear(), e + 1, 9));
	} else {
		let t = e === "quarter" ? Math.floor(r.getUTCMonth() / 3) * 3 : r.getUTCMonth();
		i = new Date(Date.UTC(r.getUTCFullYear(), t, 1)), a = new Date(Date.UTC(r.getUTCFullYear(), t + (e === "quarter" ? 3 : 1), 0));
	}
	return {
		start: ke(i),
		end: t,
		limit: ke(a)
	};
}
function Fe(e = "week", t = je(), n = 1) {
	let { start: r } = Pe(e, t, n);
	return {
		type: e,
		start: r,
		end: t,
		...e === "month" && n === 10 ? { monthStartDay: n } : {},
		income: null,
		amounts: Object.fromEntries(I.map((e) => [e.id, null])),
		notes: {},
		balances: {
			cash: null,
			investments: null,
			otherAssets: null,
			debt: null
		},
		summary: "",
		...e === "week" ? { overallChange: "" } : {}
	};
}
function z(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function Ie(e) {
	let t = z(e), n = (e) => {
		if (typeof e != "number" || !Number.isFinite(e) || e < 0 || e > 0xe8d4a51000) throw Error("关键事项金额须为有效非负数");
		return we(e) / 100;
	}, r = (e) => e === "" ? "" : (Ae(e), e), i = (e) => {
		if (!Array.isArray(e)) throw Error("关键事项明细须为列表");
		let t = /* @__PURE__ */ new Set();
		return e.map((e) => {
			let n = z(e);
			if (typeof n.id != "string" || !n.id.trim() || t.has(n.id) || typeof n.name != "string" || !n.name.trim()) throw Error("关键事项名称与唯一编号须完整");
			return t.add(n.id), {
				...n,
				id: n.id,
				name: n.name
			};
		});
	}, a = z(t.checks), o = z(t.notes);
	return {
		projects: i(t.projects).map((e) => ({
			id: e.id,
			name: e.name,
			target: n(e.target),
			current: n(e.current),
			dueDate: r(e.dueDate),
			...e.actualDate === void 0 ? {} : { actualDate: r(e.actualDate) },
			...typeof e.includedInLedger == "boolean" ? { includedInLedger: e.includedInLedger } : {}
		})),
		bills: i(t.bills).map((e) => {
			let t = {
				id: e.id,
				name: e.name,
				amount: n(e.amount),
				date: r(e.date),
				kind: typeof e.kind == "string" ? e.kind : ""
			};
			if (e.payments !== void 0) {
				if (!e.payments || typeof e.payments != "object" || Array.isArray(e.payments)) throw Error("账单缴费记录格式无效。");
				t.payments = Object.fromEntries(Object.entries(e.payments).map(([e, t]) => {
					if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(e) || typeof t != "string" || t && !t.startsWith(e + "-")) throw Error("账单实缴日期与月份不符。");
					return [e, r(t)];
				}));
			}
			return t;
		}),
		assets: i(t.assets).map((e) => ({
			id: e.id,
			name: e.name,
			amount: n(e.amount)
		})),
		debts: i(t.debts).map((e) => ({
			id: e.id,
			name: e.name,
			amount: n(e.amount)
		})),
		holdings: n(t.holdings),
		checks: Object.fromEntries(Object.keys(ge).map((e) => [e, a[e] === !0])),
		notes: Object.fromEntries(Object.keys(ge).map((e) => [e, typeof o[e] == "string" ? o[e] : ""]))
	};
}
function Le(e) {
	let t = z(e);
	if (![
		"week",
		"month",
		"quarter"
	].includes(String(t.type))) throw Error("请选择周、月或季度");
	let n = t.type;
	Ae(t.start), Ae(t.end);
	let r = t.start, i = t.end;
	if (t.monthStartDay !== void 0 && (n !== "month" || ![1, 10].includes(Number(t.monthStartDay)) || typeof t.monthStartDay != "number")) throw Error("月度起算日须为1号或10号");
	let a = t.monthStartDay === 10 ? 10 : 1;
	if (Pe(n, i, a).start !== r || r > i) throw Error("日期须从本周周一、所选月度起算日或本季度首日开始，不能跨周期");
	let o = (e, t, n = !1) => {
		if (typeof e != "number" || !Number.isFinite(e) || Math.abs(e) > 0xe8d4a51000 || n && e < 0) throw Error(`请填写${t}；确实没有时填 0，空白不代表 0`);
		return we(e) / 100;
	}, s = z(t.amounts), c = z(t.notes), l = z(t.balances), u;
	if (t.accounts !== void 0) {
		if (!Array.isArray(t.accounts)) throw Error("账户快照须为列表");
		let e = /* @__PURE__ */ new Set();
		if (u = t.accounts.map((t) => {
			let n = z(t);
			if (typeof n.id != "string" || !n.id.trim() || e.has(n.id) || typeof n.name != "string" || !n.name.trim() || typeof n.included != "boolean") throw Error("账户快照名称、唯一编号及计入范围须完整");
			return e.add(n.id), {
				id: n.id,
				name: n.name,
				type: typeof n.type == "string" ? n.type : "",
				purpose: typeof n.purpose == "string" ? n.purpose : "",
				included: n.included,
				balance: o(n.balance, `${n.name}期末余额`, !0),
				note: typeof n.note == "string" ? n.note : ""
			};
		}), o(l.cash, "现金及存款", !0) !== Te(u)) throw Error("现金及存款须与计入的账户余额合计一致");
	}
	let d;
	if (t.budget !== void 0) {
		let e = z(t.budget);
		if (n !== "month" || !["normal", "trip"].includes(String(e.mode))) throw Error("月度预算参考须注明普通月或出差月");
		let r = z(e.amounts);
		d = {
			mode: e.mode,
			amounts: Object.fromEntries(I.map((e) => [e.id, o(r[e.id], `${e.name}月预算`, !0)]))
		};
	}
	let f = {
		id: `${n}:${r}`,
		type: n,
		start: r,
		end: i,
		...n === "month" && a === 10 ? { monthStartDay: a } : {},
		savedAt: typeof t.savedAt == "string" && Number.isFinite(Date.parse(t.savedAt)) ? t.savedAt : (/* @__PURE__ */ new Date()).toISOString(),
		income: o(t.income, "本期外部收入"),
		amounts: Object.fromEntries(I.map((e) => [e.id, o(s[e.id], e.name)])),
		notes: Object.fromEntries(I.map((e) => [e.id, typeof c[e.id] == "string" ? c[e.id] : ""])),
		balances: Object.fromEntries(Object.entries(fe).map(([e, t]) => [e, o(l[e], t, !0)])),
		summary: typeof t.summary == "string" ? t.summary : "",
		...d ? { budget: d } : {},
		...u ? { accounts: u } : {},
		...n === "week" && typeof t.overallChange == "string" && t.overallChange.trim() ? { overallChange: t.overallChange } : {},
		...t.focus === void 0 ? {} : { focus: Ie(t.focus) }
	};
	if (t.expenseMonthSplit !== void 0) {
		if (n !== "week" || F(r) === F(i)) throw Error("支出月份归属仅用于跨10日账期的周复盘。");
		let e = z(t.expenseMonthSplit);
		if (Object.keys(e).some((e) => !I.some((t) => t.flow === "expense" && t.id === e))) throw Error("跨月支出分类无效。");
		f.expenseMonthSplit = Object.fromEntries(Object.entries(e).map(([e, t]) => [e, o(t, `${e}跨月归属金额`)]));
	}
	if (t.monthlyProjectPaid !== void 0) {
		if (n !== "month") throw Error("月度项目实付快照仅用于月度复盘。");
		f.monthlyProjectPaid = o(t.monthlyProjectPaid, "月度项目实付");
	}
	if (t.monthlyModules !== void 0) {
		if (n !== "month") throw Error("月度模块快照仅用于月度复盘。");
		f.monthlyModules = Re(t.monthlyModules, r, i);
	}
	if (t.monthlyModuleBaseline !== void 0) {
		if (n !== "month" || a !== 10) throw Error("月度模块对比基准仅用于10号账期月报。");
		let e = z(t.monthlyModuleBaseline), i = ke(new Date(Ae(r).getTime() - Ce)), o = Pe("month", i, 10);
		if (e.start !== o.start || e.end !== i) throw Error("月度模块基准须为紧邻的上一账期。");
		f.monthlyModuleBaseline = {
			start: o.start,
			end: i,
			modules: Re(e.modules, o.start, i)
		};
	}
	if (t.investments !== void 0) {
		let e = z(t.investments), n = /* @__PURE__ */ new Set();
		if (!Array.isArray(e.holdings)) throw Error("投资明细须为列表");
		let r = o(e.fxUsd, "美元汇率", !0), i = o(e.fxHkd, "港币汇率", !0);
		if (r <= 0 || i <= 0) throw Error("汇率须大于0");
		if (f.investments = {
			fxUsd: r,
			fxHkd: i,
			holdings: e.holdings.map((e) => {
				let t = z(e);
				if (typeof t.id != "string" || !t.id || n.has(t.id) || typeof t.name != "string" || !t.name.trim() || ![
					"A股",
					"美股",
					"港股"
				].includes(String(t.market)) || ![
					"CNY",
					"USD",
					"HKD"
				].includes(String(t.currency))) throw Error("投资账户名称、编号、市场及币种须完整且不重复");
				return n.add(t.id), {
					id: t.id,
					name: t.name,
					market: t.market,
					currency: t.currency,
					cost: o(t.cost, "投资成本", !0),
					value: o(t.value, "投资期末金额", !0),
					note: typeof t.note == "string" ? t.note : ""
				};
			})
		}, me(f.investments) !== f.balances.investments) throw Error("证券账户总资产须等于逐账户明细折人民币合计");
	}
	if (t.goals !== void 0) {
		let e = /* @__PURE__ */ new Set();
		if (!Array.isArray(t.goals)) throw Error("目标余额须为列表");
		f.goals = t.goals.map((t) => {
			let n = z(t);
			if (typeof n.id != "string" || !n.id || e.has(n.id) || typeof n.name != "string") throw Error("目标编号须完整且不重复");
			return e.add(n.id), {
				id: n.id,
				name: n.name,
				current: o(n.current, "目标余额", !0)
			};
		});
	}
	function p(e) {
		if (!Array.isArray(e)) throw Error("日期收支快照须为列表");
		let t = /* @__PURE__ */ new Set();
		return e.map((e) => {
			let n = z(e);
			if (Ae(n.date), typeof n.id != "string" || !n.id || t.has(n.id) || String(n.date) < r || String(n.date) > i) throw Error("日期收支快照重复或不属于本期");
			if (t.add(n.id), (n.flow !== "income" || n.group !== "income") && (n.flow !== "expense" || !I.some((e) => e.flow === "expense" && e.id === n.group))) throw Error("日期收支快照分类未确认");
			if (n.flow === "income" && !["salary", "otherIncome"].includes(String(n.categoryId))) throw Error("收入明细须区分工资与其他到账");
			if (typeof n.name != "string" || typeof n.categoryId != "string") throw Error("日期收支快照分类缺失");
			return {
				id: n.id,
				date: n.date,
				flow: n.flow,
				group: n.group,
				categoryId: n.categoryId,
				name: n.name,
				amount: o(n.amount, "明细金额"),
				note: typeof n.note == "string" ? n.note : ""
			};
		});
	}
	if (t.ledger !== void 0) {
		if (f.ledger = p(t.ledger), L(f.ledger.filter((e) => e.group === "income").map((e) => e.amount)) !== f.income || I.filter((e) => e.flow === "expense").some((e) => L(f.ledger.filter((t) => t.group === e.id).map((e) => e.amount)) !== f.amounts[e.id])) throw Error("复盘收支与日期明细不一致，请重新带入或改为手填");
		if (Object.entries(f.expenseMonthSplit ?? {}).some(([e, t]) => L(f.ledger.filter((t) => t.group === e && F(t.date) === F(r)).map((e) => e.amount)) !== t)) throw Error("账期归属与日期明细不一致，请重新带入或改为手填。");
	}
	if (t.incomeLedger !== void 0) {
		let e = p(t.incomeLedger);
		if (e.some((e) => e.flow !== "income") || L(e.map((e) => e.amount)) !== f.income) throw Error("本期收入与收入日期明细不一致");
		if (f.ledger && JSON.stringify(e) !== JSON.stringify(f.ledger.filter((e) => e.flow === "income"))) throw Error("两份收入快照不一致，请重新核对");
		f.ledger || (f.incomeLedger = e);
	}
	return f;
}
function Re(e, t, n) {
	let r = z(e), i = {};
	if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(r).some((e) => ![
		"accounts",
		"investments",
		"projects",
		"bills"
	].includes(e))) throw Error("月度模块快照格式无效。");
	for (let e of Object.keys(r)) {
		let a = z(r[e]);
		Ae(a.asOf);
		let o = a.asOf, s = a.savedAt;
		if (o < t || o > n || typeof s != "string" || !Number.isFinite(Date.parse(s))) throw Error("月度模块快照日期不属于该账期。");
		let c = {
			asOf: o,
			savedAt: s,
			note: typeof a.note == "string" ? a.note : ""
		}, l = {
			...Fe("week", o),
			income: 0,
			amounts: Object.fromEntries(I.map((e) => [e.id, 0])),
			balances: {
				cash: 0,
				investments: 0,
				otherAssets: 0,
				debt: 0
			}
		};
		if (e === "accounts") {
			if (!Array.isArray(a.data)) throw Error("账户快照须为列表");
			let e = L(a.data.map(z).filter((e) => e.included === !0).map((e) => Number(e.balance))), t = Le({
				...l,
				accounts: a.data,
				balances: {
					...l.balances,
					cash: e
				}
			});
			i.accounts = {
				...c,
				data: t.accounts
			};
		} else if (e === "investments") {
			let e = z(a.data);
			if (!Array.isArray(e.holdings)) throw Error("投资明细须为列表");
			let t = L(e.holdings.map(z).map((t) => Number(t.value) * Number(t.currency === "USD" ? e.fxUsd : t.currency === "HKD" ? e.fxHkd : 1))), n = Le({
				...l,
				investments: e,
				balances: {
					...l.balances,
					investments: t
				}
			});
			i.investments = {
				...c,
				data: n.investments
			};
		} else {
			let t = Ie({
				...be({
					projects: [],
					bills: [],
					assets: [],
					debts: [],
					holdings: 0
				}),
				[e]: a.data
			});
			e === "projects" ? i.projects = {
				...c,
				data: t.projects
			} : i.bills = {
				...c,
				data: t.bills
			};
		}
	}
	return i;
}
function ze(e, t) {
	return [...e.filter((e) => e.id !== t.id), t].sort((e, t) => t.end.localeCompare(e.end) || e.id.localeCompare(t.id));
}
function Be(e) {
	let t = z(e), n = Array.isArray(e) ? e : Array.isArray(t.records) ? t.records : t.type ? [t] : null;
	if (!n) throw Error("请选择周期复盘 JSON 文件");
	return n.reduce((e, t) => ze(e, Le(t)), []);
}
function Ve(e, t) {
	let n = L(I.filter((e) => e.flow === "expense").map((t) => e.amounts[t.id])), r = e.type === "week" ? C(t ?? e.focus?.projects ?? [], e.start, e.end).total : e.monthlyProjectPaid ?? 0, i = L([n, r]), a = L([
		e.balances.cash,
		e.balances.investments,
		e.balances.otherAssets
	]);
	return {
		income: e.income,
		ordinary: n,
		projectPaid: r,
		spending: i,
		surplus: L([e.income, -i]),
		assets: a,
		netWorth: L([a, -e.balances.debt]),
		days: (Ae(e.end).getTime() - Ae(e.start).getTime()) / Ce + 1
	};
}
function He(e) {
	return e.filter((e) => e.type === "week").sort((e, t) => t.end.localeCompare(e.end) || t.savedAt.localeCompare(e.savedAt))[0];
}
function Ue(e = []) {
	let t = e.filter((e) => {
		if (e.included === !1 || e.includedInPersonal === !1 || e.liquid === !1) return !1;
		let t = `${e.name} ${e.purpose}`;
		return /工资主账户|日常使用|小额支付|日常零钱/.test(t) && !/投资|证券|股票|应急|学习|旅游|旅行|父母|伴侣/.test(t);
	});
	return {
		rows: t,
		total: t.length ? L(t.map((e) => e.balance)) : null
	};
}
function We(e, t) {
	let n = Ue(e), r = Ue(t), i = n.total !== null && r.total !== null && n.rows.length === r.rows.length && n.rows.every((e) => r.rows.some((t) => t.id === e.id));
	return {
		...n,
		delta: i ? L([n.total, -r.total]) : null
	};
}
function Ge(e) {
	return (e.ledger ?? e.incomeLedger)?.filter((e) => e.flow === "income");
}
function Ke(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.filter((e) => e.type === "week")) {
		let e = n.get(t.start);
		(!e || t.savedAt > e.savedAt || t.savedAt === e.savedAt && t.end > e.end) && n.set(t.start, t);
	}
	let r = [...n.values()].sort((e, t) => e.start.localeCompare(t.start)), i = r.map((e, n) => {
		let i = Ve(e, t), a = r[n - 1], o = a ? Ve(a, t) : void 0, s = a && Me(e.start, a.start) === 7, c = s && o?.days === i.days;
		return {
			record: e,
			...i,
			comparison: a ? s ? c ? "较上周" : "天数不同" : "中间缺周" : "首次基准",
			changes: c ? {
				income: L([i.income, -o.income]),
				spending: L([i.spending, -o.spending]),
				surplus: L([i.surplus, -o.surplus])
			} : null
		};
	}), a = r.at(-1);
	if (!a) return {
		rows: i,
		month: null
	};
	let o = Pe("month", a.end, 10), s = 0, c = 0, l = !1;
	for (let e of r.filter((e) => e.end >= o.start && e.start <= o.end)) {
		let t = e.start > o.start ? e.start : o.start, n = e.end < o.end ? e.end : o.end;
		if (e.start >= o.start && e.end <= o.end) s = L([s, e.income]), c += Me(n, t) + 1;
		else {
			let r = Ge(e);
			r ? (s = L([s, ...r.filter((e) => e.date >= t && e.date <= n).map((e) => e.amount)]), c += Me(n, t) + 1) : l = !0;
		}
	}
	return {
		rows: i,
		month: {
			...o,
			income: s,
			coveredDays: c,
			days: Me(o.end, o.start) + 1,
			boundaryMissing: l
		}
	};
}
function qe(e, t, n, r = []) {
	Ae(t), Ae(n);
	let i = [];
	for (let a = t; a <= n;) {
		let t = Pe("week", a).limit, o = t < n ? t : n, s = e.filter((e) => e.date >= a && e.date <= o), c = L(s.filter((e) => e.flow === "income" && e.categoryId === "salary").map((e) => e.amount)), l = L(s.filter((e) => e.flow === "income" && e.categoryId === "otherIncome").map((e) => e.amount)), u = C(r, a, o), d = s.length + u.rows.length, f = L([...s.filter((e) => e.flow === "expense").map((e) => e.amount), u.total]), p = L([
			c,
			l,
			-f
		]), m = (Ae(o).getTime() - Ae(a).getTime()) / Ce + 1, h = i.at(-1);
		i.push({
			start: a,
			end: o,
			days: m,
			count: d,
			salary: c,
			other: l,
			spending: f,
			surplus: p,
			surplusDelta: h && h.count && d && h.days === m ? L([p, -h.surplus]) : null
		}), a = ke(new Date(Ae(o).getTime() + Ce));
	}
	return i;
}
function Je(e, t, n) {
	let r = (e) => typeof e == "number" ? R(e) : String(e || "未填写");
	return [...e.flatMap((e) => {
		let i = t.find((t) => t.id === e.id);
		if (!i) return [`新增登记：${e.name}`];
		let a = n.filter(([t]) => e[t] !== i[t]).map(([t, n]) => `${n} ${r(i[t])} → ${r(e[t])}`);
		return e.name !== i.name && a.unshift(`名称 ${i.name} → ${e.name}`), a.length ? [`${e.name}：${a.join("，")}`] : [];
	}), ...t.filter((t) => !e.some((e) => e.id === t.id)).map((e) => `${e.name}：已移出本期清单，处理状态待确认`)];
}
function Ye(e, t, n) {
	let r = Ve(e, n), i = t ? Ve(t, n) : null, a = e.focus, o = t?.focus, s = (e, t) => t === void 0 ? "无上期基准" : `较上期 ${Oe(L([e, -t]))}`, c = (t) => t ? (Ae(t).getTime() - Ae(e.end).getTime()) / Ce : null, l = (e) => L(e.map((e) => e.actualDate ? 0 : Math.max(0, L([e.target, -e.current])))), u = {
		projects: a?.checks.projects && o?.checks.projects ? Je(a.projects, o.projects, [
			["target", "目标"],
			["current", "实际"],
			["dueDate", "预算日期"],
			["actualDate", "实际日期"]
		]) : [],
		bills: a?.checks.bills && o?.checks.bills ? Je(a.bills, o.bills, [
			["amount", "登记金额"],
			["date", "提醒日期"],
			["kind", "类型"]
		]) : [],
		balance: a?.checks.balance && o?.checks.balance ? [
			...Je(a.assets, o.assets, [["amount", "补录资产"]]),
			...Je(a.debts, o.debts, [["amount", "负债余额"]]),
			...a.holdings === o.holdings ? [] : [`持仓参考市值：${s(a.holdings, o.holdings)}（不直接视为投资收益）`]
		] : []
	}, d = (a?.projects ?? []).filter((e) => !e.actualDate && e.target > e.current && c(e.dueDate) !== null && c(e.dueDate) >= 0 && c(e.dueDate) <= 30).sort((e, t) => e.dueDate.localeCompare(t.dueDate)), f = (a?.projects ?? []).filter((e) => !e.actualDate && c(e.dueDate) !== null && c(e.dueDate) < 0), p = (a?.bills ?? []).filter((e) => !_e(e, e.date)), m = p.filter((e) => c(e.date) !== null && c(e.date) >= 0 && c(e.date) <= 7).sort((e, t) => e.date.localeCompare(t.date)), h = p.filter((e) => c(e.date) !== null && c(e.date) < 0), g = (e) => a ? a.checks[e] ? o?.checks[e] ? u[e].length ? `${u[e].length} 项变化` : "登记未变" : "首次基准" : "待核对" : "未提供", _ = (e) => a ? a.checks[e] ? o?.checks[e] ? "" : "暂无已核对的上期明细，仅建立本期基准。" : "带入的登记数据尚未核对，不能据此确认本期变化。" : "本期没有这项快照，不按 0 或没有变化处理。", v = I.filter((e) => e.flow === "expense").map((n) => ({
		name: n.name,
		delta: t ? L([e.amounts[n.id], -t.amounts[n.id]]) : 0
	})).filter((e) => e.delta !== 0).sort((e, t) => Math.abs(t.delta) - Math.abs(e.delta)), y = a ? L(a.debts.map((e) => e.amount)) : null, b = (e) => e.filter(Boolean), x = [
		{
			id: "flows",
			title: "收入与支出",
			state: i ? i.days === r.days ? "本期对比" : `本期 ${r.days} 天 / 上期 ${i.days} 天` : "首次基准",
			summary: `收入 ${R(r.income)}（${s(r.income, i?.income)}）；消费 ${R(r.spending)}（${s(r.spending, i?.spending)}）；结余 ${R(r.surplus)}。`,
			details: b([
				...(Ge(e) ?? []).map((e) => `${e.date} ${e.categoryId === "salary" ? "工资到账" : "其他收入"} ${R(e.amount)}${e.note ? `：${e.note}` : ""}`),
				...v.slice(0, 2).map((e) => `${e.name} ${Oe(e.delta)}`),
				i && i.days !== r.days ? `本期 ${r.days} 天 / 上期 ${i.days} 天；日均消费 ${R(r.spending / r.days)} / ${R(i.spending / i.days)}，总额不直接代表消费强度。` : ""
			])
		},
		{
			id: "projects",
			title: "大花费项目",
			state: g("projects"),
			summary: a?.checks.projects ? `${a.projects.length} 项，资金缺口 ${R(l(a.projects))}（${s(l(a.projects), o?.checks.projects ? l(o.projects) : void 0)}）；未来 30 天 ${d.length} 项待筹资。` : _("projects"),
			details: b([
				_("projects"),
				...u.projects,
				...d.slice(0, 2).map((e) => `${e.name} · ${e.dueDate} · 缺口 ${R(Math.max(0, L([e.target, -e.current])))}`),
				f.length ? `${f.length} 项日期已过：${f.slice(0, 2).map((e) => e.name).join("、")}；需核实是否完成、取消或延期，不直接认定欠款。` : "",
				a?.projects.some((e) => !e.dueDate) ? "有项目尚未填写截止日期，暂不能判断其资金准备期限。" : "",
				a?.notes.projects ?? ""
			])
		},
		{
			id: "bills",
			title: "账单与订阅",
			state: g("bills"),
			summary: a?.checks.bills ? `${a.bills.length} 项登记，未来 7 天 ${m.length} 项到期提醒，登记金额 ${R(L(m.map((e) => e.amount)))}。` : _("bills"),
			details: b([
				_("bills"),
				...u.bills,
				...m.slice(0, 2).map((e) => `${e.name} · ${e.date} · ${R(e.amount)} · ${e.kind}`),
				h.length ? `${h.length} 项提醒日期已过，支付、续费或取消状态待核实。` : "",
				a?.bills.some((e) => !e.date) ? "有账单尚未填写提醒日期，暂未计入近期到期提醒。" : "",
				"提醒金额不是已支付消费；未登记订阅不在本次清单内。",
				a?.notes.bills ?? ""
			])
		},
		{
			id: "balance",
			title: "资产与负债",
			state: i && (i.assets !== r.assets || t?.balances.debt !== e.balances.debt) ? "余额变化" : a?.checks.balance ? g("balance") : "明细待核对",
			summary: `个人资产 ${R(r.assets)}（${s(r.assets, i?.assets)}）；负债 ${R(e.balances.debt)}（${s(e.balances.debt, t?.balances.debt)}）；净资产 ${s(r.netWorth, i?.netWorth)}。`,
			details: b([
				_("balance"),
				...u.balance,
				a?.checks.balance && y !== e.balances.debt ? `登记负债 ${R(y)} 与填写的个人负债 ${R(e.balances.debt)} 不一致，需核对遗漏或口径。` : "",
				a?.notes.balance ?? ""
			])
		}
	], S = [];
	return a?.checks.bills && m[0] && S.push(`核对 ${m[0].date} 的“${m[0].name}”提醒（${R(m[0].amount)}），确认是否需要付款、续费或处理到期事项。`), a?.checks.projects && d[0] && S.push(`“${d[0].name}”截至 ${d[0].dueDate} 尚有 ${R(Math.max(0, L([d[0].target, -d[0].current])))} 资金缺口，确定补足或调整计划。`), a?.checks.balance && y !== e.balances.debt && S.push("先核对资产负债表与本期负债合计的差异，避免遗漏借款或重复记录。"), (a?.checks.projects && f.length || a?.checks.bills && h.length) && S.push("清理已过日期的项目与提醒，确认完成、支付或延期状态；不要直接当作欠款。"), {
		highlights: x,
		actions: S
	};
}
function Xe(e, t, n) {
	let r = t.filter((t) => t.type === e.type && (e.type !== "month" || (t.monthStartDay ?? 1) === (e.monthStartDay ?? 1)) && t.end < e.start).sort((e, t) => t.end.localeCompare(e.end))[0], i = Ve(e, n), a = r ? Ve(r, n) : null, o = I.map((t) => ({
		...t,
		amount: e.amounts[t.id],
		previous: r?.amounts[t.id] ?? null,
		delta: r ? L([e.amounts[t.id], -r.amounts[t.id]]) : null,
		note: e.notes[t.id] || (e.ledger ?? []).filter((e) => e.group === t.id && e.note.trim()).map((e) => `${e.date} ${e.name} ${R(e.amount)}：${e.note}`).join("；")
	})), s = r ? Ae(e.start).getTime() - Ae(r.end).getTime() === Ce : !1, c = a ? L([i.netWorth, -a.netWorth]) : null, l = s && c !== null ? L([c, -i.surplus]) : null, u = ["投资基金填净投入，应急基金填净转入；二者不计消费。其他七项填实际净支出，不填充值或预算预留。"];
	e.ledger && u.push("收支来自保存时核对的日期明细快照，不含未标日期的月度余额；后续账本修改不自动改写本报告。");
	let d = De(e, r);
	e.accounts && u.push("账户余额按复盘时的快照比较；余额变化本身不等于消费，具体原因以本期变动说明和账单为准。账户计入范围变化须另行核对。"), u.push("预算中的应急&学习金合并展示；复盘仍区分应急净转入与学习实际消费，学习用途据备注判断。"), r ? (s || u.push("与上期之间有未覆盖日期；余额差值不等于本期变化，暂不做收支对账。"), i.days !== a.days && u.push(`本期${i.days}天，上期${a.days}天；比较总额时同时看日均支出。`)) : u.push("本期是首次基准，暂无上期变化；不会把缺失的上期当成 0。"), e.type === "month" && u.push(e.monthStartDay === 10 ? "月度账期为每月10日至下月9日；与自然月报告分别比较，10号只归新账期。" : "本报告沿用自然月口径，不与10号账期混合比较。"), e.end !== Pe(e.type, e.end, e.monthStartDay).limit && u.push("本周期尚未结束，报告是截至所选日期的阶段数据。");
	let f = Ye(e, r, n);
	e.focus && u.push("关键事项为保存时的登记快照，不与账户或净资产重复相加；项目预留及提醒金额不记为本期消费。未核对的快照不作为已确认变化。");
	let p = [];
	i.surplus < 0 && p.push(`本期收支缺口${R(-i.surplus)}，结合发薪日与集中付款核对周转资金。`), l !== null && Math.abs(l) >= .01 && p.push(`净资产与收支之间有${Oe(l)}待解释变化，核对投资涨跌、汇率、账户遗漏及口径，不能直接当作投资收益。`), p.push(...f.actions);
	let m = o.filter((e) => e.flow === "expense" && (e.delta ?? 0) > 0).sort((e, t) => t.delta - e.delta)[0];
	m && p.push(`优先复核${m.name}增加的${R(m.delta)}${m.note ? `，已记事项：${m.note}` : "，补充发生事项后再判断是否调整预算"}。`), p.length === 0 && p.push(r ? "按现有预算继续执行；下期先核对余额，再更新本期实际发生额。" : "核实本期余额和九类金额，作为下一次复盘基准。");
	let h = e.budget ? o.map((t) => ({
		...t,
		budget: e.budget.amounts[t.id],
		remaining: L([e.budget.amounts[t.id], -t.amount])
	})) : [], g = h.filter((t) => e.budget?.mode === "normal" && ["small", "daily"].includes(t.id) && t.remaining < 0);
	return g.length && p.unshift(`本月${g.map((e) => `${e.name}超过预算${R(-e.remaining)}`).join("、")}，核对实际明细，再调整下月额度或消费。`), e.budget && u.push("预算为保存时的完整月度周期额度，不按天摊分；阶段月报的剩余额度不代表最终结余。消费基金跨月使用时结合历史余额判断，不把预留重复计消费。"), e.budget?.mode === "trip" && u.push("出差预算已从补贴扣除海外开销；若实际收支按毛额录入，先拆分海外开销再核对预算，本表不据此自动判定日常超支。"), {
		previous: r,
		prior: a,
		totals: i,
		rows: o,
		highlights: f.highlights,
		accountRows: d,
		budgetRows: h,
		contiguous: s,
		netWorthDelta: c,
		unexplained: l,
		notices: u,
		actions: p.slice(0, 3)
	};
}
function Ze(e, t, n) {
	let r = Xe(e, t, n), { previous: i, prior: a, totals: o, rows: s } = r, c = (e) => e.replace(/\|/g, "／").replace(/[\r\n]+/g, " ");
	return [
		`# ${de[e.type]} · ${e.start} 至 ${e.end}`,
		i ? `对比：${i.start} 至 ${i.end}` : "本期建立首次基准。",
		"",
		...e.overallChange ? [
			"## 整体变化说明情况",
			e.overallChange,
			""
		] : [],
		`收入 ${R(o.income)} · 实际消费 ${R(o.spending)} · 收支结余 ${R(o.surplus)}`,
		...e.type === "week" ? [`复盘净消费 ${R(o.ordinary)} + 未计入账本的项目实付 ${R(o.projectPaid)}（按付款日）。`] : [],
		`期末净资产 ${R(o.netWorth)} · 较上期余额 ${Oe(r.netWorthDelta)}`,
		`日均消费 ${R(o.spending / o.days)}${a ? `；上期 ${R(a.spending / a.days)}` : ""}`,
		"",
		...e.ledger ? [
			"## 日期收支快照",
			"仅按本期日期汇总已核对的实际收支；月度未标日期金额、股票浮盈、自有账户划拨不计入。",
			"| 日期 | 收支 | 分类 | 金额 | 事项 / 用途 |",
			"|---|---|---|---:|---|",
			...e.ledger.map((e) => `| ${e.date} | ${e.flow === "income" ? "收入" : "支出"} | ${c(e.name)} | ${R(e.amount)} | ${c(e.note || "未填写")} |`),
			""
		] : [],
		...e.incomeLedger ? [
			"## 收入到账快照",
			"| 日期 | 类型 | 金额 | 事项 |",
			"|---|---|---:|---|",
			...e.incomeLedger.map((e) => `| ${e.date} | ${e.categoryId === "salary" ? "工资到账" : "其他收入"} | ${R(e.amount)} | ${c(e.note || "未填写")} |`),
			""
		] : [],
		"## 本期关键变化",
		...r.highlights.flatMap((e) => [
			`### ${e.title} · ${e.state}`,
			e.summary,
			...e.details.map((e) => `- ${c(e)}`),
			""
		]),
		"| 项目 | 本期发生额 | 上期发生额 | 变化 | 本期事项 |",
		"|---|---:|---:|---:|---|",
		...s.map((e) => `| ${e.name}${e.flow === "transfer" ? "（划拨）" : ""} | ${R(e.amount)} | ${e.previous === null ? "无基准" : R(e.previous)} | ${Oe(e.delta)} | ${c(e.note || "未填写事项")} |`),
		"",
		...e.budget ? [
			`## 月预算核对 · ${e.budget.mode === "normal" ? "普通月" : "出差月"}`,
			"| 项目 | 整月预算 | 本期金额 | 预算减本期 |",
			"|---|---:|---:|---:|",
			...r.budgetRows.map((e) => `| ${e.name} | ${R(e.budget)} | ${R(e.amount)} | ${R(e.remaining)} |`),
			""
		] : [],
		"| 期末余额 | 本期 | 上期 | 变化 |",
		"|---|---:|---:|---:|",
		...Object.entries(fe).map(([t, n]) => {
			let r = t;
			return `| ${n} | ${R(e.balances[r])} | ${i ? R(i.balances[r]) : "无基准"} | ${Oe(i ? L([e.balances[r], -i.balances[r]]) : null)} |`;
		}),
		"",
		...r.accountRows.length ? [
			"## 账户余额对比",
			"| 账户 | 本期期末 | 上期期末 | 余额变化 | 计入个人现金 | 本期说明 |",
			"|---|---:|---:|---:|---|---|",
			...r.accountRows.map((e) => `| ${c(e.name)} | ${e.current === null ? "未记录" : R(e.current)} | ${e.previous === null ? "无基准" : R(e.previous)} | ${Oe(e.delta)} | ${e.included === null ? "未记录" : e.included ? "是" : "否"} | ${c([e.status, e.note].filter(Boolean).join("；"))} |`),
			""
		] : [],
		...e.investments ? [
			"## 逐账户投资变化（人民币）",
			"余额变化包含净投入、市值和汇率变化，不直接等于投资收益。",
			"| 账户 | 本期 | 上期 | 余额变化 | 说明 |",
			"|---|---:|---:|---:|---|",
			...he(e, i).map((e) => `| ${c(e.name)} | ${e.current === null ? "未记录" : R(e.current)} | ${e.previous === null ? "无基准" : R(e.previous)} | ${Oe(e.delta)} | ${c(e.note)} |`),
			""
		] : [],
		...e.summary ? [`本期补充：${c(e.summary)}`, ""] : [],
		"## 学习用途",
		`本期学习净支出 ${R(e.amounts.learning)}；${c(s.find((e) => e.id === "learning")?.note || "未填写学习事项，暂不能判断学了什么。")}`,
		"",
		"## 下期动作",
		...r.actions.map((e) => `- ${e}`),
		"",
		"## 数据口径",
		...r.notices.map((e) => `- ${e}`),
		""
	].join("\n");
}
function Qe(e, t, n, r = 1) {
	let { start: i } = Pe(t, n, r);
	for (let a of t === "quarter" ? ["month", "week"] : ["week"]) {
		let o = e.filter((e) => e.type === a && (a !== "month" || (e.monthStartDay ?? 1) === 1) && e.start >= i && e.end <= n).sort((e, t) => e.start.localeCompare(t.start)), s = i, c = o.length > 0;
		for (let e of o) e.start !== s && (c = !1), s = ke(new Date(Ae(e.end).getTime() + Ce));
		if (!(!c || s !== ke(new Date(Ae(n).getTime() + Ce)))) return Le({
			...Fe(t, n, r),
			income: L(o.map((e) => e.income)),
			amounts: Object.fromEntries(I.map((e) => [e.id, L(o.map((t) => t.amounts[e.id]))])),
			notes: Object.fromEntries(I.map((e) => [e.id, o.filter((t) => t.notes[e.id]).map((t) => `${t.start}：${t.notes[e.id]}`).join("；")])),
			balances: o[o.length - 1].balances,
			accounts: o[o.length - 1].accounts,
			focus: o[o.length - 1].focus,
			investments: o[o.length - 1].investments,
			goals: o[o.length - 1].goals,
			...o.every((e) => e.ledger) ? { ledger: o.flatMap((e) => e.ledger) } : {},
			...!o.every((e) => e.ledger) && o.every((e) => Ge(e)) ? { incomeLedger: o.flatMap((e) => Ge(e)) } : {},
			summary: `由 ${o.length} 条无重叠、连续覆盖的${a === "week" ? "周" : "月"}记录汇总；期末余额及账户快照取最后一期，不累加。`
		});
	}
	throw Error("现有记录没有完整、连续覆盖该周期，或有跨月/跨季的周记录。请补填本周期实际汇总，不能按天摊分实际消费。");
}
//#endregion
//#region app/finance-review-focus.tsx
function $e({ focus: e, asOf: t, live: n, onChange: r, onRefresh: i, onRefreshProjects: a, onRefreshBills: o, onRefreshBalance: s, onOpen: c, onUseBalances: l, saveAction: u }) {
	let d = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100, f = e ? {
		projects: `${e.projects.length} 项 · 缺口 ${R(e.projects.reduce((e, t) => e + (t.actualDate ? 0 : Math.max(0, Math.round((t.target - t.current) * 100))), 0) / 100)}`,
		bills: `${t.slice(0, 7)} · 已缴 ${e.bills.filter((e) => _e(e, t)).length} 项 · 未标记缴费 ${e.bills.filter((e) => !_e(e, t)).length} 项`,
		balance: `补录资产 ${R(d(e.assets))} · 负债 ${R(d(e.debts))}`
	} : null, p = {
		projects: "fundBuckets",
		bills: "reminders",
		balance: "balance"
	}, m = (t, n, i, a) => {
		e && r({
			...e,
			[n]: e[n].map((e) => e.id === i ? {
				...e,
				...a
			} : e),
			checks: {
				...e.checks,
				[t]: !1
			}
		});
	}, h = (e) => e.trim() === "" ? NaN : Number(e), g = (e, t, n, r, i) => /* @__PURE__ */ (0, b.jsx)("input", {
		"aria-label": `${n.name}复盘${r}`,
		type: "number",
		min: "0",
		step: "0.01",
		required: !0,
		value: Number.isFinite(i) ? i : "",
		onChange: (i) => m(e, t, n.id, { [r === "目标" ? "target" : r === "实际" ? "current" : "amount"]: h(i.target.value) })
	});
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "review-focus-entry",
		"aria-label": "关键事项核对",
		children: [/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "review-toolbar",
			children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "关键事项核对" }), /* @__PURE__ */ (0, b.jsx)("button", {
				type: "button",
				className: "secondary-button",
				onClick: i,
				children: "刷新关键事项"
			})]
		}), e ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("p", {
			className: "review-caption",
			children: [n ? "当前模块实时联动；有变化的项目会重新标记为待核对，已填说明保留。" : "历史／修订快照，不自动替换为当前模块数据。", "登记金额不计入本期消费。"]
		}), Object.keys(ge).map((n) => /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "review-focus-check",
			"data-review-module": n,
			children: [/* @__PURE__ */ (0, b.jsxs)("details", { children: [
				/* @__PURE__ */ (0, b.jsxs)("summary", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: ge[n] }), /* @__PURE__ */ (0, b.jsx)("span", { children: f[n] })] }),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, b.jsxs)("table", {
						className: "review-table",
						children: [
							n === "projects" && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "目标" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "实际" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "预算日期" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "实际日期（付款）" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "已计入支出账本" })
							] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.projects.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: g(n, "projects", e, "目标", e.target) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: g(n, "projects", e, "实际", e.current) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}复盘预算日期`,
									value: e.dueDate,
									onChange: (t) => m(n, "projects", e.id, { dueDate: t.target.value })
								}) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}复盘实际日期`,
									value: e.actualDate ?? "",
									onChange: (t) => m(n, "projects", e.id, { actualDate: t.target.value })
								}) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
									type: "checkbox",
									"aria-label": `${e.name}复盘已计入支出账本`,
									checked: !!e.includedInLedger,
									onChange: (t) => m(n, "projects", e.id, { includedInLedger: t.target.checked })
								}) })
							] }, e.id)) })] }),
							n === "bills" && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", { children: "账单 / 订阅" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "登记金额" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "提醒日期" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "类型" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "本月实缴日期" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "是否缴费" })
							] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.bills.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: g(n, "bills", e, "金额", e.amount) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}复盘提醒日期`,
									value: e.date,
									onChange: (t) => m(n, "bills", e.id, { date: t.target.value })
								}) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: e.kind }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}本月实缴日期`,
									min: t.slice(0, 7) + "-01",
									max: t,
									value: e.payments?.[t.slice(0, 7)] ?? "",
									onChange: (r) => {
										let i = r.currentTarget;
										if (!i.validity.valid) {
											i.reportValidity();
											return;
										}
										m(n, "bills", e.id, ye(e, t, !!i.value || _e(e, t), i.value));
									}
								}) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsxs)("label", {
									style: { whiteSpace: "nowrap" },
									children: [/* @__PURE__ */ (0, b.jsx)("input", {
										type: "checkbox",
										"aria-label": `${e.name}是否缴费`,
										checked: _e(e, t),
										onChange: (r) => m(n, "bills", e.id, ye(e, t, r.target.checked))
									}), _e(e, t) ? "已缴" : "未标记"]
								}) })
							] }, e.id)) })] }),
							n === "balance" && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", { children: "明细" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "口径" })
							] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [
								e.assets.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: g(n, "assets", e, "金额", e.amount) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: "补录资产" })
								] }, `asset:${e.id}`)),
								e.debts.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: g(n, "debts", e, "金额", e.amount) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: "负债余额" })
								] }, `debt:${e.id}`)),
								/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: "投资持仓" }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.holdings) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: "参考市值，不含未登记的证券现金" })
								] })
							] })] })
						]
					})
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "data-actions",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							className: "secondary-button",
							onClick: () => c(p[n]),
							children: ["前往", ge[n]]
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: {
								projects: a,
								bills: o,
								balance: s
							}[n],
							children: "刷新关键事项"
						}),
						n === "balance" && /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: l,
							children: "带入补录资产与负债合计"
						})
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: [ge[n], "变化说明（可选）"] }), /* @__PURE__ */ (0, b.jsx)("input", {
						type: "text",
						value: e.notes[n] ?? "",
						onChange: (t) => r({
							...e,
							notes: {
								...e.notes,
								[n]: t.target.value
							}
						})
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "data-actions",
					children: u?.(n)
				})
			] }), /* @__PURE__ */ (0, b.jsxs)("label", {
				className: "review-focus-confirm",
				children: [/* @__PURE__ */ (0, b.jsx)("input", {
					type: "checkbox",
					"aria-label": `${ge[n]}已核对`,
					checked: e.checks[n],
					onChange: (t) => r({
						...e,
						checks: {
							...e.checks,
							[n]: t.target.checked
						}
					})
				}), e.checks[n] ? "已核对" : "待核对"]
			})]
		}, n))] }) : /* @__PURE__ */ (0, b.jsx)("p", {
			className: "review-caption",
			children: "本期尚无项目、账单及资产负债明细快照。"
		})]
	});
}
//#endregion
//#region app/review-investments.tsx
function et({ value: e, onChange: t, confirmed: n, onConfirm: r, onOpen: i, saveAction: a }) {
	let o = (e) => e.trim() === "" ? NaN : Number(e);
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "review-accounts",
		"aria-label": "逐账户投资核对",
		"data-review-module": "investments",
		children: [/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "review-toolbar",
			children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "投资账户 · 期末明细" }), /* @__PURE__ */ (0, b.jsx)("button", {
				type: "button",
				className: "secondary-button",
				onClick: i,
				children: "前往投资管理"
			})]
		}), e ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "review-fields",
				children: ["fxUsd", "fxHkd"].map((n) => /* @__PURE__ */ (0, b.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: n === "fxUsd" ? "美元兑人民币" : "港币兑人民币" }), /* @__PURE__ */ (0, b.jsx)("input", {
						"aria-label": `复盘${n === "fxUsd" ? "美元" : "港币"}汇率`,
						type: "number",
						step: "0.01",
						min: "0.01",
						required: !0,
						value: Number.isFinite(e[n]) ? e[n] : "",
						onChange: (r) => t({
							...e,
							[n]: o(r.target.value)
						})
					})]
				}, n))
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", { children: "账户 / 市场" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "币种" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "成本" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "期末金额" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "折人民币" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "变化说明" })
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.holdings.map((n) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsxs)("th", { children: [n.name, /* @__PURE__ */ (0, b.jsx)("small", { children: n.market })] }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: n.currency }),
						["cost", "value"].map((r) => /* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
							type: "number",
							required: !0,
							min: "0",
							step: "0.01",
							"aria-label": `${n.name}复盘${r === "cost" ? "成本" : "期末金额"}`,
							value: Number.isFinite(n[r]) ? n[r] : "",
							onChange: (i) => t({
								...e,
								holdings: e.holdings.map((e) => e.id === n.id ? {
									...e,
									[r]: o(i.target.value)
								} : e)
							})
						}) }, r)),
						/* @__PURE__ */ (0, b.jsx)("td", { children: Number.isFinite(pe(n, e)) ? R(pe(n, e)) : "待补" }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
							"aria-label": `${n.name}投资变化说明`,
							value: n.note ?? "",
							onChange: (r) => t({
								...e,
								holdings: e.holdings.map((e) => e.id === n.id ? {
									...e,
									note: r.target.value
								} : e)
							})
						}) })
					] }, n.id)) })]
				})
			}),
			/* @__PURE__ */ (0, b.jsxs)("p", { children: [
				"证券合计：",
				Number.isFinite(me(e)) ? R(me(e)) : "待补",
				" · 原币金额，证券现金如已含在账户总额中不再另计。"
			] }),
			/* @__PURE__ */ (0, b.jsxs)("label", {
				className: "review-ledger-confirm",
				children: [/* @__PURE__ */ (0, b.jsx)("input", {
					type: "checkbox",
					checked: n,
					onChange: (e) => r(e.target.checked)
				}), "已核对所有投资账户及汇率"]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "data-actions",
				children: a
			})
		] }) : /* @__PURE__ */ (0, b.jsx)("p", { children: "旧报告未保存投资明细，需重新带入当前模块后核对。" })]
	});
}
function tt({ current: e, previous: t }) {
	let n = he(e, t);
	return n.length ? /* @__PURE__ */ (0, b.jsxs)("details", {
		className: "review-method",
		open: !0,
		children: [
			/* @__PURE__ */ (0, b.jsx)("summary", { children: "逐账户投资变化 · 人民币" }),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", { children: "账户" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "本期" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "上期" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "余额变化" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "说明" })
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: n.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: e.current === null ? "未记录" : R(e.current) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: e.previous === null ? "无基准" : R(e.previous) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: e.delta === null ? "无基准" : R(e.delta) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: e.note || "未填写" })
					] }, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "review-caption",
				children: "余额变化包含净投入及市值、汇率变化，不直接等于投资收益。"
			})
		]
	}) : null;
}
//#endregion
//#region app/use-finance-today.ts
function nt() {
	let [e, t] = (0, _.useState)(() => je());
	return (0, _.useEffect)(() => {
		let e = () => t(je()), n = window.setInterval(e, 6e4);
		return window.addEventListener("focus", e), document.addEventListener("visibilitychange", e), () => {
			window.clearInterval(n), window.removeEventListener("focus", e), document.removeEventListener("visibilitychange", e);
		};
	}, []), e;
}
//#endregion
//#region app/dated-ledger-model.ts
var rt = [
	"rent",
	"parents",
	"learning",
	"travel",
	"partner",
	"small",
	"daily"
], it = (e) => Math.round(e * 100), B = (e) => e.reduce((e, t) => e + it(t), 0) / 100;
function at(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw Error("日期收支明细须为列表");
	let t = /* @__PURE__ */ new Set();
	return e.map((e) => {
		let n = e;
		if (!n || typeof n.id != "string" || !n.id || t.has(n.id)) throw Error("日期收支编号重复或缺失");
		if (t.add(n.id), typeof n.date != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(n.date) || !Number.isFinite(Date.parse(`${n.date}T00:00:00Z`)) || (/* @__PURE__ */ new Date(`${n.date}T00:00:00Z`)).toISOString().slice(0, 10) !== n.date) throw Error("请填写有效的收支日期");
		if (!["income", "expense"].includes(String(n.flow)) || typeof n.categoryId != "string" || !n.categoryId) throw Error("收支类型或分类缺失");
		if (n.flow === "income" && !["salary", "otherIncome"].includes(n.categoryId)) throw Error("收入仅记录工资或其他实际到账，不含股票浮盈");
		if (typeof n.amount != "number" || !Number.isFinite(n.amount) || Math.abs(n.amount) > 0xe8d4a51000 || it(n.amount) === 0) throw Error("金额须为有效非零数，退款填负数");
		return {
			id: n.id,
			date: n.date,
			flow: n.flow,
			categoryId: n.categoryId,
			amount: it(n.amount) / 100,
			note: typeof n.note == "string" ? n.note : ""
		};
	});
}
function ot(e, t, n) {
	if (t === "income") return n === "salary" ? e.salary : e.otherIncome;
	let r = e.budgets.find((e) => e.id === n);
	if (!r) throw Error("支出分类已不存在，请重新选择");
	return r.actual;
}
function st(e, t, n, r) {
	return B([ot(e, n, r), ...t.filter((t) => t.date.startsWith(e.id + "-") && t.flow === n && t.categoryId === r).map((e) => -e.amount)]);
}
function ct(e, t, n, r, i = "new", a) {
	let o = n ? at([n])[0] : null, s = r ? t.find((e) => e.id === r) : void 0;
	if (r && !s) throw Error("原明细已不存在，请刷新后重试");
	if (o && t.some((e) => e.id === o.id && e.id !== r)) throw Error("收支编号已存在");
	if (!o && !s) throw Error("请选择收支明细");
	for (let t of [o, s]) {
		if (!t) continue;
		let n = e.find((e) => e.id === t.date.slice(0, 7));
		if (!n) throw Error("请先添加该日期所属的月份");
		ot(n, t.flow, t.categoryId);
	}
	if (o && !s && i === "allocate") {
		let n = st(e.find((e) => e.id === o.date.slice(0, 7)), t, o.flow, o.categoryId);
		if (Math.sign(n) !== Math.sign(o.amount) || Math.abs(it(o.amount)) > Math.abs(it(n))) throw Error("补录金额超出该分类未标日期金额；新发生的收支请选择新增实际");
	}
	let c = [...s ? [{
		...s,
		amount: -s.amount
	}] : [], ...o && (s || i === "new") ? [o] : []];
	return {
		records: e.map((e) => {
			let t = c.filter((t) => t.date.slice(0, 7) === e.id);
			return {
				...e,
				salary: B([e.salary, ...t.filter((e) => e.flow === "income" && e.categoryId === "salary").map((e) => e.amount)]),
				otherIncome: B([e.otherIncome, ...t.filter((e) => e.flow === "income" && e.categoryId === "otherIncome").map((e) => e.amount)]),
				budgets: e.budgets.map((n) => ({
					...n,
					actual: B([n.actual, ...t.filter((e) => e.flow === "expense" && e.categoryId === n.id).map((e) => e.amount)]),
					...o?.flow === "expense" && o.date.slice(0, 7) === e.id && o.categoryId === n.id && a ? { group: a } : {}
				}))
			};
		}),
		entries: [...t.filter((e) => e.id !== r), ...o ? [o] : []].sort((e, t) => e.date.localeCompare(t.date) || e.id.localeCompare(t.id))
	};
}
function lt(e, t, n) {
	let r = new Set(n.filter((e) => e.flow === "income" && e.categoryId === "salary").map((e) => e.date.slice(0, 7)));
	return e.map((e) => r.has(e.id) ? {
		...e,
		salary: t.find((t) => t.id === e.id)?.salary ?? e.salary
	} : e);
}
function ut(e, t, n, r) {
	let i = t.filter((e) => e.date >= n && e.date <= r).map((t) => {
		let n = e.find((e) => e.id === t.date.slice(0, 7))?.budgets.find((e) => e.id === t.categoryId), r = n?.group;
		return {
			...t,
			name: t.flow === "income" ? t.categoryId === "salary" ? "工资到账" : "其他到账" : n?.name ?? "分类缺失",
			group: t.flow === "income" ? "income" : rt.includes(r) ? r : "unassigned"
		};
	});
	return {
		rows: i,
		undated: e.filter((e) => e.id >= n.slice(0, 7) && e.id <= r.slice(0, 7)).flatMap((e) => [
			{
				flow: "income",
				id: "salary",
				name: "工资"
			},
			{
				flow: "income",
				id: "otherIncome",
				name: "其他收入"
			},
			...e.budgets.map((e) => ({
				flow: "expense",
				id: e.id,
				name: e.name
			}))
		].map((n) => ({
			month: e.id,
			name: n.name,
			amount: st(e, t, n.flow, n.id)
		})).filter((e) => e.amount !== 0)),
		unassigned: i.filter((e) => e.group === "unassigned"),
		income: B(i.filter((e) => e.group === "income").map((e) => e.amount)),
		spending: B(i.filter((e) => e.flow === "expense").map((e) => e.amount))
	};
}
function dt(e, t) {
	if (t.some((e) => e.group === "unassigned")) throw Error("请先在支出模块确认明细的分类归属");
	let n = { ...e.amounts };
	for (let e of rt) n[e] = B(t.filter((t) => t.group === e).map((e) => e.amount));
	return {
		...e,
		income: B(t.filter((e) => e.group === "income").map((e) => e.amount)),
		amounts: n,
		expenseMonthSplit: void 0,
		ledger: t.map((e) => ({ ...e })),
		incomeLedger: void 0
	};
}
function ft(e, t) {
	let n = t.filter((e) => e.flow === "income").map((e) => ({ ...e }));
	return {
		...e,
		income: B(n.map((e) => e.amount)),
		incomeLedger: n
	};
}
//#endregion
//#region app/spending-detail-model.ts
var pt = [
	{
		id: "rent",
		name: "房租"
	},
	{
		id: "parents",
		name: "家用"
	},
	{
		id: "learning",
		name: "应急&学习金 · 学习"
	},
	{
		id: "travel",
		name: "旅游基金"
	},
	{
		id: "partner",
		name: "伴侣基金"
	},
	{
		id: "small",
		name: "小额支付"
	},
	{
		id: "daily",
		name: "日常使用"
	}
];
function mt(e) {
	return pt.some((t) => t.id === e.group) ? e.group : "unassigned";
}
var V = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function H(e) {
	let t = e.filter((e) => mt(e) === "learning" && e.actual !== 0);
	return {
		rows: t,
		total: V(t.map((e) => e.actual)),
		unassigned: V(e.filter((e) => mt(e) === "unassigned").map((e) => e.actual)),
		missingNotes: t.filter((e) => !e.note?.trim()).length
	};
}
var U = [
	{
		id: "lunch-dinner",
		name: "午餐与晚餐",
		group: "daily"
	},
	{
		id: "social-meals",
		name: "聚餐与外卖",
		group: "daily"
	},
	{
		id: "goods",
		name: "衣物与日用品",
		group: "daily"
	},
	{
		id: "phone-subscriptions",
		name: "通讯与非学习订阅",
		group: "daily"
	},
	{
		id: "sports",
		name: "运动与娱乐",
		group: "daily"
	},
	{
		id: "health",
		name: "医疗与个护",
		group: "daily"
	},
	{
		id: "gifts",
		name: "人情与其他日常",
		group: "daily"
	},
	{
		id: "courses",
		name: "学习课程与培训",
		group: "learning"
	},
	{
		id: "books",
		name: "学习书籍与资料",
		group: "learning"
	},
	{
		id: "tools",
		name: "学习工具与订阅",
		group: "learning"
	},
	{
		id: "small-wallet",
		name: "早餐地铁零食汇总",
		group: "small"
	}
];
function ht(e) {
	let t = U.filter((t) => !e.some((e) => e.id === `detail-${t.id}` || e.name.trim() === t.name));
	return [...e, ...t.map((e) => ({
		...e,
		id: `detail-${e.id}`,
		plan: 0,
		actual: 0,
		required: !1,
		fixed: !1,
		note: ""
	}))];
}
function gt(e) {
	return e.map((e) => ({
		...e,
		actual: 0,
		note: ""
	}));
}
//#endregion
//#region app/dated-ledger-editor.tsx
function _t({ flow: e, month: t, entries: n, onSave: r, onDelete: i, embedded: a = !1, range: o, onDirtyChange: s }) {
	let c = nt(), l = e === "income" ? "收入" : "支出", u = e === "income" ? [{
		id: "salary",
		name: "工资到账"
	}, {
		id: "otherIncome",
		name: "其他到账"
	}] : t.budgets.filter((e) => !e.reviewPeriod);
	function d(e) {
		let n = t.budgets.find((t) => t.id === e);
		return n ? mt(n) : "unassigned";
	}
	let [f, p] = (0, _.useState)(), [m, h] = (0, _.useState)(o ? o.end.startsWith(t.id) ? o.end : o.start.startsWith(t.id) ? o.start : `${t.id}-01` : c.startsWith(t.id) ? c : ""), [g, v] = (0, _.useState)(u[0]?.id ?? ""), [y, x] = (0, _.useState)(() => d(u[0]?.id ?? "")), [S, ee] = (0, _.useState)(""), [C, te] = (0, _.useState)(""), [w, T] = (0, _.useState)(() => u[0] && st(t, n, e, u[0].id) > 0 ? "allocate" : "new"), [E, ne] = (0, _.useState)(""), [D, O] = (0, _.useState)(), re = n.filter((n) => n.flow === e && n.date.startsWith(t.id + "-") && (!o || n.date >= o.start && n.date <= o.end)), ie = u.find((e) => e.id === g), k = ie ? st(t, n, e, g) : 0, ae = new Date(Date.UTC(Number(t.id.slice(0, 4)), Number(t.id.slice(5)), 0)).toISOString().slice(0, 10), A = o && o.start > `${t.id}-01` ? o.start : `${t.id}-01`, j = [
		ae,
		c,
		...o ? [o.end] : []
	].sort()[0], M = a ? "div" : "form";
	function oe() {
		p(void 0), ee(""), te(""), s?.(!1);
	}
	function se() {
		try {
			if (!m || m.slice(0, 7) !== t.id || m > c) throw Error("实际收支日期须在所选月份内且不晚于今天");
			if (o && (m < o.start || m > o.end)) throw Error("到账日期须在本次复盘范围内");
			if (S.trim() === "" || !Number.isFinite(Number(S)) || !Number.isInteger(Number((Number(S) * 100).toFixed(6)))) throw Error("请填写最多两位小数的有效金额");
			if (!ie) throw Error("请选择分类");
			if (e === "expense" && y === "unassigned") throw Error("请选择分类归属，便于复盘汇总");
			r({
				id: f ?? crypto.randomUUID(),
				date: m,
				flow: e,
				categoryId: g,
				amount: Number(S),
				note: C
			}, f, w, e === "expense" ? y : void 0), ne(f ? "明细已保存，月度实际已同步。" : w === "allocate" ? "日期已补录，月度实际总额未增加。" : "明细已保存，月度实际已增加。记得保存到云端以供其他电脑读取。"), oe();
		} catch (e) {
			ne(e instanceof Error ? e.message : "保存失败");
		}
	}
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "dated-ledger",
		"aria-label": `${l}日期明细`,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "review-toolbar",
				children: [/* @__PURE__ */ (0, b.jsxs)("h3", { children: [l, "日期明细"] }), /* @__PURE__ */ (0, b.jsxs)("span", { children: [
					t.id,
					" · ",
					re.length,
					" 笔"
				] })]
			}),
			/* @__PURE__ */ (0, b.jsxs)(M, {
				onSubmit: a ? void 0 : (e) => {
					e.preventDefault(), se();
				},
				onKeyDown: a ? (e) => {
					e.key === "Enter" && e.target.tagName === "INPUT" && (e.preventDefault(), se());
				} : void 0,
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "dated-entry-fields",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "日期" }), /* @__PURE__ */ (0, b.jsx)("input", {
								type: "date",
								required: !a,
								"aria-label": `${l}日期`,
								min: A,
								max: j,
								value: m,
								onInput: (e) => h(e.currentTarget.value)
							})]
						}),
						/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "分类" }), /* @__PURE__ */ (0, b.jsx)("select", {
								"aria-label": `${l}分类`,
								value: g,
								onChange: (r) => {
									v(r.target.value), x(d(r.target.value)), T(st(t, n, e, r.target.value) > 0 ? "allocate" : "new");
								},
								children: u.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
									value: e.id,
									children: e.name
								}, e.id))
							})]
						}),
						e === "expense" && /* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "分类归属" }), /* @__PURE__ */ (0, b.jsxs)("select", {
								"aria-label": "日期支出分类归属",
								value: y,
								onChange: (e) => x(e.target.value),
								children: [/* @__PURE__ */ (0, b.jsx)("option", {
									value: "unassigned",
									children: "待确认"
								}), pt.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
									value: e.id,
									children: e.name
								}, e.id))]
							})]
						}),
						/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "金额（退款为负）" }), /* @__PURE__ */ (0, b.jsx)("input", {
								type: "number",
								step: "0.01",
								required: !a,
								"aria-label": `${l}明细金额`,
								value: S,
								onChange: (e) => {
									ee(e.target.value), s?.(!!(e.target.value || C || f));
								}
							})]
						}),
						/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "记账口径" }), /* @__PURE__ */ (0, b.jsx)("select", {
								"aria-label": `${l}记账口径`,
								value: f ? "new" : w,
								disabled: !!f,
								onChange: (e) => T(e.target.value),
								children: f ? /* @__PURE__ */ (0, b.jsx)("option", {
									value: "new",
									children: "修改已有实际"
								}) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("option", {
									value: "allocate",
									children: "补录日期 · 总额不变"
								}), /* @__PURE__ */ (0, b.jsx)("option", {
									value: "new",
									children: "新增实际 · 计入总额"
								})] })
							})]
						}),
						/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field dated-note",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "事项 / 用途" }), /* @__PURE__ */ (0, b.jsx)("input", {
								type: "text",
								"aria-label": `${l}明细事项`,
								value: C,
								onChange: (e) => {
									te(e.target.value), s?.(!!(e.target.value || S || f));
								}
							})]
						})
					]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "review-toolbar",
					children: [/* @__PURE__ */ (0, b.jsxs)("span", {
						className: "review-caption",
						children: [
							"本月该分类未标日期：",
							R(k),
							e === "income" ? " · 未确认到账的工资规划不进入复盘" : " · 不含自有账户互转、预留及还款本金"
						]
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "data-actions",
						children: [/* @__PURE__ */ (0, b.jsx)("button", {
							className: "primary-button",
							type: a ? "button" : "submit",
							onClick: a ? se : void 0,
							children: f ? "保存修改" : a ? "保存收入" : "保存明细"
						}), (f || a && (S || C)) && /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: oe,
							children: "取消修改"
						})]
					})]
				})]
			}),
			E && /* @__PURE__ */ (0, b.jsx)("p", {
				role: "status",
				className: "review-status",
				children: E
			}),
			/* @__PURE__ */ (0, b.jsxs)("details", {
				open: re.length > 0,
				children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
					"已登记明细 · ",
					re.length,
					" 笔"
				] }), re.length > 0 ? /* @__PURE__ */ (0, b.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, b.jsxs)("table", {
						className: "review-table",
						children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", { children: "日期" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "分类" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "事项 / 用途" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
						] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: re.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.date }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: u.find((t) => t.id === e.categoryId)?.name ?? "分类缺失" }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.amount) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.note || "未填写" }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("div", {
								className: "data-actions",
								children: D === e.id ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
									/* @__PURE__ */ (0, b.jsx)("span", { children: "同时扣减月度实际？" }),
									/* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "danger-button",
										onClick: () => {
											try {
												i(e.id), O(void 0), f === e.id && oe(), ne("已删除，月度实际已同步扣减。");
											} catch (e) {
												ne(String(e));
											}
										},
										children: "确认删除"
									}),
									/* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => O(void 0),
										children: "取消"
									})
								] }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("button", {
									type: "button",
									className: "secondary-button",
									onClick: () => {
										p(e.id), h(e.date), v(e.categoryId), ee(String(e.amount)), te(e.note), x(d(e.categoryId)), ne(""), s?.(!0);
									},
									children: "修改"
								}), /* @__PURE__ */ (0, b.jsx)("button", {
									type: "button",
									className: "danger-button",
									onClick: () => O(e.id),
									children: "删除"
								})] })
							}) })
						] }, e.id)) })]
					})
				}) : /* @__PURE__ */ (0, b.jsxs)("p", {
					className: "review-caption",
					children: [
						"暂无带日期的",
						l,
						"。原月度金额保留，尚未计入任何周复盘。"
					]
				})]
			})
		]
	});
}
//#endregion
//#region app/review-ledger-sync.ts
var vt = {
	rent: "房租",
	parents: "家用",
	learning: "学习支出",
	travel: "旅游基金",
	partner: "伴侣基金",
	small: "小额支付",
	daily: "日常使用"
}, yt = (e) => Math.round(e * 100);
function bt(e, t) {
	return Object.entries(vt).map(([n, r]) => {
		let i = n, a = t.filter((t) => t.group === i && t.date >= e.start && t.date <= e.end), o = a.filter((t) => F(t.date) === F(e.start)).reduce((e, t) => e + yt(t.amount), 0) / 100, s = a.filter((t) => F(t.date) !== F(e.start)).reduce((e, t) => e + yt(t.amount), 0) / 100, c = e.amounts[i], l = e.expenseMonthSplit?.[i] ?? (c !== null && yt(c) === yt(o) + yt(s) ? o : void 0);
		return {
			group: i,
			name: r,
			first: l,
			last: c !== null && l !== void 0 ? (yt(c) - yt(l)) / 100 : void 0,
			firstDated: o,
			lastDated: s
		};
	});
}
function xt(e, t, n) {
	if (n.type !== "week") throw Error("仅周复盘可回写账本，月度和季度报告不重复入账。");
	let r = t.filter((e) => e.date >= n.start && e.date <= n.end);
	if (r.filter((e) => e.flow === "income").reduce((e, t) => e + yt(t.amount), 0) !== yt(n.income)) throw Error("收入合计与到账明细不一致，请先在复盘中补齐工资和其他收入的日期。");
	let i = r.filter((e) => e.flow === "expense").map((t) => {
		let n = e.find((e) => e.id === t.date.slice(0, 7))?.budgets.find((e) => e.id === t.categoryId);
		if (!n?.group || !(n.group in vt)) throw Error("本周日期支出有待归类项目，请先确认所属大类。");
		return {
			...t,
			group: n.group
		};
	}), a = F(n.start), o = F(n.end), s = a !== o, c = bt(n, i);
	if (s && c.some((e) => e.first === void 0)) throw Error(`本周跨10日账期，请在“跨账期支出归属”填写 ${c.filter((e) => e.first === void 0).map((e) => e.name).join("、")} 在10日之前的金额；没有填 0。其余金额计入新账期，无需逐笔补日期。`);
	let l = [...new Set([
		a,
		o,
		...i.map((e) => e.date.slice(0, 7))
	])].flatMap((e) => c.map((t) => {
		let r = s ? e === a ? t.first : e === o ? t.last : 0 : e === o ? n.amounts[t.group] : 0, c = i.filter((n) => n.group === t.group && n.date.startsWith(e + "-")).reduce((e, t) => e + yt(t.amount), 0);
		return {
			group: t.group,
			name: t.name,
			month: e,
			amount: (yt(r) - c) / 100
		};
	}));
	for (let t of l.filter((e) => e.amount !== 0)) if (!e.some((e) => e.id === t.month)) throw Error(`请先在账本中添加 ${t.month} 月份；本次输入未清空。`);
	if (!e.some((e) => e.id === o)) throw Error(`请先在账本中添加支出账期 ${o}。`);
	if (e.flatMap((e) => e.budgets).some((e) => e.reviewPeriod && e.reviewPeriod.id !== n.id && e.reviewPeriod.start <= n.end && e.reviewPeriod.end >= n.start)) throw Error("已有重叠期间的复盘汇总，请先核对，避免重复计账。");
	return e.map((e) => ({
		...e,
		budgets: [...e.budgets.filter((e) => e.reviewPeriod?.id !== n.id), ...l.filter((t) => t.month === e.id && t.amount !== 0).map((e) => ({
			id: `review-${n.id}-${e.group}`,
			name: `${e.name} · 周复盘汇总`,
			group: e.group,
			plan: 0,
			actual: e.amount,
			required: !1,
			fixed: !1,
			note: n.notes[e.group] || "与本周已标日期支出核对后的差额",
			reviewPeriod: {
				id: n.id,
				start: n.start,
				end: n.end
			}
		}))]
	}));
}
//#endregion
//#region app/goal-sync-model.ts
function St(e) {
	let t = e.name.toLowerCase();
	return /旅游|旅行/.test(t) ? "travel" : /学习|教育|成长/.test(t) ? "learning" : /父母|爸妈|孝敬/.test(t) ? "parent" : /伴侣|情侣|共同/.test(t) ? "partner" : /应急|紧急/.test(t) ? "emergency" : "other";
}
function Ct(e, t, n) {
	let r = St(e), i = t.find((e) => St(e) === r)?.id === e.id;
	if (r === "parent" && i) return {
		mode: "parents",
		accounts: [],
		label: "累计已给家用"
	};
	if (i && [
		"travel",
		"learning",
		"emergency"
	].includes(r)) {
		let e = n.filter((e) => {
			let t = `${e.name} ${e.type} ${e.purpose}`;
			return /投资|股票|A股|美股|港股|证券/i.test(t) ? !1 : /应急|紧急/.test(t) ? r === "emergency" : /旅游|旅行/.test(t) ? r === "travel" : /学习|教育|成长/.test(t) && r === "learning";
		});
		return e.length ? {
			mode: "accounts",
			accounts: e,
			label: e.map((e) => e.name).join("、")
		} : {
			mode: "manual",
			accounts: [],
			label: "未关联账户，保留原金额"
		};
	}
	return {
		mode: "manual",
		accounts: [],
		label: r === "partner" ? "手填当前金额" : "手填"
	};
}
function wt(e, t) {
	return e.map((n) => {
		let r = Ct(n, e, t);
		if (r.mode !== "accounts") return n;
		let i = r.accounts.filter((e) => e.includedInPersonal !== !1).reduce((e, t) => e + Math.round(t.balance * 100), 0) / 100;
		if (!Number.isFinite(i) || i < 0) throw Error("目标关联账户余额无效，请先核对账户。");
		return {
			...n,
			current: i
		};
	});
}
function Tt(e, t, n) {
	return wt(e.map((r) => Ct(r, e, n).mode === "manual" ? {
		...r,
		current: t.find((e) => e.id === r.id)?.current ?? r.current
	} : r), n);
}
function Et(e, t, n) {
	if (!/^week:\d{4}-\d{2}-\d{2}$/.test(t) || !Number.isFinite(n)) throw Error("家用复盘金额或周期无效。");
	let r = e.find((e) => St(e) === "parent");
	if (!r) return e;
	let i = r.parentReviewAmounts?.[t] ?? 0, a = (Math.round(r.current * 100) + Math.round(n * 100) - Math.round(i * 100)) / 100;
	if (a < 0) throw Error("家用退款或修订超过已有累计金额，请核对父母累计金额。");
	return e.map((e) => e.id === r.id ? {
		...e,
		current: a,
		parentReviewAmounts: {
			...e.parentReviewAmounts,
			[t]: Math.round(n * 100) / 100
		}
	} : e);
}
function Dt(e) {
	if (e !== void 0) {
		if (!e || typeof e != "object" || Array.isArray(e)) throw Error("父母家用累计记录无效。");
		return Object.fromEntries(Object.entries(e).map(([e, t]) => {
			if (!/^week:\d{4}-\d{2}-\d{2}$/.test(e) || typeof t != "number" || !Number.isFinite(t) || Math.abs(t) > 0xe8d4a51000) throw Error("父母家用累计记录无效。");
			return [e, Math.round(t * 100) / 100];
		}));
	}
}
//#endregion
//#region app/review-module-sync.ts
var Ot = {
	income: "收入",
	spending: "支出",
	accounts: "账户余额",
	investments: "投资账户",
	projects: "大花费项目",
	bills: "账单与订阅",
	balance: "资产负债",
	goals: "目标余额"
}, kt = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
function At(e, t) {
	let n = e.focus ?? be({
		projects: [],
		bills: [],
		assets: [],
		debts: [],
		holdings: 0
	}), r = {
		...e,
		...t,
		notes: {
			...e.notes,
			...t.notes
		},
		focus: t.focus ? {
			...n,
			...t.focus,
			checks: {
				...n.checks,
				...t.focus.checks
			},
			notes: {
				...n.notes,
				...t.focus.notes
			}
		} : e.focus
	};
	return r.balances = { ...e.balances }, t.accounts && (r.balances.cash = Te(t.accounts)), t.investments && (r.balances.investments = me(t.investments), r.focus &&= {
		...r.focus,
		holdings: r.balances.investments
	}), t.focus?.assets && (r.balances.otherAssets = kt(t.focus.assets)), t.focus?.debts && (r.balances.debt = kt(t.focus.debts)), r;
}
function jt(e, t) {
	let n = {
		...Fe(e.type, e.end, e.monthStartDay),
		start: e.start,
		income: 0,
		amounts: Object.fromEntries(Object.keys(e.amounts).map((e) => [e, 0])),
		balances: {
			cash: 0,
			investments: 0,
			otherAssets: 0,
			debt: 0
		}
	}, r;
	if (t === "income") r = {
		income: e.income,
		...e.incomeLedger ? { incomeLedger: e.incomeLedger } : {}
	};
	else if (t === "spending") r = {
		amounts: e.amounts,
		notes: e.notes,
		expenseMonthSplit: e.expenseMonthSplit
	};
	else if (t === "accounts") {
		if (!e.accounts) throw Error("请带入账户余额明细。");
		r = { accounts: e.accounts };
	} else if (t === "investments") {
		if (!e.investments) throw Error("请带入投资账户明细。");
		r = { investments: e.investments };
	} else if (t === "goals") {
		if (!e.goals) throw Error("请带入目标余额明细。");
		r = { goals: e.goals };
	} else {
		if (!e.focus) throw Error("请带入关键事项明细。");
		let n = be({
			projects: [],
			bills: [],
			assets: [],
			debts: [],
			holdings: 0
		});
		t === "projects" && (n.projects = e.focus.projects), t === "bills" && (n.bills = e.focus.bills), t === "balance" && (n.assets = e.focus.assets, n.debts = e.focus.debts), n.checks[t] = !0, n.notes[t] = e.focus.notes[t], r = { focus: n };
	}
	let i = Le(At(n, r));
	if (t === "income") return {
		income: i.income,
		...i.incomeLedger ? { incomeLedger: i.incomeLedger } : {}
	};
	if (t === "spending") return {
		amounts: i.amounts,
		notes: i.notes,
		expenseMonthSplit: i.expenseMonthSplit
	};
	if (t === "accounts") return { accounts: i.accounts };
	if (t === "investments") return { investments: i.investments };
	if (t === "goals") return { goals: i.goals };
	let a = i.focus;
	return { focus: {
		...t === "balance" ? {
			assets: a.assets,
			debts: a.debts
		} : t === "projects" ? { projects: a.projects } : { bills: a.bills },
		notes: { [t]: a.notes[t] },
		checks: { [t]: !0 }
	} };
}
function Mt(e, t) {
	let n = e.datedEntries ?? [], r = {
		accounts: e.accounts,
		investments: [
			e.holdings,
			e.fxUsd,
			e.fxHkd
		],
		projects: e.fundBuckets,
		bills: e.reminders,
		balance: [e.balanceAssets, e.liabilities],
		goals: [e.goals, e.accounts],
		income: [e.monthlyRecords.map(({ id: e, salary: t, otherIncome: n }) => ({
			id: e,
			salary: t,
			otherIncome: n
		})), n.filter((e) => e.flow === "income")],
		spending: [e.monthlyRecords.map(({ id: e, budgets: t }) => ({
			id: e,
			budgets: t
		})), n.filter((e) => e.flow === "expense")]
	};
	return JSON.stringify(r[t]);
}
function Nt(e, t, n) {
	if (!e) return null;
	let [r, i] = JSON.parse(e), a = i.filter((e) => e.date >= t && e.date <= n).map((e) => ({
		id: e.id,
		date: e.date,
		amount: e.amount,
		category: e.categoryId,
		note: e.note,
		group: r.find((t) => t.id === e.date.slice(0, 7))?.budgets.find((t) => t.id === e.categoryId)?.group ?? "unassigned"
	}));
	for (let e of r) for (let r of e.budgets) r.reviewPeriod && r.reviewPeriod.start <= n && r.reviewPeriod.end >= t && a.push({
		id: r.id,
		date: r.reviewPeriod.start + "/" + r.reviewPeriod.end,
		amount: r.actual,
		category: r.reviewPeriod.id,
		note: r.note ?? "",
		group: r.group ?? "unassigned"
	});
	return a.sort((e, t) => e.id.localeCompare(t.id));
}
function Pt(e, t, n, r) {
	return e === t || JSON.stringify(Nt(e, n, r)) === JSON.stringify(Nt(t, n, r));
}
function Ft(e, t, n) {
	let r = [], i = (e, t, n) => {
		r.some((t) => JSON.stringify(t.expenseMonthSplit) === JSON.stringify(e.expenseMonthSplit) && I.every(({ id: n }) => t.amounts[n] === e.amounts[n] && (t.notes[n] ?? "") === (e.notes[n] ?? ""))) || r.push({
			amounts: { ...e.amounts },
			notes: { ...e.notes },
			expenseMonthSplit: e.expenseMonthSplit,
			savedAt: t,
			label: n
		});
	}, a;
	for (let n of [...t].reverse()) {
		if (n.reviewId !== e.id || n.asOf !== e.end) continue;
		let t = (t) => t.financeReviews?.find((t) => t.id === e.id && t.end === e.end), r = t(n.after), o = t(n.before), s = n.module === "spending" && n.moduleDraft?.amounts ? n.moduleDraft : n.module ? void 0 : r;
		s && (i(s, n.savedAt, n.module ? "单独保存的支出" : "整期记录"), !a && n.published && (!n.revisedWeek || !o || JSON.stringify(o.expenseMonthSplit) !== JSON.stringify(s.expenseMonthSplit) || I.some(({ id: e }) => o.amounts[e] !== s.amounts[e] || o.notes[e] !== s.notes[e])) && (a = s)), o && i(o, o.savedAt, "修订前记录");
	}
	i(e, e.savedAt, "原周报告");
	let o = {
		amounts: { ...(a ?? e).amounts },
		notes: { ...(a ?? e).notes },
		expenseMonthSplit: (a ?? e).expenseMonthSplit
	};
	if (!a) {
		let t = (Nt(n, e.start, e.end) ?? []).filter((t) => !t.date.includes("/") || t.category === e.id && t.date === e.start + "/" + e.end);
		for (let { id: n, flow: r } of I) {
			let i = t.filter((e) => e.group === n);
			if (r !== "expense" || !i.length || e.amounts[n] !== 0) continue;
			o.amounts[n] = i.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
			let a = i.find((e) => e.date.includes("/") && e.note && e.note !== "与本周已标日期支出核对后的差额")?.note;
			a && (!o.notes[n] || o.notes[n] === "0") && (o.notes[n] = a);
		}
	}
	return {
		initial: o,
		versions: r
	};
}
function It(e, t) {
	let n = structuredClone(e), r = {}, i = t.filter((t) => t.published && t.reviewId === e.id && t.asOf === e.end).reverse();
	for (let t of Object.keys(Ot)) if (t !== "spending") for (let a of i) {
		if (a.module && a.module !== t || a.revisedModule && a.revisedModule !== t) continue;
		let i = (t) => t.financeReviews?.find((t) => t.id === e.id && t.end === e.end), o = (e) => {
			if (e) {
				if (t === "income") return {
					income: e.income,
					incomeLedger: e.incomeLedger ?? e.ledger?.filter((e) => e.flow === "income")
				};
				if (t === "accounts" || t === "investments" || t === "goals") return e[t] ? { [t]: e[t] } : void 0;
				if (e.focus && (t === "balance" || t === "projects" || t === "bills")) return { focus: {
					...t === "balance" ? {
						assets: e.focus.assets,
						debts: e.focus.debts
					} : { [t]: e.focus[t] },
					notes: { [t]: e.focus.notes[t] },
					checks: { [t]: e.focus.checks[t] }
				} };
			}
		}, s = a.module ? a.moduleDraft : o(i(a.after));
		if (!(!s || a.revisedWeek && !a.revisedModule && JSON.stringify(s) === JSON.stringify(o(i(a.before))))) {
			t === "income" && n.ledger && (n.income !== s.income || s.incomeLedger) && (n.ledger = void 0), n = At(n, t === "income" ? {
				...s,
				incomeLedger: s.incomeLedger
			} : s), a.revisedWeek || (r[t] = Mt(a.after, t));
			break;
		}
	}
	return n.focus && n.investments && (n.focus = {
		...n.focus,
		holdings: me(n.investments)
	}), {
		draft: n,
		signatures: r
	};
}
function Lt(e, t, n) {
	let r = e;
	for (let i of Object.keys(Ot)) {
		let a = [...t].reverse().find((t) => t.reviewId === `${e.type}:${e.start}` && t.published && (!t.module || t.module === i));
		a?.module === i && a.asOf === e.end && a.moduleDraft && Mt(a.after, i) === n[i] && (r = At(r, a.moduleDraft));
	}
	return r;
}
function Rt(e, t, n, r, i = (/* @__PURE__ */ new Date()).toISOString(), a = je()) {
	if (!Object.hasOwn(Ot, n)) throw Error("未知复盘模块。");
	let o = [
		e.dashboardAsOf ?? "",
		...(e.financeReviews ?? []).filter((e) => e.type === "week").map((e) => e.end),
		...(e.reviewUpdates ?? []).filter((e) => e.published).map((e) => e.asOf)
	].sort().at(-1);
	if (t.type !== "week" || t.end < o || t.end > a || Pe("week", t.end).start !== t.start) throw Error("仅当前最新周复盘可更新模块；历史和未来期间请保存历史报告。");
	let s = Mt(e, n);
	if (n === "spending" ? !Pt(r, s, t.start, t.end) : r !== s) throw Error(n === "spending" ? "请在支出表下核对本周账本差异后保存。已填写的金额和备注仍保留。" : `${Ot[n]}已在其他位置修改，请重新带入并核对后保存。`);
	let c = jt(n === "goals" && t.goals ? {
		...t,
		goals: Tt(e.goals, t.goals, e.accounts)
	} : t, n), l = (e, t) => {
		if (e.length !== t.length || e.some((e) => !t.some((t) => e.id === t.id))) throw Error(`${Ot[n]}清单已变化，请重新带入当前模块。`);
	}, u = (e, t) => (l(e, t), e.map((e) => ({
		...e,
		...t.find((t) => t.id === e.id)
	}))), d = { ...e };
	if (n === "accounts") l(e.accounts, c.accounts), d.accounts = e.accounts.map((e) => {
		let t = c.accounts.find((t) => t.id === e.id);
		return {
			...e,
			balance: t.balance,
			includedInPersonal: t.included
		};
	});
	else if (n === "investments") d.holdings = u(e.holdings, c.investments.holdings), d.fxUsd = c.investments.fxUsd, d.fxHkd = c.investments.fxHkd;
	else if (n === "projects") d.fundBuckets = u(e.fundBuckets, c.focus.projects);
	else if (n === "bills") d.reminders = u(e.reminders, c.focus.bills);
	else if (n === "balance") d.balanceAssets = u(e.balanceAssets, c.focus.assets), d.liabilities = u(e.liabilities, c.focus.debts);
	else if (n === "goals") d.goals = Tt(e.goals, u(e.goals, c.goals), e.accounts);
	else {
		let r = (e.datedEntries ?? []).filter((e) => e.flow === "income" && e.date >= t.start && e.date <= t.end).reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
		if (n === "income") {
			if (r !== c.income) throw Error("收入合计与到账明细不一致，请先保存带日期的工资和其他收入，或带入本期收入。");
		} else {
			let n = {
				...Fe("week", t.end),
				income: r,
				amounts: c.amounts,
				notes: c.notes,
				expenseMonthSplit: c.expenseMonthSplit,
				balances: {
					cash: 0,
					investments: 0,
					otherAssets: 0,
					debt: 0
				}
			};
			d.monthlyRecords = xt(e.monthlyRecords, e.datedEntries ?? [], Le(n)), d.goals = Et(e.goals, `week:${t.start}`, c.amounts.parents);
		}
		d.selectedMonth = F(t.end);
	}
	(n === "accounts" || n === "spending" || n === "goals") && (d.goals = wt(d.goals, d.accounts));
	let f = (e) => {
		let t = { ...e };
		return delete t.reviewUpdates, structuredClone(t);
	}, p = {
		id: `${i}:${(e.reviewUpdates ?? []).length}`,
		reviewId: `${t.type}:${t.start}`,
		asOf: t.end,
		savedAt: i,
		published: !0,
		module: n,
		moduleDraft: c,
		before: f(e),
		after: f(d)
	};
	return d = {
		...d,
		reviewUpdates: [...e.reviewUpdates ?? [], p]
	}, {
		data: d,
		patch: c
	};
}
//#endregion
//#region app/review-dashboard-sync.ts
var zt = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
function Bt(e, t, n) {
	if (e.length !== t.length || new Set(t.map((e) => e.id)).size !== t.length || e.some((e) => !t.some((t) => e.id === t.id))) throw Error(`${n}清单已变化，请重新带入当前模块并核对，不能遗漏或猜测账户。`);
}
function Vt(e, t) {
	return e.map((e) => ({
		...e,
		...t.find((t) => t.id === e.id)
	}));
}
var Ht = [
	"accounts",
	"investments",
	"projects",
	"bills",
	"balance",
	"goals"
];
function Ut(e) {
	return JSON.stringify({
		accounts: e.accounts,
		investments: [
			e.holdings,
			e.fxUsd,
			e.fxHkd
		],
		projects: e.fundBuckets,
		bills: e.reminders,
		balance: [e.balanceAssets, e.liabilities],
		goals: e.goals
	});
}
function Wt(e, t) {
	if (e === t) return [];
	let n = JSON.parse(e || "{}"), r = JSON.parse(t);
	return Ht.filter((e) => JSON.stringify(n[e]) !== JSON.stringify(r[e]));
}
function Gt(e, t, n) {
	let r = JSON.parse(e || "{}"), i = JSON.parse(t);
	return JSON.stringify(Object.fromEntries(Ht.map((e) => [e, n.includes(e) ? i[e] : r[e]])));
}
function Kt(e) {
	let t = e.accounts.filter((e) => e.includedInPersonal !== !1).reduce((e, t) => e + Math.round(t.balance * 100), 0) / 100, n = me({
		holdings: e.holdings,
		fxUsd: e.fxUsd,
		fxHkd: e.fxHkd
	}), r = zt(e.liabilities);
	return {
		cash: t,
		investments: n,
		debt: r,
		netWorth: Math.round((t + n + zt(e.balanceAssets) - r) * 100) / 100
	};
}
function qt(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw Error("整期更新历史格式无效，未导入。");
	let t = /* @__PURE__ */ new Set();
	return e.map((e) => {
		let n = structuredClone(e);
		if (!n || typeof n.id != "string" || t.has(n.id) || typeof n.reviewId != "string" || typeof n.asOf != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(n.asOf) || !Number.isFinite(Date.parse(n.savedAt)) || typeof n.published != "boolean") throw Error("整期更新历史编号或日期无效，未导入。");
		if (t.add(n.id), n.module !== void 0) {
			if (!Object.hasOwn(Ot, n.module) || !n.moduleDraft || !n.published) throw Error("模块更新历史无效，未导入。");
			let e = Fe("week", n.asOf);
			if (n.reviewId !== `week:${e.start}`) throw Error("模块更新历史周期无效，未导入。");
			n.moduleDraft = jt(At(e, n.moduleDraft), n.module);
		}
		for (let e of [n.before, n.after]) {
			if (!e || typeof e != "object" || "reviewUpdates" in e || ![
				"accounts",
				"holdings",
				"balanceAssets",
				"liabilities",
				"monthlyRecords",
				"reminders",
				"fundBuckets",
				"goals"
			].every((t) => Array.isArray(e[t]))) throw Error("整期更新历史快照不完整，未导入。");
			try {
				if (Object.values(Kt(e)).some((e) => !Number.isFinite(e))) throw Error();
			} catch {
				throw Error("整期更新历史金额无效，未导入。");
			}
		}
		return structuredClone(n);
	});
}
function Jt(e, t, n, r = (/* @__PURE__ */ new Date()).toISOString(), i = je()) {
	let a = {
		...e,
		financeReviews: t
	}, o = n.record ? Le(n.record) : void 0;
	if (n.revision) {
		let { original: t, spending: r } = n.revision, s = e.financeReviews?.find((e) => e.id === t.id);
		if (!n.publish || !s || !o || o.type !== "week" || o.id !== s.id || o.end !== s.end || o.end > i) throw Error("只能修订已保存周复盘的原时间段。");
		if (JSON.stringify(s) !== JSON.stringify(t)) throw Error("这期报告在修订期间有更新，请重新打开该期后核对。");
		let c = It(s, e.reviewUpdates ?? []).draft, l = e.datedEntries ?? [], u = l.filter((e) => e.flow === "income" && e.date >= o.start && e.date <= o.end).reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
		if ((!n.revision.module || n.revision.module === "income") && o.income !== c.income && o.income !== u) throw Error("修订收入请先核对原周的到账明细，再保存收入。");
		if (JSON.stringify(o.amounts) !== JSON.stringify(s.amounts) || JSON.stringify(o.notes) !== JSON.stringify(s.notes) || JSON.stringify(o.expenseMonthSplit) !== JSON.stringify(s.expenseMonthSplit)) {
			if (!Pt(r, Mt(e, "spending"), o.start, o.end)) throw Error("本周支出账本有变化，请核对后再提交修订。");
			a.monthlyRecords = xt(e.monthlyRecords, l, {
				...o,
				income: u
			}), o.amounts.parents !== s.amounts.parents && (a.goals = Et(e.goals, o.id, o.amounts.parents));
		}
		for (let e of (!n.revision.module || n.revision.module === "projects" ? o.focus?.projects : []) ?? []) {
			let t = c.focus?.projects.find((t) => t.id === e.id);
			if (!t) continue;
			let n = Object.entries(e).filter(([e, n]) => n !== t[e]);
			if (!n.length) continue;
			let r = a.fundBuckets.find((t) => t.id === e.id);
			if (!r || n.some(([e, n]) => r[e] !== t[e] && r[e] !== n)) throw Error(`“${e.name}”的付款资料后来已更改，请先在大花费项目核对，未覆盖新资料。`);
			a.fundBuckets = a.fundBuckets.map((t) => t.id === e.id ? {
				...t,
				...Object.fromEntries(n)
			} : t);
		}
		(!n.revision.module || n.revision.module === "bills") && (a.reminders = e.reminders.map((e) => {
			let t = c.focus?.bills.find((t) => t.id === e.id), n = o.focus?.bills.find((t) => t.id === e.id);
			if (!t || !n) return e;
			let r = o.end.slice(0, 7), i = t.payments?.[r], a = n.payments?.[r], s = e.date === t.date && e.amount === t.amount ? {
				...e,
				date: n.date,
				amount: n.amount
			} : { ...e };
			if (a !== i) {
				if (e.payments?.[r] !== i && e.payments?.[r] !== a) throw Error("该账单本月的缴费记录后来已变化，未覆盖。");
				s.payments = { ...e.payments }, a === void 0 ? delete s.payments[r] : s.payments[r] = a;
			}
			return s;
		})), a.financeReviews = e.financeReviews.map((e) => e.id === o.id ? o : e);
	} else if (n.publish) {
		if (!o || o.type !== "week") throw Error("只有周复盘可以更新当前看板。");
		let r = [
			e.dashboardAsOf ?? "",
			...(e.financeReviews ?? []).filter((e) => e.type === "week").map((e) => e.end),
			...(e.reviewUpdates ?? []).filter((e) => e.published).map((e) => e.asOf)
		].sort().at(-1);
		if (o.end < r || o.end > i) throw Error("较早或未来一期不能覆盖当前看板，请选择仅保存历史报告。");
		if (n.sourceSignature !== Ut(e)) throw Error("当前模块在复盘期间已变化，请重新带入当前模块并核对后保存。");
		if (!o.accounts || !o.investments || !o.focus || !o.goals) throw Error("请补齐账户、逐账户投资、关键事项和目标余额明细。");
		let s = o.focus;
		if (Object.values(s.checks).some((e) => !e)) throw Error("请核对大花费项目、账单订阅及资产负债。");
		if (Bt(e.accounts, o.accounts, "现金账户"), Bt(e.holdings, o.investments.holdings, "投资账户"), Bt(e.balanceAssets, s.assets, "补录资产"), Bt(e.liabilities, s.debts, "负债"), Bt(e.reminders, s.bills, "账单"), Bt(e.fundBuckets, s.projects, "大花费项目"), Bt(e.goals, o.goals, "目标"), zt(s.assets) !== o.balances.otherAssets || zt(s.debts) !== o.balances.debt || s.holdings !== me(o.investments)) throw Error("资产负债合计与明细不一致，请重新核对。");
		a = {
			...a,
			monthlyRecords: xt(e.monthlyRecords, e.datedEntries ?? [], o),
			selectedMonth: F(o.end),
			accounts: e.accounts.map((e) => {
				let t = o.accounts.find((t) => t.id === e.id);
				return {
					...e,
					balance: t.balance,
					includedInPersonal: t.included
				};
			}),
			holdings: Vt(e.holdings, o.investments.holdings),
			fxUsd: o.investments.fxUsd,
			fxHkd: o.investments.fxHkd,
			balanceAssets: Vt(e.balanceAssets, s.assets),
			liabilities: Vt(e.liabilities, s.debts),
			reminders: Vt(e.reminders, s.bills),
			fundBuckets: Vt(e.fundBuckets, s.projects),
			goals: Vt(e.goals, o.goals),
			dashboardAsOf: o.end
		}, a.goals = Et(Tt(e.goals, o.goals, a.accounts), o.id, o.amounts.parents), o.goals = a.goals.map(({ id: e, name: t, current: n }) => ({
			id: e,
			name: t,
			current: n
		})), a.financeReviews = t.map((e) => e.id === o.id ? o : e);
	}
	let s = (e) => {
		let t = { ...e };
		return delete t.reviewUpdates, structuredClone(t);
	}, c = {
		id: `${r}:${(e.reviewUpdates ?? []).length}`,
		reviewId: o?.id ?? "import",
		asOf: o?.end ?? i,
		savedAt: r,
		published: n.publish,
		...n.revision ? {
			revisedWeek: !0,
			revisedModule: n.revision.module
		} : {},
		before: s(e),
		after: s(a)
	};
	return {
		...a,
		reviewUpdates: [...e.reviewUpdates ?? [], c]
	};
}
//#endregion
//#region app/monthly-module-model.ts
var Yt = {
	accounts: "账户余额",
	investments: "投资持仓",
	projects: "大花费项目",
	bills: "账单订阅"
}, Xt = Object.keys(Yt), Zt = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function Qt(e, t) {
	let n = {
		accounts: [],
		investments: [],
		projects: [],
		bills: []
	}, r = [...t].sort((e, t) => e.savedAt.localeCompare(t.savedAt)), i = /* @__PURE__ */ new Map(), a = (e) => {
		if (e.type !== "week") return;
		let t = `${e.id}:${e.end}`, n = i.get(t);
		(!n || e.savedAt >= n.savedAt) && i.set(t, e);
	};
	for (let e of r) {
		if (e.module || !e.reviewId.startsWith("week:")) continue;
		let t = e.after.financeReviews?.find((t) => t.id === e.reviewId && t.end === e.asOf);
		t && a({
			...t,
			savedAt: e.savedAt
		});
	}
	e.forEach(a);
	let o = (e, t) => t === "accounts" ? e.accounts : t === "investments" ? e.investments : e.focus?.checks[t] ? e.focus[t] : void 0;
	for (let e of i.values()) {
		let t = It(e, r).draft;
		for (let r of Xt) {
			let i = o(t, r);
			i !== void 0 && n[r].push({
				asOf: e.end,
				savedAt: e.savedAt,
				data: structuredClone(i),
				note: r === "projects" || r === "bills" ? t.focus?.notes[r] ?? "" : ""
			});
		}
	}
	for (let e of r) {
		if (!e.published || !e.module || !Xt.includes(e.module) || !e.moduleDraft || !e.reviewId.startsWith("week:")) continue;
		let t = e.module, r = e.moduleDraft, i = t === "accounts" ? r.accounts : t === "investments" ? r.investments : r.focus?.[t];
		i !== void 0 && n[t].push({
			asOf: e.asOf,
			savedAt: e.savedAt,
			data: structuredClone(i),
			note: t === "projects" || t === "bills" ? r.focus?.notes?.[t] ?? "" : ""
		});
	}
	for (let e of Xt) {
		let t = /* @__PURE__ */ new Map();
		for (let r of n[e].sort((e, t) => e.asOf.localeCompare(t.asOf) || e.savedAt.localeCompare(t.savedAt))) t.set(r.asOf, r);
		n[e] = [...t.values()];
	}
	return n;
}
function $t(e, t, n, r) {
	let i = Qt(e, t);
	return Object.fromEntries(Xt.flatMap((e) => {
		let t = i[e].filter((e) => e.asOf >= n && e.asOf <= r), a = t.at(-1);
		if (!a) return [];
		let o = t.filter((e) => e.note.trim()).map((e) => `${e.asOf}：${e.note}`).join("\n");
		return [[e, {
			...a,
			note: o
		}]];
	}));
}
function en(e, t, n) {
	let r = n < t.end ? n : t.end, i = Object.values(e.payments ?? {}).filter((e) => e && e >= t.start && e <= r).sort(), a = Object.entries(e.payments ?? {}).some(([e, n]) => !n && e >= t.start.slice(0, 7) && e <= r.slice(0, 7)), o = e.date >= t.start && e.date <= r;
	return {
		paid: i.length > 0,
		unknown: !i.length && a,
		pending: o && !i.length && !a,
		text: i.length ? `已缴 · ${i.join("、")}` : a ? "已标缴费，实缴日期待补" : o ? "到期未标缴费" : "账期内无缴费记录"
	};
}
function tn(e, t, n) {
	if (e === "accounts") return (t.accounts?.data ?? []).map((e) => ({
		id: e.id,
		name: e.name,
		value: e.balance,
		fields: {
			类型: e.type,
			用途: e.purpose,
			计入个人现金: e.included ? "是" : "否"
		},
		note: e.note
	}));
	if (e === "investments") {
		let e = t.investments?.data;
		return (e?.holdings ?? []).map((t) => ({
			id: t.id,
			name: t.name,
			value: pe(t, e),
			fields: {
				市场: t.market,
				币种: t.currency,
				原币成本: String(t.cost),
				原币期末: String(t.value),
				折算汇率: String(t.currency === "USD" ? e.fxUsd : t.currency === "HKD" ? e.fxHkd : 1)
			},
			note: t.note ?? ""
		}));
	}
	return e === "projects" ? (t.projects?.data ?? []).map((e) => ({
		id: e.id,
		name: e.name,
		value: e.current,
		fields: {
			目标: R(e.target),
			预算日期: e.dueDate || "未填",
			实际日期: e.actualDate || "未填",
			已计入支出账本: e.includedInLedger ? "是" : "否"
		},
		note: ""
	})) : (t.bills?.data ?? []).map((e) => ({
		id: e.id,
		name: e.name,
		value: e.amount,
		fields: {
			类型: e.kind,
			提醒日期: e.date || "未填",
			本账期缴费: en(e, n, t.bills.asOf).text
		},
		note: ""
	}));
}
function nn(e, t, n) {
	if (e === "accounts") return [{
		label: "个人现金合计",
		value: t.accounts ? Zt(t.accounts.data.filter((e) => e.included).map((e) => e.balance)) : null,
		unit: "money"
	}];
	if (e === "investments") return [{
		label: "持仓折人民币合计",
		value: t.investments ? Zt(tn(e, t, n).map((e) => e.value)) : null,
		unit: "money"
	}];
	if (e === "projects") return [
		{
			label: "项目目标合计",
			value: t.projects ? Zt(t.projects.data.map((e) => e.target)) : null,
			unit: "money"
		},
		{
			label: "登记实际合计",
			value: t.projects ? Zt(t.projects.data.map((e) => e.current)) : null,
			unit: "money"
		},
		{
			label: "账期实付补计",
			value: t.projects ? C(t.projects.data, n.start, t.projects.asOf).total : null,
			unit: "money"
		}
	];
	let r = t.bills?.data.map((e) => en(e, n, t.bills.asOf));
	return [
		{
			label: "登记金额合计",
			value: t.bills ? Zt(t.bills.data.map((e) => e.amount)) : null,
			unit: "money"
		},
		{
			label: "账期已缴项目",
			value: r ? r.filter((e) => e.paid).length : null,
			unit: "count"
		},
		{
			label: "到期未标缴费",
			value: r ? r.filter((e) => e.pending).length : null,
			unit: "count"
		},
		{
			label: "缴费日期待补",
			value: r ? r.filter((e) => e.unknown).length : null,
			unit: "count"
		}
	];
}
function rn(e, t, n, r) {
	return Xt.map((i) => {
		let a = e[i], o = t[i], s = tn(i, e, n), c = tn(i, t, r), l = [...new Set([...s.map((e) => e.id), ...c.map((e) => e.id)])].map((e) => {
			let t = s.find((t) => t.id === e), n = c.find((t) => t.id === e), r = t && n ? Object.entries(t.fields).filter(([e, t]) => n.fields[e] !== t).map(([e, t]) => `${e}：${n.fields[e]} → ${t}`) : t ? Object.entries(t.fields).map(([e, t]) => `${e}：${t}`) : [];
			t && n && t.name !== n.name && r.unshift(`名称：${n.name} → ${t.name}`);
			let i = !!(t && n && (t.value !== n.value || r.length || t.note !== n.note)), l = a ? o ? t ? n ? i ? "有变化" : "无变化" : "新增登记" : "移出清单" : "无上期记录" : "本期未记录";
			return {
				id: e,
				name: t?.name ?? n.name,
				current: t?.value ?? null,
				previous: n?.value ?? null,
				delta: t && n ? Zt([t.value, -n.value]) : null,
				status: l,
				changes: r,
				note: t?.note ?? ""
			};
		}), u = nn(i, t, r);
		return {
			scope: i,
			title: Yt[i],
			current: a,
			previous: o,
			rows: l,
			metrics: nn(i, e, n).map((e, t) => ({
				...e,
				previous: u[t].value,
				delta: e.value === null || u[t].value === null ? null : Zt([e.value, -u[t].value])
			})),
			changed: l.filter((e) => e.status === "有变化").length,
			added: l.filter((e) => e.status === "新增登记").length,
			removed: l.filter((e) => e.status === "移出清单").length
		};
	});
}
function an(e, t, n, r) {
	let i = (e, t = "money") => e === null ? "未记录" : t === "count" ? `${e} 项` : R(e);
	return rn(e, t, n, r).map((e) => [
		`## ${e.title}变化`,
		`本期截至 ${e.current?.asOf ?? "未记录"}；上期截至 ${e.previous?.asOf ?? "未记录"}。`,
		...e.metrics.map((e) => `- ${e.label}：本期 ${i(e.value, e.unit)}；上期 ${i(e.previous, e.unit)}；变化 ${e.delta === null ? "无基准" : i(e.delta, e.unit)}`),
		...e.rows.flatMap((e) => [
			`- ${e.name}（${e.status}）：本期 ${i(e.current)}；上期 ${i(e.previous)}；金额变化 ${e.delta === null ? "无基准" : i(e.delta)}`,
			...e.changes.map((e) => `  - ${e}`),
			...e.note ? [`  - 本期说明：${e.note}`] : []
		]),
		...e.current?.note ? ["本账期变化说明：", e.current.note] : [],
		...e.previous?.note ? ["上账期变化说明：", e.previous.note] : []
	].join("\n")).join("\n\n");
}
//#endregion
//#region app/accounting-review-model.ts
var on = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function sn(e, t = []) {
	t = [...t].sort((e, t) => e.savedAt.localeCompare(t.savedAt));
	let n = /* @__PURE__ */ new Map();
	for (let r of [...e].filter((e) => e.type === "week").sort((e, t) => e.savedAt.localeCompare(t.savedAt))) {
		let e = It(r, t).draft, i = Ft(r, t, "").initial;
		n.set(r.start, {
			...e,
			...i,
			savedAt: r.savedAt
		});
	}
	for (let r of t.filter((e) => e.published && e.module && e.moduleDraft && e.reviewId.startsWith("week:"))) {
		let t = r.reviewId.slice(5), i = n.get(t);
		if (e.some((e) => e.type === "week" && e.start === t && e.end === r.asOf) || i && r.asOf < i.end) continue;
		let a = i?.end === r.asOf ? i : {
			...Fe("week", r.asOf),
			savedAt: r.savedAt
		};
		n.set(t, {
			...At({
				...a,
				end: r.asOf
			}, r.moduleDraft),
			savedAt: r.savedAt
		});
	}
	return [...n.values()].map((e) => {
		let n = (n) => {
			let r = n === "income" ? "income" : "spending", i = t.filter((t) => t.published && t.reviewId === `week:${e.start}` && t.asOf === e.end && (!t.module || t.module === r) && (!t.revisedModule || t.revisedModule === r)).at(-1)?.after, a = n === "income" ? e.incomeLedger ?? e.ledger : e.ledger;
			return !i?.monthlyRecords || !i.datedEntries ? (a ?? []).filter((e) => e.flow === n) : ut(i.monthlyRecords, i.datedEntries, e.start, e.end).rows.filter((e) => e.flow === n);
		}, r = n("income");
		return {
			...e,
			ledger: [...r, ...n("expense")],
			incomeLedger: r
		};
	}).sort((e, t) => e.start.localeCompare(t.start));
}
function cn(e, t, n, r) {
	let i = t === "income" ? e.income : e.amounts[t];
	if (i == null) return null;
	if (e.start >= n && e.end <= r) return i;
	if (t === "investment" || t === "emergency") return e.end >= n && e.end <= r ? i : 0;
	let a = (t === "income" ? e.incomeLedger ?? e.ledger ?? [] : e.ledger ?? []).filter((e) => t === "income" ? e.flow === "income" : e.flow === "expense" && e.group === t);
	if (on(a.map((e) => e.amount)) === i) return on(a.filter((e) => e.date >= n && e.date <= r).map((e) => e.amount));
	if (t !== "income" && (e.start < n && n.endsWith("-10") && e.end <= r || e.end > r && r.endsWith("-09") && e.start >= n)) {
		let r = e.expenseMonthSplit?.[t];
		if (r !== void 0) return F(e.start) === n.slice(0, 7) ? r : on([i, -r]);
	}
	return i === 0 ? 0 : null;
}
function ln(e, t, n, r, i = []) {
	let a = ue(n), o = r < a.end ? r : a.end, s = sn(e, t).filter((e) => e.start <= o && e.end >= a.start), c = [], l = (e) => {
		let t = s.map((t) => cn(t, e, a.start, o));
		return !s.length || t.some((e) => e === null) ? (c.push(e === "income" ? "收入" : I.find((t) => t.id === e).name), null) : on(t);
	}, u = l("income"), d = Object.fromEntries(I.map((e) => [e.id, l(e.id)])), f = I.filter((e) => e.flow === "expense").map((e) => d[e.id]), p = f.some((e) => e === null) ? null : on(f), m = C(i, a.start, o).total, h = p === null ? null : on([p, m]), g = u === null || h === null ? null : on([u, -h]), _ = 0, v = 0, y = [];
	for (let e = a.start; e <= o; e = new Date(Date.parse(e) + 864e5).toISOString().slice(0, 10)) v++, s.some((t) => t.start <= e && t.end >= e) ? _++ : y.push(e);
	let b = [...s].filter((e) => e.end <= o).at(-1), x = $t(e, t, a.start, o), S = v > 0 && _ === v && !c.length, ee;
	if (S && b && Object.values(b.balances).every((e) => e !== null)) {
		let r = ue(le(n, -1));
		ee = Le({
			...Fe("month", o, 10),
			income: u,
			amounts: d,
			balances: b.balances,
			accounts: b.accounts,
			investments: b.investments,
			goals: b.goals,
			summary: `由 ${s.length} 周记录自动汇总；${a.start} 至 ${o}，已覆盖 ${_}/${v} 天；余额截至 ${b.end}。`,
			notes: Object.fromEntries(I.map((e) => [e.id, s.filter((t) => t.notes[e.id]).map((t) => `${t.start}：${t.notes[e.id]}`).join("；")])),
			monthlyProjectPaid: m,
			monthlyModules: x,
			monthlyModuleBaseline: {
				...r,
				modules: $t(e, t, r.start, r.end)
			}
		});
	}
	return {
		month: n,
		start: a.start,
		end: o,
		limit: a.end,
		weeks: s,
		income: u,
		amounts: d,
		ordinary: p,
		projectPaid: m,
		spending: h,
		surplus: g,
		coveredDays: _,
		days: v,
		gaps: y,
		missing: c,
		complete: S,
		report: ee,
		closing: b,
		modules: x
	};
}
//#endregion
//#region app/monthly-module-comparison.tsx
var un = {
	accounts: "计入个人现金的账户合计；余额变化不等于收支结余。",
	investments: "按各期保存的汇率折人民币；市值变化包含投入、市场与汇率变化，不等于投资收益。",
	projects: "登记实际是项目清单金额；账期实付补计仅含付款日期落在账期内、且未计入支出账本的项目。",
	bills: "登记金额不是实际支出；缴费按实缴日期归入10号账期，未填实缴日期不推定已缴月份。"
}, dn = {
	accounts: "账户余额",
	investments: "持仓市值",
	projects: "登记实际",
	bills: "登记金额"
}, fn = (e, t = "money") => e === null ? "未记录" : t === "count" ? `${e} 项` : R(e), pn = (e, t = "money") => e === null ? "无基准" : `${e > 0 ? "+" : ""}${fn(e, t)}`;
function mn({ current: e, previous: t, currentRange: n, previousRange: r }) {
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "monthly-review monthly-modules",
		"aria-label": "月度模块变化对比",
		children: rn(e, t, n, r).map((e) => /* @__PURE__ */ (0, b.jsxs)("section", {
			className: `monthly-module-block monthly-module-${e.scope}`,
			"aria-label": `月度${e.title}对比`,
			children: [
				/* @__PURE__ */ (0, b.jsxs)("header", { children: [/* @__PURE__ */ (0, b.jsxs)("h3", { children: [e.title, "变化"] }), /* @__PURE__ */ (0, b.jsx)("span", { children: e.current ? e.previous ? `更新 ${e.changed} · 新增 ${e.added} · 移出 ${e.removed}` : "无上期记录" : "本期未记录" })] }),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "monthly-module-dates",
					children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: ["本期截至：", e.current?.asOf ?? "未记录"] }), /* @__PURE__ */ (0, b.jsxs)("span", { children: ["上期截至：", e.previous?.asOf ?? "未记录"] })]
				}),
				/* @__PURE__ */ (0, b.jsx)("p", {
					className: "review-caption",
					children: un[e.scope]
				}),
				(!e.current || !e.previous) && /* @__PURE__ */ (0, b.jsx)("p", {
					className: "review-caption",
					children: "缺少该账期的已保存快照，不将空缺视为零，也不以当前模块数据替代历史。"
				}),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, b.jsxs)("table", {
						className: "review-table",
						children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", { children: "汇总" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "本期" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "上期" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "变化" })
						] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.metrics.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", {
							className: "monthly-review-total",
							children: [
								/* @__PURE__ */ (0, b.jsx)("th", {
									scope: "row",
									children: e.label
								}),
								/* @__PURE__ */ (0, b.jsx)("td", { children: fn(e.value, e.unit) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: fn(e.previous, e.unit) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: pn(e.delta, e.unit) })
							]
						}, e.label)) })]
					})
				}),
				e.rows.length > 0 ? /* @__PURE__ */ (0, b.jsxs)("details", {
					className: "review-method",
					open: !0,
					children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
						dn[e.scope],
						"明细 · ",
						e.rows.length,
						" 项"
					] }), /* @__PURE__ */ (0, b.jsx)("div", {
						className: "table-wrap",
						children: /* @__PURE__ */ (0, b.jsxs)("table", {
							className: "review-table",
							children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "本期" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "上期" }),
								/* @__PURE__ */ (0, b.jsx)("th", { children: "金额变化" })
							] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.rows.map((t) => /* @__PURE__ */ (0, b.jsxs)(_.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, b.jsxs)("th", {
									scope: "row",
									children: [t.name, /* @__PURE__ */ (0, b.jsx)("small", {
										className: `monthly-module-state ${t.status === "无变化" ? "unchanged" : ""}`,
										children: t.status
									})]
								}),
								/* @__PURE__ */ (0, b.jsx)("td", { children: t.current === null ? e.current ? "未在清单" : "未记录" : R(t.current) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: t.previous === null ? e.previous ? "未在清单" : "未记录" : R(t.previous) }),
								/* @__PURE__ */ (0, b.jsx)("td", { children: pn(t.delta) })
							] }), (t.changes.length > 0 || t.note) && /* @__PURE__ */ (0, b.jsx)("tr", {
								className: "monthly-module-detail",
								children: /* @__PURE__ */ (0, b.jsxs)("td", {
									colSpan: 4,
									children: [t.changes.length > 0 && /* @__PURE__ */ (0, b.jsx)("ul", { children: t.changes.map((e, t) => /* @__PURE__ */ (0, b.jsx)("li", { children: e }, t)) }), t.note && /* @__PURE__ */ (0, b.jsxs)("p", { children: ["本期说明：", t.note] })]
								})
							})] }, t.id)) })]
						})
					})]
				}) : e.current && /* @__PURE__ */ (0, b.jsx)("p", {
					className: "review-caption",
					children: "该次保存的清单为空。"
				}),
				(e.added > 0 || e.removed > 0) && /* @__PURE__ */ (0, b.jsx)("p", {
					className: "review-caption",
					children: "新增、移出仅表示清单变化，不推定开户、销户、买卖或付款。"
				}),
				e.current?.note && /* @__PURE__ */ (0, b.jsxs)("details", {
					className: "review-method",
					open: !0,
					children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "本账期变化说明" }), /* @__PURE__ */ (0, b.jsx)("p", {
						className: "monthly-module-notes",
						children: e.current.note
					})]
				}),
				e.previous?.note && /* @__PURE__ */ (0, b.jsxs)("details", {
					className: "review-method",
					children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "上账期变化说明" }), /* @__PURE__ */ (0, b.jsx)("p", {
						className: "monthly-module-notes",
						children: e.previous.note
					})]
				})
			]
		}, e.scope))
	});
}
//#endregion
//#region app/monthly-review-panel.tsx
function hn({ records: e, updates: t, today: n, projects: r, onSave: i }) {
	let [a, o] = (0, _.useState)(() => F(n)), s = ln(e, t, a, n, r), c = ln(e, t, le(a, -1), n, r), l = (e) => e === null ? "待补齐" : R(e), u = (e, t) => e === null || t === null || !s.complete || !c.complete ? "暂不比较" : `${e - t > 0 ? "+" : ""}${R(Math.round((e - t) * 100) / 100)}`;
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		"aria-label": "自动月度复盘",
		className: "monthly-review",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "review-toolbar",
				children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "月度复盘 · 本月与上月" }), /* @__PURE__ */ (0, b.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "账期月份" }), /* @__PURE__ */ (0, b.jsx)("input", {
						type: "month",
						"aria-label": "月度复盘账期",
						value: a,
						max: F(n),
						onChange: (e) => {
							/^\d{4}-\d{2}$/.test(e.target.value) && o(e.target.value);
						}
					})]
				})]
			}),
			/* @__PURE__ */ (0, b.jsxs)("p", {
				className: "review-caption",
				children: [
					s.start,
					" 至 ",
					s.limit,
					" · 截至 ",
					s.end,
					" · ",
					s.weeks.length,
					" 周记录 · 已覆盖 ",
					s.coveredDays,
					"/",
					s.days,
					" 天"
				]
			}),
			!s.complete && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "review-status",
				role: "status",
				children: [
					"本期记录待补齐",
					s.gaps.length ? ` · 未覆盖 ${s.gaps.length} 天` : "",
					s.missing.length ? ` · 待确认：${s.missing.join("、")}` : ""
				]
			}),
			s.gaps.length > 0 && /* @__PURE__ */ (0, b.jsxs)("details", {
				className: "review-method",
				children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
					"未覆盖日期 · ",
					s.gaps.length,
					" 天"
				] }), /* @__PURE__ */ (0, b.jsx)("p", {
					className: "review-caption",
					children: s.gaps.join("、")
				})]
			}),
			!c.complete && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "review-caption",
				children: [
					"上期 ",
					c.start,
					" 至 ",
					c.limit,
					"：已覆盖 ",
					c.coveredDays,
					"/",
					c.days,
					" 天，暂不计算增减结论。"
				]
			}),
			s.days !== c.days && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "review-caption",
				children: [
					"两期统计天数不同：本期 ",
					s.days,
					" 天，上期 ",
					c.days,
					" 天。"
				]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
						/* @__PURE__ */ (0, b.jsxs)("th", { children: [a, " 账期"] }),
						/* @__PURE__ */ (0, b.jsxs)("th", { children: [c.month, " 账期"] }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "金额变化" })
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: [
						{
							name: "实际收入",
							key: "income"
						},
						{
							name: "账本净消费",
							key: "ordinary"
						},
						{
							name: "大花费实付",
							key: "projectPaid"
						},
						{
							name: "实际支出合计",
							key: "spending"
						},
						{
							name: "实际收支结余",
							key: "surplus"
						}
					].map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", {
						className: e.key === "spending" || e.key === "surplus" ? "monthly-review-total" : void 0,
						children: [
							/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: l(s[e.key]) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: l(c[e.key]) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: u(s[e.key], c[e.key]) })
						]
					}, e.key)) })]
				})
			}),
			/* @__PURE__ */ (0, b.jsx)("h3", { children: "分类复盘" }),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "review-caption",
				children: "投资和应急净划拨按周复盘截至日归属账期，不计入实际消费。"
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", { children: "分类" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "本期实际" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "上期实际" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "金额变化" })
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: I.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsxs)("th", { children: [e.name, e.flow === "transfer" && /* @__PURE__ */ (0, b.jsx)("small", { children: "净划拨，不计消费" })] }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: l(s.amounts[e.id]) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: l(c.amounts[e.id]) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: u(s.amounts[e.id], c.amounts[e.id]) })
					] }, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, b.jsx)(mn, {
				current: s.modules,
				previous: c.modules,
				currentRange: s,
				previousRange: c
			}),
			/* @__PURE__ */ (0, b.jsx)("h3", { children: "本账期周复盘" }),
			s.weeks.length ? s.weeks.map((e) => /* @__PURE__ */ (0, b.jsxs)("details", {
				className: "review-method",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
						e.start,
						" 至 ",
						e.end
					] }),
					/* @__PURE__ */ (0, b.jsx)("p", { children: e.overallChange || e.summary || "未填写整体变化说明" }),
					I.filter((t) => e.notes[t.id]).map((t) => /* @__PURE__ */ (0, b.jsxs)("p", { children: [/* @__PURE__ */ (0, b.jsxs)("strong", { children: [t.name, "："] }), e.notes[t.id]] }, t.id))
				]
			}, e.start)) : /* @__PURE__ */ (0, b.jsx)("p", {
				className: "muted",
				children: "本账期尚无已保存的周复盘。"
			}),
			s.closing && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "review-caption",
				children: [
					"期末余额取最近已保存周记录：",
					s.closing.end,
					"，不累加各周余额。"
				]
			}),
			s.complete && !s.report && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "review-status",
				children: "收支已汇总，期末账户或资产负债余额尚未核对完整。"
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "data-actions",
				children: /* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					className: "primary-button",
					disabled: !s.report,
					onClick: () => s.report && i(s.report),
					children: "保存月度复盘"
				})
			})
		]
	});
}
//#endregion
//#region app/finance-review-panel.tsx
function gn(e, t, n) {
	let r = URL.createObjectURL(new Blob([t], { type: n })), i = document.createElement("a");
	i.href = r, i.download = e, i.click(), window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
var _n = (e) => e.trim() === "" ? null : Number(e), vn = (e) => e === null ? "无基准" : `${e > 0 ? "+" : ""}${R(e)}`;
function yn({ records: e, weeklyNotes: t = {}, onSaveNote: n, plan: r, accounts: i, investments: a, goals: o, dashboardAsOf: s, sourceSignature: c, moduleSignatures: l, moduleUpdates: u, onSaveModule: d, focusSource: f, ledgerMonths: p, datedEntries: m, onSaveIncome: h, onDeleteIncome: g, onOpenModule: v, onExportBackup: y, backupReady: x, backupStatus: S, onChange: ee }) {
	let C = nt();
	function te(n, r = je(), s = 10) {
		let c = e.filter((e) => e.accounts && e.end <= r).sort((e, t) => t.end.localeCompare(e.end))[0], d = {
			...Fe(n, r, s),
			focus: be(f),
			investments: structuredClone(a),
			goals: o.map((e) => ({ ...e }))
		};
		return d.type === "week" && (d.overallChange = e.find((e) => e.id === `week:${d.start}`)?.overallChange ?? t[d.start] ?? ""), d.balances = {
			...d.balances,
			investments: me(a),
			otherAssets: f.assets.reduce((e, t) => e + t.amount, 0),
			debt: f.debts.reduce((e, t) => e + t.amount, 0)
		}, Lt(Ee(d, i, c?.accounts), u, l);
	}
	let [w, T] = (0, _.useState)(() => te()), [E, ne] = (0, _.useState)(null), [D, O] = (0, _.useState)([]), [re, ie] = (0, _.useState)(!0), [k, ae] = (0, _.useState)(!1), [A, j] = (0, _.useState)(!1), [M, oe] = (0, _.useState)(""), [se, ce] = (0, _.useState)(!1), [N, P] = (0, _.useState)(!1), [le, ue] = (0, _.useState)(""), [pe, he] = (0, _.useState)(!1), [ge, _e] = (0, _.useState)(""), [ve, ye] = (0, _.useState)(0), [Ce, we] = (0, _.useState)(!1), [L, De] = (0, _.useState)(!0), [Oe, ke] = (0, _.useState)(!1), [Ae, Me] = (0, _.useState)(c), [Ne, z] = (0, _.useState)(l), Ie = Wt(Ae, c), Re = `需重新核对：${Ie.map((e) => Ot[e]).join("、")}。未保存的输入仍保留。`, [Ve, Ue] = (0, _.useState)(e.length ? "report" : "entry"), [We, Ke] = (0, _.useState)(e[0]?.id ?? ""), [Je, Ye] = (0, _.useState)(""), [rt, it] = (0, _.useState)(r.mode), B = (0, _.useRef)(null), at = (0, _.useRef)(null), ot = (0, _.useRef)(null), st = (0, _.useRef)(null), [ct, lt] = (0, _.useState)(null), [pt, mt] = (0, _.useState)(null), V = e.find((e) => e.id === We) ?? e[0], H = V ? Xe(V, e, f.projects) : null, U = V?.monthlyModuleBaseline ?? (H?.previous ? {
		start: H.previous.start,
		end: H.previous.end,
		modules: H.previous.monthlyModules ?? {}
	} : void 0), ht = u.findLastIndex((e) => e.reviewId === V?.id && !e.module), gt = u.some((e, t) => t > ht && e.reviewId === V?.id && !!e.module), vt = [
		s ?? "",
		He(e)?.end ?? "",
		...u.filter((e) => e.published).map((e) => e.asOf)
	].sort().at(-1), yt = w.type === "week" && w.end <= C && w.end >= vt, xt = E?.type === "week" && (w.end < vt || E.start < Pe("week", C).start) && w.end === E.end && w.start === E.start, St = yt && L && !xt, wt = (yt || xt) && !Pt(Ne.spending, l.spending, w.start, w.end), Tt = wt ? Nt(l.spending, w.start, w.end) ?? [] : [], Et = yt && !E ? o.map((e) => Ct(e, o, i).mode === "manual" ? w.goals?.find((t) => t.id === e.id) ?? e : e) : w.goals, Dt = re && w.end === C, kt = ut(p, m, w.start, w.end), Rt = JSON.stringify(kt), zt = !!w.ledger || k, Bt = kt.rows.filter((e) => e.flow === "income"), Vt = JSON.stringify(Bt), Kt = zt || se || !!w.incomeLedger, qt = p.filter((e) => e.id >= w.start.slice(0, 7) && e.id <= w.end.slice(0, 7)), Jt = qt.find((e) => e.id === ge) ?? qt.at(-1), Yt = Pe("month", w.end, 10), Xt = ut(p, m, Yt.start, Yt.end), Zt = qe(Xt.rows, Yt.start, Yt.end, f.projects), Qt = Zt.reduce((e, t) => e + Math.round(t.spending * 100), 0) / 100;
	se && !k && le !== Vt && (ue(Vt), P(!1), T((e) => ft(e, Bt))), k && Rt !== M && (oe(Rt), j(!1), kt.unassigned.length || T((e) => dt(e, kt.rows))), Dt && (!w.focus || !xe(w.focus, f)) && (T((e) => ({
		...e,
		focus: Se(e.focus, f)
	})), $t([
		"projects",
		"bills",
		"balance"
	]));
	function $t(e) {
		Me((t) => Gt(t, c, e)), z((t) => ({
			...t,
			...Object.fromEntries(e.map((e) => [e, l[e]]))
		}));
	}
	let en = pe || w.income !== null || Object.values(w.amounts).some((e) => e !== null) || Object.values(w.balances).some((e) => e !== null) || !!(w.summary || w.overallChange) || Object.values(w.notes).some(Boolean) || Object.values(w.focus?.checks ?? {}).some(Boolean) || Object.values(w.focus?.notes ?? {}).some(Boolean);
	(0, _.useEffect)(() => {
		pt ? at.current?.showModal() : at.current?.close();
	}, [pt]), (0, _.useEffect)(() => {
		ct ? ot.current?.showModal() : ot.current?.close();
	}, [ct]);
	function tn(e, t) {
		let n = e instanceof Error ? e.message : "操作失败，请重试。";
		Ye(n), st.current = t ?? null, lt({
			title: "未保存，请检查",
			message: n,
			hasField: !!t
		});
	}
	function nn() {
		let e = st.current;
		if (st.current = null, ot.current?.close(), lt(null), e?.isConnected) {
			for (let t = e.parentElement; t; t = t.parentElement) t instanceof HTMLDetailsElement && (t.open = !0);
			e.scrollIntoView({ block: "center" }), e.focus({ preventScroll: !0 });
		}
	}
	function rn(e) {
		try {
			e();
		} catch (e) {
			tn(e);
		}
	}
	function on(e, t, n) {
		e ? mt({
			message: t,
			action: n
		}) : rn(n);
	}
	function sn() {
		ce(!1), P(!1), he(!1), _e(""), ye((e) => e + 1);
	}
	function cn(t = w.type, n = w.end, r = t === w.type && t === "month" ? w.monthStartDay ?? 1 : 10) {
		on(en, "切换会清空当前未保存的输入，是否继续？", () => {
			let i = t === "week" && n !== C ? e.find((e) => e.type === "week" && e.end === n) : void 0;
			if (i) {
				kn(i);
				return;
			}
			T(te(t, n, r)), ne(null), Me(c), ke(!1), z(l), sn(), ae(!1), j(!1), ie(n === C), we(!1), Ue("entry"), Ye("");
		});
	}
	function ln() {
		try {
			if (pe) throw Error("收入录入尚未保存，请先点击保存收入或取消修改。");
			if (se && !k && !N) throw Error("请先核对本期工资和其他收入。");
			if (k && (kt.unassigned.length || !A)) throw Error("请先确认日期收支分类完整，并核对本期全部收支。");
			if (St && Ie.length) throw Error(Re);
			if (St && wt) throw Error("请先在支出表下核对本周账本差异，再更新看板。");
			let t = [...w.accounts && !Ce ? ["账户余额"] : [], ...St ? [
				!Oe && "投资账户",
				!w.focus?.checks.projects && "大花费项目",
				!w.focus?.checks.bills && "账单与订阅",
				!w.focus?.checks.balance && "资产负债"
			].filter(Boolean) : []];
			if (t.length) throw Error(`以下模块尚未确认：${t.join("、")}。可分别点击该模块的“保存并更新”，或勾选核对后全部保存。`);
			let n = w.type === "month" ? w.budget ?? {
				mode: rt,
				amounts: Object.fromEntries(r.rows.map((e) => [e.id, e[rt]]))
			} : void 0, i = Le({
				...w,
				goals: Et,
				budget: n,
				savedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			on(e.some((e) => e.id === i.id), "该周期已有记录，是否用本次数据更新？", () => {
				let t = ee(ze(e, i), {
					record: i,
					publish: St || xt,
					sourceSignature: Ae,
					...xt && E ? { revision: {
						original: E,
						spending: Ne.spending
					} } : {}
				});
				Ke(i.id), Ue("report"), T(structuredClone(t.record ?? i)), E && ne(t.record ?? i), St && Me(t.sourceSignature), (St || xt) && t.moduleSignatures && z(t.moduleSignatures), sn(), ae(!1), j(!1), ie(!1);
				let n = xt ? `${i.start} 至 ${i.end} 的修订已保存，关联账本与趋势已更新。后来各期的期末余额不变。` : St ? "本期收支、账户、投资及其他模块已更新，更新前后的历史已保存到本机。跨电脑使用前请确认云端保存成功。" : "历史报告已保存到本机，当前看板未覆盖。跨电脑使用前请确认云端保存成功。";
				Ye(n), lt({
					title: St || xt ? "保存并更新完毕" : "历史报告保存完毕",
					message: n
				});
			});
		} catch (e) {
			tn(e);
		}
	}
	function un(t) {
		try {
			if (xt && E) {
				if (t === "income" && pe) throw Error("请先保存本周的收入明细。");
				let n = At(E, jt(w, t));
				(t === "spending" || t === "income") && (n.ledger = w.ledger), t === "income" && (n.incomeLedger = w.incomeLedger);
				let r = Le({
					...n,
					savedAt: (/* @__PURE__ */ new Date()).toISOString()
				}), i = ee(ze(e, r), {
					record: r,
					publish: !0,
					sourceSignature: Ae,
					revision: {
						original: E,
						spending: Ne.spending,
						module: t
					}
				});
				ne(i.record ?? r), t === "spending" && i.moduleSignatures && z((e) => ({
					...e,
					spending: i.moduleSignatures.spending
				}));
				let a = `${w.start} 至 ${w.end} 的${Ot[t]}已修订，其他输入未提交。`;
				Ye(a), lt({
					title: "保存并更新完毕",
					message: a
				});
				return;
			}
			if (!yt) throw Error("仅最新周复盘可以更新模块；历史或未来期间请保存历史报告。");
			if (t === "income" && pe) throw Error("收入明细尚未保存，请先点击保存收入。");
			let n = d({
				...w,
				goals: Et
			}, t, t === "income" ? l.income : Ne[t]);
			T((e) => At(e, n.patch)), ie(!1), z((e) => ({
				...e,
				[t]: n.moduleSignature,
				...n.goalsSignature && e.goals === l.goals ? { goals: n.goalsSignature } : {}
			}));
			let r = Ht.filter((e) => e === t);
			(t === "accounts" || t === "spending") && !Ie.includes("goals") && r.push("goals"), Me((e) => Gt(e, n.sourceSignature, r)), t === "accounts" && we(!0), t === "investments" && ke(!0), t === "income" && P(!0);
			let i = `${Ot[t]}已写回对应模块并保存到本机，更新前后历史已保留。其他未保存输入保持不变；跨电脑使用请确认云同步成功。`;
			Ye(i), lt({
				title: "保存并更新完毕",
				message: i
			});
		} catch (e) {
			tn(e);
		}
	}
	function dn() {
		rn(() => {
			n(w.start, w.overallChange ?? ""), E && ne({
				...E,
				overallChange: w.overallChange?.trim() ? w.overallChange : void 0
			});
			let e = `${w.start} 这一周的说明已保存到本机。其他输入未提交；跨电脑使用前请确认云同步成功。`;
			Ye(e), lt({
				title: "保存并更新完毕",
				message: e
			});
		});
	}
	function fn(e) {
		let t = e.currentTarget.dataset.reviewSave, n = e.currentTarget.closest("[data-review-module]")?.querySelector("input:invalid:not([type=\"checkbox\"]),select:invalid,textarea:invalid");
		if (n) {
			tn(/* @__PURE__ */ Error(`${n.getAttribute("aria-label") || n.labels?.[0]?.textContent || Ot[t]}：${n.validationMessage}`), n);
			return;
		}
		un(t);
	}
	function pn(e) {
		return w.type === "week" ? /* @__PURE__ */ (0, b.jsxs)("button", {
			type: "button",
			className: "primary-button",
			disabled: !yt && !xt,
			"data-review-save": e,
			onClick: fn,
			children: ["保存并更新", Ot[e]]
		}) : null;
	}
	async function yn(t) {
		try {
			let n = Be(JSON.parse(await t.text())), r = n.filter((t) => e.some((e) => e.id === t.id));
			on(r.length > 0, `有 ${r.length} 个相同周期，是否更新这些记录？`, () => {
				ee(n.reduce(ze, e)), Ke(n[0]?.id ?? We), Ue("report"), Ye(`已导入 ${n.length} 条复盘；跨电脑使用前请保存完整版本到云端。`);
			});
		} catch (e) {
			Ye(e instanceof Error ? e.message : "导入失败");
		} finally {
			B.current && (B.current.value = "");
		}
	}
	function xn() {
		try {
			if (w.type === "week") return;
			let t = Qe(e, w.type, w.end, w.monthStartDay ?? 1);
			on(en, "汇总将替换当前输入，是否继续？", () => {
				T(t), sn(), ae(!1), j(!1), ie(!1), we(!1), Ye("已汇总连续覆盖的记录，请核对后保存。");
			});
		} catch (e) {
			Ye(e instanceof Error ? e.message : "汇总失败");
		}
	}
	function Sn(e, t) {
		let n = (w.accounts ?? []).map((n) => n.id === e ? {
			...n,
			...t
		} : n);
		T({
			...w,
			accounts: n,
			balances: {
				...w.balances,
				cash: Te(n)
			}
		}), we(!1);
	}
	function Cn() {
		if (xt) return Ye("历史修订使用原周账户余额，不带入本周账户。");
		on(!!w.accounts, "重新带入会替换复盘中的账户余额与说明，是否继续？", () => {
			T(Ee(w, i, w.accounts ?? te(w.type, w.end).accounts)), $t(["accounts"]), we(!1);
		});
	}
	function wn() {
		let e = te(w.type, w.end, w.monthStartDay ?? 1);
		e.accounts = e.accounts?.map((e) => ({
			...e,
			balance: null
		})), e.balances.cash = null, gn("finance-review-template.json", JSON.stringify(e, null, 2), "application/json");
	}
	function Tn(e) {
		if (xt) return Ye("历史修订使用原周关键事项，不带入本周清单。");
		if (!w.focus) return;
		let t = JSON.stringify(w.focus[e]) !== JSON.stringify(f[e]), n = e === "projects" ? "用当前大花费项目替换本期项目清单？未保存的金额、预算日期、实际日期和记账标记会被替换，变化说明保留。" : "用当前账单与提醒替换本期账单清单？未保存的账单金额和日期会被替换，变化说明保留。";
		on(!Dt || t || w.focus.checks[e], n, () => {
			T((t) => t.focus ? {
				...t,
				focus: {
					...t.focus,
					[e]: structuredClone(f[e]),
					checks: {
						...t.focus.checks,
						[e]: !1
					}
				}
			} : t), $t([e]), Ye(`已刷新 ${f[e].length} 项${Ot[e]}，变化说明已保留，待核对。`);
		});
	}
	function En() {
		if (xt) return Ye("历史修订使用原周关键事项，不带入本周清单。");
		on(!Dt || Object.values(w.focus?.checks ?? {}).some(Boolean), "刷新会带入当前模块数据并重新核对，变化说明保留。历史复盘请确认这些数据属于该截至日。", () => {
			let e = be(f);
			e.notes = { ...w.focus?.notes }, w.investments && (e.holdings = me(w.investments));
			let t = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
			ie(!1), T({
				...w,
				focus: e,
				balances: {
					...w.balances,
					otherAssets: t(e.assets),
					debt: t(e.debts)
				}
			}), $t([
				"projects",
				"bills",
				"balance"
			]);
		});
	}
	function Dn() {
		if (xt) return Ye("历史修订使用原周资产负债，不带入本周余额。");
		if (!w.focus) return;
		let { assets: e, debts: t } = f, n = JSON.stringify([w.focus.assets, w.focus.debts]) !== JSON.stringify([e, t]);
		on(!Dt || n || w.focus.checks.balance, "用当前资产负债表替换本期补录资产和负债明细？未保存的金额会被替换，变化说明和其他模块保留。", () => {
			let n = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
			T((r) => r.focus ? {
				...r,
				focus: {
					...r.focus,
					assets: e.map((e) => ({ ...e })),
					debts: t.map((e) => ({ ...e })),
					holdings: r.investments ? me(r.investments) : f.holdings,
					checks: {
						...r.focus.checks,
						balance: !1
					}
				},
				balances: {
					...r.balances,
					otherAssets: n(e),
					debt: n(t)
				}
			} : r), $t(["balance"]), Ye(`已刷新 ${e.length} 项补录资产、${t.length} 项负债及合计，待核对。`);
		});
	}
	function On() {
		on(!0, "将重新带入当前账户、投资、项目、账单、资产负债及目标余额，并重置核对。已填收支不变，是否继续？", () => {
			let e = te(w.type, w.end, w.monthStartDay ?? 1);
			T({
				...w,
				accounts: e.accounts,
				investments: e.investments,
				goals: e.goals,
				focus: e.focus,
				balances: e.balances
			}), Me(c), ie(!1), we(!1), ke(!1), z(l);
		});
	}
	function kn(e) {
		Ke(e.id), De(!0);
		let t = u.findLast((t) => t.published && !t.module && t.reviewId === e.id && t.after.financeReviews?.some((t) => t.id === e.id && t.savedAt === e.savedAt))?.after;
		ne(e.type === "week" ? e : null);
		let n = structuredClone(e), r = Object.fromEntries(Object.keys(Ot).map((e) => [e, t ? Mt(t, e) : ""]));
		if (e.type === "week") {
			let t = It(e, u);
			n = t.draft, Object.assign(r, t.signatures);
			let i = u.findLast((t) => t.reviewId === e.id && t.asOf === e.end && t.published && (t.module === "spending" || !t.module));
			i && (r.spending = Mt(i.after, "spending"));
			let { initial: a, versions: o } = Ft(e, u, l.spending);
			n.ledger && I.some(({ id: e, flow: t }) => t === "expense" && a.amounts[e] !== n.amounts[e]) && (n.ledger = void 0), n = {
				...n,
				...a
			}, O(o);
		}
		T(n), sn(), ie(!1), ae(!1), j(!1), we(!!n.accounts), ke(!!n.investments), Me(t ? Ut(t) : ""), z(r), Ue("entry"), Ye("");
	}
	function An() {
		on(!0, `${Re} 仅用当前看板替换上述模块的复盘明细，是否继续？`, () => {
			let e = (e) => Ie.includes(e), t = {
				...w,
				balances: { ...w.balances }
			};
			e("accounts") && (t = Ee(t, i, w.accounts), we(!1)), e("investments") && (t.investments = structuredClone(a), t.balances.investments = me(a), ke(!1)), e("goals") && (t.goals = o.map((e) => ({ ...e })));
			let n = be(f), r = t.focus ?? n;
			t.focus = {
				...r,
				checks: { ...r.checks },
				holdings: t.investments ? me(t.investments) : r.holdings
			}, e("projects") && (t.focus.projects = n.projects, t.focus.checks.projects = !1), e("bills") && (t.focus.bills = n.bills, t.focus.checks.bills = !1), e("balance") && (t.focus.assets = n.assets, t.focus.debts = n.debts, t.focus.checks.balance = !1, t.balances.otherAssets = n.assets.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100, t.balances.debt = n.debts.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100), T(t), ie(!1), $t(Ie), Ye("已带入变化的模块，请核对后保存。其他模块的输入已保留。");
		});
	}
	function W(e) {
		let t = me(e);
		ke(!1), ie(!1), T({
			...w,
			investments: e,
			balances: {
				...w.balances,
				investments: t
			},
			focus: w.focus ? {
				...w.focus,
				holdings: t,
				checks: {
					...w.focus.checks,
					balance: !1
				}
			} : void 0
		});
	}
	function jn() {
		if (!w.focus) return;
		let e = w.focus;
		on(w.balances.otherAssets !== null || w.balances.debt !== null, "将以快照中的补录资产、负债合计替换这两项本期余额，现金和证券账户总资产不变。", () => {
			let t = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
			T({
				...w,
				balances: {
					...w.balances,
					otherAssets: t(e.assets),
					debt: t(e.debts)
				}
			});
		});
	}
	function Mn() {
		if (p.some((e) => e.budgets.some((e) => e.reviewPeriod && e.actual !== 0 && e.reviewPeriod.start <= w.end && e.reviewPeriod.end >= w.start))) {
			Ye("本期已有未标具体日期的周复盘汇总。请修订原复盘或补齐日期后核对，不能用仅有日期的明细覆盖这些金额。");
			return;
		}
		on(w.income !== null || I.some((e) => e.flow === "expense" && w.amounts[e.id] !== null), "将替换本期收入和消费金额，投资与应急划拨、事项说明保持不变。是否继续？", () => {
			T(dt(w, kt.rows)), ce(!1), ae(!0), oe(Rt), j(!1), Ye("已按日期带入收支，请核对本期完整性后保存。");
		});
	}
	function Nn() {
		on(w.income !== null, "以本期带日期的工资和其他到账替换收入合计，支出、划拨及说明不变。是否继续？", () => {
			T(ft(w, Bt)), ce(!0), ue(Vt), P(!1);
		});
	}
	function Pn(e, t, n) {
		if (h(e, t, n), xt) {
			Fn();
			return;
		}
		!zt && (se || !w.incomeLedger && (w.income === null || w.income === 0)) && (ce(!0), ue(""), P(!1)), Ye("收入已保存到账本。未联动的手填金额或历史快照保留；需更新时请带入本期收入。");
	}
	function Fn() {
		T((e) => ({
			...e,
			ledger: void 0
		})), ae(!1), ce(!0), ue(""), P(!1), Ye("原周收入明细已更新，请核对收入合计后提交。其他分类不变。");
	}
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "finance-review",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("dialog", {
				ref: ot,
				className: "review-confirm",
				"aria-labelledby": "review-result-title",
				"aria-describedby": "review-result-message",
				onCancel: (e) => {
					e.preventDefault(), nn();
				},
				children: [
					/* @__PURE__ */ (0, b.jsx)("h3", {
						id: "review-result-title",
						children: ct?.title
					}),
					/* @__PURE__ */ (0, b.jsx)("p", {
						id: "review-result-message",
						children: ct?.message
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "data-actions",
						children: /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "primary-button",
							autoFocus: !0,
							onClick: nn,
							children: ct?.hasField ? "前往检查" : "知道了"
						})
					}),
					St && Ie.length > 0 && ct?.message === Re && /* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						className: "secondary-button",
						onClick: () => {
							nn(), An();
						},
						children: "只带入变化的模块"
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("dialog", {
				ref: at,
				className: "review-confirm",
				"aria-labelledby": "review-confirm-title",
				onCancel: (e) => {
					e.preventDefault(), mt(null);
				},
				children: [
					/* @__PURE__ */ (0, b.jsx)("h3", {
						id: "review-confirm-title",
						children: "确认更新"
					}),
					/* @__PURE__ */ (0, b.jsx)("p", { children: pt?.message }),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "data-actions",
						children: [/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "secondary-button",
							autoFocus: !0,
							onClick: () => mt(null),
							children: "取消"
						}), /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "primary-button",
							onClick: () => {
								let e = pt?.action;
								mt(null), e && rn(e);
							},
							children: "确认"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "review-toolbar",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "period-tabs",
					"aria-label": "复盘视图",
					children: [
						/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: Ve === "entry" ? "active" : "",
							"aria-pressed": Ve === "entry",
							onClick: () => Ue("entry"),
							children: "更新数据"
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: Ve === "report" ? "active" : "",
							"aria-pressed": Ve === "report",
							onClick: () => Ue("report"),
							children: "前后对比"
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: Ve === "monthly" ? "active" : "",
							"aria-pressed": Ve === "monthly",
							onClick: () => Ue("monthly"),
							children: "月度复盘"
						})
					]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "data-actions",
					children: [
						/* @__PURE__ */ (0, b.jsx)("button", {
							className: "secondary-button",
							type: "button",
							onClick: wn,
							children: "下载模板"
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							className: "secondary-button",
							type: "button",
							onClick: () => B.current?.click(),
							children: "导入复盘"
						}),
						/* @__PURE__ */ (0, b.jsx)("button", {
							className: "secondary-button",
							type: "button",
							disabled: !e.length,
							onClick: () => gn("finance-reviews.json", JSON.stringify({
								app: "personal-finance-review",
								version: 1,
								records: e
							}, null, 2), "application/json"),
							children: "导出记录"
						}),
						/* @__PURE__ */ (0, b.jsx)("input", {
							className: "visually-hidden",
							ref: B,
							type: "file",
							accept: ".json,application/json",
							"aria-label": "导入周期复盘文件",
							onChange: (e) => {
								let t = e.target.files?.[0];
								t && yn(t);
							}
						})
					]
				})]
			}),
			Je && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "review-status",
				role: "status",
				children: Je
			}),
			Ve === "monthly" && /* @__PURE__ */ (0, b.jsx)(hn, {
				records: e,
				updates: u,
				today: C,
				projects: f.projects,
				onSave: (t) => {
					on(e.some((e) => e.id === t.id), "该账期已有月度报告，是否按最新周复盘更新？旧版本将保留在历史中。", () => {
						ee(ze(e, t), {
							record: t,
							publish: !1,
							sourceSignature: c
						}), Ke(t.id), Ye("月度复盘已保存，未重复写入账本，周复盘与历史版本保留。"), lt({
							title: "保存并更新完毕",
							message: "月度复盘已按10号账期汇总保存，没有重复记账。"
						});
					});
				}
			}),
			Ve === "entry" && /* @__PURE__ */ (0, b.jsxs)("form", {
				noValidate: !0,
				onSubmit: (e) => {
					e.preventDefault();
					let t = e.currentTarget.querySelector("input:invalid,select:invalid,textarea:invalid");
					if (t) {
						let e = t.getAttribute("aria-label") || t.labels?.[0]?.textContent?.trim() || "复盘字段";
						tn(/* @__PURE__ */ Error(`${e}：${t.type === "checkbox" ? "请勾选确认。" : t.validationMessage}`), t);
						return;
					}
					ln();
				},
				children: [
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "review-toolbar",
						children: E ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("strong", { children: [
							"正在修订：",
							E.start,
							" 至 ",
							E.end
						] }), /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: () => cn("week", C),
							children: "退出修订，返回本周"
						})] }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: ["当前看板截至：", s || "尚未整期更新"] }), /* @__PURE__ */ (0, b.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: On,
							children: "重新带入当前模块"
						})] })
					}),
					St && Ie.length > 0 && /* @__PURE__ */ (0, b.jsxs)("div", {
						role: "alert",
						children: [
							Re,
							" ",
							/* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: An,
								children: "只带入变化的模块"
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "review-fields",
						children: [
							/* @__PURE__ */ (0, b.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "复盘周期" }), /* @__PURE__ */ (0, b.jsx)("select", {
									disabled: !!E,
									value: w.type,
									onChange: (e) => e.target.value === "month" ? Ue("monthly") : cn(e.target.value),
									children: Object.entries(de).map(([e, t]) => /* @__PURE__ */ (0, b.jsx)("option", {
										value: e,
										children: t
									}, e))
								})]
							}),
							/* @__PURE__ */ (0, b.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "数据截至" }), /* @__PURE__ */ (0, b.jsx)("input", {
									type: "date",
									required: !0,
									readOnly: !!E,
									value: w.end,
									onInput: (e) => {
										!E && e.currentTarget.validity.valid && e.currentTarget.value && e.currentTarget.value !== w.end && cn(w.type, e.currentTarget.value);
									}
								})]
							}),
							/* @__PURE__ */ (0, b.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "本期外部收入" }), /* @__PURE__ */ (0, b.jsx)("input", {
									"aria-label": "本期外部收入",
									type: "number",
									step: "0.01",
									required: !0,
									readOnly: Kt,
									value: w.income ?? "",
									onChange: (e) => T({
										...w,
										income: _n(e.target.value)
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("p", {
						className: "review-caption",
						children: [
							w.start,
							" 至 ",
							w.end,
							" · 人民币 · 填该日期范围内的发生额，不填跨期累计数。没有发生填 0，空白保留为待补。"
						]
					}),
					w.type === "week" && /* @__PURE__ */ (0, b.jsxs)("section", {
						"aria-label": "本周变化说明",
						children: [/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "整体变化说明情况（可选）" }), /* @__PURE__ */ (0, b.jsx)("textarea", {
								rows: 3,
								"aria-label": "整体变化说明情况",
								value: w.overallChange ?? "",
								placeholder: "这周我的钱主要花在哪里？和上周相比，什么变了？下周想做哪一个调整？",
								onChange: (e) => T({
									...w,
									overallChange: e.target.value
								})
							})]
						}), /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "data-actions",
							children: [/* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								className: "primary-button",
								onClick: dn,
								children: "保存并更新说明"
							}), /* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: () => v("weeklyChanges"),
								children: "查看各周说明"
							})]
						})]
					}),
					w.type === "month" && /* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "月度起算日" }), /* @__PURE__ */ (0, b.jsxs)("select", {
							"aria-label": "月度起算日",
							value: w.monthStartDay ?? 1,
							onChange: (e) => cn(w.type, w.end, Number(e.target.value)),
							children: [/* @__PURE__ */ (0, b.jsx)("option", {
								value: "10",
								children: "每月10日至下月9日"
							}), /* @__PURE__ */ (0, b.jsx)("option", {
								value: "1",
								children: "自然月（保留旧口径）"
							})]
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("section", {
						className: "review-income",
						"aria-label": "复盘收入录入",
						"data-review-module": "income",
						children: [
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "本期收入 · 工资与其他到账" }), /* @__PURE__ */ (0, b.jsxs)("span", {
									className: "review-caption",
									children: [
										w.start,
										" 至 ",
										w.end
									]
								})]
							}),
							qt.length > 1 && /* @__PURE__ */ (0, b.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "到账月份" }), /* @__PURE__ */ (0, b.jsx)("select", {
									"aria-label": "复盘收入月份",
									value: Jt?.id ?? "",
									onChange: (e) => {
										let t = e.target.value;
										on(pe, "切换月份会放弃尚未保存的收入输入，是否继续？", () => {
											_e(t), he(!1);
										});
									},
									children: qt.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
										value: e.id,
										children: e.id
									}, e.id))
								})]
							}),
							Jt ? /* @__PURE__ */ (0, b.jsx)(_t, {
								embedded: !0,
								range: {
									start: w.start,
									end: w.end
								},
								flow: "income",
								month: Jt,
								entries: m,
								onSave: Pn,
								onDelete: (e) => {
									g(e), xt && Fn();
								},
								onDirtyChange: he
							}, `${w.start}:${w.end}:${Jt.id}:${ve}`) : /* @__PURE__ */ (0, b.jsxs)("p", { children: ["该日期尚无月份账本。", /* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: () => v("income"),
								children: "前往收入添加月份"
							})] }),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, b.jsxs)("span", {
									className: "review-caption",
									children: [
										"账本已登记：工资 ",
										R(Bt.filter((e) => e.categoryId === "salary").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100),
										" · 其他收入 ",
										R(Bt.filter((e) => e.categoryId === "otherIncome").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100)
									]
								}), /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "data-actions",
									children: [/* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										disabled: zt || se,
										onClick: Nn,
										children: "带入本期收入"
									}), !zt && (se || w.incomeLedger) && /* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => {
											ce(!1), P(!1), T({
												...w,
												incomeLedger: void 0
											});
										},
										children: "收入改为手填"
									})]
								})]
							}),
							se && !k && /* @__PURE__ */ (0, b.jsxs)("label", {
								className: "review-ledger-confirm",
								children: [/* @__PURE__ */ (0, b.jsx)("input", {
									type: "checkbox",
									required: !0,
									checked: N,
									onChange: (e) => P(e.target.checked)
								}), "已核对本期工资和其他收入，未到账不算收入"]
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "data-actions",
								children: pn("income")
							})
						]
					}),
					w.type !== "quarter" && /* @__PURE__ */ (0, b.jsxs)("section", {
						className: "review-cycle",
						"aria-label": "十号账期累计",
						children: [
							/* @__PURE__ */ (0, b.jsx)("h3", { children: "10号账期 · 每周收支" }),
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								Yt.start,
								" 至 ",
								Yt.limit,
								" · 截至 ",
								Yt.end
							] }),
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								"已登记收入 ",
								R(Xt.income),
								" · 支出 ",
								R(Qt),
								" · 结余 ",
								R(Xt.income - Qt)
							] }),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, b.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", { children: "周内日期" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "工资" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "其他收入" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "支出" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "结余" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "结余较前段" })
									] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: Zt.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsxs)("th", { children: [
											e.start.slice(5),
											" 至 ",
											e.end.slice(5),
											/* @__PURE__ */ (0, b.jsxs)("small", { children: [
												e.days,
												" 天 · ",
												e.count,
												" 笔"
											] })
										] }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: e.count ? R(e.salary) : "未登记" }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: e.count ? R(e.other) : "未登记" }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: e.count ? R(e.spending) : "未登记" }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: e.count ? R(e.surplus) : "未登记" }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: e.surplusDelta === null ? "无同天数基准" : vn(e.surplusDelta) })
									] }, e.start)) })]
								})
							}),
							/* @__PURE__ */ (0, b.jsxs)("p", {
								className: "review-caption",
								children: [
									"口径：日期账本 + 未入账项目实付，不含手填周汇总。未登记不代表没有发生；相关月份还有 ",
									Xt.undated.length,
									" 项未标日期金额。",
									w.start < Yt.start ? "本次复盘跨账期，本表仅列所示账期内的数据。" : ""
								]
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsxs)("section", {
						className: "review-ledger",
						"aria-label": "本期日期收支",
						children: [
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "本期日期收支" }), /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "data-actions",
									children: [/* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => v("income"),
										children: "前往收入"
									}), /* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => v("spending"),
										children: "前往支出"
									})]
								})]
							}),
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								"账本已标日期 ",
								kt.rows.length,
								" 笔 · 收入 ",
								R(kt.income),
								" · 净支出 ",
								R(kt.spending)
							] }),
							kt.unassigned.length > 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
								role: "alert",
								className: "review-status",
								children: [kt.unassigned.length, " 笔支出分类归属待确认，暂不能带入。"]
							}),
							kt.undated.length > 0 && /* @__PURE__ */ (0, b.jsxs)("details", { children: [
								/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
									"相关月份还有 ",
									kt.undated.length,
									" 项未标日期金额（不计入本期）"
								] }),
								/* @__PURE__ */ (0, b.jsx)("ul", { children: kt.undated.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("li", { children: [
									e.month,
									" · ",
									e.name,
									"：",
									R(e.amount)
								] }, t)) }),
								/* @__PURE__ */ (0, b.jsx)("p", {
									className: "review-caption",
									children: "负数表示已标日期净额高于月度净额，需核对退款或月度金额；未确认到账的工资规划也不计入本期。"
								})
							] }),
							/* @__PURE__ */ (0, b.jsx)(bn, { rows: kt.rows }),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, b.jsx)("span", {
									className: "review-caption",
									children: k ? "已联动当前账本" : w.ledger ? `已保存快照 · ${w.ledger.length} 笔，尚未替换为当前账本` : "本期金额尚未与日期明细联动"
								}), /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "data-actions",
									children: [/* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										disabled: k || kt.unassigned.length > 0,
										onClick: Mn,
										children: "带入并联动本期收支"
									}), zt && /* @__PURE__ */ (0, b.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => {
											ae(!1), j(!1), T({
												...w,
												ledger: void 0
											});
										},
										children: "改为手填"
									})]
								})]
							}),
							k && /* @__PURE__ */ (0, b.jsxs)("label", {
								className: "review-ledger-confirm",
								children: [/* @__PURE__ */ (0, b.jsx)("input", {
									type: "checkbox",
									required: !0,
									checked: A,
									onChange: (e) => j(e.target.checked)
								}), "已核对本期全部收支，含未发生的分类；剩余未标日期金额不属于本期"]
							})
						]
					}),
					w.type === "month" && /* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "月预算口径" }), /* @__PURE__ */ (0, b.jsxs)("select", {
							value: w.budget?.mode ?? rt,
							onChange: (e) => {
								it(e.target.value), T({
									...w,
									budget: void 0
								});
							},
							children: [/* @__PURE__ */ (0, b.jsx)("option", {
								value: "normal",
								children: "普通月"
							}), /* @__PURE__ */ (0, b.jsx)("option", {
								value: "trip",
								children: "出差月"
							})]
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("section", {
						"data-review-module": "spending",
						"aria-label": "复盘支出录入",
						children: [
							E && /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, b.jsxs)("h3", { children: [
									"原周支出 · ",
									w.start,
									" 至 ",
									w.end
								] }), D.length > 0 && /* @__PURE__ */ (0, b.jsxs)("label", {
									className: "field",
									children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "带入本周已保存版本" }), /* @__PURE__ */ (0, b.jsxs)("select", {
										"aria-label": "带入本周支出版本",
										value: "",
										onChange: (e) => {
											if (!e.target.value) return;
											let t = D[Number(e.target.value)];
											on(!0, "仅替换这张表的金额和备注，提交前不会改账。", () => {
												T((e) => ({
													...e,
													amounts: { ...t.amounts },
													notes: { ...t.notes },
													expenseMonthSplit: t.expenseMonthSplit,
													ledger: void 0
												})), ae(!1), j(!1);
											});
										},
										children: [/* @__PURE__ */ (0, b.jsx)("option", {
											value: "",
											children: "选择历史版本"
										}), D.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("option", {
											value: String(t),
											children: [
												e.label,
												" · ",
												new Date(e.savedAt).toLocaleString("zh-CN"),
												" · 消费 ",
												R(I.reduce((t, n) => t + (n.flow === "expense" ? Math.round(e.amounts[n.id] * 100) : 0), 0) / 100)
											]
										}, t))]
									})]
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, b.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "本期金额" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "发生事项／变化原因（可选）" })
									] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: I.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsxs)("th", {
											scope: "row",
											children: [e.name, /* @__PURE__ */ (0, b.jsx)("small", { children: e.id === "investment" ? "净划入，取回填负数" : e.id === "emergency" ? "净转入，取用填负数" : "实际净支出，扣除退款" })]
										}),
										/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
											type: "number",
											step: "0.01",
											required: !0,
											readOnly: zt && e.flow === "expense" && (!E || k),
											"aria-label": `${e.name}本期金额`,
											value: w.amounts[e.id] ?? "",
											onChange: (t) => T({
												...w,
												...E && w.ledger && e.flow === "expense" ? {
													ledger: void 0,
													incomeLedger: w.ledger.filter((e) => e.flow === "income")
												} : {},
												amounts: {
													...w.amounts,
													[e.id]: _n(t.target.value)
												}
											})
										}) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
											type: "text",
											"aria-label": `${e.name}本期事项`,
											placeholder: e.id === "learning" ? "课程、书籍、工具名称及用途" : void 0,
											value: w.notes[e.id] ?? "",
											onChange: (t) => T({
												...w,
												notes: {
													...w.notes,
													[e.id]: t.target.value
												}
											})
										}) })
									] }, e.id)) })]
								})
							}),
							/* @__PURE__ */ (0, b.jsx)("p", {
								className: "review-caption",
								children: "应急&学习金在预算中合并，在复盘中分开：应急填净转入，学习填实际支出与用途。微信充值、自有账户互转、基金预留不记消费；实际付款只记一次。"
							}),
							w.type === "week" && /* @__PURE__ */ (0, b.jsx)("p", {
								className: "review-caption",
								children: "有实际付款日期的大花费项目会自动计入对应周，不用再填一遍。已包含在支出账本里的，请在项目上勾选「已计入支出账本」。"
							}),
							wt && /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-status",
								children: [
									/* @__PURE__ */ (0, b.jsx)("strong", { children: Ne.spending ? "本周账本支出有变化" : "这份旧报告没有可比对的账本快照" }),
									/* @__PURE__ */ (0, b.jsx)("div", {
										className: "table-wrap",
										children: /* @__PURE__ */ (0, b.jsxs)("table", {
											className: "review-table",
											children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, b.jsx)("th", { children: "消费分类" }),
												/* @__PURE__ */ (0, b.jsx)("th", { children: "本周账本（含周汇总）" }),
												/* @__PURE__ */ (0, b.jsx)("th", { children: "本次修订" })
											] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: I.filter((e) => e.flow === "expense").map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
												/* @__PURE__ */ (0, b.jsx)("td", { children: R(Tt.filter((t) => t.group === e.id).reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100) }),
												/* @__PURE__ */ (0, b.jsx)("td", { children: w.amounts[e.id] === null ? "待填" : R(w.amounts[e.id]) })
											] }, e.id)) })]
										})
									}),
									/* @__PURE__ */ (0, b.jsx)("p", { children: "核对后保留上方填写的金额和备注，不会立即写入账本。" }),
									/* @__PURE__ */ (0, b.jsx)("button", {
										className: "secondary-button",
										type: "button",
										onClick: () => {
											z((e) => ({
												...e,
												spending: l.spending
											})), Ye("已核对本周账本，请保存支出。");
										},
										children: "已核对，保留本次修订"
									})
								]
							}),
							w.type === "week" && /* @__PURE__ */ (0, b.jsxs)("p", {
								className: "review-caption",
								children: [
									"支出账期：",
									F(w.start) === F(w.end) ? F(w.end) : `${F(w.start)} / ${F(w.end)}`,
									" · 每月10日至次月9日，10日前归上月"
								]
							}),
							w.type === "week" && F(w.start) !== F(w.end) && /* @__PURE__ */ (0, b.jsxs)("section", {
								"aria-label": "跨账期支出归属",
								className: "review-cross-month",
								children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "跨账期支出归属" }), /* @__PURE__ */ (0, b.jsx)("div", {
									className: "table-wrap",
									children: /* @__PURE__ */ (0, b.jsxs)("table", {
										className: "review-table",
										children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
											/* @__PURE__ */ (0, b.jsxs)("th", { children: [F(w.start), " 账期（10日前）"] }),
											/* @__PURE__ */ (0, b.jsxs)("th", { children: [F(w.end), " 账期（10日起）"] })
										] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: bt(w, kt.rows).map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
												type: "number",
												step: "0.01",
												"aria-label": `${e.name}${F(w.start)}实际支出`,
												value: e.first ?? "",
												readOnly: zt && (!E || k),
												placeholder: "待填写",
												onChange: (t) => {
													let n = { ...w.expenseMonthSplit };
													t.target.value === "" ? delete n[e.group] : n[e.group] = Number(t.target.value), T({
														...w,
														expenseMonthSplit: n,
														...E && w.ledger ? {
															ledger: void 0,
															incomeLedger: w.ledger.filter((e) => e.flow === "income")
														} : {}
													});
												}
											}) }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("output", {
												"aria-label": `${e.name}${F(w.end)}实际支出`,
												children: e.last === void 0 ? "待确认" : R(e.last)
											}) })
										] }, e.group)) })]
									})
								})]
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "data-actions",
								children: pn("spending")
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsx)(et, {
						value: w.investments,
						onChange: W,
						confirmed: Oe,
						onConfirm: ke,
						onOpen: () => v("investment"),
						saveAction: pn("investments")
					}),
					/* @__PURE__ */ (0, b.jsx)($e, {
						focus: w.focus,
						asOf: w.end,
						live: Dt,
						onChange: (e) => {
							ie(!1);
							let t = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
							T({
								...w,
								focus: e,
								balances: {
									...w.balances,
									otherAssets: t(e.assets),
									debt: t(e.debts)
								}
							});
						},
						onRefresh: En,
						onRefreshProjects: () => Tn("projects"),
						onRefreshBills: () => Tn("bills"),
						onRefreshBalance: Dn,
						onOpen: v,
						onUseBalances: jn,
						saveAction: (e) => pn(e)
					}),
					/* @__PURE__ */ (0, b.jsxs)("section", {
						"aria-labelledby": "review-accounts-title",
						className: "review-accounts",
						"data-review-module": "accounts",
						children: [/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "review-toolbar",
							children: [/* @__PURE__ */ (0, b.jsx)("h3", {
								id: "review-accounts-title",
								children: "本期账户余额"
							}), /* @__PURE__ */ (0, b.jsx)("button", {
								className: "secondary-button",
								type: "button",
								disabled: !i.length,
								onClick: Cn,
								children: "带入账户管理余额"
							})]
						}), w.accounts ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
							/* @__PURE__ */ (0, b.jsxs)("p", {
								className: "review-caption",
								children: [
									"截至 ",
									w.end,
									" · 带入值仅供核对，并非本期已确认余额。证券账户、他人资金或已另计的余额请取消计入现金。"
								]
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, b.jsxs)("table", {
									className: "review-table review-account-table",
									children: [
										/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, b.jsx)("th", { children: "账户 / 用途" }),
											/* @__PURE__ */ (0, b.jsx)("th", { children: "本期期末余额" }),
											/* @__PURE__ */ (0, b.jsx)("th", { children: "计入个人现金" }),
											/* @__PURE__ */ (0, b.jsx)("th", { children: "本期变动说明" })
										] }) }),
										/* @__PURE__ */ (0, b.jsx)("tbody", { children: w.accounts.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, b.jsxs)("th", {
												scope: "row",
												children: [e.name, /* @__PURE__ */ (0, b.jsxs)("small", { children: [
													e.type,
													" · ",
													e.purpose
												] })]
											}),
											/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
												type: "number",
												min: "0",
												step: "0.01",
												required: !0,
												"aria-label": `${e.name}复盘期末余额`,
												value: e.balance ?? "",
												onChange: (t) => Sn(e.id, { balance: _n(t.target.value) })
											}) }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
												type: "checkbox",
												"aria-label": `${e.name}计入个人现金`,
												checked: e.included,
												onChange: (t) => Sn(e.id, { included: t.target.checked })
											}) }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("input", {
												type: "text",
												"aria-label": `${e.name}本期变动说明`,
												value: e.note,
												onChange: (t) => Sn(e.id, { note: t.target.value })
											}) })
										] }, e.id)) }),
										/* @__PURE__ */ (0, b.jsx)("tfoot", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [/* @__PURE__ */ (0, b.jsx)("th", { children: "个人现金合计" }), /* @__PURE__ */ (0, b.jsx)("td", {
											colSpan: 3,
											children: w.balances.cash === null ? "待补余额" : R(w.balances.cash)
										})] }) })
									]
								})
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "review-account-options",
								children: [/* @__PURE__ */ (0, b.jsxs)("label", { children: [/* @__PURE__ */ (0, b.jsx)("input", {
									type: "checkbox",
									checked: Ce,
									onChange: (e) => we(e.target.checked)
								}), "已核对本期期末账户余额"] }), pn("accounts")]
							})
						] }) : /* @__PURE__ */ (0, b.jsx)("p", {
							className: "review-caption",
							children: "本期尚无账户明细，可带入核对；不带入时保留手填现金合计。"
						})]
					}),
					Et && /* @__PURE__ */ (0, b.jsxs)("details", {
						className: "review-method",
						"data-review-module": "goals",
						children: [
							/* @__PURE__ */ (0, b.jsx)("summary", { children: "目标余额 · 自动汇总" }),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, b.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", { children: "目标" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "来源" })
									] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: Et.map((e) => {
										let t = Ct(e, o, i);
										return /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
											/* @__PURE__ */ (0, b.jsx)("td", { children: t.mode === "manual" ? /* @__PURE__ */ (0, b.jsx)("input", {
												"aria-label": `${e.name}复盘目标余额`,
												type: "number",
												min: "0",
												step: "0.01",
												required: !0,
												value: Number.isFinite(e.current) ? e.current : "",
												onChange: (t) => T({
													...w,
													goals: Et.map((n) => n.id === e.id ? {
														...n,
														current: t.target.value === "" ? NaN : Number(t.target.value)
													} : n)
												})
											}) : /* @__PURE__ */ (0, b.jsx)("span", {
												"aria-label": `${e.name}自动金额`,
												children: R(e.current)
											}) }),
											/* @__PURE__ */ (0, b.jsxs)("td", { children: [t.label, t.mode === "accounts" && /* @__PURE__ */ (0, b.jsx)("small", { children: "已保存账户余额" })] })
										] }, e.id);
									}) })]
								})
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "data-actions",
								children: pn("goals")
							})
						]
					}),
					/* @__PURE__ */ (0, b.jsx)("h3", { children: "期末个人资产与负债" }),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "review-fields balances",
						children: Object.entries(fe).map(([e, t]) => /* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: [t, " · 明细合计"] }), /* @__PURE__ */ (0, b.jsx)("input", {
								type: "number",
								min: "0",
								step: "0.01",
								required: !0,
								readOnly: e === "cash" ? !!w.accounts : e === "investments" ? !!w.investments : !!w.focus,
								"aria-label": t,
								value: Number.isFinite(w.balances[e]) ? w.balances[e] : "",
								onChange: (t) => T({
									...w,
									balances: {
										...w.balances,
										[e]: _n(t.target.value)
									}
								})
							})]
						}, e))
					}),
					/* @__PURE__ */ (0, b.jsx)("p", {
						className: "review-caption",
						children: "现金及存款含微信、应急与本人持有的专项现金；证券账户总资产含其中现金和持仓，两边不重复。已交给家人的钱不计个人资产。"
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "本期补充事项（可选）" }), /* @__PURE__ */ (0, b.jsx)("textarea", {
							rows: 2,
							value: w.summary,
							onChange: (e) => T({
								...w,
								summary: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "review-toolbar",
						children: [
							w.type === "week" && !xt && /* @__PURE__ */ (0, b.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "保存范围" }), /* @__PURE__ */ (0, b.jsxs)("select", {
									"aria-label": "复盘保存范围",
									value: St ? "dashboard" : "history",
									onChange: (e) => De(e.target.value === "dashboard"),
									children: [/* @__PURE__ */ (0, b.jsx)("option", {
										value: "dashboard",
										disabled: !yt,
										children: "更新本期看板并保留历史"
									}), /* @__PURE__ */ (0, b.jsx)("option", {
										value: "history",
										children: "仅保存历史报告"
									})]
								})]
							}),
							xt ? /* @__PURE__ */ (0, b.jsx)("p", { children: "修订归入原周，重算关联账本与趋势。后来核对的账户余额不变。" }) : !yt && w.type === "week" && /* @__PURE__ */ (0, b.jsx)("p", { children: "本期早于已有最新一期或属于未来日期，仅保存历史报告，不覆盖当前看板。" }),
							w.type === "week" && /* @__PURE__ */ (0, b.jsx)("p", {
								className: "review-caption",
								children: "账本已记录的金额须先补日期，避免再次记账。投资与应急划拨不计消费，期末余额直接替换，不再加减收支。预算和计划不变。"
							}),
							/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "data-actions review-save-actions",
								children: [
									/* @__PURE__ */ (0, b.jsx)("button", {
										className: "primary-button",
										type: "submit",
										children: xt ? "提交原周修订并更新看板" : St ? "全部保存并更新看板" : "保存历史报告并分析"
									}),
									/* @__PURE__ */ (0, b.jsx)("button", {
										className: "secondary-button",
										type: "button",
										disabled: !x,
										onClick: y,
										children: "下载本地完整备份"
									}),
									w.type !== "week" && /* @__PURE__ */ (0, b.jsx)("button", {
										className: "secondary-button",
										type: "button",
										onClick: xn,
										children: "从已有记录汇总"
									})
								]
							})
						]
					})
				]
			}),
			S && /* @__PURE__ */ (0, b.jsx)("p", {
				className: "review-status review-backup-status",
				role: "status",
				children: S
			}),
			Ve === "report" && (!V || !H ? /* @__PURE__ */ (0, b.jsx)("p", { children: "尚无复盘记录。" }) : /* @__PURE__ */ (0, b.jsxs)("section", {
				"aria-label": "周期对比报告",
				children: [
					gt && /* @__PURE__ */ (0, b.jsx)("p", {
						className: "review-status",
						role: "status",
						children: "本期有模块已单独更新；此报告仍是上次全部保存的版本。"
					}),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "review-toolbar",
						children: [/* @__PURE__ */ (0, b.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "报告期间" }), /* @__PURE__ */ (0, b.jsx)("select", {
								"aria-label": "报告期间",
								value: V.id,
								onChange: (e) => Ke(e.target.value),
								children: e.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
									value: e.id,
									children: [
										de[e.type],
										" · ",
										e.start,
										" 至 ",
										e.end
									]
								}, e.id))
							})]
						}), /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "data-actions",
							children: [
								/* @__PURE__ */ (0, b.jsx)("button", {
									className: "secondary-button",
									type: "button",
									onClick: () => on(en, "修订会替换当前未保存的输入，是否继续？", () => kn(V)),
									children: "修订本期"
								}),
								/* @__PURE__ */ (0, b.jsx)("button", {
									className: "secondary-button",
									type: "button",
									onClick: () => gn(`finance-${V.type}-${V.start}.md`, [Ze(V, e, f.projects), V.monthlyModules ? an(V.monthlyModules, U?.modules ?? {}, V, U ?? V) : ""].filter(Boolean).join("\n\n"), "text/markdown;charset=utf-8"),
									children: "下载报告"
								}),
								/* @__PURE__ */ (0, b.jsx)("button", {
									className: "secondary-button",
									type: "button",
									disabled: !x,
									onClick: y,
									children: "下载本地完整备份"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, b.jsx)("p", {
						className: "review-caption",
						children: H.previous ? `对比上期：${H.previous.start} 至 ${H.previous.end}` : U ? "收支暂无已存上期月报；模块按保存时的上账期快照比较。" : "首次基准，暂无上期对比"
					}),
					V.type === "week" && V.overallChange && /* @__PURE__ */ (0, b.jsxs)("section", {
						"aria-label": "整体变化说明情况",
						children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "整体变化说明情况" }), /* @__PURE__ */ (0, b.jsx)("p", {
							style: {
								whiteSpace: "pre-wrap",
								overflowWrap: "anywhere"
							},
							children: V.overallChange
						})]
					}),
					V.type === "month" && /* @__PURE__ */ (0, b.jsx)("p", {
						className: "review-caption",
						children: V.monthStartDay === 10 ? "10号账期：每月10日至下月9日" : "自然月报告：沿用原口径"
					}),
					V.incomeLedger && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("p", {
						className: "review-caption",
						children: "收入来源：保存时的到账明细快照"
					}), /* @__PURE__ */ (0, b.jsx)(bn, { rows: V.incomeLedger })] }),
					V.ledger && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("p", {
						className: "review-caption",
						children: [
							"收支来源：保存时的日期明细快照 · ",
							V.ledger.length,
							" 笔"
						]
					}), /* @__PURE__ */ (0, b.jsx)(bn, { rows: V.ledger })] }),
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "review-metrics",
						children: [
							/* @__PURE__ */ (0, b.jsxs)("div", { children: [
								/* @__PURE__ */ (0, b.jsx)("span", { children: "本期收入" }),
								/* @__PURE__ */ (0, b.jsx)("strong", { children: R(H.totals.income) }),
								Ge(V) && /* @__PURE__ */ (0, b.jsxs)("small", { children: [
									"工资 ",
									R(Ge(V).filter((e) => e.categoryId === "salary").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100),
									" · 其他 ",
									R(Ge(V).filter((e) => e.categoryId === "otherIncome").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100)
								] })
							] }),
							/* @__PURE__ */ (0, b.jsxs)("div", { children: [
								/* @__PURE__ */ (0, b.jsx)("span", { children: "本期实际消费" }),
								/* @__PURE__ */ (0, b.jsx)("strong", { children: R(H.totals.spending) }),
								V.type === "week" && /* @__PURE__ */ (0, b.jsxs)("small", { children: ["含按付款日补计的项目实付 ", R(H.totals.projectPaid)] })
							] }),
							/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "本期收支结余" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: R(H.totals.surplus) })] }),
							/* @__PURE__ */ (0, b.jsxs)("div", { children: [
								/* @__PURE__ */ (0, b.jsx)("span", { children: "期末净资产" }),
								/* @__PURE__ */ (0, b.jsx)("strong", { children: R(H.totals.netWorth) }),
								/* @__PURE__ */ (0, b.jsxs)("small", { children: ["较上期余额 ", vn(H.netWorthDelta)] })
							] })
						]
					}),
					V.monthlyModules ? /* @__PURE__ */ (0, b.jsx)(mn, {
						current: V.monthlyModules,
						previous: U?.modules ?? {},
						currentRange: V,
						previousRange: U ?? V
					}) : /* @__PURE__ */ (0, b.jsx)(tt, {
						current: V,
						previous: H.previous
					}),
					!V.monthlyModules && /* @__PURE__ */ (0, b.jsxs)("section", {
						className: "review-highlights",
						"aria-label": "本期关键变化",
						children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "本期关键变化" }), H.highlights.map((e) => /* @__PURE__ */ (0, b.jsxs)("details", {
							className: "review-highlight",
							children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [/* @__PURE__ */ (0, b.jsxs)("span", {
								className: "review-highlight-title",
								children: [e.title, /* @__PURE__ */ (0, b.jsx)("small", { children: e.state })]
							}), /* @__PURE__ */ (0, b.jsx)("span", { children: e.summary })] }), e.details.length ? /* @__PURE__ */ (0, b.jsx)("ul", { children: e.details.map((e, t) => /* @__PURE__ */ (0, b.jsx)("li", { children: e }, t)) }) : /* @__PURE__ */ (0, b.jsx)("p", {
								className: "review-caption",
								children: "暂无额外明细。"
							})]
						}, e.id))]
					}),
					/* @__PURE__ */ (0, b.jsx)("h3", { children: "下期动作" }),
					/* @__PURE__ */ (0, b.jsx)("ul", { children: H.actions.map((e) => /* @__PURE__ */ (0, b.jsx)("li", { children: e }, e)) }),
					/* @__PURE__ */ (0, b.jsxs)("details", {
						className: "review-method",
						children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "收支分类明细" }), /* @__PURE__ */ (0, b.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, b.jsxs)("table", {
								className: "review-table",
								children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "本期" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "上期" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "变化" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "本期事项" })
								] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: H.rows.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsxs)("th", {
										scope: "row",
										children: [e.name, e.flow === "transfer" && /* @__PURE__ */ (0, b.jsx)("small", { children: "划拨，不计消费" })]
									}),
									/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.amount) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: e.previous === null ? "无基准" : R(e.previous) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: vn(e.delta) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: e.note || "未填写" })
								] }, e.id)) })]
							})
						})]
					}),
					!V.monthlyModules && H.accountRows.length > 0 && /* @__PURE__ */ (0, b.jsxs)("details", {
						className: "review-method",
						"aria-label": "账户余额对比",
						children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "账户余额对比" }), /* @__PURE__ */ (0, b.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, b.jsxs)("table", {
								className: "review-table",
								children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: "账户" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "本期期末" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "上期期末" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "变化" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "计入现金" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "本期说明" })
								] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: H.accountRows.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsxs)("th", {
										scope: "row",
										children: [e.name, /* @__PURE__ */ (0, b.jsx)("small", { children: e.purpose })]
									}),
									/* @__PURE__ */ (0, b.jsx)("td", { children: e.current === null ? "未记录" : R(e.current) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: e.previous === null ? "无基准" : R(e.previous) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: vn(e.delta) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: e.included === null ? "未记录" : e.included ? "是" : "否" }),
									/* @__PURE__ */ (0, b.jsxs)("td", { children: [e.note || "未填写", /* @__PURE__ */ (0, b.jsx)("small", { children: e.status })] })
								] }, e.id)) })]
							})
						})]
					}),
					V.budget && /* @__PURE__ */ (0, b.jsxs)("details", {
						className: "review-method",
						open: !0,
						children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: ["月预算核对 · ", V.budget.mode === "normal" ? "普通月" : "出差月"] }), /* @__PURE__ */ (0, b.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, b.jsxs)("table", {
								className: "review-table",
								children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "整月预算" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "本期金额" }),
									/* @__PURE__ */ (0, b.jsx)("th", { children: "预算减本期" })
								] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: H.budgetRows.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, b.jsx)("th", { children: e.name }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.budget) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.amount) }),
									/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.remaining) })
								] }, e.id)) })]
							})
						})]
					}),
					V.summary && /* @__PURE__ */ (0, b.jsxs)("p", {
						className: "review-caption",
						children: ["本期补充：", V.summary]
					}),
					/* @__PURE__ */ (0, b.jsxs)("details", {
						className: "review-method",
						children: [
							/* @__PURE__ */ (0, b.jsx)("summary", { children: "余额变化与数据口径" }),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, b.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", { children: "期末余额" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "本期" }),
										/* @__PURE__ */ (0, b.jsx)("th", { children: "上期" })
									] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: Object.entries(fe).map(([e, t]) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, b.jsx)("th", { children: t }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: R(V.balances[e]) }),
										/* @__PURE__ */ (0, b.jsx)("td", { children: H.previous ? R(H.previous.balances[e]) : "无基准" })
									] }, e)) })]
								})
							}),
							/* @__PURE__ */ (0, b.jsxs)("p", { children: [
								"日均消费：本期 ",
								R(H.totals.spending / H.totals.days),
								H.prior ? `；上期 ${R(H.prior.spending / H.prior.days)}` : ""
							] }),
							/* @__PURE__ */ (0, b.jsx)("ul", { children: H.notices.map((e) => /* @__PURE__ */ (0, b.jsx)("li", { children: e }, e)) })
						]
					})
				]
			}))
		]
	});
}
function bn({ rows: e }) {
	return /* @__PURE__ */ (0, b.jsxs)("details", {
		className: "review-method",
		children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
			"日期收支明细 · ",
			e.length,
			" 笔"
		] }), /* @__PURE__ */ (0, b.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, b.jsxs)("table", {
				className: "review-table",
				children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("th", { children: "日期" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "收支 / 分类" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "事项 / 用途" })
				] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: e.date }),
					/* @__PURE__ */ (0, b.jsxs)("td", { children: [
						e.flow === "income" ? "收入" : "支出",
						" · ",
						e.name
					] }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.amount) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: e.note || "未填写" })
				] }, e.id)) })]
			})
		})]
	});
}
//#endregion
//#region app/weekly-ledger-view.tsx
function xn({ records: e, flow: t, projects: n }) {
	let r = e.filter((e) => e.type === "week").sort((e, t) => e.start.localeCompare(t.start));
	return /* @__PURE__ */ (0, b.jsxs)("details", {
		className: "review-method",
		open: !0,
		children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [t === "income" ? "每周收入变化" : "每周支出变化", " · 已保存复盘"] }), r.length ? /* @__PURE__ */ (0, b.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, b.jsxs)("table", {
				className: "review-table",
				children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("th", { children: "期间" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: t === "income" ? "收入" : "实际消费" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "较上期" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "收支结余" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "口径" })
				] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: r.map((e, i) => {
					let a = Ve(e, n), o = r[i - 1], s = o ? Ve(o, n) : null, c = t === "income" ? a.income : a.spending, l = s ? c - (t === "income" ? s.income : s.spending) : null;
					return /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsxs)("th", { children: [
							e.start,
							" 至 ",
							e.end
						] }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: R(c) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: l === null ? "首次基准" : R(l) }),
						/* @__PURE__ */ (0, b.jsx)("td", { children: R(a.surplus) }),
						/* @__PURE__ */ (0, b.jsxs)("td", { children: [
							a.days,
							" 天",
							s && s.days !== a.days ? ` / 上期 ${s.days} 天` : "",
							/* @__PURE__ */ (0, b.jsxs)("small", { children: ["含项目实付补计 ", R(a.projectPaid)] })
						] })
					] }, e.id);
				}) })]
			})
		}) : /* @__PURE__ */ (0, b.jsx)("p", {
			className: "review-caption",
			children: "尚未保存周复盘。"
		})]
	});
}
//#endregion
//#region app/review-overview.tsx
function Sn({ records: e, accounts: t, projects: n, onOpen: r }) {
	let i = He(e), a = i ? Xe(i, e, n) : null, o = Ke(e, n), s = We(t ?? i?.accounts ?? [], a?.previous?.accounts), c = (e) => e === null ? "首次基准" : `较上期 ${e > 0 ? "+" : ""}${R(e)}`, l = a && i ? [
		{
			title: "本周收入",
			value: a.totals.income,
			detail: c(a.prior ? a.totals.income - a.prior.income : null),
			tone: "blue"
		},
		{
			title: "本周实际消费",
			value: a.totals.spending,
			detail: `复盘净消费 ${R(a.totals.ordinary)} + 项目实付补计 ${R(a.totals.projectPaid)}`,
			tone: "green"
		},
		{
			title: "本周收支结余",
			value: a.totals.surplus,
			detail: "收入减消费；投资、应急划拨不计消费",
			tone: a.totals.surplus < 0 ? "red" : "green"
		},
		{
			title: "日常灵活资金",
			value: s.total,
			detail: s.total === null ? "请在账户用途中标记日常使用或小额支付" : `当前账户余额 · ${s.rows.map((e) => `${e.name} ${R(e.balance)}`).join(" + ")}；${s.delta === null ? "暂无同口径上期基准" : c(s.delta)}`,
			tone: "violet"
		}
	] : [];
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		"aria-label": "最近周复盘",
		className: "review-overview",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "section-title compact",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [
					/* @__PURE__ */ (0, b.jsx)("h3", { children: "最近周复盘" }),
					/* @__PURE__ */ (0, b.jsx)("p", { children: i ? `${i.start} 至 ${i.end} · ${a.totals.days} 天 · 已保存快照` : "尚未保存周复盘" }),
					a?.prior && /* @__PURE__ */ (0, b.jsxs)("p", { children: [
						"上期：",
						a.previous.start,
						" 至 ",
						a.previous.end,
						" · ",
						a.prior.days,
						" 天",
						a.prior.days === a.totals.days ? "" : " · 天数不同，金额不直接代表增减趋势"
					] })
				] }), /* @__PURE__ */ (0, b.jsx)("button", {
					type: "button",
					onClick: r,
					children: "查看周复盘"
				})]
			}),
			o.month && /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "review-month-income",
				"aria-label": "本月收入",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "本月收入 · 已记录" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: R(o.month.income) })] }), /* @__PURE__ */ (0, b.jsxs)("div", { children: [
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						o.month.start,
						" 至 ",
						o.month.limit,
						" · 截至 ",
						o.month.end
					] }),
					/* @__PURE__ */ (0, b.jsxs)("small", { children: [
						"10号账期 · 已保存周复盘汇总 · 已覆盖 ",
						o.month.coveredDays,
						"/",
						o.month.days,
						" 天"
					] }),
					o.month.coveredDays < o.month.days && /* @__PURE__ */ (0, b.jsx)("small", { children: "尚有未覆盖日期，当前金额不是完整月收入。" }),
					o.month.boundaryMissing && /* @__PURE__ */ (0, b.jsx)("small", { children: "跨账期周缺少收入日期，该周收入暂未计入本月。" })
				] })]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "overview-grid",
				children: l.map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
					className: `overview-card ${e.tone}`,
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: e.title }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: e.value === null ? "待关联账户" : R(e.value) }),
						/* @__PURE__ */ (0, b.jsx)("small", { children: e.detail })
					]
				}, e.title))
			}),
			o.rows.length > 0 && /* @__PURE__ */ (0, b.jsxs)("section", {
				"aria-label": "每周收支变化",
				className: "review-week-trend",
				children: [
					/* @__PURE__ */ (0, b.jsx)("h3", { children: "每周收支变化" }),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "review-week-table",
						children: /* @__PURE__ */ (0, b.jsxs)("table", { children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", { children: "复盘日期" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "每周收入" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "每周实际消费" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "每周收支结余" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "比较口径" })
						] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: [...o.rows].reverse().map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsxs)("th", {
								scope: "row",
								children: [
									e.record.start,
									" 至 ",
									e.record.end,
									/* @__PURE__ */ (0, b.jsxs)("small", { children: [e.days, " 天"] })
								]
							}),
							[
								"income",
								"spending",
								"surplus"
							].map((t) => /* @__PURE__ */ (0, b.jsxs)("td", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: R(e[t]) }), /* @__PURE__ */ (0, b.jsx)("small", { children: e.changes ? c(e.changes[t]).replace("较上期", "较上周") : "—" })] }, t)),
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.comparison })
						] }, e.record.id)) })] })
					}),
					/* @__PURE__ */ (0, b.jsx)("p", { children: "仅统计已保存周复盘；同周修订替换旧值，不重复累计。消费不含投资和应急划拨。" })
				]
			})
		]
	});
}
//#endregion
//#region app/review-activity-model.ts
function Cn(e, t = []) {
	let n = e.filter((e) => e.type === "week").map((e) => ({
		start: e.start,
		end: e.end,
		savedAt: e.savedAt,
		amounts: e.amounts,
		notes: e.notes,
		ledger: e.ledger ?? [],
		source: "已保存周复盘"
	}));
	for (let e of t) {
		if (!e.published || e.module !== "spending" || !e.reviewId.startsWith("week:") || !e.moduleDraft?.amounts) continue;
		let t = e.reviewId.slice(5), r = ut(e.after.monthlyRecords ?? [], e.after.datedEntries ?? [], t, e.asOf).rows;
		n.push({
			start: t,
			end: e.asOf,
			savedAt: e.savedAt,
			amounts: e.moduleDraft.amounts,
			notes: e.moduleDraft.notes ?? {},
			ledger: r,
			source: "支出模块已保存并更新"
		});
	}
	let r = /* @__PURE__ */ new Map();
	for (let e of n.sort((e, t) => e.savedAt.localeCompare(t.savedAt))) r.set(e.start, e);
	return [...r.values()].sort((e, t) => t.start.localeCompare(e.start));
}
function wn(e) {
	return I.map((t) => {
		let n = e.amounts[t.id], r = e.ledger.filter((e) => e.flow === "expense" && e.group === t.id), i = r.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100, a = n === null ? null : Math.round((n - i) * 100) / 100, o = [...new Set(r.map((e) => e.date))].sort();
		return {
			...t,
			amount: n,
			entries: r,
			dates: o,
			undated: a,
			note: e.notes[t.id] ?? ""
		};
	});
}
//#endregion
//#region app/review-activity.tsx
function Tn({ records: e, updates: t }) {
	let [n, r] = (0, _.useState)(""), i = Cn(e, t), a = i.find((e) => e.start === n) ?? i[0];
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "review-activity",
		"aria-label": "周复盘项目记录",
		children: [/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "section-title compact",
			children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "周复盘项目记录" }), a && /* @__PURE__ */ (0, b.jsxs)("label", { children: ["所属周 ", /* @__PURE__ */ (0, b.jsx)("select", {
				"aria-label": "项目记录所属周",
				value: a.start,
				onChange: (e) => r(e.target.value),
				children: i.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
					value: e.start,
					children: [
						e.start,
						" 至 ",
						e.end
					]
				}, e.start))
			})] })]
		}), a ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("p", { children: [
			a.source,
			" · 保存于 ",
			new Intl.DateTimeFormat("zh-CN", {
				timeZone: "Asia/Shanghai",
				year: "numeric",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit"
			}).format(new Date(a.savedAt))
		] }), /* @__PURE__ */ (0, b.jsx)("div", {
			className: "review-week-table",
			children: /* @__PURE__ */ (0, b.jsxs)("table", { children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "本期金额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "发生时间" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "事项 / 备注" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: wn(a).map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsxs)("th", {
					scope: "row",
					children: [e.name, /* @__PURE__ */ (0, b.jsx)("small", { children: e.flow === "transfer" ? "本期净划拨，非消费" : "本期净消费" })]
				}),
				/* @__PURE__ */ (0, b.jsxs)("td", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: e.amount === null ? "待补录" : R(e.amount) }), e.amount === 0 && /* @__PURE__ */ (0, b.jsx)("small", { children: "本期录入为 0" })] }),
				/* @__PURE__ */ (0, b.jsxs)("td", { children: [
					e.entries.length > 0 && /* @__PURE__ */ (0, b.jsxs)("details", { children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
						e.dates[0],
						e.dates.length > 1 ? ` 至 ${e.dates.at(-1)}` : "",
						" · ",
						e.entries.length,
						" 笔"
					] }), e.entries.map((e) => /* @__PURE__ */ (0, b.jsxs)("small", { children: [
						/* @__PURE__ */ (0, b.jsx)("time", {
							dateTime: e.date,
							children: e.date
						}),
						" · ",
						R(e.amount),
						e.note ? ` · ${e.note}` : ""
					] }, e.id))] }),
					e.undated !== null && e.undated !== 0 && /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						a.start,
						" 至 ",
						a.end
					] }), /* @__PURE__ */ (0, b.jsx)("small", { children: e.entries.length ? `${R(e.undated)} 未标具体日期` : "仅确认所属周，未标具体日期" })] }),
					!e.entries.length && (e.amount === 0 || e.amount === null) && /* @__PURE__ */ (0, b.jsx)("span", { children: "—" })
				] }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: e.note || "—" })
			] }, e.id)) })] })
		})] }) : /* @__PURE__ */ (0, b.jsx)("p", { children: "尚无已保存的周项目记录" })]
	});
}
//#endregion
//#region app/cycle-focus-model.ts
var En = [
	"projects",
	"bills",
	"balance",
	"accounts",
	"investments"
], Dn = (e, t, n) => ({
	id: e,
	name: t,
	fields: n
}), On = (e) => e.map((e) => Dn(e.id, e.name, {
	实际: R(e.current),
	目标: R(e.target),
	预算日期: e.dueDate || "未填",
	实际日期: e.actualDate || "未填"
})), kn = (e, t) => e.map((e) => Dn(e.id, e.name, {
	登记金额: R(e.amount),
	提醒: e.date || "未填",
	类型: e.kind,
	本月缴费: Object.hasOwn(e.payments ?? {}, t.slice(0, 7)) ? e.payments?.[t.slice(0, 7)] || "已缴" : "未标记"
})), An = (e, t) => [...e.map((e) => Dn("asset:" + e.id, e.name, { 资产: R(e.amount) })), ...t.map((e) => Dn("debt:" + e.id, e.name, { 负债: R(e.amount) }))], W = (e) => e.map((e) => Dn(e.id, e.name, { 账户余额: R(e.balance) })), jn = (e) => e.holdings.map((t) => Dn(t.id, t.name, { 持仓市值: R(pe(t, e)) }));
function Mn(e, t, n) {
	switch (e) {
		case "projects": return On(t.fundBuckets);
		case "bills": return kn(t.reminders, n);
		case "balance": return An(t.balanceAssets, t.liabilities);
		case "accounts": return W(t.accounts);
		case "investments": return jn(t);
	}
}
function Nn(e, t) {
	let n = [];
	for (let r of e) {
		let e = t?.find((e) => e.id === r.id);
		if (!e) {
			n.push(`${t ? "新增登记" : "首次记录"}：${r.name} · ${Object.entries(r.fields).map(([e, t]) => `${e} ${t}`).join("，")}`);
			continue;
		}
		let i = Object.entries(r.fields).filter(([t, n]) => e.fields[t] !== n).map(([t, n]) => `${t} ${e.fields[t]} → ${n}`);
		e.name !== r.name && i.unshift(`名称 ${e.name} → ${r.name}`), i.length && n.push(`${r.name}：${i.join("，")}`);
	}
	for (let r of t ?? []) e.some((e) => e.id === r.id) || n.push(`移出清单：${r.name}`);
	return n;
}
function Pn(e, t, n) {
	let r = Pe("month", e, 10), i = [];
	for (let t of n) if (!(!t.published || t.revisedWeek || !t.reviewId.startsWith("week:") || t.asOf > e)) for (let e of En) t.module && t.module !== e || i.push({
		scope: e,
		asOf: t.asOf,
		saved: t.savedAt,
		rows: Mn(e, t.after, t.asOf),
		before: Mn(e, t.before, t.asOf),
		note: e === "projects" || e === "bills" || e === "balance" ? t.moduleDraft?.focus?.notes?.[e] : void 0
	});
	for (let n of t) {
		if (n.type !== "week" || n.end > e) continue;
		let t = (e, t, r) => i.push({
			scope: e,
			rows: t,
			note: r,
			asOf: n.end,
			saved: n.savedAt
		}), r = n.focus;
		r?.checks.projects && t("projects", On(r.projects), r.notes.projects), r?.checks.bills && t("bills", kn(r.bills, n.end), r.notes.bills), r?.checks.balance && t("balance", An(r.assets, r.debts), r.notes.balance), n.accounts && t("accounts", W(n.accounts)), n.investments && t("investments", jn(n.investments));
	}
	i.sort((e, t) => e.asOf.localeCompare(t.asOf) || e.saved.localeCompare(t.saved));
	let a = [];
	for (let t = r.start; t <= r.limit;) {
		let n = Pe("week", t).limit, o = n < r.limit ? n : r.limit, s = En.map((n) => {
			let r = i.filter((e) => e.scope === n), a = r.filter((e) => e.asOf >= t && e.asOf <= o), s = a.at(-1);
			if (!s) return {
				scope: n,
				status: t > e ? "未到本周" : "未记录",
				lines: [],
				note: "",
				asOf: "",
				comparison: ""
			};
			let c = r.filter((e) => e.asOf < t).at(-1), l = c?.rows ?? a.find((e) => e.before)?.before, u = Nn(s.rows, l), d = !c && (!l || !u.length), f = d ? Nn(s.rows) : u, p = s.note ?? a.filter((e) => e.asOf === s.asOf && e.note !== void 0).at(-1)?.note ?? "";
			return {
				scope: n,
				status: d ? "首次基准" : f.length ? "有变化" : "已核对，无变化",
				lines: f,
				note: p,
				asOf: s.asOf,
				comparison: c ? `与 ${c.asOf} 核对记录相比` : d ? "本期清单" : "与本周首次保存前相比"
			};
		});
		a.push({
			start: t,
			end: o,
			sections: s
		});
		let c = /* @__PURE__ */ new Date(`${o}T00:00:00Z`);
		c.setUTCDate(c.getUTCDate() + 1), t = c.toISOString().slice(0, 10);
	}
	return {
		cycle: r,
		weeks: a
	};
}
//#endregion
//#region app/cycle-focus-history.tsx
function Fn({ today: e, records: t, updates: n, projects: r }) {
	let { cycle: i, weeks: a } = Pn(e, t, n), o = {
		projects: "大花费项目",
		bills: "账单与订阅",
		balance: "资产及负债明细",
		accounts: "现金账户",
		investments: "投资账户"
	};
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "cycle-journal",
		"aria-label": "本账期每周关键变化",
		children: [/* @__PURE__ */ (0, b.jsxs)("header", { children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "每周变化" }), /* @__PURE__ */ (0, b.jsxs)("span", { children: [
			i.start,
			" 至 ",
			i.limit,
			" · 10 号账期"
		] })] }), a.map((t) => {
			let n = t.end < e ? t.end : e, i = r.filter((e) => e.actualDate && e.actualDate >= t.start && e.actualDate <= n && e.current !== 0), a = C(i, t.start, n).total, s = t.start <= e && e <= t.end;
			return /* @__PURE__ */ (0, b.jsxs)("details", {
				open: s,
				className: "cycle-week",
				children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
					/* @__PURE__ */ (0, b.jsxs)("span", { children: [
						t.start.slice(5),
						" 至 ",
						t.end.slice(5)
					] }),
					/* @__PURE__ */ (0, b.jsx)("small", { children: s ? "本周" : t.start > e ? "未到本周" : t.sections.some((e) => e.asOf) ? "已核对" : "无核对记录" }),
					i.length > 0 && /* @__PURE__ */ (0, b.jsxs)("strong", { children: [
						"项目付款 ",
						i.length,
						" 笔"
					] })
				] }), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "cycle-body",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "cycle-paid",
							children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: "项目实付补计" }), /* @__PURE__ */ (0, b.jsx)("b", { children: R(a) })] }), i.length ? /* @__PURE__ */ (0, b.jsx)("ul", { children: i.map((e) => /* @__PURE__ */ (0, b.jsxs)("li", { children: [
								/* @__PURE__ */ (0, b.jsx)("time", { children: e.actualDate }),
								/* @__PURE__ */ (0, b.jsx)("span", { children: e.name }),
								/* @__PURE__ */ (0, b.jsx)("strong", { children: R(e.current) }),
								/* @__PURE__ */ (0, b.jsx)("small", { children: e.includedInLedger ? "已入账 · 不再加计" : "按付款日补计" })
							] }, e.id)) }) : /* @__PURE__ */ (0, b.jsx)("p", { children: "本周暂无已登记的项目付款。" })]
						}),
						/* @__PURE__ */ (0, b.jsx)("h4", { children: "复盘核对记录" }),
						/* @__PURE__ */ (0, b.jsx)("div", {
							className: "cycle-records",
							children: t.sections.map((e) => /* @__PURE__ */ (0, b.jsxs)("div", {
								className: `cycle-record cycle-${e.scope}`,
								children: [/* @__PURE__ */ (0, b.jsxs)("div", {
									className: "cycle-label",
									children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: o[e.scope] }), /* @__PURE__ */ (0, b.jsx)("small", { children: e.status })]
								}), /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "cycle-lines",
									children: [
										e.asOf && /* @__PURE__ */ (0, b.jsxs)("small", { children: [
											"截至 ",
											e.asOf,
											" · ",
											e.comparison
										] }),
										e.lines.length > 0 && /* @__PURE__ */ (0, b.jsx)("ul", { children: e.lines.map((e, t) => /* @__PURE__ */ (0, b.jsx)("li", { children: e }, t)) }),
										e.note && /* @__PURE__ */ (0, b.jsx)("p", { children: e.note })
									]
								})]
							}, e.scope))
						})
					]
				})]
			}, t.start);
		})]
	});
}
//#endregion
//#region app/review-note-model.ts
function In(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [e, r] of Object.entries(t)) r.trim() && n.set(e, {
		start: e,
		note: r
	});
	for (let t of e) t.type === "week" && n.set(t.start, {
		start: t.start,
		note: t.overallChange ?? "",
		reportEnd: t.end
	});
	return [...n.values()].sort((e, t) => t.start.localeCompare(e.start)).map((e) => ({
		...e,
		end: Pe("week", e.start).limit
	}));
}
function Ln(e) {
	if (e === void 0) return {};
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("周说明格式无效");
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		if (Pe("week", n).start !== n || typeof r != "string") throw Error("周说明日期或内容无效");
		t[n] = r;
	}
	return t;
}
function Rn(e, t, n, r) {
	if (Pe("week", n).start !== n) throw Error("请选择有效的复盘周");
	let i = `week:${n}`, a = { ...t }, o = e.some((e) => e.id === i);
	return o || !r.trim() ? delete a[n] : a[n] = r, {
		weeklyNotes: a,
		financeReviews: o ? e.map((e) => e.id === i ? {
			...e,
			overallChange: r.trim() ? r : void 0
		} : e) : e
	};
}
//#endregion
//#region app/weekly-note-history.tsx
function zn({ records: e, notes: t }) {
	let n = In(e, t), r = (e) => /* @__PURE__ */ (0, b.jsxs)("li", { children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsxs)("strong", { children: [
		/* @__PURE__ */ (0, b.jsx)("time", {
			dateTime: e.start,
			children: e.start
		}),
		" 至 ",
		/* @__PURE__ */ (0, b.jsx)("time", {
			dateTime: e.end,
			children: e.end
		})
	] }), /* @__PURE__ */ (0, b.jsx)("small", { children: e.reportEnd ? `周报截至 ${e.reportEnd}` : "单独保存的说明" })] }), /* @__PURE__ */ (0, b.jsx)("p", { children: e.note.trim() ? e.note : "本周未填写说明" })] }, e.start);
	return n.length ? /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "weekly-note-history",
		children: [/* @__PURE__ */ (0, b.jsx)("ol", {
			"aria-label": "最近两周记录",
			children: n.slice(0, 2).map(r)
		}), n.length > 2 && /* @__PURE__ */ (0, b.jsxs)("details", { children: [/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
			"更早记录（",
			n.length - 2,
			" 周）"
		] }), /* @__PURE__ */ (0, b.jsx)("ol", {
			"aria-label": "更早的周记录",
			children: n.slice(2).map(r)
		})] })]
	}) : /* @__PURE__ */ (0, b.jsx)("p", { children: "暂无周记录。" });
}
//#endregion
//#region app/monthly-budget-usage.ts
function Bn(e, t, n) {
	let r = (e) => Math.round(e * 100), i = (e) => e.reduce((e, t) => e + r(t), 0) / 100, a = i(n.rows.filter((e) => e.kind === "investment").map((e) => e[n.mode])), o = i(n.rows.filter((e) => e.kind === "emergency").map((e) => e[n.mode])), s = i([a, o]), c = i(n.rows.map((e) => e[n.mode])), l = i([t, s]);
	return {
		consumption: t,
		investment: a,
		emergency: o,
		reserved: s,
		budget: c,
		spending: l,
		surplus: i([e, -l]),
		remaining: i([c, -l])
	};
}
//#endregion
//#region app/finance-chart-model.ts
var Vn = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function Hn(e, t, n, r = 0) {
	let i = Bn(e, Vn([...t.map((e) => e.actual), r]), n), a = n.rows.map((e) => ({
		id: e.id,
		label: e.name,
		value: e[n.mode]
	})), o = n.rows.filter((e) => e.kind === "consumption").map((e) => ({
		id: e.id,
		label: e.name,
		plan: e[n.mode],
		value: Vn(t.filter((t) => mt(t) === e.id).map((e) => e.actual)),
		detail: "已记净消费"
	})), s = t.filter((e) => mt(e) === "unassigned");
	r && o.push({
		id: "project-payments",
		label: "大花费项目实付",
		plan: 0,
		value: r,
		detail: "按实际日期，不含已记账项目"
	}), s.some((e) => e.actual !== 0) && o.push({
		id: "unassigned",
		label: "待归类",
		plan: 0,
		value: Vn(s.map((e) => e.actual)),
		detail: "原账本未归类金额"
	});
	let c = j(n).rows.map((e) => ({
		id: e.id,
		label: e.name,
		value: e.annual
	})), l = [
		{
			label: "实际收入",
			value: e,
			kind: e < 0 ? "negative" : "positive"
		},
		{
			label: "实际净支出",
			value: -i.consumption,
			kind: i.consumption < 0 ? "positive" : "negative"
		},
		{
			label: "实际结余",
			value: Vn([e, -i.consumption]),
			kind: "end"
		}
	];
	return {
		monthly: o.filter((e) => e.value !== 0),
		budget: a,
		annual: c,
		waterfall: l,
		usage: i
	};
}
function Un(e) {
	let t = 0;
	return e.map((e) => {
		let n = e.kind === "start" || e.kind === "end" ? 0 : t, r = e.kind === "end" ? t : e.kind === "start" ? e.value : Vn([t, e.value]);
		return t = r, {
			...e,
			value: e.kind === "end" ? r : e.value,
			before: n,
			after: r
		};
	});
}
function Wn(e, t, n, r, i, a, o, s) {
	let c = (e) => Math.max(0, Math.min(100, e)), l = [
		{
			label: "结余保障",
			value: e > 0 ? c(t / e / .2 * 100) : 0,
			weight: 25
		},
		{
			label: "应急覆盖",
			value: c(r / Math.max(i, 1) * 100),
			weight: 25
		},
		{
			label: "负债健康",
			value: c(100 - a * 100),
			weight: 20
		},
		{
			label: "基金预留",
			value: e > 0 ? c(n / e / .45 * 100) : 0,
			weight: 20
		},
		{
			label: "投资保值",
			value: s > 0 ? c(o / s * 100) : 0,
			weight: 10
		}
	];
	return {
		dimensions: l,
		score: Math.round(l.reduce((e, t) => e + t.value * t.weight / 100, 0))
	};
}
//#endregion
//#region app/bill-calendar-model.ts
function Gn(e, t, n) {
	return n ? e.flatMap((e) => [...new Set([e.date.slice(0, 7), ...Object.keys(e.payments ?? {})])].flatMap((t) => Kn([e], t)).map((e) => ({
		...e,
		date: e.paidDate || e.date
	})).filter((e) => e.date.length === 10 && e.date >= n.start && e.date <= n.end)) : Kn(e, t);
}
function Kn(e, t) {
	return e.filter((e) => e.date.startsWith(t + "-") || _e(e, t)).map((e) => {
		let n = _e(e, t), r = e.payments?.[t] ?? "";
		return {
			date: e.date.startsWith(t + "-") ? e.date : r || t,
			item: e.name,
			inflow: e.kind === "定存" ? e.amount : 0,
			outflow: e.kind === "定存" ? 0 : e.amount,
			kind: "提醒，非新增记账",
			paid: e.kind === "定存" ? void 0 : n,
			paidDate: r
		};
	});
}
//#endregion
//#region app/budget-completion-model.ts
function qn(e, t, n, r = [], i = []) {
	let a = ue(n), o = sn(r, i).filter((e) => e.start <= a.end && e.end >= a.start);
	return Object.fromEntries(e.rows.map((e) => {
		let n = e.kind, r = e.kind === "consumption" ? t.filter((t) => mt(t) === e.id).map((e) => e.actual) : o.map((e) => cn(e, n === "investment" ? "investment" : "emergency", a.start, a.end)), i = r.reduce((e, t) => e + Math.round((t ?? 0) * 100), 0) / 100;
		return [e.id, {
			actual: i,
			completed: i > 0,
			uncertain: r.some((e) => e === null)
		}];
	}));
}
//#endregion
//#region app/accounting-ledger-model.ts
var Jn = (e) => Math.round(e * 100);
function Yn(e, t, n = [], r = []) {
	let i = new Map(e.map((e) => [e.id, {
		...e,
		salary: 0,
		otherIncome: 0,
		budgets: []
	}])), a = [], o = 0, s = (t) => (i.has(t) || i.set(t, {
		...e[0],
		id: t,
		label: `${t}账期`,
		salary: 0,
		otherIncome: 0,
		stockIncome: 0,
		budgets: []
	}), i.get(t)), c = (e, t, n) => {
		Jn(n) !== 0 && s(e).budgets.push({
			...t,
			id: `${e}:${s(e).budgets.length}:${t.id}`,
			actual: Jn(n) / 100
		});
	}, l = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = s(n.id);
		for (let r of ["salary", "otherIncome"]) e[r] = (Jn(n[r]) - t.filter((e) => e.flow === "income" && e.categoryId === r && e.date.startsWith(n.id + "-")).reduce((e, t) => e + Jn(t.amount), 0)) / 100, e[r] !== 0 && o++;
		for (let e of n.budgets) {
			if (e.reviewPeriod) {
				let t = e.reviewPeriod, n = l.get(t.id) ?? {
					start: t.start,
					end: t.end,
					rows: []
				};
				n.rows.push(e), l.set(t.id, n);
				continue;
			}
			let r = t.filter((t) => t.flow === "expense" && t.categoryId === e.id && t.date.startsWith(n.id + "-")).reduce((e, t) => e + Jn(t.amount), 0);
			Jn(e.actual) !== r && o++, c(n.id, e, (Jn(e.actual) - r) / 100);
		}
	}
	let u = t.filter((e) => e.flow === "expense").map((t) => ({
		entry: t,
		row: e.find((e) => e.id === t.date.slice(0, 7))?.budgets.find((e) => e.id === t.categoryId)
	}));
	for (let e of t) {
		let t = F(e.date);
		if (e.flow === "income") {
			let n = e.categoryId === "salary" ? "salary" : "otherIncome";
			s(t)[n] = (Jn(s(t)[n]) + Jn(e.amount)) / 100;
		}
	}
	for (let { entry: e, row: t } of u) t && c(F(e.date), t, e.amount);
	let d = sn(n, r);
	for (let [e, t] of l) {
		let n = u.filter((e) => e.entry.date >= t.start && e.entry.date <= t.end), r = d.find((e) => e.start === t.start && e.end === t.end), i = F(t.start), o = F(t.end);
		for (let s of new Set(t.rows.map(mt))) {
			let l = t.rows.filter((e) => mt(e) === s), u = l[0], d = n.filter((e) => e.row && mt(e.row) === s), f = (l.reduce((e, t) => e + Jn(t.actual), 0) + d.reduce((e, t) => e + Jn(t.entry.amount), 0)) / 100;
			for (let t of new Set([i, o])) {
				let n = ue(t), l = d.filter((e) => F(e.entry.date) === t).reduce((e, t) => e + Jn(t.entry.amount), 0), p = Jn(f) === d.reduce((e, t) => e + Jn(t.entry.amount), 0), m = i === o ? f : p ? l / 100 : r && s !== "unassigned" ? cn({
					...r,
					amounts: {
						...r.amounts,
						[s]: f
					}
				}, s, n.start, n.end) : f === 0 ? 0 : null;
				if (m === null) {
					a.push(`${e} ${u.name} 缺少10日前后的归属`);
					continue;
				}
				c(t, u, (Jn(m) - l) / 100);
			}
		}
	}
	return {
		months: [...i.values()].sort((e, t) => e.id.localeCompare(t.id)),
		warnings: [...new Set(a)],
		undatedCount: o
	};
}
//#endregion
//#region app/review-update-history.tsx
function Xn({ updates: e, onExport: t }) {
	return /* @__PURE__ */ (0, b.jsxs)("details", {
		className: "review-method",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
				"更新历史与趋势 · ",
				e.length,
				" 次"
			] }),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, b.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, b.jsx)("th", { children: "数据截至 / 保存时间" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "范围" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "现金" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "投资" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "负债" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "净资产" }),
						/* @__PURE__ */ (0, b.jsx)("th", { children: "完整版本" })
					] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: [...e].reverse().map((e) => {
						let n = Kt(e.after);
						return /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsxs)("th", { children: [e.asOf, /* @__PURE__ */ (0, b.jsx)("small", { children: new Date(e.savedAt).toLocaleString("zh-CN") })] }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.revisedWeek ? "原周修订" : e.module ? `${Ot[e.module]}更新` : e.published ? "全部更新" : "仅存报告" }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: R(n.cash) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: R(n.investments) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: R(n.debt) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: R(n.netWorth) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "data-actions",
								children: [/* @__PURE__ */ (0, b.jsx)("button", {
									type: "button",
									className: "secondary-button",
									onClick: () => t(e, "before"),
									children: "导出更新前"
								}), /* @__PURE__ */ (0, b.jsx)("button", {
									type: "button",
									className: "secondary-button",
									onClick: () => t(e, "after"),
									children: "导出更新后"
								})]
							}) })
						] }, e.id);
					}) })]
				})
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "review-caption",
				children: "每次保存保留更新前后完整数据，含同周修订。仅存报告不会改变表内看板余额；不同日期的整期更新用于趋势比较。"
			})
		]
	});
}
//#endregion
//#region app/finance-save-model.ts
var Zn = "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份";
function Qn(e) {
	let t = { ...e };
	return delete t._localSave, t;
}
function $n(e) {
	return e._localSave?.cloudPending === !0;
}
function er(e, t, n, r = !1, i = (/* @__PURE__ */ new Date()).toISOString(), a) {
	let o = e.getItem(t), s = null;
	try {
		s = o ? JSON.parse(o) : null;
	} catch {}
	if (a !== void 0 && JSON.stringify(s ? Qn(s) : null) !== a) throw Error(Zn);
	let c = Qn(n), l = !s || JSON.stringify(Qn(s)) !== JSON.stringify(c), u = {
		updatedAt: l ? i : s?._localSave?.updatedAt ?? i,
		cloudPending: !r && (l || !!(s && $n(s)))
	};
	return e.setItem(t, JSON.stringify({
		...c,
		_localSave: u
	})), u;
}
function tr(e, t, n) {
	let r = e.getItem(t);
	if (!r) return !1;
	let i = JSON.parse(r);
	return JSON.stringify(Qn(i)) === JSON.stringify(Qn(n)) ? (er(e, t, i, !0), !0) : !1;
}
function nr(e) {
	return JSON.stringify({
		data: Qn(e.data),
		snapshots: e.snapshots,
		monthlyArchives: e.monthlyArchives
	});
}
function rr(e, t) {
	let n = new Date(e.exportedAt).toISOString().replace(/[:.]/g, "-"), { version: r, exportedAt: i, data: a, snapshots: o, monthlyArchives: s } = e, c = a, l = (e) => Array.isArray(c[e]) ? c[e].length : 0, u = {
		ledgerMonths: l("monthlyRecords"),
		datedEntries: l("datedEntries"),
		reviews: l("financeReviews"),
		updates: l("reviewUpdates"),
		weeklyNotes: c.weeklyNotes && typeof c.weeklyNotes == "object" ? Object.keys(c.weeklyNotes).length : 0,
		snapshots: o.length,
		monthlyArchives: s.length
	};
	return {
		name: `personal-finance-full-${n}-${t}.json`,
		content: JSON.stringify({
			version: r,
			exportedAt: i,
			data: a,
			snapshots: o,
			monthlyArchives: s,
			backupSummary: u
		}, null, 2),
		summary: u
	};
}
function ir(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.monthId);
		(!e || n.savedAt > e.savedAt) && t.set(n.monthId, n);
	}
	return [...t.values()];
}
//#endregion
//#region app/salary-model.ts
var ar = 13e3, or = "2026-10";
function sr(e, t, n) {
	return e.map((e) => e.id >= n ? {
		...e,
		salary: t
	} : e);
}
function cr(e, t, n) {
	return n === 1 ? {
		salary: t,
		records: e
	} : {
		salary: ar,
		records: sr(e, ar, or)
	};
}
//#endregion
//#region app/page.tsx
var G = [
	"#1f5fbf",
	"#07835f",
	"#b7791f",
	"#6852bd",
	"#c53030",
	"#2b6cb0",
	"#0f766e",
	"#805ad5"
], lr = [
	{
		id: "icbc2616",
		name: "工行 2616",
		type: "银行卡",
		balance: 1479.79,
		purpose: "工资主账户",
		liquid: !0
	},
	{
		id: "yu-ebao-3034",
		name: "余额宝 - 3034",
		type: "支付宝",
		balance: 6709.62,
		purpose: "旅游/余额宝",
		liquid: !0
	},
	{
		id: "yu-ebao-8514",
		name: "余额宝 - 8514",
		type: "支付宝",
		balance: 5e3,
		purpose: "去A股",
		liquid: !0
	},
	{
		id: "wechat-3034",
		name: "微信 - 3034",
		type: "微信",
		balance: 0,
		purpose: "日常零钱",
		liquid: !0
	},
	{
		id: "cash",
		name: "现金",
		type: "现金",
		balance: 0,
		purpose: "备用",
		liquid: !0
	},
	{
		id: "wechat-8514",
		name: "微信 - 8514",
		type: "微信",
		balance: 0,
		purpose: "待填写用途",
		liquid: !0
	},
	{
		id: "icbc7768",
		name: "工行7768",
		type: "银行卡",
		balance: 0,
		purpose: "储蓄",
		liquid: !0
	},
	{
		id: "icbc8615",
		name: "工行8615",
		type: "银行卡",
		balance: 0,
		purpose: "储蓄",
		liquid: !0
	},
	{
		id: "boc8292",
		name: "中国银行8292",
		type: "银行卡",
		balance: 4389.26,
		purpose: "去美股",
		liquid: !0
	},
	{
		id: "cmb",
		name: "招商银行",
		type: "银行卡",
		balance: 0,
		purpose: "储蓄",
		liquid: !0
	}
], ur = [
	{
		id: "rent",
		name: "房租",
		plan: 1800,
		actual: 1800,
		required: !0,
		fixed: !0
	},
	{
		id: "food",
		name: "吃饭",
		plan: 900,
		actual: 620,
		required: !0,
		fixed: !1
	},
	{
		id: "transport",
		name: "交通",
		plan: 300,
		actual: 180,
		required: !0,
		fixed: !1
	},
	{
		id: "phone",
		name: "话费",
		plan: 120,
		actual: 120,
		required: !0,
		fixed: !0
	},
	{
		id: "sub",
		name: "订阅",
		plan: 160,
		actual: 98,
		required: !1,
		fixed: !0
	},
	{
		id: "daily",
		name: "日用品",
		plan: 350,
		actual: 210,
		required: !0,
		fixed: !1
	},
	{
		id: "snack",
		name: "零食",
		plan: 180,
		actual: 110,
		required: !1,
		fixed: !1
	},
	{
		id: "fun",
		name: "娱乐",
		plan: 290,
		actual: 150,
		required: !1,
		fixed: !1
	},
	{
		id: "parents",
		name: "孝敬父母",
		plan: 400,
		actual: 400,
		required: !0,
		fixed: !0
	}
];
function dr(e = {}) {
	return ur.map((t) => ({
		...t,
		actual: e[t.id] ?? 0
	}));
}
var fr = [
	{
		id: "2026-06",
		label: "2026年6月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: ur.map((e) => ({ ...e }))
	},
	{
		id: "2026-07",
		label: "2026年7月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: dr()
	},
	{
		id: "2026-08",
		label: "2026年8月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: dr()
	},
	{
		id: "2026-09",
		label: "2026年9月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: dr()
	},
	{
		id: "2026-10",
		label: "2026年10月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: dr()
	},
	{
		id: "2026-11",
		label: "2026年11月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: dr()
	},
	{
		id: "2026-12",
		label: "2026年12月",
		salary: ar,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: dr()
	}
], pr = [
	{
		id: "ashare",
		name: "A股组合",
		market: "A股",
		cost: 16500,
		value: 18500,
		currency: "CNY"
	},
	{
		id: "us",
		name: "美股组合",
		market: "美股",
		cost: 1200,
		value: 1280,
		currency: "USD"
	},
	{
		id: "hk",
		name: "港股组合",
		market: "港股",
		cost: 0,
		value: 0,
		currency: "HKD"
	}
], mr = [
	{
		id: "house-debt",
		name: "房子负债",
		amount: 0
	},
	{
		id: "car-debt",
		name: "车子负债",
		amount: 0
	},
	{
		id: "other-debt",
		name: "其他负债",
		amount: 0
	}
], hr = [
	{
		id: "house-asset",
		name: "房产资产",
		amount: 0,
		note: "房产估值"
	},
	{
		id: "car-asset",
		name: "车子资产",
		amount: 0,
		note: "车辆残值"
	},
	{
		id: "other-asset",
		name: "其他资产",
		amount: 0,
		note: "未归类资产"
	}
], gr = [
	{
		id: "rent-reminder",
		name: "房租提醒",
		date: "2026-06-30",
		amount: 1800,
		kind: "房租"
	},
	{
		id: "sub-reminder",
		name: "订阅服务检查",
		date: "2026-06-18",
		amount: 98,
		kind: "订阅"
	},
	{
		id: "deposit-reminder",
		name: "定期存款到期提醒",
		date: "2026-07-12",
		amount: 2e3,
		kind: "定存"
	}
], _r = [
	{
		id: "travel",
		name: "旅游基金",
		target: 18e3,
		current: 3e3,
		monthly: 3e3,
		actualMonthly: 3e3
	},
	{
		id: "learning",
		name: "学习成长",
		target: 12e3,
		current: 0,
		monthly: 0,
		actualMonthly: 0
	},
	{
		id: "parent-saving",
		name: "父母储蓄",
		target: 0,
		current: 0,
		monthly: 0,
		actualMonthly: 0
	},
	{
		id: "partner",
		name: "伴侣基金",
		target: 0,
		current: 0,
		monthly: 0,
		actualMonthly: 0
	},
	{
		id: "emergency-goal",
		name: "应急储备",
		target: 13500,
		current: 2e3,
		monthly: 2e3,
		actualMonthly: 0
	}
], vr = [
	"应急",
	"旅行",
	"搬家",
	"分期",
	"投资",
	"家庭",
	"其他"
], yr = [
	{
		id: "hard-emergency",
		name: "硬应急金",
		kind: "应急",
		target: 4500,
		current: 0,
		dueDate: "2026-07-31",
		locked: !0,
		note: "最低 1 个月必要支出，禁止挪作投资"
	},
	{
		id: "moving-2026-08",
		name: "8月搬家",
		kind: "搬家",
		target: 1e3,
		current: 0,
		dueDate: "2026-08-15",
		locked: !0,
		note: "8月中旬预计支出"
	},
	{
		id: "travel-2026-10",
		name: "10月大旅行",
		kind: "旅行",
		target: 8e3,
		current: 0,
		dueDate: "2026-10-01",
		locked: !0,
		note: "总共两次大旅行之一"
	},
	{
		id: "travel-2026-12",
		name: "12月大旅行",
		kind: "旅行",
		target: 8e3,
		current: 0,
		dueDate: "2026-12-01",
		locked: !0,
		note: "总共两次大旅行之一"
	},
	{
		id: "phone-installment",
		name: "手机三期分期",
		kind: "分期",
		target: 2490,
		current: 0,
		dueDate: "2026-10-31",
		locked: !0,
		note: "8-10月，每期约 830"
	},
	{
		id: "small-trips",
		name: "小旅行上限",
		kind: "旅行",
		target: 3e3,
		current: 0,
		dueDate: "2026-12-31",
		locked: !1,
		note: "最多两次，每次约 1500；现金紧张时取消"
	}
], br = [
	{
		id: "debt-strategy",
		name: "债务策略",
		score: 70
	},
	{
		id: "insurance",
		name: "保险管理",
		score: 20
	},
	{
		id: "data-quality",
		name: "数据质量",
		score: 55
	},
	{
		id: "rules-engine",
		name: "规则引擎",
		score: 35
	}
], xr = [
	"salary",
	"spendingPlan",
	"travelSaving",
	"learningSaving",
	"parentSaving",
	"partnerSaving",
	"emergencyFund",
	"aSharePlan",
	"usSharePlan",
	"hkSharePlan"
], Sr = "2026-06", Cr = "personal-finance-management-data-v2", wr = "personal-finance-management-snapshots-v1", Tr = "personal-finance-management-monthly-archives-v1", Er = "personal-finance-management-cloud-sync-v1", Dr = "personal-finance-management-cloud-passphrase-v1", Or = "personal-finance-management-sync.json", kr = [
	{
		id: "income",
		title: "收入",
		desc: "税后工资、实际到账、炒股月结算记录"
	},
	{
		id: "spending",
		title: "支出",
		desc: "实际花费、必要支出、可取消支出"
	},
	{
		id: "cashflow",
		title: "现金流预测",
		desc: "当前预算与可自由动用现金"
	},
	{
		id: "accounts",
		title: "账户管理",
		desc: "银行卡、支付宝、微信、现金余额可编辑"
	},
	{
		id: "budget",
		title: "预算管理",
		desc: "完整月度与年度分配、月份现金流"
	},
	{
		id: "investment",
		title: "投资管理",
		desc: "A股、美股、港股市值和投入计划"
	},
	{
		id: "balance",
		title: "资产负债表",
		desc: "总资产、负债项可增删编辑"
	},
	{
		id: "emergency",
		title: "应急&学习金",
		desc: "应急储备覆盖与每月学习用途分开核算"
	},
	{
		id: "reminders",
		title: "账单与提醒",
		desc: "提前 7 天提醒账单和到期事项"
	},
	{
		id: "goals",
		title: "目标管理",
		desc: "旅游、学习、父母储蓄、伴侣基金和大额支出目标"
	},
	{
		id: "fundBuckets",
		title: "大花费项目",
		desc: "旅行、搬家、分期、应急金和待投资金隔离"
	},
	{
		id: "reports",
		title: "财务报表",
		desc: "收入、支出、结余、投资表现"
	},
	{
		id: "periodReview",
		title: "周期复盘",
		desc: "九类数据更新、周月季度对比和下期动作"
	},
	{
		id: "weeklyChanges",
		title: "每周整体变化说明",
		desc: "按周回看财务变化、原因和下周安排"
	},
	{
		id: "monthlyArchive",
		title: "月度存档",
		desc: "保存每月收入、支出、账户余额和净资产变化"
	},
	{
		id: "cloudSync",
		title: "云同步",
		desc: "用加密 GitHub Gist 跨电脑保存和恢复数据"
	},
	{
		id: "health",
		title: "健康评分",
		desc: "100 分制财务健康状态"
	},
	{
		id: "future",
		title: "数据能力",
		desc: "保险、债务策略、规则引擎、数据质量"
	}
];
function K(e) {
	return new Intl.NumberFormat("zh-CN", {
		style: "currency",
		currency: "CNY",
		maximumFractionDigits: 0
	}).format(Number.isFinite(e) ? e : 0);
}
function Ar(e, t = 0, n = 100) {
	return Math.min(n, Math.max(t, Number.isFinite(e) ? e : t));
}
function jr(e) {
	let t = Number(e);
	return Number.isFinite(t) ? t : 0;
}
function Mr(e) {
	return `${Ar(e * 100).toFixed(0)}%`;
}
function Nr(e) {
	return Number.isFinite(e) ? `${(e * 100).toFixed(1)}%` : "0.0%";
}
function Pr(e) {
	return e.replace("2026年", "").replace("月", "月");
}
function Fr(e, t) {
	let [n, r] = e.split("-"), i = Number(n), a = Number(r);
	if (!Number.isFinite(i) || !Number.isFinite(a)) return e;
	let o = new Date(Date.UTC(i, a - 1 + t, 1));
	return `${o.getUTCFullYear()}-${String(o.getUTCMonth() + 1).padStart(2, "0")}`;
}
function Ir(e) {
	let [t, n] = e.split("-"), r = Number(t), i = Number(n);
	return !Number.isFinite(r) || !Number.isFinite(i) ? e : `${r}年${i}月`;
}
function Lr(e) {
	return e.salary + Math.max(e.stockIncome, 0) + e.otherIncome;
}
function Rr(e) {
	return e.budgets.reduce((e, t) => e + t.actual, 0);
}
function zr(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase();
	return t.includes("余额宝") && t.includes("8514") || t.includes("a股") ? "aShare" : t.includes("中国银行") && t.includes("8292") || t.includes("美股") || t.includes("us stock") || t.includes("us-stock") ? "usShare" : null;
}
function Br(e) {
	return zr(e) !== null;
}
function Vr(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase();
	return !Br(e) && (t.includes("旅游") || t.includes("旅行"));
}
function Hr(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase();
	return !Br(e) && (t.includes("学习") || t.includes("教育") || t.includes("成长"));
}
function Ur(e) {
	if (Br(e)) return "投资待投金";
	let t = `${e.name} ${e.type} ${e.purpose}`;
	return /应急|紧急/.test(t) ? "应急储备" : Vr(e) ? "旅游专项" : Hr(e) ? "学习专项" : /伴侣|情侣|共同|父母|家用|家庭/.test(t) ? "家庭专项" : null;
}
function Wr(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase().replace(/\s+/g, ""), n = e.id === "icbc2616" || t.includes("工行2616"), r = t.includes("微信") || t.includes("现金"), i = t.includes("银行卡") || t.includes("银行") || t.includes("工行"), a = t.includes("余额宝");
	return !n && !r && (i || a);
}
function Gr(e) {
	let t = {
		travelCurrent: 0,
		travelMonthly: 0,
		travelActualMonthly: 0,
		learningCurrent: 0,
		learningMonthly: 0,
		learningActualMonthly: 0,
		parentCurrent: 0,
		parentMonthly: 0,
		parentActualMonthly: 0,
		partnerCurrent: 0,
		partnerMonthly: 0,
		partnerActualMonthly: 0,
		emergencyCurrent: 0,
		emergencyMonthly: 0,
		emergencyActualMonthly: 0,
		otherCurrent: 0,
		otherMonthly: 0,
		otherActualMonthly: 0,
		hasTravel: !1,
		hasLearning: !1,
		hasParent: !1,
		hasPartner: !1,
		hasEmergency: !1
	};
	for (let n of e) {
		let e = St(n);
		e === "travel" ? (t.travelCurrent += n.current, t.travelMonthly += n.monthly, t.travelActualMonthly += n.actualMonthly, t.hasTravel = !0) : e === "learning" ? (t.learningCurrent += n.current, t.learningMonthly += n.monthly, t.learningActualMonthly += n.actualMonthly, t.hasLearning = !0) : e === "parent" ? (t.parentCurrent += n.current, t.parentMonthly += n.monthly, t.parentActualMonthly += n.actualMonthly, t.hasParent = !0) : e === "partner" ? (t.partnerCurrent += n.current, t.partnerMonthly += n.monthly, t.partnerActualMonthly += n.actualMonthly, t.hasPartner = !0) : e === "emergency" ? (t.emergencyCurrent += n.current, t.emergencyMonthly += n.monthly, t.emergencyActualMonthly += n.actualMonthly, t.hasEmergency = !0) : e === "other" && (t.otherCurrent += n.current, t.otherMonthly += n.monthly, t.otherActualMonthly += n.actualMonthly);
	}
	return t;
}
function Kr(e, t) {
	let n = e.find((e) => St(e) === "emergency")?.id, r = t.rows.find((e) => e.id === "emergency")?.[t.mode] ?? 0;
	return e.map((e) => St(e) === "emergency" ? {
		...e,
		monthly: e.id === n ? r : 0
	} : e);
}
function qr(e) {
	let t = (Array.isArray(e) ? e : []).map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e, r = typeof n.monthly == "number" ? n.monthly : 0;
		return {
			id: typeof n.id == "string" && n.id.trim() ? n.id : `goal-${t}`,
			name: typeof n.name == "string" && n.name.trim() ? n.name : `目标 ${t + 1}`,
			target: typeof n.target == "number" ? n.target : 0,
			current: typeof n.current == "number" ? n.current : 0,
			monthly: r,
			actualMonthly: typeof n.actualMonthly == "number" ? n.actualMonthly : r,
			...n.parentReviewAmounts === void 0 ? {} : { parentReviewAmounts: Dt(n.parentReviewAmounts) }
		};
	}).filter((e) => e !== null), n = t.length ? t : _r, r = n.some((e) => St(e) === "parent") ? n : (() => {
		let e = _r.find((e) => e.id === "parent-saving");
		return e ? [...n, e] : n;
	})();
	if (r.some((e) => St(e) === "partner")) return r;
	let i = _r.find((e) => e.id === "partner");
	return i ? [...r, i] : r;
}
function Jr(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e;
		return {
			id: typeof n.id == "string" && n.id ? n.id : `liability-${t + 1}`,
			name: typeof n.name == "string" && n.name.trim() ? n.name : `负债项 ${t + 1}`,
			amount: typeof n.amount == "number" ? n.amount : 0
		};
	}).filter((e) => e !== null) : [];
}
function Yr(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e;
		return {
			id: typeof n.id == "string" && n.id ? n.id : `balance-asset-${t + 1}`,
			name: typeof n.name == "string" && n.name.trim() ? n.name : `资产项 ${t + 1}`,
			amount: typeof n.amount == "number" ? n.amount : 0,
			note: typeof n.note == "string" ? n.note : ""
		};
	}).filter((e) => e !== null) : [];
}
function Xr(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e, r = vr.includes(n.kind) ? n.kind : "其他";
		return {
			id: typeof n.id == "string" && n.id ? n.id : `fund-bucket-${t + 1}`,
			name: typeof n.name == "string" && n.name.trim() ? n.name : `大花费项目 ${t + 1}`,
			kind: r,
			target: typeof n.target == "number" ? n.target : 0,
			current: typeof n.current == "number" ? n.current : 0,
			dueDate: typeof n.dueDate == "string" ? n.dueDate : "",
			actualDate: typeof n.actualDate == "string" ? n.actualDate : "",
			includedInLedger: n.includedInLedger === !0,
			locked: typeof n.locked == "boolean" ? n.locked : !0,
			note: typeof n.note == "string" ? n.note : "",
			fundingAccountId: typeof n.fundingAccountId == "string" ? n.fundingAccountId : ""
		};
	}).filter((e) => e !== null) : [];
}
function Zr(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e;
		return {
			id: typeof n.id == "string" && n.id ? n.id : `archive-account-${t + 1}`,
			name: typeof n.name == "string" && n.name.trim() ? n.name : `账户 ${t + 1}`,
			type: typeof n.type == "string" ? n.type : "",
			balance: typeof n.balance == "number" ? n.balance : 0,
			purpose: typeof n.purpose == "string" ? n.purpose : "",
			liquid: typeof n.liquid == "boolean" ? n.liquid : !0
		};
	}).filter((e) => e !== null) : [];
}
function Qr(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e, r = typeof n.monthId == "string" && n.monthId ? n.monthId : "";
		return r ? {
			id: typeof n.id == "string" && n.id ? n.id : `${r}-${t}`,
			monthId: r,
			label: typeof n.label == "string" && n.label ? n.label : Ir(r),
			savedAt: typeof n.savedAt == "string" && n.savedAt ? n.savedAt : (/* @__PURE__ */ new Date()).toISOString(),
			income: typeof n.income == "number" ? n.income : 0,
			spending: typeof n.spending == "number" ? n.spending : 0,
			allocation: typeof n.allocation == "number" ? n.allocation : 0,
			surplus: typeof n.surplus == "number" ? n.surplus : 0,
			accountTotal: typeof n.accountTotal == "number" ? n.accountTotal : 0,
			totalAssets: typeof n.totalAssets == "number" ? n.totalAssets : 0,
			netWorth: typeof n.netWorth == "number" ? n.netWorth : 0,
			totalDebt: typeof n.totalDebt == "number" ? n.totalDebt : 0,
			emergencyFund: typeof n.emergencyFund == "number" ? n.emergencyFund : 0,
			savings: typeof n.savings == "number" ? n.savings : 0,
			accounts: Zr(n.accounts)
		} : null;
	}).filter((e) => e !== null).sort((e, t) => t.monthId.localeCompare(e.monthId) || t.savedAt.localeCompare(e.savedAt)) : [];
}
function $r(e) {
	if (!e || typeof e != "object") return {
		gistId: "",
		token: "",
		autoSync: !1,
		rememberPassphrase: !1
	};
	let t = e;
	return {
		gistId: typeof t.gistId == "string" ? t.gistId : "",
		token: typeof t.token == "string" ? t.token : "",
		autoSync: !!t.autoSync,
		rememberPassphrase: !!t.rememberPassphrase,
		lastPushedAt: typeof t.lastPushedAt == "string" ? t.lastPushedAt : void 0,
		lastPulledAt: typeof t.lastPulledAt == "string" ? t.lastPulledAt : void 0
	};
}
function ei(e) {
	return mr.map((t) => ({
		...t,
		amount: t.id === "house-debt" ? e.houseDebt ?? 0 : t.id === "car-debt" ? e.carDebt ?? 0 : e.otherDebt ?? 0
	}));
}
function ti(e, t) {
	let [n, r] = e.split("-"), [i, a] = t.split("-"), o = Number(n), s = Number(r), c = Number(i), l = Number(a);
	return [
		o,
		s,
		c,
		l
	].every(Number.isFinite) ? Math.max(1, (c - o) * 12 + l - s + 1) : 1;
}
function ni(e) {
	return new Date(e).toLocaleString("zh-CN", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function ri(e) {
	return e > 0 ? `+${K(e)}` : e < 0 ? `-${K(Math.abs(e))}` : K(0);
}
function ii(e) {
	return e > 0 ? "positive" : e < 0 ? "negative" : "calculated-cell";
}
function ai(e) {
	return [...e].sort((e, t) => e.monthId.localeCompare(t.monthId) || e.savedAt.localeCompare(t.savedAt));
}
function oi(e, t) {
	return ai(e).filter((e) => e.monthId < t).at(-1);
}
function si(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return window.btoa(t);
}
function ci(e) {
	let t = window.atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e += 1) n[e] = t.charCodeAt(e);
	return n;
}
async function li(e, t, n) {
	let r = new TextEncoder().encode(e), i = await window.crypto.subtle.importKey("raw", r, "PBKDF2", !1, ["deriveKey"]);
	return window.crypto.subtle.deriveKey({
		name: "PBKDF2",
		hash: "SHA-256",
		salt: t,
		iterations: n
	}, i, {
		name: "AES-GCM",
		length: 256
	}, !1, ["encrypt", "decrypt"]);
}
async function ui(e, t) {
	let n = window.crypto.getRandomValues(new Uint8Array(16)), r = window.crypto.getRandomValues(new Uint8Array(12)), i = 18e4, a = await li(t, n, i), o = new TextEncoder().encode(JSON.stringify(e)), s = await window.crypto.subtle.encrypt({
		name: "AES-GCM",
		iv: r
	}, a, o);
	return {
		version: 1,
		app: "personal-finance-management",
		encryptedAt: (/* @__PURE__ */ new Date()).toISOString(),
		kdf: {
			name: "PBKDF2",
			hash: "SHA-256",
			iterations: i,
			salt: si(n)
		},
		cipher: {
			name: "AES-GCM",
			iv: si(r),
			data: si(new Uint8Array(s))
		}
	};
}
async function di(e, t) {
	if (e.app !== "personal-finance-management" || e.version !== 1) throw Error("invalid cloud backup");
	let n = await li(t, ci(e.kdf.salt), e.kdf.iterations), r = await window.crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: ci(e.cipher.iv)
	}, n, ci(e.cipher.data));
	return JSON.parse(new TextDecoder().decode(r));
}
async function fi(e, t, n = {}) {
	let r = await window.fetch(`https://api.github.com${e}`, {
		...n,
		headers: {
			Accept: "application/vnd.github+json",
			Authorization: `Bearer ${t}`,
			"Content-Type": "application/json",
			"X-GitHub-Api-Version": "2022-11-28",
			...n.headers
		}
	});
	if (!r.ok) {
		let e = await r.text();
		throw Error(e || `GitHub request failed: ${r.status}`);
	}
	return await r.json();
}
async function pi({ backup: e, gistId: t, passphrase: n, token: r }) {
	let i = await ui(e, n), a = {
		description: "Personal Finance Management encrypted sync data",
		public: !1,
		files: { [Or]: { content: JSON.stringify(i, null, 2) } }
	};
	return t.trim() ? fi(`/gists/${t.trim()}`, r, {
		method: "PATCH",
		body: JSON.stringify({ files: a.files })
	}) : fi("/gists", r, {
		method: "POST",
		body: JSON.stringify(a)
	});
}
async function mi(e, t, n) {
	let r = await fi(`/gists/${e.trim()}`, t), i = r.files?.[Or] ?? Object.values(r.files ?? {})[0];
	if (!i?.content) throw Error("cloud sync file not found");
	return di(JSON.parse(i.content), n);
}
function hi({ label: e, value: t, onChange: n, step: r = 100, disabled: i = !1 }) {
	return /* @__PURE__ */ (0, b.jsxs)("label", {
		className: "field",
		children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e }), /* @__PURE__ */ (0, b.jsx)("input", {
			disabled: i,
			inputMode: "decimal",
			min: "0",
			step: r,
			type: "number",
			value: Number.isFinite(t) ? t : 0,
			onChange: (e) => n(jr(e.target.value))
		})]
	});
}
function gi() {
	let e = nt(), [t, n] = (0, _.useState)(ne), [r, i] = (0, _.useState)([]), [a, o] = (0, _.useState)({}), [s, c] = (0, _.useState)([]), [l, u] = (0, _.useState)(), [d, f] = (0, _.useState)([]), [p, m] = (0, _.useState)(x), [h, g] = (0, _.useState)(!1), [v, y] = (0, _.useState)([]), [S, te] = (0, _.useState)(null), [w, D] = (0, _.useState)("月"), [O, re] = (0, _.useState)("2026-06"), [k, ae] = (0, _.useState)(fr), [M, oe] = (0, _.useState)(lr), [N, le] = (0, _.useState)(pr), [I, de] = (0, _.useState)(7.25), [fe, pe] = (0, _.useState)(.93), [he, ge] = (0, _.useState)(2250), [_e, ye] = (0, _.useState)(1500), [be, xe] = (0, _.useState)(0), [Se, Ce] = (0, _.useState)(3e3), [we, L] = (0, _.useState)(500), [Te, Ee] = (0, _.useState)(2e3), De = t.emergencyTargetMonths, Oe = t.emergencyMonthlyNeed, ke = (e) => n((t) => ie({
		...t,
		emergencyTargetMonths: e
	})), Ae = (e) => n((t) => ie({
		...t,
		emergencyMonthlyNeed: e
	})), [Pe, Fe] = (0, _.useState)(hr), [z, Ie] = (0, _.useState)(mr), [Le, Re] = (0, _.useState)(gr), ze = (0, _.useMemo)(() => Le.map((t) => ve(t, e)), [Le, e]), [Ve, He] = (0, _.useState)(_r), Ue = wt(Kr(Ve, t), M), [We, Ge] = (0, _.useState)(yr), [Ke, qe] = (0, _.useState)(br), [Je, Ye] = (0, _.useState)([]), [Xe, Ze] = (0, _.useState)([]), [Qe, $e] = (0, _.useState)([]), [et, tt] = (0, _.useState)([]), [rt, it] = (0, _.useState)({
		gistId: "",
		token: "",
		autoSync: !1,
		rememberPassphrase: !1
	}), [B, ot] = (0, _.useState)(""), [st, ut] = (0, _.useState)("未连接云同步"), [dt, ft] = (0, _.useState)(!1), [pt, mt] = (0, _.useState)(!1), [V, U] = (0, _.useState)("正在读取本地数据…"), [vt, yt] = (0, _.useState)(""), [bt, xt] = (0, _.useState)("报告随数据自动更新"), [Ct, Tt] = (0, _.useState)(!1), Et = (0, _.useRef)(null), Dt = (0, _.useRef)(!1), kt = (0, _.useRef)(!1), At = (0, _.useRef)(""), jt = (0, _.useRef)(void 0), Nt = (0, _.useRef)(null);
	function Pt() {
		return {
			salarySettingsVersion: 1,
			annualBudgetPlan: t,
			financeReviews: r,
			weeklyNotes: a,
			reviewUpdates: s,
			dashboardAsOf: l,
			datedEntries: d,
			monthlyCashPlan: p,
			period: w,
			selectedMonth: O,
			monthlyRecords: k,
			accounts: M,
			holdings: N,
			fxUsd: I,
			fxHkd: fe,
			aSharePlan: he,
			usSharePlan: _e,
			hkSharePlan: be,
			travelSaving: Se,
			learningSaving: we,
			emergencyFund: Te,
			emergencyMonths: De,
			emergencyMonthlyNeed: Oe,
			balanceAssets: Pe,
			liabilities: z,
			reminders: ze,
			goals: wt(Kr(Ve, t), M),
			fundBuckets: We,
			futureCapabilities: Ke,
			cashflowHiddenBuiltinIds: Je,
			cashflowCustomItems: Xe
		};
	}
	function Ft(e = Pt(), t = !1) {
		let n = er(window.localStorage, Cr, e, t, void 0, jt.current);
		return jt.current = JSON.stringify(Qn(e)), n;
	}
	function It(e = {}) {
		return {
			version: 1,
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			data: e.data ?? Pt(),
			snapshots: e.snapshots ?? Qe,
			monthlyArchives: e.monthlyArchives ?? et
		};
	}
	function Lt(e, t = B) {
		it(e), window.localStorage.setItem(Er, JSON.stringify(e)), e.rememberPassphrase ? t.trim() && window.localStorage.setItem(Dr, t) : window.localStorage.removeItem(Dr);
	}
	function zt(e) {
		let t = qt(e.reviewUpdates), r = e.financeReviews === void 0 ? void 0 : Be(e.financeReviews), a = Ln(e.weeklyNotes), s = at(e.datedEntries), l = ie(e.annualBudgetPlan), d = cr(Array.isArray(e.monthlyRecords) ? e.monthlyRecords : fr, l.salary, e.salarySettingsVersion);
		c(t), u(e.dashboardAsOf), n({
			...l,
			salary: d.salary
		}), r && i(r), o(a), m({
			...ee(e.monthlyCashPlan),
			income: d.salary
		}), e.period && D(e.period), e.selectedMonth && re(e.selectedMonth), ae(lt(d.records, e.monthlyRecords ?? fr, s)), f(s), Array.isArray(e.accounts) && oe(e.accounts), Array.isArray(e.holdings) && le(e.holdings), typeof e.fxUsd == "number" && de(e.fxUsd), typeof e.fxHkd == "number" && pe(e.fxHkd), typeof e.aSharePlan == "number" && ge(e.aSharePlan), typeof e.usSharePlan == "number" && ye(e.usSharePlan), typeof e.hkSharePlan == "number" && xe(e.hkSharePlan), typeof e.travelSaving == "number" && Ce(e.travelSaving), typeof e.learningSaving == "number" && L(e.learningSaving), typeof e.emergencyFund == "number" && Ee(e.emergencyFund);
		let p = Yr(e.balanceAssets);
		Array.isArray(e.balanceAssets) && Fe(p);
		let h = Jr(e.liabilities);
		Array.isArray(e.liabilities) ? Ie(h) : (typeof e.houseDebt == "number" || typeof e.carDebt == "number" || typeof e.otherDebt == "number") && Ie(ei(e)), Array.isArray(e.reminders) && Re(e.reminders), Array.isArray(e.goals) && He(qr(e.goals)), Array.isArray(e.fundBuckets) && Ge(Xr(e.fundBuckets)), Array.isArray(e.futureCapabilities) && qe(e.futureCapabilities), Array.isArray(e.cashflowHiddenBuiltinIds) && Ye(e.cashflowHiddenBuiltinIds.filter((e) => xr.includes(e))), Array.isArray(e.cashflowCustomItems) && Ze(e.cashflowCustomItems);
	}
	(0, _.useEffect)(() => {
		let e = !1, t = window.setTimeout(() => {
			(async () => {
				let t = !1, n = !1, r = $r(null), i = "";
				try {
					let e = window.localStorage.getItem(Cr), a = window.localStorage.getItem(wr), o = window.localStorage.getItem(Tr), s = window.localStorage.getItem(Er);
					if (i = window.localStorage.getItem(Dr) ?? "", e) {
						let r = JSON.parse(e);
						jt.current = JSON.stringify(Qn(r)), zt(r), t = !0, n = $n(r);
					}
					if (a) {
						let e = JSON.parse(a);
						Array.isArray(e) && $e(e);
					}
					o && tt(Qr(JSON.parse(o))), s && (r = $r(JSON.parse(s)), it(r), r.rememberPassphrase && i && ot(i), ut(r.gistId ? "已读取云同步配置，准备连接云端" : "未连接云同步"));
				} catch {
					U("本地数据读取失败，原数据已保留；已暂停自动保存，请先恢复有效备份后刷新。");
					return;
				}
				let a = r.gistId.trim() && r.token.trim() && r.rememberPassphrase && !!i.trim();
				if (kt.current = n && !!r.gistId.trim(), a && n) kt.current = !0, U("已恢复本机修改，尚未同步云端"), ut("本机有未同步修改，已保留；请保存到云端，或核对后手动拉取。");
				else if (a) {
					Dt.current = !0, ft(!0), ut("正在打开时自动拉取云端数据…");
					try {
						let t = await mi(r.gistId, r.token, i);
						if (e) return;
						tn(t);
						let n = (/* @__PURE__ */ new Date()).toISOString();
						Lt({
							...r,
							lastPulledAt: n
						}, i), U("已从云端自动恢复最新数据"), ut(`云端数据已自动拉取 · ${ni(n)}`);
					} catch {
						kt.current = !0, e || (U(t ? "已恢复本机数据，云端自动拉取失败" : "已启用自动保存，云端自动拉取失败"), ut("打开时自动拉取失败，请检查同步密码、Token 和 Gist ID。"));
					} finally {
						Dt.current = !1, e || ft(!1);
					}
				} else U(t ? "已恢复上次保存的数据" : "已启用自动保存"), t || Ft(Pt(), !0);
				e || Tt(!0);
			})();
		}, 0);
		return () => {
			e = !0, window.clearTimeout(t);
		};
	}, []);
	let Bt = (0, _.useEffectEvent)(() => {
		if (!Ct || kt.current || Dt.current || !rt.autoSync || !rt.gistId.trim() || !rt.token.trim() || !B.trim()) return;
		let e = It();
		nr(e) !== At.current && nn(!0, e);
	}), Vt = (0, _.useEffectEvent)(() => {
		if (Ct) try {
			Ft(), U(`本机已自动保存 · ${(/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			})}`);
		} catch (e) {
			U(e instanceof Error && e.message === "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份" ? Zn : "本机保存失败，请立即导出备份");
		}
	});
	(0, _.useEffect)(() => {
		if (!Ct) return;
		let e = window.setInterval(() => {
			Vt(), Bt();
		}, 3e4), t = () => Vt(), n = () => {
			document.visibilityState === "hidden" && Vt();
		};
		return window.addEventListener("pagehide", t), document.addEventListener("visibilitychange", n), () => {
			window.clearInterval(e), window.removeEventListener("pagehide", t), document.removeEventListener("visibilitychange", n);
		};
	}, [Ct]), (0, _.useEffect)(() => {
		if (!Ct) return;
		let e = window.setTimeout(() => {
			Vt(), Et.current && window.clearTimeout(Et.current), Et.current = window.setTimeout(() => Bt(), 3500);
		}, 300);
		return () => {
			window.clearTimeout(e), Et.current && window.clearTimeout(Et.current);
		};
	}, [
		Ct,
		t,
		r,
		a,
		s,
		l,
		d,
		p,
		w,
		O,
		k,
		M,
		N,
		I,
		fe,
		he,
		_e,
		be,
		Se,
		we,
		Te,
		De,
		Oe,
		Pe,
		z,
		ze,
		Ve,
		We,
		Ke,
		Je,
		Xe,
		rt.autoSync,
		rt.gistId,
		rt.token,
		B
	]);
	async function Ht() {
		if (!(!Ct || Dt.current)) try {
			let e = It();
			Ft(e.data), U(`本机已保存 · ${ni((/* @__PURE__ */ new Date()).toISOString())}`), rt.token.trim() && B.trim() ? U(await nn(!1, e) ? "当前数据已保存到本机和云端" : "本机已保存，云端未更新") : ut("未连接云同步，仅保存到本机");
		} catch (e) {
			U(e instanceof Error && e.message === "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份" ? Zn : "保存失败，请立即导出备份；本次修改尚未确认保存");
		}
	}
	async function Wt() {
		let e = {
			id: `${Date.now()}`,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			data: Pt()
		}, t = [e, ...Qe];
		try {
			Ft(e.data), window.localStorage.setItem(wr, JSON.stringify(t));
		} catch {
			U("新快照未保存，已有历史未裁剪。请下载本地完整备份并检查浏览器存储空间。");
			return;
		}
		$e(t), mt(!0), U("历史版本已保存，正在同步云端…"), U(await nn(!1, It({
			data: e.data,
			snapshots: t
		})) ? "完整版本已保存并上传云端" : "完整版本已保存到本机，云端未更新");
	}
	function Gt(e) {
		window.confirm(`确定恢复 ${ni(e.createdAt)} 的版本吗？当前数据会被该版本覆盖。`) && (zt(e.data), Ft(e.data), U("历史版本已恢复并自动保存"));
	}
	function Kt(e) {
		let t = Qe.filter((t) => t.id !== e);
		$e(t), window.localStorage.setItem(wr, JSON.stringify(t));
	}
	function Yt() {
		if (!(!Ct || dt)) try {
			let e = rr(It(), window.crypto.randomUUID().slice(0, 8)), t = URL.createObjectURL(new Blob([e.content], { type: "application/json" })), n = document.createElement("a");
			n.href = t, n.download = e.name, document.body.appendChild(n);
			try {
				n.click();
			} finally {
				n.remove(), window.setTimeout(() => URL.revokeObjectURL(t), 1e3);
			}
			let r = e.summary, i = `已发起本地完整备份下载：${e.name}。${r.ledgerMonths} 个月账本、${r.datedEntries} 笔日期明细、${r.reviews} 期复盘、${r.updates} 次更新前后记录、${r.weeklyNotes} 条独立周说明、${r.snapshots} 个历史快照、${r.monthlyArchives} 条月度存档。包含当前仍保留的全部历史，不含未提交的复盘输入；本次导出未上传云端。`;
			U(i), yt(i);
		} catch {
			let e = "本地备份未能生成，请重试。账本与云端数据未因本次导出而修改。";
			U(e), yt(e);
		}
	}
	function Xt(e, t) {
		let n = {
			...e[t],
			reviewUpdates: s
		}, r = URL.createObjectURL(new Blob([JSON.stringify(It({ data: n }), null, 2)], { type: "application/json" })), i = document.createElement("a");
		i.href = r, i.download = `finance-${e.asOf}-${t}-${e.id.replace(/[^a-zA-Z0-9-]/g, "_")}.json`, i.click(), window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
	}
	async function Zt(e) {
		try {
			let t = JSON.parse(await e.text());
			if (!t.data || !Array.isArray(t.data.accounts) || !Array.isArray(t.data.monthlyRecords)) throw Error("invalid backup");
			if (zt(t.data), Ft(t.data), Array.isArray(t.snapshots)) {
				let e = t.snapshots;
				$e(e), window.localStorage.setItem(wr, JSON.stringify(e));
			}
			if (Array.isArray(t.monthlyArchives)) {
				let e = Qr(t.monthlyArchives);
				tt(e), window.localStorage.setItem(Tr, JSON.stringify(e));
			}
			U("备份已导入并自动保存");
		} catch {
			window.alert("无法导入：请选择由本网页导出的 JSON 备份文件。");
		} finally {
			Nt.current && (Nt.current.value = "");
		}
	}
	function Qt(e) {
		Lt({
			...rt,
			...e
		});
	}
	function $t(e) {
		ot(e), rt.rememberPassphrase && (e.trim() ? window.localStorage.setItem(Dr, e) : window.localStorage.removeItem(Dr));
	}
	function en() {
		Lt({
			gistId: "",
			token: "",
			autoSync: !1,
			rememberPassphrase: !1
		}), ot(""), ut("已断开云同步配置");
	}
	function tn(e) {
		zt(e.data);
		let t = Array.isArray(e.snapshots) ? e.snapshots : [], n = Qr(e.monthlyArchives);
		$e(t), tt(n), Ft(e.data, !0), window.localStorage.setItem(wr, JSON.stringify(t)), window.localStorage.setItem(Tr, JSON.stringify(n)), At.current = nr(e), kt.current = !1;
	}
	async function nn(e = !1, t = It()) {
		if (!Ct || Dt.current) return !1;
		if (!rt.token.trim()) return e || (y((e) => e.includes("cloudSync") ? e : [...e, "cloudSync"]), window.alert("请先填写 GitHub Token。")), !1;
		if (!B.trim()) return e || (y((e) => e.includes("cloudSync") ? e : [...e, "cloudSync"]), window.alert("请先填写同步密码。这个密码用于加密云端数据。")), !1;
		Dt.current = !0, ft(!0), e || ut("正在加密并上传到 GitHub Gist…");
		try {
			Ft(t.data);
			let n = await pi({
				backup: t,
				gistId: rt.gistId,
				passphrase: B,
				token: rt.token
			}), r = (/* @__PURE__ */ new Date()).toISOString();
			Lt({
				...rt,
				gistId: n.id,
				lastPushedAt: r
			}), At.current = nr(t), kt.current = !1;
			let i = tr(window.localStorage, Cr, t.data);
			return ut(i ? `${e ? "已自动云同步" : "云端保存完成"} · ${ni(r)}` : "上一版已上传，最新本机修改待同步"), i;
		} catch (t) {
			return ut("云端保存失败，请检查 Token、Gist ID 和网络。"), e || window.alert(t instanceof Error ? t.message : "云端保存失败"), !1;
		} finally {
			Dt.current = !1, ft(!1);
		}
	}
	async function rn() {
		if (!Dt.current) {
			if (!rt.gistId.trim()) {
				window.alert("请先填写 Gist ID，或先上传一次创建云端存档。");
				return;
			}
			if (!rt.token.trim()) {
				window.alert("请先填写 GitHub Token。");
				return;
			}
			if (!B.trim()) {
				window.alert("请先填写同步密码。");
				return;
			}
			if (window.confirm("确定从云端覆盖当前本机数据吗？建议覆盖前先导出备份。")) {
				Dt.current = !0, ft(!0), ut("正在从 GitHub Gist 拉取并解密…");
				try {
					tn(await mi(rt.gistId, rt.token, B));
					let e = (/* @__PURE__ */ new Date()).toISOString();
					Lt({
						...rt,
						lastPulledAt: e
					}), U("已从云端恢复并自动保存到本机"), ut(`云端数据已拉取 · ${ni(e)}`);
				} catch (e) {
					ut("云端拉取失败，请检查同步密码、Token 和 Gist ID。"), window.alert(e instanceof Error ? e.message : "云端拉取失败");
				} finally {
					Dt.current = !1, ft(!1);
				}
			}
		}
	}
	let an = k.find((e) => e.id === O) ?? k[0], on = (0, _.useMemo)(() => Yn(k, d, r, s), [
		k,
		d,
		r,
		s
	]), sn = on.months.find((e) => e.id === an.id), cn = ue(an.id), ln = `${cn.start} 至 ${cn.end}`, un = sn.salary, dn = sn.stockIncome, fn = sn.otherIncome, pn = an.budgets, mn = sn.budgets, hn = (e) => {
		let t = ue(e);
		return C(We, t.start, t.end);
	}, gn = hn(an.id), _n = (e) => Math.round((Rr(on.months.find((t) => t.id === e.id) ?? e) + hn(e.id).total) * 100) / 100, vn = un + Math.max(dn, 0) + fn, bn = j(t), Cn = bn[t.mode], wn = t.mode === "normal" ? "普通月" : "出差月", En = A(t, Xe), Dn = M.filter((e) => e.includedInPersonal !== !1), On = !!l || s.some((e) => e.published && e.module === "accounts"), kn = P(Dn.map((e) => ({
		...e,
		reserve: Ur(e)
	})), We), An = Dn.filter((e) => Ur(e) === "应急储备"), W = (() => {
		let e = Dn.reduce((e, t) => e + t.balance, 0), n = Dn.filter(Wr), r = n.reduce((e, t) => e + t.balance, 0), i = Dn.filter((e) => zr(e) === "aShare").reduce((e, t) => e + t.balance, 0), a = Dn.filter((e) => zr(e) === "usShare").reduce((e, t) => e + t.balance, 0), o = i + a, s = Dn.filter(Vr).reduce((e, t) => e + t.balance, 0), c = Dn.filter(Hr).reduce((e, t) => e + t.balance, 0), l = s + c, u = Gr(Ue), d = Dn.some(Vr) || On ? s : u.hasTravel ? u.travelCurrent : Se, f = Dn.some(Hr) || On ? c : u.hasLearning ? u.learningCurrent : we, p = An.length ? An.reduce((e, t) => e + t.balance, 0) : On ? 0 : u.hasEmergency ? u.emergencyCurrent : Te, m = u.parentCurrent, h = u.partnerCurrent, g = On ? 0 : u.otherCurrent, _ = h, v = d + f + g, y = On ? 0 : Math.max(0, v - l), b = e - o - l - (An.length ? p : 0), x = Dn.filter((e) => e.liquid).reduce((e, t) => e + t.balance, 0), S = _n(an), ee = Bn(vn, S, t), C = pn.reduce((e, t) => e + t.plan, 0), te = ee.remaining, w = mn.filter((e) => e.fixed).reduce((e, t) => e + t.actual, 0), T = pn.filter((e) => e.required).reduce((e, t) => e + t.plan, 0), E = me({
			holdings: N,
			fxUsd: I,
			fxHkd: fe
		}), ne = N.reduce((e, t) => e + _i(t.cost, t.currency, I, fe), 0), D = N.filter((e) => e.market === "A股").reduce((e, t) => e + _i(t.value, t.currency, I, fe), 0), O = N.filter((e) => e.market === "美股").reduce((e, t) => e + _i(t.value, t.currency, I, fe), 0), re = N.filter((e) => e.market === "港股").reduce((e, t) => e + _i(t.value, t.currency, I, fe), 0), ie = Pe.reduce((e, t) => e + t.amount, 0), k = z.reduce((e, t) => e + t.amount, 0), ae = e + E + y + (An.length ? 0 : p) + ie, A = Xe.filter((e) => e.direction === "outflow").reduce((e, t) => e + t.amount, 0), j = (e, t) => Je.includes(e) ? 0 : t, M = j("spendingPlan", C), oe = u.hasTravel ? u.travelActualMonthly : Se, se = u.hasLearning ? u.learningActualMonthly : we, ce = u.hasParent ? u.parentActualMonthly : 0, P = u.hasPartner ? u.partnerActualMonthly : 0, F = u.hasEmergency ? u.emergencyActualMonthly : 0, le = u.hasTravel ? u.travelMonthly : Se, ue = u.hasLearning ? u.learningMonthly : we, de = u.hasParent ? u.parentMonthly : 0, pe = u.hasPartner ? u.partnerMonthly : 0, ge = t.rows.find((e) => e.id === "emergency")?.[t.mode] ?? 0, ve = j("travelSaving", oe), ye = j("learningSaving", se), xe = j("parentSaving", ce), Ce = j("partnerSaving", P), L = j("emergencyFund", F), Ee = j("aSharePlan", he) + j("usSharePlan", _e) + j("hkSharePlan", be), R = ve + ye + xe + Ce + L + Ee + A, ke = ee.surplus, Ae = vn ? w / vn : 0, je = vn ? ee.reserved / vn : 0, Me = Math.max(0, Oe), Ne = Me * De, Fe = Me ? p / Me : 0, Ie = ae ? k / ae : 0, Le = Wn(vn, ke, ee.reserved, Fe, De, Ie, E, ne), Re = Le.score;
		return {
			accountTotal: e,
			totalSavingsAccountTotal: r,
			totalSavingsAccountCount: n.length,
			operatingAccountTotal: b,
			aShareInvestmentReserve: i,
			usShareInvestmentReserve: a,
			investmentReserve: o,
			accountSpecialSavings: l,
			liquidAccountTotal: x,
			spendingActual: S,
			budgetUsage: ee,
			spendingPlan: C,
			budgetRemaining: te,
			fixedSpending: w,
			requiredSpending: T,
			investmentValue: E,
			investmentCost: ne,
			investmentPnL: E - ne,
			aShareValue: D,
			usShareValue: O,
			hkShareValue: re,
			manualAssetTotal: ie,
			cashflowSpendingPlan: M,
			travelAllocation: ve,
			learningAllocation: ye,
			parentAllocation: xe,
			partnerAllocation: Ce,
			emergencyAllocation: L,
			investmentSavingAllocation: Ee,
			customOutflow: A,
			travelAllocationSource: oe,
			learningAllocationSource: se,
			parentAllocationSource: ce,
			partnerAllocationSource: P,
			emergencyAllocationSource: F,
			travelExpectedSource: le,
			learningExpectedSource: ue,
			parentExpectedSource: de,
			partnerExpectedSource: pe,
			emergencyExpectedSource: ge,
			travelSavings: d,
			learningSavings: f,
			parentSavings: m,
			partnerSavings: h,
			familyFund: _,
			otherSavings: g,
			totalSavings: v,
			savingsOutsideAccounts: y,
			totalDebt: k,
			totalAssets: ae,
			netWorth: ae - k,
			assetOutflow: R,
			monthlySurplus: ke,
			fixedRatio: Ae,
			savingsRate: je,
			emergencyCoverage: Fe,
			currentEmergencyFund: p,
			debtRatio: Ie,
			score: Re,
			health: Le,
			emergencyMonthlyNeed: Me,
			emergencyTarget: Ne
		};
	})();
	function jn(e, t) {
		return {
			id: t,
			monthId: O,
			label: an.label,
			savedAt: e,
			income: vn,
			spending: W.spendingActual,
			allocation: W.budgetUsage.reserved,
			surplus: W.monthlySurplus,
			accountTotal: W.accountTotal,
			totalAssets: W.totalAssets,
			netWorth: W.netWorth,
			totalDebt: W.totalDebt,
			emergencyFund: W.currentEmergencyFund,
			savings: W.totalSavingsAccountTotal,
			accounts: M.map((e) => ({
				id: e.id,
				name: e.name,
				type: e.type,
				balance: e.balance,
				purpose: e.purpose,
				liquid: e.liquid
			}))
		};
	}
	async function Mn() {
		let e = (/* @__PURE__ */ new Date()).toISOString(), t = Qr([jn(e, `${O}-${e}`), ...et]);
		try {
			Ft(), window.localStorage.setItem(Tr, JSON.stringify(t));
		} catch {
			U("新月报未保存，已有存档未裁剪。请下载本地完整备份并检查浏览器存储空间。");
			return;
		}
		tt(t), y((e) => e.includes("monthlyArchive") ? e : [...e, "monthlyArchive"]), U(`${an.label} 月报已保存，正在同步云端…`), U(await nn(!1, It({ monthlyArchives: t })) ? `${an.label} 月报已保存并上传云端` : `${an.label} 月报已保存到本机，云端未更新`);
	}
	function Nn(e) {
		let t = et.filter((t) => t.id !== e);
		tt(t), window.localStorage.setItem(Tr, JSON.stringify(t));
	}
	let Pn = jn("current-preview", `current-${O}`), In = et.find((e) => e.monthId === O), Vn = In ?? Pn, Un = oi(et, O), Kn = ai(ir(Qr([Pn, ...et.filter((e) => e.monthId !== O)]))), Jn = (() => {
		let e = [], t = kn.available;
		for (let n = 0; n < 6; n += 1) {
			let r = Fr(je().slice(0, 7), n + 1), { inflow: i, outflow: a } = En;
			t += i - a, e.push({
				month: Pr(Ir(r)),
				inflow: i,
				outflow: a,
				balance: t
			});
		}
		return e;
	})(), ar = (() => {
		let e = je().slice(0, 7);
		return [...ze.map((e) => ({
			date: e.date,
			item: e.name,
			inflow: e.kind === "定存" ? e.amount : 0,
			outflow: e.kind === "定存" ? 0 : e.amount,
			kind: e.kind
		})), {
			date: `${e}-${String(Math.min(Math.max(k.find((t) => t.id === e)?.payday ?? 10, 1), new Date(Number(e.slice(0, 4)), Number(e.slice(5)), 0).getDate())).padStart(2, "0")}`,
			item: "工资计划",
			inflow: t.salary,
			outflow: 0,
			kind: "收入"
		}].filter((e) => e.date >= je()).sort((e, t) => e.date.localeCompare(t.date));
	})(), or = [
		...gn.rows.map((e) => ({
			date: e.actualDate,
			item: e.name,
			inflow: 0,
			outflow: e.current,
			kind: "已记账"
		})),
		...d.filter((e) => F(e.date) === O).map((e) => ({
			date: e.date,
			item: e.flow === "income" ? e.categoryId === "salary" ? "工资" : "其他收入" : k.find((t) => t.id === e.date.slice(0, 7))?.budgets.find((t) => t.id === e.categoryId)?.name ?? "支出",
			inflow: e.flow === "income" ? e.amount : 0,
			outflow: e.flow === "expense" ? e.amount : 0,
			kind: "已记账"
		})),
		...Gn(ze, O, cn)
	].sort((e, t) => e.date.localeCompare(t.date));
	function dr(e, t) {
		oe((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function vr() {
		let e = M.length + 1;
		oe((t) => [...t, {
			id: `account-${Date.now()}`,
			name: `新账户 ${e}`,
			type: "银行卡",
			balance: 0,
			purpose: "待填写用途",
			liquid: !0
		}]);
	}
	function Or(e) {
		oe((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function jr(e, t) {
		oe((n) => {
			let r = n.findIndex((t) => t.id === e), i = n.findIndex((e) => e.id === t);
			if (r < 0 || i < 0 || r === i) return n;
			let a = [...n], [o] = a.splice(r, 1);
			return a.splice(i, 0, o), a;
		});
	}
	function Nr(e, t) {
		ae((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function Br() {
		ae((e) => {
			let n = [...e].sort((e, t) => e.id.localeCompare(t.id)), r = n[n.length - 1] ?? fr[0], [i, a] = r.id.split("-"), o = new Date(Number(i), Number(a) - 1, 1), s = new Date(o.getFullYear(), o.getMonth() + 1, 1), c = `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}`, l = `${s.getFullYear()}年${s.getMonth() + 1}月`, u = r.budgets.length > 0 ? r.budgets : ur, d = {
				id: c,
				label: l,
				salary: t.salary,
				payday: r.payday,
				stockIncome: 0,
				otherIncome: 0,
				budgets: gt(u)
			};
			return re(c), [...e, d].sort((e, t) => e.id.localeCompare(t.id));
		});
	}
	function Zr(e) {
		if (d.some((t) => t.date.startsWith(e + "-"))) {
			window.alert("该月份有日期收支明细，请先处理明细，避免丢失已登记的收支。");
			return;
		}
		ae((t) => {
			if (t.length <= 1) return t;
			let n = [...t].sort((e, t) => e.id.localeCompare(t.id)), r = n.findIndex((t) => t.id === e), i = n.filter((t) => t.id !== e);
			return e === O && re((i[Math.max(0, r - 1)] ?? i[0]).id), i;
		});
	}
	function ii(e) {
		e.salary !== t.salary && (ae((t) => lt(sr(t, e.salary, je().slice(0, 7)), t, d)), m((t) => ({
			...t,
			income: e.salary
		}))), n(e);
	}
	function si() {
		Ze((e) => [...e, {
			id: `cashflow-${Date.now()}`,
			name: `新增现金流 ${e.length + 1}`,
			amount: 0,
			direction: "outflow"
		}]);
	}
	function ci(e, t) {
		Ze((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function li(e) {
		Ze((t) => t.filter((t) => t.id !== e));
	}
	function ui(e, t) {
		ae((n) => n.map((n) => n.id === O ? {
			...n,
			budgets: n.budgets.map((n) => n.id === e ? {
				...n,
				...t
			} : n)
		} : n));
	}
	function di() {
		ae((e) => e.map((e) => e.id === O ? {
			...e,
			budgets: [...e.budgets, {
				id: `budget-${Date.now()}`,
				name: `新分类 ${e.budgets.length + 1}`,
				plan: 0,
				actual: 0,
				required: !1,
				fixed: !1
			}]
		} : e));
	}
	function fi(e) {
		if (d.some((t) => t.flow === "expense" && t.categoryId === e && t.date.startsWith(O + "-"))) {
			window.alert("该分类有日期收支明细，请先修改明细分类或删除对应明细。");
			return;
		}
		ae((t) => t.map((t) => t.id === O && t.budgets.length > 1 ? {
			...t,
			budgets: t.budgets.filter((t) => t.id !== e)
		} : t));
	}
	function gi() {
		ae((e) => e.map((e) => e.id === O ? {
			...e,
			budgets: ht(e.budgets)
		} : e));
	}
	function xi(e, t, n, r) {
		let i = ct(k, d, e, t, n, r === "unassigned" ? void 0 : r);
		Ft({
			...Pt(),
			monthlyRecords: i.records,
			datedEntries: i.entries
		}), ae(i.records), f(i.entries);
	}
	function Si(e) {
		let t = ct(k, d, null, e);
		Ft({
			...Pt(),
			monthlyRecords: t.records,
			datedEntries: t.entries
		}), ae(t.records), f(t.entries);
	}
	function Ci(e, t) {
		le((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function wi() {
		le((e) => [...e, {
			id: `holding-${Date.now()}`,
			name: `新投资 ${e.length + 1}`,
			market: "A股",
			cost: 0,
			value: 0,
			currency: "CNY"
		}]);
	}
	function Y(e) {
		le((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function Ti(e, t) {
		Fe((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function Gi() {
		Fe((e) => [...e, {
			id: `balance-asset-${Date.now()}`,
			name: `新资产 ${e.length + 1}`,
			amount: 0,
			note: "资产负债表补录"
		}]);
	}
	function ia(e) {
		Fe((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function aa(e, t) {
		Ie((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function oa() {
		Ie((e) => [...e, {
			id: `liability-${Date.now()}`,
			name: `新负债 ${e.length + 1}`,
			amount: 0
		}]);
	}
	function sa(e) {
		Ie((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function ca(t, n) {
		Re((r) => r.map((r) => r.id === t ? {
			...ve(r, e),
			...n
		} : r));
	}
	function la() {
		Re((e) => [...e, {
			id: `reminder-${Date.now()}`,
			name: `新提醒 ${e.length + 1}`,
			date: "2026-07-01",
			amount: 0,
			kind: "账单"
		}]);
	}
	function ua(e) {
		Re((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function da(e, n) {
		n.monthly !== void 0 && Ve.some((t) => t.id === e && St(t) === "emergency") && ii({
			...t,
			rows: t.rows.map((e) => e.id === "emergency" ? {
				...e,
				normal: n.monthly,
				trip: n.monthly
			} : e)
		}), He((t) => t.map((t) => t.id === e ? {
			...t,
			...n
		} : t));
	}
	function fa(e, t) {
		He((n) => {
			let r = n.find((t) => St(t) === e);
			return r ? n.map((e) => e.id === r.id ? {
				...e,
				...t
			} : e) : n;
		});
	}
	function pa(e) {
		if (An.length === 1) {
			dr(An[0].id, { balance: e });
			return;
		}
		An.length > 1 || (Ee(e), fa("emergency", { current: e }));
	}
	function ma() {
		He((e) => [...e, {
			id: `goal-${Date.now()}`,
			name: `新目标 ${e.length + 1}`,
			target: 0,
			current: 0,
			monthly: 0,
			actualMonthly: 0
		}]);
	}
	function ha(e) {
		He((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function ga(e, t) {
		Ge((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function _a() {
		Ge((e) => [...e, {
			id: `fund-bucket-${Date.now()}`,
			name: `新大花费项目 ${e.length + 1}`,
			kind: "其他",
			target: 0,
			current: 0,
			dueDate: O.length >= 7 ? `${O}-28` : "2026-12-31",
			locked: !0,
			note: "待分配"
		}]);
	}
	function va(e) {
		Ge((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function ya(e, t) {
		qe((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function ba(e) {
		g(!0), y((t) => t.includes(e) ? t.filter((t) => t !== e) : [...t, e]);
	}
	function xa(e) {
		g(!0), e !== "overview" && y((t) => t.includes(e) ? t : [...t, e]), te({ id: e });
	}
	(0, _.useEffect)(() => {
		if (!S) return;
		let e = window.requestAnimationFrame(() => {
			let e = document.getElementById(`finance-${S.id}`);
			if (!e) return;
			let t = Array.from(document.querySelectorAll(".topbar, .selected-title")).reduce((e, t) => window.getComputedStyle(t).position === "sticky" ? Math.max(e, t.getBoundingClientRect().height) : e, 0);
			e.style.scrollMarginTop = `${t + 16}px`, e.focus({ preventScroll: !0 }), e.scrollIntoView({
				block: "start",
				behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
			});
		});
		return () => window.cancelAnimationFrame(e);
	}, [S]);
	function Sa() {
		y(kr.map((e) => e.id));
	}
	let Ca = z.length ? `${z.slice(0, 3).map((e) => `${e.name.trim() || "未命名负债"} ${K(e.amount)}`).join(" / ")}${z.length > 3 ? " / 更多" : ""}` : "暂无负债", wa = [
		`旅游 ${K(W.travelSavings)}`,
		`学习 ${K(W.learningSavings)}`,
		W.otherSavings > 0 ? `其他 ${K(W.otherSavings)}` : ""
	].filter(Boolean).join(" / "), Ta = {
		label: "父母储蓄",
		value: W.parentSavings,
		detail: W.parentSavings > 0 || W.parentAllocation > 0 ? `当前 ${K(W.parentSavings)} / 本月投入 ${K(W.parentAllocation)}` : "目标管理父母储蓄，单独列示",
		color: G[5]
	}, Ea = {
		label: "家庭及伴侣储蓄",
		value: W.familyFund,
		detail: W.familyFund > 0 || W.partnerAllocation > 0 ? `伴侣基金 ${K(W.familyFund)} / 本月家庭投入 ${K(W.partnerAllocation)}` : "家庭共同资金单列，不计入个人总资产",
		color: G[3],
		className: "family-fund-item"
	}, Da = {
		label: "总负债",
		value: W.totalDebt,
		detail: Ca,
		color: G[4],
		className: "debt-breakdown-item"
	}, Oa = [
		W.aShareInvestmentReserve > 0 ? `A股待投 ${K(W.aShareInvestmentReserve)}` : "",
		W.usShareInvestmentReserve > 0 ? `美股待投 ${K(W.usShareInvestmentReserve)}` : "",
		W.accountSpecialSavings > 0 ? `专项 ${K(W.accountSpecialSavings)}` : ""
	].filter(Boolean).join(" / "), ka = Pe.filter((e) => e.amount > 0).slice(0, 3).map((e) => `${e.name.trim() || "未命名资产"} ${K(e.amount)}`).join(" / ") || "来自资产负债表资产项", Aa = [
		{
			label: "账户现金",
			value: W.operatingAccountTotal,
			detail: Oa ? `不含 ${Oa}` : "日常账户余额",
			color: G[0]
		},
		{
			label: "A股待投储蓄",
			value: W.aShareInvestmentReserve,
			detail: "余额宝-8514，尚未进A股",
			color: G[6]
		},
		{
			label: "美股待投储蓄",
			value: W.usShareInvestmentReserve,
			detail: "中国银行8292，尚未进美股",
			color: G[5]
		},
		{
			label: "已投资市值",
			value: W.investmentValue,
			detail: `A股 ${K(W.aShareValue)} / 美股 ${K(W.usShareValue)} / 港股 ${K(W.hkShareValue)}`,
			color: G[1]
		},
		{
			label: "个人专项储蓄",
			value: W.totalSavings,
			detail: wa,
			color: G[3]
		},
		Ta,
		{
			label: "实物资产",
			value: W.manualAssetTotal,
			detail: ka,
			color: G[5]
		},
		{
			label: "应急金",
			value: W.currentEmergencyFund,
			detail: `覆盖 ${W.emergencyCoverage.toFixed(1)} 月 / 目标 ${De} 月`,
			color: G[2]
		}
	], ja = [
		...Aa.slice(0, 7),
		Da,
		...Aa.slice(7),
		Ea
	], Ma = Dn.filter((e) => e.balance !== 0).map((e) => ({
		label: e.name.trim() || "未命名账户",
		value: K(e.balance),
		note: e.purpose.trim() || e.type.trim() || "账户"
	})), Na = [
		{
			id: "monthly-overview-income",
			title: "所选月已录收入",
			value: K(vn),
			detail: `${ln} / 工资 ${K(un)} / 其他及股票收益 ${K(fn + Math.max(dn, 0))}`,
			tone: "blue"
		},
		{
			id: "monthly-overview-living",
			title: "所选月实际支出",
			value: R(W.spendingActual),
			detail: `${ln} / 账本实际支出 ${R(Rr(sn))} + 大花费项目实付 ${R(gn.total)}`,
			tone: "green"
		},
		{
			id: "monthly-overview-surplus",
			title: "所选月实际收支结余",
			value: R(Math.round((vn - W.spendingActual) * 100) / 100),
			detail: "已录收入 - 实际支出；预算预留仅在可花预算剩余中扣除",
			tone: "violet"
		},
		{
			id: "monthly-overview-remaining",
			title: "所选月可花预算剩余",
			value: R(W.budgetUsage.remaining),
			detail: `${wn}总预算 ${K(W.budgetUsage.budget)} - 含预留支出 ${K(W.budgetUsage.spending)}`,
			tone: W.budgetUsage.remaining < 0 ? "red" : "amber"
		},
		{
			title: "当前账户余额",
			value: K(W.accountTotal),
			detail: `${Ma.length} 个非零账户 / 可提取 ${K(kn.liquidCash)} / 扣除专项后可自由动用 ${K(kn.available)}`,
			tone: kn.available < 0 ? "red" : "green",
			items: Ma
		},
		{
			title: "目前总储蓄",
			value: K(W.totalSavingsAccountTotal),
			detail: `${W.totalSavingsAccountCount} 个储蓄账户 / 不含工行2616、微信、现金 / A股待投 ${K(W.aShareInvestmentReserve)} / 美股待投 ${K(W.usShareInvestmentReserve)}`,
			tone: "green"
		},
		{
			title: "目前总应急",
			value: K(W.currentEmergencyFund),
			detail: `覆盖 ${W.emergencyCoverage.toFixed(1)} 个月 / 目标 ${De} 个月`,
			tone: "amber"
		}
	], Pa = [
		{
			label: "工资",
			value: un,
			color: G[0]
		},
		{
			label: "炒股月结",
			value: Math.max(dn, 0),
			color: G[1]
		},
		{
			label: "其他收入",
			value: fn,
			color: G[3]
		}
	], Fa = on.months.filter((e) => e.id >= Sr).sort((e, t) => e.id.localeCompare(t.id)), Ia = Fa.map((e, t) => ({
		label: Pr(e.label),
		value: Lr(e),
		color: e.id === O ? G[0] : G[t % G.length],
		detail: e.id === O ? "当前月" : "月度"
	})), La = Fa.map((e, n) => ({
		label: Pr(e.label),
		value: Bn(Lr(e), _n(e), t).spending,
		color: e.id === O ? G[4] : G[n % G.length],
		detail: "按当前基金预留方案测算"
	})), Ra = Fa.map((e, n) => ({
		label: Pr(e.label),
		value: Bn(Lr(e), _n(e), t).surplus,
		color: e.id === O ? G[1] : G[n % G.length],
		detail: "已扣当前方案基金预留"
	})), za = Dn.map((e, t) => ({
		item: e,
		index: t
	})).sort((e, t) => t.item.balance - e.item.balance || e.index - t.index).map(({ item: e }, t) => ({
		label: e.name.trim() || "未命名账户",
		value: e.balance,
		color: G[t % G.length],
		detail: e.type.trim() || "未分类"
	})), Ba = Hn(vn, mn, t, gn.total), Va = Ba.monthly.map((e, t) => ({
		...e,
		color: G[t % G.length],
		detail: K(e.value)
	})), Ha = qn(t, mn, O, r, s), Ua = Ba.budget.map((e, t) => ({
		...e,
		color: G[t % G.length],
		completed: Ha[e.id].completed,
		completionDetail: `本账期已记录 ${R(Ha[e.id].actual)}${Ha[e.id].uncertain ? "；跨账期划拨归属待确认" : ""}`
	})), Wa = [...Va].sort((e, t) => t.value - e.value), Ga = Va.map((e) => ({
		...e,
		max: Math.max(e.plan, Math.abs(e.value), 1),
		detail: `${K(e.value)} / ${K(e.plan)}`
	})), Ka = Va.map((e) => ({
		...e,
		detail: "已记净支出"
	})), qa = En.inflow, Ja = En.outflow, Ya = qa - Ja, Xa = [
		{
			id: "builtin-salary",
			name: "工资流入",
			amount: t.salary,
			direction: "inflow",
			source: "与年度工资规划同步；历史实际收入单独保留",
			onAmountChange: (e) => ii({
				...t,
				salary: e
			})
		},
		...t.rows.map((e) => ({
			id: `plan-${e.id}`,
			name: e.name,
			amount: e[t.mode],
			direction: "outflow",
			source: `${wn}统一预算${e.kind === "consumption" ? "" : "，划拨后仍属个人资产"}`,
			onAmountChange: (n) => ii({
				...t,
				rows: t.rows.map((r) => r.id === e.id ? {
					...r,
					[t.mode]: n
				} : r)
			})
		})),
		...Xe.map((e) => ({
			id: e.id,
			name: e.name,
			amount: e.amount,
			direction: e.direction,
			source: "预算外追加（不得重复预算内费用）",
			onNameChange: (t) => ci(e.id, { name: t }),
			onAmountChange: (t) => ci(e.id, { amount: t }),
			onDirectionChange: (t) => ci(e.id, { direction: t }),
			onDelete: () => li(e.id)
		})),
		{
			id: "calculated-cashflow-expected-increase",
			name: "现金流预计增加",
			amount: Ya,
			direction: Ya >= 0 ? "inflow" : "outflow",
			source: "月流入 - 月流出，自动同步",
			readonlyAmount: !0,
			summaryOnly: !0
		}
	];
	Xa.filter((e) => e.direction === "outflow" && !e.summaryOnly).map((e, t) => ({
		item: e,
		index: t
	})).sort((e, t) => t.item.amount - e.item.amount || e.index - t.index).map(({ item: e }, t) => ({
		label: e.name,
		value: e.amount,
		color: G[(t + 4) % G.length],
		detail: e.source
	}));
	let Za = Aa.filter((e) => e !== Ta).map((e, t) => ({
		item: e,
		index: t
	})).sort((e, t) => t.item.value - e.item.value || e.index - t.index).map(({ item: e }) => ({
		label: e.label,
		value: e.value,
		color: e.color
	})), Qa = [
		{
			label: "A股",
			value: W.aShareValue,
			color: G[0]
		},
		{
			label: "美股",
			value: W.usShareValue,
			color: G[1]
		},
		{
			label: "港股",
			value: W.hkShareValue,
			color: G[3]
		}
	], $a = N.map((e) => {
		let t = _i(e.value, e.currency, I, fe), n = _i(e.cost, e.currency, I, fe);
		return {
			label: e.market,
			value: Math.abs(t - n),
			color: t >= n ? G[1] : G[4],
			detail: `${t >= n ? "浮盈" : "浮亏"} ${K(t - n)}`
		};
	}), eo = Jn.map((e) => ({
		label: e.month,
		value: e.balance
	})), to = Jn.map((e) => ({
		label: e.month,
		value: e.outflow,
		color: G[4]
	})), no = [
		{
			label: "可动用起点",
			value: kn.available,
			kind: "start",
			color: G[0]
		},
		{
			label: "预测收入",
			value: qa,
			kind: "positive",
			color: G[1]
		},
		{
			label: "消费与预留",
			value: -En.consumption,
			kind: "negative",
			color: G[4]
		},
		{
			label: "投资与应急",
			value: -En.saving,
			kind: "negative",
			color: G[2]
		},
		{
			label: "预算外追加",
			value: -En.extraOutflow,
			kind: "negative",
			color: G[4]
		},
		{
			label: "一期后余量",
			value: kn.available + Ya,
			kind: "end",
			color: G[3]
		}
	], X = [
		{
			label: "工资",
			value: t.salary,
			kind: "positive",
			color: G[0]
		},
		{
			label: "生活消费",
			value: -Cn.consumption,
			kind: "negative",
			color: G[4]
		},
		{
			label: "投资预留",
			value: -W.budgetUsage.investment,
			kind: "negative",
			color: G[2]
		},
		{
			label: "应急预留",
			value: -W.budgetUsage.emergency,
			kind: "negative",
			color: G[3]
		},
		{
			label: "现金余量",
			value: t.salary - Cn.totalOutflow,
			kind: "end"
		}
	], ro = Ba.waterfall.map((e, t) => ({
		...e,
		color: e.kind === "end" ? e.value < 0 ? G[4] : G[1] : G[[
			0,
			4,
			2,
			3
		][t]]
	})), io = bn.allocationRows.map((e) => ({
		label: e.name,
		value: e[t.mode]
	})).filter((e) => e.value > 0).map((e, t) => ({
		...e,
		color: G[t % G.length]
	})), ao = Ba.annual.map((e, t) => ({
		...e,
		color: G[t % G.length]
	})), oo = E(e, k, d, We), so = /* @__PURE__ */ (0, b.jsxs)(J, {
		title: "年度资金分布",
		summary: T,
		children: [/* @__PURE__ */ (0, b.jsx)(Wi, {
			data: ao,
			centerLabel: "12个月预算",
			centerValue: K(bn.annualOutflow)
		}), /* @__PURE__ */ (0, b.jsxs)("p", { children: [
			oo.status,
			" · 期内已记净消费 ",
			R(oo.spending),
			"（不含基金预留）",
			oo.undated ? "；跨界未标日期的金额暂不计入" : ""
		] })]
	}), co = Jn.map((e, t) => ({
		label: e.month,
		value: W.netWorth + (t + 1) * (En.inflow - En.consumption - En.extraOutflow)
	})), lo = [
		{
			label: "总资产",
			value: W.totalAssets,
			color: G[0]
		},
		{
			label: "总负债",
			value: W.totalDebt,
			color: G[4]
		},
		{
			label: "净资产",
			value: Math.max(W.netWorth, 0),
			color: G[1]
		}
	], uo = Pe.map((e, t) => ({
		label: e.name.trim() || "未命名资产",
		value: e.amount,
		color: G[t % G.length],
		detail: e.note.trim() || K(e.amount)
	})), fo = z.map((e, t) => ({
		label: e.name.trim() || "未命名负债",
		value: e.amount,
		color: G[(t + 4) % G.length]
	})), po = Ve.map((e, t) => ({
		label: e.name,
		value: e.current,
		max: e.target,
		color: G[t % G.length],
		detail: `预期 ${K(e.monthly)} / 实际 ${K(e.actualMonthly)}`
	})), mo = Ve.reduce((e, t) => e + t.current, 0), ho = Ve.reduce((e, t) => e + t.target, 0), go = Ue.reduce((e, t) => e + t.monthly, 0), _o = Ve.reduce((e, t) => e + t.actualMonthly, 0), vo = Math.max(0, Fa.findIndex((e) => e.id === O)), yo = Fa.map((e, t) => ({
		label: Pr(e.label),
		value: e.id === O ? _o : go,
		color: e.id === O ? G[1] : G[t % G.length],
		detail: e.id === O ? "实际投入" : "预期准备"
	})), bo = Fa.map((e, t) => ({
		label: Pr(e.label),
		value: _n(e) + (e.id === O ? _o : go),
		color: e.id === O ? G[2] : G[t % G.length],
		detail: `支出 ${K(_n(e))}`
	})), xo = Fa.map((e, t) => ({
		label: Pr(e.label),
		value: Math.min(ho, mo + _o + go * Math.max(0, t - vo - 1))
	})), So = We.map((e, t) => {
		let n = e.actualDate ? 0 : Math.max(0, e.target - e.current), r = e.dueDate < je(), i = ti(je().slice(0, 7), e.dueDate);
		return {
			...e,
			index: t,
			gap: n,
			monthsLeft: i,
			monthlyNeed: r ? 0 : n / i,
			status: e.actualDate ? "已按实际日期登记" : n <= 0 ? "已覆盖" : r ? "日期已过，状态待核实" : i <= 2 ? "紧急补齐" : "持续准备"
		};
	}), Co = So.reduce((e, t) => e + t.current, 0), wo = So.reduce((e, t) => e + t.target, 0), To = So.reduce((e, t) => e + t.gap, 0), Eo = So.filter((e) => e.gap > 0 && e.dueDate >= je() && e.monthsLeft <= 2).reduce((e, t) => e + t.gap, 0), Do = So.reduce((e, t) => e + t.monthlyNeed, 0), Oo = kn.available, ko = t.rows.find((e) => e.id === "investment")?.[t.mode] ?? 0, Ao = ko ? W.investmentReserve / ko : 0, jo = W.monthlySurplus, Mo = kn.deductions.map((e, t) => ({
		label: e.name,
		value: e.amount,
		color: G[t % G.length],
		detail: e.source
	})), No = So.filter((e) => e.gap > 0).sort((e, t) => e.dueDate.localeCompare(t.dueDate)).map((e, t) => ({
		label: e.name,
		value: e.gap,
		color: e.monthsLeft <= 2 ? G[4] : G[(t + 2) % G.length],
		detail: `${e.dueDate} / 每月需 ${K(e.monthlyNeed)}`
	})), Po = So.filter((e) => e.gap > 0).map((e, t) => ({
		label: e.name,
		value: e.monthlyNeed,
		color: e.monthsLeft <= 2 ? G[4] : G[t % G.length],
		detail: `${e.monthsLeft} 个月内`
	})), Fo = [
		{
			title: "现金流安全",
			tone: W.monthlySurplus < 0 ? "red" : jo < Do ? "amber" : "green",
			summary: `扣除消费与基金预留后可用 ${K(W.monthlySurplus)}`,
			detail: `收入 ${K(vn)}，实际消费 ${K(W.spendingActual)}，投资预留 ${K(W.budgetUsage.investment)}，应急预留 ${K(W.budgetUsage.emergency)}；已记入消费的家用不再扣一次。`,
			action: W.monthlySurplus < 0 ? "先把当月余额转正，暂停非必要小旅行和新增非刚性支出。" : jo < Do ? "未来大花费项目每月需求高于可用现金，优先压缩可调整项目或生活支出。" : "现金流可以覆盖当前安排，继续保持每月复盘。"
		},
		{
			title: "大花费项目覆盖",
			tone: Oo < 0 ? "red" : Eo > 0 ? "amber" : "green",
			summary: `大花费项目缺口 ${K(To)}，未分配现金 ${K(Oo)}`,
			detail: `手动项目实际 ${K(Co)} / 目标 ${K(wo)}；投资待投金 ${K(W.investmentReserve)} 单独锁定。`,
			action: Oo < 0 ? "资金标签超过可动用现金，需要减少已锁定金额或重新分配账户用途。" : Eo > 0 ? "两个月内到期的大花费项目仍有缺口，优先补齐搬家、分期和近期旅行。" : "大花费项目结构健康，按截止日期继续补齐缺口。"
		},
		{
			title: "投资纪律",
			tone: Ao >= 2 ? "green" : Ao >= 1 ? "amber" : "red",
			summary: `待投资金可覆盖 ${Ao.toFixed(1)} 个月计划`,
			detail: `A股待投 ${K(W.aShareInvestmentReserve)}，美股待投 ${K(W.usShareInvestmentReserve)}，当前每月投资预算 ${K(ko)}。`,
			action: Ao >= 2 ? "不需要额外加速投入；保持只用待投资金，不动应急、旅行和家庭责任资金。" : "待投资金覆盖不足，新增投入前先确认应急金和大花费项目不被挤占。"
		},
		{
			title: "应急与负债",
			tone: W.emergencyCoverage >= 3 && W.totalDebt <= vn * .2 ? "green" : "amber",
			summary: `应急覆盖 ${W.emergencyCoverage.toFixed(1)} 个月，负债 ${K(W.totalDebt)}`,
			detail: `应急目标 ${K(W.emergencyTarget)}，当前 ${K(W.currentEmergencyFund)}；总负债率 ${Mr(W.debtRatio)}。`,
			action: W.emergencyCoverage < 1 ? "先把硬应急金做到 1 个月必要支出，再追求更高投资速度。" : `应急金继续向 ${De} 个月、${K(W.emergencyTarget)} 的统一目标推进；分期余额按实际核对。`
		}
	], Io = H(mn), Lo = [
		`${an.label}财务分析报告`,
		"",
		`1. 净资产与现金：总资产 ${K(W.totalAssets)}，净资产 ${K(W.netWorth)}，可提取现金 ${K(kn.liquidCash)}，扣除专项后可自由动用 ${K(Oo)}。`,
		`2. 收支：收入 ${K(vn)}，实际消费 ${K(W.spendingActual)}，投资及应急预留 ${K(W.budgetUsage.reserved)}，含预留支出 ${K(W.budgetUsage.spending)}，当月可用结余 ${K(W.monthlySurplus)}。预留仍属个人资产，每月扣一次。`,
		`3. 家庭责任：父母 ${K(W.parentAllocation)}，伴侣 ${K(W.partnerAllocation)}，合计占收入 ${Mr((W.parentAllocation + W.partnerAllocation) / Math.max(vn, 1))}。`,
		`4. 大花费项目：目标 ${K(wo)}，实际 ${K(Co)}，缺口 ${K(To)}，其中两个月内缺口 ${K(Eo)}。`,
		`5. 投资：投资市值 ${K(W.investmentValue)}，待投资金 ${K(W.investmentReserve)}，计划覆盖 ${Ao.toFixed(1)} 个月，浮动盈亏 ${K(W.investmentPnL)}。`,
		`6. 应急与负债：应急覆盖 ${W.emergencyCoverage.toFixed(1)} 个月，总负债 ${K(W.totalDebt)}，负债率 ${Mr(W.debtRatio)}。`,
		`7. 学习用途：已归类学习净支出 ${R(Io.total)}；${Io.rows.length ? Io.rows.map((e) => `${e.name} ${R(e.actual)}（${e.note?.trim() || "用途待补"}）`).join("；") : "暂无已归类明细，不能据此判断没有学习支出"}。${Io.unassigned === 0 ? "" : `另有 ${R(Io.unassigned)} 支出待归类。`}`,
		"",
		"行动建议：",
		...Fo.map((e, t) => `${t + 1}. ${e.title}：${e.action}`)
	].join("\n"), Ro = ze.map((t, n) => ({
		label: t.name,
		value: t.amount,
		color: G[n % G.length],
		detail: Ne(t.date, e)
	})), zo = ze.flatMap((t, n) => {
		let r = Me(t.date, e);
		return r === null || r < 0 ? [] : [{
			label: t.name,
			value: r,
			color: G[n % G.length],
			detail: `${t.date} / ${Ne(t.date, e)}`
		}];
	}), Bo = [
		{
			id: "salary",
			name: "工资",
			amount: un,
			flow: "收入",
			source: `${an.label}收入底表`
		},
		{
			id: "stock-income",
			name: "炒股月结",
			amount: Math.max(dn, 0),
			flow: "收入",
			source: `${an.label}收入底表`
		},
		{
			id: "other-income",
			name: "其他收入",
			amount: fn,
			flow: "收入",
			source: `${an.label}收入底表`
		},
		{
			id: "spending-actual",
			name: "账本实际支出",
			amount: Rr(sn),
			flow: "支出",
			source: `${ln} 实际汇总`
		},
		{
			id: "project-payments",
			name: "大花费项目实付",
			amount: gn.total,
			flow: "支出",
			source: "按实际日期归月，不重复计入已记账项目"
		},
		{
			id: "investment-earmark",
			name: "投资基金预留",
			amount: W.budgetUsage.investment,
			flow: "支出",
			source: "当前预算方案，每月预留一次；非消费"
		},
		{
			id: "emergency-earmark",
			name: "应急基金预留",
			amount: W.budgetUsage.emergency,
			flow: "支出",
			source: "当前预算方案，每月预留一次；非消费"
		},
		{
			id: "spending-total",
			name: "支出合计（含预留）",
			amount: W.budgetUsage.spending,
			flow: "合计",
			source: "实际消费 + 投资预留 + 应急预留，不再叠加划拨"
		},
		{
			id: "spending-plan",
			name: "总预算（含基金）",
			amount: W.budgetUsage.budget,
			flow: "预算",
			source: "当前年度方案月度分配"
		},
		{
			id: "budget-remaining",
			name: "可花预算剩余",
			amount: W.budgetRemaining,
			flow: "可转储蓄",
			source: "总预算 - 含预留支出"
		},
		{
			id: "travel-saving",
			name: "旅游储蓄",
			amount: W.travelAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "learning-saving",
			name: "学习储蓄",
			amount: W.learningAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "parent-saving",
			name: "父母储蓄",
			amount: W.parentAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "partner-saving",
			name: "伴侣基金",
			amount: W.partnerAllocationSource,
			flow: "家庭分配",
			source: "目标管理本月实际投入，不计入个人总资产"
		},
		{
			id: "emergency-saving",
			name: "应急金投入",
			amount: W.emergencyAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "ashare-plan",
			name: "A股账本分配",
			amount: he,
			flow: "资产分配",
			source: "账本投资分配，非当前预测预算"
		},
		{
			id: "usshare-plan",
			name: "美股账本分配",
			amount: _e,
			flow: "资产分配",
			source: "账本投资分配，非当前预测预算"
		},
		{
			id: "hkshare-plan",
			name: "港股账本分配",
			amount: be,
			flow: "资产分配",
			source: "账本投资分配，非当前预测预算"
		},
		{
			id: "investment-reserve",
			name: "投资待投金",
			amount: W.investmentReserve,
			flow: "大花费项目",
			source: "账户用途自动识别：A股待投 + 美股待投"
		},
		{
			id: "fund-bucket-gap",
			name: "大花费项目缺口",
			amount: To,
			flow: "大花费项目",
			source: "大花费项目目标 - 实际金额"
		},
		{
			id: "liquid-after-buckets",
			name: "可自由动用现金",
			amount: Oo,
			flow: "安全垫",
			source: "可提取账户 - 专项账户占用 - 项目追加锁定（关联后去重）"
		},
		{
			id: "monthly-surplus",
			name: "当月可用结余",
			amount: W.monthlySurplus,
			flow: "结余",
			source: "收入 - 实际消费 - 投资及应急预留；其他分配明细不再扣减"
		}
	], Vo = [
		{
			label: "收入",
			value: vn,
			color: G[0]
		},
		{
			label: "实际消费",
			value: W.spendingActual,
			color: G[4]
		},
		{
			label: "投资及应急预留",
			value: W.budgetUsage.reserved,
			color: G[1]
		},
		{
			label: "月结余",
			value: W.monthlySurplus,
			color: G[3]
		}
	], Ho = N.map((e, t) => {
		let n = _i(e.value, e.currency, I, fe), r = _i(e.cost, e.currency, I, fe), i = W.investmentValue ? n / W.investmentValue * 100 : 0, a = r ? (n - r) / r * 100 : 0;
		return {
			label: e.market,
			x: Ar(i),
			y: Ar(a + 50),
			value: `${a.toFixed(1)}% / ${i.toFixed(0)}%`,
			color: G[t % G.length]
		};
	}), Uo = W.health.dimensions.map((e, t) => ({
		...e,
		detail: `${e.value.toFixed(0)}分 · 权重 ${e.weight}%`,
		color: G[t % G.length]
	})), Wo = [
		{
			label: "固定支出率",
			x: Ar(W.fixedRatio * 120),
			y: Ar(W.fixedRatio > .5 ? 86 : W.fixedRatio > .35 ? 62 : 32),
			value: Mr(W.fixedRatio),
			color: W.fixedRatio > .5 ? G[4] : W.fixedRatio > .35 ? G[2] : G[1]
		},
		{
			label: "应急金缺口",
			x: Ar(100 - W.emergencyCoverage / Math.max(De, 1) * 100),
			y: Ar(80 - W.emergencyCoverage * 10),
			value: `${W.emergencyCoverage.toFixed(1)}月`,
			color: G[2]
		},
		{
			label: "预测期末余量",
			x: Ar((Ja * 4 - (Jn[Jn.length - 1]?.balance ?? 0)) / Math.max(Ja * 4, 1) * 100),
			y: Ar((Ja * 3 - (Jn[Jn.length - 1]?.balance ?? 0)) / Math.max(Ja * 3, 1) * 100),
			value: K(Jn[Jn.length - 1]?.balance ?? 0),
			color: G[0]
		},
		{
			label: "负债率",
			x: Ar(W.debtRatio * 100),
			y: Ar(W.debtRatio * 120),
			value: Mr(W.debtRatio),
			color: G[4]
		},
		{
			label: "投资波动",
			x: Ar(Math.abs(W.investmentPnL) / Math.max(W.investmentCost, 1) * 100),
			y: W.investmentPnL >= 0 ? 34 : 72,
			value: K(W.investmentPnL),
			color: W.investmentPnL >= 0 ? G[1] : G[4]
		}
	], Go = Ke.map((e, t) => ({
		label: e.name,
		value: e.score,
		color: G[t % G.length]
	})), Ko = Kn.map((e, t) => ({
		label: Pr(e.label),
		value: e.income,
		color: e.monthId === O ? G[0] : G[t % G.length],
		detail: e.monthId === O && !In ? "当前预览" : "已存档"
	})), qo = Kn.map((e, t) => ({
		label: Pr(e.label),
		value: e.spending,
		color: e.monthId === O ? G[4] : G[(t + 4) % G.length],
		detail: e.monthId === O && !In ? "当前预览" : "已存档"
	})), Jo = Kn.map((e) => ({
		label: Pr(e.label),
		value: e.netWorth
	})), Yo = Kn.map((e) => ({
		label: Pr(e.label),
		value: e.accountTotal
	})), Xo = Kn.map((e) => ({
		label: Pr(e.label),
		value: e.surplus
	})), Zo = Vn.income - (Un?.income ?? 0), Qo = Vn.spending - (Un?.spending ?? 0), $o = Vn.accountTotal - (Un?.accountTotal ?? 0), es = Vn.netWorth - (Un?.netWorth ?? 0);
	async function ts() {
		try {
			await navigator.clipboard.writeText(Lo), xt("报告已复制到剪贴板");
		} catch {
			xt("复制失败，可以直接选中文本复制");
		}
	}
	return /* @__PURE__ */ (0, b.jsxs)("main", {
		className: "finance-page",
		children: [/* @__PURE__ */ (0, b.jsxs)("nav", {
			className: "side-nav",
			"aria-label": "财务模块导航",
			children: [
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "brand",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "brand-mark",
						children: "PF"
					}), /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: "个人财务系统" }), /* @__PURE__ */ (0, b.jsx)("small", { children: "年度预算 / 财务账本" })] })]
				}),
				/* @__PURE__ */ (0, b.jsx)("button", {
					className: !S || S.id === "overview" ? "active" : "",
					"aria-current": !S || S.id === "overview" ? "location" : void 0,
					type: "button",
					onClick: () => xa("overview"),
					children: "总览"
				}),
				kr.map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
					className: S?.id === e.id ? "active" : "",
					"aria-current": S?.id === e.id ? "location" : void 0,
					type: "button",
					onClick: () => xa(e.id),
					children: e.title
				}, e.id))
			]
		}), /* @__PURE__ */ (0, b.jsxs)("section", {
			className: "workspace",
			children: [
				/* @__PURE__ */ (0, b.jsxs)("header", {
					className: "topbar",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h1", { children: "长期个人财务管理系统" }), /* @__PURE__ */ (0, b.jsx)("p", { children: "平时先用手机上的「咔皮记账」记录支出，每周复盘时再同步到这里。早餐、地铁通勤和零食等小额支出不在 App 里逐笔记录，只在这里按周汇总。" })] }), /* @__PURE__ */ (0, b.jsx)("div", {
						className: "period-tabs",
						"aria-label": "时间视图",
						children: [
							"周",
							"月",
							"季",
							"年"
						].map((e) => /* @__PURE__ */ (0, b.jsx)("button", {
							className: w === e ? "active" : "",
							onClick: () => D(e),
							children: e
						}, e))
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("section", {
					className: "data-safety-bar",
					"aria-label": "数据保存与备份",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "save-indicator",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { className: Ct ? "save-dot ready" : "save-dot" }), /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: V }), /* @__PURE__ */ (0, b.jsxs)("small", { children: ["本机自动保存 · 每 30 秒检查 · ", st] })] })]
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "data-actions",
						children: [
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "primary-button",
								disabled: !Ct || dt,
								type: "button",
								onClick: () => void Ht(),
								children: "保存当前数据"
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "secondary-button",
								disabled: !Ct || dt,
								type: "button",
								onClick: () => void Mn(),
								children: "保存本月月报"
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "secondary-button",
								disabled: !Ct || dt,
								type: "button",
								onClick: () => void Wt(),
								children: "保存完整版本"
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "secondary-button",
								type: "button",
								onClick: () => y((e) => e.includes("cloudSync") ? e : [...e, "cloudSync"]),
								children: "打开云同步"
							}),
							/* @__PURE__ */ (0, b.jsxs)("button", {
								className: "secondary-button",
								type: "button",
								onClick: () => mt((e) => !e),
								children: ["历史版本 ", Qe.length > 0 ? `(${Qe.length})` : ""]
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "secondary-button",
								type: "button",
								disabled: !Ct || dt,
								onClick: Yt,
								children: "导出备份"
							}),
							/* @__PURE__ */ (0, b.jsx)("button", {
								className: "secondary-button",
								type: "button",
								onClick: () => Nt.current?.click(),
								children: "导入备份"
							}),
							/* @__PURE__ */ (0, b.jsx)("input", {
								ref: Nt,
								className: "visually-hidden",
								accept: "application/json,.json",
								type: "file",
								onChange: (e) => {
									let t = e.target.files?.[0];
									t && Zt(t);
								}
							})
						]
					})]
				}),
				pt && /* @__PURE__ */ (0, b.jsxs)("section", {
					className: "history-panel",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "history-heading",
						children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "历史版本" }), /* @__PURE__ */ (0, b.jsxs)("p", { children: [
							"已保存 ",
							Qe.length,
							" 个手动快照。"
						] })] }), /* @__PURE__ */ (0, b.jsx)("button", {
							className: "secondary-button",
							type: "button",
							onClick: () => mt(!1),
							children: "关闭"
						})]
					}), Qe.length === 0 ? /* @__PURE__ */ (0, b.jsx)("div", {
						className: "history-empty",
						children: "还没有历史版本。点击“保存历史版本”即可创建第一个快照。"
					}) : /* @__PURE__ */ (0, b.jsx)("div", {
						className: "history-list",
						children: Qe.map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
							className: "history-item",
							children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: ni(e.createdAt) }), /* @__PURE__ */ (0, b.jsxs)("span", { children: [
								e.data.selectedMonth ?? O,
								" · ",
								e.data.accounts.length,
								" 个账户"
							] })] }), /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "history-actions",
								children: [/* @__PURE__ */ (0, b.jsx)("button", {
									className: "secondary-button",
									type: "button",
									onClick: () => Gt(e),
									children: "恢复"
								}), /* @__PURE__ */ (0, b.jsx)("button", {
									className: "danger-button",
									type: "button",
									onClick: () => Kt(e.id),
									children: "删除"
								})]
							})]
						}, e.id))
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)(ce, {
					plan: t,
					onChange: ii,
					saveAction: /* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						disabled: !Ct || dt,
						onClick: () => void Ht(),
						children: "保存分配预算"
					}),
					saveStatus: `${V} · ${st}`
				}),
				/* @__PURE__ */ (0, b.jsxs)("details", {
					className: "finance-ledger",
					open: h,
					onToggle: (e) => g(e.currentTarget.open),
					children: [
						/* @__PURE__ */ (0, b.jsxs)("summary", { children: ["查看账本、资产与历史记录 ", /* @__PURE__ */ (0, b.jsx)("span", { children: "按已保存的月份查看实际数据" })] }),
						/* @__PURE__ */ (0, b.jsx)("p", {
							className: "ledger-context",
							children: "预算汇总与上方年度方案和所选月份类型同步。账户余额、资产和历史收支按已录入数据计算；核算当前净资产前，请更新公司借款及各账户余额。"
						}),
						/* @__PURE__ */ (0, b.jsxs)("section", {
							className: "overview",
							id: "finance-overview",
							tabIndex: -1,
							"aria-labelledby": "finance-overview-title",
							children: [
								/* @__PURE__ */ (0, b.jsxs)("div", {
									className: "section-title",
									children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h2", {
										id: "finance-overview-title",
										children: "账户与收支总览"
									}), /* @__PURE__ */ (0, b.jsxs)("p", { children: [
										ln,
										" · 10号账期 · ",
										l ? `最近整期更新截至 ${l}` : "尚未整期更新",
										" · 账户与持仓为当前模块余额。"
									] })] }), /* @__PURE__ */ (0, b.jsx)("span", {
										className: "pill good",
										children: "公开页已脱敏"
									})]
								}),
								/* @__PURE__ */ (0, b.jsx)("div", {
									className: "overview-grid",
									"aria-label": "所选月收支概览",
									children: Na.slice(0, 4).map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
										"data-testid": e.id,
										className: `overview-card ${e.tone}`,
										children: [
											/* @__PURE__ */ (0, b.jsx)("span", { children: e.title }),
											/* @__PURE__ */ (0, b.jsx)("strong", { children: e.value }),
											/* @__PURE__ */ (0, b.jsx)("small", { children: e.detail })
										]
									}, e.id))
								}),
								/* @__PURE__ */ (0, b.jsx)(Sn, {
									records: r,
									accounts: M,
									projects: We,
									onOpen: () => xa("periodReview")
								}),
								/* @__PURE__ */ (0, b.jsx)(Tn, {
									records: r,
									updates: s
								}),
								/* @__PURE__ */ (0, b.jsx)(Fn, {
									today: e,
									records: r,
									updates: s,
									projects: We
								}),
								/* @__PURE__ */ (0, b.jsxs)("article", {
									className: "total-assets-hero",
									children: [/* @__PURE__ */ (0, b.jsxs)("div", {
										className: "total-assets-main",
										children: [
											/* @__PURE__ */ (0, b.jsx)("span", { children: "当前总资产与负债" }),
											/* @__PURE__ */ (0, b.jsx)("strong", { children: K(W.totalAssets) }),
											/* @__PURE__ */ (0, b.jsxs)("small", { children: [
												"资产合计 ",
												K(W.totalAssets),
												" / 总负债 ",
												K(W.totalDebt),
												" / 净资产 ",
												K(W.netWorth),
												"；家庭及伴侣储蓄单列，不计入个人总资产。"
											] })
										]
									}), /* @__PURE__ */ (0, b.jsx)("div", {
										className: "total-assets-breakdown",
										"aria-label": "总资产和负债资金分布",
										children: ja.map((e) => /* @__PURE__ */ (0, b.jsxs)("div", {
											className: `asset-breakdown-item ${e.className ?? ""}`.trim(),
											style: { "--asset-color": e.color },
											children: [
												/* @__PURE__ */ (0, b.jsx)("span", { children: e.label }),
												/* @__PURE__ */ (0, b.jsx)("strong", { children: K(e.value) }),
												/* @__PURE__ */ (0, b.jsx)("em", { children: e.detail })
											]
										}, e.label))
									})]
								}),
								/* @__PURE__ */ (0, b.jsx)("div", {
									className: "overview-grid",
									children: Na.slice(4).map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
										"data-testid": e.id,
										className: `overview-card ${e.tone} ${e.items ? "with-line-items" : ""}`.trim(),
										children: [
											/* @__PURE__ */ (0, b.jsx)("span", { children: e.title }),
											/* @__PURE__ */ (0, b.jsx)("strong", { children: e.value }),
											e.items ? /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "overview-detail-list",
												children: [/* @__PURE__ */ (0, b.jsx)("small", { children: e.detail }), /* @__PURE__ */ (0, b.jsx)("div", {
													className: "overview-line-items",
													"aria-label": `${e.title}明细`,
													children: e.items.map((e) => /* @__PURE__ */ (0, b.jsxs)("div", {
														className: "overview-line-item",
														children: [
															/* @__PURE__ */ (0, b.jsx)("span", { children: e.label }),
															/* @__PURE__ */ (0, b.jsx)("em", { children: e.value }),
															/* @__PURE__ */ (0, b.jsx)("small", { children: e.note })
														]
													}, e.label))
												})]
											}) : /* @__PURE__ */ (0, b.jsx)("small", { children: e.detail })
										]
									}, e.title))
								}),
								/* @__PURE__ */ (0, b.jsxs)("section", {
									className: "analytics-section",
									children: [/* @__PURE__ */ (0, b.jsx)("div", {
										className: "section-title compact",
										children: /* @__PURE__ */ (0, b.jsxs)("div", { children: [
											/* @__PURE__ */ (0, b.jsx)("h2", { children: "图表分析区" }),
											/* @__PURE__ */ (0, b.jsxs)("p", { children: [ln, " · 10号账期 · 账户余额按最新数据统计。"] }),
											on.undatedCount > 0 && /* @__PURE__ */ (0, b.jsxs)("p", { children: [
												"历史底表有 ",
												on.undatedCount,
												" 项未标日期金额，暂沿用原月份归属。"
											] }),
											on.warnings.length > 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
												role: "alert",
												children: [
													"待确认：",
													on.warnings.join("；"),
													"。待确认金额未补算。"
												]
											})
										] })
									}), /* @__PURE__ */ (0, b.jsxs)("div", {
										className: "chart-grid four",
										children: [
											/* @__PURE__ */ (0, b.jsx)(J, {
												title: "账本现金流日历",
												summary: ln,
												children: /* @__PURE__ */ (0, b.jsx)(Zi, { events: or })
											}),
											/* @__PURE__ */ (0, b.jsxs)(J, {
												title: "本月实际收支",
												summary: ln,
												className: "monthly-actual-panel",
												children: [/* @__PURE__ */ (0, b.jsxs)("section", {
													className: "monthly-actual-section",
													"aria-label": "本月实际收入",
													children: [/* @__PURE__ */ (0, b.jsxs)("div", {
														className: "monthly-actual-heading",
														children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "本月实际收入" }), /* @__PURE__ */ (0, b.jsx)("strong", {
															className: "positive",
															children: R(vn)
														})]
													}), Pa.some((e) => e.value !== 0) ? /* @__PURE__ */ (0, b.jsx)(Ki, {
														data: Pa.filter((e) => e.value !== 0),
														valueFormatter: K
													}) : /* @__PURE__ */ (0, b.jsx)("p", {
														className: "muted",
														children: "本月暂无实际收入"
													})]
												}), /* @__PURE__ */ (0, b.jsxs)("section", {
													className: "monthly-actual-section",
													"aria-label": "本月实际支出",
													children: [/* @__PURE__ */ (0, b.jsxs)("div", {
														className: "monthly-actual-heading",
														children: [/* @__PURE__ */ (0, b.jsx)("h3", { children: "本月实际支出" }), /* @__PURE__ */ (0, b.jsx)("strong", {
															className: "negative",
															children: R(W.spendingActual)
														})]
													}), Wa.length ? /* @__PURE__ */ (0, b.jsx)(Ki, {
														data: Wa,
														valueFormatter: K
													}) : /* @__PURE__ */ (0, b.jsx)("p", {
														className: "muted",
														children: "本月暂无实际支出"
													})]
												})]
											}),
											/* @__PURE__ */ (0, b.jsx)(J, {
												title: "本月收支现金瀑布",
												summary: `${ln} / 实际收支`,
												children: /* @__PURE__ */ (0, b.jsx)(Qi, { data: ro })
											}),
											/* @__PURE__ */ (0, b.jsx)(J, {
												title: "本月预算分配",
												summary: `计划 ${K(W.budgetUsage.budget)} / 含投资与应急预留`,
												children: /* @__PURE__ */ (0, b.jsx)(Ki, {
													data: Ua,
													valueFormatter: K
												})
											}),
											/* @__PURE__ */ (0, b.jsx)(J, {
												title: "资产结构",
												summary: `总资产 ${K(W.totalAssets)}`,
												children: /* @__PURE__ */ (0, b.jsx)(Wi, {
													data: Za,
													centerLabel: "总资产",
													centerValue: K(W.totalAssets)
												})
											}),
											so,
											/* @__PURE__ */ (0, b.jsx)(J, {
												title: "账本健康维度",
												summary: `${an.label} / 综合 ${W.score} 分`,
												children: /* @__PURE__ */ (0, b.jsx)(Ki, {
													data: Uo,
													valueFormatter: (e) => `${e.toFixed(0)}分`,
													percentMode: !0
												})
											}),
											/* @__PURE__ */ (0, b.jsx)(J, {
												title: "账本风险矩阵",
												summary: `${an.label}账本模型`,
												className: "wide risk-panel",
												children: /* @__PURE__ */ (0, b.jsx)($i, { data: Wo })
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, b.jsx)("div", {
									className: "module-grid",
									children: kr.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
										className: `module-card ${v.includes(e.id) ? "selected" : ""}`,
										onClick: () => ba(e.id),
										children: [
											/* @__PURE__ */ (0, b.jsx)("strong", { children: e.title }),
											/* @__PURE__ */ (0, b.jsx)("span", { children: e.desc }),
											/* @__PURE__ */ (0, b.jsx)("em", { children: v.includes(e.id) ? "已打开，点击关闭" : "打开详情" })
										]
									}, e.id))
								})
							]
						}),
						v.length > 0 && /* @__PURE__ */ (0, b.jsxs)("section", {
							className: "selected-modules",
							children: [/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "section-title selected-title",
								children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: "已打开模块" }), /* @__PURE__ */ (0, b.jsx)("p", { children: "可以同时观看多个模块；每个模块左侧是数据，右侧是图表。" })] }), /* @__PURE__ */ (0, b.jsxs)("div", {
									className: "panel-actions",
									children: [/* @__PURE__ */ (0, b.jsx)("button", {
										onClick: Sa,
										children: "打开全部"
									}), /* @__PURE__ */ (0, b.jsx)("button", {
										onClick: () => y([]),
										children: "全部收起"
									})]
								})]
							}), v.map((f) => /* @__PURE__ */ (0, b.jsxs)("section", {
								className: "detail-panel",
								id: `finance-${f}`,
								tabIndex: -1,
								"aria-label": kr.find((e) => e.id === f)?.title,
								children: [
									f === "income" && /* @__PURE__ */ (0, b.jsxs)(yi, {
										title: "收入",
										desc: "收入只看实际到账；炒股月结算单独记录，不进入现金流预测。",
										children: [/* @__PURE__ */ (0, b.jsx)(hi, {
											label: "每月工资规划（元）",
											value: t.salary,
											onChange: (e) => ii({
												...t,
												salary: e
											})
										}), /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsx)(xn, {
													records: r,
													projects: We,
													flow: "income"
												}),
												/* @__PURE__ */ (0, b.jsx)(_t, {
													flow: "income",
													month: an,
													entries: d,
													onSave: xi,
													onDelete: Si
												}, `income-${an.id}`),
												/* @__PURE__ */ (0, b.jsx)(Ei, {
													records: k,
													selectedMonth: O,
													onSelect: re,
													addMonthRecord: Br,
													deleteMonthRecord: Zr,
													updateMonthRecord: Nr
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "收入结构",
														summary: `${an.label} ${K(vn)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: Pa,
															centerLabel: "实际收入",
															centerValue: K(vn)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "收入口径",
														summary: "股票月结不进预测",
														children: /* @__PURE__ */ (0, b.jsx)(Yi, {
															data: Pa,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "月度收入趋势",
														summary: "按月份分开记录",
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: Ia,
															valueFormatter: K
														})
													})
												]
											})
										})]
									}),
									f === "spending" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "支出",
										desc: "细项支出按大类归属；学习单列用途，日常使用可按咔皮记账报告核对。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsx)(bi, {
													records: k,
													selectedMonth: O,
													onAddMonth: Br,
													onChange: re,
													onDeleteSelectedMonth: () => Zr(O)
												}),
												/* @__PURE__ */ (0, b.jsx)(xn, {
													records: r,
													projects: We,
													flow: "expense"
												}),
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													"aria-label": "月度支出与基金预留",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "实际消费",
															value: K(W.spendingActual)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "投资基金预留",
															value: K(W.budgetUsage.investment)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "应急基金预留",
															value: K(W.budgetUsage.emergency)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "支出合计（含预留）",
															value: K(W.budgetUsage.spending)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "可花预算剩余",
															value: K(W.budgetUsage.remaining)
														})
													]
												}),
												/* @__PURE__ */ (0, b.jsx)("p", { children: "基金按当前预算方案每月自动预留一次，转入账户不再另记消费；以下账本保留实际消费明细。" }),
												/* @__PURE__ */ (0, b.jsx)(_t, {
													flow: "expense",
													month: an,
													entries: d,
													onSave: xi,
													onDelete: Si
												}, `spending-${an.id}`),
												/* @__PURE__ */ (0, b.jsx)(na, {
													budgets: pn,
													deleteBudget: fi,
													addBudget: di,
													addDetailedBudgets: gi,
													updateBudget: ui
												}),
												/* @__PURE__ */ (0, b.jsx)(ra, {
													budgets: mn,
													monthLabel: ln,
													allowance: t.rows.find((e) => e.id === "learning")?.[t.mode] ?? 0
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "实际支出分类",
														summary: `合计 ${K(W.spendingActual)}`,
														className: "spending-top-panel",
														children: Wa.length ? /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: Wa,
															valueFormatter: K
														}) : /* @__PURE__ */ (0, b.jsx)("p", {
															className: "muted",
															children: "本月暂无实际支出"
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "实际支出占比",
														summary: "账本净消费与未重复记账的大花费实付",
														children: Ka.length ? Ka.some((e) => e.value < 0) ? /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: Ka,
															valueFormatter: K
														}) : /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: Ka,
															centerLabel: "实际支出",
															centerValue: K(W.spendingActual)
														}) : /* @__PURE__ */ (0, b.jsx)("p", {
															className: "muted",
															children: "本月暂无实际支出"
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "分类预算执行",
														summary: "已发生净支出 / 当前预算",
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: Ga,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "当前月预算结构",
														summary: wn,
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: io,
															centerLabel: "全部预算",
															centerValue: K(W.budgetUsage.budget)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "月度支出趋势",
														summary: "实际消费 + 当前方案基金预留；历史存档不变",
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: La,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "月度结余趋势",
														summary: "收入 - 实际消费 - 当前方案基金预留",
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: Ra,
															valueFormatter: K
														})
													})
												]
											})
										})
									}),
									f === "cashflow" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "当前现金流预测",
										desc: "当前余额扣除专项占用，再测算六个完整月预算周期；不是本月剩余天数的到账预测。出差补贴未确认到账，不预支；历史账本不参与当前预算。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsx)(zi, { liquidity: kn }),
												/* @__PURE__ */ (0, b.jsxs)("label", {
													className: "field",
													children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "预测月份类型" }), /* @__PURE__ */ (0, b.jsxs)("select", {
														"aria-label": "预测月份类型",
														value: t.mode,
														onChange: (e) => ii({
															...t,
															mode: e.target.value
														}),
														children: [/* @__PURE__ */ (0, b.jsx)("option", {
															value: "normal",
															children: "普通月"
														}), /* @__PURE__ */ (0, b.jsx)("option", {
															value: "trip",
															disabled: t.awayMonths === 0,
															children: "出差月（不预支补贴）"
														})]
													})]
												}),
												/* @__PURE__ */ (0, b.jsx)(Ai, {
													accountTotal: kn.available,
													addCashflowCustomItem: si,
													monthlyInflow: qa,
													monthlyOutflow: Ja,
													rows: Xa
												}),
												/* @__PURE__ */ (0, b.jsx)(Ii, {
													baseDate: e,
													reminders: ze,
													addReminder: la,
													deleteReminder: ua,
													updateReminder: ca
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "可动用余量情景",
														summary: `${wn} × 6 个完整周期`,
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: eo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "月度流出压力",
														summary: `每月流出 ${K(Ja)}`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: to,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "现金瀑布",
														summary: "一个完整预算周期",
														children: /* @__PURE__ */ (0, b.jsx)(Qi, { data: no })
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "现金流日历",
														summary: "事项提醒，不重复扣预算",
														children: /* @__PURE__ */ (0, b.jsx)(Zi, { events: ar })
													})
												]
											})
										})
									}),
									f === "accounts" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "账户管理",
										desc: "账户可以新增、删除、编辑和拖动排序，修改后会联动总资产、现金流和图表。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsx)(b.Fragment, { children: /* @__PURE__ */ (0, b.jsx)(ji, {
												accounts: M,
												addAccount: vr,
												deleteAccount: Or,
												liquidAccountTotal: W.liquidAccountTotal,
												reorderAccount: jr,
												total: W.accountTotal,
												updateAccount: dr
											}) }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "账户余额分布",
														summary: `账户合计 ${K(W.accountTotal)} / 按余额降序`,
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: za,
															centerLabel: "账户",
															centerValue: K(W.accountTotal)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "可提取账户余额",
														summary: `含专项 ${K(kn.liquidCash)} / 自由动用 ${K(kn.available)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: za,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "账户用途映射",
														summary: "账户余额流向 / 按余额降序",
														children: /* @__PURE__ */ (0, b.jsx)(ea, {
															data: za,
															source: "账户池",
															valueFormatter: K
														})
													})
												]
											})
										})
									}),
									f === "budget" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "预算管理",
										desc: "与首页完整分配表同步，按不出差月份、出差月份及全年预算计算。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "button-row",
													children: [/* @__PURE__ */ (0, b.jsx)("button", {
														type: "button",
														className: "ghost-button",
														"aria-pressed": t.mode === "normal",
														onClick: () => n({
															...t,
															mode: "normal"
														}),
														children: "不出差月份"
													}), /* @__PURE__ */ (0, b.jsx)("button", {
														type: "button",
														className: "ghost-button",
														"aria-pressed": t.mode === "trip",
														disabled: t.awayMonths === 0,
														onClick: () => n({
															...t,
															mode: "trip"
														}),
														children: "出差月份"
													})]
												}),
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: `${wn}可分配资金`,
															value: K(Cn.income)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: `${wn}全部分配`,
															value: K(Cn.totalOutflow)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: `${wn}现金余量`,
															value: K(Cn.surplus)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "全年全部分配",
															value: K(bn.annualOutflow)
														})
													]
												}),
												/* @__PURE__ */ (0, b.jsx)(se, {
													plan: t,
													onChange: ii,
													titleId: "module-annual-allocation-title",
													saveAction: /* @__PURE__ */ (0, b.jsx)("button", {
														type: "button",
														disabled: !Ct || dt,
														onClick: () => void Ht(),
														children: "保存分配预算"
													}),
													saveStatus: `${V} · ${st}`
												}),
												/* @__PURE__ */ (0, b.jsxs)("details", { children: [
													/* @__PURE__ */ (0, b.jsx)("summary", { children: "查看历史月份预算与实际支出" }),
													/* @__PURE__ */ (0, b.jsx)("p", {
														className: "ledger-context",
														children: "以下是已保存月份的账本数据，年度分配表用于当前计划；历史预算金额可在这里单独维护。"
													}),
													/* @__PURE__ */ (0, b.jsx)(bi, {
														records: k,
														selectedMonth: O,
														onChange: re
													}),
													/* @__PURE__ */ (0, b.jsx)(na, {
														budgets: pn,
														deleteBudget: fi,
														addBudget: di,
														addDetailedBudgets: gi,
														updateBudget: ui
													})
												] })
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													so,
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: `${wn}分类分配`,
														summary: `合计 ${K(Cn.totalOutflow)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: io,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: `${wn}现金流核对`,
														summary: "工资预算口径 / 不含未到账出差补贴",
														children: /* @__PURE__ */ (0, b.jsx)(Qi, { data: X })
													})
												]
											})
										})
									}),
									f === "investment" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "投资管理",
										desc: "投资理财单独成栏，A股 / 美股 / 港股分开看；计划投入和市值都能改。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("div", {
												className: "form-grid",
												children: [
													/* @__PURE__ */ (0, b.jsx)(hi, {
														label: "美元兑人民币",
														value: I,
														onChange: de,
														step: .01
													}),
													/* @__PURE__ */ (0, b.jsx)(hi, {
														label: "港币兑人民币",
														value: fe,
														onChange: pe,
														step: .01
													}),
													/* @__PURE__ */ (0, b.jsx)(hi, {
														label: "A股月计划投入",
														value: he,
														onChange: ge
													}),
													/* @__PURE__ */ (0, b.jsx)(hi, {
														label: "美股月计划投入",
														value: _e,
														onChange: ye
													}),
													/* @__PURE__ */ (0, b.jsx)(hi, {
														label: "港股月计划投入",
														value: be,
														onChange: xe
													})
												]
											}), /* @__PURE__ */ (0, b.jsx)(Mi, {
												holdings: N,
												addHolding: wi,
												deleteHolding: Y,
												fxHkd: fe,
												fxUsd: I,
												updateHolding: Ci
											})] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "市场分布",
														summary: `投资市值 ${K(W.investmentValue)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: Qa,
															centerLabel: "投资",
															centerValue: K(W.investmentValue)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "盈亏绝对值",
														summary: `总盈亏 ${K(W.investmentPnL)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: $a,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "收益率 / 仓位",
														summary: "横轴仓位，纵轴收益",
														children: /* @__PURE__ */ (0, b.jsx)(ta, {
															data: Ho,
															xLabel: "仓位",
															yLabel: "收益"
														})
													})
												]
											})
										})
									}),
									f === "balance" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "资产负债表",
										desc: "资产项和负债项都支持新增、删除和直接编辑。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsx)(Ni, {
													addBalanceAsset: Gi,
													balanceAssets: Pe,
													deleteBalanceAsset: ia,
													totalAssets: W.totalAssets,
													updateBalanceAsset: Ti
												}),
												/* @__PURE__ */ (0, b.jsx)(Pi, {
													addLiability: oa,
													deleteLiability: sa,
													liabilities: z,
													updateLiability: aa
												}),
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "总资产",
															value: K(W.totalAssets)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "总负债",
															value: K(W.totalDebt)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "净资产",
															value: K(W.netWorth)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "负债率",
															value: Mr(W.debtRatio)
														})
													]
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "资产负债对比",
														summary: `净资产 ${K(W.netWorth)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: lo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "负债结构",
														summary: W.totalDebt ? `负债 ${K(W.totalDebt)}` : "当前无负债",
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: fo,
															centerLabel: "负债",
															centerValue: K(W.totalDebt)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "资产项结构",
														summary: `补录资产 ${K(W.manualAssetTotal)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: uo,
															centerLabel: "资产项",
															centerValue: K(W.manualAssetTotal)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "净资产趋势",
														summary: "按 6 个月现金预测推演",
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: co,
															valueFormatter: K
														})
													})
												]
											})
										})
									}),
									f === "emergency" && /* @__PURE__ */ (0, b.jsxs)(yi, {
										title: "应急&学习金",
										desc: "预算合并显示，应急储备与学习实际支出分开核算；学习额度不计为应急余额。",
										children: [/* @__PURE__ */ (0, b.jsxs)("div", {
											className: "stat-strip",
											children: [/* @__PURE__ */ (0, b.jsx)(q, {
												label: "每月应急划拨预算",
												value: K(t.rows.find((e) => e.id === "emergency")?.[t.mode] ?? 0)
											}), /* @__PURE__ */ (0, b.jsx)(q, {
												label: "每月学习消费预算",
												value: K(t.rows.find((e) => e.id === "learning")?.[t.mode] ?? 0)
											})]
										}), /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsx)(Fi, {
													saveAction: /* @__PURE__ */ (0, b.jsx)("button", {
														className: "primary-button",
														disabled: !Ct || dt,
														type: "button",
														onClick: () => void Ht(),
														children: "保存应急设置"
													}),
													emergencyFund: W.currentEmergencyFund,
													accountCount: An.length,
													emergencyMonthlyNeed: Oe,
													emergencyMonths: De,
													setEmergencyFund: pa,
													setEmergencyMonthlyNeed: Ae,
													setEmergencyMonths: ke
												}),
												/* @__PURE__ */ (0, b.jsxs)("p", {
													className: "review-caption",
													role: "status",
													children: [
														V,
														" · ",
														st
													]
												}),
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "覆盖月数",
															value: `${W.emergencyCoverage.toFixed(1)} 个月`
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "目标金额",
															value: K(W.emergencyTarget)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "缺口",
															value: K(Math.max(0, W.emergencyTarget - W.currentEmergencyFund))
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "当前进度",
															value: Mr(W.emergencyCoverage / Math.max(De, 1))
														})
													]
												}),
												/* @__PURE__ */ (0, b.jsxs)("label", {
													className: "field",
													children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "学习统计月份" }), /* @__PURE__ */ (0, b.jsx)("select", {
														"aria-label": "学习统计月份",
														value: O,
														onChange: (e) => re(e.target.value),
														children: k.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
															value: e.id,
															children: e.label
														}, e.id))
													})]
												}),
												/* @__PURE__ */ (0, b.jsx)(ra, {
													budgets: mn,
													monthLabel: ln,
													allowance: t.rows.find((e) => e.id === "learning")?.[t.mode] ?? 0
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [/* @__PURE__ */ (0, b.jsx)(J, {
													title: "应急金覆盖",
													summary: `${W.emergencyCoverage.toFixed(1)} / ${De} 个月`,
													children: /* @__PURE__ */ (0, b.jsx)(Xi, {
														data: [{
															label: "应急金目标",
															value: W.currentEmergencyFund,
															max: W.emergencyTarget,
															color: G[1],
															detail: `缺口 ${K(Math.max(0, W.emergencyTarget - W.currentEmergencyFund))}`
														}],
														valueFormatter: K
													})
												}), /* @__PURE__ */ (0, b.jsx)(J, {
													title: "必要支出压力",
													summary: `应急基准 ${K(W.emergencyMonthlyNeed)}`,
													children: /* @__PURE__ */ (0, b.jsx)(Ki, {
														data: [
															{
																label: "应急月均支出",
																value: W.emergencyMonthlyNeed,
																color: G[1]
															},
															{
																label: "当前消费预留",
																value: Cn.consumption,
																color: G[2]
															},
															{
																label: "当前全部安排",
																value: Cn.totalOutflow,
																color: G[4]
															}
														],
														valueFormatter: K
													})
												})]
											})
										})]
									}),
									f === "reminders" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "账单与提醒",
										desc: "网页内提醒，默认提前 7 天；金额可先手动维护。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsx)(Ii, {
												baseDate: e,
												reminders: ze,
												addReminder: la,
												deleteReminder: ua,
												updateReminder: ca
											}),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "提醒金额",
														summary: "避免漏扣",
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: Ro,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "距离到期",
														summary: `北京时间 ${e} / 仅今日及未来事项`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: zo,
															valueFormatter: (e) => `${e.toFixed(0)}天`
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "提醒日历",
														summary: "未来关键扣款",
														children: /* @__PURE__ */ (0, b.jsx)(Zi, { events: ar })
													})
												]
											})
										})
									}),
									f === "goals" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "目标管理",
										desc: "旅游、学习、父母储蓄、伴侣基金和大额支出目标都可以维护目标金额；预期准备用于规划，实际投入用于本月计算。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(bi, {
												records: k,
												selectedMonth: O,
												onChange: re
											}), /* @__PURE__ */ (0, b.jsx)(Li, {
												goals: Ue,
												accounts: M,
												addGoal: ma,
												deleteGoal: ha,
												updateGoal: da
											})] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "目标进度",
														summary: "当前 / 目标",
														children: /* @__PURE__ */ (0, b.jsx)(Xi, {
															data: po,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "每月预期准备结构",
														summary: `预期 ${K(go)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: Ue.map((e, t) => ({
																label: e.name,
																value: e.monthly,
																color: G[t % G.length]
															})),
															centerLabel: "每月",
															centerValue: K(go)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "月度实际目标投入",
														summary: `实际投入 ${K(_o)}`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: yo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "支出与投入压力",
														summary: "实际支出 + 实际投入",
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: bo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "累计准备变化",
														summary: `当前 ${K(mo)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: xo,
															valueFormatter: K
														})
													})
												]
											})
										})
									}),
									f === "fundBuckets" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "大花费项目",
										desc: "把旅行、搬家、手机分期、应急金和投资待投金拆开，避免同一笔钱被重复占用。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(zi, { liquidity: kn }), /* @__PURE__ */ (0, b.jsx)(Ri, {
												accounts: M,
												buckets: So,
												addFundBucket: _a,
												deleteFundBucket: va,
												investmentReserve: W.investmentReserve,
												liquidAfterBuckets: Oo,
												monthlyNeed: Do,
												updateFundBucket: ga
											})] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "已锁定资金",
														summary: "可提取现金中的占用，已去重",
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: Mo,
															centerLabel: "已锁定",
															centerValue: K(kn.reserved)
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "大花费项目缺口",
														summary: `总缺口 ${K(To)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: No,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "每月补齐压力",
														summary: `每月需 ${K(Do)}`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: Po,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "大花费项目结论",
														summary: Oo < 0 || kn.overallocated > 0 || kn.unlinkedCount > 0 ? "占用待核对" : "占用已核算",
														children: /* @__PURE__ */ (0, b.jsxs)("div", {
															className: "fund-bucket-note",
															children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: Oo < 0 || kn.overallocated > 0 ? "存在资金占用缺口" : kn.unlinkedCount > 0 ? "存在未关联账户的项目" : "当前余额可覆盖已锁定金额" }), /* @__PURE__ */ (0, b.jsx)("span", { children: "未准备的项目缺口不冒充已锁定资金。待付账单是否包含在预算内，仍需核对。" })]
														})
													})
												]
											})
										})
									}),
									f === "weeklyChanges" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "每周整体变化说明",
										desc: "按周排列，最近的记录在前。",
										children: /* @__PURE__ */ (0, b.jsx)(zn, {
											records: r,
											notes: a
										})
									}),
									f === "periodReview" && /* @__PURE__ */ (0, b.jsxs)(yi, {
										title: "周期复盘",
										desc: "本期实际收支与期末余额；整期更新、历史版本及逐账户变化。",
										children: [/* @__PURE__ */ (0, b.jsx)(yn, {
											records: r,
											plan: t,
											accounts: M,
											investments: {
												holdings: N,
												fxUsd: I,
												fxHkd: fe
											},
											goals: Ue.map(({ id: e, name: t, current: n }) => ({
												id: e,
												name: t,
												current: n
											})),
											dashboardAsOf: l,
											sourceSignature: Ut(Pt()),
											onExportBackup: Yt,
											backupReady: Ct && !dt,
											backupStatus: vt,
											weeklyNotes: a,
											onSaveNote: (e, t) => {
												let n = Rn(r, a, e, t);
												Ft({
													...Pt(),
													...n
												}), o(n.weeklyNotes), i(n.financeReviews);
											},
											moduleUpdates: s,
											moduleSignatures: Object.fromEntries(Object.keys(Ot).map((e) => [e, Mt(Pt(), e)])),
											onSaveModule: (e, t, n) => {
												let { data: r, patch: i } = Rt(Pt(), e, t, n);
												return Ft(r), c(r.reviewUpdates ?? []), oe(r.accounts), le(r.holdings), de(r.fxUsd), pe(r.fxHkd), Fe(r.balanceAssets), Ie(r.liabilities), Re(r.reminders), Ge(r.fundBuckets), He(r.goals), ae(r.monthlyRecords), r.selectedMonth && re(r.selectedMonth), U(`${Ot[t]}已更新并保存到本机`), {
													patch: i,
													moduleSignature: Mt(r, t),
													sourceSignature: Ut(r),
													goalsSignature: Mt(r, "goals")
												};
											},
											ledgerMonths: k,
											datedEntries: d,
											onSaveIncome: xi,
											onDeleteIncome: Si,
											focusSource: {
												projects: We.map(({ id: e, name: t, target: n, current: r, dueDate: i, actualDate: a, includedInLedger: o }) => ({
													id: e,
													name: t,
													target: n,
													current: r,
													dueDate: i,
													actualDate: a,
													includedInLedger: o
												})),
												bills: ze.map((e) => ({ ...e })),
												assets: Pe.map(({ id: e, name: t, amount: n }) => ({
													id: e,
													name: t,
													amount: n
												})),
												debts: z.map(({ id: e, name: t, amount: n }) => ({
													id: e,
													name: t,
													amount: n
												})),
												holdings: W.investmentValue
											},
											onOpenModule: xa,
											onChange: (e, t) => {
												let n = Jt(Pt(), e, t ?? { publish: !1 });
												return n.weeklyNotes = Object.fromEntries(Object.entries(a).filter(([t]) => !e.some((e) => e.id === `week:${t}`))), Ft(n), o(n.weeklyNotes), i(n.financeReviews ?? []), c(n.reviewUpdates ?? []), u(n.dashboardAsOf), t?.publish && (ae(n.monthlyRecords), n.selectedMonth && re(n.selectedMonth), oe(n.accounts), le(n.holdings), de(n.fxUsd), pe(n.fxHkd), Fe(n.balanceAssets), Ie(n.liabilities), Re(n.reminders), Ge(n.fundBuckets), He(n.goals)), U("本期数据与更新前后历史已保存到本机"), {
													sourceSignature: Ut(n),
													record: t ? n.financeReviews?.find((e) => e.id === t.record.id) : void 0,
													moduleSignatures: Object.fromEntries(Object.keys(Ot).map((e) => [e, Mt(n, e)]))
												};
											}
										}), /* @__PURE__ */ (0, b.jsx)(Xn, {
											updates: s,
											onExport: Xt
										})]
									}),
									f === "reports" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "财务报表",
										desc: "每月自动生成完整分析报告，覆盖净资产、现金流、投资、大花费项目、家庭责任和风险。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "收入",
															value: K(vn)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "支出（含基金预留）",
															value: K(W.budgetUsage.spending)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "结余",
															value: K(W.monthlySurplus)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "项目后现金",
															value: K(Oo)
														})
													]
												}),
												/* @__PURE__ */ (0, b.jsx)(Bi, {
													copyStatus: bt,
													reportText: Lo,
													sections: Fo,
													onCopy: ts
												}),
												/* @__PURE__ */ (0, b.jsx)(Vi, {
													allocation: W.budgetUsage.reserved,
													income: vn,
													rows: Bo,
													spending: W.budgetUsage.spending,
													surplus: W.monthlySurplus
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "本月资金流向",
														summary: `基金预留占收入 ${Mr(W.savingsRate)}`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: Vo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "月度收支对比",
														summary: "收入和支出分月查看",
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: [...Ia, ...La],
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "现金流未来趋势",
														summary: `6个月末 ${K(Jn[Jn.length - 1]?.balance ?? 0)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: eo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "资金瀑布复盘",
														summary: `${an.label} / 实际收支，不含预算预留`,
														children: /* @__PURE__ */ (0, b.jsx)(Qi, { data: ro })
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "风险矩阵",
														summary: "下月关注点",
														children: /* @__PURE__ */ (0, b.jsx)($i, { data: Wo })
													})
												]
											})
										})
									}),
									f === "monthlyArchive" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "月度存档",
										desc: "每月底保存一次月报，用来追踪收入、支出、账户余额和净资产的环比变化。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsx)(bi, {
													records: k,
													selectedMonth: O,
													onAddMonth: Br,
													onChange: re,
													onDeleteSelectedMonth: () => Zr(O)
												}),
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "收入变化",
															value: Un ? ri(Zo) : "待对比"
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "支出变化",
															value: Un ? ri(Qo) : "待对比"
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "账户变化",
															value: Un ? ri($o) : "待对比"
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "净资产变化",
															value: Un ? ri(es) : "待对比"
														})
													]
												}),
												/* @__PURE__ */ (0, b.jsx)(Oi, {
													archives: et,
													currentArchive: Pn,
													deleteMonthlyArchive: Nn,
													saveMonthlyArchive: Mn,
													selectedMonth: O,
													onSelectMonth: re
												}),
												/* @__PURE__ */ (0, b.jsx)(ki, {
													currentArchive: Vn,
													previousArchive: Un
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "存档收入趋势",
														summary: `${Kn.length} 个月 / 当前 ${K(vn)}`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: Ko,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "存档支出趋势",
														summary: `当前支出 ${K(W.spendingActual)}`,
														children: /* @__PURE__ */ (0, b.jsx)(qi, {
															data: qo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "账户余额变化",
														summary: `当前账户 ${K(W.accountTotal)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: Yo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "净资产变化",
														summary: `当前净资产 ${K(W.netWorth)}`,
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: Jo,
															valueFormatter: K
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "当月余额变化",
														summary: "收入 - 支出 - 分配",
														children: /* @__PURE__ */ (0, b.jsx)(Ji, {
															data: Xo,
															valueFormatter: K
														})
													})
												]
											})
										})
									}),
									f === "cloudSync" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "云同步",
										desc: "点击保存会把加密数据写入 GitHub Gist；另一台电脑可从这里恢复同一份数据。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsx)(Di, {
												cloudPassphrase: B,
												cloudStatus: st,
												cloudSyncing: dt,
												clearCloudSyncSettings: en,
												downloadCloudSync: rn,
												settings: rt,
												setCloudPassphrase: $t,
												updateCloudSyncSettings: Qt,
												uploadCloudSync: () => void nn(!1)
											}),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [/* @__PURE__ */ (0, b.jsx)(J, {
													title: "同步状态",
													summary: rt.gistId ? "已配置 Gist" : "未创建云端存档",
													children: /* @__PURE__ */ (0, b.jsxs)("div", {
														className: "cloud-status-board",
														children: [
															/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "云端 Gist" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: rt.gistId || "未创建" })] }),
															/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "自动同步" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: rt.autoSync ? "开启" : "关闭" })] }),
															/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "打开自动恢复" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: rt.rememberPassphrase ? "开启" : "关闭" })] }),
															/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "上次上传" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: rt.lastPushedAt ? ni(rt.lastPushedAt) : "暂无" })] }),
															/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "上次拉取" }), /* @__PURE__ */ (0, b.jsx)("strong", { children: rt.lastPulledAt ? ni(rt.lastPulledAt) : "暂无" })] })
														]
													})
												}), /* @__PURE__ */ (0, b.jsx)(J, {
													title: "本机数据包",
													summary: `${k.length} 个月 / ${et.length} 条月报`,
													children: /* @__PURE__ */ (0, b.jsx)(Ki, {
														data: [
															{
																label: "收入月份",
																value: k.length,
																color: G[0]
															},
															{
																label: "月度存档",
																value: et.length,
																color: G[1]
															},
															{
																label: "完整版本",
																value: Qe.length,
																color: G[3]
															},
															{
																label: "账户数量",
																value: M.length,
																color: G[2]
															}
														],
														valueFormatter: (e) => `${e.toFixed(0)} 条`
													})
												})]
											})
										})
									}),
									f === "health" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "财务健康评分",
										desc: "100 分制，用现金流、应急金、负债、增长和趋势综合判断。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "health-score",
													style: { "--score": `${W.score}%` },
													children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: W.score }), /* @__PURE__ */ (0, b.jsx)("span", { children: "财务健康分" })]
												}),
												/* @__PURE__ */ (0, b.jsx)(Hi, {
													emergencyMonthlyNeed: Oe,
													emergencyMonths: De,
													addLiability: oa,
													deleteLiability: sa,
													liabilities: z,
													setEmergencyMonthlyNeed: Ae,
													setEmergencyMonths: ke,
													updateLiability: aa
												}),
												/* @__PURE__ */ (0, b.jsxs)("div", {
													className: "stat-strip",
													children: [
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "固定支出率",
															value: Mr(W.fixedRatio)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "应急覆盖",
															value: `${W.emergencyCoverage.toFixed(1)}个月`
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "负债率",
															value: Mr(W.debtRatio)
														}),
														/* @__PURE__ */ (0, b.jsx)(q, {
															label: "投资盈亏",
															value: K(W.investmentPnL)
														})
													]
												})
											] }),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "健康维度拆解",
														summary: "五项分数",
														children: /* @__PURE__ */ (0, b.jsx)(Ki, {
															data: Uo,
															valueFormatter: (e) => `${e.toFixed(0)}分`,
															percentMode: !0
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "资产抗风险结构",
														summary: "账户 / 应急 / 负债",
														children: /* @__PURE__ */ (0, b.jsx)(Wi, {
															data: Za,
															centerLabel: "覆盖",
															centerValue: `${W.emergencyCoverage.toFixed(1)}月`
														})
													}),
													/* @__PURE__ */ (0, b.jsx)(J, {
														title: "风险矩阵",
														summary: "影响 × 紧迫",
														children: /* @__PURE__ */ (0, b.jsx)($i, { data: Wo })
													})
												]
											})
										})
									}),
									f === "future" && /* @__PURE__ */ (0, b.jsx)(yi, {
										title: "数据能力",
										desc: "债务、保险、数据质量、规则引擎先放结构，等后续数据补齐再激活。",
										children: /* @__PURE__ */ (0, b.jsx)(vi, {
											data: /* @__PURE__ */ (0, b.jsx)(Ui, {
												capabilities: Ke,
												updateCapability: ya
											}),
											charts: /* @__PURE__ */ (0, b.jsxs)("div", {
												className: "chart-grid two",
												children: [/* @__PURE__ */ (0, b.jsx)(J, {
													title: "能力成熟度",
													summary: "未来模块占位评分",
													children: /* @__PURE__ */ (0, b.jsx)(Ki, {
														data: Go,
														valueFormatter: (e) => `${e.toFixed(0)}分`,
														percentMode: !0
													})
												}), /* @__PURE__ */ (0, b.jsx)(J, {
													title: "规则覆盖路线",
													summary: "自动分类 / 校验 / 提醒",
													children: /* @__PURE__ */ (0, b.jsx)(Yi, {
														data: Go,
														valueFormatter: (e) => `${e.toFixed(0)}分`
													})
												})]
											})
										})
									})
								]
							}, f))]
						})
					]
				})
			]
		})]
	});
}
function _i(e, t, n, r) {
	return t === "USD" ? e * n : t === "HKD" ? e * r : e;
}
function vi({ data: e, charts: t }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "data-chart-layout",
		children: [/* @__PURE__ */ (0, b.jsxs)("section", {
			className: "data-pane",
			children: [/* @__PURE__ */ (0, b.jsx)("div", {
				className: "pane-label",
				children: "数据区"
			}), e]
		}), /* @__PURE__ */ (0, b.jsxs)("section", {
			className: "chart-pane",
			children: [/* @__PURE__ */ (0, b.jsx)("div", {
				className: "pane-label",
				children: "图表区"
			}), t]
		})]
	});
}
function yi({ title: e, desc: t, children: n }) {
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("div", {
		className: "section-title",
		children: /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h2", { children: e }), /* @__PURE__ */ (0, b.jsx)("p", { children: t })] })
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "module-body",
		children: n
	})] });
}
function q({ label: e, value: t }) {
	return /* @__PURE__ */ (0, b.jsxs)("article", {
		className: "stat-card",
		children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e }), /* @__PURE__ */ (0, b.jsx)("strong", { children: t })]
	});
}
function bi({ records: e, selectedMonth: t, onAddMonth: n, onChange: r, onDeleteSelectedMonth: i }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "month-selector-shell",
		children: [/* @__PURE__ */ (0, b.jsx)("div", {
			className: "month-selector",
			"aria-label": "月份切换",
			children: e.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
				className: e.id === t ? "active" : "",
				type: "button",
				onClick: () => r(e.id),
				children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: Pr(e.label) }), /* @__PURE__ */ (0, b.jsx)("span", { children: e.id === t ? "当前" : "切换" })]
			}, e.id))
		}), (n || i) && /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "month-selector-actions",
			children: [n && /* @__PURE__ */ (0, b.jsx)("button", {
				className: "secondary-button",
				type: "button",
				onClick: n,
				children: "新增月份"
			}), i && /* @__PURE__ */ (0, b.jsx)("button", {
				className: "danger-button",
				disabled: e.length <= 1,
				type: "button",
				onClick: i,
				children: "删除当前月"
			})]
		})]
	});
}
function J({ title: e, summary: t, children: n, className: r = "" }) {
	return /* @__PURE__ */ (0, b.jsxs)("article", {
		className: `chart-panel ${r}`.trim(),
		children: [/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "chart-head",
			children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: e }), /* @__PURE__ */ (0, b.jsx)("span", { children: t })]
		}), n]
	});
}
function xi({ value: e, onChange: t, min: n = 0, max: r, step: i = 100, ariaLabel: a }) {
	return /* @__PURE__ */ (0, b.jsx)("input", {
		"aria-label": a,
		className: "table-input",
		inputMode: "decimal",
		max: r,
		min: n,
		step: i,
		type: "number",
		value: Number.isFinite(e) ? e : 0,
		onChange: (e) => t(jr(e.target.value))
	});
}
function Si({ value: e, onChange: t, ariaLabel: n, placeholder: r }) {
	return /* @__PURE__ */ (0, b.jsx)("input", {
		"aria-label": n,
		className: "table-input text",
		placeholder: r,
		type: "text",
		value: e,
		onChange: (e) => t(e.target.value)
	});
}
function Ci({ value: e, onChange: t, ariaLabel: n }) {
	return /* @__PURE__ */ (0, b.jsx)("input", {
		"aria-label": n,
		className: "table-input",
		type: "date",
		value: e,
		onInput: (n) => {
			n.currentTarget.validity.valid && n.currentTarget.value !== e && t(n.currentTarget.value);
		},
		onChange: (e) => t(e.target.value)
	});
}
function wi({ value: e, options: t, onChange: n, ariaLabel: r }) {
	return /* @__PURE__ */ (0, b.jsx)("select", {
		className: "table-input",
		"aria-label": r,
		value: e,
		onChange: (e) => n(e.target.value),
		children: t.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
			value: e,
			children: e
		}, e))
	});
}
function Y({ checked: e, onChange: t, ariaLabel: n }) {
	return /* @__PURE__ */ (0, b.jsx)("input", {
		"aria-label": n,
		checked: e,
		className: "table-check",
		type: "checkbox",
		onChange: (e) => t(e.target.checked)
	});
}
function Ti({ title: e, meta: t, action: n }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "table-toolbar",
		children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: e }), /* @__PURE__ */ (0, b.jsx)("span", { children: t })] }), n]
	});
}
function Ei({ records: e, selectedMonth: t, onSelect: n, addMonthRecord: r, deleteMonthRecord: i, updateMonthRecord: a }) {
	let o = e.find((e) => e.id === t) ?? e[0];
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "月度收入底表",
		meta: `${e.length} 个月 / 当前 ${o.label} / 实际收入 ${K(Lr(o))}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增月份"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "月份" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "工资到账记录" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "到账日" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "炒股月结" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "其他收入" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "实际收入" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "状态" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((r) => /* @__PURE__ */ (0, b.jsxs)("tr", {
				className: r.id === t ? "selected-row" : "",
				children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
						className: "row-select-button",
						type: "button",
						onClick: () => n(r.id),
						children: r.label
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${r.label} 工资`,
						value: r.salary,
						onChange: (e) => a(r.id, { salary: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${r.label} 到账日`,
						max: 31,
						min: 1,
						step: 1,
						value: r.payday,
						onChange: (e) => a(r.id, { payday: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${r.label} 炒股月结`,
						value: r.stockIncome,
						onChange: (e) => a(r.id, { stockIncome: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${r.label} 其他收入`,
						value: r.otherIncome,
						onChange: (e) => a(r.id, { otherIncome: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: "calculated-cell",
						children: K(Lr(r))
					}),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("span", {
						className: r.id === t ? "pill good" : "pill",
						children: r.id === t ? "当前" : "可选"
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
						className: "danger-button compact",
						disabled: e.length <= 1,
						type: "button",
						onClick: () => i(r.id),
						children: "删除"
					}) })
				]
			}, r.id)) })]
		})
	})] });
}
function Di({ settings: e, cloudPassphrase: t, cloudStatus: n, cloudSyncing: r, updateCloudSyncSettings: i, setCloudPassphrase: a, uploadCloudSync: o, downloadCloudSync: s, clearCloudSyncSettings: c }) {
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "云同步连接",
		meta: e.gistId ? `Gist ${e.gistId}` : "首次上传会自动创建私密 Gist",
		action: /* @__PURE__ */ (0, b.jsx)("span", {
			className: e.autoSync ? "pill good" : "pill",
			children: e.autoSync ? "自动云同步" : "手动同步"
		})
	}), /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "cloud-sync-card",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "form-grid cloud-sync-form",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Gist ID" }), /* @__PURE__ */ (0, b.jsx)("input", {
							autoComplete: "off",
							placeholder: "首次上传可留空",
							value: e.gistId,
							onChange: (e) => i({ gistId: e.target.value.trim() })
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "GitHub Token" }), /* @__PURE__ */ (0, b.jsx)("input", {
							autoComplete: "off",
							placeholder: "需要 gist 权限",
							type: "password",
							value: e.token,
							onChange: (e) => i({ token: e.target.value.trim() })
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "同步密码" }), /* @__PURE__ */ (0, b.jsx)("input", {
							autoComplete: "new-password",
							placeholder: e.rememberPassphrase ? "已选择本机保存" : "默认不保存",
							type: "password",
							value: t,
							onChange: (e) => a(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field cloud-switch-field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "自动云同步" }), /* @__PURE__ */ (0, b.jsxs)("span", {
							className: "cloud-switch-row",
							children: [/* @__PURE__ */ (0, b.jsx)("input", {
								checked: e.autoSync,
								type: "checkbox",
								onChange: (e) => i({ autoSync: e.target.checked })
							}), /* @__PURE__ */ (0, b.jsx)("em", { children: e.autoSync ? "已开启" : "已关闭" })]
						})]
					}),
					/* @__PURE__ */ (0, b.jsxs)("label", {
						className: "field cloud-switch-field",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "打开时自动恢复" }), /* @__PURE__ */ (0, b.jsxs)("span", {
							className: "cloud-switch-row",
							children: [/* @__PURE__ */ (0, b.jsx)("input", {
								checked: e.rememberPassphrase,
								type: "checkbox",
								onChange: (e) => i({ rememberPassphrase: e.target.checked })
							}), /* @__PURE__ */ (0, b.jsx)("em", { children: e.rememberPassphrase ? "本机记住密码" : "需手动输入密码" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "cloud-sync-actions",
				children: [
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "primary-button",
						disabled: r,
						type: "button",
						onClick: o,
						children: "保存到云端"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "secondary-button",
						disabled: r,
						type: "button",
						onClick: s,
						children: "恢复云端数据"
					}),
					/* @__PURE__ */ (0, b.jsx)("button", {
						className: "danger-button",
						disabled: r && !e.gistId,
						type: "button",
						onClick: c,
						children: "断开本机配置"
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "cloud-sync-status",
				children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: r ? "同步中…" : n }), /* @__PURE__ */ (0, b.jsx)("span", { children: "云端内容使用同步密码加密；Token 和可选保存的同步密码只保存在当前浏览器。" })]
			})
		]
	})] });
}
function Oi({ archives: e, currentArchive: t, selectedMonth: n, saveMonthlyArchive: r, deleteMonthlyArchive: i, onSelectMonth: a }) {
	let o = [...e].sort((e, t) => t.monthId.localeCompare(e.monthId) || t.savedAt.localeCompare(e.savedAt)), s = e.find((e) => e.monthId === n), c = oi(e, n), l = c ? t.income - c.income : 0, u = c ? t.spending - c.spending : 0, d = c ? t.accountTotal - c.accountTotal : 0, f = c ? t.netWorth - c.netWorth : 0;
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)(Ti, {
			title: "月度存档底表",
			meta: `${e.length} 条月报 / 当前 ${t.label}${s ? " 已保存" : " 未保存"}`,
			action: /* @__PURE__ */ (0, b.jsx)("button", {
				className: "primary-button",
				type: "button",
				onClick: () => void r(),
				children: "保存当前月报"
			})
		}),
		/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "archive-current-grid",
			"aria-label": "当前月报预览",
			children: [
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "当前收入" }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: K(t.income) }),
						/* @__PURE__ */ (0, b.jsx)("em", {
							className: c ? ii(l) : "",
							children: c ? ri(l) : "等待上月月报"
						})
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "当前支出" }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: K(t.spending) }),
						/* @__PURE__ */ (0, b.jsx)("em", { children: c ? ri(u) : "等待上月月报" })
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "账户余额" }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: K(t.accountTotal) }),
						/* @__PURE__ */ (0, b.jsx)("em", {
							className: c ? ii(d) : "",
							children: c ? ri(d) : "等待上月月报"
						})
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: "净资产" }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: K(t.netWorth) }),
						/* @__PURE__ */ (0, b.jsx)("em", {
							className: c ? ii(f) : "",
							children: c ? ri(f) : "等待上月月报"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, b.jsx)("div", {
			className: "table-wrap spreadsheet-wrap",
			children: /* @__PURE__ */ (0, b.jsxs)("table", {
				className: "spreadsheet-table monthly-archive-table",
				children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("th", { children: "月份" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "保存时间" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "收入" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "支出" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "资产分配" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "当月余额" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "账户余额" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "净资产" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "环比变化" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
				] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [o.length === 0 && /* @__PURE__ */ (0, b.jsx)("tr", { children: /* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					colSpan: 10,
					children: "还没有月度存档。确认当月数据后点击“保存当前月报”。"
				}) }), o.map((t) => {
					let r = oi(e, t.monthId), o = r ? t.income - r.income : 0, s = r ? t.spending - r.spending : 0, c = r ? t.accountTotal - r.accountTotal : 0, l = r ? t.netWorth - r.netWorth : 0;
					return /* @__PURE__ */ (0, b.jsxs)("tr", {
						className: t.monthId === n ? "selected-row" : "",
						children: [
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
								className: "row-select-button",
								type: "button",
								onClick: () => a(t.monthId),
								children: t.label
							}) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: ni(t.savedAt) }),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: "calculated-cell",
								children: K(t.income)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: "calculated-cell",
								children: K(t.spending)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: "calculated-cell",
								children: K(t.allocation)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: ii(t.surplus),
								children: K(t.surplus)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: "calculated-cell",
								children: K(t.accountTotal)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: "calculated-cell",
								children: K(t.netWorth)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", { children: r ? /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "archive-change-stack",
								children: [
									/* @__PURE__ */ (0, b.jsxs)("span", {
										className: ii(o),
										children: ["收入 ", ri(o)]
									}),
									/* @__PURE__ */ (0, b.jsxs)("span", { children: ["支出 ", ri(s)] }),
									/* @__PURE__ */ (0, b.jsxs)("span", {
										className: ii(c),
										children: ["账户 ", ri(c)]
									}),
									/* @__PURE__ */ (0, b.jsxs)("span", {
										className: ii(l),
										children: ["净资产 ", ri(l)]
									})
								]
							}) : /* @__PURE__ */ (0, b.jsx)("span", {
								className: "pill",
								children: "首月基准"
							}) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
								className: "danger-button compact",
								type: "button",
								onClick: () => i(t.id),
								children: "删除"
							}) })
						]
					}, t.id);
				})] })]
			})
		})
	] });
}
function ki({ currentArchive: e, previousArchive: t }) {
	let n = new Map(e.accounts.map((e) => [e.id, e])), r = new Map((t?.accounts ?? []).map((e) => [e.id, e])), i = Array.from(new Set([...n.keys(), ...r.keys()])).map((e) => {
		let t = n.get(e), i = r.get(e), a = t?.balance ?? 0, o = i?.balance ?? 0;
		return {
			id: e,
			name: t?.name ?? i?.name ?? "未命名账户",
			type: t?.type ?? i?.type ?? "账户",
			purpose: t?.purpose ?? i?.purpose ?? "",
			currentBalance: a,
			previousBalance: o,
			delta: a - o,
			status: t && !i ? "新增" : !t && i ? "已移除" : a === o ? "持平" : "变化"
		};
	}).sort((e, t) => Math.abs(t.delta) - Math.abs(e.delta) || t.currentBalance - e.currentBalance);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "账户余额变化",
		meta: t ? `${t.label} → ${e.label}` : "保存至少两个不同月份后显示账户环比"
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table account-change-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "账户" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "用途" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "上次月报" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "当前月报" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "变化" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "状态" })
			] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [!t && /* @__PURE__ */ (0, b.jsx)("tr", { children: /* @__PURE__ */ (0, b.jsx)("td", {
				className: "calculated-cell",
				colSpan: 6,
				children: "暂无上一个月份的月报。保存两个不同月份后，这里会显示每个账户的增减。"
			}) }), t && i.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsxs)("td", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: e.name }), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "table-subtext",
					children: e.type
				})] }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: e.purpose || "未填写" }),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					children: K(e.previousBalance)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					children: K(e.currentBalance)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: ii(e.delta),
					children: ri(e.delta)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("span", {
					className: e.status === "持平" ? "pill" : "pill good",
					children: e.status
				}) })
			] }, e.id))] })]
		})
	})] });
}
function Ai({ accountTotal: e, addCashflowCustomItem: t, monthlyInflow: n, monthlyOutflow: r, rows: i }) {
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "现金流参数底表",
		meta: `月流入 ${K(n)} / 月流出 ${K(r)} / 期初现金 ${K(e)}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: t,
			children: "新增现金流"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "口径" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [i.length === 0 && /* @__PURE__ */ (0, b.jsx)("tr", { children: /* @__PURE__ */ (0, b.jsx)("td", {
				className: "calculated-cell",
				colSpan: 4,
				children: "暂无现金流行，点击新增现金流开始录入。"
			}) }), i.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("td", { children: e.onNameChange ? /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${e.name} 项目`,
					value: e.name,
					onChange: e.onNameChange
				}) : e.name }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: e.readonlyAmount || !e.onAmountChange ? /* @__PURE__ */ (0, b.jsx)("span", {
					className: "calculated-cell",
					children: K(e.amount)
				}) : /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${e.name} 数值`,
					value: e.amount,
					onChange: e.onAmountChange
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: e.onDirectionChange ? /* @__PURE__ */ (0, b.jsx)(wi, {
					ariaLabel: `${e.name} 口径`,
					options: ["现金流出", "计入预测"],
					value: e.direction === "inflow" ? "计入预测" : "现金流出",
					onChange: (t) => e.onDirectionChange?.(t === "计入预测" ? "inflow" : "outflow")
				}) : e.source }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: e.onDelete ? /* @__PURE__ */ (0, b.jsx)("button", {
					className: "danger-button compact",
					type: "button",
					onClick: e.onDelete,
					children: "删除"
				}) : /* @__PURE__ */ (0, b.jsx)("span", {
					className: "calculated-cell",
					children: "自动同步"
				}) })
			] }, e.id))] })]
		})
	})] });
}
function ji({ accounts: e, total: t, liquidAccountTotal: n, updateAccount: r, addAccount: i, deleteAccount: a, reorderAccount: o }) {
	let [s, c] = (0, _.useState)(null);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "账户底表",
		meta: `${e.length} 个账户 / 合计 ${K(t)} / 可提取（含专项）${K(n)}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: i,
			children: "新增账户"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", {
					className: "drag-column",
					children: "排序"
				}),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "账户名称" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "类型" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "余额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "用途" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "可提取" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "计入个人现金" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((t, n) => /* @__PURE__ */ (0, b.jsxs)("tr", {
				className: s === t.id ? "dragging" : "",
				onDragOver: (e) => e.preventDefault(),
				onDrop: (e) => {
					e.preventDefault(), s && o(s, t.id), c(null);
				},
				onMouseEnter: () => {
					s && s !== t.id && o(s, t.id);
				},
				onMouseUp: () => c(null),
				children: [
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: "drag-column",
						children: /* @__PURE__ */ (0, b.jsx)("span", {
							"aria-label": `${t.name} 拖动排序`,
							className: "drag-handle",
							draggable: !0,
							role: "button",
							tabIndex: 0,
							title: "拖动排序",
							onDragEnd: () => c(null),
							onDragStart: (e) => {
								c(t.id), e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", t.id);
							},
							onKeyDown: (r) => {
								r.key === "ArrowUp" && n > 0 && (r.preventDefault(), o(t.id, e[n - 1].id)), r.key === "ArrowDown" && n < e.length - 1 && (r.preventDefault(), o(t.id, e[n + 1].id));
							},
							onMouseDown: () => c(t.id),
							children: "⋮⋮"
						})
					}),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `${t.name} 账户名称`,
						value: t.name,
						onChange: (e) => r(t.id, { name: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `${t.name} 类型`,
						value: t.type,
						onChange: (e) => r(t.id, { type: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${t.name} 余额`,
						value: t.balance,
						onChange: (e) => r(t.id, { balance: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `${t.name} 用途`,
						value: t.purpose,
						onChange: (e) => r(t.id, { purpose: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Y, {
						ariaLabel: `${t.name} 可提取`,
						checked: t.liquid,
						onChange: (e) => r(t.id, { liquid: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Y, {
						ariaLabel: `${t.name} 计入个人现金`,
						checked: t.includedInPersonal !== !1,
						onChange: (e) => r(t.id, { includedInPersonal: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
						className: "danger-button compact",
						disabled: e.length <= 1,
						type: "button",
						onClick: () => a(t.id),
						children: "删除"
					}) })
				]
			}, t.id)) })]
		})
	})] });
}
function Mi({ holdings: e, fxUsd: t, fxHkd: n, updateHolding: r, addHolding: i, deleteHolding: a }) {
	let o = e.reduce((e, r) => e + _i(r.value, r.currency, t, n), 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "投资持仓底表",
		meta: `持仓 ${e.length} 项 / 市值 ${K(o)}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: i,
			children: "新增持仓"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "名称" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "市场" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "币种" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "成本" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "当前市值" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "折人民币" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "盈亏" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((i) => {
				let o = _i(i.value, i.currency, t, n), s = _i(i.cost, i.currency, t, n);
				return /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `${i.name} 名称`,
						value: i.name,
						onChange: (e) => r(i.id, { name: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(wi, {
						ariaLabel: `${i.name} 市场`,
						options: [
							"A股",
							"美股",
							"港股"
						],
						value: i.market,
						onChange: (e) => r(i.id, { market: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(wi, {
						ariaLabel: `${i.name} 币种`,
						options: [
							"CNY",
							"USD",
							"HKD"
						],
						value: i.currency,
						onChange: (e) => r(i.id, { currency: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${i.name} 成本`,
						value: i.cost,
						onChange: (e) => r(i.id, { cost: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${i.name} 当前市值`,
						value: i.value,
						onChange: (e) => r(i.id, { value: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: "calculated-cell",
						children: K(o)
					}),
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: o >= s ? "positive" : "negative",
						children: K(o - s)
					}),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
						className: "danger-button compact",
						disabled: e.length <= 1,
						type: "button",
						onClick: () => a(i.id),
						children: "删除"
					}) })
				] }, i.id);
			}) })]
		})
	})] });
}
function Ni({ balanceAssets: e, totalAssets: t, updateBalanceAsset: n, addBalanceAsset: r, deleteBalanceAsset: i }) {
	let a = e.reduce((e, t) => e + t.amount, 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "资产底表",
		meta: `${e.length} 项 / 补录资产 ${K(a)} / 总资产 ${K(t)}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增资产"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "资产项" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "说明" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "占总资产" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((r) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${r.name} 资产项`,
					value: r.name,
					onChange: (e) => n(r.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${r.name} 资产金额`,
					value: r.amount,
					onChange: (e) => n(r.id, { amount: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${r.name} 资产说明`,
					value: r.note,
					onChange: (e) => n(r.id, { note: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					children: Mr(t ? r.amount / t : 0)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
					className: "danger-button compact",
					disabled: e.length <= 1,
					type: "button",
					onClick: () => i(r.id),
					children: "删除"
				}) })
			] }, r.id)) })]
		})
	})] });
}
function Pi({ liabilities: e, updateLiability: t, addLiability: n, deleteLiability: r }) {
	let i = e.reduce((e, t) => e + t.amount, 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "负债底表",
		meta: `${e.length} 项 / 总负债 ${K(i)}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: n,
			children: "新增负债"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "负债项" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "占比" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((n) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${n.name} 负债项`,
					value: n.name,
					onChange: (e) => t(n.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${n.name} 金额`,
					value: n.amount,
					onChange: (e) => t(n.id, { amount: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					children: Mr(i ? n.amount / i : 0)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
					className: "danger-button compact",
					disabled: e.length <= 1,
					type: "button",
					onClick: () => r(n.id),
					children: "删除"
				}) })
			] }, n.id)) })]
		})
	})] });
}
function Fi({ saveAction: e, accountCount: t, emergencyFund: n, setEmergencyFund: r, emergencyMonths: i, setEmergencyMonths: a, emergencyMonthlyNeed: o, setEmergencyMonthlyNeed: s }) {
	let c = o * i;
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "应急金底表",
		meta: `目标 ${K(c)} / 当前 ${K(n)} / ${t ? `${t} 个应急账户实时余额` : "手动参考余额，未关联账户"}`,
		action: e
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "结果" })
			] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [
				/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: "当前应急金" }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: t > 1 ? /* @__PURE__ */ (0, b.jsxs)("span", {
						className: "calculated-cell",
						children: [K(n), "（账户管理汇总）"]
					}) : /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: "当前应急金",
						value: n,
						onChange: r
					}) }),
					/* @__PURE__ */ (0, b.jsxs)("td", {
						className: "calculated-cell",
						children: [
							"覆盖 ",
							o ? (n / o).toFixed(1) : "0.0",
							" 月"
						]
					})
				] }),
				/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: "目标覆盖月数" }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: "目标覆盖月数",
						step: 1,
						value: i,
						onChange: a
					}) }),
					/* @__PURE__ */ (0, b.jsxs)("td", {
						className: "calculated-cell",
						children: [i, " 个月"]
					})
				] }),
				/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: "月均必要支出" }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: "月均必要支出",
						value: o,
						onChange: s
					}) }),
					/* @__PURE__ */ (0, b.jsxs)("td", {
						className: "calculated-cell",
						children: ["缺口 ", K(Math.max(0, c - n))]
					})
				] })
			] })]
		})
	})] });
}
function Ii({ baseDate: e, reminders: t, updateReminder: n, addReminder: r, deleteReminder: i }) {
	let a = t.reduce((e, t) => e + t.amount, 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "提醒底表",
		meta: `${t.length} 条 / 金额 ${R(a)} / 北京时间 ${e}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增提醒"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "事项" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "日期" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "金额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "类型" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "距离" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: t.map((r) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${r.name} 事项`,
					value: r.name,
					onChange: (e) => n(r.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Ci, {
					ariaLabel: `${r.name} 日期`,
					value: r.date,
					onChange: (e) => n(r.id, { date: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${r.name} 金额`,
					value: r.amount,
					onChange: (e) => n(r.id, { amount: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${r.name} 类型`,
					value: r.kind,
					onChange: (e) => n(r.id, { kind: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					children: Object.hasOwn(r.payments ?? {}, r.date.slice(0, 7)) ? `已缴费 ${r.payments?.[r.date.slice(0, 7)] ?? ""}` : Ne(r.date, e)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
					className: "danger-button compact",
					disabled: t.length <= 1,
					type: "button",
					onClick: () => i(r.id),
					children: "删除"
				}) })
			] }, r.id)) })]
		})
	})] });
}
function Li({ goals: e, accounts: t, updateGoal: n, addGoal: r, deleteGoal: i }) {
	let a = e.reduce((e, t) => e + t.target, 0), o = e.reduce((e, t) => e + t.current, 0), s = e.reduce((e, t) => e + t.actualMonthly, 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "目标底表",
		meta: `当前 ${K(o)} / 目标 ${K(a)} / 本月实际投入 ${K(s)}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增目标"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "目标" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "目标金额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "当前金额" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "每月预期准备" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "本月实际投入" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "进度" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((r) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${r.name} 名称`,
					value: r.name,
					onChange: (e) => n(r.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${r.name} 目标金额`,
					value: r.target,
					onChange: (e) => n(r.id, { target: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: Ct(r, e, t).mode === "accounts" ? /* @__PURE__ */ (0, b.jsxs)("span", {
					className: "calculated-cell",
					children: [K(r.current), /* @__PURE__ */ (0, b.jsx)("small", { children: Ct(r, e, t).label })]
				}) : /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${r.name} 当前金额`,
					value: r.current,
					onChange: (e) => n(r.id, { current: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${r.name} 每月预期准备`,
					value: r.monthly,
					onChange: (e) => n(r.id, { monthly: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${r.name} 本月实际投入`,
					value: r.actualMonthly,
					onChange: (e) => n(r.id, { actualMonthly: e })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", {
					className: "calculated-cell",
					children: Mr(r.target ? r.current / r.target : 0)
				}),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
					className: "danger-button compact",
					disabled: e.length <= 1,
					type: "button",
					onClick: () => i(r.id),
					children: "删除"
				}) })
			] }, r.id)) })]
		})
	})] });
}
function Ri({ accounts: e, buckets: t, updateFundBucket: n, addFundBucket: r, deleteFundBucket: i, investmentReserve: a, liquidAfterBuckets: o, monthlyNeed: s }) {
	let c = t.reduce((e, t) => e + t.target, 0), l = t.reduce((e, t) => e + t.current, 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)(Ti, {
			title: "大花费项目底表",
			meta: `目标 ${K(c)} / 实际 ${K(l)} / 每月还需 ${K(s)} / 项目后现金 ${K(o)}`,
			action: /* @__PURE__ */ (0, b.jsx)("button", {
				className: "secondary-button",
				type: "button",
				onClick: r,
				children: "新增大花费项目"
			})
		}),
		/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "auto-bucket-row",
			children: [/* @__PURE__ */ (0, b.jsxs)("strong", { children: ["自动锁定：投资待投金 ", K(a)] }), /* @__PURE__ */ (0, b.jsx)("span", { children: "应急、旅游、学习、家庭专户也计占用；关联同一账户的项目不重复扣款。未关联项目按额外占用计。" })]
		}),
		/* @__PURE__ */ (0, b.jsx)("p", {
			className: "table-subtext",
			children: "预算日期不入账。实付按10日至次月9日归属账期，10日前付款计入上一账期，不再锁定项目资金；已记入支出账本的项目不重复计入。"
		}),
		/* @__PURE__ */ (0, b.jsx)("div", {
			className: "table-wrap spreadsheet-wrap",
			children: /* @__PURE__ */ (0, b.jsxs)("table", {
				className: "spreadsheet-table fund-bucket-table",
				children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("th", { children: "大花费项目" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "类型" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "预算日期" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "实际日期（付款）" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "目标" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "实际" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "资金所在账户" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "已计入支出账本" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "缺口" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "每月需补" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "锁定" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "备注" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
				] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: t.map((r) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `${r.name} 名称`,
						value: r.name,
						onChange: (e) => n(r.id, { name: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(wi, {
						ariaLabel: `${r.name} 类型`,
						options: vr,
						value: r.kind,
						onChange: (e) => n(r.id, { kind: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Ci, {
						ariaLabel: `${r.name} 预算日期`,
						value: r.dueDate,
						onChange: (e) => n(r.id, { dueDate: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Ci, {
						ariaLabel: `${r.name} 实际日期`,
						value: r.actualDate ?? "",
						onChange: (e) => n(r.id, { actualDate: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${r.name} 目标`,
						value: r.target,
						onChange: (e) => n(r.id, { target: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `${r.name} 实际`,
						value: r.current,
						onChange: (e) => n(r.id, { current: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsxs)("select", {
						"aria-label": `${r.name} 资金所在账户`,
						value: r.fundingAccountId ?? "",
						onChange: (e) => n(r.id, { fundingAccountId: e.target.value }),
						children: [
							/* @__PURE__ */ (0, b.jsx)("option", {
								value: "",
								children: "未关联（另占通用现金）"
							}),
							r.fundingAccountId && !e.some((e) => e.id === r.fundingAccountId) && /* @__PURE__ */ (0, b.jsx)("option", {
								value: r.fundingAccountId,
								children: "原账户已删除，待核对"
							}),
							e.map((e) => /* @__PURE__ */ (0, b.jsxs)("option", {
								value: e.id,
								children: [
									e.name,
									Ur(e) ? "（专项）" : "",
									e.liquid ? "" : "（不可提取）"
								]
							}, e.id))
						]
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Y, {
						ariaLabel: `${r.name} 已计入支出账本`,
						checked: !!r.includedInLedger,
						onChange: (e) => n(r.id, { includedInLedger: e })
					}) }),
					/* @__PURE__ */ (0, b.jsxs)("td", { children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: r.gap > 0 ? "negative" : "positive",
						children: K(r.gap)
					}), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "table-subtext",
						children: r.status
					})] }),
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: "calculated-cell",
						children: K(r.monthlyNeed)
					}),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Y, {
						ariaLabel: `${r.name} 锁定`,
						checked: r.locked,
						onChange: (e) => n(r.id, { locked: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `${r.name} 备注`,
						value: r.note,
						onChange: (e) => n(r.id, { note: e })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
						className: "danger-button compact",
						disabled: t.length <= 1,
						type: "button",
						onClick: () => i(r.id),
						children: "删除"
					}) })
				] }, r.id)) })]
			})
		})
	] });
}
function zi({ liquidity: e }) {
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "liquidity-summary",
		"aria-label": "可动用现金核对",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "stat-strip",
				children: [
					/* @__PURE__ */ (0, b.jsx)(q, {
						label: "可提取账户余额",
						value: K(e.liquidCash)
					}),
					/* @__PURE__ */ (0, b.jsx)(q, {
						label: "专项账户占用",
						value: K(e.accountReserved)
					}),
					/* @__PURE__ */ (0, b.jsx)(q, {
						label: "项目追加锁定",
						value: K(e.projectReserved)
					}),
					/* @__PURE__ */ (0, b.jsx)(q, {
						label: "可自由动用",
						value: K(e.available)
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsxs)("details", {
				className: "liquidity-details",
				children: [/* @__PURE__ */ (0, b.jsx)("summary", { children: "资金占用明细" }), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, b.jsxs)("table", {
						className: "spreadsheet-table",
						children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", { children: "账户或项目" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "占用" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "口径" })
						] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [e.deductions.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.name }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: K(e.amount) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: e.source })
						] }, e.id)), !e.deductions.length && /* @__PURE__ */ (0, b.jsx)("tr", { children: /* @__PURE__ */ (0, b.jsx)("td", {
							colSpan: 3,
							children: "暂无已识别专项占用"
						}) })] })]
					})
				})]
			}),
			e.unlinkedCount > 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "table-subtext",
				children: [e.unlinkedCount, " 个项目的实际金额尚未关联账户，暂按额外占用扣减；若钱已在专项账户中，当前可动用金额可能偏低。"]
			}),
			e.overallocated > 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "negative",
				role: "alert",
				children: [
					"关联项目超过账户余额 ",
					K(e.overallocated),
					"，请核对实际金额。"
				]
			}),
			e.available < 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "negative",
				role: "alert",
				children: [
					"资金占用超出可提取余额 ",
					K(-e.available),
					"。"
				]
			})
		]
	});
}
function Bi({ sections: e, reportText: t, copyStatus: n, onCopy: r }) {
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "monthly-report-panel",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "monthly-report-head",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: "本月财务分析报告" }), /* @__PURE__ */ (0, b.jsx)("span", { children: n })] }), /* @__PURE__ */ (0, b.jsx)("button", {
					className: "secondary-button",
					type: "button",
					onClick: r,
					children: "复制报告"
				})]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "report-section-grid",
				children: e.map((e) => /* @__PURE__ */ (0, b.jsxs)("article", {
					className: `report-section ${e.tone}`,
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", { children: e.title }),
						/* @__PURE__ */ (0, b.jsx)("strong", { children: e.summary }),
						/* @__PURE__ */ (0, b.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, b.jsx)("em", { children: e.action })
					]
				}, e.title))
			}),
			/* @__PURE__ */ (0, b.jsx)("pre", {
				className: "monthly-report-text",
				children: t
			})
		]
	});
}
function Vi({ rows: e, income: t, spending: n, allocation: r, surplus: i }) {
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "报表自动同步表",
		meta: `收入 ${K(t)} / 含预留支出 ${K(n)}（其中基金预留 ${K(r)}）/ 可用结余 ${K(i)}`
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "占收入" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "流向" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "来源" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((e) => {
				let n = t ? e.amount / t : 0, r = `calculated-cell ${e.amount < 0 ? "negative" : ""}`.trim();
				return /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: e.name }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("span", {
						className: r,
						children: K(e.amount)
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("span", {
						className: r,
						children: Nr(n)
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: e.flow }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: e.source })
				] }, e.id);
			}) })]
		})
	})] });
}
function Hi({ emergencyMonths: e, setEmergencyMonths: t, emergencyMonthlyNeed: n, setEmergencyMonthlyNeed: r, liabilities: i, updateLiability: a, addLiability: o, deleteLiability: s }) {
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "健康评分输入底表",
		meta: `目标覆盖 ${e} 月 / 负债 ${K(i.reduce((e, t) => e + t.amount, 0))}`,
		action: /* @__PURE__ */ (0, b.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: o,
			children: "新增负债"
		})
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "影响" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, b.jsxs)("tbody", { children: [
				/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: "目标覆盖月数" }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: "健康目标覆盖月数",
						step: 1,
						value: e,
						onChange: t
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: "抗风险能力" }),
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: "calculated-cell",
						children: "固定项"
					})
				] }),
				/* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: "月均必要支出" }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: "健康月均必要支出",
						value: n,
						onChange: r
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: "应急覆盖" }),
					/* @__PURE__ */ (0, b.jsx)("td", {
						className: "calculated-cell",
						children: "固定项"
					})
				] }),
				i.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
						ariaLabel: `健康 ${e.name} 负债项`,
						value: e.name,
						onChange: (t) => a(e.id, { name: t })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
						ariaLabel: `健康 ${e.name} 金额`,
						value: e.amount,
						onChange: (t) => a(e.id, { amount: t })
					}) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: "负债率" }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
						className: "danger-button compact",
						disabled: i.length <= 1,
						type: "button",
						onClick: () => s(e.id),
						children: "删除"
					}) })
				] }, e.id))
			] })]
		})
	})] });
}
function Ui({ capabilities: e, updateCapability: t }) {
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)(Ti, {
		title: "数据能力底表",
		meta: `平均成熟度 ${(e.reduce((e, t) => e + t.score, 0) / Math.max(e.length, 1)).toFixed(0)} 分`
	}), /* @__PURE__ */ (0, b.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, b.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("th", { children: "能力" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "成熟度" }),
				/* @__PURE__ */ (0, b.jsx)("th", { children: "状态" })
			] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Si, {
					ariaLabel: `${e.name} 名称`,
					value: e.name,
					onChange: (n) => t(e.id, { name: n })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
					ariaLabel: `${e.name} 成熟度`,
					max: 100,
					step: 1,
					value: e.score,
					onChange: (n) => t(e.id, { score: Ar(n) })
				}) }),
				/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("span", {
					className: e.score >= 70 ? "pill good" : e.score >= 40 ? "pill warn" : "pill",
					children: e.score >= 70 ? "可用" : e.score >= 40 ? "建设中" : "待补齐"
				}) })
			] }, e.id)) })]
		})
	})] });
}
function Wi({ data: e, centerLabel: t, centerValue: n }) {
	let r = e.filter((e) => e.value > 0), i = r.reduce((e, t) => e + t.value, 0), a = r.map((e) => i ? e.value / i * 100 : 0), o = a.map((e, t) => a.slice(0, t).reduce((e, t) => e + t, 0)), s = r.map((e, t) => {
		let n = a[t] ?? 0, r = o[t] ?? 0, i = ((r + n / 2) / 100 * 360 - 90) * (Math.PI / 180), s = Math.cos(i), c = Math.sin(i), l = s >= 0 ? "right" : "left";
		return {
			...e,
			color: e.color ?? G[t % G.length],
			share: n,
			start: r,
			anchorX: 110 + s * 36.5,
			anchorY: 66 + c * 36.5,
			elbowX: 110 + s * 45,
			elbowY: 66 + c * 45,
			labelX: l === "right" ? 174 : 46,
			lineEndX: l === "right" ? 164 : 56,
			side: l,
			y: Ar(66 + c * 53, 18, 114)
		};
	}), c = (e) => {
		let t = [...e].sort((e, t) => e.y - t.y), n = 18, r = t.map((e) => {
			let t = Math.max(e.y, n);
			return n = t + 17, {
				...e,
				y: t
			};
		}), i = (r.at(-1)?.y ?? 114) - 114;
		for (let e = r.length - 1; e >= 0 && i > 0; --e) {
			let t = e === 0 ? 18 : r[e - 1].y + 17, n = Math.min(i, r[e].y - t);
			r[e].y -= n, i -= n;
		}
		return r;
	}, l = [...c(s.filter((e) => e.share >= 5 && e.side === "left")), ...c(s.filter((e) => e.share >= 5 && e.side === "right"))], u = r.length ? s.map((e) => ({
		...e,
		detail: e.detail?.includes("%") ? e.detail : `${Mr(e.value / Math.max(i, 1))} / ${K(e.value)}${e.detail ? ` / ${e.detail}` : ""}`
	})) : [{
		label: "暂无数据",
		value: 1,
		color: "#b8c4d4",
		detail: "0%"
	}];
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "donut-layout",
		children: [/* @__PURE__ */ (0, b.jsxs)("svg", {
			className: "donut-chart",
			viewBox: "0 0 220 132",
			role: "img",
			"aria-label": `${t} ${n}`,
			children: [
				/* @__PURE__ */ (0, b.jsx)("circle", {
					cx: 110,
					cy: 66,
					r: 31,
					fill: "none",
					stroke: "#e5edf5",
					strokeWidth: 11
				}),
				i > 0 && s.map((e) => /* @__PURE__ */ (0, b.jsx)("circle", {
					cx: 110,
					cy: 66,
					fill: "none",
					pathLength: 100,
					r: 31,
					stroke: e.color,
					strokeDasharray: `${e.share} ${100 - e.share}`,
					strokeDashoffset: -e.start,
					strokeLinecap: "butt",
					strokeWidth: 11,
					transform: "rotate(-90 110 66)"
				}, e.label)),
				l.map((e) => /* @__PURE__ */ (0, b.jsxs)("g", {
					className: "donut-annotation",
					children: [
						/* @__PURE__ */ (0, b.jsx)("polyline", { points: `${e.anchorX},${e.anchorY} ${e.elbowX},${e.elbowY} ${e.lineEndX},${e.y}` }),
						/* @__PURE__ */ (0, b.jsx)("title", { children: `${e.label} ${Mr(e.value / Math.max(i, 1))}` }),
						/* @__PURE__ */ (0, b.jsxs)("text", {
							textAnchor: e.side === "right" ? "start" : "end",
							x: e.labelX,
							y: e.y + 2,
							children: [/* @__PURE__ */ (0, b.jsx)("tspan", {
								className: "donut-annotation-label",
								x: e.labelX,
								y: e.y - 2,
								children: e.label
							}), /* @__PURE__ */ (0, b.jsx)("tspan", {
								className: "donut-annotation-percent",
								x: e.labelX,
								y: e.y + 7,
								children: `${Math.round(e.share)}%`
							})]
						})
					]
				}, `${e.label}-${e.share}`)),
				/* @__PURE__ */ (0, b.jsx)("text", {
					className: "donut-value",
					x: 110,
					y: 62,
					children: n
				}),
				/* @__PURE__ */ (0, b.jsx)("text", {
					className: "donut-label",
					x: 110,
					y: 76,
					children: t
				})
			]
		}), /* @__PURE__ */ (0, b.jsx)(Gi, {
			data: u,
			valueFormatter: K
		})]
	});
}
function Gi({ data: e, valueFormatter: t }) {
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "legend",
		children: e.map((e, n) => /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "legend-item",
			children: [/* @__PURE__ */ (0, b.jsx)("span", {
				className: "legend-dot",
				style: { backgroundColor: e.color ?? G[n % G.length] }
			}), /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "legend-copy",
				children: [/* @__PURE__ */ (0, b.jsx)("strong", { children: e.label }), /* @__PURE__ */ (0, b.jsx)("em", { children: e.detail ?? t(e.value) })]
			})]
		}, e.label))
	});
}
function Ki({ data: e, valueFormatter: t, percentMode: n = !1 }) {
	let r = Math.max(...e.map((e) => e.max ?? Math.abs(e.value)), n ? 100 : 1);
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "horizontal-bars",
		children: e.map((e, n) => {
			let i = e.max ?? r, a = Ar(Math.abs(e.value) / Math.max(i, 1) * 100);
			return /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "bar-row",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "bar-meta",
					children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.label }), /* @__PURE__ */ (0, b.jsxs)("strong", {
						className: e.completed === void 0 ? void 0 : "budget-completion-value",
						children: [e.detail ?? t(e.value), e.completed !== void 0 && /* @__PURE__ */ (0, b.jsx)("input", {
							className: "budget-completion-checkbox",
							type: "checkbox",
							disabled: !0,
							checked: e.completed,
							"aria-label": `${e.label}${e.completed ? "已完成" : "未完成"}`,
							title: `${e.completed ? "已完成" : "未完成"} · ${e.completionDetail}；按实际记录自动更新，不要求达到预算金额`
						})]
					})]
				}), /* @__PURE__ */ (0, b.jsx)("div", {
					className: "bar-track",
					"aria-label": `${e.label} ${t(e.value)}`,
					children: /* @__PURE__ */ (0, b.jsx)("span", {
						className: "bar-fill",
						style: {
							width: `${a}%`,
							minWidth: e.value === 0 ? 0 : void 0,
							backgroundColor: e.color ?? G[n % G.length]
						}
					})
				})]
			}, e.label);
		})
	});
}
function qi({ data: e, valueFormatter: t }) {
	let n = Math.max(...e.map((e) => e.value), 1);
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "vertical-bars",
		children: e.map((e, r) => {
			let i = Ar(e.value / n * 100, 4, 100);
			return /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "vbar",
				children: [
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "vbar-frame",
						"aria-label": `${e.label} ${t(e.value)}`,
						children: /* @__PURE__ */ (0, b.jsx)("span", {
							className: "vbar-fill",
							style: {
								height: `${i}%`,
								backgroundColor: e.color ?? G[r % G.length]
							}
						})
					}),
					/* @__PURE__ */ (0, b.jsx)("strong", { children: e.label }),
					/* @__PURE__ */ (0, b.jsx)("em", { children: e.detail ?? t(e.value) })
				]
			}, e.label);
		})
	});
}
function Ji({ data: e, valueFormatter: t }) {
	let n = e.map((e) => e.value), r = Math.min(...n, 0), i = Math.max(...n, 1), a = Math.max(i - r, 1), o = e.map((t, n) => ({
		x: 34 + n / Math.max(e.length - 1, 1) * 312,
		y: 182 - (t.value - r) / a * 152,
		...t
	})), s = o.map((e) => `${e.x},${e.y}`).join(" "), c = `M ${o[0]?.x ?? 34} 182 L ${s} L ${o[o.length - 1]?.x ?? 346} 182 Z`;
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "line-chart-wrap",
		children: [/* @__PURE__ */ (0, b.jsxs)("svg", {
			className: "line-chart",
			viewBox: "0 0 380 212",
			role: "img",
			"aria-label": "趋势折线图",
			children: [
				/* @__PURE__ */ (0, b.jsx)("path", {
					d: c,
					fill: "rgba(31, 95, 191, 0.12)"
				}),
				/* @__PURE__ */ (0, b.jsx)("polyline", {
					fill: "none",
					points: s,
					stroke: "#1f5fbf",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					strokeWidth: "3"
				}),
				o.map((e) => /* @__PURE__ */ (0, b.jsxs)("g", { children: [/* @__PURE__ */ (0, b.jsx)("circle", {
					cx: e.x,
					cy: e.y,
					fill: "#ffffff",
					r: "4",
					stroke: "#1f5fbf",
					strokeWidth: "2"
				}), /* @__PURE__ */ (0, b.jsx)("text", {
					className: "line-label",
					x: e.x,
					y: 207,
					children: e.label
				})] }, e.label))
			]
		}), /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "chart-caption",
			children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: ["最低 ", t(n.length ? Math.min(...n) : 0)] }), /* @__PURE__ */ (0, b.jsxs)("span", { children: ["最高 ", t(n.length ? Math.max(...n) : 0)] })]
		})]
	});
}
function Yi({ data: e, valueFormatter: t }) {
	let n = e.filter((e) => e.value > 0), r = n.reduce((e, t) => e + t.value, 0);
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "stacked-wrap",
		children: [/* @__PURE__ */ (0, b.jsx)("div", {
			className: "stacked-bar",
			"aria-label": `合计 ${t(r)}`,
			children: n.length ? n.map((e, n) => /* @__PURE__ */ (0, b.jsx)("span", {
				style: {
					width: `${e.value / Math.max(r, 1) * 100}%`,
					backgroundColor: e.color ?? G[n % G.length]
				},
				title: `${e.label} ${t(e.value)}`
			}, e.label)) : /* @__PURE__ */ (0, b.jsx)("span", { style: {
				width: "100%",
				backgroundColor: "#d8e2ee"
			} })
		}), /* @__PURE__ */ (0, b.jsx)(Gi, {
			data: n.length ? n : [{
				label: "暂无数据",
				value: 0,
				color: "#b8c4d4"
			}],
			valueFormatter: t
		})]
	});
}
function Xi({ data: e, valueFormatter: t }) {
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "progress-list",
		children: e.map((e, n) => {
			let r = Ar(e.value / Math.max(e.max ?? e.value, 1) * 100);
			return /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "progress-row",
				children: [
					/* @__PURE__ */ (0, b.jsxs)("div", {
						className: "bar-meta",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.label }), /* @__PURE__ */ (0, b.jsxs)("strong", { children: [t(e.value), e.max ? ` / ${t(e.max)}` : ""] })]
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "progress-track",
						children: /* @__PURE__ */ (0, b.jsx)("span", {
							className: "progress-fill",
							style: {
								width: `${r}%`,
								backgroundColor: e.color ?? G[n % G.length]
							}
						})
					}),
					e.detail && /* @__PURE__ */ (0, b.jsx)("em", { children: e.detail })
				]
			}, e.label);
		})
	});
}
function Zi({ events: e }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "cashflow-calendar",
		children: [!e.length && /* @__PURE__ */ (0, b.jsx)("p", {
			className: "muted",
			children: "暂无日期明细或提醒"
		}), e.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("article", {
			className: `calendar-event${e.paid ? " calendar-event-paid" : ""}`,
			children: [
				/* @__PURE__ */ (0, b.jsx)("span", { children: e.date.length === 7 ? `${e.date.slice(5)}月 · 日期待补` : e.date.slice(5) }),
				/* @__PURE__ */ (0, b.jsx)("strong", { children: e.item }),
				e.paid !== void 0 && /* @__PURE__ */ (0, b.jsx)("span", {
					className: `calendar-payment-status ${e.paid ? "paid" : "unconfirmed"}`,
					children: e.paid ? "已缴费" : "未标记缴费"
				}),
				e.paid && /* @__PURE__ */ (0, b.jsx)("small", { children: e.paidDate ? `实缴 ${e.paidDate}` : "实缴日期待补" }),
				/* @__PURE__ */ (0, b.jsxs)("div", { children: [e.inflow !== 0 && /* @__PURE__ */ (0, b.jsx)("em", {
					className: e.inflow > 0 ? "positive" : "negative",
					children: K(e.inflow)
				}), e.outflow !== 0 && /* @__PURE__ */ (0, b.jsx)("em", {
					className: e.outflow > 0 ? "negative" : "positive",
					children: K(-e.outflow)
				})] }),
				/* @__PURE__ */ (0, b.jsx)("small", { children: e.kind === "已记账" ? "已记账，包含在月合计中" : "提醒金额，非新增记账" })
			]
		}, `${e.date}-${e.item}-${t}`))]
	});
}
function Qi({ data: e }) {
	let t = Un(e), n = t.flatMap((e) => [
		e.before,
		e.after,
		0
	]), r = Math.min(...n), i = Math.max(...n, 1), a = Math.max(i - r, 1), o = (e) => 198 - (e - r) / a * 166, s = 356 / Math.max(t.length, 1), c = s * .58;
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "waterfall-wrap",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("svg", {
				className: "waterfall-chart",
				viewBox: "0 0 420 230",
				role: "img",
				"aria-label": "现金瀑布图",
				children: [/* @__PURE__ */ (0, b.jsx)("line", {
					className: "axis-line",
					x1: 32,
					x2: 388,
					y1: o(0),
					y2: o(0)
				}), t.map((e, n) => {
					let r = 32 + (n + .5) * s - c / 2, i = Math.min(o(e.before), o(e.after)), a = Math.max(1, Math.abs(o(e.before) - o(e.after)));
					return /* @__PURE__ */ (0, b.jsxs)("g", { children: [
						/* @__PURE__ */ (0, b.jsxs)("title", { children: [
							e.label,
							" ",
							K(e.value),
							"；累计 ",
							K(e.after)
						] }),
						n < t.length - 1 && /* @__PURE__ */ (0, b.jsx)("line", {
							className: "waterfall-connector",
							x1: r + c,
							x2: r + s,
							y1: o(e.after),
							y2: o(e.after)
						}),
						/* @__PURE__ */ (0, b.jsx)("rect", {
							fill: e.color ?? (e.value >= 0 ? G[1] : G[4]),
							height: a,
							rx: "4",
							width: c,
							x: r,
							y: i
						}),
						/* @__PURE__ */ (0, b.jsx)("text", {
							className: "waterfall-label",
							x: r + c / 2,
							y: i - 7,
							children: K(e.value)
						}),
						/* @__PURE__ */ (0, b.jsx)("text", {
							className: "waterfall-label",
							x: r + c / 2,
							y: 224,
							children: e.label
						})
					] }, e.label);
				})]
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "chart-caption",
				children: [/* @__PURE__ */ (0, b.jsxs)("span", { children: ["流入 ", K(e.filter((e) => e.value > 0 && e.kind !== "start" && e.kind !== "end").reduce((e, t) => e + t.value, 0))] }), /* @__PURE__ */ (0, b.jsxs)("span", { children: ["流出 ", K(Math.abs(e.filter((e) => e.value < 0 && e.kind !== "start" && e.kind !== "end").reduce((e, t) => e + t.value, 0)))] })]
			}),
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "waterfall-values",
				children: t.map((e) => /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("span", { children: e.label }), /* @__PURE__ */ (0, b.jsx)("strong", { children: K(e.value) })] }, e.label))
			})
		]
	});
}
function $i({ data: e }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "matrix-layout",
		children: [/* @__PURE__ */ (0, b.jsxs)("svg", {
			className: "risk-matrix",
			viewBox: "0 0 360 360",
			role: "img",
			"aria-label": "风险矩阵",
			children: [
				/* @__PURE__ */ (0, b.jsx)("rect", {
					className: "matrix-zone low",
					height: 248 / 2,
					width: 248 / 2,
					x: 56,
					y: 180
				}),
				/* @__PURE__ */ (0, b.jsx)("rect", {
					className: "matrix-zone mid",
					height: 248 / 2,
					width: 248 / 2,
					x: 180,
					y: 180
				}),
				/* @__PURE__ */ (0, b.jsx)("rect", {
					className: "matrix-zone mid",
					height: 248 / 2,
					width: 248 / 2,
					x: 56,
					y: 56
				}),
				/* @__PURE__ */ (0, b.jsx)("rect", {
					className: "matrix-zone high",
					height: 248 / 2,
					width: 248 / 2,
					x: 180,
					y: 56
				}),
				/* @__PURE__ */ (0, b.jsx)("line", {
					className: "axis-line",
					x1: 56,
					x2: 304,
					y1: 304,
					y2: 304
				}),
				/* @__PURE__ */ (0, b.jsx)("line", {
					className: "axis-line",
					x1: 56,
					x2: 56,
					y1: 56,
					y2: 304
				}),
				/* @__PURE__ */ (0, b.jsx)("text", {
					className: "matrix-axis",
					x: 360 / 2,
					y: 355,
					children: "影响"
				}),
				/* @__PURE__ */ (0, b.jsx)("text", {
					className: "matrix-axis vertical",
					x: "12",
					y: 360 / 2,
					children: "紧迫"
				}),
				e.map((e) => {
					let t = 56 + Ar(e.x) / 100 * 248, n = 304 - Ar(e.y) / 100 * 248;
					return /* @__PURE__ */ (0, b.jsxs)("g", { children: [/* @__PURE__ */ (0, b.jsx)("circle", {
						cx: t,
						cy: n,
						fill: e.color ?? G[0],
						r: "8"
					}), /* @__PURE__ */ (0, b.jsx)("text", {
						className: "matrix-point-label",
						x: t,
						y: n - 13,
						children: e.label
					})] }, e.label);
				})
			]
		}), /* @__PURE__ */ (0, b.jsx)(Gi, {
			data: e.map((e) => ({
				label: e.label,
				value: 0,
				detail: e.value,
				color: e.color
			})),
			valueFormatter: () => ""
		})]
	});
}
function ea({ data: e, source: t, valueFormatter: n }) {
	let r = Math.max(...e.map((e) => e.value), 1);
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "flow-map",
		children: [/* @__PURE__ */ (0, b.jsx)("div", {
			className: "flow-source",
			children: t
		}), /* @__PURE__ */ (0, b.jsx)("div", {
			className: "flow-lines",
			children: e.map((e, t) => /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "flow-row",
				children: [
					/* @__PURE__ */ (0, b.jsx)("span", { style: {
						width: `${Ar(e.value / r * 100, 4, 100)}%`,
						backgroundColor: e.color ?? G[t % G.length]
					} }),
					/* @__PURE__ */ (0, b.jsx)("strong", { children: e.label }),
					/* @__PURE__ */ (0, b.jsx)("em", { children: n(e.value) })
				]
			}, e.label))
		})]
	});
}
function ta({ data: e, xLabel: t, yLabel: n }) {
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "matrix-layout",
		children: [/* @__PURE__ */ (0, b.jsxs)("svg", {
			className: "risk-matrix",
			viewBox: "0 0 220 220",
			role: "img",
			"aria-label": `${t} 和 ${n} 散点图`,
			children: [
				/* @__PURE__ */ (0, b.jsx)("rect", {
					className: "matrix-zone low",
					height: 164,
					width: 164,
					x: 28,
					y: 28
				}),
				/* @__PURE__ */ (0, b.jsx)("line", {
					className: "axis-line",
					x1: 28,
					x2: 192,
					y1: 192,
					y2: 192
				}),
				/* @__PURE__ */ (0, b.jsx)("line", {
					className: "axis-line",
					x1: 28,
					x2: 28,
					y1: 28,
					y2: 192
				}),
				/* @__PURE__ */ (0, b.jsx)("text", {
					className: "matrix-axis",
					x: 220 / 2,
					y: 215,
					children: t
				}),
				/* @__PURE__ */ (0, b.jsx)("text", {
					className: "matrix-axis vertical",
					x: "12",
					y: 220 / 2,
					children: n
				}),
				e.map((e) => {
					let t = 28 + Ar(e.x) / 100 * 164, n = 192 - Ar(e.y) / 100 * 164;
					return /* @__PURE__ */ (0, b.jsxs)("g", { children: [/* @__PURE__ */ (0, b.jsx)("circle", {
						cx: t,
						cy: n,
						fill: e.color ?? G[0],
						r: "7"
					}), /* @__PURE__ */ (0, b.jsx)("text", {
						className: "matrix-point-label",
						x: t,
						y: n - 10,
						children: e.label
					})] }, e.label);
				})
			]
		}), /* @__PURE__ */ (0, b.jsx)(Gi, {
			data: e.map((e) => ({
				label: e.label,
				value: 0,
				detail: e.value,
				color: e.color
			})),
			valueFormatter: () => ""
		})]
	});
}
function na({ budgets: e, updateBudget: t, addBudget: n, deleteBudget: r, addDetailedBudgets: i }) {
	let [a, o] = (0, _.useState)(!1), s = e.reduce((e, t) => e + t.plan, 0), c = e.reduce((e, t) => e + t.actual, 0);
	return /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		/* @__PURE__ */ (0, b.jsx)(Ti, {
			title: "支出细项底表",
			meta: a ? `细项参考 ${R(s)} / 已记实际 ${R(c)} / 参考差额 ${R(s - c)}` : `已记实际 ${R(c)} / ${e.length} 个细项`,
			action: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "data-actions",
				children: [/* @__PURE__ */ (0, b.jsx)("button", {
					className: "secondary-button",
					type: "button",
					onClick: i,
					children: "补充常用细项"
				}), /* @__PURE__ */ (0, b.jsx)("button", {
					className: "secondary-button",
					type: "button",
					onClick: n,
					children: "新增分类"
				})]
			})
		}),
		/* @__PURE__ */ (0, b.jsxs)("label", {
			className: "spending-reference-toggle",
			children: [/* @__PURE__ */ (0, b.jsx)("input", {
				type: "checkbox",
				checked: a,
				onChange: (e) => o(e.target.checked)
			}), "细项参考额度"]
		}),
		/* @__PURE__ */ (0, b.jsx)("p", {
			className: "spending-detail-note",
			children: "日常使用账户单笔超过 10 元以咔皮记录核对；小额支付另做汇总。旧汇总与新细项不重复录入，未覆盖的小额支出不自动视为 0。学习填写课程、书籍、工具或会员名称。"
		}),
		/* @__PURE__ */ (0, b.jsx)("p", {
			className: "spending-detail-note",
			children: "投资和应急基金已在上方按月预留，计入月度支出占用与结余；下方仅记实际消费，转入基金不重复记账。周复盘汇总由对应复盘修订。"
		}),
		[
			...pt.slice(0, 2),
			{
				id: "investment",
				name: "投资基金"
			},
			...pt.slice(2),
			{
				id: "unassigned",
				name: "待归类（保留原始记录）"
			}
		].map((n) => /* @__PURE__ */ (0, b.jsxs)("details", {
			className: "review-method",
			children: [
				/* @__PURE__ */ (0, b.jsxs)("summary", { children: [
					n.name,
					" · ",
					n.id === "investment" ? "已按月预留" : `${R(e.filter((e) => mt(e) === n.id).reduce((e, t) => e + Math.round(t.actual * 100), 0) / 100)} · ${e.filter((e) => mt(e) === n.id).length} 项`
				] }),
				n.id === "investment" && /* @__PURE__ */ (0, b.jsx)("p", {
					className: "spending-detail-note",
					children: "月度投资预留已计入上方支出合计，实际净投入在周期复盘核对，不重复扣减。"
				}),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "table-wrap spreadsheet-wrap",
					children: /* @__PURE__ */ (0, b.jsxs)("table", {
						className: `spreadsheet-table spending-detail-table${a ? " with-reference" : ""}`,
						children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("th", { children: "支出细项" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "所属大类" }),
							a && /* @__PURE__ */ (0, b.jsx)("th", { children: "细项参考" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "实际" }),
							a && /* @__PURE__ */ (0, b.jsx)("th", { children: "参考差额" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "具体用途 / 咔皮备注" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "必须" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "固定" }),
							/* @__PURE__ */ (0, b.jsx)("th", { children: "操作" })
						] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: e.filter((e) => mt(e) === n.id).map((n) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, b.jsx)("td", { children: n.reviewPeriod ? /* @__PURE__ */ (0, b.jsxs)("span", { children: [n.name, /* @__PURE__ */ (0, b.jsxs)("small", { children: [
								n.reviewPeriod.start,
								" 至 ",
								n.reviewPeriod.end
							] })] }) : /* @__PURE__ */ (0, b.jsx)(Si, {
								ariaLabel: `${n.name} 分类`,
								value: n.name,
								onChange: (e) => t(n.id, { name: e })
							}) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsxs)("select", {
								className: "table-input",
								disabled: !!n.reviewPeriod,
								"aria-label": `${n.name} 所属大类`,
								value: mt(n),
								onChange: (e) => t(n.id, { group: e.target.value }),
								children: [/* @__PURE__ */ (0, b.jsx)("option", {
									value: "unassigned",
									children: "待归类"
								}), pt.map((e) => /* @__PURE__ */ (0, b.jsx)("option", {
									value: e.id,
									children: e.name
								}, e.id))]
							}) }),
							a && /* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(xi, {
								ariaLabel: `${n.name} 预算`,
								value: n.plan,
								onChange: (e) => t(n.id, { plan: e })
							}) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: n.reviewPeriod ? R(n.actual) : /* @__PURE__ */ (0, b.jsx)(xi, {
								ariaLabel: `${n.name} 实际`,
								step: .01,
								min: -1e8,
								value: n.actual,
								onChange: (e) => t(n.id, { actual: e })
							}) }),
							a && /* @__PURE__ */ (0, b.jsx)("td", {
								className: "calculated-cell",
								children: R(n.plan - n.actual)
							}),
							/* @__PURE__ */ (0, b.jsx)("td", {
								className: "spending-purpose",
								children: /* @__PURE__ */ (0, b.jsx)(Si, {
									ariaLabel: `${n.name} 具体用途`,
									value: n.note ?? "",
									onChange: (e) => t(n.id, { note: e })
								})
							}),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Y, {
								ariaLabel: `${n.name} 必须`,
								checked: n.required,
								onChange: (e) => t(n.id, { required: e })
							}) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)(Y, {
								ariaLabel: `${n.name} 固定`,
								checked: n.fixed,
								onChange: (e) => t(n.id, { fixed: e })
							}) }),
							/* @__PURE__ */ (0, b.jsx)("td", { children: /* @__PURE__ */ (0, b.jsx)("button", {
								className: "danger-button compact",
								disabled: e.length <= 1 || !!n.reviewPeriod,
								type: "button",
								onClick: () => r(n.id),
								children: "删除"
							}) })
						] }, n.id)) })]
					})
				})
			]
		}, n.id))
	] });
}
function ra({ budgets: e, monthLabel: t, allowance: n }) {
	let r = H(e);
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "learning-usage",
		"aria-label": `${t}学习用途`,
		children: [
			/* @__PURE__ */ (0, b.jsxs)("h3", { children: [t, " · 学习用途"] }),
			/* @__PURE__ */ (0, b.jsxs)("p", { children: [
				"当前方案学习额度 ",
				R(n),
				" / 已归类净支出 ",
				R(r.total),
				" / 额度减已记支出 ",
				R(n - r.total)
			] }),
			r.rows.length ? /* @__PURE__ */ (0, b.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, b.jsxs)("table", { children: [/* @__PURE__ */ (0, b.jsx)("thead", { children: /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("th", { children: "学习项目" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "净支出" }),
					/* @__PURE__ */ (0, b.jsx)("th", { children: "具体学了什么" })
				] }) }), /* @__PURE__ */ (0, b.jsx)("tbody", { children: r.rows.map((e) => /* @__PURE__ */ (0, b.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, b.jsx)("th", {
						scope: "row",
						children: e.name
					}),
					/* @__PURE__ */ (0, b.jsx)("td", { children: R(e.actual) }),
					/* @__PURE__ */ (0, b.jsx)("td", { children: e.note?.trim() || "用途待补" })
				] }, e.id)) })] })
			}) : /* @__PURE__ */ (0, b.jsx)("p", { children: "暂无已归类的学习支出；未录入不代表本月没有花费。" }),
			r.unassigned !== 0 && /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "spending-detail-note",
				children: [
					"另有 ",
					R(r.unassigned),
					" 支出尚未归类，未纳入上述学习统计。"
				]
			})
		]
	});
}
//#endregion
//#region app/static-entry.tsx
var ia = document.getElementById("root");
ia && (0, v.createRoot)(ia).render(/* @__PURE__ */ (0, b.jsx)(_.StrictMode, { children: /* @__PURE__ */ (0, b.jsx)(gi, {}) }));
//#endregion
