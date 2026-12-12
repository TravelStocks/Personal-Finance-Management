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
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ee(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var te = /\/+/g;
	function k(e, t) {
		return typeof e == "object" && e && e.key != null ? ee("" + e.key) : t.toString(36);
	}
	function A(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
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
	function ne(e, r, i, a, o) {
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
				case d: return c = e._init, ne(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + k(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(te, "$&/") + "/"), ne(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(te, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + k(a, u), c += ne(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + k(a, u++), c += ne(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return ne(A(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function re(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ne(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ie(e) {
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
	var j = typeof reportError == "function" ? reportError : function(e) {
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
	}, M = {
		map: re,
		forEach: function(e, t, n) {
			re(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return re(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return re(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = M, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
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
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ie
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, j);
		} catch (e) {
			j(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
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
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, O());
		else {
			var t = n(l);
			t !== null && k(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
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
								u !== null && k(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var ee = new MessageChannel(), te = ee.port2;
		ee.port1.onmessage = D, O = function() {
			te.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function k(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, k(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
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
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), T = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), D = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
	function A(e) {
		return typeof e != "object" || !e ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ne = Symbol.for("react.client.reference");
	function re(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ne ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case T: return "Suspense";
			case E: return "SuspenseList";
			case ee: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case D: return t = e.displayName || null, t === null ? re(e.type) || "Memo" : t;
			case O:
				t = e._payload, e = e._init;
				try {
					return re(e(t));
				} catch {}
		}
		return null;
	}
	var ie = Array.isArray, j = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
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
	function le(e, t) {
		se++, oe[se] = e.current, e.current = t;
	}
	var ue = ce(null), de = ce(null), fe = ce(null), pe = ce(null);
	function me(e, t) {
		switch (le(fe, t), le(de, e), le(ue, null), t.nodeType) {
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
		N(ue), le(ue, e);
	}
	function he() {
		N(ue), N(de), N(fe);
	}
	function ge(e) {
		e.memoizedState !== null && le(pe, e);
		var t = ue.current, n = Hd(t, e.type);
		t !== n && (le(de, e), le(ue, n));
	}
	function _e(e) {
		de.current === e && (N(ue), N(de)), pe.current === e && (N(pe), Qf._currentValue = ae);
	}
	var ve, ye;
	function be(e) {
		if (ve === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ve = t && t[1] || "", ye = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ve + e + ye;
	}
	var xe = !1;
	function P(e, t) {
		if (!e || xe) return "";
		xe = !0;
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
			xe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? be(n) : "";
	}
	function Se(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return be(e.type);
			case 16: return be("Lazy");
			case 13: return e.child !== t && t !== null ? be("Suspense Fallback") : be("Suspense");
			case 19: return be("SuspenseList");
			case 0:
			case 15: return P(e.type, !1);
			case 11: return P(e.type.render, !1);
			case 1: return P(e.type, !0);
			case 31: return be("Activity");
			default: return "";
		}
	}
	function Ce(e) {
		try {
			var t = "", n = null;
			do
				t += Se(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var we = Object.prototype.hasOwnProperty, Te = t.unstable_scheduleCallback, Ee = t.unstable_cancelCallback, De = t.unstable_shouldYield, Oe = t.unstable_requestPaint, ke = t.unstable_now, Ae = t.unstable_getCurrentPriorityLevel, je = t.unstable_ImmediatePriority, Me = t.unstable_UserBlockingPriority, Ne = t.unstable_NormalPriority, Pe = t.unstable_LowPriority, Fe = t.unstable_IdlePriority, Ie = t.log, Le = t.unstable_setDisableYieldValue, Re = null, ze = null;
	function Be(e) {
		if (typeof Ie == "function" && Le(e), ze && typeof ze.setStrictMode == "function") try {
			ze.setStrictMode(Re, e);
		} catch {}
	}
	var F = Math.clz32 ? Math.clz32 : I, Ve = Math.log, He = Math.LN2;
	function I(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ve(e) / He | 0) | 0;
	}
	var L = 256, Ue = 262144, We = 4194304;
	function Ge(e) {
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
	function Ke(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ge(n))) : i = Ge(o) : i = Ge(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ge(n))) : i = Ge(o)) : i = Ge(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function qe(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Je(e, t) {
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
	function R() {
		var e = We;
		return We <<= 1, !(We & 62914560) && (We = 4194304), e;
	}
	function Ye(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Xe(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ze(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - F(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Qe(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Qe(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - F(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function z(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - F(n), i = 1 << r;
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
		var e = M.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function rt(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var it = Math.random().toString(36).slice(2), at = "__reactFiber$" + it, ot = "__reactProps$" + it, st = "__reactContainer$" + it, ct = "__reactEvents$" + it, lt = "__reactListeners$" + it, ut = "__reactHandles$" + it, B = "__reactResources$" + it, dt = "__reactMarker$" + it;
	function ft(e) {
		delete e[at], delete e[ot], delete e[ct], delete e[lt], delete e[ut];
	}
	function pt(e) {
		var t = e[at];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[st] || n[at]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[at]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function mt(e) {
		if (e = e[at] || e[st]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ht(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function gt(e) {
		var t = e[B];
		return t ||= e[B] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function _t(e) {
		e[dt] = !0;
	}
	var vt = /* @__PURE__ */ new Set(), yt = {};
	function bt(e, t) {
		xt(e, t), xt(e + "Capture", t);
	}
	function xt(e, t) {
		for (yt[e] = t, e = 0; e < t.length; e++) vt.add(t[e]);
	}
	var St = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ct = {}, wt = {};
	function V(e) {
		return we.call(wt, e) ? !0 : we.call(Ct, e) ? !1 : St.test(e) ? wt[e] = !0 : (Ct[e] = !0, !1);
	}
	function Tt(e, t, n) {
		if (V(t)) if (n === null) e.removeAttribute(t);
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
	function Et(e, t, n) {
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
	function Dt(e, t, n, r) {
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
	function Ot(e) {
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
	function kt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function At(e, t, n) {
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
	function jt(e) {
		if (!e._valueTracker) {
			var t = kt(e) ? "checked" : "value";
			e._valueTracker = At(e, t, "" + e[t]);
		}
	}
	function H(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = kt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Mt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Nt = /[\n"\\]/g;
	function Pt(e) {
		return e.replace(Nt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Ft(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : U(e, o, Ot(n)) : U(e, o, Ot(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Ot(s) : e.removeAttribute("name");
	}
	function It(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				jt(e);
				return;
			}
			n = n == null ? "" : "" + Ot(n), t = t == null ? n : "" + Ot(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), jt(e);
	}
	function U(e, t, n) {
		t === "number" && Mt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Lt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Ot(n), t = null, i = 0; i < e.length; i++) {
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
		if (t != null && (t = "" + Ot(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Ot(n);
	}
	function W(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ie(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Ot(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), jt(e);
	}
	function zt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Bt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Vt(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Bt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Ht(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && Vt(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && Vt(e, o, t[o]);
	}
	function Ut(e) {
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
	var Wt = new Map([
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
	]), Gt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Kt(e) {
		return Gt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function qt() {}
	var Jt = null;
	function Yt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Xt = null, Zt = null;
	function Qt(e) {
		var t = mt(e);
		if (t && (e = t.stateNode)) {
			var n = e[ot] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Ft(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Pt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[ot] || null;
								if (!a) throw Error(i(90));
								Ft(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && H(r);
					}
					break a;
				case "textarea":
					Rt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Lt(e, !!n.multiple, t, !1);
			}
		}
	}
	var G = !1;
	function $t(e, t, n) {
		if (G) return e(t, n);
		G = !0;
		try {
			return e(t);
		} finally {
			if (G = !1, (Xt !== null || Zt !== null) && (vu(), Xt && (t = Xt, e = Zt, Zt = Xt = null, Qt(t), e))) for (t = 0; t < e.length; t++) Qt(e[t]);
		}
	}
	function en(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[ot] || null;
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
	var tn = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), K = !1;
	if (tn) try {
		var nn = {};
		Object.defineProperty(nn, "passive", { get: function() {
			K = !0;
		} }), window.addEventListener("test", nn, nn), window.removeEventListener("test", nn, nn);
	} catch {
		K = !1;
	}
	var rn = null, an = null, on = null;
	function sn() {
		if (on) return on;
		var e, t = an, n = t.length, r, i = "value" in rn ? rn.value : rn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return on = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function cn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ln() {
		return !0;
	}
	function un() {
		return !1;
	}
	function q(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ln : un, this.isPropagationStopped = un, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ln);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ln);
			},
			persist: function() {},
			isPersistent: ln
		}), t;
	}
	var dn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, fn = q(dn), J = h({}, dn, {
		view: 0,
		detail: 0
	}), pn = q(J), mn, hn, gn, _n = h({}, J, {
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
		getModifierState: On,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== gn && (gn && e.type === "mousemove" ? (mn = e.screenX - gn.screenX, hn = e.screenY - gn.screenY) : hn = mn = 0, gn = e), mn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : hn;
		}
	}), vn = q(_n), yn = q(h({}, _n, { dataTransfer: 0 })), bn = q(h({}, J, { relatedTarget: 0 })), xn = q(h({}, dn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Sn = q(h({}, dn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Cn = q(h({}, dn, { data: 0 })), wn = {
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
	}, Tn = {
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
	}, En = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Dn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = En[e]) ? !!t[e] : !1;
	}
	function On() {
		return Dn;
	}
	var kn = q(h({}, J, {
		key: function(e) {
			if (e.key) {
				var t = wn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = cn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Tn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: On,
		charCode: function(e) {
			return e.type === "keypress" ? cn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? cn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), An = q(h({}, _n, {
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
	})), jn = q(h({}, J, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: On
	})), Mn = q(h({}, dn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Nn = q(h({}, _n, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Pn = q(h({}, dn, {
		newState: 0,
		oldState: 0
	})), Fn = [
		9,
		13,
		27,
		32
	], In = tn && "CompositionEvent" in window, Ln = null;
	tn && "documentMode" in document && (Ln = document.documentMode);
	var Rn = tn && "TextEvent" in window && !Ln, zn = tn && (!In || Ln && 8 < Ln && 11 >= Ln), Bn = " ", Vn = !1;
	function Hn(e, t) {
		switch (e) {
			case "keyup": return Fn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Un(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Wn = !1;
	function Gn(e, t) {
		switch (e) {
			case "compositionend": return Un(t);
			case "keypress": return t.which === 32 ? (Vn = !0, Bn) : null;
			case "textInput": return e = t.data, e === Bn && Vn ? null : e;
			default: return null;
		}
	}
	function Kn(e, t) {
		if (Wn) return e === "compositionend" || !In && Hn(e, t) ? (e = sn(), on = an = rn = null, Wn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return zn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var qn = {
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
	function Jn(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!qn[e.type] : t === "textarea";
	}
	function Yn(e, t, n, r) {
		Xt ? Zt ? Zt.push(r) : Zt = [r] : Xt = r, t = Td(t, "onChange"), 0 < t.length && (n = new fn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Xn = null, Zn = null;
	function Qn(e) {
		vd(e, 0);
	}
	function $n(e) {
		if (H(ht(e))) return e;
	}
	function er(e, t) {
		if (e === "change") return t;
	}
	var tr = !1;
	if (tn) {
		var nr;
		if (tn) {
			var rr = "oninput" in document;
			if (!rr) {
				var ir = document.createElement("div");
				ir.setAttribute("oninput", "return;"), rr = typeof ir.oninput == "function";
			}
			nr = rr;
		} else nr = !1;
		tr = nr && (!document.documentMode || 9 < document.documentMode);
	}
	function ar() {
		Xn && (Xn.detachEvent("onpropertychange", or), Zn = Xn = null);
	}
	function or(e) {
		if (e.propertyName === "value" && $n(Zn)) {
			var t = [];
			Yn(t, Zn, e, Yt(e)), $t(Qn, t);
		}
	}
	function sr(e, t, n) {
		e === "focusin" ? (ar(), Xn = t, Zn = n, Xn.attachEvent("onpropertychange", or)) : e === "focusout" && ar();
	}
	function cr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return $n(Zn);
	}
	function lr(e, t) {
		if (e === "click") return $n(t);
	}
	function ur(e, t) {
		if (e === "input" || e === "change") return $n(t);
	}
	function dr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var fr = typeof Object.is == "function" ? Object.is : dr;
	function pr(e, t) {
		if (fr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!we.call(t, i) || !fr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function mr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function hr(e, t) {
		var n = mr(e);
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
			n = mr(n);
		}
	}
	function gr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? gr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function _r(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Mt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Mt(e.document);
		}
		return t;
	}
	function vr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var yr = tn && "documentMode" in document && 11 >= document.documentMode, br = null, xr = null, Sr = null, Cr = !1;
	function wr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Cr || br == null || br !== Mt(r) || (r = br, "selectionStart" in r && vr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Sr && pr(Sr, r) || (Sr = r, r = Td(xr, "onSelect"), 0 < r.length && (t = new fn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = br)));
	}
	function Tr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Er = {
		animationend: Tr("Animation", "AnimationEnd"),
		animationiteration: Tr("Animation", "AnimationIteration"),
		animationstart: Tr("Animation", "AnimationStart"),
		transitionrun: Tr("Transition", "TransitionRun"),
		transitionstart: Tr("Transition", "TransitionStart"),
		transitioncancel: Tr("Transition", "TransitionCancel"),
		transitionend: Tr("Transition", "TransitionEnd")
	}, Dr = {}, Or = {};
	tn && (Or = document.createElement("div").style, "AnimationEvent" in window || (delete Er.animationend.animation, delete Er.animationiteration.animation, delete Er.animationstart.animation), "TransitionEvent" in window || delete Er.transitionend.transition);
	function kr(e) {
		if (Dr[e]) return Dr[e];
		if (!Er[e]) return e;
		var t = Er[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Or) return Dr[e] = t[n];
		return e;
	}
	var Ar = kr("animationend"), jr = kr("animationiteration"), Mr = kr("animationstart"), Nr = kr("transitionrun"), Pr = kr("transitionstart"), Fr = kr("transitioncancel"), Ir = kr("transitionend"), Lr = /* @__PURE__ */ new Map(), Rr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Rr.push("scrollEnd");
	function zr(e, t) {
		Lr.set(e, t), bt(t, [e]);
	}
	var Br = typeof reportError == "function" ? reportError : function(e) {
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
	}, Vr = [], Hr = 0, Ur = 0;
	function Wr() {
		for (var e = Hr, t = Ur = Hr = 0; t < e;) {
			var n = Vr[t];
			Vr[t++] = null;
			var r = Vr[t];
			Vr[t++] = null;
			var i = Vr[t];
			Vr[t++] = null;
			var a = Vr[t];
			if (Vr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Jr(n, i, a);
		}
	}
	function Gr(e, t, n, r) {
		Vr[Hr++] = e, Vr[Hr++] = t, Vr[Hr++] = n, Vr[Hr++] = r, Ur |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Kr(e, t, n, r) {
		return Gr(e, t, n, r), Yr(e);
	}
	function qr(e, t) {
		return Gr(e, null, null, t), Yr(e);
	}
	function Jr(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - F(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Yr(e) {
		if (50 < lu) throw lu = 0, uu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Xr = {};
	function Zr(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Qr(e, t, n, r) {
		return new Zr(e, t, n, r);
	}
	function $r(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ei(e, t) {
		var n = e.alternate;
		return n === null ? (n = Qr(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ti(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ni(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") $r(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, ue.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ee: return e = Qr(31, n, t, a), e.elementType = ee, e.lanes = o, e;
			case y: return ri(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = Qr(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case T: return e = Qr(13, n, t, a), e.elementType = T, e.lanes = o, e;
			case E: return e = Qr(19, n, t, a), e.elementType = E, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case w:
						s = 11;
						break a;
					case D:
						s = 14;
						break a;
					case O:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Qr(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ri(e, t, n, r) {
		return e = Qr(7, e, r, t), e.lanes = n, e;
	}
	function ii(e, t, n) {
		return e = Qr(6, e, null, t), e.lanes = n, e;
	}
	function ai(e) {
		var t = Qr(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function oi(e, t, n) {
		return t = Qr(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var si = /* @__PURE__ */ new WeakMap();
	function ci(e, t) {
		if (typeof e == "object" && e) {
			var n = si.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ce(t)
			}, si.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ce(t)
		};
	}
	var li = [], ui = 0, di = null, fi = 0, pi = [], mi = 0, hi = null, gi = 1, _i = "";
	function vi(e, t) {
		li[ui++] = fi, li[ui++] = di, di = e, fi = t;
	}
	function yi(e, t, n) {
		pi[mi++] = gi, pi[mi++] = _i, pi[mi++] = hi, hi = e;
		var r = gi;
		e = _i;
		var i = 32 - F(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - F(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, gi = 1 << 32 - F(t) + i | n << i | r, _i = a + e;
		} else gi = 1 << a | n << i | r, _i = e;
	}
	function bi(e) {
		e.return !== null && (vi(e, 1), yi(e, 1, 0));
	}
	function xi(e) {
		for (; e === di;) di = li[--ui], li[ui] = null, fi = li[--ui], li[ui] = null;
		for (; e === hi;) hi = pi[--mi], pi[mi] = null, _i = pi[--mi], pi[mi] = null, gi = pi[--mi], pi[mi] = null;
	}
	function Si(e, t) {
		pi[mi++] = gi, pi[mi++] = _i, pi[mi++] = hi, gi = t.id, _i = t.overflow, hi = e;
	}
	var Ci = null, wi = null, Ti = !1, Ei = null, Di = !1, Oi = Error(i(519));
	function ki(e) {
		throw Fi(ci(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Oi;
	}
	function Ai(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[at] = e, t[ot] = r, n) {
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
				$("invalid", t), It(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), W(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || jd(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = qt), t = !0) : t = !1, t || ki(e, !0);
	}
	function ji(e) {
		for (Ci = e.return; Ci;) switch (Ci.tag) {
			case 5:
			case 31:
			case 13:
				Di = !1;
				return;
			case 27:
			case 3:
				Di = !0;
				return;
			default: Ci = Ci.return;
		}
	}
	function Mi(e) {
		if (e !== Ci) return !1;
		if (!Ti) return ji(e), Ti = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ud(e.type, e.memoizedProps)), n = !n), n && wi && ki(e), ji(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			wi = uf(e);
		} else t === 27 ? (t = wi, Zd(e.type) ? (e = lf, lf = null, wi = e) : wi = t) : wi = Ci ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Ni() {
		wi = Ci = null, Ti = !1;
	}
	function Pi() {
		var e = Ei;
		return e !== null && (Yl === null ? Yl = e : Yl.push.apply(Yl, e), Ei = null), e;
	}
	function Fi(e) {
		Ei === null ? Ei = [e] : Ei.push(e);
	}
	var Ii = ce(null), Li = null, Ri = null;
	function zi(e, t, n) {
		le(Ii, t._currentValue), t._currentValue = n;
	}
	function Bi(e) {
		e._currentValue = Ii.current, N(Ii);
	}
	function Vi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Hi(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Vi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Vi(s, n, e), s = null;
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
	function Ui(e, t, n, r) {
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
					fr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === pe.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && Hi(t, e, n, r), t.flags |= 262144;
	}
	function Wi(e) {
		for (e = e.firstContext; e !== null;) {
			if (!fr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Gi(e) {
		Li = e, Ri = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Ki(e) {
		return Ji(Li, e);
	}
	function qi(e, t) {
		return Li === null && Gi(e), Ji(e, t);
	}
	function Ji(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Ri === null) {
			if (e === null) throw Error(i(308));
			Ri = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Ri = Ri.next = t;
		return n;
	}
	var Yi = typeof AbortController < "u" ? AbortController : function() {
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
	}, Xi = t.unstable_scheduleCallback, Zi = t.unstable_NormalPriority, Qi = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function $i() {
		return {
			controller: new Yi(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ea(e) {
		e.refCount--, e.refCount === 0 && Xi(Zi, function() {
			e.controller.abort();
		});
	}
	var ta = null, na = 0, ra = 0, ia = null;
	function aa(e, t) {
		if (ta === null) {
			var n = ta = [];
			na = 0, ra = ud(), ia = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return na++, t.then(oa, oa), t;
	}
	function oa() {
		if (--na === 0 && ta !== null) {
			ia !== null && (ia.status = "fulfilled");
			var e = ta;
			ta = null, ra = 0, ia = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function sa(e, t) {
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
	var ca = j.S;
	j.S = function(e, t) {
		Ql = ke(), typeof t == "object" && t && typeof t.then == "function" && aa(e, t), ca !== null && ca(e, t);
	};
	var la = ce(null);
	function ua() {
		var e = la.current;
		return e === null ? Nl.pooledCache : e;
	}
	function da(e, t) {
		t === null ? le(la, la.current) : le(la, t.pool);
	}
	function fa() {
		var e = ua();
		return e === null ? null : {
			parent: Qi._currentValue,
			pool: e
		};
	}
	var pa = Error(i(460)), ma = Error(i(474)), ha = Error(i(542)), ga = { then: function() {} };
	function _a(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function va(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(qt, qt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Sa(e), e;
			default:
				if (typeof t.status == "string") t.then(qt, qt);
				else {
					if (e = Nl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Sa(e), e;
				}
				throw ba = t, pa;
		}
	}
	function ya(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ba = e, pa) : e;
		}
	}
	var ba = null;
	function xa() {
		if (ba === null) throw Error(i(459));
		var e = ba;
		return ba = null, e;
	}
	function Sa(e) {
		if (e === pa || e === ha) throw Error(i(483));
	}
	var Ca = null, wa = 0;
	function Ta(e) {
		var t = wa;
		return wa += 1, Ca === null && (Ca = []), va(Ca, e, t);
	}
	function Ea(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Da(e, t) {
		throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Y(e) {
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
			return e = ei(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ii(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === O && ya(i) === t.type) ? (t = a(t, n.props), Ea(t, n), t.return = e, t) : (t = ni(n.type, n.key, n.props, null, e.mode, r), Ea(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = oi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ri(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ii("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = ni(t.type, t.key, t.props, null, e.mode, n), Ea(n, t), n.return = e, n;
					case v: return t = oi(t, e.mode, n), t.return = e, t;
					case O: return t = ya(t), f(e, t, n);
				}
				if (ie(t) || A(t)) return t = ri(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Ta(t), n);
				if (t.$$typeof === C) return f(e, qi(e, t), n);
				Da(e, t);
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
					case O: return n = ya(n), p(e, t, n, r);
				}
				if (ie(n) || A(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Ta(n), r);
				if (n.$$typeof === C) return p(e, t, qi(e, n), r);
				Da(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case O: return r = ya(r), m(e, t, n, r, i);
				}
				if (ie(r) || A(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Ta(r), i);
				if (r.$$typeof === C) return m(e, t, n, qi(t, r), i);
				Da(t, r);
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
			if (h === s.length) return n(i, d), Ti && vi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Ti && vi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Ti && vi(i, h), l;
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
			if (v.done) return n(a, h), Ti && vi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Ti && vi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Ti && vi(a, g), u;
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
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === O && ya(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ea(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === y ? (c = ri(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ni(o.type, o.key, o.props, null, e.mode, c), Ea(c, o), c.return = e, e = c);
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
							c = oi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case O: return o = ya(o), b(e, r, o, c);
				}
				if (ie(o)) return h(e, r, o, c);
				if (A(o)) {
					if (l = A(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, Ta(o), c);
				if (o.$$typeof === C) return b(e, r, qi(e, o), c);
				Da(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = ii(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				wa = 0;
				var i = b(e, t, n, r);
				return Ca = null, i;
			} catch (t) {
				if (t === pa || t === ha) throw t;
				var a = Qr(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Oa = Y(!0), ka = Y(!1), Aa = !1;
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
		if (r = r.shared, Ml & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Yr(e), Jr(e, null, n), t;
		}
		return Gr(e, r, t, n), Yr(e);
	}
	function Fa(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, z(e, n);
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
			var e = ia;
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
				if (p ? (Fl & f) === f : (r & f) === f) {
					f !== 0 && f === ra && (La = !0), u !== null && (u = u.next = {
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
		e = Vl, le(Ua, e), le(Ha, t), Vl = e | t.baseLanes;
	}
	function Ga() {
		le(Ua, Vl), le(Ha, Ha.current);
	}
	function Ka() {
		Vl = Ua.current, N(Ha), N(Ua);
	}
	var qa = ce(null), Ja = null;
	function X(e) {
		var t = e.alternate;
		le($a, $a.current & 1), le(qa, e), Ja === null && (t === null || Ha.current !== null || t.memoizedState !== null) && (Ja = e);
	}
	function Ya(e) {
		le($a, $a.current), le(qa, e), Ja === null && (Ja = e);
	}
	function Xa(e) {
		e.tag === 22 ? (le($a, $a.current), le(qa, e), Ja === null && (Ja = e)) : Za(e);
	}
	function Za() {
		le($a, $a.current), le(qa, qa.current);
	}
	function Qa(e) {
		N(qa), Ja === e && (Ja = null), N($a);
	}
	var $a = ce(0);
	function eo(e) {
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
	var to = 0, Z = null, no = null, ro = null, io = !1, ao = !1, oo = !1, so = 0, co = 0, lo = null, uo = 0;
	function fo() {
		throw Error(i(321));
	}
	function po(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!fr(e[n], t[n])) return !1;
		return !0;
	}
	function mo(e, t, n, r, i, a) {
		return to = a, Z = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? As : js, oo = !1, a = n(r, i), oo = !1, ao && (a = go(t, n, r, i)), ho(e), a;
	}
	function ho(e) {
		j.H = ks;
		var t = no !== null && no.next !== null;
		if (to = 0, ro = no = Z = null, io = !1, co = 0, lo = null, t) throw Error(i(300));
		e === null || Js || (e = e.dependencies, e !== null && Wi(e) && (Js = !0));
	}
	function go(e, t, n, r) {
		Z = e;
		var a = 0;
		do {
			if (ao && (lo = null), co = 0, ao = !1, 25 <= a) throw Error(i(301));
			if (a += 1, ro = no = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = Ms, o = t(n, r);
		} while (ao);
		return o;
	}
	function _o() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? wo(t) : t, e = e.useState()[0], (no === null ? null : no.memoizedState) !== e && (Z.flags |= 1024), t;
	}
	function vo() {
		var e = so !== 0;
		return so = 0, e;
	}
	function yo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function bo(e) {
		if (io) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			io = !1;
		}
		to = 0, ro = no = Z = null, ao = !1, co = so = 0, lo = null;
	}
	function xo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return ro === null ? Z.memoizedState = ro = e : ro = ro.next = e, ro;
	}
	function So() {
		if (no === null) {
			var e = Z.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = no.next;
		var t = ro === null ? Z.memoizedState : ro.next;
		if (t !== null) ro = t, no = e;
		else {
			if (e === null) throw Z.alternate === null ? Error(i(467)) : Error(i(310));
			no = e, e = {
				memoizedState: no.memoizedState,
				baseState: no.baseState,
				baseQueue: no.baseQueue,
				queue: no.queue,
				next: null
			}, ro === null ? Z.memoizedState = ro = e : ro = ro.next = e;
		}
		return ro;
	}
	function Co() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function wo(e) {
		var t = co;
		return co += 1, lo === null && (lo = []), e = va(lo, e, t), t = Z, (ro === null ? t.memoizedState : ro.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? As : js), e;
	}
	function To(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return wo(e);
			if (e.$$typeof === C) return Ki(e);
		}
		throw Error(i(438, String(e)));
	}
	function Eo(e) {
		var t = null, n = Z.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = Z.alternate;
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
		}, n === null && (n = Co(), Z.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = te;
		return t.index++, n;
	}
	function Do(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Oo(e) {
		return ko(So(), no, e);
	}
	function ko(e, t, n) {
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
				if (f === u.lane ? (to & f) === f : (Fl & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ra && (d = !0);
					else if ((to & p) === p) {
						u = u.next, p === ra && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, Z.lanes |= p, Ul |= p;
					f = u.action, oo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, Z.lanes |= f, Ul |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !fr(o, e.memoizedState) && (Js = !0, d && (n = ia, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Ao(e) {
		var t = So(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			fr(o, t.memoizedState) || (Js = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function jo(e, t, n) {
		var r = Z, a = So(), o = Ti;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !fr((no || a).memoizedState, n);
		if (s && (a.memoizedState = n, Js = !0), a = a.queue, ts(Po.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || ro !== null && ro.memoizedState.tag & 1) {
			if (r.flags |= 2048, Xo(9, { destroy: void 0 }, No.bind(null, r, a, n, t), null), Nl === null) throw Error(i(349));
			o || to & 127 || Mo(r, t, n);
		}
		return n;
	}
	function Mo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = Z.updateQueue, t === null ? (t = Co(), Z.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function No(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Fo(t) && Io(e);
	}
	function Po(e, t, n) {
		return n(function() {
			Fo(t) && Io(e);
		});
	}
	function Fo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !fr(e, n);
		} catch {
			return !0;
		}
	}
	function Io(e) {
		var t = qr(e, 2);
		t !== null && pu(t, e, 2);
	}
	function Lo(e) {
		var t = xo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), oo) {
				Be(!0);
				try {
					n();
				} finally {
					Be(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Do,
			lastRenderedState: e
		}, t;
	}
	function Ro(e, t, n, r) {
		return e.baseState = n, ko(e, no, typeof r == "function" ? r : Do);
	}
	function zo(e, t, n, r, a) {
		if (Es(e)) throw Error(i(485));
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
			j.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Bo(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Bo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), Q(e, t, s);
			} catch (n) {
				Ho(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), Q(e, t, a);
		} catch (n) {
			Ho(e, t, n);
		}
	}
	function Q(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Vo(e, t, n);
		}, function(n) {
			return Ho(e, t, n);
		}) : Vo(e, t, n);
	}
	function Vo(e, t, n) {
		t.status = "fulfilled", t.value = n, Uo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Bo(e, n)));
	}
	function Ho(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Uo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Uo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Wo(e, t) {
		return t;
	}
	function Go(e, t) {
		if (Ti) {
			var n = Nl.formState;
			if (n !== null) {
				a: {
					var r = Z;
					if (Ti) {
						if (wi) {
							b: {
								for (var i = wi, a = Di; i.nodeType !== 8;) {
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
						ki(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = xo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Wo,
			lastRenderedState: t
		}, n.queue = r, n = Cs.bind(null, Z, r), r.dispatch = n, r = Lo(!1), a = Ts.bind(null, Z, !1, r.queue), r = xo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = zo.bind(null, Z, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Ko(e) {
		return qo(So(), no, e);
	}
	function qo(e, t, n) {
		if (t = ko(e, t, Wo)[0], e = Oo(Do)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = wo(t);
		} catch (e) {
			throw e === pa ? ha : e;
		}
		else r = t;
		t = So();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (Z.flags |= 2048, Xo(9, { destroy: void 0 }, Jo.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Jo(e, t) {
		e.action = t;
	}
	function Yo(e) {
		var t = So(), n = no;
		if (n !== null) return qo(t, n, e);
		So(), t = t.memoizedState, n = So();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Xo(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = Z.updateQueue, t === null && (t = Co(), Z.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Zo() {
		return So().memoizedState;
	}
	function Qo(e, t, n, r) {
		var i = xo();
		Z.flags |= e, i.memoizedState = Xo(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function $o(e, t, n, r) {
		var i = So();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		no !== null && r !== null && po(r, no.memoizedState.deps) ? i.memoizedState = Xo(t, a, n, r) : (Z.flags |= e, i.memoizedState = Xo(1 | t, a, n, r));
	}
	function es(e, t) {
		Qo(8390656, 8, e, t);
	}
	function ts(e, t) {
		$o(2048, 8, e, t);
	}
	function ns(e) {
		Z.flags |= 4;
		var t = Z.updateQueue;
		if (t === null) t = Co(), Z.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function rs(e) {
		var t = So().memoizedState;
		return ns({
			ref: t,
			nextImpl: e
		}), function() {
			if (Ml & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function is(e, t) {
		return $o(4, 2, e, t);
	}
	function as(e, t) {
		return $o(4, 4, e, t);
	}
	function os(e, t) {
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
	function ss(e, t, n) {
		n = n == null ? null : n.concat([e]), $o(4, 4, os.bind(null, t, e), n);
	}
	function cs() {}
	function ls(e, t) {
		var n = So();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && po(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function us(e, t) {
		var n = So();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && po(t, r[1])) return r[0];
		if (r = e(), oo) {
			Be(!0);
			try {
				e();
			} finally {
				Be(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function ds(e, t, n) {
		return n === void 0 || to & 1073741824 && !(Fl & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = fu(), Z.lanes |= e, Ul |= e, n);
	}
	function fs(e, t, n, r) {
		return fr(n, t) ? n : Ha.current === null ? !(to & 42) || to & 1073741824 && !(Fl & 261930) ? (Js = !0, e.memoizedState = n) : (e = fu(), Z.lanes |= e, Ul |= e, t) : (e = ds(e, n, r), fr(e, t) || (Js = !0), e);
	}
	function ps(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		j.T = s, Ts(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? ws(e, t, sa(c, r), du(e)) : ws(e, t, r, du(e));
		} catch (n) {
			ws(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, du());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function ms() {}
	function hs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = gs(e).queue;
		ps(e, a, t, ae, n === null ? ms : function() {
			return _s(e), n(r);
		});
	}
	function gs(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ae,
			baseState: ae,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Do,
				lastRenderedState: ae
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
				lastRenderedReducer: Do,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function _s(e) {
		var t = gs(e);
		t.next === null && (t = e.alternate.memoizedState), ws(e, t.next.queue, {}, du());
	}
	function vs() {
		return Ki(Qf);
	}
	function ys() {
		return So().memoizedState;
	}
	function bs() {
		return So().memoizedState;
	}
	function xs(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = du();
					e = Na(n);
					var r = Pa(t, e, n);
					r !== null && (pu(r, t, n), Fa(r, t, n)), t = { cache: $i() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ss(e, t, n) {
		var r = du();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Es(e) ? Ds(t, n) : (n = Kr(e, t, n, r), n !== null && (pu(n, e, r), Os(n, t, r)));
	}
	function Cs(e, t, n) {
		ws(e, t, n, du());
	}
	function ws(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Es(e)) Ds(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, fr(s, o)) return Gr(e, t, i, 0), Nl === null && Wr(), !1;
			} catch {}
			if (n = Kr(e, t, i, r), n !== null) return pu(n, e, r), Os(n, t, r), !0;
		}
		return !1;
	}
	function Ts(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: ud(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Es(e)) {
			if (t) throw Error(i(479));
		} else t = Kr(e, n, r, 2), t !== null && pu(t, e, 2);
	}
	function Es(e) {
		var t = e.alternate;
		return e === Z || t !== null && t === Z;
	}
	function Ds(e, t) {
		ao = io = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Os(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, z(e, n);
		}
	}
	var ks = {
		readContext: Ki,
		use: To,
		useCallback: fo,
		useContext: fo,
		useEffect: fo,
		useImperativeHandle: fo,
		useLayoutEffect: fo,
		useInsertionEffect: fo,
		useMemo: fo,
		useReducer: fo,
		useRef: fo,
		useState: fo,
		useDebugValue: fo,
		useDeferredValue: fo,
		useTransition: fo,
		useSyncExternalStore: fo,
		useId: fo,
		useHostTransitionStatus: fo,
		useFormState: fo,
		useActionState: fo,
		useOptimistic: fo,
		useMemoCache: fo,
		useCacheRefresh: fo
	};
	ks.useEffectEvent = fo;
	var As = {
		readContext: Ki,
		use: To,
		useCallback: function(e, t) {
			return xo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ki,
		useEffect: es,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Qo(4194308, 4, os.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Qo(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Qo(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = xo();
			t = t === void 0 ? null : t;
			var r = e();
			if (oo) {
				Be(!0);
				try {
					e();
				} finally {
					Be(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = xo();
			if (n !== void 0) {
				var i = n(t);
				if (oo) {
					Be(!0);
					try {
						n(t);
					} finally {
						Be(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ss.bind(null, Z, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = xo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Lo(e);
			var t = e.queue, n = Cs.bind(null, Z, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: cs,
		useDeferredValue: function(e, t) {
			return ds(xo(), e, t);
		},
		useTransition: function() {
			var e = Lo(!1);
			return e = ps.bind(null, Z, e.queue, !0, !1), xo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = Z, a = xo();
			if (Ti) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Nl === null) throw Error(i(349));
				Fl & 127 || Mo(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, es(Po.bind(null, r, o, e), [e]), r.flags |= 2048, Xo(9, { destroy: void 0 }, No.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = xo(), t = Nl.identifierPrefix;
			if (Ti) {
				var n = _i, r = gi;
				n = (r & ~(1 << 32 - F(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = so++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = uo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: vs,
		useFormState: Go,
		useActionState: Go,
		useOptimistic: function(e) {
			var t = xo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ts.bind(null, Z, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Eo,
		useCacheRefresh: function() {
			return xo().memoizedState = xs.bind(null, Z);
		},
		useEffectEvent: function(e) {
			var t = xo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Ml & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, js = {
		readContext: Ki,
		use: To,
		useCallback: ls,
		useContext: Ki,
		useEffect: ts,
		useImperativeHandle: ss,
		useInsertionEffect: is,
		useLayoutEffect: as,
		useMemo: us,
		useReducer: Oo,
		useRef: Zo,
		useState: function() {
			return Oo(Do);
		},
		useDebugValue: cs,
		useDeferredValue: function(e, t) {
			return fs(So(), no.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Oo(Do)[0], t = So().memoizedState;
			return [typeof e == "boolean" ? e : wo(e), t];
		},
		useSyncExternalStore: jo,
		useId: ys,
		useHostTransitionStatus: vs,
		useFormState: Ko,
		useActionState: Ko,
		useOptimistic: function(e, t) {
			return Ro(So(), no, e, t);
		},
		useMemoCache: Eo,
		useCacheRefresh: bs
	};
	js.useEffectEvent = rs;
	var Ms = {
		readContext: Ki,
		use: To,
		useCallback: ls,
		useContext: Ki,
		useEffect: ts,
		useImperativeHandle: ss,
		useInsertionEffect: is,
		useLayoutEffect: as,
		useMemo: us,
		useReducer: Ao,
		useRef: Zo,
		useState: function() {
			return Ao(Do);
		},
		useDebugValue: cs,
		useDeferredValue: function(e, t) {
			var n = So();
			return no === null ? ds(n, e, t) : fs(n, no.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Ao(Do)[0], t = So().memoizedState;
			return [typeof e == "boolean" ? e : wo(e), t];
		},
		useSyncExternalStore: jo,
		useId: ys,
		useHostTransitionStatus: vs,
		useFormState: Yo,
		useActionState: Yo,
		useOptimistic: function(e, t) {
			var n = So();
			return no === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ro(n, no, e, t);
		},
		useMemoCache: Eo,
		useCacheRefresh: bs
	};
	Ms.useEffectEvent = rs;
	function Ns(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Ps = {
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
	function Fs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !pr(n, r) || !pr(i, a) : !0;
	}
	function Is(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ps.enqueueReplaceState(t, t.state, null);
	}
	function Ls(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Rs(e) {
		Br(e);
	}
	function zs(e) {
		console.error(e);
	}
	function Bs(e) {
		Br(e);
	}
	function Vs(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Hs(e, t, n) {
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
	function Us(e, t, n) {
		return n = Na(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Vs(e, t);
		}, n;
	}
	function Ws(e) {
		return e = Na(e), e.tag = 3, e;
	}
	function Gs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Hs(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Hs(t, n, r), typeof i != "function" && (tu === null ? tu = new Set([this]) : tu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Ks(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Ui(t, n, a, !0), n = qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return Ja === null ? Tu() : n.alternate === null && Hl === 0 && (Hl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ga ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Wu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ga ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Wu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Wu(e, r, a), Tu(), !1;
		}
		if (Ti) return t = qa.current, t === null ? (r !== Oi && (t = Error(i(423), { cause: r }), Fi(ci(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ci(r, n), a = Us(e.stateNode, r, a), Ia(e, a), Hl !== 4 && (Hl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Oi && (e = Error(i(422), { cause: r }), Fi(ci(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ci(o, n), Jl === null ? Jl = [o] : Jl.push(o), Hl !== 4 && (Hl = 2), t === null) return !0;
		r = ci(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Us(n.stateNode, r, e), Ia(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (tu === null || !tu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Ws(a), Gs(a, e, n, r), Ia(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var qs = Error(i(461)), Js = !1;
	function Ys(e, t, n, r) {
		t.child = e === null ? ka(t, null, n, r) : Oa(t, e.child, n, r);
	}
	function Xs(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Gi(t), r = mo(e, t, n, o, a, i), s = vo(), e !== null && !Js ? (yo(e, t, i), bc(e, t, i)) : (Ti && s && bi(t), t.flags |= 1, Ys(e, t, r, i), t.child);
	}
	function Zs(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !$r(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Qs(e, t, a, r, i)) : (e = ni(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !xc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? pr : n, n(o, r) && e.ref === t.ref) return bc(e, t, i);
		}
		return t.flags |= 1, e = ei(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Qs(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (pr(a, r) && e.ref === t.ref) if (Js = !1, t.pendingProps = r = a, xc(e, i)) e.flags & 131072 && (Js = !0);
			else return t.lanes = e.lanes, bc(e, t, i);
		}
		return oc(e, t, n, r, i);
	}
	function $s(e, t, n, r) {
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
				return tc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && da(t, a === null ? null : a.cachePool), a === null ? Ga() : Wa(t, a), Xa(t);
			else return r = t.lanes = 536870912, tc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && da(t, null), Ga(), Za(t)) : (da(t, a.cachePool), Wa(t, a), Za(t), t.memoizedState = null);
		return Ys(e, t, i, n), t.child;
	}
	function ec(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function tc(e, t, n, r, i) {
		var a = ua();
		return a = a === null ? null : {
			parent: Qi._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && da(t, null), Ga(), Xa(t), e !== null && Ui(e, t, r, !0), t.childLanes = i, null;
	}
	function nc(e, t) {
		return t = hc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function rc(e, t, n) {
		return Oa(t, e.child, null, n), e = nc(t, t.pendingProps), e.flags |= 2, Qa(t), t.memoizedState = null, e;
	}
	function ic(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (Ti) {
				if (r.mode === "hidden") return e = nc(t, r), t.lanes = 536870912, ec(null, e);
				if (Ya(t), (e = wi) ? (e = rf(e, Di), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hi === null ? null : {
						id: gi,
						overflow: _i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ai(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw ki(t);
				return t.lanes = 536870912, null;
			}
			return nc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Ya(t), a) if (t.flags & 256) t.flags &= -257, t = rc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (Js || Ui(e, t, n, !1), a = (n & e.childLanes) !== 0, Js || a) {
				if (r = Nl, r !== null && (s = $e(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, qr(e, s), pu(r, e, s), qs;
				Tu(), t = rc(e, t, n);
			} else e = o.treeContext, wi = cf(s.nextSibling), Ci = t, Ti = !0, Ei = null, Di = !1, e !== null && Si(t, e), t = nc(t, r), t.flags |= 4096;
			return t;
		}
		return e = ei(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function ac(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function oc(e, t, n, r, i) {
		return Gi(t), n = mo(e, t, n, r, void 0, i), r = vo(), e !== null && !Js ? (yo(e, t, i), bc(e, t, i)) : (Ti && r && bi(t), t.flags |= 1, Ys(e, t, n, i), t.child);
	}
	function sc(e, t, n, r, i, a) {
		return Gi(t), t.updateQueue = null, n = go(t, r, n, i), ho(e), r = vo(), e !== null && !Js ? (yo(e, t, a), bc(e, t, a)) : (Ti && r && bi(t), t.flags |= 1, Ys(e, t, n, a), t.child);
	}
	function cc(e, t, n, r, i) {
		if (Gi(t), t.stateNode === null) {
			var a = Xr, o = n.contextType;
			typeof o == "object" && o && (a = Ki(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ps, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ja(t), o = n.contextType, a.context = typeof o == "object" && o ? Ki(o) : Xr, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Ns(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Ps.enqueueReplaceState(a, a.state, null), za(t, r, a, i), Ra(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ls(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Xr, typeof u == "object" && u && (o = Ki(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Is(t, a, r, o), Aa = !1;
			var f = t.memoizedState;
			a.state = f, za(t, r, a, i), Ra(), l = t.memoizedState, s || f !== l || Aa ? (typeof d == "function" && (Ns(t, n, d, r), l = t.memoizedState), (c = Aa || Fs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ma(e, t), o = t.memoizedProps, u = Ls(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Xr, typeof l == "object" && l && (c = Ki(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Is(t, a, r, c), Aa = !1, f = t.memoizedState, a.state = f, za(t, r, a, i), Ra();
			var p = t.memoizedState;
			o !== d || f !== p || Aa || e !== null && e.dependencies !== null && Wi(e.dependencies) ? (typeof s == "function" && (Ns(t, n, s, r), p = t.memoizedState), (u = Aa || Fs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Wi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, ac(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Oa(t, e.child, null, i), t.child = Oa(t, null, n, i)) : Ys(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = bc(e, t, i), e;
	}
	function lc(e, t, n, r) {
		return Ni(), t.flags |= 256, Ys(e, t, n, r), t.child;
	}
	var uc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function dc(e) {
		return {
			baseLanes: e,
			cachePool: fa()
		};
	}
	function fc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Kl), e;
	}
	function pc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : ($a.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (Ti) {
				if (a ? X(t) : Za(t), (e = wi) ? (e = rf(e, Di), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: hi === null ? null : {
						id: gi,
						overflow: _i
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ai(e), n.return = t, t.child = n, Ci = t, wi = null)) : e = null, e === null) throw ki(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (Za(t), a = t.mode, c = hc({
				mode: "hidden",
				children: c
			}, a), r = ri(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = dc(n), r.childLanes = fc(e, s, n), t.memoizedState = uc, ec(null, r)) : (X(t), mc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (X(t), t.flags &= -257, t = gc(e, t, n)) : t.memoizedState === null ? (Za(t), c = r.fallback, a = t.mode, r = hc({
				mode: "visible",
				children: r.children
			}, a), c = ri(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Oa(t, e.child, null, n), r = t.child, r.memoizedState = dc(n), r.childLanes = fc(e, s, n), t.memoizedState = uc, t = ec(null, r)) : (Za(t), t.child = e.child, t.flags |= 128, t = null);
			else if (X(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Fi({
					value: r,
					source: null,
					stack: null
				}), t = gc(e, t, n);
			} else if (Js || Ui(e, t, n, !1), s = (n & e.childLanes) !== 0, Js || s) {
				if (s = Nl, s !== null && (r = $e(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, qr(e, r), pu(s, e, r), qs;
				af(c) || Tu(), t = gc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, wi = cf(c.nextSibling), Ci = t, Ti = !0, Ei = null, Di = !1, e !== null && Si(t, e), t = mc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (Za(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ei(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ri(c, a, n, null), c.flags |= 2) : c = ei(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, ec(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = dc(n) : (a = c.cachePool, a === null ? a = fa() : (l = Qi._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = fc(e, s, n), t.memoizedState = uc, ec(e.child, r)) : (X(t), n = e.child, e = n.sibling, n = ei(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function mc(e, t) {
		return t = hc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function hc(e, t) {
		return e = Qr(22, e, null, t), e.lanes = 0, e;
	}
	function gc(e, t, n) {
		return Oa(t, e.child, null, n), e = mc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function _c(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Vi(e.return, t, n);
	}
	function vc(e, t, n, r, i, a) {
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
	function yc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = $a.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, le($a, o), Ys(e, t, r, n), r = Ti ? fi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && _c(e, n, t);
			else if (e.tag === 19) _c(e, n, t);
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
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && eo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), vc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && eo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				vc(t, !0, n, null, a, r);
				break;
			case "together":
				vc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function bc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Ul |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (Ui(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ei(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ei(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function xc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Wi(e))) : !0;
	}
	function Sc(e, t, n) {
		switch (t.tag) {
			case 3:
				me(t, t.stateNode.containerInfo), zi(t, Qi, e.memoizedState.cache), Ni();
				break;
			case 27:
			case 5:
				ge(t);
				break;
			case 4:
				me(t, t.stateNode.containerInfo);
				break;
			case 10:
				zi(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Ya(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (X(t), e = bc(e, t, n), e === null ? null : e.sibling) : pc(e, t, n) : (X(t), t.flags |= 128, null);
				X(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (Ui(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return yc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), le($a, $a.current), r) break;
				return null;
			case 22: return t.lanes = 0, $s(e, t, n, t.pendingProps);
			case 24: zi(t, Qi, e.memoizedState.cache);
		}
		return bc(e, t, n);
	}
	function Cc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) Js = !0;
		else {
			if (!xc(e, n) && !(t.flags & 128)) return Js = !1, Sc(e, t, n);
			Js = !!(e.flags & 131072);
		}
		else Js = !1, Ti && t.flags & 1048576 && yi(t, fi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = ya(t.elementType), t.type = e, typeof e == "function") $r(e) ? (r = Ls(e, r), t.tag = 1, t = cc(null, t, e, r, n)) : (t.tag = 0, t = oc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === w) {
								t.tag = 11, t = Xs(null, t, e, r, n);
								break a;
							} else if (a === D) {
								t.tag = 14, t = Zs(null, t, e, r, n);
								break a;
							}
						}
						throw t = re(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return oc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Ls(r, t.pendingProps), cc(e, t, r, a, n);
			case 3:
				a: {
					if (me(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ma(e, t), za(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, zi(t, Qi, r), r !== o.cache && Hi(t, [Qi], n, !0), Ra(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = lc(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = ci(Error(i(424)), t), Fi(a), t = lc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (wi = cf(e.firstChild), Ci = t, Ti = !0, Ei = null, Di = !0, n = ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Ni(), r === a) {
							t = bc(e, t, n);
							break a;
						}
						Ys(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return ac(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Ti || (n = t.type, e = t.pendingProps, r = Bd(fe.current).createElement(n), r[at] = t, r[ot] = e, Pd(r, n, e), _t(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ge(t), e === null && Ti && (r = t.stateNode = ff(t.type, t.pendingProps, fe.current), Ci = t, Di = !0, a = wi, Zd(t.type) ? (lf = a, wi = cf(r.firstChild)) : wi = a), Ys(e, t, t.pendingProps.children, n), ac(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Ti && ((a = r = wi) && (r = tf(r, t.type, t.pendingProps, Di), r === null ? a = !1 : (t.stateNode = r, Ci = t, wi = cf(r.firstChild), Di = !1, a = !0)), a || ki(t)), ge(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(a, o) ? r = null : s !== null && Ud(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = mo(e, t, _o, null, null, n), Qf._currentValue = a), ac(e, t), Ys(e, t, r, n), t.child;
			case 6: return e === null && Ti && ((e = n = wi) && (n = nf(n, t.pendingProps, Di), n === null ? e = !1 : (t.stateNode = n, Ci = t, wi = null, e = !0)), e || ki(t)), null;
			case 13: return pc(e, t, n);
			case 4: return me(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Oa(t, null, r, n) : Ys(e, t, r, n), t.child;
			case 11: return Xs(e, t, t.type, t.pendingProps, n);
			case 7: return Ys(e, t, t.pendingProps, n), t.child;
			case 8: return Ys(e, t, t.pendingProps.children, n), t.child;
			case 12: return Ys(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, zi(t, t.type, r.value), Ys(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Gi(t), a = Ki(a), r = r(a), t.flags |= 1, Ys(e, t, r, n), t.child;
			case 14: return Zs(e, t, t.type, t.pendingProps, n);
			case 15: return Qs(e, t, t.type, t.pendingProps, n);
			case 19: return yc(e, t, n);
			case 31: return ic(e, t, n);
			case 22: return $s(e, t, n, t.pendingProps);
			case 24: return Gi(t), r = Ki(Qi), e === null ? (a = ua(), a === null && (a = Nl, o = $i(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, ja(t), zi(t, Qi, a)) : ((e.lanes & n) !== 0 && (Ma(e, t), za(t, null, null, n), Ra()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, zi(t, Qi, r), r !== a.cache && Hi(t, [Qi], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), zi(t, Qi, r))), Ys(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function wc(e) {
		e.flags |= 4;
	}
	function Tc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Su()) e.flags |= 8192;
			else throw ba = ga, ma;
		} else e.flags &= -16777217;
	}
	function Ec(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (Su()) e.flags |= 8192;
		else throw ba = ga, ma;
	}
	function Dc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : R(), e.lanes |= t, ql |= t);
	}
	function Oc(e, t) {
		if (!Ti) switch (e.tailMode) {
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
	function kc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Ac(e, t, n) {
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
			case 14: return kc(t), null;
			case 1: return kc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Bi(Qi), he(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Mi(t) ? wc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Pi())), kc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (wc(t), o === null ? (kc(t), Tc(t, a, null, r, n)) : (kc(t), Ec(t, o))) : o ? o === e.memoizedState ? (kc(t), t.flags &= -16777217) : (wc(t), kc(t), Ec(t, o)) : (e = e.memoizedProps, e !== r && wc(t), kc(t), Tc(t, a, e, r, n)), null;
			case 27:
				if (_e(t), n = fe.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && wc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return kc(t), null;
					}
					e = ue.current, Mi(t) ? Ai(t, e) : (e = ff(a, r, n), t.stateNode = e, wc(t));
				}
				return kc(t), null;
			case 5:
				if (_e(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && wc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return kc(t), null;
					}
					if (o = ue.current, Mi(t)) Ai(t, o);
					else {
						var s = Bd(fe.current);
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
						o[at] = t, o[ot] = r;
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
						r && wc(t);
					}
				}
				return kc(t), Tc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && wc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = fe.current, Mi(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ci, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[at] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || jd(e.nodeValue, n)), e || ki(t, !0);
					} else e = Bd(e).createTextNode(r), e[at] = t, t.stateNode = e;
				}
				return kc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Mi(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[at] = t;
						} else Ni(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						kc(t), e = !1;
					} else n = Pi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Qa(t), t) : (Qa(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return kc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Mi(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[at] = t;
						} else Ni(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						kc(t), a = !1;
					} else a = Pi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Qa(t), t) : (Qa(t), null);
				}
				return Qa(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Dc(t, t.updateQueue), kc(t), null);
			case 4: return he(), e === null && xd(t.stateNode.containerInfo), kc(t), null;
			case 10: return Bi(t.type), kc(t), null;
			case 19:
				if (N($a), r = t.memoizedState, r === null) return kc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) Oc(r, !1);
				else {
					if (Hl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = eo(e), o !== null) {
							for (t.flags |= 128, Oc(r, !1), e = o.updateQueue, t.updateQueue = e, Dc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ti(n, e), n = n.sibling;
							return le($a, $a.current & 1 | 2), Ti && vi(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && ke() > $l && (t.flags |= 128, a = !0, Oc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = eo(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Dc(t, e), Oc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !Ti) return kc(t), null;
					} else 2 * ke() - r.renderingStartTime > $l && n !== 536870912 && (t.flags |= 128, a = !0, Oc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (kc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = ke(), e.sibling = null, n = $a.current, le($a, a ? n & 1 | 2 : n & 1), Ti && vi(t, r.treeForkCount), e);
			case 22:
			case 23: return Qa(t), Ka(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (kc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : kc(t), n = t.updateQueue, n !== null && Dc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && N(la), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Bi(Qi), kc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function jc(e, t) {
		switch (xi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Bi(Qi), he(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return _e(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Qa(t), t.alternate === null) throw Error(i(340));
					Ni();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Qa(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Ni();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return N($a), null;
			case 4: return he(), null;
			case 10: return Bi(t.type), null;
			case 22:
			case 23: return Qa(t), Ka(), e !== null && N(la), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Bi(Qi), null;
			case 25: return null;
			default: return null;
		}
	}
	function Mc(e, t) {
		switch (xi(t), t.tag) {
			case 3:
				Bi(Qi), he();
				break;
			case 26:
			case 27:
			case 5:
				_e(t);
				break;
			case 4:
				he();
				break;
			case 31:
				t.memoizedState !== null && Qa(t);
				break;
			case 13:
				Qa(t);
				break;
			case 19:
				N($a);
				break;
			case 10:
				Bi(t.type);
				break;
			case 22:
			case 23:
				Qa(t), Ka(), e !== null && N(la);
				break;
			case 24: Bi(Qi);
		}
	}
	function Nc(e, t) {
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
	function Pc(e, t, n) {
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
	function Fc(e) {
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
	function Ic(e, t, n) {
		n.props = Ls(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Uu(e, t, n);
		}
	}
	function Lc(e, t) {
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
	function Rc(e, t) {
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
	function zc(e) {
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
	function Bc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[ot] = t;
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	function Vc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Hc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Vc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Uc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = qt));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Uc(e, t, n), e = e.sibling; e !== null;) Uc(e, t, n), e = e.sibling;
	}
	function Wc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Wc(e, t, n), e = e.sibling; e !== null;) Wc(e, t, n), e = e.sibling;
	}
	function Gc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[at] = e, t[ot] = n;
		} catch (t) {
			Uu(e, e.return, t);
		}
	}
	var Kc = !1, qc = !1, Jc = !1, Yc = typeof WeakSet == "function" ? WeakSet : Set, Xc = null;
	function Zc(e, t) {
		if (e = e.containerInfo, Rd = sp, e = _r(e), vr(e)) {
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
		}, sp = !1, Xc = t; Xc !== null;) if (t = Xc, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, Xc = e;
		else for (; Xc !== null;) {
			switch (t = Xc, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Ls(n.type, a);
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
				e.return = t.return, Xc = e;
				break;
			}
			Xc = t.return;
		}
	}
	function Qc(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				pl(e, n), r & 4 && Nc(5, n);
				break;
			case 1:
				if (pl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Uu(n, n.return, e);
				}
				else {
					var i = Ls(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Uu(n, n.return, e);
					}
				}
				r & 64 && Fc(n), r & 512 && Lc(n, n.return);
				break;
			case 3:
				if (pl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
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
			case 27: t === null && r & 4 && Gc(n);
			case 26:
			case 5:
				pl(e, n), t === null && r & 4 && zc(n), r & 512 && Lc(n, n.return);
				break;
			case 12:
				pl(e, n);
				break;
			case 31:
				pl(e, n), r & 4 && il(e, n);
				break;
			case 13:
				pl(e, n), r & 4 && al(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = qu.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Kc, !r) {
					t = t !== null && t.memoizedState !== null || qc, i = Kc;
					var a = qc;
					Kc = r, (qc = t) && !a ? hl(e, n, (n.subtreeFlags & 8772) != 0) : pl(e, n), Kc = i, qc = a;
				}
				break;
			case 30: break;
			default: pl(e, n);
		}
	}
	function $c(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, $c(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ft(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var el = null, tl = !1;
	function nl(e, t, n) {
		for (n = n.child; n !== null;) rl(e, t, n), n = n.sibling;
	}
	function rl(e, t, n) {
		if (ze && typeof ze.onCommitFiberUnmount == "function") try {
			ze.onCommitFiberUnmount(Re, n);
		} catch {}
		switch (n.tag) {
			case 26:
				qc || Rc(n, t), nl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				qc || Rc(n, t);
				var r = el, i = tl;
				Zd(n.type) && (el = n.stateNode, tl = !1), nl(e, t, n), pf(n.stateNode), el = r, tl = i;
				break;
			case 5: qc || Rc(n, t);
			case 6:
				if (r = el, i = tl, el = null, nl(e, t, n), el = r, tl = i, el !== null) if (tl) try {
					(el.nodeType === 9 ? el.body : el.nodeName === "HTML" ? el.ownerDocument.body : el).removeChild(n.stateNode);
				} catch (e) {
					Uu(n, t, e);
				}
				else try {
					el.removeChild(n.stateNode);
				} catch (e) {
					Uu(n, t, e);
				}
				break;
			case 18:
				el !== null && (tl ? (e = el, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(el, n.stateNode));
				break;
			case 4:
				r = el, i = tl, el = n.stateNode.containerInfo, tl = !0, nl(e, t, n), el = r, tl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Pc(2, n, t), qc || Pc(4, n, t), nl(e, t, n);
				break;
			case 1:
				qc || (Rc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Ic(n, t, r)), nl(e, t, n);
				break;
			case 21:
				nl(e, t, n);
				break;
			case 22:
				qc = (r = qc) || n.memoizedState !== null, nl(e, t, n), qc = r;
				break;
			default: nl(e, t, n);
		}
	}
	function il(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Uu(t, t.return, e);
			}
		}
	}
	function al(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Uu(t, t.return, e);
		}
	}
	function ol(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new Yc()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Yc()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function sl(e, t) {
		var n = ol(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Ju.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function cl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							el = c.stateNode, tl = !1;
							break a;
						}
						break;
					case 5:
						el = c.stateNode, tl = !1;
						break a;
					case 3:
					case 4:
						el = c.stateNode.containerInfo, tl = !0;
						break a;
				}
				c = c.return;
			}
			if (el === null) throw Error(i(160));
			rl(o, s, a), el = null, tl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) ul(t, e), t = t.sibling;
	}
	var ll = null;
	function ul(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				cl(t, e), dl(e), r & 4 && (Pc(3, e, e.return), Nc(3, e), Pc(5, e, e.return));
				break;
			case 1:
				cl(t, e), dl(e), r & 512 && (qc || n === null || Rc(n, n.return)), r & 64 && Kc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = ll;
				if (cl(t, e), dl(e), r & 512 && (qc || n === null || Rc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[dt] || o[at] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Pd(o, r, n), o[at] = e, _t(o), r = o;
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
							o[at] = e, _t(o), r = o;
						}
						e.stateNode = r;
					} else Hf(a, e.type, e.stateNode);
					else e.stateNode = If(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Bc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				cl(t, e), dl(e), r & 512 && (qc || n === null || Rc(n, n.return)), n !== null && r & 4 && Bc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (cl(t, e), dl(e), r & 512 && (qc || n === null || Rc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						zt(a, "");
					} catch (t) {
						Uu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Bc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (Jc = !0);
				break;
			case 6:
				if (cl(t, e), dl(e), r & 4) {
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
				if (Bf = null, a = ll, ll = gf(t.containerInfo), cl(t, e), ll = a, dl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Uu(e, e.return, t);
				}
				Jc && (Jc = !1, fl(e));
				break;
			case 4:
				r = ll, ll = gf(e.stateNode.containerInfo), cl(t, e), dl(e), ll = r;
				break;
			case 12:
				cl(t, e), dl(e);
				break;
			case 31:
				cl(t, e), dl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, sl(e, r)));
				break;
			case 13:
				cl(t, e), dl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zl = ke()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, sl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Kc, d = qc;
				if (Kc = u || a, qc = d || l, cl(t, e), qc = d, Kc = u, dl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Kc || qc || ml(e)), n = null, t = e;;) {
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
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, sl(e, n))));
				break;
			case 19:
				cl(t, e), dl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, sl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: cl(t, e), dl(e);
		}
	}
	function dl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Vc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Wc(e, Hc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (zt(o, ""), n.flags &= -33), Wc(e, Hc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Uc(e, Hc(e), s);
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
	function fl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			fl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function pl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Qc(e, t.alternate, t), t = t.sibling;
	}
	function ml(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Pc(4, t, t.return), ml(t);
					break;
				case 1:
					Rc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Ic(t, t.return, n), ml(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Rc(t, t.return), ml(t);
					break;
				case 22:
					t.memoizedState === null && ml(t);
					break;
				case 30:
					ml(t);
					break;
				default: ml(t);
			}
			e = e.sibling;
		}
	}
	function hl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					hl(i, a, n), Nc(4, a);
					break;
				case 1:
					if (hl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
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
					n && o & 64 && Fc(a), Lc(a, a.return);
					break;
				case 27: Gc(a);
				case 26:
				case 5:
					hl(i, a, n), n && r === null && o & 4 && zc(a), Lc(a, a.return);
					break;
				case 12:
					hl(i, a, n);
					break;
				case 31:
					hl(i, a, n), n && o & 4 && il(i, a);
					break;
				case 13:
					hl(i, a, n), n && o & 4 && al(i, a);
					break;
				case 22:
					a.memoizedState === null && hl(i, a, n), Lc(a, a.return);
					break;
				case 30: break;
				default: hl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function gl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ea(n));
	}
	function _l(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ea(e));
	}
	function vl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) yl(e, t, n, r), t = t.sibling;
	}
	function yl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				vl(e, t, n, r), i & 2048 && Nc(9, t);
				break;
			case 1:
				vl(e, t, n, r);
				break;
			case 3:
				vl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ea(e)));
				break;
			case 12:
				if (i & 2048) {
					vl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Uu(t, t.return, e);
					}
				} else vl(e, t, n, r);
				break;
			case 31:
				vl(e, t, n, r);
				break;
			case 13:
				vl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? vl(e, t, n, r) : (a._visibility |= 2, bl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? vl(e, t, n, r) : xl(e, t), i & 2048 && gl(o, t);
				break;
			case 24:
				vl(e, t, n, r), i & 2048 && _l(t.alternate, t);
				break;
			default: vl(e, t, n, r);
		}
	}
	function bl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					bl(a, o, s, c, i), Nc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, bl(a, o, s, c, i)) : u._visibility & 2 ? bl(a, o, s, c, i) : xl(a, o), i && l & 2048 && gl(o.alternate, o);
					break;
				case 24:
					bl(a, o, s, c, i), i && l & 2048 && _l(o.alternate, o);
					break;
				default: bl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function xl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					xl(n, r), i & 2048 && gl(r.alternate, r);
					break;
				case 24:
					xl(n, r), i & 2048 && _l(r.alternate, r);
					break;
				default: xl(n, r);
			}
			t = t.sibling;
		}
	}
	var Sl = 8192;
	function Cl(e, t, n) {
		if (e.subtreeFlags & Sl) for (e = e.child; e !== null;) wl(e, t, n), e = e.sibling;
	}
	function wl(e, t, n) {
		switch (e.tag) {
			case 26:
				Cl(e, t, n), e.flags & Sl && e.memoizedState !== null && Gf(n, ll, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Cl(e, t, n);
				break;
			case 3:
			case 4:
				var r = ll;
				ll = gf(e.stateNode.containerInfo), Cl(e, t, n), ll = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Sl, Sl = 16777216, Cl(e, t, n), Sl = r) : Cl(e, t, n));
				break;
			default: Cl(e, t, n);
		}
	}
	function Tl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function El(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Xc = r, kl(r, e);
			}
			Tl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Dl(e), e = e.sibling;
	}
	function Dl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				El(e), e.flags & 2048 && Pc(9, e, e.return);
				break;
			case 3:
				El(e);
				break;
			case 12:
				El(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Ol(e)) : El(e);
				break;
			default: El(e);
		}
	}
	function Ol(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				Xc = r, kl(r, e);
			}
			Tl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Pc(8, t, t.return), Ol(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Ol(t));
					break;
				default: Ol(t);
			}
			e = e.sibling;
		}
	}
	function kl(e, t) {
		for (; Xc !== null;) {
			var n = Xc;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Pc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ea(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, Xc = r;
			else a: for (n = e; Xc !== null;) {
				r = Xc;
				var i = r.sibling, a = r.return;
				if ($c(r), r === n) {
					Xc = null;
					break a;
				}
				if (i !== null) {
					i.return = a, Xc = i;
					break a;
				}
				Xc = a;
			}
		}
	}
	var Al = {
		getCacheForType: function(e) {
			var t = Ki(Qi), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Ki(Qi).controller.signal;
		}
	}, jl = typeof WeakMap == "function" ? WeakMap : Map, Ml = 0, Nl = null, Pl = null, Fl = 0, Il = 0, Ll = null, Rl = !1, zl = !1, Bl = !1, Vl = 0, Hl = 0, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = null, Yl = null, Xl = !1, Zl = 0, Ql = 0, $l = Infinity, eu = null, tu = null, nu = 0, ru = null, iu = null, au = 0, ou = 0, su = null, cu = null, lu = 0, uu = null;
	function du() {
		return Ml & 2 && Fl !== 0 ? Fl & -Fl : j.T === null ? nt() : ud();
	}
	function fu() {
		if (Kl === 0) if (!(Fl & 536870912) || Ti) {
			var e = Ue;
			Ue <<= 1, !(Ue & 3932160) && (Ue = 262144), Kl = e;
		} else Kl = 536870912;
		return e = qa.current, e !== null && (e.flags |= 32), Kl;
	}
	function pu(e, t, n) {
		(e === Nl && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) && (bu(e, 0), _u(e, Fl, Kl, !1)), Xe(e, n), (!(Ml & 2) || e !== Nl) && (e === Nl && (!(Ml & 2) && (Wl |= n), Hl === 4 && _u(e, Fl, Kl, !1)), nd(e));
	}
	function mu(e, t, n) {
		if (Ml & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || qe(e, t), a = r ? Ou(e, t) : Eu(e, t, !0), o = r;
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
					if ((t & 62914560) === t && (a = Zl + 300 - ke(), 10 < a)) {
						if (_u(r, t, Kl, !Rl), Ke(r, 0, !0) !== 0) break a;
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
				unsuspend: qt
			}, wl(t, a, d);
			var m = (a & 62914560) === a ? Zl - ke() : (a & 4194048) === a ? Ql - ke() : 0;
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
					if (!fr(a(), i)) return !1;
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
			var a = 31 - F(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Qe(e, n, t);
	}
	function vu() {
		return Ml & 6 ? !0 : (rd(0, !1), !1);
	}
	function yu() {
		if (Pl !== null) {
			if (Il === 0) var e = Pl.return;
			else e = Pl, Ri = Li = null, bo(e), Ca = null, wa = 0, e = Pl;
			for (; e !== null;) Mc(e.alternate, e), e = e.return;
			Pl = null;
		}
	}
	function bu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), au = 0, yu(), Nl = e, Pl = n = ei(e.current, null), Fl = t, Il = 0, Ll = null, Rl = !1, zl = qe(e, t), Bl = !1, ql = Kl = Gl = Wl = Ul = Hl = 0, Yl = Jl = null, Xl = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - F(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Vl = t, Wr(), n;
	}
	function xu(e, t) {
		Z = null, j.H = ks, t === pa || t === ha ? (t = xa(), Il = 3) : t === ma ? (t = xa(), Il = 4) : Il = t === qs ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Ll = t, Pl === null && (Hl = 1, Vs(e, ci(t, e.current)));
	}
	function Su() {
		var e = qa.current;
		return e === null ? !0 : (Fl & 4194048) === Fl ? Ja === null : (Fl & 62914560) === Fl || Fl & 536870912 ? e === Ja : !1;
	}
	function Cu() {
		var e = j.H;
		return j.H = ks, e === null ? ks : e;
	}
	function wu() {
		var e = j.A;
		return j.A = Al, e;
	}
	function Tu() {
		Hl = 4, Rl || (Fl & 4194048) !== Fl && qa.current !== null || (zl = !0), !(Ul & 134217727) && !(Wl & 134217727) || Nl === null || _u(Nl, Fl, Kl, !1);
	}
	function Eu(e, t, n) {
		var r = Ml;
		Ml |= 2;
		var i = Cu(), a = wu();
		(Nl !== e || Fl !== t) && (eu = null, bu(e, t)), t = !1;
		var o = Hl;
		a: do
			try {
				if (Il !== 0 && Pl !== null) {
					var s = Pl, c = Ll;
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
		return t && e.shellSuspendCounter++, Ri = Li = null, Ml = r, j.H = i, j.A = a, Pl === null && (Nl = null, Fl = 0, Wr()), o;
	}
	function Du() {
		for (; Pl !== null;) Au(Pl);
	}
	function Ou(e, t) {
		var n = Ml;
		Ml |= 2;
		var r = Cu(), a = wu();
		Nl !== e || Fl !== t ? (eu = null, $l = ke() + 500, bu(e, t)) : zl = qe(e, t);
		a: do
			try {
				if (Il !== 0 && Pl !== null) {
					t = Pl;
					var o = Ll;
					b: switch (Il) {
						case 1:
							Il = 0, Ll = null, Mu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (_a(o)) {
								Il = 0, Ll = null, ju(t);
								break;
							}
							t = function() {
								Il !== 2 && Il !== 9 || Nl !== e || (Il = 7), nd(e);
							}, o.then(t, t);
							break a;
						case 3:
							Il = 7;
							break a;
						case 4:
							Il = 5;
							break a;
						case 7:
							_a(o) ? (Il = 0, Ll = null, ju(t)) : (Il = 0, Ll = null, Mu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Pl.tag) {
								case 26: s = Pl.memoizedState;
								case 5:
								case 27:
									var c = Pl;
									if (s ? Wf(s) : c.stateNode.complete) {
										Il = 0, Ll = null;
										var l = c.sibling;
										if (l !== null) Pl = l;
										else {
											var u = c.return;
											u === null ? Pl = null : (Pl = u, Nu(u));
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
		return Ri = Li = null, j.H = r, j.A = a, Ml = n, Pl === null ? (Nl = null, Fl = 0, Wr(), Hl) : 0;
	}
	function ku() {
		for (; Pl !== null && !De();) Au(Pl);
	}
	function Au(e) {
		var t = Cc(e.alternate, e, Vl);
		e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Pl = t;
	}
	function ju(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = sc(n, t, t.pendingProps, t.type, void 0, Fl);
				break;
			case 11:
				t = sc(n, t, t.pendingProps, t.type.render, t.ref, Fl);
				break;
			case 5: bo(t);
			default: Mc(n, t), t = Pl = ti(t, Vl), t = Cc(n, t, Vl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Pl = t;
	}
	function Mu(e, t, n, r) {
		Ri = Li = null, bo(t), Ca = null, wa = 0;
		var i = t.return;
		try {
			if (Ks(e, i, t, n, Fl)) {
				Hl = 1, Vs(e, ci(n, e.current)), Pl = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Pl = i, t;
			Hl = 1, Vs(e, ci(n, e.current)), Pl = null;
			return;
		}
		t.flags & 32768 ? (Ti || r === 1 ? e = !0 : zl || Fl & 536870912 ? e = !1 : (Rl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Pu(t, e)) : Nu(t);
	}
	function Nu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Pu(t, Rl);
				return;
			}
			e = t.return;
			var n = Ac(t.alternate, t, Vl);
			if (n !== null) {
				Pl = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Pl = t;
				return;
			}
			Pl = t = e;
		} while (t !== null);
		Hl === 0 && (Hl = 5);
	}
	function Pu(e, t) {
		do {
			var n = jc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Pl = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Pl = e;
				return;
			}
			Pl = e = n;
		} while (e !== null);
		Hl = 6, Pl = null;
	}
	function Fu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Bu();
		while (nu !== 0);
		if (Ml & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Ur, Ze(e, n, o, s, c, l), e === Nl && (Pl = Nl = null, Fl = 0), iu = t, ru = e, au = n, ou = o, su = a, cu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Yu(Ne, function() {
				return Vu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null, a = M.p, M.p = 2, s = Ml, Ml |= 4;
				try {
					Zc(e, t, n);
				} finally {
					Ml = s, M.p = a, j.T = r;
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
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = Ml;
				Ml |= 4;
				try {
					ul(t, e);
					var a = zd, o = _r(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && gr(s.ownerDocument.documentElement, s)) {
						if (c !== null && vr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = hr(s, h), v = hr(s, g);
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
					Ml = i, M.p = r, j.T = n;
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
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = Ml;
				Ml |= 4;
				try {
					Qc(e, t.alternate, t);
				} finally {
					Ml = i, M.p = r, j.T = n;
				}
			}
			nu = 3;
		}
	}
	function Ru() {
		if (nu === 4 || nu === 3) {
			nu = 0, Oe();
			var e = ru, t = iu, n = au, r = cu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? nu = 5 : (nu = 0, iu = ru = null, zu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (tu = null), tt(n), t = t.stateNode, ze && typeof ze.onCommitFiberRoot == "function") try {
				ze.onCommitFiberRoot(Re, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = j.T, i = M.p, M.p = 2, j.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					j.T = t, M.p = i;
				}
			}
			au & 3 && Bu(), nd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === uu ? lu++ : (lu = 0, uu = e) : lu = 0, rd(0, !1);
		}
	}
	function zu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ea(t)));
	}
	function Bu() {
		return Iu(), Lu(), Ru(), Vu();
	}
	function Vu() {
		if (nu !== 5) return !1;
		var e = ru, t = ou;
		ou = 0;
		var n = tt(au), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = su, su = null;
			var o = ru, s = au;
			if (nu = 0, iu = ru = null, au = 0, Ml & 6) throw Error(i(331));
			var c = Ml;
			if (Ml |= 4, Dl(o.current), yl(o, o.current, s, n), Ml = c, rd(0, !1), ze && typeof ze.onPostCommitFiberRoot == "function") try {
				ze.onPostCommitFiberRoot(Re, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, zu(e, t);
		}
	}
	function Hu(e, t, n) {
		t = ci(n, t), t = Us(e.stateNode, t, 2), e = Pa(e, t, 2), e !== null && (Xe(e, 2), nd(e));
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
					e = ci(n, e), n = Ws(2), r = Pa(t, n, 2), r !== null && (Gs(n, r, t, e), Xe(r, 2), nd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Wu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new jl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Bl = !0, i.add(n), e = Gu.bind(null, e, t, n), t.then(e, e));
	}
	function Gu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Nl === e && (Fl & n) === n && (Hl === 4 || Hl === 3 && (Fl & 62914560) === Fl && 300 > ke() - Zl ? !(Ml & 2) && bu(e, 0) : Gl |= n, ql === Fl && (ql = 0)), nd(e);
	}
	function Ku(e, t) {
		t === 0 && (t = R()), e = qr(e, t), e !== null && (Xe(e, t), nd(e));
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
		return Te(e, t);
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
							a = (1 << 31 - F(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, cd(r, a));
					} else a = Fl, a = Ke(r, r === Nl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || qe(r, a) || (n = !0, cd(r, a));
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
		for (var t = ke(), n = null, r = Xu; r !== null;) {
			var i = r.next, a = od(r, t);
			a === 0 ? (r.next = null, n === null ? Xu = i : n.next = i, i === null && (Zu = n)) : (n = r, (e !== 0 || a & 3) && ($u = !0)), r = i;
		}
		nu !== 0 && nu !== 5 || rd(e, !1), td !== 0 && (td = 0);
	}
	function od(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - F(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Je(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Nl, n = Fl, n = Ke(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ee(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || qe(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ee(r), tt(n)) {
				case 2:
				case 8:
					n = Me;
					break;
				case 32:
					n = Ne;
					break;
				case 268435456:
					n = Fe;
					break;
				default: n = Ne;
			}
			return r = sd.bind(null, e), n = Te(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ee(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function sd(e, t) {
		if (nu !== 0 && nu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Bu() && e.callbackNode !== n) return null;
		var r = Fl;
		return r = Ke(e, e === Nl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (mu(e, r, t), od(e, ke()), e.callbackNode != null && e.callbackNode === n ? sd.bind(null, e) : null);
	}
	function cd(e, t) {
		if (Bu()) return null;
		mu(e, t, !0);
	}
	function ld() {
		Yd(function() {
			Ml & 6 ? Te(je, id) : ad();
		});
	}
	function ud() {
		if (td === 0) {
			var e = ra;
			e === 0 && (e = L, L <<= 1, !(L & 261888) && (L = 256)), td = e;
		}
		return td;
	}
	function dd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Kt("" + e);
	}
	function fd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function pd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = dd((i[ot] || null).action), o = r.submitter;
			o && (t = (t = o[ot] || null) ? dd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new fn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (td !== 0) {
								var e = o ? fd(i, o) : new FormData(i);
								hs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? fd(i, o) : new FormData(i), hs(n, {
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
	for (var md = 0; md < Rr.length; md++) {
		var hd = Rr[md];
		zr(hd.toLowerCase(), "on" + (hd[0].toUpperCase() + hd.slice(1)));
	}
	zr(Ar, "onAnimationEnd"), zr(jr, "onAnimationIteration"), zr(Mr, "onAnimationStart"), zr("dblclick", "onDoubleClick"), zr("focusin", "onFocus"), zr("focusout", "onBlur"), zr(Nr, "onTransitionRun"), zr(Pr, "onTransitionStart"), zr(Fr, "onTransitionCancel"), zr(Ir, "onTransitionEnd"), xt("onMouseEnter", ["mouseout", "mouseover"]), xt("onMouseLeave", ["mouseout", "mouseover"]), xt("onPointerEnter", ["pointerout", "pointerover"]), xt("onPointerLeave", ["pointerout", "pointerover"]), bt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), bt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), bt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), bt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), bt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), bt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
						Br(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Br(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[ct];
		n === void 0 && (n = t[ct] = /* @__PURE__ */ new Set());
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
			e[bd] = !0, vt.forEach(function(t) {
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
		n = i.bind(null, t, n, e), i = void 0, !K || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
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
		$t(function() {
			var r = a, i = Yt(n), s = [];
			a: {
				var c = Lr.get(e);
				if (c !== void 0) {
					var l = fn, u = e;
					switch (e) {
						case "keypress": if (cn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = kn;
							break;
						case "focusin":
							u = "focus", l = bn;
							break;
						case "focusout":
							u = "blur", l = bn;
							break;
						case "beforeblur":
						case "afterblur":
							l = bn;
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
							l = vn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = yn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = jn;
							break;
						case Ar:
						case jr:
						case Mr:
							l = xn;
							break;
						case Ir:
							l = Mn;
							break;
						case "scroll":
						case "scrollend":
							l = pn;
							break;
						case "wheel":
							l = Nn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Sn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = An;
							break;
						case "toggle":
						case "beforetoggle": l = Pn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = en(m, p), g != null && d.push(wd(m, g, h))), f) break;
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
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Jt && (u = n.relatedTarget || n.fromElement) && (pt(u) || u[st])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? pt(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = vn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = An, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : ht(l), h = u == null ? c : ht(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, pt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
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
					if (c = r ? ht(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = er;
					else if (Jn(c)) if (tr) v = ur;
					else {
						v = cr;
						var y = sr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Ut(r.elementType) && (v = er) : v = lr;
					if (v &&= v(e, r)) {
						Yn(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && U(c, "number", c.value);
				}
				switch (y = r ? ht(r) : window, e) {
					case "focusin":
						(Jn(y) || y.contentEditable === "true") && (br = y, xr = r, Sr = null);
						break;
					case "focusout":
						Sr = xr = br = null;
						break;
					case "mousedown":
						Cr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Cr = !1, wr(s, n, i);
						break;
					case "selectionchange": if (yr) break;
					case "keydown":
					case "keyup": wr(s, n, i);
				}
				var b;
				if (In) b: {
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
				else Wn ? Hn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (zn && n.locale !== "ko" && (Wn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Wn && (b = sn()) : (rn = i, an = "value" in rn ? rn.value : rn.textContent, Wn = !0)), y = Td(r, x), 0 < y.length && (x = new Cn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Un(n), b !== null && (x.data = b)))), (b = Rn ? Gn(e, n) : Kn(e, n)) && (x = Td(r, "onBeforeInput"), 0 < x.length && (y = new Cn("onBeforeInput", "beforeinput", null, n, i), s.push({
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
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = en(e, n), i != null && r.unshift(wd(e, i, a)), i = en(e, t), i != null && r.push(wd(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = en(n, a), l != null && o.unshift(wd(n, l, c))) : i || (l = en(n, a), l != null && o.push(wd(n, l, c)))), n = n.return;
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
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || zt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && zt(e, "" + r);
				break;
			case "className":
				Et(e, "class", r);
				break;
			case "tabIndex":
				Et(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Et(e, n, r);
				break;
			case "style":
				Ht(e, r, o);
				break;
			case "data": if (t !== "object") {
				Et(e, "data", r);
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
				r = Kt("" + r), e.setAttribute(n, r);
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
				r = Kt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = qt);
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
				n = Kt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				$("beforetoggle", e), $("toggle", e), Tt(e, "popover", r);
				break;
			case "xlinkActuate":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Dt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Dt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Dt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Tt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Wt.get(n) || n, Tt(e, n, r));
		}
	}
	function Nd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Ht(e, r, o);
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
				typeof r == "string" ? zt(e, r) : (typeof r == "number" || typeof r == "bigint") && zt(e, "" + r);
				break;
			case "onScroll":
				r != null && $("scroll", e);
				break;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = qt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!yt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[ot] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Tt(e, n, r);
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
				It(e, o, c, l, u, s, a, !1);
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
				W(e, r, a, o);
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
			default: if (Ut(t)) {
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
				Ft(e, s, c, l, u, d, o, a);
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
			default: if (Ut(t)) {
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
	var _f = M.d;
	M.d = {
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
		t !== null && t.tag === 5 && t.type === "form" ? _s(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Pt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), _t(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + Pt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Pt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Pt(n.imageSizes) + "\"]")) : i += "[href=\"" + Pt(e) + "\"]";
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
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), _t(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Pt(r) + "\"][href=\"" + Pt(e) + "\"]", a = i;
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
				r = n.createElement("link"), Pd(r, "link", e), _t(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = gt(r).hoistableStyles, a = Af(e);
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
					_t(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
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
			var r = gt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), _t(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = gt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), _t(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = fe.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = gt(a).hoistableStyles, r = n.get(t), r || (r = {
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
					var o = gt(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = gt(a).hoistableScripts, r = n.get(t), r || (r = {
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
		return "href=\"" + Pt(e) + "\"";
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
		}), Pd(t, "link", n), _t(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Pt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Pt(n.href) + "\"]");
				if (r) return t.instance = r, _t(r), r;
				var a = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), _t(r), Pd(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, _t(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), _t(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Pd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, _t(a), a) : (r = n, (a = mf.get(o)) && (r = h({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), _t(a), Pd(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[dt] || a[at] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, _t(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), _t(a);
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
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: ae,
		_currentValue2: ae,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ye(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ye(0), this.hiddenUpdates = Ye(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Qr(3, null, null, t), e.current = a, a.stateNode = e, t = $i(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ja(a), e;
	}
	function tp(e) {
		return e ? (e = Xr, e) : Xr;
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
			var t = qr(e, 67108864);
			t !== null && pu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = du();
			t = et(t);
			var n = qr(e, t);
			n !== null && pu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 2, up(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 8, up(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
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
								var o = Ge(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - F(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									nd(a), !(Ml & 6) && ($l = ke() + 500, rd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = qr(a, 2), s !== null && pu(s, a, 2), vu(), ip(a, 2);
					}
					if (a = dp(r), a === null && Cd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Cd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Yt(e), pp(e);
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
			case "message": switch (Ae()) {
				case je: return 2;
				case Me: return 8;
				case Ne:
				case Pe: return 32;
				case Fe: return 268435456;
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
				Jt = r, n.target.dispatchEvent(r), Jt = null;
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
				a !== null && (e.splice(t, 3), t -= 3, hs(a, {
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
			var i = n[r], a = n[r + 1], o = i[ot] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[ot] || null) s = o.formAction;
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
			np(e.current, 2, null, e, null, null), vu(), t[st] = null;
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
	M.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: j,
		reconcilerVersion: "19.2.6"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Re = zp.inject(Rp), ze = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Rs, s = zs, c = Bs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[st] = t.current, xd(e), new Fp(t);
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
})), _ = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function v(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: _(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var y = (e) => {
	let t = "", n = !1;
	for (let r of e) {
		if (r === "-" || r === "_" || r <= " ") {
			n = t.length > 0;
			continue;
		}
		t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1;
	}
	return t;
}, b = (e) => {
	let t = y(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, x = (...e) => {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of n.split(/\s+/)) e && t.add(e);
	return [...t].join(" ");
}, S = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function C(e) {
	return e != null;
}
function w(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? S.width, a = e.size ?? e.height ?? S.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? x(...c) : x("lucide", ...s, ...c), u = t.strokeWidth ?? S["stroke-width"];
	if (t.absoluteStrokeWidth) {
		let n = Number(u) * Number(e.size ?? e.width ?? S.width) / Number(t.size ?? t.width ?? S.width);
		Number.isFinite(n) && (u = n);
	}
	return [
		"svg",
		{
			...Object.entries(S).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && C(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && C(t.width) && { [r("width")]: t.width },
			..."height" in t && C(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function T(e, t = {}) {
	return w(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var E = (e) => {
	if (typeof e != "object" || !e) return !1;
	for (let t in e) if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null) return !0;
	return !1;
}, D = /* @__PURE__ */ c(u(), 1), O = (0, D.createContext)({}), ee = () => (0, D.useContext)(O), te = (0, D.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = ee() ?? {}, y = E(d), [b, S, C = []] = T(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: x(v, s),
		hasA11yProp: y,
		attributes: d
	});
	return (0, D.createElement)(b, {
		ref: f,
		...S
	}, [...C.map(([e, t]) => (0, D.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function k(e, t = [], n = []) {
	let r = typeof e == "string" ? v(e, t, n) : e, i = (0, D.forwardRef)(({ className: e, ...t }, n) => (0, D.createElement)(te, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = b(r.name)), i;
}
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/archive.mjs
var A = {
	name: "archive",
	size: 24,
	node: [
		["rect", {
			width: "20",
			height: "5",
			x: "2",
			y: "3",
			rx: "1",
			key: "1wp1u1"
		}],
		["path", {
			d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
			key: "1s80jp"
		}],
		["path", {
			d: "M10 12h4",
			key: "a56b0p"
		}]
	]
};
A.node;
var ne = k(A), re = {
	name: "arrow-down-left",
	size: 24,
	node: [["path", {
		d: "M17 7 7 17",
		key: "15tmo1"
	}], ["path", {
		d: "M17 17H7V7",
		key: "1org7z"
	}]]
};
re.node;
var ie = k(re), j = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
j.node;
var M = k(j), ae = {
	name: "arrow-up-right",
	size: 24,
	node: [["path", {
		d: "M7 7h10v10",
		key: "1tivn9"
	}], ["path", {
		d: "M7 17 17 7",
		key: "1vkiza"
	}]]
};
ae.node;
var oe = k(ae), se = {
	name: "book-open",
	size: 24,
	node: [["path", {
		d: "M12 5v16",
		key: "1f6ucr"
	}], ["path", {
		d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",
		key: "1hjely"
	}]]
};
se.node;
var ce = k(se), N = {
	name: "calendar-days",
	size: 24,
	node: [
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "M8 13h.01",
			key: "1sbv64"
		}],
		["path", {
			d: "M12 13h.01",
			key: "y0uutt"
		}],
		["path", {
			d: "M16 13h.01",
			key: "wip0gl"
		}],
		["path", {
			d: "M8 17h.01",
			key: "p3bg7i"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}],
		["path", {
			d: "M16 17h.01",
			key: "ql8jdd"
		}]
	]
};
N.node;
var le = k(N), ue = {
	name: "chart-no-axes-combined",
	size: 24,
	node: [
		["path", {
			d: "M12 16v5",
			key: "zza2cw"
		}],
		["path", {
			d: "M16 14.639V21",
			key: "1s85h0"
		}],
		["path", {
			d: "M20 10.656V21",
			key: "q45596"
		}],
		["path", {
			d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",
			key: "1fw8x9"
		}],
		["path", {
			d: "M4 18.463V21",
			key: "1otddq"
		}],
		["path", {
			d: "M8 14.656V21",
			key: "1t2idw"
		}]
	]
};
ue.node;
var de = k(ue), fe = {
	name: "check-check",
	size: 24,
	node: [["path", {
		d: "M18 6 7 17l-5-5",
		key: "116fxf"
	}], ["path", {
		d: "m22 10-7.5 7.5L13 16",
		key: "ke71qq"
	}]]
};
fe.node;
var pe = k(fe), me = {
	name: "chevron-left",
	size: 24,
	node: [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]]
};
me.node;
var he = k(me), ge = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
ge.node;
var _e = k(ge), ve = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "m16 9-5.5 5.5L8 12",
		key: "xofnsj"
	}]],
	aliases: ["check-circle-2"]
};
ve.node;
var ye = k(ve), be = {
	name: "circle-exclamation-point",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "8",
			y2: "12",
			key: "1pkeuh"
		}],
		["line", {
			x1: "12",
			x2: "12.01",
			y1: "16",
			y2: "16",
			key: "4dfq90"
		}]
	],
	aliases: ["alert-circle", "circle-alert"]
};
be.node;
var xe = k(be), P = {
	name: "clipboard-check",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1",
			key: "tgr4d6"
		}],
		["path", {
			d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
			key: "116196"
		}],
		["path", {
			d: "m9 14 2 2 4-4",
			key: "df797q"
		}]
	]
};
P.node;
var Se = k(P), Ce = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]]
};
Ce.node;
var we = k(Ce), Te = {
	name: "download",
	size: 24,
	node: [
		["path", {
			d: "M12 15V3",
			key: "m9g1x1"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}],
		["path", {
			d: "m7 10 5 5 5-5",
			key: "brsn70"
		}]
	]
};
Te.node;
var Ee = k(Te), De = {
	name: "file-spreadsheet",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M8 13h2",
			key: "yr2amv"
		}],
		["path", {
			d: "M14 13h2",
			key: "un5t4a"
		}],
		["path", {
			d: "M8 17h2",
			key: "2yhykz"
		}],
		["path", {
			d: "M14 17h2",
			key: "10kma7"
		}]
	]
};
De.node;
var Oe = k(De), ke = {
	name: "folder-clock",
	size: 24,
	node: [
		["path", {
			d: "M17 15.5v1.7l1 .625",
			key: "100ewj"
		}],
		["path", {
			d: "M8.512 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.516",
			key: "4sdjab"
		}],
		["circle", {
			cx: "17",
			cy: "17",
			r: "5",
			key: "1op1d2"
		}]
	]
};
ke.node;
var Ae = k(ke), je = {
	name: "hard-drive-download",
	size: 24,
	node: [
		["path", {
			d: "M10 18h.01",
			key: "h775k"
		}],
		["path", {
			d: "M12 2v8",
			key: "1q4o3n"
		}],
		["path", {
			d: "m15 7-3 3-3-3",
			key: "uh5z7t"
		}],
		["path", {
			d: "M6 18h.01",
			key: "uhywen"
		}],
		["rect", {
			x: "2",
			y: "14",
			width: "20",
			height: "8",
			rx: "2",
			key: "rlpjsu"
		}]
	]
};
je.node;
var Me = k(je), Ne = {
	name: "heart-pulse",
	size: 24,
	node: [["path", {
		d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
		key: "mvr1a0"
	}], ["path", {
		d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",
		key: "auskq0"
	}]]
};
Ne.node;
var Pe = k(Ne), Fe = {
	name: "landmark",
	size: 24,
	node: [
		["path", {
			d: "M10 18v-7",
			key: "wt116b"
		}],
		["path", {
			d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
			key: "yxxwt6"
		}],
		["path", {
			d: "M14 18v-7",
			key: "vav6t3"
		}],
		["path", {
			d: "M18 18v-7",
			key: "aexdmj"
		}],
		["path", {
			d: "M3 22h18",
			key: "8prr45"
		}],
		["path", {
			d: "M6 18v-7",
			key: "1ivflk"
		}]
	]
};
Fe.node;
var Ie = k(Fe), Le = {
	name: "layout-dashboard",
	size: 24,
	node: [
		["rect", {
			width: "7",
			height: "9",
			x: "3",
			y: "3",
			rx: "1",
			key: "10lvy0"
		}],
		["rect", {
			width: "7",
			height: "5",
			x: "14",
			y: "3",
			rx: "1",
			key: "16une8"
		}],
		["rect", {
			width: "7",
			height: "9",
			x: "14",
			y: "12",
			rx: "1",
			key: "1hutg5"
		}],
		["rect", {
			width: "7",
			height: "5",
			x: "3",
			y: "16",
			rx: "1",
			key: "ldoo1y"
		}]
	]
};
Le.node;
var Re = k(Le), ze = {
	name: "list-checks",
	size: 24,
	node: [
		["path", {
			d: "M13 5h8",
			key: "a7qcls"
		}],
		["path", {
			d: "M13 12h8",
			key: "h98zly"
		}],
		["path", {
			d: "M13 19h8",
			key: "c3s6r1"
		}],
		["path", {
			d: "m3 17 2 2 4-4",
			key: "1jhpwq"
		}],
		["path", {
			d: "m3 7 2 2 4-4",
			key: "1obspn"
		}]
	]
};
ze.node;
var Be = k(ze), F = {
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
};
F.node;
var Ve = k(F), He = {
	name: "menu",
	size: 24,
	node: [
		["path", {
			d: "M4 5h16",
			key: "1tepv9"
		}],
		["path", {
			d: "M4 12h16",
			key: "1lakjw"
		}],
		["path", {
			d: "M4 19h16",
			key: "1djgab"
		}]
	]
};
He.node;
var I = k(He), L = {
	name: "panel-left-close",
	size: 24,
	node: [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			key: "afitv7"
		}],
		["path", {
			d: "M9 3v18",
			key: "fh3hqa"
		}],
		["path", {
			d: "m16 15-3-3 3-3",
			key: "14y99z"
		}]
	],
	aliases: ["sidebar-close"]
};
L.node;
var Ue = k(L), We = {
	name: "receipt-text",
	size: 24,
	node: [
		["path", {
			d: "M13 16H8",
			key: "wsln4y"
		}],
		["path", {
			d: "M14 8H8",
			key: "1l3xfs"
		}],
		["path", {
			d: "M16 12H8",
			key: "1fr5h0"
		}],
		["path", {
			d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
			key: "ycz6yz"
		}]
	]
};
We.node;
var Ge = k(We), Ke = {
	name: "rotate-ccw-clock",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
			key: "1357e3"
		}],
		["path", {
			d: "M3 3v5h5",
			key: "1xhq8a"
		}],
		["path", {
			d: "M12 7v5l4 2",
			key: "1fdv2h"
		}]
	],
	aliases: ["history"]
};
Ke.node;
var qe = k(Ke), Je = {
	name: "settings-2",
	size: 24,
	node: [
		["path", {
			d: "M14 17H5",
			key: "gfn3mx"
		}],
		["path", {
			d: "M19 7h-9",
			key: "6i9tg"
		}],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3",
			key: "18b49y"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3",
			key: "dfmy0x"
		}]
	]
};
Je.node;
var R = k(Je), Ye = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
Ye.node;
var Xe = k(Ye), Ze = {
	name: "target",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "6",
			key: "1vlfrh"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "2",
			key: "1c9p78"
		}]
	]
};
Ze.node;
var Qe = k(Ze), z = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
z.node;
var $e = k(z), et = {
	name: "triangle-exclamation-point",
	size: 24,
	node: [
		["path", {
			d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
			key: "wmoenq"
		}],
		["path", {
			d: "M12 9v4",
			key: "juzpu7"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["alert-triangle", "triangle-alert"]
};
et.node;
var tt = k(et), nt = {
	name: "upload",
	size: 24,
	node: [
		["path", {
			d: "M12 3v12",
			key: "1x0j5s"
		}],
		["path", {
			d: "m17 8-5-5-5 5",
			key: "7q97r8"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}]
	]
};
nt.node;
var rt = k(nt), it = {
	name: "wallet-cards",
	size: 24,
	node: [
		["path", {
			d: "M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21",
			key: "1vwh6y"
		}],
		["path", {
			d: "M3 7h18",
			key: "1uiuf2"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}]
	]
};
it.node;
var at = k(it), ot = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
ot.node;
var st = k(ot), ct = /* @__PURE__ */ o(((e) => {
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
})), lt = /* @__PURE__ */ o(((e, t) => {
	t.exports = ct();
})), ut = g(), B = lt(), dt = [
	{
		title: "日常财务",
		ids: [
			"overview",
			"income",
			"spending",
			"accounts",
			"reminders"
		]
	},
	{
		title: "规划与资产",
		ids: [
			"budget",
			"investment",
			"fundBuckets",
			"goals",
			"balance",
			"cashflow",
			"emergency"
		]
	},
	{
		title: "复盘与记录",
		ids: [
			"statementImport",
			"periodReview",
			"weeklyChanges",
			"reports",
			"monthlyArchive",
			"health",
			"future"
		]
	},
	{
		title: "数据管理",
		ids: ["cloudSync"]
	}
], ft = {
	overview: Re,
	income: ie,
	spending: oe,
	accounts: at,
	reminders: Ge,
	budget: ce,
	investment: de,
	fundBuckets: Qe,
	goals: Qe,
	balance: Ie,
	cashflow: de,
	emergency: Xe,
	periodReview: Se,
	weeklyChanges: Ae,
	reports: de,
	monthlyArchive: ne,
	cloudSync: Me,
	health: Pe,
	future: R
};
function pt({ active: e, items: t, onNavigate: n, status: r, syncStatus: i }) {
	let [a, o] = (0, D.useState)(!1);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)("button", {
			type: "button",
			className: "sure-mobile-menu icon-button",
			title: "打开导航",
			"aria-label": "打开导航",
			"aria-expanded": a,
			onClick: () => o(!0),
			children: /* @__PURE__ */ (0, B.jsx)(I, { size: 20 })
		}),
		a && /* @__PURE__ */ (0, B.jsx)("button", {
			type: "button",
			className: "sure-nav-backdrop",
			"aria-label": "关闭导航",
			onClick: () => o(!1)
		}),
		/* @__PURE__ */ (0, B.jsxs)("nav", {
			className: `side-nav sure-sidebar ${a ? "is-open" : ""}`,
			"aria-label": "财务模块导航",
			children: [
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "brand",
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", {
							className: "brand-mark",
							children: /* @__PURE__ */ (0, B.jsx)(at, { size: 21 })
						}),
						/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: "个人财务" }), /* @__PURE__ */ (0, B.jsx)("small", { children: "Personal Finance" })] }),
						/* @__PURE__ */ (0, B.jsx)("button", {
							className: "icon-button sure-close-nav",
							title: "关闭导航",
							"aria-label": "关闭导航",
							onClick: () => o(!1),
							children: /* @__PURE__ */ (0, B.jsx)(st, { size: 18 })
						})
					]
				}),
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: "sure-nav-scroll",
					children: dt.map((r) => /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "sure-nav-group",
						children: [/* @__PURE__ */ (0, B.jsx)("p", { children: r.title }), r.ids.map((r) => {
							let i = ft[r] ?? rt, a = r === "overview" ? "总览" : t.find((e) => e.id === r)?.title;
							return /* @__PURE__ */ (0, B.jsxs)("button", {
								type: "button",
								className: r === e ? "active" : "",
								"aria-current": r === e ? "page" : void 0,
								onClick: () => {
									n(r), o(!1);
								},
								children: [
									/* @__PURE__ */ (0, B.jsx)(i, {
										size: 17,
										strokeWidth: 1.7
									}),
									/* @__PURE__ */ (0, B.jsx)("span", { children: a }),
									r === "periodReview" && /* @__PURE__ */ (0, B.jsx)("span", { className: "sure-nav-dot" })
								]
							}, r);
						})]
					}, r.title))
				}),
				/* @__PURE__ */ (0, B.jsxs)("footer", {
					className: "sure-nav-footer",
					children: [/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "sure-local-state",
						children: [/* @__PURE__ */ (0, B.jsx)(ye, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", {
							title: r,
							children: "本机保存状态"
						})]
					}), /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "sure-profile",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "P" }), /* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: "我的财务空间" }), /* @__PURE__ */ (0, B.jsx)("small", {
							title: i,
							children: i
						})] })]
					})]
				})
			]
		})
	] });
}
function mt({ title: e, badge: t, ready: n, onExport: r, onImport: i, onHistory: a }) {
	return /* @__PURE__ */ (0, B.jsxs)("header", {
		className: "topbar sure-topbar",
		children: [/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "sure-breadcrumb",
			children: [
				/* @__PURE__ */ (0, B.jsx)(Ue, { size: 17 }),
				/* @__PURE__ */ (0, B.jsx)("span", { children: "我的空间" }),
				/* @__PURE__ */ (0, B.jsx)("span", { children: "/" }),
				/* @__PURE__ */ (0, B.jsx)("strong", { children: e })
			]
		}), /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "sure-top-actions",
			children: [
				/* @__PURE__ */ (0, B.jsx)("span", {
					className: "sure-preview-badge",
					children: t
				}),
				/* @__PURE__ */ (0, B.jsx)("button", {
					className: "icon-button",
					type: "button",
					title: "导入本地备份",
					"aria-label": "导入本地备份",
					onClick: i,
					children: /* @__PURE__ */ (0, B.jsx)(rt, { size: 17 })
				}),
				/* @__PURE__ */ (0, B.jsx)("button", {
					className: "icon-button",
					type: "button",
					title: "历史版本",
					"aria-label": "历史版本",
					onClick: a,
					children: /* @__PURE__ */ (0, B.jsx)(qe, { size: 17 })
				}),
				/* @__PURE__ */ (0, B.jsx)("button", {
					className: "icon-button",
					type: "button",
					title: "下载完整本地备份",
					"aria-label": "下载完整本地备份",
					disabled: !n,
					onClick: r,
					children: /* @__PURE__ */ (0, B.jsx)(Ee, { size: 18 })
				})
			]
		})]
	});
}
function ht({ month: e, months: t, onMonthChange: n, onReview: r }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "sure-page-heading",
		children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "sure-eyebrow",
				children: ["PERSONAL FINANCE ", /* @__PURE__ */ (0, B.jsx)("span", { children: "我的账本" })]
			}),
			/* @__PURE__ */ (0, B.jsx)("h1", { children: "我的财务总览" }),
			/* @__PURE__ */ (0, B.jsx)("p", { children: "咔皮记账 · 日常支出记录 / 周度复盘 · 小额支付汇总" })
		] }), /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "sure-heading-actions",
			children: [/* @__PURE__ */ (0, B.jsxs)("label", {
				className: "sure-month-select",
				children: [/* @__PURE__ */ (0, B.jsx)(le, { size: 16 }), /* @__PURE__ */ (0, B.jsx)("select", {
					"aria-label": "总览账期",
					value: e,
					onChange: (e) => n(e.target.value),
					children: t.map((e) => /* @__PURE__ */ (0, B.jsxs)("option", {
						value: e.id,
						children: [e.label, "账期"]
					}, e.id))
				})]
			}), /* @__PURE__ */ (0, B.jsxs)("button", {
				className: "primary-button",
				onClick: r,
				children: [/* @__PURE__ */ (0, B.jsx)(Se, { size: 16 }), " 周期复盘"]
			})]
		})]
	});
}
var gt = {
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
}, _t = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100);
function vt(e) {
	let t = { ...gt };
	if (!e || typeof e != "object") return t;
	for (let n of Object.keys(t)) {
		let r = e[n];
		typeof r == "number" && Number.isFinite(r) && r >= 0 && (t[n] = _t(Math.min(r, 1e8)) / 100);
	}
	return t.deadlineMonths = Math.floor(t.deadlineMonths), t;
}
//#endregion
//#region app/project-payments.ts
function yt(e, t, n) {
	let r = e.filter((e) => e.actualDate && e.actualDate >= t && e.actualDate <= n && !e.includedInLedger && e.current !== 0);
	return {
		rows: r,
		total: r.reduce((e, t) => e + Math.round(t.current * 100), 0) / 100
	};
}
//#endregion
//#region app/plan-year.ts
var bt = "2026-11-10", xt = "2027-11-09", St = `${bt} 至 ${xt}`;
function Ct(e, t, n, r = []) {
	let i = e < "2027-11-09" ? e : xt;
	if (e < "2026-11-10") return {
		status: "尚未开始",
		spending: 0,
		undated: !1
	};
	let [a, o, s] = e.split("-").map(Number), c = (a - 2026) * 12 + o - 11 + +(s >= 10), l = e > "2027-11-09" ? "12 个账期已结束" : `第 ${c} / 12 账期`, u = Math.round(yt(r, bt, i).total * 100), d = !1, f = /* @__PURE__ */ new Map();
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
var wt = {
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
}, V = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100) / 100, Tt = (e) => Math.round(V(e) * 100), Et = [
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
function Dt(e) {
	let t = {
		...wt,
		rows: wt.rows.map((e) => ({ ...e }))
	};
	if (!e || typeof e != "object") return t;
	let n = e;
	for (let e of Et) {
		let r = n[e];
		typeof r == "number" && Number.isFinite(r) && r >= 0 && (t[e] = V(Math.min(r, 1e8)));
	}
	t.awayMonths = Math.min(12, Math.floor(t.awayMonths)), t.paidDays = Math.min(366, Math.floor(t.paidDays)), t.bufferMonths = Math.min(12, Math.floor(t.bufferMonths)), t.emergencyTargetMonths = Math.min(24, Math.floor(t.emergencyTargetMonths)), t.mode = n.mode === "trip" ? "trip" : "normal", typeof n.bonusAfterTax == "number" && Number.isFinite(n.bonusAfterTax) && n.bonusAfterTax >= 0 && (t.bonusAfterTax = V(Math.min(n.bonusAfterTax, 1e8))), Array.isArray(n.rows) && (t.rows = t.rows.map((e) => {
		let t = n.rows?.find((t) => t && t.id === e.id);
		for (let n of ["normal", "trip"]) {
			let r = t?.[n];
			typeof r == "number" && Number.isFinite(r) && r >= 0 && (e[n] = V(Math.min(r, 1e8)));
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
				return t + Tt(typeof o == "number" && Number.isFinite(o) && o >= 0 ? Math.min(o, 1e8) : a[e]);
			}, 0) / 100, o = i === "normal" ? Math.min(1e3, a) : 0;
			t.rows.find((e) => e.id === "small")[i] = o, t.rows.find((e) => e.id === "daily")[i] = V(a - o);
		}
		t.salary === 13e3 && t.rows.every((e) => {
			let t = wt.rows.find((t) => t.id === e.id);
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
function Ot(e, t, n, r) {
	return !Number.isFinite(r) || r < 0 || r > 1e8 || !e.rows.some((e) => e.id === t) ? e : Dt({
		...e,
		rows: e.rows.map((e) => e.id === t ? {
			...e,
			[n]: r
		} : e)
	});
}
function kt(e, t = e.bonusAfterTax ?? 0) {
	let n = jt(e), r = V(t), i = V(n.annualIncome + r), a = V(n.annualSaving + r), o = V(n.annualEmergency + n.annualSurplus + r), s = V(n.annualRetained + r);
	return {
		bonus: r,
		incomeWithBonus: i,
		fixedTarget: a,
		projectedCash: o,
		projectedAccumulation: s,
		accumulationRate: i > 0 ? s / i : null
	};
}
function At(e, t = []) {
	let n = jt(e)[e.mode], r = V(t.filter((e) => e.direction === "inflow").reduce((e, t) => e + t.amount, 0)), i = V(t.filter((e) => e.direction === "outflow").reduce((e, t) => e + t.amount, 0)), a = V(e.salary + r), o = V(n.totalOutflow + i);
	return {
		inflow: a,
		outflow: o,
		change: V(a - o),
		consumption: n.consumption,
		saving: n.saving,
		extraInflow: r,
		extraOutflow: i
	};
}
function jt(e) {
	let t = 12 - e.awayMonths, n = V(e.allowanceUsd - e.dailySpendUsd), r = V(e.salary * 12), i = V(e.paidDays * n * e.budgetFx), a = V(r + i), o = e.rows.map((n) => ({
		...n,
		annual: (Tt(n.normal) * t + Tt(n.trip) * e.awayMonths) / 100
	})), s = o.find((e) => e.id === "learning"), c = o.filter((e) => e.id !== "learning").map((e) => e.id === "emergency" ? {
		...e,
		id: "emergencyLearning",
		name: "应急&学习金",
		note: "应急储备与学习消费分别核算",
		normal: V(e.normal + (s?.normal ?? 0)),
		trip: V(e.trip + (s?.trip ?? 0)),
		annual: V(e.annual + (s?.annual ?? 0))
	} : e), l = (e) => o.filter((t) => t.kind === e).reduce((e, t) => e + Tt(t.annual), 0) / 100, u = l("consumption"), d = l("investment"), f = l("emergency"), p = V(d + f), m = V(u + p), h = V(a - m), g = V(a - u), _ = (t) => {
		let n = o.filter((e) => e.kind === "consumption").reduce((e, n) => e + Tt(n[t]), 0) / 100, r = o.filter((e) => e.kind !== "consumption").reduce((e, n) => e + Tt(n[t]), 0) / 100, a = t === "trip" && e.awayMonths > 0 ? V(i / e.awayMonths) : 0, s = V(e.salary + a), c = V(n + r);
		return {
			consumption: n,
			saving: r,
			tripNet: a,
			income: s,
			totalOutflow: c,
			surplus: V(s - c)
		};
	}, v = _("normal"), y = _("trip"), b = V(v.surplus * t), x = V(i + (e.salary - y.totalOutflow) * e.awayMonths), S = Math.max(0, -v.surplus), C = V(S * e.bufferMonths), w = V(e.emergencyMonthlyNeed), T = V(w * e.emergencyTargetMonths), E = V(e.emergencyCurrent + f), D = V(n * e.budgetFx), O = D > 0 ? Math.ceil(Math.max(0, V(m - r)) / D) : null;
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
		averageIncome: V(a / 12),
		averageSurplus: V(h / 12),
		savingRate: a > 0 ? p / a : 0,
		netUsd: n,
		dailyNetCny: D,
		normal: v,
		trip: y,
		annualNormalSurplus: b,
		annualTripSurplus: x,
		normalDeficit: S,
		buffer: C,
		basicNeed: w,
		emergencyTarget: T,
		emergencyYearEnd: E,
		emergencyGap: Math.max(0, V(T - E)),
		requiredTripDays: O,
		assumptionsConflict: e.paidDays > e.awayMonths * 31
	};
}
//#endregion
//#region app/annual-budget-plan.tsx
var H = (e) => `¥${e.toLocaleString("zh-CN", { maximumFractionDigits: 2 })}`;
function Mt({ plan: e, onChange: t }) {
	let n = jt(e), r = kt(e), i = e.bonusAfterTax !== null, a = [
		1e4,
		2e4,
		3e4
	].map((t) => kt(e, t)), o = (e) => e === null ? "—" : `${(e * 100).toFixed(1)}%`, s = n.rows.find((e) => e.kind === "investment"), c = n.rows.find((e) => e.kind === "emergency"), l = (e) => e?.normal === e?.trip ? `每月${H(e?.normal ?? 0)}` : `不出差月份${H(e?.normal ?? 0)}、出差月份${H(e?.trip ?? 0)}`;
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "annual-accumulation",
		"aria-labelledby": "annual-accumulation-title",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "annual-subheading",
				children: [/* @__PURE__ */ (0, B.jsx)("h3", {
					id: "annual-accumulation-title",
					children: "更新后的年度积累"
				}), /* @__PURE__ */ (0, B.jsx)("p", { children: "沿用上方分配表；年终奖与额外绩效奖金合计记为税后奖金 B，按全部存下测算。" })]
			}),
			/* @__PURE__ */ (0, B.jsxs)("label", {
				className: "annual-bonus-input",
				children: [
					/* @__PURE__ */ (0, B.jsx)("span", { children: "全年税后额外奖金 B（可选测算）" }),
					/* @__PURE__ */ (0, B.jsx)("input", {
						type: "number",
						min: "0",
						step: "1000",
						value: e.bonusAfterTax ?? "",
						placeholder: "未确定时留空，以 B 表示",
						onChange: (n) => t(Dt({
							...e,
							bonusAfterTax: n.target.value === "" ? null : Number(n.target.value)
						}))
					}),
					/* @__PURE__ */ (0, B.jsx)("small", { children: "输入金额只用于测算；基础预算及已录入账户余额按原口径显示。" })
				]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "annual-table-scroll",
				tabIndex: 0,
				role: "region",
				"aria-label": "年度积累明细横向滚动区域",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "annual-budget-table annual-accumulation-table",
					"aria-label": "更新后的年度积累",
					children: [
						/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "积累项目"
							}),
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "全年金额"
							}),
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "计算口径"
							})
						] }) }),
						/* @__PURE__ */ (0, B.jsxs)("tbody", { children: [
							/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", {
									scope: "row",
									children: "固定投资"
								}),
								/* @__PURE__ */ (0, B.jsx)("td", { children: H(n.annualInvestment) }),
								/* @__PURE__ */ (0, B.jsxs)("td", { children: [l(s), "，属于投入本金"] })
							] }),
							/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", {
									scope: "row",
									children: "固定应急储蓄"
								}),
								/* @__PURE__ */ (0, B.jsx)("td", { children: H(n.annualEmergency) }),
								/* @__PURE__ */ (0, B.jsxs)("td", { children: [l(c), "，属于新增现金储备"] })
							] }),
							/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", {
									scope: "row",
									children: "基础预算剩余"
								}),
								/* @__PURE__ */ (0, B.jsx)("td", { children: H(n.annualSurplus) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: "年末确实未花掉，才算实际积蓄" })
							] }),
							/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", {
									scope: "row",
									children: "年终奖 + 额外绩效奖金"
								}),
								/* @__PURE__ */ (0, B.jsx)("td", { children: i ? H(r.bonus) : "记为 B（待确认）" }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: "税后金额全部存下" })
							] }),
							/* @__PURE__ */ (0, B.jsxs)("tr", {
								className: "annual-subtotal",
								children: [
									/* @__PURE__ */ (0, B.jsx)("th", {
										scope: "row",
										children: "全年固定储蓄投资目标"
									}),
									/* @__PURE__ */ (0, B.jsx)("td", {
										"data-testid": "annual-fixed-accumulation",
										children: i ? H(r.fixedTarget) : `${H(n.annualSaving)} + B`
									}),
									/* @__PURE__ */ (0, B.jsx)("td", { children: "投资 + 应急储蓄 + B；不依赖基础预算剩余" })
								]
							})
						] }),
						/* @__PURE__ */ (0, B.jsx)("tfoot", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "row",
								children: "按预算预计可积累总额"
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								"data-testid": "annual-projected-accumulation",
								children: i ? H(r.projectedAccumulation) : `${H(n.annualRetained)} + B`
							}),
							/* @__PURE__ */ (0, B.jsx)("td", { children: "包含预计余量，不计投资涨跌" })
						] }) })
					]
				})
			}),
			/* @__PURE__ */ (0, B.jsx)("p", {
				className: "annual-budget-note",
				children: "这是全年新增投入与留存金额，不含已有应急金或账户余额。投资本金投入不等于资产一定增值，预计余量需等年末核实。"
			}),
			i && /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "annual-bonus-result",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("span", { children: [
						"按 B = ",
						H(r.bonus),
						" 测算"
					] }),
					/* @__PURE__ */ (0, B.jsx)("strong", { children: r.projectedCash >= 0 ? `预计新增现金积蓄 ${H(r.projectedCash)}` : `预计现金缺口 ${H(-r.projectedCash)}` }),
					/* @__PURE__ */ (0, B.jsxs)("span", { children: [
						"加上投资本金 ",
						H(n.annualInvestment),
						"，预计全年积累 ",
						H(r.projectedAccumulation),
						"，占全年可分配资金 ",
						o(r.accumulationRate),
						"。"
					] })
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "annual-subheading",
				children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "奖金会怎样改变全年储蓄水平？" }), /* @__PURE__ */ (0, B.jsx)("p", { children: "以下仅为不同奖金金额的情景测算，不预测实际奖金金额。" })]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "annual-table-scroll",
				tabIndex: 0,
				role: "region",
				"aria-label": "奖金情景横向滚动区域",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "annual-budget-table annual-bonus-scenarios",
					"aria-label": "税后奖金对全年积累的情景测算",
					children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", {
							scope: "col",
							children: "全年税后额外奖金"
						}),
						/* @__PURE__ */ (0, B.jsx)("th", {
							scope: "col",
							children: "预计新增现金积蓄"
						}),
						/* @__PURE__ */ (0, B.jsx)("th", {
							scope: "col",
							children: "加上投资本金后的全年积累"
						}),
						/* @__PURE__ */ (0, B.jsx)("th", {
							scope: "col",
							children: "占全年可分配资金"
						})
					] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: a.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", {
							scope: "row",
							children: H(e.bonus)
						}),
						/* @__PURE__ */ (0, B.jsx)("td", { children: H(e.projectedCash) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("strong", { children: H(e.projectedAccumulation) }) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("strong", { children: o(e.accumulationRate) }) })
					] }, e.bonus)) })]
				})
			}),
			/* @__PURE__ */ (0, B.jsxs)("p", {
				className: "annual-budget-note",
				children: [
					"新增现金积蓄 = 应急新增",
					H(n.annualEmergency),
					" + 基础预算余量",
					H(n.annualSurplus),
					" + B；比例的分母 = 工资 + 出差净结余 + 该情景的税后奖金。所有金额随上方预算联动。"
				]
			})
		]
	});
}
function Nt({ plan: e, onChange: t, titleId: n, saveAction: r, saveStatus: i }) {
	let a = jt(e), o = (n, r, i) => t(Ot(e, n, r, Number(i)));
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "annual-allocation",
		"aria-labelledby": n,
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "annual-subheading annual-table-heading",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("h3", {
					id: n,
					children: "完整月度与年度分配表"
				}), /* @__PURE__ */ (0, B.jsxs)("p", { children: [
					St,
					" · 全年预算 = 不出差月份金额 × ",
					a.normalMonths,
					" + 出差月份金额 × ",
					e.awayMonths,
					"。",
					/* @__PURE__ */ (0, B.jsx)("span", {
						className: "annual-mobile-hint",
						children: "左右滑动表格查看金额列。"
					})
				] })] }), r]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "annual-table-scroll",
				tabIndex: 0,
				role: "region",
				"aria-label": "完整分配表横向滚动区域",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "annual-budget-table annual-allocation-table",
					"aria-labelledby": n,
					children: [
						/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "项目"
							}),
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "不出差月份"
							}),
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "出差月份"
							}),
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "col",
								children: "全年预算"
							})
						] }) }),
						/* @__PURE__ */ (0, B.jsx)("tbody", { children: a.allocationRows.map((t) => /* @__PURE__ */ (0, B.jsxs)("tr", {
							"data-budget-row": t.id,
							children: [
								/* @__PURE__ */ (0, B.jsxs)("th", {
									scope: "row",
									children: [t.name, [
										"small",
										"daily",
										"emergencyLearning"
									].includes(t.id) && /* @__PURE__ */ (0, B.jsx)("small", { children: t.note })]
								}),
								["normal", "trip"].map((n) => /* @__PURE__ */ (0, B.jsx)("td", {
									className: e.mode === n ? "selected-column" : "",
									children: t.id === "emergencyLearning" ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: H(t[n]) }), ["emergency", "learning"].map((e) => {
										let t = a.rows.find((t) => t.id === e);
										return /* @__PURE__ */ (0, B.jsxs)("label", {
											className: "annual-combined-edit",
											children: [/* @__PURE__ */ (0, B.jsx)("span", { children: e === "emergency" ? "应急" : "学习" }), /* @__PURE__ */ (0, B.jsx)("input", {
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
									})] }) : /* @__PURE__ */ (0, B.jsx)("input", {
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
								/* @__PURE__ */ (0, B.jsx)("td", { children: H(t.annual) })
							]
						}, t.id)) }),
						/* @__PURE__ */ (0, B.jsx)("tfoot", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", {
								scope: "row",
								children: "全部资金分配"
							}),
							/* @__PURE__ */ (0, B.jsx)("td", { children: H(a.normal.totalOutflow) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: H(a.trip.totalOutflow) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: H(a.annualOutflow) })
						] }) })
					]
				})
			}),
			/* @__PURE__ */ (0, B.jsx)("p", {
				className: "annual-budget-note",
				role: "status",
				children: i
			}),
			/* @__PURE__ */ (0, B.jsxs)("p", {
				className: "annual-budget-note",
				children: [
					"小额支付普通月",
					H(a.rows.find((e) => e.id === "small")?.normal ?? 0),
					"、出差月",
					H(a.rows.find((e) => e.id === "small")?.trip ?? 0),
					"。日常使用承接其余生活消费；投资与应急基金合计全年",
					H(a.annualSaving),
					"，其余消费及消费预留合计",
					H(a.annualConsumption),
					"。账户间转账不算消费，基金支付不重复记账。"
				]
			})
		]
	});
}
function Pt({ plan: e, onChange: t, saveAction: n, saveStatus: r }) {
	let i = jt(e), a = i.annualSurplus >= 0 && !i.assumptionsConflict, o = (n, r) => t(Dt({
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
	return /* @__PURE__ */ (0, B.jsxs)("details", {
		className: "annual-budget",
		"aria-labelledby": "annual-budget-toggle",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("summary", {
				className: "annual-budget-toggle",
				id: "annual-budget-toggle",
				children: [
					"全年预算参考 · 12个月（",
					St,
					"）"
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("header", {
				className: "annual-budget-heading",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [
					/* @__PURE__ */ (0, B.jsx)("h2", {
						id: "annual-budget-title",
						children: "普通月收支与全年积累"
					}),
					/* @__PURE__ */ (0, B.jsxs)("p", { children: [
						i.normalMonths,
						"个普通月 + ",
						e.awayMonths,
						"个出差月；全年",
						e.paidDays,
						"个领补贴日，出差期间工资照常发放。"
					] }),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "annual-budget-jump-links",
						children: [/* @__PURE__ */ (0, B.jsx)("a", {
							className: "annual-table-link",
							href: "#annual-allocation-title",
							children: "查看完整分配表 ↓"
						}), /* @__PURE__ */ (0, B.jsx)("a", {
							className: "annual-table-link",
							href: "#annual-accumulation-title",
							children: "查看年度积累与奖金 ↓"
						})]
					})
				] }), /* @__PURE__ */ (0, B.jsx)("span", {
					className: `annual-budget-status ${a ? "positive" : "negative"}`,
					role: "status",
					children: i.assumptionsConflict ? "出差条件需校正" : a ? i.normalDeficit > 0 ? "全年可覆盖，需留周转金" : "普通月与全年预算可覆盖" : "全年存在资金缺口"
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "annual-budget-metrics",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("article", { children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "全年可分配资金" }),
						/* @__PURE__ */ (0, B.jsx)("strong", {
							"data-testid": "annual-income",
							children: H(i.annualIncome)
						}),
						/* @__PURE__ */ (0, B.jsxs)("small", { children: [
							"工资 ",
							H(i.annualSalary),
							" + 出差净结余 ",
							H(i.annualTripNet)
						] })
					] }),
					/* @__PURE__ */ (0, B.jsxs)("article", { children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "全年全部安排" }),
						/* @__PURE__ */ (0, B.jsx)("strong", {
							"data-testid": "annual-outflow",
							children: H(i.annualOutflow)
						}),
						/* @__PURE__ */ (0, B.jsx)("small", { children: "含生活消费、投资本金与应急储备" })
					] }),
					/* @__PURE__ */ (0, B.jsxs)("article", { children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "全年投资与应急储备" }),
						/* @__PURE__ */ (0, B.jsx)("strong", {
							"data-testid": "annual-saving",
							children: H(i.annualSaving)
						}),
						/* @__PURE__ */ (0, B.jsxs)("small", { children: [
							"投资 ",
							H(i.annualInvestment),
							" + 应急 ",
							H(i.annualEmergency)
						] })
					] }),
					/* @__PURE__ */ (0, B.jsxs)("article", {
						className: i.annualSurplus < 0 ? "negative" : "positive",
						children: [
							/* @__PURE__ */ (0, B.jsx)("span", { children: "完成以上安排后的余量" }),
							/* @__PURE__ */ (0, B.jsx)("strong", {
								"data-testid": "annual-surplus",
								children: H(i.annualSurplus)
							}),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"平均每月 ",
								H(i.averageSurplus),
								"，尚未计收益或额外还款"
							] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsx)("p", {
				className: "annual-budget-note",
				children: "以上为基础预算，年终奖与额外绩效奖金另见下方年度积累。"
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "annual-budget-distribution",
				"aria-label": "全年资金分布",
				children: [/* @__PURE__ */ (0, B.jsx)("div", {
					className: "annual-budget-bar",
					"aria-hidden": "true",
					children: l.filter((e) => e.amount > 0).map((e) => /* @__PURE__ */ (0, B.jsx)("span", {
						className: e.className,
						style: { flexGrow: e.amount }
					}, e.label))
				}), /* @__PURE__ */ (0, B.jsx)("div", {
					className: "annual-budget-legend",
					children: l.map((e) => /* @__PURE__ */ (0, B.jsxs)("span", { children: [
						/* @__PURE__ */ (0, B.jsx)("i", { className: e.className }),
						e.label,
						/* @__PURE__ */ (0, B.jsx)("b", { children: H(e.amount) })
					] }, e.label))
				})]
			}),
			/* @__PURE__ */ (0, B.jsx)(Nt, {
				plan: e,
				onChange: t,
				titleId: "annual-allocation-title",
				saveAction: n,
				saveStatus: r
			}),
			/* @__PURE__ */ (0, B.jsxs)("section", {
				className: "annual-months",
				"aria-label": "月份类型现金流对比",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "annual-subheading",
						children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "同一套安排，两种月份现金流" }), /* @__PURE__ */ (0, B.jsx)("p", { children: "点击月份类型，下方总览卡片和预算图表同步切换。" })]
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "annual-month-grid",
						children: [/* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							"aria-pressed": e.mode === "normal",
							"data-testid": "normal-month-mode",
							onClick: () => s("normal"),
							children: [
								/* @__PURE__ */ (0, B.jsxs)("span", { children: [
									"普通月份 · 全年",
									i.normalMonths,
									"个月"
								] }),
								/* @__PURE__ */ (0, B.jsx)("strong", {
									className: i.normal.surplus < 0 ? "negative" : "positive",
									"data-testid": "normal-month-surplus",
									children: H(i.normal.surplus)
								}),
								/* @__PURE__ */ (0, B.jsxs)("small", { children: [
									"工资 ",
									H(e.salary),
									" − 全部安排 ",
									H(i.normal.totalOutflow)
								] }),
								/* @__PURE__ */ (0, B.jsx)("em", { children: i.normal.surplus < 0 ? "每月需要预留出差结余来补足" : "普通月工资可覆盖当前安排" })
							]
						}), /* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							"aria-pressed": e.mode === "trip",
							"data-testid": "trip-month-mode",
							disabled: e.awayMonths === 0,
							onClick: () => s("trip"),
							children: [
								/* @__PURE__ */ (0, B.jsxs)("span", { children: [
									"出差月份 · 全年",
									e.awayMonths,
									"个月"
								] }),
								/* @__PURE__ */ (0, B.jsx)("strong", {
									className: i.trip.surplus < 0 ? "negative" : "positive",
									"data-testid": "trip-month-surplus",
									children: H(i.trip.surplus)
								}),
								/* @__PURE__ */ (0, B.jsxs)("small", { children: [
									"工资 + 平均出差净结余 ",
									H(i.trip.income),
									" − 安排 ",
									H(i.trip.totalOutflow)
								] }),
								/* @__PURE__ */ (0, B.jsx)("em", { children: "按全年净结余平均分摊；到账时间尚未确定" })
							]
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("p", {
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
							H(i.annualTripNet),
							"。"
						]
					}),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "annual-table-scroll annual-cashflow-summary",
						children: /* @__PURE__ */ (0, B.jsxs)("table", {
							className: "annual-budget-table",
							"aria-label": "按分配表重新计算的现金流",
							children: [
								/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", {
										scope: "col",
										children: "现金流核对"
									}),
									/* @__PURE__ */ (0, B.jsx)("th", {
										scope: "col",
										children: "不出差月份"
									}),
									/* @__PURE__ */ (0, B.jsx)("th", {
										scope: "col",
										children: "出差月份平均"
									}),
									/* @__PURE__ */ (0, B.jsx)("th", {
										scope: "col",
										children: "全年"
									})
								] }) }),
								/* @__PURE__ */ (0, B.jsxs)("tbody", { children: [
									/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", {
											scope: "row",
											children: "到手工资"
										}),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(e.salary) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(e.salary) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.annualSalary) })
									] }),
									/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", {
											scope: "row",
											children: "出差净结余"
										}),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(0) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.trip.tripNet) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.annualTripNet) })
									] }),
									/* @__PURE__ */ (0, B.jsxs)("tr", {
										className: "annual-subtotal",
										children: [
											/* @__PURE__ */ (0, B.jsx)("th", {
												scope: "row",
												children: "可分配资金合计"
											}),
											/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.normal.income) }),
											/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.trip.income) }),
											/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.annualIncome) })
										]
									}),
									/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", {
											scope: "row",
											children: "生活支出及未来消费预留"
										}),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.normal.consumption) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.trip.consumption) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.annualConsumption) })
									] }),
									/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", {
											scope: "row",
											children: "投资基金 + 应急基金"
										}),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.normal.saving) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.trip.saving) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.annualSaving) })
									] }),
									/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", {
											scope: "row",
											children: "全部资金分配"
										}),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.normal.totalOutflow) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.trip.totalOutflow) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: H(i.annualOutflow) })
									] })
								] }),
								/* @__PURE__ */ (0, B.jsx)("tfoot", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", {
										scope: "row",
										children: "分配后的现金余量"
									}),
									/* @__PURE__ */ (0, B.jsx)("td", {
										className: i.normal.surplus < 0 ? "negative" : "positive",
										children: H(i.normal.surplus)
									}),
									/* @__PURE__ */ (0, B.jsx)("td", {
										className: i.trip.surplus < 0 ? "negative" : "positive",
										children: H(i.trip.surplus)
									}),
									/* @__PURE__ */ (0, B.jsx)("td", {
										className: i.annualSurplus < 0 ? "negative" : "positive",
										children: H(i.annualSurplus)
									})
								] }) })
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsx)(Mt, {
				plan: e,
				onChange: t
			}),
			/* @__PURE__ */ (0, B.jsxs)("section", {
				className: "annual-reference",
				"aria-label": "执行参考数据",
				children: [/* @__PURE__ */ (0, B.jsx)("div", {
					className: "annual-subheading",
					children: /* @__PURE__ */ (0, B.jsx)("h3", { children: "执行时，先看这几个数" })
				}), /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "annual-reference-grid",
					children: [
						/* @__PURE__ */ (0, B.jsxs)("article", { children: [
							/* @__PURE__ */ (0, B.jsxs)("span", { children: [
								"连续",
								e.bufferMonths,
								"个普通月的周转金"
							] }),
							/* @__PURE__ */ (0, B.jsx)("strong", {
								"data-testid": "ordinary-month-buffer",
								children: H(i.buffer)
							}),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"每月缺口",
								H(i.normalDeficit),
								" × ",
								e.bufferMonths,
								"个月；仅计算预算缺口，不代表无需保留付款周转现金。"
							] })
						] }),
						/* @__PURE__ */ (0, B.jsxs)("article", { children: [
							/* @__PURE__ */ (0, B.jsx)("span", { children: "全年普通月需要补足" }),
							/* @__PURE__ */ (0, B.jsx)("strong", { children: H(i.normalDeficit * i.normalMonths) }),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"出差月份合计余量",
								H(i.annualTripSurplus),
								"；未计额外还款及预算外开销。"
							] })
						] }),
						/* @__PURE__ */ (0, B.jsxs)("article", { children: [
							/* @__PURE__ */ (0, B.jsx)("span", { children: "投资与应急占可分配资金" }),
							/* @__PURE__ */ (0, B.jsxs)("strong", { children: [(i.savingRate * 100).toFixed(1), "%"] }),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"全年投入",
								H(i.annualSaving),
								"；旅游、伴侣基金不计入这项储蓄。"
							] })
						] }),
						/* @__PURE__ */ (0, B.jsxs)("article", { children: [
							/* @__PURE__ */ (0, B.jsx)("span", { children: "全年月均可分配资金" }),
							/* @__PURE__ */ (0, B.jsx)("strong", { children: H(i.averageIncome) }),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"年度平均值；普通月份到账工资仍为",
								H(e.salary),
								"。"
							] })
						] }),
						/* @__PURE__ */ (0, B.jsxs)("article", { children: [
							/* @__PURE__ */ (0, B.jsx)("span", { children: "应急金全年后参考余额" }),
							/* @__PURE__ */ (0, B.jsx)("strong", {
								"data-testid": "emergency-year-end",
								children: H(i.emergencyYearEnd)
							}),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"期初参考",
								H(e.emergencyCurrent),
								" + 全年新增",
								H(i.annualEmergency),
								"，假设不动用、不计收益。"
							] })
						] }),
						/* @__PURE__ */ (0, B.jsxs)("article", { children: [
							/* @__PURE__ */ (0, B.jsxs)("span", { children: [e.emergencyTargetMonths, "个月应急目标"] }),
							/* @__PURE__ */ (0, B.jsx)("strong", {
								"data-testid": "emergency-target-floor",
								children: H(i.emergencyTarget)
							}),
							/* @__PURE__ */ (0, B.jsxs)("small", { children: [
								"统一必要支出基数",
								H(i.basicNeed),
								" / 月 × ",
								e.emergencyTargetMonths,
								"个月。全年参考余额距目标仍差",
								H(i.emergencyGap),
								"。"
							] })
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: `annual-budget-conclusion ${a ? "" : "annual-budget-warning"}`,
				children: [
					/* @__PURE__ */ (0, B.jsx)("strong", { children: i.assumptionsConflict ? "计算条件需校正，暂不判断年度是否覆盖。" : a ? `全年投入${H(i.annualSaving)}后，仍留${H(i.annualSurplus)}额外现金。` : `按当前条件，全年仍缺${H(Math.max(0, -i.annualSurplus))}。` }),
					/* @__PURE__ */ (0, B.jsx)("p", { children: "年度可覆盖不代表每月现金充足。出差结余到账后先保留周转金；实际出差月份及补贴到账日期未确定，因此这里展示月份类型预算，不推定逐月到账余额。" }),
					a && /* @__PURE__ */ (0, B.jsxs)("p", { children: [
						"如果额外余量也保留，全年可用于投资本金和新增现金储备的资金合计",
						H(i.annualRetained),
						"；这是投入与留存金额，不代表投资资产一定增值。"
					] }),
					e.awayMonths > 0 && i.requiredTripDays !== null && /* @__PURE__ */ (0, B.jsxs)("p", { children: [
						i.requiredTripDays > 0 ? `保持当前出差月份和各项预算时，全年至少需约${i.requiredTripDays}个领补贴日才能覆盖` : "按当前月份类型安排，基础工资即可覆盖全年预算",
						"；汇率",
						e.budgetFx.toFixed(2),
						"是预算参数。"
					] }),
					i.assumptionsConflict && /* @__PURE__ */ (0, B.jsx)("p", {
						role: "alert",
						children: "领补贴天数超过所填出差月份可容纳的自然日，请校正计算条件。"
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("details", {
				className: "annual-budget-settings",
				children: [
					/* @__PURE__ */ (0, B.jsx)("summary", { children: "查看和修改计算条件" }),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "annual-budget-inputs",
						children: c.map((t) => /* @__PURE__ */ (0, B.jsxs)("label", { children: [
							/* @__PURE__ */ (0, B.jsx)("span", { children: t.label }),
							/* @__PURE__ */ (0, B.jsx)("input", {
								"aria-label": t.label,
								type: "number",
								min: "0",
								step: t.step,
								value: e[t.key],
								onChange: (e) => o(t.key, e.target.value)
							}),
							/* @__PURE__ */ (0, B.jsx)("small", { children: t.unit })
						] }, t.key))
					}),
					/* @__PURE__ */ (0, B.jsx)("p", { children: "预算汇率仅用于测算。每天出差开销已从补贴中扣除，不再加进人民币支出。本地餐饮与交通按分配表预留；公司旧借款还款未计入此年度方案，实际欠款与账户余额仍在账本记录。" })
				]
			})
		]
	});
}
//#endregion
//#region app/liquidity-model.ts
var Ft = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100) / 100;
function It(e, t) {
	let n = Ft(e.filter((e) => e.liquid).reduce((e, t) => e + t.balance, 0)), r = e.filter((e) => e.liquid && e.reserve && e.balance > 0).map((e) => ({
		id: `account-${e.id}`,
		name: e.name,
		amount: e.balance,
		source: e.reserve
	})), i = Ft(r.reduce((e, t) => e + t.amount, 0)), a = /* @__PURE__ */ new Map(), o = 0;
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
	let c = Ft(r.reduce((e, t) => e + t.amount, 0));
	return {
		liquidCash: n,
		accountReserved: i,
		projectReserved: Ft(c - i),
		reserved: c,
		available: Ft(n - c),
		overallocated: Ft(s),
		unlinkedCount: o,
		deductions: r
	};
}
//#endregion
//#region app/expense-period.ts
function U(e) {
	if (Number(e.slice(8, 10)) >= 10) return e.slice(0, 7);
	let t = Number(e.slice(0, 4)), n = Number(e.slice(5, 7));
	return `${n === 1 ? t - 1 : t}-${String(n === 1 ? 12 : n - 1).padStart(2, "0")}`;
}
function Lt(e, t) {
	return new Date(Date.UTC(Number(e.slice(0, 4)), Number(e.slice(5, 7)) - 1 + t, 10)).toISOString().slice(0, 7);
}
function Rt(e) {
	return {
		start: `${e}-10`,
		end: `${Lt(e, 1)}-09`
	};
}
//#endregion
//#region app/finance-review-model.ts
var W = [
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
], zt = {
	week: "周复盘",
	month: "月复盘",
	quarter: "季度复盘"
}, Bt = {
	cash: "现金及存款",
	investments: "证券账户总资产",
	otherAssets: "其他个人资产",
	debt: "个人负债"
};
function Vt(e, t) {
	return Math.round(e.value * (e.currency === "USD" ? t.fxUsd : e.currency === "HKD" ? t.fxHkd : 1) * 100) / 100;
}
function Ht(e) {
	return e.holdings.reduce((t, n) => t + Math.round(Vt(n, e) * 100), 0) / 100;
}
function Ut(e, t) {
	let n = e.investments, r = t?.investments;
	return [...new Set([...(n?.holdings ?? []).map((e) => e.id), ...(r?.holdings ?? []).map((e) => e.id)])].map((e) => {
		let t = n?.holdings.find((t) => t.id === e), i = r?.holdings.find((t) => t.id === e), a = t && n ? Vt(t, n) : null, o = i && r ? Vt(i, r) : null;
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
var Wt = {
	projects: "大花费项目",
	bills: "账单与订阅",
	balance: "资产负债明细"
};
function Gt(e, t) {
	return Object.hasOwn(e.payments ?? {}, t.slice(0, 7));
}
function Kt(e, t) {
	let n = e.date, r = t.slice(0, 7);
	for (; n && n.slice(0, 7) < r;) {
		let t = n.slice(0, 7), r = e.payments?.[t];
		if (!r || r.slice(0, 7) !== t || sn(r, n) === null) break;
		let i = an(n);
		i.setUTCDate(1), i.setUTCMonth(i.getUTCMonth() + 2, 0), i.setUTCDate(Math.min(Number(n.slice(8)), i.getUTCDate())), n = rn(i);
	}
	return n === e.date ? e : {
		...e,
		date: n
	};
}
function qt(e, t, n, r = "") {
	let i = t.slice(0, 7), a = { ...e.payments };
	if (r && (an(r), !r.startsWith(i + "-") || r > t)) throw Error("实缴日期须在复盘当月，且不晚于复盘截至日。");
	return n ? a[i] = r : delete a[i], { payments: a };
}
function Jt(e) {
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
function Yt(e, t) {
	return [
		"projects",
		"bills",
		"assets",
		"debts",
		"holdings"
	].every((n) => JSON.stringify(e[n]) === JSON.stringify(t[n]));
}
function Xt(e, t) {
	if (!e) return Jt(t);
	if (Yt(e, t)) return e;
	let n = Jt(t), r = (n) => JSON.stringify(e[n]) === JSON.stringify(t[n]);
	return n.checks = {
		projects: r("projects") && e.checks.projects,
		bills: r("bills") && e.checks.bills,
		balance: r("assets") && r("debts") && r("holdings") && e.checks.balance
	}, n.notes = { ...e.notes }, n;
}
var Zt = 864e5, Qt = (e) => Math.round((e + 2 ** -52 * Math.abs(e)) * 100), G = (e) => e.reduce((e, t) => e + Qt(t), 0) / 100;
function $t(e) {
	return e.some((e) => e.balance === null || !Number.isFinite(e.balance) || e.balance < 0) ? null : G(e.filter((e) => e.included).map((e) => e.balance));
}
function en(e, t, n) {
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
			cash: $t(r)
		}
	};
}
function tn(e, t) {
	let n = e.accounts ?? [], r = t?.accounts ?? [];
	return [...new Set([...n.map((e) => e.id), ...r.map((e) => e.id)])].map((e) => {
		let t = n.find((t) => t.id === e), i = r.find((t) => t.id === e);
		return {
			id: e,
			name: t?.name ?? i.name,
			purpose: t?.purpose ?? i.purpose,
			current: t?.balance ?? null,
			previous: i?.balance ?? null,
			delta: t && i ? G([t.balance, -i.balance]) : null,
			included: t?.included ?? null,
			note: t?.note ?? "",
			status: t ? i ? t.included === i.included ? "同口径" : "计入范围变化" : "无上期账户基准" : "本期未记录"
		};
	});
}
var K = (e) => new Intl.NumberFormat("zh-CN", {
	style: "currency",
	currency: "CNY",
	maximumFractionDigits: 2
}).format(e), nn = (e) => e === null ? "无上期基准" : `${e > 0 ? "+" : ""}${K(e)}`, rn = (e) => e.toISOString().slice(0, 10);
function an(e) {
	if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e)) throw Error("日期须为 YYYY-MM-DD");
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	if (!Number.isFinite(t.getTime()) || rn(t) !== e) throw Error(`无效日期：${e}`);
	return t;
}
function on(e = /* @__PURE__ */ new Date()) {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Shanghai",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).format(e);
}
function sn(e, t = on()) {
	try {
		return (an(e).getTime() - an(t).getTime()) / Zt;
	} catch {
		return null;
	}
}
function cn(e, t = on()) {
	let n = sn(e, t);
	return n === null ? "日期待补" : n < 0 ? `已过 ${-n} 天，待核实` : n === 0 ? "今天" : `${n} 天后`;
}
function ln(e, t, n = 1) {
	let r = an(t), i, a;
	if (e === "week") i = /* @__PURE__ */ new Date(r.getTime() - (r.getUTCDay() + 6) % 7 * Zt), a = new Date(i.getTime() + 6 * Zt);
	else if (e === "month" && n === 10) {
		let e = r.getUTCMonth() - +(r.getUTCDate() < 10);
		i = new Date(Date.UTC(r.getUTCFullYear(), e, 10)), a = new Date(Date.UTC(r.getUTCFullYear(), e + 1, 9));
	} else {
		let t = e === "quarter" ? Math.floor(r.getUTCMonth() / 3) * 3 : r.getUTCMonth();
		i = new Date(Date.UTC(r.getUTCFullYear(), t, 1)), a = new Date(Date.UTC(r.getUTCFullYear(), t + (e === "quarter" ? 3 : 1), 0));
	}
	return {
		start: rn(i),
		end: t,
		limit: rn(a)
	};
}
function un(e = "week", t = on(), n = 1) {
	let { start: r } = ln(e, t, n);
	return {
		type: e,
		start: r,
		end: t,
		...e === "month" && n === 10 ? { monthStartDay: n } : {},
		income: null,
		amounts: Object.fromEntries(W.map((e) => [e.id, null])),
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
function q(e) {
	return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function dn(e) {
	let t = q(e), n = (e) => {
		if (typeof e != "number" || !Number.isFinite(e) || e < 0 || e > 0xe8d4a51000) throw Error("关键事项金额须为有效非负数");
		return Qt(e) / 100;
	}, r = (e) => e === "" ? "" : (an(e), e), i = (e) => {
		if (!Array.isArray(e)) throw Error("关键事项明细须为列表");
		let t = /* @__PURE__ */ new Set();
		return e.map((e) => {
			let n = q(e);
			if (typeof n.id != "string" || !n.id.trim() || t.has(n.id) || typeof n.name != "string" || !n.name.trim()) throw Error("关键事项名称与唯一编号须完整");
			return t.add(n.id), {
				...n,
				id: n.id,
				name: n.name
			};
		});
	}, a = q(t.checks), o = q(t.notes);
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
		checks: Object.fromEntries(Object.keys(Wt).map((e) => [e, a[e] === !0])),
		notes: Object.fromEntries(Object.keys(Wt).map((e) => [e, typeof o[e] == "string" ? o[e] : ""]))
	};
}
function fn(e) {
	let t = q(e);
	if (![
		"week",
		"month",
		"quarter"
	].includes(String(t.type))) throw Error("请选择周、月或季度");
	let n = t.type;
	an(t.start), an(t.end);
	let r = t.start, i = t.end;
	if (t.monthStartDay !== void 0 && (n !== "month" || ![1, 10].includes(Number(t.monthStartDay)) || typeof t.monthStartDay != "number")) throw Error("月度起算日须为1号或10号");
	let a = t.monthStartDay === 10 ? 10 : 1;
	if (ln(n, i, a).start !== r || r > i) throw Error("日期须从本周周一、所选月度起算日或本季度首日开始，不能跨周期");
	let o = (e, t, n = !1) => {
		if (typeof e != "number" || !Number.isFinite(e) || Math.abs(e) > 0xe8d4a51000 || n && e < 0) throw Error(`请填写${t}；确实没有时填 0，空白不代表 0`);
		return Qt(e) / 100;
	}, s = q(t.amounts), c = q(t.notes), l = q(t.balances), u;
	if (t.accounts !== void 0) {
		if (!Array.isArray(t.accounts)) throw Error("账户快照须为列表");
		let e = /* @__PURE__ */ new Set();
		if (u = t.accounts.map((t) => {
			let n = q(t);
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
		}), o(l.cash, "现金及存款", !0) !== $t(u)) throw Error("现金及存款须与计入的账户余额合计一致");
	}
	let d;
	if (t.budget !== void 0) {
		let e = q(t.budget);
		if (n !== "month" || !["normal", "trip"].includes(String(e.mode))) throw Error("月度预算参考须注明普通月或出差月");
		let r = q(e.amounts);
		d = {
			mode: e.mode,
			amounts: Object.fromEntries(W.map((e) => [e.id, o(r[e.id], `${e.name}月预算`, !0)]))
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
		amounts: Object.fromEntries(W.map((e) => [e.id, o(s[e.id], e.name)])),
		notes: Object.fromEntries(W.map((e) => [e.id, typeof c[e.id] == "string" ? c[e.id] : ""])),
		balances: Object.fromEntries(Object.entries(Bt).map(([e, t]) => [e, o(l[e], t, !0)])),
		summary: typeof t.summary == "string" ? t.summary : "",
		...d ? { budget: d } : {},
		...u ? { accounts: u } : {},
		...n === "week" && typeof t.overallChange == "string" && t.overallChange.trim() ? { overallChange: t.overallChange } : {},
		...t.focus === void 0 ? {} : { focus: dn(t.focus) }
	};
	if (t.expenseMonthSplit !== void 0) {
		if (n !== "week" || U(r) === U(i)) throw Error("支出月份归属仅用于跨10日账期的周复盘。");
		let e = q(t.expenseMonthSplit);
		if (Object.keys(e).some((e) => !W.some((t) => t.flow === "expense" && t.id === e))) throw Error("跨月支出分类无效。");
		f.expenseMonthSplit = Object.fromEntries(Object.entries(e).map(([e, t]) => [e, o(t, `${e}跨月归属金额`)]));
	}
	if (t.monthlyProjectPaid !== void 0) {
		if (n !== "month") throw Error("月度项目实付快照仅用于月度复盘。");
		f.monthlyProjectPaid = o(t.monthlyProjectPaid, "月度项目实付");
	}
	if (t.monthlyModules !== void 0) {
		if (n !== "month") throw Error("月度模块快照仅用于月度复盘。");
		f.monthlyModules = J(t.monthlyModules, r, i);
	}
	if (t.monthlyModuleBaseline !== void 0) {
		if (n !== "month" || a !== 10) throw Error("月度模块对比基准仅用于10号账期月报。");
		let e = q(t.monthlyModuleBaseline), i = rn(new Date(an(r).getTime() - Zt)), o = ln("month", i, 10);
		if (e.start !== o.start || e.end !== i) throw Error("月度模块基准须为紧邻的上一账期。");
		f.monthlyModuleBaseline = {
			start: o.start,
			end: i,
			modules: J(e.modules, o.start, i)
		};
	}
	if (t.investments !== void 0) {
		let e = q(t.investments), n = /* @__PURE__ */ new Set();
		if (!Array.isArray(e.holdings)) throw Error("投资明细须为列表");
		let r = o(e.fxUsd, "美元汇率", !0), i = o(e.fxHkd, "港币汇率", !0);
		if (r <= 0 || i <= 0) throw Error("汇率须大于0");
		if (f.investments = {
			fxUsd: r,
			fxHkd: i,
			holdings: e.holdings.map((e) => {
				let t = q(e);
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
		}, Ht(f.investments) !== f.balances.investments) throw Error("证券账户总资产须等于逐账户明细折人民币合计");
	}
	if (t.goals !== void 0) {
		let e = /* @__PURE__ */ new Set();
		if (!Array.isArray(t.goals)) throw Error("目标余额须为列表");
		f.goals = t.goals.map((t) => {
			let n = q(t);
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
			let n = q(e);
			if (an(n.date), typeof n.id != "string" || !n.id || t.has(n.id) || String(n.date) < r || String(n.date) > i) throw Error("日期收支快照重复或不属于本期");
			if (t.add(n.id), (n.flow !== "income" || n.group !== "income") && (n.flow !== "expense" || !W.some((e) => e.flow === "expense" && e.id === n.group))) throw Error("日期收支快照分类未确认");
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
		if (f.ledger = p(t.ledger), G(f.ledger.filter((e) => e.group === "income").map((e) => e.amount)) !== f.income || W.filter((e) => e.flow === "expense").some((e) => G(f.ledger.filter((t) => t.group === e.id).map((e) => e.amount)) !== f.amounts[e.id])) throw Error("复盘收支与日期明细不一致，请重新带入或改为手填");
		if (Object.entries(f.expenseMonthSplit ?? {}).some(([e, t]) => G(f.ledger.filter((t) => t.group === e && U(t.date) === U(r)).map((e) => e.amount)) !== t)) throw Error("账期归属与日期明细不一致，请重新带入或改为手填。");
	}
	if (t.incomeLedger !== void 0) {
		let e = p(t.incomeLedger);
		if (e.some((e) => e.flow !== "income") || G(e.map((e) => e.amount)) !== f.income) throw Error("本期收入与收入日期明细不一致");
		if (f.ledger && JSON.stringify(e) !== JSON.stringify(f.ledger.filter((e) => e.flow === "income"))) throw Error("两份收入快照不一致，请重新核对");
		f.ledger || (f.incomeLedger = e);
	}
	return f;
}
function J(e, t, n) {
	let r = q(e), i = {};
	if (!e || typeof e != "object" || Array.isArray(e) || Object.keys(r).some((e) => ![
		"accounts",
		"investments",
		"projects",
		"bills"
	].includes(e))) throw Error("月度模块快照格式无效。");
	for (let e of Object.keys(r)) {
		let a = q(r[e]);
		an(a.asOf);
		let o = a.asOf, s = a.savedAt;
		if (o < t || o > n || typeof s != "string" || !Number.isFinite(Date.parse(s))) throw Error("月度模块快照日期不属于该账期。");
		let c = {
			asOf: o,
			savedAt: s,
			note: typeof a.note == "string" ? a.note : ""
		}, l = {
			...un("week", o),
			income: 0,
			amounts: Object.fromEntries(W.map((e) => [e.id, 0])),
			balances: {
				cash: 0,
				investments: 0,
				otherAssets: 0,
				debt: 0
			}
		};
		if (e === "accounts") {
			if (!Array.isArray(a.data)) throw Error("账户快照须为列表");
			let e = G(a.data.map(q).filter((e) => e.included === !0).map((e) => Number(e.balance))), t = fn({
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
			let e = q(a.data);
			if (!Array.isArray(e.holdings)) throw Error("投资明细须为列表");
			let t = G(e.holdings.map(q).map((t) => Number(t.value) * Number(t.currency === "USD" ? e.fxUsd : t.currency === "HKD" ? e.fxHkd : 1))), n = fn({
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
			let t = dn({
				...Jt({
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
function pn(e, t) {
	return [...e.filter((e) => e.id !== t.id), t].sort((e, t) => t.end.localeCompare(e.end) || e.id.localeCompare(t.id));
}
function mn(e) {
	let t = q(e), n = Array.isArray(e) ? e : Array.isArray(t.records) ? t.records : t.type ? [t] : null;
	if (!n) throw Error("请选择周期复盘 JSON 文件");
	return n.reduce((e, t) => pn(e, fn(t)), []);
}
function hn(e, t) {
	let n = G(W.filter((e) => e.flow === "expense").map((t) => e.amounts[t.id])), r = e.type === "week" ? yt(t ?? e.focus?.projects ?? [], e.start, e.end).total : e.monthlyProjectPaid ?? 0, i = G([n, r]), a = G([
		e.balances.cash,
		e.balances.investments,
		e.balances.otherAssets
	]);
	return {
		income: e.income,
		ordinary: n,
		projectPaid: r,
		spending: i,
		surplus: G([e.income, -i]),
		assets: a,
		netWorth: G([a, -e.balances.debt]),
		days: (an(e.end).getTime() - an(e.start).getTime()) / Zt + 1
	};
}
function gn(e) {
	return e.filter((e) => e.type === "week").sort((e, t) => t.end.localeCompare(e.end) || t.savedAt.localeCompare(e.savedAt))[0];
}
function _n(e = []) {
	let t = e.filter((e) => {
		if (e.included === !1 || e.includedInPersonal === !1 || e.liquid === !1) return !1;
		let t = `${e.name} ${e.purpose}`;
		return /工资主账户|日常使用|小额支付|日常零钱/.test(t) && !/投资|证券|股票|应急|学习|旅游|旅行|父母|伴侣/.test(t);
	});
	return {
		rows: t,
		total: t.length ? G(t.map((e) => e.balance)) : null
	};
}
function vn(e, t) {
	let n = _n(e), r = _n(t), i = n.total !== null && r.total !== null && n.rows.length === r.rows.length && n.rows.every((e) => r.rows.some((t) => t.id === e.id));
	return {
		...n,
		delta: i ? G([n.total, -r.total]) : null
	};
}
function yn(e) {
	return (e.ledger ?? e.incomeLedger)?.filter((e) => e.flow === "income");
}
function bn(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e.filter((e) => e.type === "week")) {
		let e = n.get(t.start);
		(!e || t.savedAt > e.savedAt || t.savedAt === e.savedAt && t.end > e.end) && n.set(t.start, t);
	}
	let r = [...n.values()].sort((e, t) => e.start.localeCompare(t.start)), i = r.map((e, n) => {
		let i = hn(e, t), a = r[n - 1], o = a ? hn(a, t) : void 0, s = a && sn(e.start, a.start) === 7, c = s && o?.days === i.days;
		return {
			record: e,
			...i,
			comparison: a ? s ? c ? "较上周" : "天数不同" : "中间缺周" : "首次基准",
			changes: c ? {
				income: G([i.income, -o.income]),
				spending: G([i.spending, -o.spending]),
				surplus: G([i.surplus, -o.surplus])
			} : null
		};
	}), a = r.at(-1);
	if (!a) return {
		rows: i,
		month: null
	};
	let o = ln("month", a.end, 10), s = 0, c = 0, l = !1;
	for (let e of r.filter((e) => e.end >= o.start && e.start <= o.end)) {
		let t = e.start > o.start ? e.start : o.start, n = e.end < o.end ? e.end : o.end;
		if (e.start >= o.start && e.end <= o.end) s = G([s, e.income]), c += sn(n, t) + 1;
		else {
			let r = yn(e);
			r ? (s = G([s, ...r.filter((e) => e.date >= t && e.date <= n).map((e) => e.amount)]), c += sn(n, t) + 1) : l = !0;
		}
	}
	return {
		rows: i,
		month: {
			...o,
			income: s,
			coveredDays: c,
			days: sn(o.end, o.start) + 1,
			boundaryMissing: l
		}
	};
}
function xn(e, t, n, r = []) {
	an(t), an(n);
	let i = [];
	for (let a = t; a <= n;) {
		let t = ln("week", a).limit, o = t < n ? t : n, s = e.filter((e) => e.date >= a && e.date <= o), c = G(s.filter((e) => e.flow === "income" && e.categoryId === "salary").map((e) => e.amount)), l = G(s.filter((e) => e.flow === "income" && e.categoryId === "otherIncome").map((e) => e.amount)), u = yt(r, a, o), d = s.length + u.rows.length, f = G([...s.filter((e) => e.flow === "expense").map((e) => e.amount), u.total]), p = G([
			c,
			l,
			-f
		]), m = (an(o).getTime() - an(a).getTime()) / Zt + 1, h = i.at(-1);
		i.push({
			start: a,
			end: o,
			days: m,
			count: d,
			salary: c,
			other: l,
			spending: f,
			surplus: p,
			surplusDelta: h && h.count && d && h.days === m ? G([p, -h.surplus]) : null
		}), a = rn(new Date(an(o).getTime() + Zt));
	}
	return i;
}
function Sn(e, t, n) {
	let r = (e) => typeof e == "number" ? K(e) : String(e || "未填写");
	return [...e.flatMap((e) => {
		let i = t.find((t) => t.id === e.id);
		if (!i) return [`新增登记：${e.name}`];
		let a = n.filter(([t]) => e[t] !== i[t]).map(([t, n]) => `${n} ${r(i[t])} → ${r(e[t])}`);
		return e.name !== i.name && a.unshift(`名称 ${i.name} → ${e.name}`), a.length ? [`${e.name}：${a.join("，")}`] : [];
	}), ...t.filter((t) => !e.some((e) => e.id === t.id)).map((e) => `${e.name}：已移出本期清单，处理状态待确认`)];
}
function Cn(e, t, n) {
	let r = hn(e, n), i = t ? hn(t, n) : null, a = e.focus, o = t?.focus, s = (e, t) => t === void 0 ? "无上期基准" : `较上期 ${nn(G([e, -t]))}`, c = (t) => t ? (an(t).getTime() - an(e.end).getTime()) / Zt : null, l = (e) => G(e.map((e) => e.actualDate ? 0 : Math.max(0, G([e.target, -e.current])))), u = {
		projects: a?.checks.projects && o?.checks.projects ? Sn(a.projects, o.projects, [
			["target", "目标"],
			["current", "实际"],
			["dueDate", "预算日期"],
			["actualDate", "实际日期"]
		]) : [],
		bills: a?.checks.bills && o?.checks.bills ? Sn(a.bills, o.bills, [
			["amount", "登记金额"],
			["date", "提醒日期"],
			["kind", "类型"]
		]) : [],
		balance: a?.checks.balance && o?.checks.balance ? [
			...Sn(a.assets, o.assets, [["amount", "补录资产"]]),
			...Sn(a.debts, o.debts, [["amount", "负债余额"]]),
			...a.holdings === o.holdings ? [] : [`持仓参考市值：${s(a.holdings, o.holdings)}（不直接视为投资收益）`]
		] : []
	}, d = (a?.projects ?? []).filter((e) => !e.actualDate && e.target > e.current && c(e.dueDate) !== null && c(e.dueDate) >= 0 && c(e.dueDate) <= 30).sort((e, t) => e.dueDate.localeCompare(t.dueDate)), f = (a?.projects ?? []).filter((e) => !e.actualDate && c(e.dueDate) !== null && c(e.dueDate) < 0), p = (a?.bills ?? []).filter((e) => !Gt(e, e.date)), m = p.filter((e) => c(e.date) !== null && c(e.date) >= 0 && c(e.date) <= 7).sort((e, t) => e.date.localeCompare(t.date)), h = p.filter((e) => c(e.date) !== null && c(e.date) < 0), g = (e) => a ? a.checks[e] ? o?.checks[e] ? u[e].length ? `${u[e].length} 项变化` : "登记未变" : "首次基准" : "待核对" : "未提供", _ = (e) => a ? a.checks[e] ? o?.checks[e] ? "" : "暂无已核对的上期明细，仅建立本期基准。" : "带入的登记数据尚未核对，不能据此确认本期变化。" : "本期没有这项快照，不按 0 或没有变化处理。", v = W.filter((e) => e.flow === "expense").map((n) => ({
		name: n.name,
		delta: t ? G([e.amounts[n.id], -t.amounts[n.id]]) : 0
	})).filter((e) => e.delta !== 0).sort((e, t) => Math.abs(t.delta) - Math.abs(e.delta)), y = a ? G(a.debts.map((e) => e.amount)) : null, b = (e) => e.filter(Boolean), x = [
		{
			id: "flows",
			title: "收入与支出",
			state: i ? i.days === r.days ? "本期对比" : `本期 ${r.days} 天 / 上期 ${i.days} 天` : "首次基准",
			summary: `收入 ${K(r.income)}（${s(r.income, i?.income)}）；消费 ${K(r.spending)}（${s(r.spending, i?.spending)}）；结余 ${K(r.surplus)}。`,
			details: b([
				...(yn(e) ?? []).map((e) => `${e.date} ${e.categoryId === "salary" ? "工资到账" : "其他收入"} ${K(e.amount)}${e.note ? `：${e.note}` : ""}`),
				...v.slice(0, 2).map((e) => `${e.name} ${nn(e.delta)}`),
				i && i.days !== r.days ? `本期 ${r.days} 天 / 上期 ${i.days} 天；日均消费 ${K(r.spending / r.days)} / ${K(i.spending / i.days)}，总额不直接代表消费强度。` : ""
			])
		},
		{
			id: "projects",
			title: "大花费项目",
			state: g("projects"),
			summary: a?.checks.projects ? `${a.projects.length} 项，资金缺口 ${K(l(a.projects))}（${s(l(a.projects), o?.checks.projects ? l(o.projects) : void 0)}）；未来 30 天 ${d.length} 项待筹资。` : _("projects"),
			details: b([
				_("projects"),
				...u.projects,
				...d.slice(0, 2).map((e) => `${e.name} · ${e.dueDate} · 缺口 ${K(Math.max(0, G([e.target, -e.current])))}`),
				f.length ? `${f.length} 项日期已过：${f.slice(0, 2).map((e) => e.name).join("、")}；需核实是否完成、取消或延期，不直接认定欠款。` : "",
				a?.projects.some((e) => !e.dueDate) ? "有项目尚未填写截止日期，暂不能判断其资金准备期限。" : "",
				a?.notes.projects ?? ""
			])
		},
		{
			id: "bills",
			title: "账单与订阅",
			state: g("bills"),
			summary: a?.checks.bills ? `${a.bills.length} 项登记，未来 7 天 ${m.length} 项到期提醒，登记金额 ${K(G(m.map((e) => e.amount)))}。` : _("bills"),
			details: b([
				_("bills"),
				...u.bills,
				...m.slice(0, 2).map((e) => `${e.name} · ${e.date} · ${K(e.amount)} · ${e.kind}`),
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
			summary: `个人资产 ${K(r.assets)}（${s(r.assets, i?.assets)}）；负债 ${K(e.balances.debt)}（${s(e.balances.debt, t?.balances.debt)}）；净资产 ${s(r.netWorth, i?.netWorth)}。`,
			details: b([
				_("balance"),
				...u.balance,
				a?.checks.balance && y !== e.balances.debt ? `登记负债 ${K(y)} 与填写的个人负债 ${K(e.balances.debt)} 不一致，需核对遗漏或口径。` : "",
				a?.notes.balance ?? ""
			])
		}
	], S = [];
	return a?.checks.bills && m[0] && S.push(`核对 ${m[0].date} 的“${m[0].name}”提醒（${K(m[0].amount)}），确认是否需要付款、续费或处理到期事项。`), a?.checks.projects && d[0] && S.push(`“${d[0].name}”截至 ${d[0].dueDate} 尚有 ${K(Math.max(0, G([d[0].target, -d[0].current])))} 资金缺口，确定补足或调整计划。`), a?.checks.balance && y !== e.balances.debt && S.push("先核对资产负债表与本期负债合计的差异，避免遗漏借款或重复记录。"), (a?.checks.projects && f.length || a?.checks.bills && h.length) && S.push("清理已过日期的项目与提醒，确认完成、支付或延期状态；不要直接当作欠款。"), {
		highlights: x,
		actions: S
	};
}
function wn(e, t, n) {
	let r = t.filter((t) => t.type === e.type && (e.type !== "month" || (t.monthStartDay ?? 1) === (e.monthStartDay ?? 1)) && t.end < e.start).sort((e, t) => t.end.localeCompare(e.end))[0], i = hn(e, n), a = r ? hn(r, n) : null, o = W.map((t) => ({
		...t,
		amount: e.amounts[t.id],
		previous: r?.amounts[t.id] ?? null,
		delta: r ? G([e.amounts[t.id], -r.amounts[t.id]]) : null,
		note: e.notes[t.id] || (e.ledger ?? []).filter((e) => e.group === t.id && e.note.trim()).map((e) => `${e.date} ${e.name} ${K(e.amount)}：${e.note}`).join("；")
	})), s = r ? an(e.start).getTime() - an(r.end).getTime() === Zt : !1, c = a ? G([i.netWorth, -a.netWorth]) : null, l = s && c !== null ? G([c, -i.surplus]) : null, u = ["投资基金填净投入，应急基金填净转入；二者不计消费。其他七项填实际净支出，不填充值或预算预留。"];
	e.ledger && u.push("收支来自保存时核对的日期明细快照，不含未标日期的月度余额；后续账本修改不自动改写本报告。");
	let d = tn(e, r);
	e.accounts && u.push("账户余额按复盘时的快照比较；余额变化本身不等于消费，具体原因以本期变动说明和账单为准。账户计入范围变化须另行核对。"), u.push("预算中的应急&学习金合并展示；复盘仍区分应急净转入与学习实际消费，学习用途据备注判断。"), r ? (s || u.push("与上期之间有未覆盖日期；余额差值不等于本期变化，暂不做收支对账。"), i.days !== a.days && u.push(`本期${i.days}天，上期${a.days}天；比较总额时同时看日均支出。`)) : u.push("本期是首次基准，暂无上期变化；不会把缺失的上期当成 0。"), e.type === "month" && u.push(e.monthStartDay === 10 ? "月度账期为每月10日至下月9日；与自然月报告分别比较，10号只归新账期。" : "本报告沿用自然月口径，不与10号账期混合比较。"), e.end !== ln(e.type, e.end, e.monthStartDay).limit && u.push("本周期尚未结束，报告是截至所选日期的阶段数据。");
	let f = Cn(e, r, n);
	e.focus && u.push("关键事项为保存时的登记快照，不与账户或净资产重复相加；项目预留及提醒金额不记为本期消费。未核对的快照不作为已确认变化。");
	let p = [];
	i.surplus < 0 && p.push(`本期收支缺口${K(-i.surplus)}，结合发薪日与集中付款核对周转资金。`), l !== null && Math.abs(l) >= .01 && p.push(`净资产与收支之间有${nn(l)}待解释变化，核对投资涨跌、汇率、账户遗漏及口径，不能直接当作投资收益。`), p.push(...f.actions);
	let m = o.filter((e) => e.flow === "expense" && (e.delta ?? 0) > 0).sort((e, t) => t.delta - e.delta)[0];
	m && p.push(`优先复核${m.name}增加的${K(m.delta)}${m.note ? `，已记事项：${m.note}` : "，补充发生事项后再判断是否调整预算"}。`), p.length === 0 && p.push(r ? "按现有预算继续执行；下期先核对余额，再更新本期实际发生额。" : "核实本期余额和九类金额，作为下一次复盘基准。");
	let h = e.budget ? o.map((t) => ({
		...t,
		budget: e.budget.amounts[t.id],
		remaining: G([e.budget.amounts[t.id], -t.amount])
	})) : [], g = h.filter((t) => e.budget?.mode === "normal" && ["small", "daily"].includes(t.id) && t.remaining < 0);
	return g.length && p.unshift(`本月${g.map((e) => `${e.name}超过预算${K(-e.remaining)}`).join("、")}，核对实际明细，再调整下月额度或消费。`), e.budget && u.push("预算为保存时的完整月度周期额度，不按天摊分；阶段月报的剩余额度不代表最终结余。消费基金跨月使用时结合历史余额判断，不把预留重复计消费。"), e.budget?.mode === "trip" && u.push("出差预算已从补贴扣除海外开销；若实际收支按毛额录入，先拆分海外开销再核对预算，本表不据此自动判定日常超支。"), {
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
function Tn(e, t, n) {
	let r = wn(e, t, n), { previous: i, prior: a, totals: o, rows: s } = r, c = (e) => e.replace(/\|/g, "／").replace(/[\r\n]+/g, " ");
	return [
		`# ${zt[e.type]} · ${e.start} 至 ${e.end}`,
		i ? `对比：${i.start} 至 ${i.end}` : "本期建立首次基准。",
		"",
		...e.overallChange ? [
			"## 整体变化说明情况",
			e.overallChange,
			""
		] : [],
		`收入 ${K(o.income)} · 实际消费 ${K(o.spending)} · 收支结余 ${K(o.surplus)}`,
		...e.type === "week" ? [`复盘净消费 ${K(o.ordinary)} + 未计入账本的项目实付 ${K(o.projectPaid)}（按付款日）。`] : [],
		`期末净资产 ${K(o.netWorth)} · 较上期余额 ${nn(r.netWorthDelta)}`,
		`日均消费 ${K(o.spending / o.days)}${a ? `；上期 ${K(a.spending / a.days)}` : ""}`,
		"",
		...e.ledger ? [
			"## 日期收支快照",
			"仅按本期日期汇总已核对的实际收支；月度未标日期金额、股票浮盈、自有账户划拨不计入。",
			"| 日期 | 收支 | 分类 | 金额 | 事项 / 用途 |",
			"|---|---|---|---:|---|",
			...e.ledger.map((e) => `| ${e.date} | ${e.flow === "income" ? "收入" : "支出"} | ${c(e.name)} | ${K(e.amount)} | ${c(e.note || "未填写")} |`),
			""
		] : [],
		...e.incomeLedger ? [
			"## 收入到账快照",
			"| 日期 | 类型 | 金额 | 事项 |",
			"|---|---|---:|---|",
			...e.incomeLedger.map((e) => `| ${e.date} | ${e.categoryId === "salary" ? "工资到账" : "其他收入"} | ${K(e.amount)} | ${c(e.note || "未填写")} |`),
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
		...s.map((e) => `| ${e.name}${e.flow === "transfer" ? "（划拨）" : ""} | ${K(e.amount)} | ${e.previous === null ? "无基准" : K(e.previous)} | ${nn(e.delta)} | ${c(e.note || "未填写事项")} |`),
		"",
		...e.budget ? [
			`## 月预算核对 · ${e.budget.mode === "normal" ? "普通月" : "出差月"}`,
			"| 项目 | 整月预算 | 本期金额 | 预算减本期 |",
			"|---|---:|---:|---:|",
			...r.budgetRows.map((e) => `| ${e.name} | ${K(e.budget)} | ${K(e.amount)} | ${K(e.remaining)} |`),
			""
		] : [],
		"| 期末余额 | 本期 | 上期 | 变化 |",
		"|---|---:|---:|---:|",
		...Object.entries(Bt).map(([t, n]) => {
			let r = t;
			return `| ${n} | ${K(e.balances[r])} | ${i ? K(i.balances[r]) : "无基准"} | ${nn(i ? G([e.balances[r], -i.balances[r]]) : null)} |`;
		}),
		"",
		...r.accountRows.length ? [
			"## 账户余额对比",
			"| 账户 | 本期期末 | 上期期末 | 余额变化 | 计入个人现金 | 本期说明 |",
			"|---|---:|---:|---:|---|---|",
			...r.accountRows.map((e) => `| ${c(e.name)} | ${e.current === null ? "未记录" : K(e.current)} | ${e.previous === null ? "无基准" : K(e.previous)} | ${nn(e.delta)} | ${e.included === null ? "未记录" : e.included ? "是" : "否"} | ${c([e.status, e.note].filter(Boolean).join("；"))} |`),
			""
		] : [],
		...e.investments ? [
			"## 逐账户投资变化（人民币）",
			"余额变化包含净投入、市值和汇率变化，不直接等于投资收益。",
			"| 账户 | 本期 | 上期 | 余额变化 | 说明 |",
			"|---|---:|---:|---:|---|",
			...Ut(e, i).map((e) => `| ${c(e.name)} | ${e.current === null ? "未记录" : K(e.current)} | ${e.previous === null ? "无基准" : K(e.previous)} | ${nn(e.delta)} | ${c(e.note)} |`),
			""
		] : [],
		...e.summary ? [`本期补充：${c(e.summary)}`, ""] : [],
		"## 学习用途",
		`本期学习净支出 ${K(e.amounts.learning)}；${c(s.find((e) => e.id === "learning")?.note || "未填写学习事项，暂不能判断学了什么。")}`,
		"",
		"## 下期动作",
		...r.actions.map((e) => `- ${e}`),
		"",
		"## 数据口径",
		...r.notices.map((e) => `- ${e}`),
		""
	].join("\n");
}
function En(e, t, n, r = 1) {
	let { start: i } = ln(t, n, r);
	for (let a of t === "quarter" ? ["month", "week"] : ["week"]) {
		let o = e.filter((e) => e.type === a && (a !== "month" || (e.monthStartDay ?? 1) === 1) && e.start >= i && e.end <= n).sort((e, t) => e.start.localeCompare(t.start)), s = i, c = o.length > 0;
		for (let e of o) e.start !== s && (c = !1), s = rn(new Date(an(e.end).getTime() + Zt));
		if (!(!c || s !== rn(new Date(an(n).getTime() + Zt)))) return fn({
			...un(t, n, r),
			income: G(o.map((e) => e.income)),
			amounts: Object.fromEntries(W.map((e) => [e.id, G(o.map((t) => t.amounts[e.id]))])),
			notes: Object.fromEntries(W.map((e) => [e.id, o.filter((t) => t.notes[e.id]).map((t) => `${t.start}：${t.notes[e.id]}`).join("；")])),
			balances: o[o.length - 1].balances,
			accounts: o[o.length - 1].accounts,
			focus: o[o.length - 1].focus,
			investments: o[o.length - 1].investments,
			goals: o[o.length - 1].goals,
			...o.every((e) => e.ledger) ? { ledger: o.flatMap((e) => e.ledger) } : {},
			...!o.every((e) => e.ledger) && o.every((e) => yn(e)) ? { incomeLedger: o.flatMap((e) => yn(e)) } : {},
			summary: `由 ${o.length} 条无重叠、连续覆盖的${a === "week" ? "周" : "月"}记录汇总；期末余额及账户快照取最后一期，不累加。`
		});
	}
	throw Error("现有记录没有完整、连续覆盖该周期，或有跨月/跨季的周记录。请补填本周期实际汇总，不能按天摊分实际消费。");
}
//#endregion
//#region app/finance-review-focus.tsx
function Dn({ focus: e, asOf: t, live: n, onChange: r, onRefresh: i, onRefreshProjects: a, onRefreshBills: o, onRefreshBalance: s, onOpen: c, onUseBalances: l, saveAction: u }) {
	let d = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100, f = e ? {
		projects: `${e.projects.length} 项 · 缺口 ${K(e.projects.reduce((e, t) => e + (t.actualDate ? 0 : Math.max(0, Math.round((t.target - t.current) * 100))), 0) / 100)}`,
		bills: `${t.slice(0, 7)} · 已缴 ${e.bills.filter((e) => Gt(e, t)).length} 项 · 未标记缴费 ${e.bills.filter((e) => !Gt(e, t)).length} 项`,
		balance: `补录资产 ${K(d(e.assets))} · 负债 ${K(d(e.debts))}`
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
	}, h = (e) => e.trim() === "" ? NaN : Number(e), g = (e, t, n, r, i) => /* @__PURE__ */ (0, B.jsx)("input", {
		"aria-label": `${n.name}复盘${r}`,
		type: "number",
		min: "0",
		step: "0.01",
		required: !0,
		value: Number.isFinite(i) ? i : "",
		onChange: (i) => m(e, t, n.id, { [r === "目标" ? "target" : r === "实际" ? "current" : "amount"]: h(i.target.value) })
	});
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "review-focus-entry",
		"aria-label": "关键事项核对",
		children: [/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "review-toolbar",
			children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "关键事项核对" }), /* @__PURE__ */ (0, B.jsx)("button", {
				type: "button",
				className: "secondary-button",
				onClick: i,
				children: "刷新关键事项"
			})]
		}), e ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("p", {
			className: "review-caption",
			children: [n ? "当前模块实时联动；有变化的项目会重新标记为待核对，已填说明保留。" : "历史／修订快照，不自动替换为当前模块数据。", "登记金额不计入本期消费。"]
		}), Object.keys(Wt).map((n) => /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "review-focus-check",
			"data-review-module": n,
			children: [/* @__PURE__ */ (0, B.jsxs)("details", { children: [
				/* @__PURE__ */ (0, B.jsxs)("summary", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: Wt[n] }), /* @__PURE__ */ (0, B.jsx)("span", { children: f[n] })] }),
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, B.jsxs)("table", {
						className: "review-table",
						children: [
							n === "projects" && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "目标" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "实际" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "预算日期" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "实际日期（付款）" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "已计入支出账本" })
							] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.projects.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: g(n, "projects", e, "目标", e.target) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: g(n, "projects", e, "实际", e.current) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}复盘预算日期`,
									value: e.dueDate,
									onChange: (t) => m(n, "projects", e.id, { dueDate: t.target.value })
								}) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}复盘实际日期`,
									value: e.actualDate ?? "",
									onChange: (t) => m(n, "projects", e.id, { actualDate: t.target.value })
								}) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
									type: "checkbox",
									"aria-label": `${e.name}复盘已计入支出账本`,
									checked: !!e.includedInLedger,
									onChange: (t) => m(n, "projects", e.id, { includedInLedger: t.target.checked })
								}) })
							] }, e.id)) })] }),
							n === "bills" && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", { children: "账单 / 订阅" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "登记金额" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "提醒日期" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "类型" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "本月实缴日期" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "是否缴费" })
							] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.bills.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: g(n, "bills", e, "金额", e.amount) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
									type: "date",
									"aria-label": `${e.name}复盘提醒日期`,
									value: e.date,
									onChange: (t) => m(n, "bills", e.id, { date: t.target.value })
								}) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: e.kind }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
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
										m(n, "bills", e.id, qt(e, t, !!i.value || Gt(e, t), i.value));
									}
								}) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsxs)("label", {
									style: { whiteSpace: "nowrap" },
									children: [/* @__PURE__ */ (0, B.jsx)("input", {
										type: "checkbox",
										"aria-label": `${e.name}是否缴费`,
										checked: Gt(e, t),
										onChange: (r) => m(n, "bills", e.id, qt(e, t, r.target.checked))
									}), Gt(e, t) ? "已缴" : "未标记"]
								}) })
							] }, e.id)) })] }),
							n === "balance" && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", { children: "明细" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "口径" })
							] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [
								e.assets.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: g(n, "assets", e, "金额", e.amount) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: "补录资产" })
								] }, `asset:${e.id}`)),
								e.debts.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: g(n, "debts", e, "金额", e.amount) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: "负债余额" })
								] }, `debt:${e.id}`)),
								/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: "投资持仓" }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.holdings) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: "参考市值，不含未登记的证券现金" })
								] })
							] })] })
						]
					})
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "data-actions",
					children: [
						/* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							className: "secondary-button",
							onClick: () => c(p[n]),
							children: ["前往", Wt[n]]
						}),
						/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: {
								projects: a,
								bills: o,
								balance: s
							}[n],
							children: "刷新关键事项"
						}),
						n === "balance" && /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: l,
							children: "带入补录资产与负债合计"
						})
					]
				}),
				/* @__PURE__ */ (0, B.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: [Wt[n], "变化说明（可选）"] }), /* @__PURE__ */ (0, B.jsx)("input", {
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
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: "data-actions",
					children: u?.(n)
				})
			] }), /* @__PURE__ */ (0, B.jsxs)("label", {
				className: "review-focus-confirm",
				children: [/* @__PURE__ */ (0, B.jsx)("input", {
					type: "checkbox",
					"aria-label": `${Wt[n]}已核对`,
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
		}, n))] }) : /* @__PURE__ */ (0, B.jsx)("p", {
			className: "review-caption",
			children: "本期尚无项目、账单及资产负债明细快照。"
		})]
	});
}
//#endregion
//#region app/review-investments.tsx
function On({ value: e, onChange: t, confirmed: n, onConfirm: r, onOpen: i, saveAction: a }) {
	let o = (e) => e.trim() === "" ? NaN : Number(e);
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "review-accounts",
		"aria-label": "逐账户投资核对",
		"data-review-module": "investments",
		children: [/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "review-toolbar",
			children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "投资账户 · 期末明细" }), /* @__PURE__ */ (0, B.jsx)("button", {
				type: "button",
				className: "secondary-button",
				onClick: i,
				children: "前往投资管理"
			})]
		}), e ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "review-fields",
				children: ["fxUsd", "fxHkd"].map((n) => /* @__PURE__ */ (0, B.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, B.jsx)("span", { children: n === "fxUsd" ? "美元兑人民币" : "港币兑人民币" }), /* @__PURE__ */ (0, B.jsx)("input", {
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
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", { children: "账户 / 市场" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "币种" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "成本" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "期末金额" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "折人民币" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "变化说明" })
					] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.holdings.map((n) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsxs)("th", { children: [n.name, /* @__PURE__ */ (0, B.jsx)("small", { children: n.market })] }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: n.currency }),
						["cost", "value"].map((r) => /* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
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
						/* @__PURE__ */ (0, B.jsx)("td", { children: Number.isFinite(Vt(n, e)) ? K(Vt(n, e)) : "待补" }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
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
			/* @__PURE__ */ (0, B.jsxs)("p", { children: [
				"证券合计：",
				Number.isFinite(Ht(e)) ? K(Ht(e)) : "待补",
				" · 原币金额，证券现金如已含在账户总额中不再另计。"
			] }),
			/* @__PURE__ */ (0, B.jsxs)("label", {
				className: "review-ledger-confirm",
				children: [/* @__PURE__ */ (0, B.jsx)("input", {
					type: "checkbox",
					checked: n,
					onChange: (e) => r(e.target.checked)
				}), "已核对所有投资账户及汇率"]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "data-actions",
				children: a
			})
		] }) : /* @__PURE__ */ (0, B.jsx)("p", { children: "旧报告未保存投资明细，需重新带入当前模块后核对。" })]
	});
}
function kn({ current: e, previous: t }) {
	let n = Ut(e, t);
	return n.length ? /* @__PURE__ */ (0, B.jsxs)("details", {
		className: "review-method",
		open: !0,
		children: [
			/* @__PURE__ */ (0, B.jsx)("summary", { children: "逐账户投资变化 · 人民币" }),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", { children: "账户" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "本期" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "上期" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "余额变化" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "说明" })
					] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: n.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: e.current === null ? "未记录" : K(e.current) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: e.previous === null ? "无基准" : K(e.previous) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: e.delta === null ? "无基准" : K(e.delta) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: e.note || "未填写" })
					] }, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, B.jsx)("p", {
				className: "review-caption",
				children: "余额变化包含净投入及市值、汇率变化，不直接等于投资收益。"
			})
		]
	}) : null;
}
//#endregion
//#region app/use-finance-today.ts
function An() {
	let [e, t] = (0, D.useState)(() => on());
	return (0, D.useEffect)(() => {
		let e = () => t(on()), n = window.setInterval(e, 6e4);
		return window.addEventListener("focus", e), document.addEventListener("visibilitychange", e), () => {
			window.clearInterval(n), window.removeEventListener("focus", e), document.removeEventListener("visibilitychange", e);
		};
	}, []), e;
}
//#endregion
//#region app/dated-ledger-model.ts
var jn = [
	"rent",
	"parents",
	"learning",
	"travel",
	"partner",
	"small",
	"daily"
], Mn = (e) => Math.round(e * 100), Nn = (e) => e.reduce((e, t) => e + Mn(t), 0) / 100;
function Pn(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw Error("日期收支明细须为列表");
	let t = /* @__PURE__ */ new Set();
	return e.map((e) => {
		let n = e;
		if (!n || typeof n.id != "string" || !n.id || t.has(n.id)) throw Error("日期收支编号重复或缺失");
		if (t.add(n.id), typeof n.date != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(n.date) || !Number.isFinite(Date.parse(`${n.date}T00:00:00Z`)) || (/* @__PURE__ */ new Date(`${n.date}T00:00:00Z`)).toISOString().slice(0, 10) !== n.date) throw Error("请填写有效的收支日期");
		if (!["income", "expense"].includes(String(n.flow)) || typeof n.categoryId != "string" || !n.categoryId) throw Error("收支类型或分类缺失");
		if (n.flow === "income" && !["salary", "otherIncome"].includes(n.categoryId)) throw Error("收入仅记录工资或其他实际到账，不含股票浮盈");
		if (typeof n.amount != "number" || !Number.isFinite(n.amount) || Math.abs(n.amount) > 0xe8d4a51000 || Mn(n.amount) === 0) throw Error("金额须为有效非零数，退款填负数");
		return {
			id: n.id,
			date: n.date,
			flow: n.flow,
			categoryId: n.categoryId,
			amount: Mn(n.amount) / 100,
			note: typeof n.note == "string" ? n.note : ""
		};
	});
}
function Fn(e, t, n) {
	if (t === "income") return n === "salary" ? e.salary : e.otherIncome;
	let r = e.budgets.find((e) => e.id === n);
	if (!r) throw Error("支出分类已不存在，请重新选择");
	return r.actual;
}
function In(e, t, n, r) {
	return Nn([Fn(e, n, r), ...t.filter((t) => t.date.startsWith(e.id + "-") && t.flow === n && t.categoryId === r).map((e) => -e.amount)]);
}
function Ln(e, t, n, r, i = "new", a) {
	let o = n ? Pn([n])[0] : null, s = r ? t.find((e) => e.id === r) : void 0;
	if (r && !s) throw Error("原明细已不存在，请刷新后重试");
	if (o && t.some((e) => e.id === o.id && e.id !== r)) throw Error("收支编号已存在");
	if (!o && !s) throw Error("请选择收支明细");
	for (let t of [o, s]) {
		if (!t) continue;
		let n = e.find((e) => e.id === t.date.slice(0, 7));
		if (!n) throw Error("请先添加该日期所属的月份");
		Fn(n, t.flow, t.categoryId);
	}
	if (o && !s && i === "allocate") {
		let n = In(e.find((e) => e.id === o.date.slice(0, 7)), t, o.flow, o.categoryId);
		if (Math.sign(n) !== Math.sign(o.amount) || Math.abs(Mn(o.amount)) > Math.abs(Mn(n))) throw Error("补录金额超出该分类未标日期金额；新发生的收支请选择新增实际");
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
				salary: Nn([e.salary, ...t.filter((e) => e.flow === "income" && e.categoryId === "salary").map((e) => e.amount)]),
				otherIncome: Nn([e.otherIncome, ...t.filter((e) => e.flow === "income" && e.categoryId === "otherIncome").map((e) => e.amount)]),
				budgets: e.budgets.map((n) => ({
					...n,
					actual: Nn([n.actual, ...t.filter((e) => e.flow === "expense" && e.categoryId === n.id).map((e) => e.amount)]),
					...o?.flow === "expense" && o.date.slice(0, 7) === e.id && o.categoryId === n.id && a ? { group: a } : {}
				}))
			};
		}),
		entries: [...t.filter((e) => e.id !== r), ...o ? [o] : []].sort((e, t) => e.date.localeCompare(t.date) || e.id.localeCompare(t.id))
	};
}
function Rn(e, t, n) {
	let r = new Set(n.filter((e) => e.flow === "income" && e.categoryId === "salary").map((e) => e.date.slice(0, 7)));
	return e.map((e) => r.has(e.id) ? {
		...e,
		salary: t.find((t) => t.id === e.id)?.salary ?? e.salary
	} : e);
}
function zn(e, t, n, r) {
	let i = t.filter((e) => e.date >= n && e.date <= r).map((t) => {
		let n = e.find((e) => e.id === t.date.slice(0, 7))?.budgets.find((e) => e.id === t.categoryId), r = n?.group;
		return {
			...t,
			name: t.flow === "income" ? t.categoryId === "salary" ? "工资到账" : "其他到账" : n?.name ?? "分类缺失",
			group: t.flow === "income" ? "income" : jn.includes(r) ? r : "unassigned"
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
			amount: In(e, t, n.flow, n.id)
		})).filter((e) => e.amount !== 0)),
		unassigned: i.filter((e) => e.group === "unassigned"),
		income: Nn(i.filter((e) => e.group === "income").map((e) => e.amount)),
		spending: Nn(i.filter((e) => e.flow === "expense").map((e) => e.amount))
	};
}
function Bn(e, t) {
	if (t.some((e) => e.group === "unassigned")) throw Error("请先在支出模块确认明细的分类归属");
	let n = { ...e.amounts };
	for (let e of jn) n[e] = Nn(t.filter((t) => t.group === e).map((e) => e.amount));
	return {
		...e,
		income: Nn(t.filter((e) => e.group === "income").map((e) => e.amount)),
		amounts: n,
		expenseMonthSplit: void 0,
		ledger: t.map((e) => ({ ...e })),
		incomeLedger: void 0
	};
}
function Vn(e, t) {
	let n = t.filter((e) => e.flow === "income").map((e) => ({ ...e }));
	return {
		...e,
		income: Nn(n.map((e) => e.amount)),
		incomeLedger: n
	};
}
//#endregion
//#region app/spending-detail-model.ts
var Hn = [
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
function Un(e) {
	return Hn.some((t) => t.id === e.group) ? e.group : "unassigned";
}
var Wn = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function Gn(e) {
	let t = e.filter((e) => Un(e) === "learning" && e.actual !== 0);
	return {
		rows: t,
		total: Wn(t.map((e) => e.actual)),
		unassigned: Wn(e.filter((e) => Un(e) === "unassigned").map((e) => e.actual)),
		missingNotes: t.filter((e) => !e.note?.trim()).length
	};
}
var Kn = [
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
function qn(e) {
	let t = Kn.filter((t) => !e.some((e) => e.id === `detail-${t.id}` || e.name.trim() === t.name));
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
function Jn(e) {
	return e.map((e) => ({
		...e,
		actual: 0,
		note: ""
	}));
}
//#endregion
//#region app/dated-ledger-editor.tsx
function Yn({ flow: e, month: t, entries: n, onSave: r, onDelete: i, embedded: a = !1, range: o, onDirtyChange: s }) {
	let c = An(), l = e === "income" ? "收入" : "支出", u = e === "income" ? [{
		id: "salary",
		name: "工资到账"
	}, {
		id: "otherIncome",
		name: "其他到账"
	}] : t.budgets.filter((e) => !e.reviewPeriod);
	function d(e) {
		let n = t.budgets.find((t) => t.id === e);
		return n ? Un(n) : "unassigned";
	}
	let [f, p] = (0, D.useState)(), [m, h] = (0, D.useState)(o ? o.end.startsWith(t.id) ? o.end : o.start.startsWith(t.id) ? o.start : `${t.id}-01` : c.startsWith(t.id) ? c : ""), [g, _] = (0, D.useState)(u[0]?.id ?? ""), [v, y] = (0, D.useState)(() => d(u[0]?.id ?? "")), [b, x] = (0, D.useState)(""), [S, C] = (0, D.useState)(""), [w, T] = (0, D.useState)(() => u[0] && In(t, n, e, u[0].id) > 0 ? "allocate" : "new"), [E, O] = (0, D.useState)(""), [ee, te] = (0, D.useState)(), k = n.filter((n) => n.flow === e && n.date.startsWith(t.id + "-") && (!o || n.date >= o.start && n.date <= o.end)), A = u.find((e) => e.id === g), ne = A ? In(t, n, e, g) : 0, re = new Date(Date.UTC(Number(t.id.slice(0, 4)), Number(t.id.slice(5)), 0)).toISOString().slice(0, 10), ie = o && o.start > `${t.id}-01` ? o.start : `${t.id}-01`, j = [
		re,
		c,
		...o ? [o.end] : []
	].sort()[0], M = a ? "div" : "form";
	function ae() {
		p(void 0), x(""), C(""), s?.(!1);
	}
	function oe() {
		try {
			if (!m || m.slice(0, 7) !== t.id || m > c) throw Error("实际收支日期须在所选月份内且不晚于今天");
			if (o && (m < o.start || m > o.end)) throw Error("到账日期须在本次复盘范围内");
			if (b.trim() === "" || !Number.isFinite(Number(b)) || !Number.isInteger(Number((Number(b) * 100).toFixed(6)))) throw Error("请填写最多两位小数的有效金额");
			if (!A) throw Error("请选择分类");
			if (e === "expense" && v === "unassigned") throw Error("请选择分类归属，便于复盘汇总");
			r({
				id: f ?? crypto.randomUUID(),
				date: m,
				flow: e,
				categoryId: g,
				amount: Number(b),
				note: S
			}, f, w, e === "expense" ? v : void 0), O(f ? "明细已保存，月度实际已同步。" : w === "allocate" ? "日期已补录，月度实际总额未增加。" : "明细已保存，月度实际已增加。记得保存到云端以供其他电脑读取。"), ae();
		} catch (e) {
			O(e instanceof Error ? e.message : "保存失败");
		}
	}
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "dated-ledger",
		"aria-label": `${l}日期明细`,
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "review-toolbar",
				children: [/* @__PURE__ */ (0, B.jsxs)("h3", { children: [l, "日期明细"] }), /* @__PURE__ */ (0, B.jsxs)("span", { children: [
					t.id,
					" · ",
					k.length,
					" 笔"
				] })]
			}),
			/* @__PURE__ */ (0, B.jsxs)(M, {
				onSubmit: a ? void 0 : (e) => {
					e.preventDefault(), oe();
				},
				onKeyDown: a ? (e) => {
					e.key === "Enter" && e.target.tagName === "INPUT" && (e.preventDefault(), oe());
				} : void 0,
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "dated-entry-fields",
					children: [
						/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "日期" }), /* @__PURE__ */ (0, B.jsx)("input", {
								type: "date",
								required: !a,
								"aria-label": `${l}日期`,
								min: ie,
								max: j,
								value: m,
								onInput: (e) => h(e.currentTarget.value)
							})]
						}),
						/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "分类" }), /* @__PURE__ */ (0, B.jsx)("select", {
								"aria-label": `${l}分类`,
								value: g,
								onChange: (r) => {
									_(r.target.value), y(d(r.target.value)), T(In(t, n, e, r.target.value) > 0 ? "allocate" : "new");
								},
								children: u.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
									value: e.id,
									children: e.name
								}, e.id))
							})]
						}),
						e === "expense" && /* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "分类归属" }), /* @__PURE__ */ (0, B.jsxs)("select", {
								"aria-label": "日期支出分类归属",
								value: v,
								onChange: (e) => y(e.target.value),
								children: [/* @__PURE__ */ (0, B.jsx)("option", {
									value: "unassigned",
									children: "待确认"
								}), Hn.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
									value: e.id,
									children: e.name
								}, e.id))]
							})]
						}),
						/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "金额（退款为负）" }), /* @__PURE__ */ (0, B.jsx)("input", {
								type: "number",
								step: "0.01",
								required: !a,
								"aria-label": `${l}明细金额`,
								value: b,
								onChange: (e) => {
									x(e.target.value), s?.(!!(e.target.value || S || f));
								}
							})]
						}),
						/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "记账口径" }), /* @__PURE__ */ (0, B.jsx)("select", {
								"aria-label": `${l}记账口径`,
								value: f ? "new" : w,
								disabled: !!f,
								onChange: (e) => T(e.target.value),
								children: f ? /* @__PURE__ */ (0, B.jsx)("option", {
									value: "new",
									children: "修改已有实际"
								}) : /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("option", {
									value: "allocate",
									children: "补录日期 · 总额不变"
								}), /* @__PURE__ */ (0, B.jsx)("option", {
									value: "new",
									children: "新增实际 · 计入总额"
								})] })
							})]
						}),
						/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field dated-note",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "事项 / 用途" }), /* @__PURE__ */ (0, B.jsx)("input", {
								type: "text",
								"aria-label": `${l}明细事项`,
								value: S,
								onChange: (e) => {
									C(e.target.value), s?.(!!(e.target.value || b || f));
								}
							})]
						})
					]
				}), /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "review-toolbar",
					children: [/* @__PURE__ */ (0, B.jsxs)("span", {
						className: "review-caption",
						children: [
							"本月该分类未标日期：",
							K(ne),
							e === "income" ? " · 未确认到账的工资规划不进入复盘" : " · 不含自有账户互转、预留及还款本金"
						]
					}), /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "data-actions",
						children: [/* @__PURE__ */ (0, B.jsx)("button", {
							className: "primary-button",
							type: a ? "button" : "submit",
							onClick: a ? oe : void 0,
							children: f ? "保存修改" : a ? "保存收入" : "保存明细"
						}), (f || a && (b || S)) && /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: ae,
							children: "取消修改"
						})]
					})]
				})]
			}),
			E && /* @__PURE__ */ (0, B.jsx)("p", {
				role: "status",
				className: "review-status",
				children: E
			}),
			/* @__PURE__ */ (0, B.jsxs)("details", {
				open: k.length > 0,
				children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
					"已登记明细 · ",
					k.length,
					" 笔"
				] }), k.length > 0 ? /* @__PURE__ */ (0, B.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, B.jsxs)("table", {
						className: "review-table",
						children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", { children: "日期" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "分类" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "事项 / 用途" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
						] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: k.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("td", { children: e.date }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: u.find((t) => t.id === e.categoryId)?.name ?? "分类缺失" }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.amount) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: e.note || "未填写" }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("div", {
								className: "data-actions",
								children: ee === e.id ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
									/* @__PURE__ */ (0, B.jsx)("span", { children: "同时扣减月度实际？" }),
									/* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "danger-button",
										onClick: () => {
											try {
												i(e.id), te(void 0), f === e.id && ae(), O("已删除，月度实际已同步扣减。");
											} catch (e) {
												O(String(e));
											}
										},
										children: "确认删除"
									}),
									/* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => te(void 0),
										children: "取消"
									})
								] }) : /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("button", {
									type: "button",
									className: "secondary-button",
									onClick: () => {
										p(e.id), h(e.date), _(e.categoryId), x(String(e.amount)), C(e.note), y(d(e.categoryId)), O(""), s?.(!0);
									},
									children: "修改"
								}), /* @__PURE__ */ (0, B.jsx)("button", {
									type: "button",
									className: "danger-button",
									onClick: () => te(e.id),
									children: "删除"
								})] })
							}) })
						] }, e.id)) })]
					})
				}) : /* @__PURE__ */ (0, B.jsxs)("p", {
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
var Xn = {
	rent: "房租",
	parents: "家用",
	learning: "学习支出",
	travel: "旅游基金",
	partner: "伴侣基金",
	small: "小额支付",
	daily: "日常使用"
}, Zn = (e) => Math.round(e * 100);
function Qn(e, t) {
	return Object.entries(Xn).map(([n, r]) => {
		let i = n, a = t.filter((t) => t.group === i && t.date >= e.start && t.date <= e.end), o = a.filter((t) => U(t.date) === U(e.start)).reduce((e, t) => e + Zn(t.amount), 0) / 100, s = a.filter((t) => U(t.date) !== U(e.start)).reduce((e, t) => e + Zn(t.amount), 0) / 100, c = e.amounts[i], l = e.expenseMonthSplit?.[i] ?? (c !== null && Zn(c) === Zn(o) + Zn(s) ? o : void 0);
		return {
			group: i,
			name: r,
			first: l,
			last: c !== null && l !== void 0 ? (Zn(c) - Zn(l)) / 100 : void 0,
			firstDated: o,
			lastDated: s
		};
	});
}
function $n(e, t, n) {
	if (n.type !== "week") throw Error("仅周复盘可回写账本，月度和季度报告不重复入账。");
	let r = t.filter((e) => e.date >= n.start && e.date <= n.end);
	if (r.filter((e) => e.flow === "income").reduce((e, t) => e + Zn(t.amount), 0) !== Zn(n.income)) throw Error("收入合计与到账明细不一致，请先在复盘中补齐工资和其他收入的日期。");
	let i = r.filter((e) => e.flow === "expense").map((t) => {
		let n = e.find((e) => e.id === t.date.slice(0, 7))?.budgets.find((e) => e.id === t.categoryId);
		if (!n?.group || !(n.group in Xn)) throw Error("本周日期支出有待归类项目，请先确认所属大类。");
		return {
			...t,
			group: n.group
		};
	}), a = U(n.start), o = U(n.end), s = a !== o, c = Qn(n, i);
	if (s && c.some((e) => e.first === void 0)) throw Error(`本周跨10日账期，请在“跨账期支出归属”填写 ${c.filter((e) => e.first === void 0).map((e) => e.name).join("、")} 在10日之前的金额；没有填 0。其余金额计入新账期，无需逐笔补日期。`);
	let l = [...new Set([
		a,
		o,
		...i.map((e) => e.date.slice(0, 7))
	])].flatMap((e) => c.map((t) => {
		let r = s ? e === a ? t.first : e === o ? t.last : 0 : e === o ? n.amounts[t.group] : 0, c = i.filter((n) => n.group === t.group && n.date.startsWith(e + "-")).reduce((e, t) => e + Zn(t.amount), 0);
		return {
			group: t.group,
			name: t.name,
			month: e,
			amount: (Zn(r) - c) / 100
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
function er(e) {
	let t = e.name.toLowerCase();
	return /旅游|旅行/.test(t) ? "travel" : /学习|教育|成长/.test(t) ? "learning" : /父母|爸妈|孝敬/.test(t) ? "parent" : /伴侣|情侣|共同/.test(t) ? "partner" : /应急|紧急/.test(t) ? "emergency" : "other";
}
function tr(e, t, n) {
	let r = er(e), i = t.find((e) => er(e) === r)?.id === e.id;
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
function nr(e, t) {
	return e.map((n) => {
		let r = tr(n, e, t);
		if (r.mode !== "accounts") return n;
		let i = r.accounts.filter((e) => e.includedInPersonal !== !1).reduce((e, t) => e + Math.round(t.balance * 100), 0) / 100;
		if (!Number.isFinite(i) || i < 0) throw Error("目标关联账户余额无效，请先核对账户。");
		return {
			...n,
			current: i
		};
	});
}
function rr(e, t, n) {
	return nr(e.map((r) => tr(r, e, n).mode === "manual" ? {
		...r,
		current: t.find((e) => e.id === r.id)?.current ?? r.current
	} : r), n);
}
function ir(e, t, n) {
	if (!/^week:\d{4}-\d{2}-\d{2}$/.test(t) || !Number.isFinite(n)) throw Error("家用复盘金额或周期无效。");
	let r = e.find((e) => er(e) === "parent");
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
function ar(e) {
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
var or = {
	income: "收入",
	spending: "支出",
	accounts: "账户余额",
	investments: "投资账户",
	projects: "大花费项目",
	bills: "账单与订阅",
	balance: "资产负债",
	goals: "目标余额"
}, sr = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
function cr(e, t) {
	let n = e.focus ?? Jt({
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
	return r.balances = { ...e.balances }, t.accounts && (r.balances.cash = $t(t.accounts)), t.investments && (r.balances.investments = Ht(t.investments), r.focus &&= {
		...r.focus,
		holdings: r.balances.investments
	}), t.focus?.assets && (r.balances.otherAssets = sr(t.focus.assets)), t.focus?.debts && (r.balances.debt = sr(t.focus.debts)), r;
}
function lr(e, t) {
	let n = {
		...un(e.type, e.end, e.monthStartDay),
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
		let n = Jt({
			projects: [],
			bills: [],
			assets: [],
			debts: [],
			holdings: 0
		});
		t === "projects" && (n.projects = e.focus.projects), t === "bills" && (n.bills = e.focus.bills), t === "balance" && (n.assets = e.focus.assets, n.debts = e.focus.debts), n.checks[t] = !0, n.notes[t] = e.focus.notes[t], r = { focus: n };
	}
	let i = fn(cr(n, r));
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
function ur(e, t) {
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
function dr(e, t, n) {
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
function fr(e, t, n, r) {
	return e === t || JSON.stringify(dr(e, n, r)) === JSON.stringify(dr(t, n, r));
}
function pr(e, t, n) {
	let r = [], i = (e, t, n) => {
		r.some((t) => JSON.stringify(t.expenseMonthSplit) === JSON.stringify(e.expenseMonthSplit) && W.every(({ id: n }) => t.amounts[n] === e.amounts[n] && (t.notes[n] ?? "") === (e.notes[n] ?? ""))) || r.push({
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
		s && (i(s, n.savedAt, n.module ? "单独保存的支出" : "整期记录"), !a && n.published && (!n.revisedWeek || !o || JSON.stringify(o.expenseMonthSplit) !== JSON.stringify(s.expenseMonthSplit) || W.some(({ id: e }) => o.amounts[e] !== s.amounts[e] || o.notes[e] !== s.notes[e])) && (a = s)), o && i(o, o.savedAt, "修订前记录");
	}
	i(e, e.savedAt, "原周报告");
	let o = {
		amounts: { ...(a ?? e).amounts },
		notes: { ...(a ?? e).notes },
		expenseMonthSplit: (a ?? e).expenseMonthSplit
	};
	if (!a) {
		let t = (dr(n, e.start, e.end) ?? []).filter((t) => !t.date.includes("/") || t.category === e.id && t.date === e.start + "/" + e.end);
		for (let { id: n, flow: r } of W) {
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
function mr(e, t) {
	let n = structuredClone(e), r = {}, i = t.filter((t) => t.published && t.reviewId === e.id && t.asOf === e.end).reverse();
	for (let t of Object.keys(or)) if (t !== "spending") for (let a of i) {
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
			t === "income" && n.ledger && (n.income !== s.income || s.incomeLedger) && (n.ledger = void 0), n = cr(n, t === "income" ? {
				...s,
				incomeLedger: s.incomeLedger
			} : s), a.revisedWeek || (r[t] = ur(a.after, t));
			break;
		}
	}
	return n.focus && n.investments && (n.focus = {
		...n.focus,
		holdings: Ht(n.investments)
	}), {
		draft: n,
		signatures: r
	};
}
function hr(e, t, n) {
	let r = e;
	for (let i of Object.keys(or)) {
		let a = [...t].reverse().find((t) => t.reviewId === `${e.type}:${e.start}` && t.published && (!t.module || t.module === i));
		a?.module === i && a.asOf === e.end && a.moduleDraft && ur(a.after, i) === n[i] && (r = cr(r, a.moduleDraft));
	}
	return r;
}
function gr(e, t, n, r, i = (/* @__PURE__ */ new Date()).toISOString(), a = on()) {
	if (!Object.hasOwn(or, n)) throw Error("未知复盘模块。");
	let o = [
		e.dashboardAsOf ?? "",
		...(e.financeReviews ?? []).filter((e) => e.type === "week").map((e) => e.end),
		...(e.reviewUpdates ?? []).filter((e) => e.published).map((e) => e.asOf)
	].sort().at(-1);
	if (t.type !== "week" || t.end < o || t.end > a || ln("week", t.end).start !== t.start) throw Error("仅当前最新周复盘可更新模块；历史和未来期间请保存历史报告。");
	let s = ur(e, n);
	if (n === "spending" ? !fr(r, s, t.start, t.end) : r !== s) throw Error(n === "spending" ? "请在支出表下核对本周账本差异后保存。已填写的金额和备注仍保留。" : `${or[n]}已在其他位置修改，请重新带入并核对后保存。`);
	let c = lr(n === "goals" && t.goals ? {
		...t,
		goals: rr(e.goals, t.goals, e.accounts)
	} : t, n), l = (e, t) => {
		if (e.length !== t.length || e.some((e) => !t.some((t) => e.id === t.id))) throw Error(`${or[n]}清单已变化，请重新带入当前模块。`);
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
	else if (n === "goals") d.goals = rr(e.goals, u(e.goals, c.goals), e.accounts);
	else {
		let r = (e.datedEntries ?? []).filter((e) => e.flow === "income" && e.date >= t.start && e.date <= t.end).reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
		if (n === "income") {
			if (r !== c.income) throw Error("收入合计与到账明细不一致，请先保存带日期的工资和其他收入，或带入本期收入。");
		} else {
			let n = {
				...un("week", t.end),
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
			d.monthlyRecords = $n(e.monthlyRecords, e.datedEntries ?? [], fn(n)), d.goals = ir(e.goals, `week:${t.start}`, c.amounts.parents);
		}
		d.selectedMonth = U(t.end);
	}
	(n === "accounts" || n === "spending" || n === "goals") && (d.goals = nr(d.goals, d.accounts));
	let f = (e) => {
		let t = { ...e };
		return delete t.reviewUpdates, delete t.statementImports, structuredClone(t);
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
var _r = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
function vr(e, t, n) {
	if (e.length !== t.length || new Set(t.map((e) => e.id)).size !== t.length || e.some((e) => !t.some((t) => e.id === t.id))) throw Error(`${n}清单已变化，请重新带入当前模块并核对，不能遗漏或猜测账户。`);
}
function yr(e, t) {
	return e.map((e) => ({
		...e,
		...t.find((t) => t.id === e.id)
	}));
}
var br = [
	"accounts",
	"investments",
	"projects",
	"bills",
	"balance",
	"goals"
];
function xr(e) {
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
function Sr(e, t) {
	if (e === t) return [];
	let n = JSON.parse(e || "{}"), r = JSON.parse(t);
	return br.filter((e) => JSON.stringify(n[e]) !== JSON.stringify(r[e]));
}
function Cr(e, t, n) {
	let r = JSON.parse(e || "{}"), i = JSON.parse(t);
	return JSON.stringify(Object.fromEntries(br.map((e) => [e, n.includes(e) ? i[e] : r[e]])));
}
function wr(e) {
	let t = e.accounts.filter((e) => e.includedInPersonal !== !1).reduce((e, t) => e + Math.round(t.balance * 100), 0) / 100, n = Ht({
		holdings: e.holdings,
		fxUsd: e.fxUsd,
		fxHkd: e.fxHkd
	}), r = _r(e.liabilities);
	return {
		cash: t,
		investments: n,
		debt: r,
		netWorth: Math.round((t + n + _r(e.balanceAssets) - r) * 100) / 100
	};
}
function Tr(e) {
	if (e === void 0) return [];
	if (!Array.isArray(e)) throw Error("整期更新历史格式无效，未导入。");
	let t = /* @__PURE__ */ new Set();
	return e.map((e) => {
		let n = structuredClone(e);
		if (!n || typeof n.id != "string" || t.has(n.id) || typeof n.reviewId != "string" || typeof n.asOf != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(n.asOf) || !Number.isFinite(Date.parse(n.savedAt)) || typeof n.published != "boolean") throw Error("整期更新历史编号或日期无效，未导入。");
		if (t.add(n.id), n.module !== void 0) {
			if (!Object.hasOwn(or, n.module) || !n.moduleDraft || !n.published) throw Error("模块更新历史无效，未导入。");
			let e = un("week", n.asOf);
			if (n.reviewId !== `week:${e.start}`) throw Error("模块更新历史周期无效，未导入。");
			let t = n.importBatchId && n.module === "spending" ? {
				investment: n.moduleDraft.amounts?.investment ?? null,
				emergency: n.moduleDraft.amounts?.emergency ?? null
			} : void 0;
			n.moduleDraft = lr(cr(e, t ? {
				...n.moduleDraft,
				amounts: {
					...n.moduleDraft.amounts,
					investment: t.investment ?? 0,
					emergency: t.emergency ?? 0
				}
			} : n.moduleDraft), n.module), t && (n.moduleDraft.amounts = {
				...n.moduleDraft.amounts,
				...t
			});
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
				if (Object.values(wr(e)).some((e) => !Number.isFinite(e))) throw Error();
			} catch {
				throw Error("整期更新历史金额无效，未导入。");
			}
		}
		return structuredClone(n);
	});
}
function Er(e, t, n, r = (/* @__PURE__ */ new Date()).toISOString(), i = on()) {
	let a = {
		...e,
		financeReviews: t
	}, o = n.record ? fn(n.record) : void 0;
	if (n.revision) {
		let { original: t, spending: r } = n.revision, s = e.financeReviews?.find((e) => e.id === t.id);
		if (!n.publish || !s || !o || o.type !== "week" || o.id !== s.id || o.end !== s.end || o.end > i) throw Error("只能修订已保存周复盘的原时间段。");
		if (JSON.stringify(s) !== JSON.stringify(t)) throw Error("这期报告在修订期间有更新，请重新打开该期后核对。");
		let c = mr(s, e.reviewUpdates ?? []).draft, l = e.datedEntries ?? [], u = l.filter((e) => e.flow === "income" && e.date >= o.start && e.date <= o.end).reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
		if ((!n.revision.module || n.revision.module === "income") && o.income !== c.income && o.income !== u) throw Error("修订收入请先核对原周的到账明细，再保存收入。");
		if (JSON.stringify(o.amounts) !== JSON.stringify(s.amounts) || JSON.stringify(o.notes) !== JSON.stringify(s.notes) || JSON.stringify(o.expenseMonthSplit) !== JSON.stringify(s.expenseMonthSplit)) {
			if (!fr(r, ur(e, "spending"), o.start, o.end)) throw Error("本周支出账本有变化，请核对后再提交修订。");
			a.monthlyRecords = $n(e.monthlyRecords, l, {
				...o,
				income: u
			}), o.amounts.parents !== s.amounts.parents && (a.goals = ir(e.goals, o.id, o.amounts.parents));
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
		if (n.sourceSignature !== xr(e)) throw Error("当前模块在复盘期间已变化，请重新带入当前模块并核对后保存。");
		if (!o.accounts || !o.investments || !o.focus || !o.goals) throw Error("请补齐账户、逐账户投资、关键事项和目标余额明细。");
		let s = o.focus;
		if (Object.values(s.checks).some((e) => !e)) throw Error("请核对大花费项目、账单订阅及资产负债。");
		if (vr(e.accounts, o.accounts, "现金账户"), vr(e.holdings, o.investments.holdings, "投资账户"), vr(e.balanceAssets, s.assets, "补录资产"), vr(e.liabilities, s.debts, "负债"), vr(e.reminders, s.bills, "账单"), vr(e.fundBuckets, s.projects, "大花费项目"), vr(e.goals, o.goals, "目标"), _r(s.assets) !== o.balances.otherAssets || _r(s.debts) !== o.balances.debt || s.holdings !== Ht(o.investments)) throw Error("资产负债合计与明细不一致，请重新核对。");
		a = {
			...a,
			monthlyRecords: $n(e.monthlyRecords, e.datedEntries ?? [], o),
			selectedMonth: U(o.end),
			accounts: e.accounts.map((e) => {
				let t = o.accounts.find((t) => t.id === e.id);
				return {
					...e,
					balance: t.balance,
					includedInPersonal: t.included
				};
			}),
			holdings: yr(e.holdings, o.investments.holdings),
			fxUsd: o.investments.fxUsd,
			fxHkd: o.investments.fxHkd,
			balanceAssets: yr(e.balanceAssets, s.assets),
			liabilities: yr(e.liabilities, s.debts),
			reminders: yr(e.reminders, s.bills),
			fundBuckets: yr(e.fundBuckets, s.projects),
			goals: yr(e.goals, o.goals),
			dashboardAsOf: o.end
		}, a.goals = ir(rr(e.goals, o.goals, a.accounts), o.id, o.amounts.parents), o.goals = a.goals.map(({ id: e, name: t, current: n }) => ({
			id: e,
			name: t,
			current: n
		})), a.financeReviews = t.map((e) => e.id === o.id ? o : e);
	}
	let s = (e) => {
		let t = { ...e };
		return delete t.reviewUpdates, delete t.statementImports, structuredClone(t);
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
var Dr = {
	accounts: "账户余额",
	investments: "投资持仓",
	projects: "大花费项目",
	bills: "账单订阅"
}, Or = Object.keys(Dr), kr = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function Ar(e, t) {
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
		let t = mr(e, r).draft;
		for (let r of Or) {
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
		if (!e.published || !e.module || !Or.includes(e.module) || !e.moduleDraft || !e.reviewId.startsWith("week:")) continue;
		let t = e.module, r = e.moduleDraft, i = t === "accounts" ? r.accounts : t === "investments" ? r.investments : r.focus?.[t];
		i !== void 0 && n[t].push({
			asOf: e.asOf,
			savedAt: e.savedAt,
			data: structuredClone(i),
			note: t === "projects" || t === "bills" ? r.focus?.notes?.[t] ?? "" : ""
		});
	}
	for (let e of Or) {
		let t = /* @__PURE__ */ new Map();
		for (let r of n[e].sort((e, t) => e.asOf.localeCompare(t.asOf) || e.savedAt.localeCompare(t.savedAt))) t.set(r.asOf, r);
		n[e] = [...t.values()];
	}
	return n;
}
function jr(e, t, n, r) {
	let i = Ar(e, t);
	return Object.fromEntries(Or.flatMap((e) => {
		let t = i[e].filter((e) => e.asOf >= n && e.asOf <= r), a = t.at(-1);
		if (!a) return [];
		let o = t.filter((e) => e.note.trim()).map((e) => `${e.asOf}：${e.note}`).join("\n");
		return [[e, {
			...a,
			note: o
		}]];
	}));
}
function Mr(e, t, n) {
	let r = n < t.end ? n : t.end, i = Object.values(e.payments ?? {}).filter((e) => e && e >= t.start && e <= r).sort(), a = Object.entries(e.payments ?? {}).some(([e, n]) => !n && e >= t.start.slice(0, 7) && e <= r.slice(0, 7)), o = e.date >= t.start && e.date <= r;
	return {
		paid: i.length > 0,
		unknown: !i.length && a,
		pending: o && !i.length && !a,
		text: i.length ? `已缴 · ${i.join("、")}` : a ? "已标缴费，实缴日期待补" : o ? "到期未标缴费" : "账期内无缴费记录"
	};
}
function Nr(e, t, n) {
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
			value: Vt(t, e),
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
			目标: K(e.target),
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
			本账期缴费: Mr(e, n, t.bills.asOf).text
		},
		note: ""
	}));
}
function Pr(e, t, n) {
	if (e === "accounts") return [{
		label: "个人现金合计",
		value: t.accounts ? kr(t.accounts.data.filter((e) => e.included).map((e) => e.balance)) : null,
		unit: "money"
	}];
	if (e === "investments") return [{
		label: "持仓折人民币合计",
		value: t.investments ? kr(Nr(e, t, n).map((e) => e.value)) : null,
		unit: "money"
	}];
	if (e === "projects") return [
		{
			label: "项目目标合计",
			value: t.projects ? kr(t.projects.data.map((e) => e.target)) : null,
			unit: "money"
		},
		{
			label: "登记实际合计",
			value: t.projects ? kr(t.projects.data.map((e) => e.current)) : null,
			unit: "money"
		},
		{
			label: "账期实付补计",
			value: t.projects ? yt(t.projects.data, n.start, t.projects.asOf).total : null,
			unit: "money"
		}
	];
	let r = t.bills?.data.map((e) => Mr(e, n, t.bills.asOf));
	return [
		{
			label: "登记金额合计",
			value: t.bills ? kr(t.bills.data.map((e) => e.amount)) : null,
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
function Fr(e, t, n, r) {
	return Or.map((i) => {
		let a = e[i], o = t[i], s = Nr(i, e, n), c = Nr(i, t, r), l = [...new Set([...s.map((e) => e.id), ...c.map((e) => e.id)])].map((e) => {
			let t = s.find((t) => t.id === e), n = c.find((t) => t.id === e), r = t && n ? Object.entries(t.fields).filter(([e, t]) => n.fields[e] !== t).map(([e, t]) => `${e}：${n.fields[e]} → ${t}`) : t ? Object.entries(t.fields).map(([e, t]) => `${e}：${t}`) : [];
			t && n && t.name !== n.name && r.unshift(`名称：${n.name} → ${t.name}`);
			let i = !!(t && n && (t.value !== n.value || r.length || t.note !== n.note)), l = a ? o ? t ? n ? i ? "有变化" : "无变化" : "新增登记" : "移出清单" : "无上期记录" : "本期未记录";
			return {
				id: e,
				name: t?.name ?? n.name,
				current: t?.value ?? null,
				previous: n?.value ?? null,
				delta: t && n ? kr([t.value, -n.value]) : null,
				status: l,
				changes: r,
				note: t?.note ?? ""
			};
		}), u = Pr(i, t, r);
		return {
			scope: i,
			title: Dr[i],
			current: a,
			previous: o,
			rows: l,
			metrics: Pr(i, e, n).map((e, t) => ({
				...e,
				previous: u[t].value,
				delta: e.value === null || u[t].value === null ? null : kr([e.value, -u[t].value])
			})),
			changed: l.filter((e) => e.status === "有变化").length,
			added: l.filter((e) => e.status === "新增登记").length,
			removed: l.filter((e) => e.status === "移出清单").length
		};
	});
}
function Ir(e, t, n, r) {
	let i = (e, t = "money") => e === null ? "未记录" : t === "count" ? `${e} 项` : K(e);
	return Fr(e, t, n, r).map((e) => [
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
var Lr = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function Rr(e, t = []) {
	t = [...t].sort((e, t) => e.savedAt.localeCompare(t.savedAt));
	let n = /* @__PURE__ */ new Map();
	for (let r of [...e].filter((e) => e.type === "week").sort((e, t) => e.savedAt.localeCompare(t.savedAt))) {
		let e = mr(r, t).draft, i = pr(r, t, "").initial;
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
			...un("week", r.asOf),
			savedAt: r.savedAt
		};
		n.set(t, {
			...cr({
				...a,
				end: r.asOf
			}, r.moduleDraft),
			savedAt: r.savedAt
		});
	}
	return [...n.values()].map((e) => {
		let n = (n) => {
			let r = n === "income" ? "income" : "spending", i = t.filter((t) => t.published && t.reviewId === `week:${e.start}` && t.asOf === e.end && (!t.module || t.module === r) && (!t.revisedModule || t.revisedModule === r)).at(-1)?.after, a = n === "income" ? e.incomeLedger ?? e.ledger : e.ledger;
			return !i?.monthlyRecords || !i.datedEntries ? (a ?? []).filter((e) => e.flow === n) : zn(i.monthlyRecords, i.datedEntries, e.start, e.end).rows.filter((e) => e.flow === n);
		}, r = n("income");
		return {
			...e,
			ledger: [...r, ...n("expense")],
			incomeLedger: r
		};
	}).sort((e, t) => e.start.localeCompare(t.start));
}
function zr(e, t, n, r) {
	let i = t === "income" ? e.income : e.amounts[t];
	if (i == null) return null;
	if (e.start >= n && e.end <= r) return i;
	if (t === "investment" || t === "emergency") return e.end >= n && e.end <= r ? i : 0;
	let a = (t === "income" ? e.incomeLedger ?? e.ledger ?? [] : e.ledger ?? []).filter((e) => t === "income" ? e.flow === "income" : e.flow === "expense" && e.group === t);
	if (Lr(a.map((e) => e.amount)) === i) return Lr(a.filter((e) => e.date >= n && e.date <= r).map((e) => e.amount));
	if (t !== "income" && (e.start < n && n.endsWith("-10") && e.end <= r || e.end > r && r.endsWith("-09") && e.start >= n)) {
		let r = e.expenseMonthSplit?.[t];
		if (r !== void 0) return U(e.start) === n.slice(0, 7) ? r : Lr([i, -r]);
	}
	return i === 0 ? 0 : null;
}
function Br(e, t, n, r, i = []) {
	let a = Rt(n), o = r < a.end ? r : a.end, s = Rr(e, t).filter((e) => e.start <= o && e.end >= a.start), c = [], l = (e) => {
		let t = s.map((t) => zr(t, e, a.start, o));
		return !s.length || t.some((e) => e === null) ? (c.push(e === "income" ? "收入" : W.find((t) => t.id === e).name), null) : Lr(t);
	}, u = l("income"), d = Object.fromEntries(W.map((e) => [e.id, l(e.id)])), f = W.filter((e) => e.flow === "expense").map((e) => d[e.id]), p = f.some((e) => e === null) ? null : Lr(f), m = yt(i, a.start, o).total, h = p === null ? null : Lr([p, m]), g = u === null || h === null ? null : Lr([u, -h]), _ = 0, v = 0, y = [];
	for (let e = a.start; e <= o; e = new Date(Date.parse(e) + 864e5).toISOString().slice(0, 10)) v++, s.some((t) => t.start <= e && t.end >= e) ? _++ : y.push(e);
	let b = [...s].filter((e) => e.end <= o).at(-1), x = jr(e, t, a.start, o), S = v > 0 && _ === v && !c.length, C;
	if (S && b && Object.values(b.balances).every((e) => e !== null)) {
		let r = Rt(Lt(n, -1));
		C = fn({
			...un("month", o, 10),
			income: u,
			amounts: d,
			balances: b.balances,
			accounts: b.accounts,
			investments: b.investments,
			goals: b.goals,
			summary: `由 ${s.length} 周记录自动汇总；${a.start} 至 ${o}，已覆盖 ${_}/${v} 天；余额截至 ${b.end}。`,
			notes: Object.fromEntries(W.map((e) => [e.id, s.filter((t) => t.notes[e.id]).map((t) => `${t.start}：${t.notes[e.id]}`).join("；")])),
			monthlyProjectPaid: m,
			monthlyModules: x,
			monthlyModuleBaseline: {
				...r,
				modules: jr(e, t, r.start, r.end)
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
		report: C,
		closing: b,
		modules: x
	};
}
//#endregion
//#region app/monthly-module-comparison.tsx
var Vr = {
	accounts: "计入个人现金的账户合计；余额变化不等于收支结余。",
	investments: "按各期保存的汇率折人民币；市值变化包含投入、市场与汇率变化，不等于投资收益。",
	projects: "登记实际是项目清单金额；账期实付补计仅含付款日期落在账期内、且未计入支出账本的项目。",
	bills: "登记金额不是实际支出；缴费按实缴日期归入10号账期，未填实缴日期不推定已缴月份。"
}, Hr = {
	accounts: "账户余额",
	investments: "持仓市值",
	projects: "登记实际",
	bills: "登记金额"
}, Ur = (e, t = "money") => e === null ? "未记录" : t === "count" ? `${e} 项` : K(e), Wr = (e, t = "money") => e === null ? "无基准" : `${e > 0 ? "+" : ""}${Ur(e, t)}`;
function Gr({ current: e, previous: t, currentRange: n, previousRange: r }) {
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "monthly-review monthly-modules",
		"aria-label": "月度模块变化对比",
		children: Fr(e, t, n, r).map((e) => /* @__PURE__ */ (0, B.jsxs)("section", {
			className: `monthly-module-block monthly-module-${e.scope}`,
			"aria-label": `月度${e.title}对比`,
			children: [
				/* @__PURE__ */ (0, B.jsxs)("header", { children: [/* @__PURE__ */ (0, B.jsxs)("h3", { children: [e.title, "变化"] }), /* @__PURE__ */ (0, B.jsx)("span", { children: e.current ? e.previous ? `更新 ${e.changed} · 新增 ${e.added} · 移出 ${e.removed}` : "无上期记录" : "本期未记录" })] }),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "monthly-module-dates",
					children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: ["本期截至：", e.current?.asOf ?? "未记录"] }), /* @__PURE__ */ (0, B.jsxs)("span", { children: ["上期截至：", e.previous?.asOf ?? "未记录"] })]
				}),
				/* @__PURE__ */ (0, B.jsx)("p", {
					className: "review-caption",
					children: Vr[e.scope]
				}),
				(!e.current || !e.previous) && /* @__PURE__ */ (0, B.jsx)("p", {
					className: "review-caption",
					children: "缺少该账期的已保存快照，不将空缺视为零，也不以当前模块数据替代历史。"
				}),
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, B.jsxs)("table", {
						className: "review-table",
						children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", { children: "汇总" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "本期" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "上期" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "变化" })
						] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.metrics.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", {
							className: "monthly-review-total",
							children: [
								/* @__PURE__ */ (0, B.jsx)("th", {
									scope: "row",
									children: e.label
								}),
								/* @__PURE__ */ (0, B.jsx)("td", { children: Ur(e.value, e.unit) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: Ur(e.previous, e.unit) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: Wr(e.delta, e.unit) })
							]
						}, e.label)) })]
					})
				}),
				e.rows.length > 0 ? /* @__PURE__ */ (0, B.jsxs)("details", {
					className: "review-method",
					open: !0,
					children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
						Hr[e.scope],
						"明细 · ",
						e.rows.length,
						" 项"
					] }), /* @__PURE__ */ (0, B.jsx)("div", {
						className: "table-wrap",
						children: /* @__PURE__ */ (0, B.jsxs)("table", {
							className: "review-table",
							children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "本期" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "上期" }),
								/* @__PURE__ */ (0, B.jsx)("th", { children: "金额变化" })
							] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.rows.map((t) => /* @__PURE__ */ (0, B.jsxs)(D.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsxs)("th", {
									scope: "row",
									children: [t.name, /* @__PURE__ */ (0, B.jsx)("small", {
										className: `monthly-module-state ${t.status === "无变化" ? "unchanged" : ""}`,
										children: t.status
									})]
								}),
								/* @__PURE__ */ (0, B.jsx)("td", { children: t.current === null ? e.current ? "未在清单" : "未记录" : K(t.current) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: t.previous === null ? e.previous ? "未在清单" : "未记录" : K(t.previous) }),
								/* @__PURE__ */ (0, B.jsx)("td", { children: Wr(t.delta) })
							] }), (t.changes.length > 0 || t.note) && /* @__PURE__ */ (0, B.jsx)("tr", {
								className: "monthly-module-detail",
								children: /* @__PURE__ */ (0, B.jsxs)("td", {
									colSpan: 4,
									children: [t.changes.length > 0 && /* @__PURE__ */ (0, B.jsx)("ul", { children: t.changes.map((e, t) => /* @__PURE__ */ (0, B.jsx)("li", { children: e }, t)) }), t.note && /* @__PURE__ */ (0, B.jsxs)("p", { children: ["本期说明：", t.note] })]
								})
							})] }, t.id)) })]
						})
					})]
				}) : e.current && /* @__PURE__ */ (0, B.jsx)("p", {
					className: "review-caption",
					children: "该次保存的清单为空。"
				}),
				(e.added > 0 || e.removed > 0) && /* @__PURE__ */ (0, B.jsx)("p", {
					className: "review-caption",
					children: "新增、移出仅表示清单变化，不推定开户、销户、买卖或付款。"
				}),
				e.current?.note && /* @__PURE__ */ (0, B.jsxs)("details", {
					className: "review-method",
					open: !0,
					children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "本账期变化说明" }), /* @__PURE__ */ (0, B.jsx)("p", {
						className: "monthly-module-notes",
						children: e.current.note
					})]
				}),
				e.previous?.note && /* @__PURE__ */ (0, B.jsxs)("details", {
					className: "review-method",
					children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "上账期变化说明" }), /* @__PURE__ */ (0, B.jsx)("p", {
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
function Kr({ records: e, updates: t, today: n, projects: r, onSave: i }) {
	let [a, o] = (0, D.useState)(() => U(n)), s = Br(e, t, a, n, r), c = Br(e, t, Lt(a, -1), n, r), l = (e) => e === null ? "待补齐" : K(e), u = (e, t) => e === null || t === null || !s.complete || !c.complete ? "暂不比较" : `${e - t > 0 ? "+" : ""}${K(Math.round((e - t) * 100) / 100)}`;
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		"aria-label": "自动月度复盘",
		className: "monthly-review",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "review-toolbar",
				children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "月度复盘 · 本月与上月" }), /* @__PURE__ */ (0, B.jsxs)("label", {
					className: "field",
					children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "账期月份" }), /* @__PURE__ */ (0, B.jsx)("input", {
						type: "month",
						"aria-label": "月度复盘账期",
						value: a,
						max: U(n),
						onChange: (e) => {
							/^\d{4}-\d{2}$/.test(e.target.value) && o(e.target.value);
						}
					})]
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("p", {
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
			!s.complete && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "review-status",
				role: "status",
				children: [
					"本期记录待补齐",
					s.gaps.length ? ` · 未覆盖 ${s.gaps.length} 天` : "",
					s.missing.length ? ` · 待确认：${s.missing.join("、")}` : ""
				]
			}),
			s.gaps.length > 0 && /* @__PURE__ */ (0, B.jsxs)("details", {
				className: "review-method",
				children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
					"未覆盖日期 · ",
					s.gaps.length,
					" 天"
				] }), /* @__PURE__ */ (0, B.jsx)("p", {
					className: "review-caption",
					children: s.gaps.join("、")
				})]
			}),
			!c.complete && /* @__PURE__ */ (0, B.jsxs)("p", {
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
			s.days !== c.days && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "review-caption",
				children: [
					"两期统计天数不同：本期 ",
					s.days,
					" 天，上期 ",
					c.days,
					" 天。"
				]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
						/* @__PURE__ */ (0, B.jsxs)("th", { children: [a, " 账期"] }),
						/* @__PURE__ */ (0, B.jsxs)("th", { children: [c.month, " 账期"] }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "金额变化" })
					] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: [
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
					].map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", {
						className: e.key === "spending" || e.key === "surplus" ? "monthly-review-total" : void 0,
						children: [
							/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: l(s[e.key]) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: l(c[e.key]) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: u(s[e.key], c[e.key]) })
						]
					}, e.key)) })]
				})
			}),
			/* @__PURE__ */ (0, B.jsx)("h3", { children: "分类复盘" }),
			/* @__PURE__ */ (0, B.jsx)("p", {
				className: "review-caption",
				children: "投资和应急净划拨按周复盘截至日归属账期，不计入实际消费。"
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", { children: "分类" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "本期实际" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "上期实际" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "金额变化" })
					] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: W.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsxs)("th", { children: [e.name, e.flow === "transfer" && /* @__PURE__ */ (0, B.jsx)("small", { children: "净划拨，不计消费" })] }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: l(s.amounts[e.id]) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: l(c.amounts[e.id]) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: u(s.amounts[e.id], c.amounts[e.id]) })
					] }, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, B.jsx)(Gr, {
				current: s.modules,
				previous: c.modules,
				currentRange: s,
				previousRange: c
			}),
			/* @__PURE__ */ (0, B.jsx)("h3", { children: "本账期周复盘" }),
			s.weeks.length ? s.weeks.map((e) => /* @__PURE__ */ (0, B.jsxs)("details", {
				className: "review-method",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
						e.start,
						" 至 ",
						e.end
					] }),
					/* @__PURE__ */ (0, B.jsx)("p", { children: e.overallChange || e.summary || "未填写整体变化说明" }),
					W.filter((t) => e.notes[t.id]).map((t) => /* @__PURE__ */ (0, B.jsxs)("p", { children: [/* @__PURE__ */ (0, B.jsxs)("strong", { children: [t.name, "："] }), e.notes[t.id]] }, t.id))
				]
			}, e.start)) : /* @__PURE__ */ (0, B.jsx)("p", {
				className: "muted",
				children: "本账期尚无已保存的周复盘。"
			}),
			s.closing && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "review-caption",
				children: [
					"期末余额取最近已保存周记录：",
					s.closing.end,
					"，不累加各周余额。"
				]
			}),
			s.complete && !s.report && /* @__PURE__ */ (0, B.jsx)("p", {
				className: "review-status",
				children: "收支已汇总，期末账户或资产负债余额尚未核对完整。"
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "data-actions",
				children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function qr(e, t, n) {
	let r = URL.createObjectURL(new Blob([t], { type: n })), i = document.createElement("a");
	i.href = r, i.download = e, i.click(), window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
var Jr = (e) => e.trim() === "" ? null : Number(e), Yr = (e) => e === null ? "无基准" : `${e > 0 ? "+" : ""}${K(e)}`;
function Xr({ records: e, weeklyNotes: t = {}, onSaveNote: n, plan: r, accounts: i, investments: a, goals: o, dashboardAsOf: s, sourceSignature: c, moduleSignatures: l, moduleUpdates: u, onSaveModule: d, focusSource: f, ledgerMonths: p, datedEntries: m, onSaveIncome: h, onDeleteIncome: g, onOpenModule: _, onExportBackup: v, backupReady: y, backupStatus: b, onChange: x }) {
	let S = An();
	function C(n, r = on(), s = 10) {
		let c = e.filter((e) => e.accounts && e.end <= r).sort((e, t) => t.end.localeCompare(e.end))[0], d = {
			...un(n, r, s),
			focus: Jt(f),
			investments: structuredClone(a),
			goals: o.map((e) => ({ ...e }))
		};
		return d.type === "week" && (d.overallChange = e.find((e) => e.id === `week:${d.start}`)?.overallChange ?? t[d.start] ?? ""), d.balances = {
			...d.balances,
			investments: Ht(a),
			otherAssets: f.assets.reduce((e, t) => e + t.amount, 0),
			debt: f.debts.reduce((e, t) => e + t.amount, 0)
		}, hr(en(d, i, c?.accounts), u, l);
	}
	let [w, T] = (0, D.useState)(() => C()), [E, O] = (0, D.useState)(null), [ee, te] = (0, D.useState)([]), [k, A] = (0, D.useState)(!0), [ne, re] = (0, D.useState)(!1), [ie, j] = (0, D.useState)(!1), [M, ae] = (0, D.useState)(""), [oe, se] = (0, D.useState)(!1), [ce, N] = (0, D.useState)(!1), [le, ue] = (0, D.useState)(""), [de, fe] = (0, D.useState)(!1), [pe, me] = (0, D.useState)(""), [he, ge] = (0, D.useState)(0), [_e, ve] = (0, D.useState)(!1), [ye, be] = (0, D.useState)(!0), [xe, P] = (0, D.useState)(!1), [Se, Ce] = (0, D.useState)(c), [we, Te] = (0, D.useState)(l), Ee = Sr(Se, c), De = `需重新核对：${Ee.map((e) => or[e]).join("、")}。未保存的输入仍保留。`, [Oe, ke] = (0, D.useState)(e.length ? "report" : "entry"), [Ae, je] = (0, D.useState)(e[0]?.id ?? ""), [Me, Ne] = (0, D.useState)(""), [Pe, Fe] = (0, D.useState)(r.mode), Ie = (0, D.useRef)(null), Le = (0, D.useRef)(null), Re = (0, D.useRef)(null), ze = (0, D.useRef)(null), [Be, F] = (0, D.useState)(null), [Ve, He] = (0, D.useState)(null), I = e.find((e) => e.id === Ae) ?? e[0], L = I ? wn(I, e, f.projects) : null, Ue = I?.monthlyModuleBaseline ?? (L?.previous ? {
		start: L.previous.start,
		end: L.previous.end,
		modules: L.previous.monthlyModules ?? {}
	} : void 0), We = u.findLastIndex((e) => e.reviewId === I?.id && !e.module), Ge = u.some((e, t) => t > We && e.reviewId === I?.id && !!e.module), Ke = [
		s ?? "",
		gn(e)?.end ?? "",
		...u.filter((e) => e.published).map((e) => e.asOf)
	].sort().at(-1), qe = w.type === "week" && w.end <= S && w.end >= Ke, Je = E?.type === "week" && (w.end < Ke || E.start < ln("week", S).start) && w.end === E.end && w.start === E.start, R = qe && ye && !Je, Ye = (qe || Je) && !fr(we.spending, l.spending, w.start, w.end), Xe = Ye ? dr(l.spending, w.start, w.end) ?? [] : [], Ze = qe && !E ? o.map((e) => tr(e, o, i).mode === "manual" ? w.goals?.find((t) => t.id === e.id) ?? e : e) : w.goals, Qe = k && w.end === S, z = zn(p, m, w.start, w.end), $e = JSON.stringify(z), et = !!w.ledger || ne, tt = z.rows.filter((e) => e.flow === "income"), nt = JSON.stringify(tt), rt = et || oe || !!w.incomeLedger, it = p.filter((e) => e.id >= w.start.slice(0, 7) && e.id <= w.end.slice(0, 7)), at = it.find((e) => e.id === pe) ?? it.at(-1), ot = ln("month", w.end, 10), st = zn(p, m, ot.start, ot.end), ct = xn(st.rows, ot.start, ot.end, f.projects), lt = ct.reduce((e, t) => e + Math.round(t.spending * 100), 0) / 100;
	oe && !ne && le !== nt && (ue(nt), N(!1), T((e) => Vn(e, tt))), ne && $e !== M && (ae($e), j(!1), z.unassigned.length || T((e) => Bn(e, z.rows))), Qe && (!w.focus || !Yt(w.focus, f)) && (T((e) => ({
		...e,
		focus: Xt(e.focus, f)
	})), ut([
		"projects",
		"bills",
		"balance"
	]));
	function ut(e) {
		Ce((t) => Cr(t, c, e)), Te((t) => ({
			...t,
			...Object.fromEntries(e.map((e) => [e, l[e]]))
		}));
	}
	let dt = de || w.income !== null || Object.values(w.amounts).some((e) => e !== null) || Object.values(w.balances).some((e) => e !== null) || !!(w.summary || w.overallChange) || Object.values(w.notes).some(Boolean) || Object.values(w.focus?.checks ?? {}).some(Boolean) || Object.values(w.focus?.notes ?? {}).some(Boolean);
	(0, D.useEffect)(() => {
		Ve ? Le.current?.showModal() : Le.current?.close();
	}, [Ve]), (0, D.useEffect)(() => {
		Be ? Re.current?.showModal() : Re.current?.close();
	}, [Be]);
	function ft(e, t) {
		let n = e instanceof Error ? e.message : "操作失败，请重试。";
		Ne(n), ze.current = t ?? null, F({
			title: "未保存，请检查",
			message: n,
			hasField: !!t
		});
	}
	function pt() {
		let e = ze.current;
		if (ze.current = null, Re.current?.close(), F(null), e?.isConnected) {
			for (let t = e.parentElement; t; t = t.parentElement) t instanceof HTMLDetailsElement && (t.open = !0);
			e.scrollIntoView({ block: "center" }), e.focus({ preventScroll: !0 });
		}
	}
	function mt(e) {
		try {
			e();
		} catch (e) {
			ft(e);
		}
	}
	function ht(e, t, n) {
		e ? He({
			message: t,
			action: n
		}) : mt(n);
	}
	function gt() {
		se(!1), N(!1), fe(!1), me(""), ge((e) => e + 1);
	}
	function _t(t = w.type, n = w.end, r = t === w.type && t === "month" ? w.monthStartDay ?? 1 : 10) {
		ht(dt, "切换会清空当前未保存的输入，是否继续？", () => {
			let i = t === "week" && n !== S ? e.find((e) => e.type === "week" && e.end === n) : void 0;
			if (i) {
				jt(i);
				return;
			}
			T(C(t, n, r)), O(null), Ce(c), P(!1), Te(l), gt(), re(!1), j(!1), A(n === S), ve(!1), ke("entry"), Ne("");
		});
	}
	function vt() {
		try {
			if (de) throw Error("收入录入尚未保存，请先点击保存收入或取消修改。");
			if (oe && !ne && !ce) throw Error("请先核对本期工资和其他收入。");
			if (ne && (z.unassigned.length || !ie)) throw Error("请先确认日期收支分类完整，并核对本期全部收支。");
			if (R && Ee.length) throw Error(De);
			if (R && Ye) throw Error("请先在支出表下核对本周账本差异，再更新看板。");
			let t = [...w.accounts && !_e ? ["账户余额"] : [], ...R ? [
				!xe && "投资账户",
				!w.focus?.checks.projects && "大花费项目",
				!w.focus?.checks.bills && "账单与订阅",
				!w.focus?.checks.balance && "资产负债"
			].filter(Boolean) : []];
			if (t.length) throw Error(`以下模块尚未确认：${t.join("、")}。可分别点击该模块的“保存并更新”，或勾选核对后全部保存。`);
			let n = w.type === "month" ? w.budget ?? {
				mode: Pe,
				amounts: Object.fromEntries(r.rows.map((e) => [e.id, e[Pe]]))
			} : void 0, i = fn({
				...w,
				goals: Ze,
				budget: n,
				savedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			ht(e.some((e) => e.id === i.id), "该周期已有记录，是否用本次数据更新？", () => {
				let t = x(pn(e, i), {
					record: i,
					publish: R || Je,
					sourceSignature: Se,
					...Je && E ? { revision: {
						original: E,
						spending: we.spending
					} } : {}
				});
				je(i.id), ke("report"), T(structuredClone(t.record ?? i)), E && O(t.record ?? i), R && Ce(t.sourceSignature), (R || Je) && t.moduleSignatures && Te(t.moduleSignatures), gt(), re(!1), j(!1), A(!1);
				let n = Je ? `${i.start} 至 ${i.end} 的修订已保存，关联账本与趋势已更新。后来各期的期末余额不变。` : R ? "本期收支、账户、投资及其他模块已更新，更新前后的历史已保存到本机。跨电脑使用前请确认云端保存成功。" : "历史报告已保存到本机，当前看板未覆盖。跨电脑使用前请确认云端保存成功。";
				Ne(n), F({
					title: R || Je ? "保存并更新完毕" : "历史报告保存完毕",
					message: n
				});
			});
		} catch (e) {
			ft(e);
		}
	}
	function yt(t) {
		try {
			if (Je && E) {
				if (t === "income" && de) throw Error("请先保存本周的收入明细。");
				let n = cr(E, lr(w, t));
				(t === "spending" || t === "income") && (n.ledger = w.ledger), t === "income" && (n.incomeLedger = w.incomeLedger);
				let r = fn({
					...n,
					savedAt: (/* @__PURE__ */ new Date()).toISOString()
				}), i = x(pn(e, r), {
					record: r,
					publish: !0,
					sourceSignature: Se,
					revision: {
						original: E,
						spending: we.spending,
						module: t
					}
				});
				O(i.record ?? r), t === "spending" && i.moduleSignatures && Te((e) => ({
					...e,
					spending: i.moduleSignatures.spending
				}));
				let a = `${w.start} 至 ${w.end} 的${or[t]}已修订，其他输入未提交。`;
				Ne(a), F({
					title: "保存并更新完毕",
					message: a
				});
				return;
			}
			if (!qe) throw Error("仅最新周复盘可以更新模块；历史或未来期间请保存历史报告。");
			if (t === "income" && de) throw Error("收入明细尚未保存，请先点击保存收入。");
			let n = d({
				...w,
				goals: Ze
			}, t, t === "income" ? l.income : we[t]);
			T((e) => cr(e, n.patch)), A(!1), Te((e) => ({
				...e,
				[t]: n.moduleSignature,
				...n.goalsSignature && e.goals === l.goals ? { goals: n.goalsSignature } : {}
			}));
			let r = br.filter((e) => e === t);
			(t === "accounts" || t === "spending") && !Ee.includes("goals") && r.push("goals"), Ce((e) => Cr(e, n.sourceSignature, r)), t === "accounts" && ve(!0), t === "investments" && P(!0), t === "income" && N(!0);
			let i = `${or[t]}已写回对应模块并保存到本机，更新前后历史已保留。其他未保存输入保持不变；跨电脑使用请确认云同步成功。`;
			Ne(i), F({
				title: "保存并更新完毕",
				message: i
			});
		} catch (e) {
			ft(e);
		}
	}
	function bt() {
		mt(() => {
			n(w.start, w.overallChange ?? ""), E && O({
				...E,
				overallChange: w.overallChange?.trim() ? w.overallChange : void 0
			});
			let e = `${w.start} 这一周的说明已保存到本机。其他输入未提交；跨电脑使用前请确认云同步成功。`;
			Ne(e), F({
				title: "保存并更新完毕",
				message: e
			});
		});
	}
	function xt(e) {
		let t = e.currentTarget.dataset.reviewSave, n = e.currentTarget.closest("[data-review-module]")?.querySelector("input:invalid:not([type=\"checkbox\"]),select:invalid,textarea:invalid");
		if (n) {
			ft(/* @__PURE__ */ Error(`${n.getAttribute("aria-label") || n.labels?.[0]?.textContent || or[t]}：${n.validationMessage}`), n);
			return;
		}
		yt(t);
	}
	function St(e) {
		return w.type === "week" ? /* @__PURE__ */ (0, B.jsxs)("button", {
			type: "button",
			className: "primary-button",
			disabled: !qe && !Je,
			"data-review-save": e,
			onClick: xt,
			children: ["保存并更新", or[e]]
		}) : null;
	}
	async function Ct(t) {
		try {
			let n = mn(JSON.parse(await t.text())), r = n.filter((t) => e.some((e) => e.id === t.id));
			ht(r.length > 0, `有 ${r.length} 个相同周期，是否更新这些记录？`, () => {
				x(n.reduce(pn, e)), je(n[0]?.id ?? Ae), ke("report"), Ne(`已导入 ${n.length} 条复盘；跨电脑使用前请保存完整版本到云端。`);
			});
		} catch (e) {
			Ne(e instanceof Error ? e.message : "导入失败");
		} finally {
			Ie.current && (Ie.current.value = "");
		}
	}
	function wt() {
		try {
			if (w.type === "week") return;
			let t = En(e, w.type, w.end, w.monthStartDay ?? 1);
			ht(dt, "汇总将替换当前输入，是否继续？", () => {
				T(t), gt(), re(!1), j(!1), A(!1), ve(!1), Ne("已汇总连续覆盖的记录，请核对后保存。");
			});
		} catch (e) {
			Ne(e instanceof Error ? e.message : "汇总失败");
		}
	}
	function V(e, t) {
		let n = (w.accounts ?? []).map((n) => n.id === e ? {
			...n,
			...t
		} : n);
		T({
			...w,
			accounts: n,
			balances: {
				...w.balances,
				cash: $t(n)
			}
		}), ve(!1);
	}
	function Tt() {
		if (Je) return Ne("历史修订使用原周账户余额，不带入本周账户。");
		ht(!!w.accounts, "重新带入会替换复盘中的账户余额与说明，是否继续？", () => {
			T(en(w, i, w.accounts ?? C(w.type, w.end).accounts)), ut(["accounts"]), ve(!1);
		});
	}
	function Et() {
		let e = C(w.type, w.end, w.monthStartDay ?? 1);
		e.accounts = e.accounts?.map((e) => ({
			...e,
			balance: null
		})), e.balances.cash = null, qr("finance-review-template.json", JSON.stringify(e, null, 2), "application/json");
	}
	function Dt(e) {
		if (Je) return Ne("历史修订使用原周关键事项，不带入本周清单。");
		if (!w.focus) return;
		let t = JSON.stringify(w.focus[e]) !== JSON.stringify(f[e]), n = e === "projects" ? "用当前大花费项目替换本期项目清单？未保存的金额、预算日期、实际日期和记账标记会被替换，变化说明保留。" : "用当前账单与提醒替换本期账单清单？未保存的账单金额和日期会被替换，变化说明保留。";
		ht(!Qe || t || w.focus.checks[e], n, () => {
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
			} : t), ut([e]), Ne(`已刷新 ${f[e].length} 项${or[e]}，变化说明已保留，待核对。`);
		});
	}
	function Ot() {
		if (Je) return Ne("历史修订使用原周关键事项，不带入本周清单。");
		ht(!Qe || Object.values(w.focus?.checks ?? {}).some(Boolean), "刷新会带入当前模块数据并重新核对，变化说明保留。历史复盘请确认这些数据属于该截至日。", () => {
			let e = Jt(f);
			e.notes = { ...w.focus?.notes }, w.investments && (e.holdings = Ht(w.investments));
			let t = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
			A(!1), T({
				...w,
				focus: e,
				balances: {
					...w.balances,
					otherAssets: t(e.assets),
					debt: t(e.debts)
				}
			}), ut([
				"projects",
				"bills",
				"balance"
			]);
		});
	}
	function kt() {
		if (Je) return Ne("历史修订使用原周资产负债，不带入本周余额。");
		if (!w.focus) return;
		let { assets: e, debts: t } = f, n = JSON.stringify([w.focus.assets, w.focus.debts]) !== JSON.stringify([e, t]);
		ht(!Qe || n || w.focus.checks.balance, "用当前资产负债表替换本期补录资产和负债明细？未保存的金额会被替换，变化说明和其他模块保留。", () => {
			let n = (e) => e.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100;
			T((r) => r.focus ? {
				...r,
				focus: {
					...r.focus,
					assets: e.map((e) => ({ ...e })),
					debts: t.map((e) => ({ ...e })),
					holdings: r.investments ? Ht(r.investments) : f.holdings,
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
			} : r), ut(["balance"]), Ne(`已刷新 ${e.length} 项补录资产、${t.length} 项负债及合计，待核对。`);
		});
	}
	function At() {
		ht(!0, "将重新带入当前账户、投资、项目、账单、资产负债及目标余额，并重置核对。已填收支不变，是否继续？", () => {
			let e = C(w.type, w.end, w.monthStartDay ?? 1);
			T({
				...w,
				accounts: e.accounts,
				investments: e.investments,
				goals: e.goals,
				focus: e.focus,
				balances: e.balances
			}), Ce(c), A(!1), ve(!1), P(!1), Te(l);
		});
	}
	function jt(e) {
		je(e.id), be(!0);
		let t = u.findLast((t) => t.published && !t.module && t.reviewId === e.id && t.after.financeReviews?.some((t) => t.id === e.id && t.savedAt === e.savedAt))?.after;
		O(e.type === "week" ? e : null);
		let n = structuredClone(e), r = Object.fromEntries(Object.keys(or).map((e) => [e, t ? ur(t, e) : ""]));
		if (e.type === "week") {
			let t = mr(e, u);
			n = t.draft, Object.assign(r, t.signatures);
			let i = u.findLast((t) => t.reviewId === e.id && t.asOf === e.end && t.published && (t.module === "spending" || !t.module));
			i && (r.spending = ur(i.after, "spending"));
			let { initial: a, versions: o } = pr(e, u, l.spending);
			n.ledger && W.some(({ id: e, flow: t }) => t === "expense" && a.amounts[e] !== n.amounts[e]) && (n.ledger = void 0), n = {
				...n,
				...a
			}, te(o);
		}
		T(n), gt(), A(!1), re(!1), j(!1), ve(!!n.accounts), P(!!n.investments), Ce(t ? xr(t) : ""), Te(r), ke("entry"), Ne("");
	}
	function H() {
		ht(!0, `${De} 仅用当前看板替换上述模块的复盘明细，是否继续？`, () => {
			let e = (e) => Ee.includes(e), t = {
				...w,
				balances: { ...w.balances }
			};
			e("accounts") && (t = en(t, i, w.accounts), ve(!1)), e("investments") && (t.investments = structuredClone(a), t.balances.investments = Ht(a), P(!1)), e("goals") && (t.goals = o.map((e) => ({ ...e })));
			let n = Jt(f), r = t.focus ?? n;
			t.focus = {
				...r,
				checks: { ...r.checks },
				holdings: t.investments ? Ht(t.investments) : r.holdings
			}, e("projects") && (t.focus.projects = n.projects, t.focus.checks.projects = !1), e("bills") && (t.focus.bills = n.bills, t.focus.checks.bills = !1), e("balance") && (t.focus.assets = n.assets, t.focus.debts = n.debts, t.focus.checks.balance = !1, t.balances.otherAssets = n.assets.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100, t.balances.debt = n.debts.reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100), T(t), A(!1), ut(Ee), Ne("已带入变化的模块，请核对后保存。其他模块的输入已保留。");
		});
	}
	function Mt(e) {
		let t = Ht(e);
		P(!1), A(!1), T({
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
	function Nt() {
		if (!w.focus) return;
		let e = w.focus;
		ht(w.balances.otherAssets !== null || w.balances.debt !== null, "将以快照中的补录资产、负债合计替换这两项本期余额，现金和证券账户总资产不变。", () => {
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
	function Pt() {
		if (p.some((e) => e.budgets.some((e) => e.reviewPeriod && e.actual !== 0 && e.reviewPeriod.start <= w.end && e.reviewPeriod.end >= w.start))) {
			Ne("本期已有未标具体日期的周复盘汇总。请修订原复盘或补齐日期后核对，不能用仅有日期的明细覆盖这些金额。");
			return;
		}
		ht(w.income !== null || W.some((e) => e.flow === "expense" && w.amounts[e.id] !== null), "将替换本期收入和消费金额，投资与应急划拨、事项说明保持不变。是否继续？", () => {
			T(Bn(w, z.rows)), se(!1), re(!0), ae($e), j(!1), Ne("已按日期带入收支，请核对本期完整性后保存。");
		});
	}
	function Ft() {
		ht(w.income !== null, "以本期带日期的工资和其他到账替换收入合计，支出、划拨及说明不变。是否继续？", () => {
			T(Vn(w, tt)), se(!0), ue(nt), N(!1);
		});
	}
	function It(e, t, n) {
		if (h(e, t, n), Je) {
			Lt();
			return;
		}
		!et && (oe || !w.incomeLedger && (w.income === null || w.income === 0)) && (se(!0), ue(""), N(!1)), Ne("收入已保存到账本。未联动的手填金额或历史快照保留；需更新时请带入本期收入。");
	}
	function Lt() {
		T((e) => ({
			...e,
			ledger: void 0
		})), re(!1), se(!0), ue(""), N(!1), Ne("原周收入明细已更新，请核对收入合计后提交。其他分类不变。");
	}
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "finance-review",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("dialog", {
				ref: Re,
				className: "review-confirm",
				"aria-labelledby": "review-result-title",
				"aria-describedby": "review-result-message",
				onCancel: (e) => {
					e.preventDefault(), pt();
				},
				children: [
					/* @__PURE__ */ (0, B.jsx)("h3", {
						id: "review-result-title",
						children: Be?.title
					}),
					/* @__PURE__ */ (0, B.jsx)("p", {
						id: "review-result-message",
						children: Be?.message
					}),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "data-actions",
						children: /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "primary-button",
							autoFocus: !0,
							onClick: pt,
							children: Be?.hasField ? "前往检查" : "知道了"
						})
					}),
					R && Ee.length > 0 && Be?.message === De && /* @__PURE__ */ (0, B.jsx)("button", {
						type: "button",
						className: "secondary-button",
						onClick: () => {
							pt(), H();
						},
						children: "只带入变化的模块"
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("dialog", {
				ref: Le,
				className: "review-confirm",
				"aria-labelledby": "review-confirm-title",
				onCancel: (e) => {
					e.preventDefault(), He(null);
				},
				children: [
					/* @__PURE__ */ (0, B.jsx)("h3", {
						id: "review-confirm-title",
						children: "确认更新"
					}),
					/* @__PURE__ */ (0, B.jsx)("p", { children: Ve?.message }),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "data-actions",
						children: [/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button",
							autoFocus: !0,
							onClick: () => He(null),
							children: "取消"
						}), /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "primary-button",
							onClick: () => {
								let e = Ve?.action;
								He(null), e && mt(e);
							},
							children: "确认"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "review-toolbar",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "period-tabs",
					"aria-label": "复盘视图",
					children: [
						/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: Oe === "entry" ? "active" : "",
							"aria-pressed": Oe === "entry",
							onClick: () => ke("entry"),
							children: "更新数据"
						}),
						/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: Oe === "report" ? "active" : "",
							"aria-pressed": Oe === "report",
							onClick: () => ke("report"),
							children: "前后对比"
						}),
						/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: Oe === "monthly" ? "active" : "",
							"aria-pressed": Oe === "monthly",
							onClick: () => ke("monthly"),
							children: "月度复盘"
						})
					]
				}), /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "data-actions",
					children: [
						/* @__PURE__ */ (0, B.jsx)("button", {
							className: "secondary-button",
							type: "button",
							onClick: Et,
							children: "下载模板"
						}),
						/* @__PURE__ */ (0, B.jsx)("button", {
							className: "secondary-button",
							type: "button",
							onClick: () => Ie.current?.click(),
							children: "导入复盘"
						}),
						/* @__PURE__ */ (0, B.jsx)("button", {
							className: "secondary-button",
							type: "button",
							disabled: !e.length,
							onClick: () => qr("finance-reviews.json", JSON.stringify({
								app: "personal-finance-review",
								version: 1,
								records: e
							}, null, 2), "application/json"),
							children: "导出记录"
						}),
						/* @__PURE__ */ (0, B.jsx)("input", {
							className: "visually-hidden",
							ref: Ie,
							type: "file",
							accept: ".json,application/json",
							"aria-label": "导入周期复盘文件",
							onChange: (e) => {
								let t = e.target.files?.[0];
								t && Ct(t);
							}
						})
					]
				})]
			}),
			Me && /* @__PURE__ */ (0, B.jsx)("p", {
				className: "review-status",
				role: "status",
				children: Me
			}),
			Oe === "monthly" && /* @__PURE__ */ (0, B.jsx)(Kr, {
				records: e,
				updates: u,
				today: S,
				projects: f.projects,
				onSave: (t) => {
					ht(e.some((e) => e.id === t.id), "该账期已有月度报告，是否按最新周复盘更新？旧版本将保留在历史中。", () => {
						x(pn(e, t), {
							record: t,
							publish: !1,
							sourceSignature: c
						}), je(t.id), Ne("月度复盘已保存，未重复写入账本，周复盘与历史版本保留。"), F({
							title: "保存并更新完毕",
							message: "月度复盘已按10号账期汇总保存，没有重复记账。"
						});
					});
				}
			}),
			Oe === "entry" && /* @__PURE__ */ (0, B.jsxs)("form", {
				noValidate: !0,
				onSubmit: (e) => {
					e.preventDefault();
					let t = e.currentTarget.querySelector("input:invalid,select:invalid,textarea:invalid");
					if (t) {
						let e = t.getAttribute("aria-label") || t.labels?.[0]?.textContent?.trim() || "复盘字段";
						ft(/* @__PURE__ */ Error(`${e}：${t.type === "checkbox" ? "请勾选确认。" : t.validationMessage}`), t);
						return;
					}
					vt();
				},
				children: [
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "review-toolbar",
						children: E ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("strong", { children: [
							"正在修订：",
							E.start,
							" 至 ",
							E.end
						] }), /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: () => _t("week", S),
							children: "退出修订，返回本周"
						})] }) : /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: ["当前看板截至：", s || "尚未整期更新"] }), /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button",
							onClick: At,
							children: "重新带入当前模块"
						})] })
					}),
					R && Ee.length > 0 && /* @__PURE__ */ (0, B.jsxs)("div", {
						role: "alert",
						children: [
							De,
							" ",
							/* @__PURE__ */ (0, B.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: H,
								children: "只带入变化的模块"
							})
						]
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "review-fields",
						children: [
							/* @__PURE__ */ (0, B.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "复盘周期" }), /* @__PURE__ */ (0, B.jsx)("select", {
									disabled: !!E,
									value: w.type,
									onChange: (e) => e.target.value === "month" ? ke("monthly") : _t(e.target.value),
									children: Object.entries(zt).map(([e, t]) => /* @__PURE__ */ (0, B.jsx)("option", {
										value: e,
										children: t
									}, e))
								})]
							}),
							/* @__PURE__ */ (0, B.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "数据截至" }), /* @__PURE__ */ (0, B.jsx)("input", {
									type: "date",
									required: !0,
									readOnly: !!E,
									value: w.end,
									onInput: (e) => {
										!E && e.currentTarget.validity.valid && e.currentTarget.value && e.currentTarget.value !== w.end && _t(w.type, e.currentTarget.value);
									}
								})]
							}),
							/* @__PURE__ */ (0, B.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "本期外部收入" }), /* @__PURE__ */ (0, B.jsx)("input", {
									"aria-label": "本期外部收入",
									type: "number",
									step: "0.01",
									required: !0,
									readOnly: rt,
									value: w.income ?? "",
									onChange: (e) => T({
										...w,
										income: Jr(e.target.value)
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, B.jsxs)("p", {
						className: "review-caption",
						children: [
							w.start,
							" 至 ",
							w.end,
							" · 人民币 · 填该日期范围内的发生额，不填跨期累计数。没有发生填 0，空白保留为待补。"
						]
					}),
					w.type === "week" && /* @__PURE__ */ (0, B.jsxs)("section", {
						"aria-label": "本周变化说明",
						children: [/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "整体变化说明情况（可选）" }), /* @__PURE__ */ (0, B.jsx)("textarea", {
								rows: 3,
								"aria-label": "整体变化说明情况",
								value: w.overallChange ?? "",
								placeholder: "这周我的钱主要花在哪里？和上周相比，什么变了？下周想做哪一个调整？",
								onChange: (e) => T({
									...w,
									overallChange: e.target.value
								})
							})]
						}), /* @__PURE__ */ (0, B.jsxs)("div", {
							className: "data-actions",
							children: [/* @__PURE__ */ (0, B.jsx)("button", {
								type: "button",
								className: "primary-button",
								onClick: bt,
								children: "保存并更新说明"
							}), /* @__PURE__ */ (0, B.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: () => _("weeklyChanges"),
								children: "查看各周说明"
							})]
						})]
					}),
					w.type === "month" && /* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "月度起算日" }), /* @__PURE__ */ (0, B.jsxs)("select", {
							"aria-label": "月度起算日",
							value: w.monthStartDay ?? 1,
							onChange: (e) => _t(w.type, w.end, Number(e.target.value)),
							children: [/* @__PURE__ */ (0, B.jsx)("option", {
								value: "10",
								children: "每月10日至下月9日"
							}), /* @__PURE__ */ (0, B.jsx)("option", {
								value: "1",
								children: "自然月（保留旧口径）"
							})]
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("section", {
						className: "review-income",
						"aria-label": "复盘收入录入",
						"data-review-module": "income",
						children: [
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "本期收入 · 工资与其他到账" }), /* @__PURE__ */ (0, B.jsxs)("span", {
									className: "review-caption",
									children: [
										w.start,
										" 至 ",
										w.end
									]
								})]
							}),
							it.length > 1 && /* @__PURE__ */ (0, B.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "到账月份" }), /* @__PURE__ */ (0, B.jsx)("select", {
									"aria-label": "复盘收入月份",
									value: at?.id ?? "",
									onChange: (e) => {
										let t = e.target.value;
										ht(de, "切换月份会放弃尚未保存的收入输入，是否继续？", () => {
											me(t), fe(!1);
										});
									},
									children: it.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
										value: e.id,
										children: e.id
									}, e.id))
								})]
							}),
							at ? /* @__PURE__ */ (0, B.jsx)(Yn, {
								embedded: !0,
								range: {
									start: w.start,
									end: w.end
								},
								flow: "income",
								month: at,
								entries: m,
								onSave: It,
								onDelete: (e) => {
									g(e), Je && Lt();
								},
								onDirtyChange: fe
							}, `${w.start}:${w.end}:${at.id}:${he}`) : /* @__PURE__ */ (0, B.jsxs)("p", { children: ["该日期尚无月份账本。", /* @__PURE__ */ (0, B.jsx)("button", {
								type: "button",
								className: "secondary-button",
								onClick: () => _("income"),
								children: "前往收入添加月份"
							})] }),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, B.jsxs)("span", {
									className: "review-caption",
									children: [
										"账本已登记：工资 ",
										K(tt.filter((e) => e.categoryId === "salary").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100),
										" · 其他收入 ",
										K(tt.filter((e) => e.categoryId === "otherIncome").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100)
									]
								}), /* @__PURE__ */ (0, B.jsxs)("div", {
									className: "data-actions",
									children: [/* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										disabled: et || oe,
										onClick: Ft,
										children: "带入本期收入"
									}), !et && (oe || w.incomeLedger) && /* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => {
											se(!1), N(!1), T({
												...w,
												incomeLedger: void 0
											});
										},
										children: "收入改为手填"
									})]
								})]
							}),
							oe && !ne && /* @__PURE__ */ (0, B.jsxs)("label", {
								className: "review-ledger-confirm",
								children: [/* @__PURE__ */ (0, B.jsx)("input", {
									type: "checkbox",
									required: !0,
									checked: ce,
									onChange: (e) => N(e.target.checked)
								}), "已核对本期工资和其他收入，未到账不算收入"]
							}),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "data-actions",
								children: St("income")
							})
						]
					}),
					w.type !== "quarter" && /* @__PURE__ */ (0, B.jsxs)("section", {
						className: "review-cycle",
						"aria-label": "十号账期累计",
						children: [
							/* @__PURE__ */ (0, B.jsx)("h3", { children: "10号账期 · 每周收支" }),
							/* @__PURE__ */ (0, B.jsxs)("p", { children: [
								ot.start,
								" 至 ",
								ot.limit,
								" · 截至 ",
								ot.end
							] }),
							/* @__PURE__ */ (0, B.jsxs)("p", { children: [
								"已登记收入 ",
								K(st.income),
								" · 支出 ",
								K(lt),
								" · 结余 ",
								K(st.income - lt)
							] }),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, B.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", { children: "周内日期" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "工资" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "其他收入" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "支出" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "结余" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "结余较前段" })
									] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: ct.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsxs)("th", { children: [
											e.start.slice(5),
											" 至 ",
											e.end.slice(5),
											/* @__PURE__ */ (0, B.jsxs)("small", { children: [
												e.days,
												" 天 · ",
												e.count,
												" 笔"
											] })
										] }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: e.count ? K(e.salary) : "未登记" }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: e.count ? K(e.other) : "未登记" }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: e.count ? K(e.spending) : "未登记" }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: e.count ? K(e.surplus) : "未登记" }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: e.surplusDelta === null ? "无同天数基准" : Yr(e.surplusDelta) })
									] }, e.start)) })]
								})
							}),
							/* @__PURE__ */ (0, B.jsxs)("p", {
								className: "review-caption",
								children: [
									"口径：日期账本 + 未入账项目实付，不含手填周汇总。未登记不代表没有发生；相关月份还有 ",
									st.undated.length,
									" 项未标日期金额。",
									w.start < ot.start ? "本次复盘跨账期，本表仅列所示账期内的数据。" : ""
								]
							})
						]
					}),
					/* @__PURE__ */ (0, B.jsxs)("section", {
						className: "review-ledger",
						"aria-label": "本期日期收支",
						children: [
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "本期日期收支" }), /* @__PURE__ */ (0, B.jsxs)("div", {
									className: "data-actions",
									children: [/* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => _("income"),
										children: "前往收入"
									}), /* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => _("spending"),
										children: "前往支出"
									})]
								})]
							}),
							/* @__PURE__ */ (0, B.jsxs)("p", { children: [
								"账本已标日期 ",
								z.rows.length,
								" 笔 · 收入 ",
								K(z.income),
								" · 净支出 ",
								K(z.spending)
							] }),
							z.unassigned.length > 0 && /* @__PURE__ */ (0, B.jsxs)("p", {
								role: "alert",
								className: "review-status",
								children: [z.unassigned.length, " 笔支出分类归属待确认，暂不能带入。"]
							}),
							z.undated.length > 0 && /* @__PURE__ */ (0, B.jsxs)("details", { children: [
								/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
									"相关月份还有 ",
									z.undated.length,
									" 项未标日期金额（不计入本期）"
								] }),
								/* @__PURE__ */ (0, B.jsx)("ul", { children: z.undated.map((e, t) => /* @__PURE__ */ (0, B.jsxs)("li", { children: [
									e.month,
									" · ",
									e.name,
									"：",
									K(e.amount)
								] }, t)) }),
								/* @__PURE__ */ (0, B.jsx)("p", {
									className: "review-caption",
									children: "负数表示已标日期净额高于月度净额，需核对退款或月度金额；未确认到账的工资规划也不计入本期。"
								})
							] }),
							/* @__PURE__ */ (0, B.jsx)(Zr, { rows: z.rows }),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, B.jsx)("span", {
									className: "review-caption",
									children: ne ? "已联动当前账本" : w.ledger ? `已保存快照 · ${w.ledger.length} 笔，尚未替换为当前账本` : "本期金额尚未与日期明细联动"
								}), /* @__PURE__ */ (0, B.jsxs)("div", {
									className: "data-actions",
									children: [/* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										disabled: ne || z.unassigned.length > 0,
										onClick: Pt,
										children: "带入并联动本期收支"
									}), et && /* @__PURE__ */ (0, B.jsx)("button", {
										type: "button",
										className: "secondary-button",
										onClick: () => {
											re(!1), j(!1), T({
												...w,
												ledger: void 0
											});
										},
										children: "改为手填"
									})]
								})]
							}),
							ne && /* @__PURE__ */ (0, B.jsxs)("label", {
								className: "review-ledger-confirm",
								children: [/* @__PURE__ */ (0, B.jsx)("input", {
									type: "checkbox",
									required: !0,
									checked: ie,
									onChange: (e) => j(e.target.checked)
								}), "已核对本期全部收支，含未发生的分类；剩余未标日期金额不属于本期"]
							})
						]
					}),
					w.type === "month" && /* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "月预算口径" }), /* @__PURE__ */ (0, B.jsxs)("select", {
							value: w.budget?.mode ?? Pe,
							onChange: (e) => {
								Fe(e.target.value), T({
									...w,
									budget: void 0
								});
							},
							children: [/* @__PURE__ */ (0, B.jsx)("option", {
								value: "normal",
								children: "普通月"
							}), /* @__PURE__ */ (0, B.jsx)("option", {
								value: "trip",
								children: "出差月"
							})]
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("section", {
						"data-review-module": "spending",
						"aria-label": "复盘支出录入",
						children: [
							E && /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-toolbar",
								children: [/* @__PURE__ */ (0, B.jsxs)("h3", { children: [
									"原周支出 · ",
									w.start,
									" 至 ",
									w.end
								] }), ee.length > 0 && /* @__PURE__ */ (0, B.jsxs)("label", {
									className: "field",
									children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "带入本周已保存版本" }), /* @__PURE__ */ (0, B.jsxs)("select", {
										"aria-label": "带入本周支出版本",
										value: "",
										onChange: (e) => {
											if (!e.target.value) return;
											let t = ee[Number(e.target.value)];
											ht(!0, "仅替换这张表的金额和备注，提交前不会改账。", () => {
												T((e) => ({
													...e,
													amounts: { ...t.amounts },
													notes: { ...t.notes },
													expenseMonthSplit: t.expenseMonthSplit,
													ledger: void 0
												})), re(!1), j(!1);
											});
										},
										children: [/* @__PURE__ */ (0, B.jsx)("option", {
											value: "",
											children: "选择历史版本"
										}), ee.map((e, t) => /* @__PURE__ */ (0, B.jsxs)("option", {
											value: String(t),
											children: [
												e.label,
												" · ",
												new Date(e.savedAt).toLocaleString("zh-CN"),
												" · 消费 ",
												K(W.reduce((t, n) => t + (n.flow === "expense" ? Math.round(e.amounts[n.id] * 100) : 0), 0) / 100)
											]
										}, t))]
									})]
								})]
							}),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, B.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "本期金额" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "发生事项／变化原因（可选）" })
									] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: W.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsxs)("th", {
											scope: "row",
											children: [e.name, /* @__PURE__ */ (0, B.jsx)("small", { children: e.id === "investment" ? "净划入，取回填负数" : e.id === "emergency" ? "净转入，取用填负数" : "实际净支出，扣除退款" })]
										}),
										/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
											type: "number",
											step: "0.01",
											required: !0,
											readOnly: et && e.flow === "expense" && (!E || ne),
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
													[e.id]: Jr(t.target.value)
												}
											})
										}) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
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
							/* @__PURE__ */ (0, B.jsx)("p", {
								className: "review-caption",
								children: "应急&学习金在预算中合并，在复盘中分开：应急填净转入，学习填实际支出与用途。微信充值、自有账户互转、基金预留不记消费；实际付款只记一次。"
							}),
							w.type === "week" && /* @__PURE__ */ (0, B.jsx)("p", {
								className: "review-caption",
								children: "有实际付款日期的大花费项目会自动计入对应周，不用再填一遍。已包含在支出账本里的，请在项目上勾选「已计入支出账本」。"
							}),
							Ye && /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-status",
								children: [
									/* @__PURE__ */ (0, B.jsx)("strong", { children: we.spending ? "本周账本支出有变化" : "这份旧报告没有可比对的账本快照" }),
									/* @__PURE__ */ (0, B.jsx)("div", {
										className: "table-wrap",
										children: /* @__PURE__ */ (0, B.jsxs)("table", {
											className: "review-table",
											children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, B.jsx)("th", { children: "消费分类" }),
												/* @__PURE__ */ (0, B.jsx)("th", { children: "本周账本（含周汇总）" }),
												/* @__PURE__ */ (0, B.jsx)("th", { children: "本次修订" })
											] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: W.filter((e) => e.flow === "expense").map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
												/* @__PURE__ */ (0, B.jsx)("td", { children: K(Xe.filter((t) => t.group === e.id).reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100) }),
												/* @__PURE__ */ (0, B.jsx)("td", { children: w.amounts[e.id] === null ? "待填" : K(w.amounts[e.id]) })
											] }, e.id)) })]
										})
									}),
									/* @__PURE__ */ (0, B.jsx)("p", { children: "核对后保留上方填写的金额和备注，不会立即写入账本。" }),
									/* @__PURE__ */ (0, B.jsx)("button", {
										className: "secondary-button",
										type: "button",
										onClick: () => {
											Te((e) => ({
												...e,
												spending: l.spending
											})), Ne("已核对本周账本，请保存支出。");
										},
										children: "已核对，保留本次修订"
									})
								]
							}),
							w.type === "week" && /* @__PURE__ */ (0, B.jsxs)("p", {
								className: "review-caption",
								children: [
									"支出账期：",
									U(w.start) === U(w.end) ? U(w.end) : `${U(w.start)} / ${U(w.end)}`,
									" · 每月10日至次月9日，10日前归上月"
								]
							}),
							w.type === "week" && U(w.start) !== U(w.end) && /* @__PURE__ */ (0, B.jsxs)("section", {
								"aria-label": "跨账期支出归属",
								className: "review-cross-month",
								children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "跨账期支出归属" }), /* @__PURE__ */ (0, B.jsx)("div", {
									className: "table-wrap",
									children: /* @__PURE__ */ (0, B.jsxs)("table", {
										className: "review-table",
										children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
											/* @__PURE__ */ (0, B.jsxs)("th", { children: [U(w.start), " 账期（10日前）"] }),
											/* @__PURE__ */ (0, B.jsxs)("th", { children: [U(w.end), " 账期（10日起）"] })
										] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: Qn(w, z.rows).map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
											/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
												type: "number",
												step: "0.01",
												"aria-label": `${e.name}${U(w.start)}实际支出`,
												value: e.first ?? "",
												readOnly: et && (!E || ne),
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
											/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("output", {
												"aria-label": `${e.name}${U(w.end)}实际支出`,
												children: e.last === void 0 ? "待确认" : K(e.last)
											}) })
										] }, e.group)) })]
									})
								})]
							}),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "data-actions",
								children: St("spending")
							})
						]
					}),
					/* @__PURE__ */ (0, B.jsx)(On, {
						value: w.investments,
						onChange: Mt,
						confirmed: xe,
						onConfirm: P,
						onOpen: () => _("investment"),
						saveAction: St("investments")
					}),
					/* @__PURE__ */ (0, B.jsx)(Dn, {
						focus: w.focus,
						asOf: w.end,
						live: Qe,
						onChange: (e) => {
							A(!1);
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
						onRefresh: Ot,
						onRefreshProjects: () => Dt("projects"),
						onRefreshBills: () => Dt("bills"),
						onRefreshBalance: kt,
						onOpen: _,
						onUseBalances: Nt,
						saveAction: (e) => St(e)
					}),
					/* @__PURE__ */ (0, B.jsxs)("section", {
						"aria-labelledby": "review-accounts-title",
						className: "review-accounts",
						"data-review-module": "accounts",
						children: [/* @__PURE__ */ (0, B.jsxs)("div", {
							className: "review-toolbar",
							children: [/* @__PURE__ */ (0, B.jsx)("h3", {
								id: "review-accounts-title",
								children: "本期账户余额"
							}), /* @__PURE__ */ (0, B.jsx)("button", {
								className: "secondary-button",
								type: "button",
								disabled: !i.length,
								onClick: Tt,
								children: "带入账户管理余额"
							})]
						}), w.accounts ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
							/* @__PURE__ */ (0, B.jsxs)("p", {
								className: "review-caption",
								children: [
									"截至 ",
									w.end,
									" · 带入值仅供核对，并非本期已确认余额。证券账户、他人资金或已另计的余额请取消计入现金。"
								]
							}),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, B.jsxs)("table", {
									className: "review-table review-account-table",
									children: [
										/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, B.jsx)("th", { children: "账户 / 用途" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "本期期末余额" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "计入个人现金" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "本期变动说明" })
										] }) }),
										/* @__PURE__ */ (0, B.jsx)("tbody", { children: w.accounts.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, B.jsxs)("th", {
												scope: "row",
												children: [e.name, /* @__PURE__ */ (0, B.jsxs)("small", { children: [
													e.type,
													" · ",
													e.purpose
												] })]
											}),
											/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
												type: "number",
												min: "0",
												step: "0.01",
												required: !0,
												"aria-label": `${e.name}复盘期末余额`,
												value: e.balance ?? "",
												onChange: (t) => V(e.id, { balance: Jr(t.target.value) })
											}) }),
											/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
												type: "checkbox",
												"aria-label": `${e.name}计入个人现金`,
												checked: e.included,
												onChange: (t) => V(e.id, { included: t.target.checked })
											}) }),
											/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("input", {
												type: "text",
												"aria-label": `${e.name}本期变动说明`,
												value: e.note,
												onChange: (t) => V(e.id, { note: t.target.value })
											}) })
										] }, e.id)) }),
										/* @__PURE__ */ (0, B.jsx)("tfoot", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [/* @__PURE__ */ (0, B.jsx)("th", { children: "个人现金合计" }), /* @__PURE__ */ (0, B.jsx)("td", {
											colSpan: 3,
											children: w.balances.cash === null ? "待补余额" : K(w.balances.cash)
										})] }) })
									]
								})
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "review-account-options",
								children: [/* @__PURE__ */ (0, B.jsxs)("label", { children: [/* @__PURE__ */ (0, B.jsx)("input", {
									type: "checkbox",
									checked: _e,
									onChange: (e) => ve(e.target.checked)
								}), "已核对本期期末账户余额"] }), St("accounts")]
							})
						] }) : /* @__PURE__ */ (0, B.jsx)("p", {
							className: "review-caption",
							children: "本期尚无账户明细，可带入核对；不带入时保留手填现金合计。"
						})]
					}),
					Ze && /* @__PURE__ */ (0, B.jsxs)("details", {
						className: "review-method",
						"data-review-module": "goals",
						children: [
							/* @__PURE__ */ (0, B.jsx)("summary", { children: "目标余额 · 自动汇总" }),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, B.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", { children: "目标" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "来源" })
									] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: Ze.map((e) => {
										let t = tr(e, o, i);
										return /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
											/* @__PURE__ */ (0, B.jsx)("td", { children: t.mode === "manual" ? /* @__PURE__ */ (0, B.jsx)("input", {
												"aria-label": `${e.name}复盘目标余额`,
												type: "number",
												min: "0",
												step: "0.01",
												required: !0,
												value: Number.isFinite(e.current) ? e.current : "",
												onChange: (t) => T({
													...w,
													goals: Ze.map((n) => n.id === e.id ? {
														...n,
														current: t.target.value === "" ? NaN : Number(t.target.value)
													} : n)
												})
											}) : /* @__PURE__ */ (0, B.jsx)("span", {
												"aria-label": `${e.name}自动金额`,
												children: K(e.current)
											}) }),
											/* @__PURE__ */ (0, B.jsxs)("td", { children: [t.label, t.mode === "accounts" && /* @__PURE__ */ (0, B.jsx)("small", { children: "已保存账户余额" })] })
										] }, e.id);
									}) })]
								})
							}),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "data-actions",
								children: St("goals")
							})
						]
					}),
					/* @__PURE__ */ (0, B.jsx)("h3", { children: "期末个人资产与负债" }),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "review-fields balances",
						children: Object.entries(Bt).map(([e, t]) => /* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: [t, " · 明细合计"] }), /* @__PURE__ */ (0, B.jsx)("input", {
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
										[e]: Jr(t.target.value)
									}
								})
							})]
						}, e))
					}),
					/* @__PURE__ */ (0, B.jsx)("p", {
						className: "review-caption",
						children: "现金及存款含微信、应急与本人持有的专项现金；证券账户总资产含其中现金和持仓，两边不重复。已交给家人的钱不计个人资产。"
					}),
					/* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "本期补充事项（可选）" }), /* @__PURE__ */ (0, B.jsx)("textarea", {
							rows: 2,
							value: w.summary,
							onChange: (e) => T({
								...w,
								summary: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "review-toolbar",
						children: [
							w.type === "week" && !Je && /* @__PURE__ */ (0, B.jsxs)("label", {
								className: "field",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "保存范围" }), /* @__PURE__ */ (0, B.jsxs)("select", {
									"aria-label": "复盘保存范围",
									value: R ? "dashboard" : "history",
									onChange: (e) => be(e.target.value === "dashboard"),
									children: [/* @__PURE__ */ (0, B.jsx)("option", {
										value: "dashboard",
										disabled: !qe,
										children: "更新本期看板并保留历史"
									}), /* @__PURE__ */ (0, B.jsx)("option", {
										value: "history",
										children: "仅保存历史报告"
									})]
								})]
							}),
							Je ? /* @__PURE__ */ (0, B.jsx)("p", { children: "修订归入原周，重算关联账本与趋势。后来核对的账户余额不变。" }) : !qe && w.type === "week" && /* @__PURE__ */ (0, B.jsx)("p", { children: "本期早于已有最新一期或属于未来日期，仅保存历史报告，不覆盖当前看板。" }),
							w.type === "week" && /* @__PURE__ */ (0, B.jsx)("p", {
								className: "review-caption",
								children: "账本已记录的金额须先补日期，避免再次记账。投资与应急划拨不计消费，期末余额直接替换，不再加减收支。预算和计划不变。"
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "data-actions review-save-actions",
								children: [
									/* @__PURE__ */ (0, B.jsx)("button", {
										className: "primary-button",
										type: "submit",
										children: Je ? "提交原周修订并更新看板" : R ? "全部保存并更新看板" : "保存历史报告并分析"
									}),
									/* @__PURE__ */ (0, B.jsx)("button", {
										className: "secondary-button",
										type: "button",
										disabled: !y,
										onClick: v,
										children: "下载本地完整备份"
									}),
									w.type !== "week" && /* @__PURE__ */ (0, B.jsx)("button", {
										className: "secondary-button",
										type: "button",
										onClick: wt,
										children: "从已有记录汇总"
									})
								]
							})
						]
					})
				]
			}),
			b && /* @__PURE__ */ (0, B.jsx)("p", {
				className: "review-status review-backup-status",
				role: "status",
				children: b
			}),
			Oe === "report" && (!I || !L ? /* @__PURE__ */ (0, B.jsx)("p", { children: "尚无复盘记录。" }) : /* @__PURE__ */ (0, B.jsxs)("section", {
				"aria-label": "周期对比报告",
				children: [
					Ge && /* @__PURE__ */ (0, B.jsx)("p", {
						className: "review-status",
						role: "status",
						children: "本期有模块已单独更新；此报告仍是上次全部保存的版本。"
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "review-toolbar",
						children: [/* @__PURE__ */ (0, B.jsxs)("label", {
							className: "field",
							children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "报告期间" }), /* @__PURE__ */ (0, B.jsx)("select", {
								"aria-label": "报告期间",
								value: I.id,
								onChange: (e) => je(e.target.value),
								children: e.map((e) => /* @__PURE__ */ (0, B.jsxs)("option", {
									value: e.id,
									children: [
										zt[e.type],
										" · ",
										e.start,
										" 至 ",
										e.end
									]
								}, e.id))
							})]
						}), /* @__PURE__ */ (0, B.jsxs)("div", {
							className: "data-actions",
							children: [
								/* @__PURE__ */ (0, B.jsx)("button", {
									className: "secondary-button",
									type: "button",
									onClick: () => ht(dt, "修订会替换当前未保存的输入，是否继续？", () => jt(I)),
									children: "修订本期"
								}),
								/* @__PURE__ */ (0, B.jsx)("button", {
									className: "secondary-button",
									type: "button",
									onClick: () => qr(`finance-${I.type}-${I.start}.md`, [Tn(I, e, f.projects), I.monthlyModules ? Ir(I.monthlyModules, Ue?.modules ?? {}, I, Ue ?? I) : ""].filter(Boolean).join("\n\n"), "text/markdown;charset=utf-8"),
									children: "下载报告"
								}),
								/* @__PURE__ */ (0, B.jsx)("button", {
									className: "secondary-button",
									type: "button",
									disabled: !y,
									onClick: v,
									children: "下载本地完整备份"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, B.jsx)("p", {
						className: "review-caption",
						children: L.previous ? `对比上期：${L.previous.start} 至 ${L.previous.end}` : Ue ? "收支暂无已存上期月报；模块按保存时的上账期快照比较。" : "首次基准，暂无上期对比"
					}),
					I.type === "week" && I.overallChange && /* @__PURE__ */ (0, B.jsxs)("section", {
						"aria-label": "整体变化说明情况",
						children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "整体变化说明情况" }), /* @__PURE__ */ (0, B.jsx)("p", {
							style: {
								whiteSpace: "pre-wrap",
								overflowWrap: "anywhere"
							},
							children: I.overallChange
						})]
					}),
					I.type === "month" && /* @__PURE__ */ (0, B.jsx)("p", {
						className: "review-caption",
						children: I.monthStartDay === 10 ? "10号账期：每月10日至下月9日" : "自然月报告：沿用原口径"
					}),
					I.incomeLedger && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("p", {
						className: "review-caption",
						children: "收入来源：保存时的到账明细快照"
					}), /* @__PURE__ */ (0, B.jsx)(Zr, { rows: I.incomeLedger })] }),
					I.ledger && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("p", {
						className: "review-caption",
						children: [
							"收支来源：保存时的日期明细快照 · ",
							I.ledger.length,
							" 笔"
						]
					}), /* @__PURE__ */ (0, B.jsx)(Zr, { rows: I.ledger })] }),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "review-metrics",
						children: [
							/* @__PURE__ */ (0, B.jsxs)("div", { children: [
								/* @__PURE__ */ (0, B.jsx)("span", { children: "本期收入" }),
								/* @__PURE__ */ (0, B.jsx)("strong", { children: K(L.totals.income) }),
								yn(I) && /* @__PURE__ */ (0, B.jsxs)("small", { children: [
									"工资 ",
									K(yn(I).filter((e) => e.categoryId === "salary").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100),
									" · 其他 ",
									K(yn(I).filter((e) => e.categoryId === "otherIncome").reduce((e, t) => e + Math.round(t.amount * 100), 0) / 100)
								] })
							] }),
							/* @__PURE__ */ (0, B.jsxs)("div", { children: [
								/* @__PURE__ */ (0, B.jsx)("span", { children: "本期实际消费" }),
								/* @__PURE__ */ (0, B.jsx)("strong", { children: K(L.totals.spending) }),
								I.type === "week" && /* @__PURE__ */ (0, B.jsxs)("small", { children: ["含按付款日补计的项目实付 ", K(L.totals.projectPaid)] })
							] }),
							/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "本期收支结余" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: K(L.totals.surplus) })] }),
							/* @__PURE__ */ (0, B.jsxs)("div", { children: [
								/* @__PURE__ */ (0, B.jsx)("span", { children: "期末净资产" }),
								/* @__PURE__ */ (0, B.jsx)("strong", { children: K(L.totals.netWorth) }),
								/* @__PURE__ */ (0, B.jsxs)("small", { children: ["较上期余额 ", Yr(L.netWorthDelta)] })
							] })
						]
					}),
					I.monthlyModules ? /* @__PURE__ */ (0, B.jsx)(Gr, {
						current: I.monthlyModules,
						previous: Ue?.modules ?? {},
						currentRange: I,
						previousRange: Ue ?? I
					}) : /* @__PURE__ */ (0, B.jsx)(kn, {
						current: I,
						previous: L.previous
					}),
					!I.monthlyModules && /* @__PURE__ */ (0, B.jsxs)("section", {
						className: "review-highlights",
						"aria-label": "本期关键变化",
						children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "本期关键变化" }), L.highlights.map((e) => /* @__PURE__ */ (0, B.jsxs)("details", {
							className: "review-highlight",
							children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [/* @__PURE__ */ (0, B.jsxs)("span", {
								className: "review-highlight-title",
								children: [e.title, /* @__PURE__ */ (0, B.jsx)("small", { children: e.state })]
							}), /* @__PURE__ */ (0, B.jsx)("span", { children: e.summary })] }), e.details.length ? /* @__PURE__ */ (0, B.jsx)("ul", { children: e.details.map((e, t) => /* @__PURE__ */ (0, B.jsx)("li", { children: e }, t)) }) : /* @__PURE__ */ (0, B.jsx)("p", {
								className: "review-caption",
								children: "暂无额外明细。"
							})]
						}, e.id))]
					}),
					/* @__PURE__ */ (0, B.jsx)("h3", { children: "下期动作" }),
					/* @__PURE__ */ (0, B.jsx)("ul", { children: L.actions.map((e) => /* @__PURE__ */ (0, B.jsx)("li", { children: e }, e)) }),
					/* @__PURE__ */ (0, B.jsxs)("details", {
						className: "review-method",
						children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "收支分类明细" }), /* @__PURE__ */ (0, B.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, B.jsxs)("table", {
								className: "review-table",
								children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "本期" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "上期" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "变化" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "本期事项" })
								] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: L.rows.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsxs)("th", {
										scope: "row",
										children: [e.name, e.flow === "transfer" && /* @__PURE__ */ (0, B.jsx)("small", { children: "划拨，不计消费" })]
									}),
									/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.amount) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: e.previous === null ? "无基准" : K(e.previous) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: Yr(e.delta) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: e.note || "未填写" })
								] }, e.id)) })]
							})
						})]
					}),
					!I.monthlyModules && L.accountRows.length > 0 && /* @__PURE__ */ (0, B.jsxs)("details", {
						className: "review-method",
						"aria-label": "账户余额对比",
						children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "账户余额对比" }), /* @__PURE__ */ (0, B.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, B.jsxs)("table", {
								className: "review-table",
								children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: "账户" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "本期期末" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "上期期末" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "变化" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "计入现金" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "本期说明" })
								] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: L.accountRows.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsxs)("th", {
										scope: "row",
										children: [e.name, /* @__PURE__ */ (0, B.jsx)("small", { children: e.purpose })]
									}),
									/* @__PURE__ */ (0, B.jsx)("td", { children: e.current === null ? "未记录" : K(e.current) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: e.previous === null ? "无基准" : K(e.previous) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: Yr(e.delta) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: e.included === null ? "未记录" : e.included ? "是" : "否" }),
									/* @__PURE__ */ (0, B.jsxs)("td", { children: [e.note || "未填写", /* @__PURE__ */ (0, B.jsx)("small", { children: e.status })] })
								] }, e.id)) })]
							})
						})]
					}),
					I.budget && /* @__PURE__ */ (0, B.jsxs)("details", {
						className: "review-method",
						open: !0,
						children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: ["月预算核对 · ", I.budget.mode === "normal" ? "普通月" : "出差月"] }), /* @__PURE__ */ (0, B.jsx)("div", {
							className: "table-wrap",
							children: /* @__PURE__ */ (0, B.jsxs)("table", {
								className: "review-table",
								children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "整月预算" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "本期金额" }),
									/* @__PURE__ */ (0, B.jsx)("th", { children: "预算减本期" })
								] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: L.budgetRows.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, B.jsx)("th", { children: e.name }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.budget) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.amount) }),
									/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.remaining) })
								] }, e.id)) })]
							})
						})]
					}),
					I.summary && /* @__PURE__ */ (0, B.jsxs)("p", {
						className: "review-caption",
						children: ["本期补充：", I.summary]
					}),
					/* @__PURE__ */ (0, B.jsxs)("details", {
						className: "review-method",
						children: [
							/* @__PURE__ */ (0, B.jsx)("summary", { children: "余额变化与数据口径" }),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "table-wrap",
								children: /* @__PURE__ */ (0, B.jsxs)("table", {
									className: "review-table",
									children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", { children: "期末余额" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "本期" }),
										/* @__PURE__ */ (0, B.jsx)("th", { children: "上期" })
									] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: Object.entries(Bt).map(([e, t]) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, B.jsx)("th", { children: t }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: K(I.balances[e]) }),
										/* @__PURE__ */ (0, B.jsx)("td", { children: L.previous ? K(L.previous.balances[e]) : "无基准" })
									] }, e)) })]
								})
							}),
							/* @__PURE__ */ (0, B.jsxs)("p", { children: [
								"日均消费：本期 ",
								K(L.totals.spending / L.totals.days),
								L.prior ? `；上期 ${K(L.prior.spending / L.prior.days)}` : ""
							] }),
							/* @__PURE__ */ (0, B.jsx)("ul", { children: L.notices.map((e) => /* @__PURE__ */ (0, B.jsx)("li", { children: e }, e)) })
						]
					})
				]
			}))
		]
	});
}
function Zr({ rows: e }) {
	return /* @__PURE__ */ (0, B.jsxs)("details", {
		className: "review-method",
		children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
			"日期收支明细 · ",
			e.length,
			" 笔"
		] }), /* @__PURE__ */ (0, B.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, B.jsxs)("table", {
				className: "review-table",
				children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("th", { children: "日期" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "收支 / 分类" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "事项 / 用途" })
				] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: e.date }),
					/* @__PURE__ */ (0, B.jsxs)("td", { children: [
						e.flow === "income" ? "收入" : "支出",
						" · ",
						e.name
					] }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.amount) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: e.note || "未填写" })
				] }, e.id)) })]
			})
		})]
	});
}
//#endregion
//#region app/weekly-ledger-view.tsx
function Qr({ records: e, flow: t, projects: n }) {
	let r = e.filter((e) => e.type === "week").sort((e, t) => e.start.localeCompare(t.start));
	return /* @__PURE__ */ (0, B.jsxs)("details", {
		className: "review-method",
		open: !0,
		children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [t === "income" ? "每周收入变化" : "每周支出变化", " · 已保存复盘"] }), r.length ? /* @__PURE__ */ (0, B.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, B.jsxs)("table", {
				className: "review-table",
				children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("th", { children: "期间" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: t === "income" ? "收入" : "实际消费" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "较上期" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "收支结余" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "口径" })
				] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: r.map((e, i) => {
					let a = hn(e, n), o = r[i - 1], s = o ? hn(o, n) : null, c = t === "income" ? a.income : a.spending, l = s ? c - (t === "income" ? s.income : s.spending) : null;
					return /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsxs)("th", { children: [
							e.start,
							" 至 ",
							e.end
						] }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: K(c) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: l === null ? "首次基准" : K(l) }),
						/* @__PURE__ */ (0, B.jsx)("td", { children: K(a.surplus) }),
						/* @__PURE__ */ (0, B.jsxs)("td", { children: [
							a.days,
							" 天",
							s && s.days !== a.days ? ` / 上期 ${s.days} 天` : "",
							/* @__PURE__ */ (0, B.jsxs)("small", { children: ["含项目实付补计 ", K(a.projectPaid)] })
						] })
					] }, e.id);
				}) })]
			})
		}) : /* @__PURE__ */ (0, B.jsx)("p", {
			className: "review-caption",
			children: "尚未保存周复盘。"
		})]
	});
}
//#endregion
//#region app/review-overview.tsx
function $r({ records: e, accounts: t, projects: n, importedFlow: r, onOpen: i }) {
	let a = gn(e), o = a ? wn(a, e, n) : null, s = r && (!a || r.end > a.end) ? r : void 0, c = bn(s ? [] : e, n), l = vn(t ?? a?.accounts ?? [], o?.previous?.accounts), u = (e) => e === null ? "首次基准" : `较上期 ${e > 0 ? "+" : ""}${K(e)}`, d = s ? [
		{
			title: "本周收入",
			value: s.income,
			detail: "流水已确认入账",
			tone: "blue"
		},
		{
			title: "本周实际消费",
			value: s.spending,
			detail: "已记净消费与大花费实付",
			tone: "green"
		},
		{
			title: "本周收支结余",
			value: s.surplus,
			detail: "收入减消费；互转与还款不重复计入",
			tone: s.surplus < 0 ? "red" : "green"
		},
		{
			title: "日常灵活资金",
			value: l.total,
			detail: "当前账户余额 · 未由流水推算",
			tone: "violet"
		}
	] : o && a ? [
		{
			title: "本周收入",
			value: o.totals.income,
			detail: u(o.prior ? o.totals.income - o.prior.income : null),
			tone: "blue"
		},
		{
			title: "本周实际消费",
			value: o.totals.spending,
			detail: `复盘净消费 ${K(o.totals.ordinary)} + 项目实付补计 ${K(o.totals.projectPaid)}`,
			tone: "green"
		},
		{
			title: "本周收支结余",
			value: o.totals.surplus,
			detail: "收入减消费；投资、应急划拨不计消费",
			tone: o.totals.surplus < 0 ? "red" : "green"
		},
		{
			title: "日常灵活资金",
			value: l.total,
			detail: l.total === null ? "请在账户用途中标记日常使用或小额支付" : `当前账户余额 · ${l.rows.map((e) => `${e.name} ${K(e.balance)}`).join(" + ")}；${l.delta === null ? "暂无同口径上期基准" : u(l.delta)}`,
			tone: "violet"
		}
	] : [];
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		"aria-label": "最近周复盘",
		className: "review-overview",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "section-title compact",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [
					/* @__PURE__ */ (0, B.jsx)("h3", { children: "最近周复盘" }),
					/* @__PURE__ */ (0, B.jsx)("p", { children: s ? `${s.start} 至 ${s.end} · 流水已入账，整期复盘待核对` : a ? `${a.start} 至 ${a.end} · ${o.totals.days} 天 · 已保存快照` : "尚未保存周复盘" }),
					o?.prior && /* @__PURE__ */ (0, B.jsxs)("p", { children: [
						"上期：",
						o.previous.start,
						" 至 ",
						o.previous.end,
						" · ",
						o.prior.days,
						" 天",
						o.prior.days === o.totals.days ? "" : " · 天数不同，金额不直接代表增减趋势"
					] })
				] }), /* @__PURE__ */ (0, B.jsx)("button", {
					type: "button",
					onClick: i,
					children: "查看周复盘"
				})]
			}),
			c.month && /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "review-month-income",
				"aria-label": "本月收入",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "本月收入 · 已记录" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: K(c.month.income) })] }), /* @__PURE__ */ (0, B.jsxs)("div", { children: [
					/* @__PURE__ */ (0, B.jsxs)("span", { children: [
						c.month.start,
						" 至 ",
						c.month.limit,
						" · 截至 ",
						c.month.end
					] }),
					/* @__PURE__ */ (0, B.jsxs)("small", { children: [
						"10号账期 · 已保存周复盘汇总 · 已覆盖 ",
						c.month.coveredDays,
						"/",
						c.month.days,
						" 天"
					] }),
					c.month.coveredDays < c.month.days && /* @__PURE__ */ (0, B.jsx)("small", { children: "尚有未覆盖日期，当前金额不是完整月收入。" }),
					c.month.boundaryMissing && /* @__PURE__ */ (0, B.jsx)("small", { children: "跨账期周缺少收入日期，该周收入暂未计入本月。" })
				] })]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "overview-grid",
				children: d.map((e) => /* @__PURE__ */ (0, B.jsxs)("article", {
					className: `overview-card ${e.tone}`,
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: e.title }),
						/* @__PURE__ */ (0, B.jsx)("strong", { children: e.value === null ? "待关联账户" : K(e.value) }),
						/* @__PURE__ */ (0, B.jsx)("small", { children: e.detail })
					]
				}, e.title))
			}),
			c.rows.length > 0 && /* @__PURE__ */ (0, B.jsxs)("section", {
				"aria-label": "每周收支变化",
				className: "review-week-trend",
				children: [
					/* @__PURE__ */ (0, B.jsx)("h3", { children: "每周收支变化" }),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "review-week-table",
						children: /* @__PURE__ */ (0, B.jsxs)("table", { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", { children: "复盘日期" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "每周收入" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "每周实际消费" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "每周收支结余" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "比较口径" })
						] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: [...c.rows].reverse().map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsxs)("th", {
								scope: "row",
								children: [
									e.record.start,
									" 至 ",
									e.record.end,
									/* @__PURE__ */ (0, B.jsxs)("small", { children: [e.days, " 天"] })
								]
							}),
							[
								"income",
								"spending",
								"surplus"
							].map((t) => /* @__PURE__ */ (0, B.jsxs)("td", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: K(e[t]) }), /* @__PURE__ */ (0, B.jsx)("small", { children: e.changes ? u(e.changes[t]).replace("较上期", "较上周") : "—" })] }, t)),
							/* @__PURE__ */ (0, B.jsx)("td", { children: e.comparison })
						] }, e.record.id)) })] })
					}),
					/* @__PURE__ */ (0, B.jsx)("p", { children: "仅统计已保存周复盘；同周修订替换旧值，不重复累计。消费不含投资和应急划拨。" })
				]
			})
		]
	});
}
//#endregion
//#region app/review-activity-model.ts
function ei(e, t = []) {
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
		let t = e.reviewId.slice(5), r = zn(e.after.monthlyRecords ?? [], e.after.datedEntries ?? [], t, e.asOf).rows;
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
function ti(e) {
	return W.map((t) => {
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
function ni({ records: e, updates: t }) {
	let [n, r] = (0, D.useState)(""), i = ei(e, t), a = i.find((e) => e.start === n) ?? i[0];
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "review-activity",
		"aria-label": "周复盘项目记录",
		children: [/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "section-title compact",
			children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "周复盘项目记录" }), a && /* @__PURE__ */ (0, B.jsxs)("label", { children: ["所属周 ", /* @__PURE__ */ (0, B.jsx)("select", {
				"aria-label": "项目记录所属周",
				value: a.start,
				onChange: (e) => r(e.target.value),
				children: i.map((e) => /* @__PURE__ */ (0, B.jsxs)("option", {
					value: e.start,
					children: [
						e.start,
						" 至 ",
						e.end
					]
				}, e.start))
			})] })]
		}), a ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("p", { children: [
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
		] }), /* @__PURE__ */ (0, B.jsx)("div", {
			className: "review-week-table",
			children: /* @__PURE__ */ (0, B.jsxs)("table", { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "本期金额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "发生时间" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "事项 / 备注" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: ti(a).map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsxs)("th", {
					scope: "row",
					children: [e.name, /* @__PURE__ */ (0, B.jsx)("small", { children: e.flow === "transfer" ? "本期净划拨，非消费" : "本期净消费" })]
				}),
				/* @__PURE__ */ (0, B.jsxs)("td", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: e.amount === null ? "待补录" : K(e.amount) }), e.amount === 0 && /* @__PURE__ */ (0, B.jsx)("small", { children: "本期录入为 0" })] }),
				/* @__PURE__ */ (0, B.jsxs)("td", { children: [
					e.entries.length > 0 && /* @__PURE__ */ (0, B.jsxs)("details", { children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
						e.dates[0],
						e.dates.length > 1 ? ` 至 ${e.dates.at(-1)}` : "",
						" · ",
						e.entries.length,
						" 笔"
					] }), e.entries.map((e) => /* @__PURE__ */ (0, B.jsxs)("small", { children: [
						/* @__PURE__ */ (0, B.jsx)("time", {
							dateTime: e.date,
							children: e.date
						}),
						" · ",
						K(e.amount),
						e.note ? ` · ${e.note}` : ""
					] }, e.id))] }),
					e.undated !== null && e.undated !== 0 && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: [
						a.start,
						" 至 ",
						a.end
					] }), /* @__PURE__ */ (0, B.jsx)("small", { children: e.entries.length ? `${K(e.undated)} 未标具体日期` : "仅确认所属周，未标具体日期" })] }),
					!e.entries.length && (e.amount === 0 || e.amount === null) && /* @__PURE__ */ (0, B.jsx)("span", { children: "—" })
				] }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: e.note || "—" })
			] }, e.id)) })] })
		})] }) : /* @__PURE__ */ (0, B.jsx)("p", { children: "尚无已保存的周项目记录" })]
	});
}
//#endregion
//#region app/cycle-focus-model.ts
var ri = [
	"projects",
	"bills",
	"balance",
	"accounts",
	"investments"
], ii = (e, t, n) => ({
	id: e,
	name: t,
	fields: n
}), ai = (e) => e.map((e) => ii(e.id, e.name, {
	实际: K(e.current),
	目标: K(e.target),
	预算日期: e.dueDate || "未填",
	实际日期: e.actualDate || "未填"
})), oi = (e, t) => e.map((e) => ii(e.id, e.name, {
	登记金额: K(e.amount),
	提醒: e.date || "未填",
	类型: e.kind,
	本月缴费: Object.hasOwn(e.payments ?? {}, t.slice(0, 7)) ? e.payments?.[t.slice(0, 7)] || "已缴" : "未标记"
})), si = (e, t) => [...e.map((e) => ii("asset:" + e.id, e.name, { 资产: K(e.amount) })), ...t.map((e) => ii("debt:" + e.id, e.name, { 负债: K(e.amount) }))], ci = (e) => e.map((e) => ii(e.id, e.name, { 账户余额: K(e.balance) })), li = (e) => e.holdings.map((t) => ii(t.id, t.name, { 持仓市值: K(Vt(t, e)) }));
function ui(e, t, n) {
	switch (e) {
		case "projects": return ai(t.fundBuckets);
		case "bills": return oi(t.reminders, n);
		case "balance": return si(t.balanceAssets, t.liabilities);
		case "accounts": return ci(t.accounts);
		case "investments": return li(t);
	}
}
function di(e, t) {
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
function fi(e, t, n) {
	let r = ln("month", e, 10), i = [];
	for (let t of n) if (!(!t.published || t.revisedWeek || !t.reviewId.startsWith("week:") || t.asOf > e)) for (let e of ri) t.module && t.module !== e || i.push({
		scope: e,
		asOf: t.asOf,
		saved: t.savedAt,
		rows: ui(e, t.after, t.asOf),
		before: ui(e, t.before, t.asOf),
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
		r?.checks.projects && t("projects", ai(r.projects), r.notes.projects), r?.checks.bills && t("bills", oi(r.bills, n.end), r.notes.bills), r?.checks.balance && t("balance", si(r.assets, r.debts), r.notes.balance), n.accounts && t("accounts", ci(n.accounts)), n.investments && t("investments", li(n.investments));
	}
	i.sort((e, t) => e.asOf.localeCompare(t.asOf) || e.saved.localeCompare(t.saved));
	let a = [];
	for (let t = r.start; t <= r.limit;) {
		let n = ln("week", t).limit, o = n < r.limit ? n : r.limit, s = ri.map((n) => {
			let r = i.filter((e) => e.scope === n), a = r.filter((e) => e.asOf >= t && e.asOf <= o), s = a.at(-1);
			if (!s) return {
				scope: n,
				status: t > e ? "未到本周" : "未记录",
				lines: [],
				note: "",
				asOf: "",
				comparison: ""
			};
			let c = r.filter((e) => e.asOf < t).at(-1), l = c?.rows ?? a.find((e) => e.before)?.before, u = di(s.rows, l), d = !c && (!l || !u.length), f = d ? di(s.rows) : u, p = s.note ?? a.filter((e) => e.asOf === s.asOf && e.note !== void 0).at(-1)?.note ?? "";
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
function pi({ today: e, records: t, updates: n, projects: r }) {
	let { cycle: i, weeks: a } = fi(e, t, n), o = {
		projects: "大花费项目",
		bills: "账单与订阅",
		balance: "资产及负债明细",
		accounts: "现金账户",
		investments: "投资账户"
	};
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "cycle-journal",
		"aria-label": "本账期每周关键变化",
		children: [/* @__PURE__ */ (0, B.jsxs)("header", { children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "每周变化" }), /* @__PURE__ */ (0, B.jsxs)("span", { children: [
			i.start,
			" 至 ",
			i.limit,
			" · 10 号账期"
		] })] }), a.map((t) => {
			let n = t.end < e ? t.end : e, i = r.filter((e) => e.actualDate && e.actualDate >= t.start && e.actualDate <= n && e.current !== 0), a = yt(i, t.start, n).total, s = t.start <= e && e <= t.end;
			return /* @__PURE__ */ (0, B.jsxs)("details", {
				open: s,
				className: "cycle-week",
				children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
					/* @__PURE__ */ (0, B.jsxs)("span", { children: [
						t.start.slice(5),
						" 至 ",
						t.end.slice(5)
					] }),
					/* @__PURE__ */ (0, B.jsx)("small", { children: s ? "本周" : t.start > e ? "未到本周" : t.sections.some((e) => e.asOf) ? "已核对" : "无核对记录" }),
					i.length > 0 && /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
						"项目付款 ",
						i.length,
						" 笔"
					] })
				] }), /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "cycle-body",
					children: [
						/* @__PURE__ */ (0, B.jsxs)("div", {
							className: "cycle-paid",
							children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: "项目实付补计" }), /* @__PURE__ */ (0, B.jsx)("b", { children: K(a) })] }), i.length ? /* @__PURE__ */ (0, B.jsx)("ul", { children: i.map((e) => /* @__PURE__ */ (0, B.jsxs)("li", { children: [
								/* @__PURE__ */ (0, B.jsx)("time", { children: e.actualDate }),
								/* @__PURE__ */ (0, B.jsx)("span", { children: e.name }),
								/* @__PURE__ */ (0, B.jsx)("strong", { children: K(e.current) }),
								/* @__PURE__ */ (0, B.jsx)("small", { children: e.includedInLedger ? "已入账 · 不再加计" : "按付款日补计" })
							] }, e.id)) }) : /* @__PURE__ */ (0, B.jsx)("p", { children: "本周暂无已登记的项目付款。" })]
						}),
						/* @__PURE__ */ (0, B.jsx)("h4", { children: "复盘核对记录" }),
						/* @__PURE__ */ (0, B.jsx)("div", {
							className: "cycle-records",
							children: t.sections.map((e) => /* @__PURE__ */ (0, B.jsxs)("div", {
								className: `cycle-record cycle-${e.scope}`,
								children: [/* @__PURE__ */ (0, B.jsxs)("div", {
									className: "cycle-label",
									children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: o[e.scope] }), /* @__PURE__ */ (0, B.jsx)("small", { children: e.status })]
								}), /* @__PURE__ */ (0, B.jsxs)("div", {
									className: "cycle-lines",
									children: [
										e.asOf && /* @__PURE__ */ (0, B.jsxs)("small", { children: [
											"截至 ",
											e.asOf,
											" · ",
											e.comparison
										] }),
										e.lines.length > 0 && /* @__PURE__ */ (0, B.jsx)("ul", { children: e.lines.map((e, t) => /* @__PURE__ */ (0, B.jsx)("li", { children: e }, t)) }),
										e.note && /* @__PURE__ */ (0, B.jsx)("p", { children: e.note })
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
function mi(e, t) {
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
		end: ln("week", e.start).limit
	}));
}
function hi(e) {
	if (e === void 0) return {};
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("周说明格式无效");
	let t = {};
	for (let [n, r] of Object.entries(e)) {
		if (ln("week", n).start !== n || typeof r != "string") throw Error("周说明日期或内容无效");
		t[n] = r;
	}
	return t;
}
function gi(e, t, n, r) {
	if (ln("week", n).start !== n) throw Error("请选择有效的复盘周");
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
function _i({ records: e, notes: t }) {
	let n = mi(e, t), r = (e) => /* @__PURE__ */ (0, B.jsxs)("li", { children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsxs)("strong", { children: [
		/* @__PURE__ */ (0, B.jsx)("time", {
			dateTime: e.start,
			children: e.start
		}),
		" 至 ",
		/* @__PURE__ */ (0, B.jsx)("time", {
			dateTime: e.end,
			children: e.end
		})
	] }), /* @__PURE__ */ (0, B.jsx)("small", { children: e.reportEnd ? `周报截至 ${e.reportEnd}` : "单独保存的说明" })] }), /* @__PURE__ */ (0, B.jsx)("p", { children: e.note.trim() ? e.note : "本周未填写说明" })] }, e.start);
	return n.length ? /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "weekly-note-history",
		children: [/* @__PURE__ */ (0, B.jsx)("ol", {
			"aria-label": "最近两周记录",
			children: n.slice(0, 2).map(r)
		}), n.length > 2 && /* @__PURE__ */ (0, B.jsxs)("details", { children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
			"更早记录（",
			n.length - 2,
			" 周）"
		] }), /* @__PURE__ */ (0, B.jsx)("ol", {
			"aria-label": "更早的周记录",
			children: n.slice(2).map(r)
		})] })]
	}) : /* @__PURE__ */ (0, B.jsx)("p", { children: "暂无周记录。" });
}
//#endregion
//#region app/monthly-budget-usage.ts
function vi(e, t, n) {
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
var yi = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100;
function bi(e, t, n, r = 0) {
	let i = vi(e, yi([...t.map((e) => e.actual), r]), n), a = n.rows.map((e) => ({
		id: e.id,
		label: e.name,
		value: e[n.mode]
	})), o = n.rows.filter((e) => e.kind === "consumption").map((e) => ({
		id: e.id,
		label: e.name,
		plan: e[n.mode],
		value: yi(t.filter((t) => Un(t) === e.id).map((e) => e.actual)),
		detail: "已记净消费"
	})), s = t.filter((e) => Un(e) === "unassigned");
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
		value: yi(s.map((e) => e.actual)),
		detail: "原账本未归类金额"
	});
	let c = jt(n).rows.map((e) => ({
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
			value: yi([e, -i.consumption]),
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
function xi(e) {
	let t = 0;
	return e.map((e) => {
		let n = e.kind === "start" || e.kind === "end" ? 0 : t, r = e.kind === "end" ? t : e.kind === "start" ? e.value : yi([t, e.value]);
		return t = r, {
			...e,
			value: e.kind === "end" ? r : e.value,
			before: n,
			after: r
		};
	});
}
function Si(e, t, n, r, i, a, o, s) {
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
function Ci(e, t, n) {
	return n ? e.flatMap((e) => [...new Set([e.date.slice(0, 7), ...Object.keys(e.payments ?? {})])].flatMap((t) => wi([e], t)).map((e) => ({
		...e,
		date: e.paidDate || e.date
	})).filter((e) => e.date.length === 10 && e.date >= n.start && e.date <= n.end)) : wi(e, t);
}
function wi(e, t) {
	return e.filter((e) => e.date.startsWith(t + "-") || Gt(e, t)).map((e) => {
		let n = Gt(e, t), r = e.payments?.[t] ?? "";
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
function Ti(e, t, n, r = [], i = []) {
	let a = Rt(n), o = Rr(r, i).filter((e) => e.start <= a.end && e.end >= a.start);
	return Object.fromEntries(e.rows.map((e) => {
		let n = e.kind, r = e.kind === "consumption" ? t.filter((t) => Un(t) === e.id).map((e) => e.actual) : o.map((e) => zr(e, n === "investment" ? "investment" : "emergency", a.start, a.end)), i = r.reduce((e, t) => e + Math.round((t ?? 0) * 100), 0) / 100;
		return [e.id, {
			actual: i,
			completed: i > 0,
			uncertain: r.some((e) => e === null)
		}];
	}));
}
//#endregion
//#region app/accounting-ledger-model.ts
var Ei = (e) => Math.round(e * 100);
function Di(e, t, n = [], r = []) {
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
		Ei(n) !== 0 && s(e).budgets.push({
			...t,
			id: `${e}:${s(e).budgets.length}:${t.id}`,
			actual: Ei(n) / 100
		});
	}, l = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = s(n.id);
		for (let r of ["salary", "otherIncome"]) e[r] = (Ei(n[r]) - t.filter((e) => e.flow === "income" && e.categoryId === r && e.date.startsWith(n.id + "-")).reduce((e, t) => e + Ei(t.amount), 0)) / 100, e[r] !== 0 && o++;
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
			let r = t.filter((t) => t.flow === "expense" && t.categoryId === e.id && t.date.startsWith(n.id + "-")).reduce((e, t) => e + Ei(t.amount), 0);
			Ei(e.actual) !== r && o++, c(n.id, e, (Ei(e.actual) - r) / 100);
		}
	}
	let u = t.filter((e) => e.flow === "expense").map((t) => ({
		entry: t,
		row: e.find((e) => e.id === t.date.slice(0, 7))?.budgets.find((e) => e.id === t.categoryId)
	}));
	for (let e of t) {
		let t = U(e.date);
		if (e.flow === "income") {
			let n = e.categoryId === "salary" ? "salary" : "otherIncome";
			s(t)[n] = (Ei(s(t)[n]) + Ei(e.amount)) / 100;
		}
	}
	for (let { entry: e, row: t } of u) t && c(U(e.date), t, e.amount);
	let d = Rr(n, r);
	for (let [e, t] of l) {
		let n = u.filter((e) => e.entry.date >= t.start && e.entry.date <= t.end), r = d.find((e) => e.start === t.start && e.end === t.end), i = U(t.start), o = U(t.end);
		for (let s of new Set(t.rows.map(Un))) {
			let l = t.rows.filter((e) => Un(e) === s), u = l[0], d = n.filter((e) => e.row && Un(e.row) === s), f = (l.reduce((e, t) => e + Ei(t.actual), 0) + d.reduce((e, t) => e + Ei(t.entry.amount), 0)) / 100;
			for (let t of new Set([i, o])) {
				let n = Rt(t), l = d.filter((e) => U(e.entry.date) === t).reduce((e, t) => e + Ei(t.entry.amount), 0), p = Ei(f) === d.reduce((e, t) => e + Ei(t.entry.amount), 0), m = i === o ? f : p ? l / 100 : r && s !== "unassigned" ? zr({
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
				c(t, u, (Ei(m) - l) / 100);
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
function Oi({ updates: e, onExport: t }) {
	return /* @__PURE__ */ (0, B.jsxs)("details", {
		className: "review-method",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
				"更新历史与趋势 · ",
				e.length,
				" 次"
			] }),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, B.jsxs)("table", {
					className: "review-table",
					children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, B.jsx)("th", { children: "数据截至 / 保存时间" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "范围" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "现金" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "投资" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "负债" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "净资产" }),
						/* @__PURE__ */ (0, B.jsx)("th", { children: "完整版本" })
					] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: [...e].reverse().map((e) => {
						let n = wr(e.after);
						return /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsxs)("th", { children: [e.asOf, /* @__PURE__ */ (0, B.jsx)("small", { children: new Date(e.savedAt).toLocaleString("zh-CN") })] }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: e.revisedWeek ? "原周修订" : e.module ? `${or[e.module]}更新` : e.published ? "全部更新" : "仅存报告" }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: K(n.cash) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: K(n.investments) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: K(n.debt) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: K(n.netWorth) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "data-actions",
								children: [/* @__PURE__ */ (0, B.jsx)("button", {
									type: "button",
									className: "secondary-button",
									onClick: () => t(e, "before"),
									children: "导出更新前"
								}), /* @__PURE__ */ (0, B.jsx)("button", {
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
			/* @__PURE__ */ (0, B.jsx)("p", {
				className: "review-caption",
				children: "每次保存保留更新前后完整数据，含同周修订。仅存报告不会改变表内看板余额；不同日期的整期更新用于趋势比较。"
			})
		]
	});
}
//#endregion
//#region app/statement-import-types.ts
var ki = () => ({
	version: 1,
	sheets: [],
	rows: [],
	batches: []
}), Ai = {
	income: "收入",
	expense: "消费支出",
	refund: "消费退款",
	transfer: "账户互转 / 还款",
	ignore: "不计账"
}, ji = [
	{
		id: "salary",
		name: "工资"
	},
	{
		id: "otherIncome",
		name: "其他收入"
	},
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
		name: "学习支出"
	},
	{
		id: "travel",
		name: "旅游"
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
], Mi = (e) => Math.round(e * 100) / 100, Ni = (e) => e.reduce((e, t) => e + Math.round(t * 100), 0) / 100, Pi = (e) => e.replace(/[\s（）()：:【】\[\]]/g, "").toLowerCase();
async function Fi(e) {
	return (await import("../statement-file-reader-Cv43xMAD.js")).readFileInWorker(e);
}
function Ii(e) {
	let t = e.trim().replace(/^'/, "");
	if (/^\d{5}(?:\.\d+)?$/.test(t) && Number(t) > 2e4 && Number(t) < 8e4) return new Date(Date.UTC(1899, 11, 30) + Math.floor(Number(t)) * 864e5).toISOString().slice(0, 10);
	let n = t.match(/^(\d{4})[-/.年](\d{1,2})[-/.月](\d{1,2})(?:日|\s|T|$)/);
	if (!n && /^\d{8}$/.test(t) && (n = [
		t,
		t.slice(0, 4),
		t.slice(4, 6),
		t.slice(6, 8)
	]), !n) return "";
	let r = `${n[1]}-${n[2].padStart(2, "0")}-${n[3].padStart(2, "0")}`;
	return Number.isFinite(Date.parse(r)) && (/* @__PURE__ */ new Date(r + "T00:00:00Z")).toISOString().slice(0, 10) === r ? r : "";
}
function Li(e) {
	let t = e.trim().replace(/[,，¥￥\s]/g, "").replace(/元$/, "").replace(/^\((.*)\)$/, "-$1");
	return /^[-+]?\d+(?:\.\d{1,2})?$/.test(t) ? Mi(Number(t)) : NaN;
}
function Ri(e) {
	if (e.reduce((e, t) => e + t.rows.length, 0) > 5e3) throw Error("每批最多 5000 行，请分批核对。");
	return e.flatMap((e) => {
		let t = e.mapping;
		if (t.date < 0 || t.amount < 0 && t.debit < 0 && t.credit < 0) throw Error(`${e.fileName} / ${e.sheetName}：请指定日期和金额列。`);
		return e.rows.slice(e.headerRow + 1).flatMap((n, r) => {
			if (!n.some((e) => e.trim())) return [];
			let i = (e) => n[t[e]] ?? "";
			if (Pi(i("date")) === Pi(e.rows[e.headerRow]?.[t.date] ?? "")) return [];
			let a = Li(i("debit")), o = Li(i("credit")), s = Li(i("amount")), c = i("direction"), l = i("description").trim(), u = [], d = Number.isFinite(s) ? s : 0, f = "unknown";
			Number.isFinite(a) && a !== 0 || Number.isFinite(o) && o !== 0 ? a && o ? (d = 0, u.push("收入和支出列同时有金额，请拆分或核对。")) : a ? (d = a, f = "out") : (d = o, f = "in") : /支出|付款|借|out|debit/i.test(c) || s < 0 ? f = "out" : /收入|收款|贷|in|credit/i.test(c) && (f = "in"), f === "unknown" && u.push("未识别收支方向，请核对收入或支出。");
			let p = /转账|互转|提现|充值|还款|银证|证券转|基金申购|基金赎回/.test(l + c), m = p ? "transfer" : f === "in" ? /退款|退货|退回/.test(l + i("status")) ? "refund" : "income" : "expense";
			/失败|关闭|取消|未支付/.test(i("status")) && (m = "ignore"), /退款/.test(i("status")) && f === "out" && u.push("原交易标有退款状态，请核对退款是否另列。"), p && u.push("疑似转账/还款，请确认是本人账户互转；给他人的付款应改为支出。");
			let h = m === "income" ? /工资|薪资|薪酬|salary/i.test(l) ? "salary" : "otherIncome" : /房租|租金/.test(l) ? "rent" : /课程|学费|书籍|培训/.test(l) ? "learning" : /旅游|机票|酒店/.test(l) ? "travel" : /早餐|地铁|公交|零食/.test(l) ? "small" : "daily";
			return m === "ignore" && (h = "daily"), [{
				id: `${e.id}:${e.headerRow + r + 2}`,
				fileName: e.fileName,
				fileHash: e.fileHash,
				sheetName: e.sheetName,
				sourceRow: e.headerRow + r + 2,
				raw: [...n],
				accountId: e.accountId,
				date: Ii(i("date")),
				amount: Mi(Math.abs(d)),
				direction: f,
				description: l,
				reference: i("reference").trim().replace(/^'/, ""),
				currency: i("currency").trim() || "CNY",
				kind: m,
				group: h,
				mode: "new",
				allocationId: "",
				decision: m === "ignore" ? "skip" : "include",
				reviewed: !1,
				warnings: u
			}];
		});
	});
}
var zi = (e) => e.kind === "income" || e.kind === "expense" || e.kind === "refund", Bi = (e) => e.kind === "refund" ? -e.amount : e.amount;
function Vi(e, t) {
	return !!(e.reference && e.reference === t.reference && e.accountId === t.accountId && e.date === t.date && e.kind === t.kind && e.amount === t.amount);
}
function Hi(e, t) {
	return e.fileHash === t.fileHash && e.sheetName === t.sheetName && e.sourceRow === t.sourceRow;
}
function Ui(e, t, n, r) {
	let i = t.flatMap((e) => e.rows.filter((e) => e.decision === "include"));
	return e.map((t, a) => {
		let o = [], s = [...t.warnings], c = "";
		t.accountId || o.push("请选择所属账户"), Ii(t.date) ? t.date > on() && o.push("日期晚于今天") : o.push("日期无效"), (!Number.isFinite(t.amount) || t.amount <= 0 || t.amount > 1e10 || Mi(t.amount) !== t.amount) && o.push("金额必须为正数且最多两位小数"), /^(CNY|RMB|人民币|人民币元|元|156)$/i.test(t.currency) || o.push("暂不自动换算外币，请先核对人民币入账金额和币种"), (!Object.hasOwn(Ai, t.kind) || !ji.some((e) => e.id === t.group)) && o.push("分类无效"), (t.kind === "income" && !["salary", "otherIncome"].includes(t.group) || ["expense", "refund"].includes(t.kind) && ["salary", "otherIncome"].includes(t.group)) && o.push("收支类型与分类不一致");
		let l = i.find((e) => Hi(t, e) || Vi(t, e)), u = e.slice(0, a).find((e) => e.decision === "include" && (Hi(t, e) || Vi(t, e)));
		l || u ? (c = l ? "此来源行或交易单号已导入" : "本批次存在相同来源行或交易单号", o.push(c + "，请跳过")) : i.some((e) => e.date === t.date && e.amount === t.amount && (e.reference && e.reference === t.reference || e.accountId === t.accountId && e.description === t.description)) || e.some((e, n) => n !== a && e.decision === "include" && e.date === t.date && e.amount === t.amount && (e.reference && e.reference === t.reference || e.description === t.description)) ? c = "同日同金额/交易单号相似，可能是跨账户重复" : zi(t) && n.some((e) => e.date === t.date && e.flow === (t.kind === "income" ? "income" : "expense") && e.amount === Bi(t)) && (c = "已有同日同金额账本明细，请核对是否重复"), zi(t) && t.mode === "new" && r.some((e) => e.budgets.some((e) => e.actual !== 0 && e.group === t.group && (!e.reviewPeriod || e.reviewPeriod.start <= t.date && e.reviewPeriod.end >= t.date))) && s.push("已有同类汇总；若该笔已记过账，请选补录已有金额。");
		let d = r.find((e) => e.id === t.date.slice(0, 7));
		return t.kind === "income" && t.mode === "new" && d && In(d, n, "income", t.group) !== 0 && s.push("该月已有未标日期的同类收入；若为同一笔，请选补录已有金额。"), zi(t) && t.mode === "allocate" && !t.allocationId && o.push("请选择需要补日期的原账本分类"), {
			id: t.id,
			duplicate: c,
			errors: o,
			warnings: s
		};
	});
}
function Wi(e) {
	if (e === void 0) return ki();
	let t = structuredClone(e);
	if (!t || t.version !== 1 || !Array.isArray(t.sheets) || !Array.isArray(t.rows) || !Array.isArray(t.batches)) throw Error("流水导入档案格式无效，未恢复。");
	if (t.sheets.reduce((e, t) => e + (t.rows?.length ?? 0), 0) > 5e3 || t.rows.length > 5e3) throw Error("每批最多 5000 行，请分批核对。");
	let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	for (let e of t.sheets) {
		if (!e || typeof e.id != "string" || n.has(e.id) || !Array.isArray(e.rows) || e.rows.some((e) => !Array.isArray(e) || e.some((e) => typeof e != "string")) || !Number.isInteger(e.headerRow) || e.headerRow < 0 || e.headerRow >= e.rows.length || !e.mapping || Object.values(e.mapping).some((e) => !Number.isInteger(e) || e < -1 || e > 79)) throw Error("工作表格式无效或已重复加载，请移除重复文件。");
		n.add(e.id);
	}
	for (let e of t.rows) {
		if (!e || r.has(e.id)) throw Error("待核对流水编号重复，请重新生成清单。");
		r.add(e.id);
	}
	let i = /* @__PURE__ */ new Set();
	for (let e of t.batches) {
		if (!e || typeof e.id != "string" || i.has(e.id) || !Array.isArray(e.rows) || !Array.isArray(e.entryIds) || !e.before || !Array.isArray(e.before.monthlyRecords) || !Array.isArray(e.before.datedEntries) || !Array.isArray(e.before.financeReviews)) throw Error("流水导入历史不完整，未恢复。");
		i.add(e.id);
	}
	for (let e of [...t.rows, ...t.batches.flatMap((e) => e.rows)]) if (!e || typeof e.id != "string" || typeof e.date != "string" || typeof e.accountId != "string" || typeof e.currency != "string" || typeof e.reference != "string" || typeof e.description != "string" || !Array.isArray(e.raw) || e.raw.some((e) => typeof e != "string") || !Array.isArray(e.warnings) || !Object.hasOwn(Ai, e.kind) || !["include", "skip"].includes(e.decision) || !["new", "allocate"].includes(e.mode)) throw Error("流水原始行格式无效，未恢复。");
	return t;
}
function Gi(e, t, n = []) {
	let r = new Set(t.filter((e) => e.importBatchId).map((e) => e.reviewId));
	return Rr(e, t).filter((e) => r.has(`week:${e.start}`) && e.income !== null && W.filter((e) => e.flow === "expense").every((t) => e.amounts[t.id] !== null)).map((t) => {
		let r = Ni([Ni(W.filter((e) => e.flow === "expense").map((e) => t.amounts[e.id] ?? 0)), yt(n, t.start, t.end).total]);
		return {
			start: t.start,
			end: t.end,
			income: t.income ?? 0,
			spending: r,
			surplus: Ni([t.income ?? 0, -r]),
			complete: !!e.find((e) => e.type === "week" && e.start === t.start && e.end === t.end)
		};
	});
}
function Ki(e) {
	let t = { ...e };
	return delete t.reviewUpdates, delete t.statementImports, structuredClone(t);
}
function qi(e, t = (/* @__PURE__ */ new Date()).toISOString()) {
	let n = Wi(e.statementImports), r = n.rows.filter((e) => e.decision === "include");
	if (!r.length) throw Error("没有待入账的流水。");
	let i = Ui(n.rows, n.batches, e.datedEntries ?? [], e.monthlyRecords);
	for (let t of r) {
		let n = i.find((e) => e.id === t.id);
		if (n.errors.length) throw Error(`第 ${t.sourceRow} 行：${n.errors.join("；")}`);
		if (!t.reviewed) throw Error("请逐笔核对或核对本页后再确认。");
		if (!e.accounts.some((e) => e.id === t.accountId)) throw Error("流水对应账户已不存在，请重新选择。");
		if (zi(t) && e.fundBuckets.some((e) => !e.includedInLedger && e.actualDate === t.date && e.current === t.amount)) throw Error(`“${t.description}”与已计入的大花费项目同日同金额，请跳过重复流水，或先核对该项目的已计入账本状态。`);
	}
	let a = structuredClone(e.monthlyRecords), o = structuredClone(e.datedEntries ?? []), s = Rr(e.financeReviews ?? [], e.reviewUpdates ?? []), c = /* @__PURE__ */ new Map(), l = [], u = `statement-${t}-${n.batches.length}`;
	for (let [e, t] of r.entries()) {
		if (!zi(t)) continue;
		let n = ln("week", t.date), r = s.find((e) => e.start === n.start), i = c.get(n.start) ?? {
			end: r?.end ?? t.date,
			income: 0,
			groups: {}
		};
		i.end = i.end > t.date ? i.end : t.date, c.set(n.start, i);
		let d = t.date.slice(0, 7);
		if (!a.some((e) => e.id === d)) {
			let e = a.at(-1);
			if (!e) throw Error("请先创建一个账本月份。");
			a.push({
				...e,
				id: d,
				label: d,
				salary: 0,
				otherIncome: 0,
				stockIncome: 0,
				budgets: e.budgets.filter((e) => !e.reviewPeriod).map((e) => ({
					...e,
					actual: 0,
					note: ""
				}))
			});
		}
		let f = t.kind === "income" ? "income" : "expense", p = Bi(t), m = t.kind === "income" ? t.group : `statement-${t.group}`, h = a.find((e) => e.id === d);
		f === "expense" && !h.budgets.some((e) => e.id === m) && h.budgets.push({
			id: m,
			name: ji.find((e) => e.id === t.group).name,
			group: t.group,
			plan: 0,
			actual: 0,
			required: !1,
			fixed: !1
		});
		let g = !1;
		if (t.mode === "allocate") {
			let [e, n] = t.allocationId.split("|"), r = a.find((t) => t.id === e), i = r?.budgets.find((e) => e.id === n);
			if (!r || f === "income" && (n !== t.group || e !== d) || f === "expense" && i?.group !== t.group) throw Error("补录分类与流水日期或类别不符。");
			if (i?.reviewPeriod) {
				if (i.reviewPeriod.start > t.date || i.reviewPeriod.end < t.date) throw Error("补录流水不在所选周复盘的时间段内。");
				g = !0;
			} else if (e !== d) throw Error("普通月汇总只能补录该自然月的真实日期；跨月请先核对原账本。");
			let s = g ? i.actual : In(r, o, f, n);
			if (Math.sign(s) !== Math.sign(p) || Math.abs(Mi(p)) > Math.abs(Mi(s))) throw Error("补录金额超过原分类剩余未标日期金额，本次未入账。");
			g ? i.actual = Mi(i.actual - p) : m = n;
		}
		let _ = {
			id: `${u}:${e}`,
			date: t.date,
			flow: f,
			categoryId: m,
			amount: p,
			note: t.description
		}, v = Ln(a, o, _, void 0, t.mode === "allocate" && !g ? "allocate" : "new");
		a = v.records, o = v.entries, l.push(_.id), (t.mode === "new" || !r && !g) && (f === "income" ? i.income = Ni([i.income, p]) : i.groups[t.group] = Ni([i.groups[t.group] ?? 0, p]));
	}
	let d = structuredClone(e.financeReviews ?? []), f = [];
	for (let [n, i] of c) {
		let c = s.find((e) => e.start === n), l = zn(e.monthlyRecords, e.datedEntries ?? [], n, i.end).rows, p = zn(a, o, n, i.end).rows, m = c ? structuredClone(c) : un("week", i.end);
		m.end = i.end, m.income = Ni([c?.income ?? Ni(l.filter((e) => e.flow === "income").map((e) => e.amount)), i.income]);
		for (let { id: t, flow: r } of W) r === "expense" && (m.amounts[t] = Ni([c?.amounts[t] ?? Ni([...l.filter((e) => e.group === t).map((e) => e.amount), ...e.monthlyRecords.flatMap((e) => e.budgets).filter((e) => e.reviewPeriod?.start === n && e.group === t).map((e) => e.actual)]), i.groups[t] ?? 0]));
		let h = p.filter((e) => e.flow === "income");
		if (c) for (let e of new Set(r.filter((e) => zi(e) && e.mode === "allocate" && e.date >= n && e.date <= i.end).map((e) => e.kind === "income" ? "income" : e.group))) {
			let t = Ni(p.filter((t) => t.group === e).map((e) => e.amount)), n = e === "income" ? m.income : m.amounts[e];
			if (n !== null && (Math.abs(t) > Math.abs(n) || t !== 0 && Math.sign(t) !== Math.sign(n))) throw Error("补录日期后的明细与已保存周汇总不一致，请先核对该周原有金额；本批未入账。");
		}
		if (m.incomeLedger = Ni(h.map((e) => e.amount)) === m.income ? h : void 0, m.ledger = m.incomeLedger && W.filter((e) => e.flow === "expense").every((e) => Ni(p.filter((t) => t.group === e.id).map((e) => e.amount)) === m.amounts[e.id]) ? p : void 0, U(n) !== U(i.end)) {
			m.expenseMonthSplit = { ...m.expenseMonthSplit };
			for (let { id: e, flow: t } of W) if (t === "expense") {
				let t = c?.expenseMonthSplit?.[e], a = Ni(r.filter((t) => zi(t) && t.group === e && t.date >= n && t.date <= i.end && U(t.date) === U(n) && (t.mode === "new" || !c)).map(Bi));
				t === void 0 ? (!c || Ni(p.filter((t) => t.group === e).map((e) => e.amount)) === m.amounts[e]) && (m.expenseMonthSplit[e] = Ni(p.filter((t) => t.group === e && U(t.date) === U(n)).map((e) => e.amount))) : m.expenseMonthSplit[e] = Ni([t, a]);
			}
		}
		d = d.map((e) => e.type === "week" && e.start === n && e.end === i.end ? {
			...e,
			income: m.income,
			amounts: {
				...e.amounts,
				...Object.fromEntries(W.filter((e) => e.flow === "expense").map((e) => [e.id, m.amounts[e.id]]))
			},
			ledger: m.ledger,
			incomeLedger: m.incomeLedger,
			expenseMonthSplit: m.expenseMonthSplit,
			savedAt: t
		} : e);
		let g = Ki({
			...e,
			monthlyRecords: a,
			datedEntries: o,
			financeReviews: d
		});
		for (let r of ["income", "spending"]) {
			let a = r === "income" ? {
				income: m.income,
				incomeLedger: m.incomeLedger
			} : {
				amounts: m.amounts,
				notes: Object.fromEntries(W.map((e) => [e.id, m.notes[e.id] ?? ""])),
				expenseMonthSplit: m.expenseMonthSplit
			};
			f.push({
				id: `${u}:${n}:${r}`,
				reviewId: `week:${n}`,
				asOf: i.end,
				savedAt: t,
				published: !0,
				importBatchId: u,
				module: r,
				moduleDraft: a,
				before: Ki(e),
				after: g
			});
		}
	}
	let p = {
		id: u,
		savedAt: t,
		rows: structuredClone(n.rows),
		entryIds: l,
		weeks: [...c.keys()],
		periods: [...new Set(r.filter(zi).map((e) => U(e.date)))].sort(),
		sources: n.sheets.map(({ rows: e, ...t }) => ({
			...t,
			header: e[t.headerRow] ?? []
		})),
		before: structuredClone({
			monthlyRecords: e.monthlyRecords,
			datedEntries: e.datedEntries ?? [],
			financeReviews: e.financeReviews ?? []
		})
	};
	return {
		...e,
		monthlyRecords: a.sort((e, t) => e.id.localeCompare(t.id)),
		datedEntries: o,
		financeReviews: d,
		reviewUpdates: [...e.reviewUpdates ?? [], ...f],
		statementImports: {
			version: 1,
			sheets: [],
			rows: [],
			batches: [...n.batches, p]
		}
	};
}
//#endregion
//#region app/statement-import-panel.tsx
var Ji = 50, Yi = 5e3, Xi = /^\d{4}-\d{2}-\d{2}$/, Zi = /^\d{4}-\d{2}$/, Qi = /^(CNY|RMB|人民币|人民币元|元|156)$/i, $i = [
	"date",
	"amount",
	"kind",
	"group",
	"accountId",
	"description",
	"reference",
	"currency",
	"mode",
	"allocationId",
	"decision"
], ea = new Set(["salary", "otherIncome"]), ta = ji.filter((e) => ea.has(e.id)), na = ji.filter((e) => !ea.has(e.id)), ra = Object.entries(Ai), ia = [
	{
		key: "date",
		label: "日期"
	},
	{
		key: "amount",
		label: "金额"
	},
	{
		key: "debit",
		label: "支出 / 借方"
	},
	{
		key: "credit",
		label: "收入 / 贷方"
	},
	{
		key: "direction",
		label: "收支方向"
	},
	{
		key: "description",
		label: "摘要 / 说明"
	},
	{
		key: "reference",
		label: "交易单号"
	},
	{
		key: "currency",
		label: "币种"
	},
	{
		key: "status",
		label: "交易状态"
	}
];
function aa(e) {
	if (!Xi.test(e)) return !1;
	let t = /* @__PURE__ */ new Date(`${e}T00:00:00Z`);
	return Number.isFinite(t.getTime()) && t.toISOString().slice(0, 10) === e;
}
function oa(e) {
	return e.reduce((e, t) => e + Math.round((Number.isFinite(t) ? t : 0) * 100), 0) / 100;
}
function sa(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = r.trim();
		!e || t.has(e) || (t.add(e), n.push(e));
	}
	return n;
}
function ca(e) {
	let t = new Date(e);
	if (!Number.isFinite(t.getTime())) return e || "未知日期";
	let n = (e) => String(e).padStart(2, "0");
	return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
}
function la(e) {
	if (!Zi.test(e)) return e;
	let t = Rt(e);
	return `${e}（${t.start} 至 ${t.end}）`;
}
function ua(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) aa(n.date) && t.add(U(n.date));
	return [...t].sort().map((e) => {
		let t = Rt(e);
		return {
			month: e,
			start: t.start,
			end: t.end,
			label: `${e}（${t.start} 至 ${t.end}）`
		};
	});
}
function da(e) {
	let t = Math.max(0, e.rows.length - 1), n = Math.max(0, Math.min(e.headerRow, t)), r = e.rows[n] ?? [], i = r.length;
	for (let t of e.rows.slice(0, 20)) t.length > i && (i = t.length);
	return Array.from({ length: i }, (e, t) => {
		let n = (r[t] ?? "").trim();
		return {
			index: t,
			label: n ? `第 ${t + 1} 列：${n}` : `第 ${t + 1} 列（空表头）`
		};
	});
}
function fa(e, t, n) {
	let r = aa(e.date) ? e.date.slice(0, 7) : "", i = [...t].sort((e, t) => {
		if (r) {
			if (e.id === r && t.id !== r) return -1;
			if (t.id === r && e.id !== r) return 1;
		}
		return t.id.localeCompare(e.id);
	}), a = [];
	if (e.kind === "income") {
		if (ea.has(e.group)) {
			let t = e.group === "salary" ? "工资" : "其他收入";
			for (let o of i) {
				let i = In(o, n, "income", e.group);
				a.push({
					id: `${o.id}|${e.group}`,
					label: `${o.id} · ${t} · 未标日期 ${K(i)}`,
					priority: o.id === r ? 0 : 1
				});
			}
		}
		return a;
	}
	if (e.kind === "expense" || e.kind === "refund") {
		for (let t of i) for (let i of t.budgets) if (i.group === e.group) if (i.reviewPeriod) {
			let n = aa(e.date) && i.reviewPeriod.start <= e.date && i.reviewPeriod.end >= e.date;
			a.push({
				id: `${t.id}|${i.id}`,
				label: `${t.id} · ${i.name}（周复盘 ${i.reviewPeriod.start}~${i.reviewPeriod.end}）· 未标日期 ${K(i.actual)}`,
				priority: n ? 0 : 2
			});
		} else {
			let e = In(t, n, "expense", i.id);
			a.push({
				id: `${t.id}|${i.id}`,
				label: `${t.id} · ${i.name} · 未标日期 ${K(e)}`,
				priority: t.id === r ? 1 : 3
			});
		}
		return a.sort((e, t) => e.priority - t.priority), a;
	}
	return a;
}
function pa(e, t) {
	if (!e) return "未指定";
	let [n, r] = e.split("|");
	if (!n || !r) return e;
	if (r === "salary") return `${n} · 工资`;
	if (r === "otherIncome") return `${n} · 其他收入`;
	let i = t.find((e) => e.id === n)?.budgets.find((e) => e.id === r);
	return i ? `${n} · ${i.name}` : e;
}
function ma({ value: e, disabled: t, ariaLabel: n, onCommitValue: r }) {
	let [i, a] = (0, D.useState)(null);
	return /* @__PURE__ */ (0, B.jsx)("input", {
		type: "number",
		min: "0",
		step: "0.01",
		inputMode: "decimal",
		"aria-label": n,
		disabled: t,
		value: i === null ? Number.isFinite(e) ? String(e) : "" : i,
		onFocus: () => a(Number.isFinite(e) ? String(e) : ""),
		onChange: (e) => {
			let t = e.target.value;
			if (a(t), t.trim() === "") return;
			let n = Number(t);
			Number.isFinite(n) && n >= 0 && r(Math.round(n * 100) / 100);
		},
		onBlur: () => {
			if (i !== null) {
				let e = i.trim(), t = Number(e);
				e === "" ? r(0) : Number.isFinite(t) && r(Math.round(Math.abs(t) * 100) / 100);
			}
			a(null);
		}
	});
}
function ha(e) {
	let { state: t, accounts: n, months: r, entries: i, onChange: a, onCommit: o, onBackup: s } = e, [c, l] = (0, D.useState)(!1), [u, d] = (0, D.useState)(!1), [f, p] = (0, D.useState)("all"), [m, h] = (0, D.useState)(1), [g, _] = (0, D.useState)(""), [v, y] = (0, D.useState)(""), [b, x] = (0, D.useState)(!1), [S, C] = (0, D.useState)(!1), w = (0, D.useRef)(null), T = (0, D.useRef)(!1), E = (0, D.useRef)(null), O = (0, D.useRef)(null);
	(0, D.useEffect)(() => {
		let e = E.current;
		e && (b ? e.open || e.showModal() : e.open && e.close());
	}, [b]), (0, D.useEffect)(() => {
		let e = O.current;
		e && (S ? e.open || e.showModal() : e.open && e.close());
	}, [S]);
	let ee = (0, D.useMemo)(() => new Map(n.map((e) => [e.id, e.name])), [n]), te = (0, D.useMemo)(() => {
		try {
			let e = Ui(t.rows, t.batches, i, r), n = /* @__PURE__ */ new Map();
			for (let t of e) n.set(t.id, t);
			return {
				map: n,
				error: ""
			};
		} catch (e) {
			return {
				map: /* @__PURE__ */ new Map(),
				error: e instanceof Error ? e.message : "校验核对清单时发生错误"
			};
		}
	}, [
		t.rows,
		t.batches,
		i,
		r
	]);
	function k(e, t) {
		try {
			return _(""), a(e), t !== void 0 && y(t), !0;
		} catch (e) {
			return y(""), _(e instanceof Error ? e.message : "更新导入状态失败"), !1;
		}
	}
	let A = c || u;
	async function ne(e) {
		let n = Array.from(e.target.files ?? []);
		if (e.target.value = "", n.length === 0 || T.current || u) return;
		T.current = !0, l(!0), _(""), y("");
		let r = [], i = [];
		try {
			for (let e of n) try {
				let t = await Fi(e);
				r.push(...t);
			} catch (t) {
				let n = t instanceof Error ? t.message : "无法读取该文件";
				i.push(`${e.name}：${n}`);
			}
			let e = new Set(t.sheets.map((e) => e.id)), a = new Set(t.sheets.map((e) => `${e.fileHash}::${e.sheetName}`)), o = [], s = [];
			for (let t of r) {
				let n = `${t.fileHash}::${t.sheetName}`;
				if (e.has(t.id) || a.has(n)) {
					s.push(`${t.fileName} / ${t.sheetName}`);
					continue;
				}
				e.add(t.id), a.add(n), o.push(t);
			}
			let c = t.sheets.reduce((e, t) => e + t.rows.length, 0), l = o.reduce((e, t) => e + t.rows.length, 0), u = [];
			if (s.length > 0 && u.push(`已跳过重复暂存的工作表：${s.join("、")}`), i.length > 0 && u.push(`部分文件读取失败：${i.join("；")}`), o.length > 0 && c + l > Yi) {
				u.unshift(`暂存总行数将达到 ${c + l} 行，超过单批最多 ${Yi} 行限制，本次未添加；请分批导入或先移除已有工作表。`), _(u.join("；"));
				return;
			}
			o.length > 0 ? k({
				...t,
				sheets: [...t.sheets, ...o]
			}, `已读取 ${o.length} 个工作表（共 ${l} 行，尚未修改账本）。`) && u.length > 0 && _(u.join("；")) : u.length > 0 ? _(u.join("；")) : _("所选文件未解析出可用工作表。");
		} finally {
			T.current = !1, l(!1);
		}
	}
	function re(e, n) {
		if (T.current || c || u) return;
		let r = t.sheets.map((t) => t.id === e ? n(t) : t);
		k({
			...t,
			sheets: r
		});
	}
	function ie(e) {
		if (T.current || c || u) return;
		let n = t.sheets.find((t) => t.id === e);
		if (!n) return;
		let r = t.sheets.filter((t) => t.id !== e), i = t.rows.filter((e) => e.fileHash !== n.fileHash || e.sheetName !== n.sheetName);
		k({
			...t,
			sheets: r,
			rows: i
		}, "已移除所选工作表及其待核对流水。");
	}
	function j() {
		if (!(T.current || c || u)) try {
			_("");
			let e = Ri(t.sheets);
			k({
				...t,
				rows: e
			}, `已生成 ${e.length} 条核对记录。`) && (p("all"), h(1));
		} catch (e) {
			y(""), _(e instanceof Error ? e.message : "生成核对清单失败");
		}
	}
	function M() {
		if (!(t.sheets.length === 0 || T.current || c || u)) {
			if (t.rows.length > 0) {
				C(!0);
				return;
			}
			j();
		}
	}
	function ae(e, n) {
		if (T.current || c || u) return;
		let r = t.rows.map((t) => {
			if (t.id !== e) return t;
			let r = n(t);
			return $i.some((e) => r[e] !== t[e]) ? {
				...r,
				reviewed: !1
			} : r;
		});
		k({
			...t,
			rows: r
		});
	}
	function oe(e, t) {
		ae(e.id, (e) => {
			let n = e.group, r = "", i = e.mode;
			return t === "income" ? (ea.has(n) || (n = "otherIncome"), i === "allocate" && aa(e.date) && (r = `${e.date.slice(0, 7)}|${n}`)) : t === "expense" || t === "refund" ? (ea.has(n) && (n = "daily"), (e.kind === "expense" || e.kind === "refund") && (r = e.allocationId)) : i = "new", {
				...e,
				kind: t,
				group: n,
				mode: i,
				allocationId: r
			};
		});
	}
	function se(e, t) {
		ae(e.id, (e) => e.mode === "allocate" ? e.kind === "income" ? {
			...e,
			group: t,
			allocationId: aa(e.date) ? `${e.date.slice(0, 7)}|${t}` : ""
		} : {
			...e,
			group: t,
			allocationId: ""
		} : {
			...e,
			group: t
		});
	}
	function ce(e, t) {
		ae(e.id, (e) => {
			if (t === "new") return {
				...e,
				mode: "new",
				allocationId: ""
			};
			let n = e.allocationId;
			return !n && e.kind === "income" && aa(e.date) && ea.has(e.group) && (n = `${e.date.slice(0, 7)}|${e.group}`), {
				...e,
				mode: "allocate",
				allocationId: n
			};
		});
	}
	let N = (0, D.useMemo)(() => {
		let e = 0, n = 0, r = 0, i = 0, a = 0, o = 0;
		for (let s of t.rows) {
			let t = te.map.get(s.id), c = t?.errors ?? [];
			if ((t?.duplicate ?? "") && (o += 1), s.decision === "skip") {
				n += 1;
				continue;
			}
			e += 1, c.length > 0 && (a += 1), s.reviewed && c.length === 0 ? r += 1 : i += 1;
		}
		return {
			includeCount: e,
			skipCount: n,
			reviewedCount: r,
			pendingCount: i,
			errorRowCount: a,
			duplicateCount: o
		};
	}, [t.rows, te.map]), ue = (0, D.useMemo)(() => t.rows.filter((e) => {
		let t = te.map.get(e.id), n = (t?.errors.length ?? 0) > 0, r = !!t?.duplicate;
		return f === "pending" ? e.decision === "include" && (!e.reviewed || n) : f === "duplicate" ? r : !0;
	}), [
		t.rows,
		te.map,
		f
	]), de = Math.max(1, Math.ceil(ue.length / Ji)), fe = Math.min(m, de), me = (fe - 1) * Ji, ge = ue.slice(me, me + Ji), ve = (0, D.useMemo)(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t of ge) t.decision !== "include" || t.reviewed || (te.map.get(t.id)?.errors ?? []).length === 0 && e.add(t.id);
		return e;
	}, [ge, te.map]);
	function be() {
		if (T.current || c || u || ve.size === 0) return;
		let e = t.rows.map((e) => ve.has(e.id) ? {
			...e,
			reviewed: !0
		} : e);
		k({
			...t,
			rows: e
		}, `已核对本页 ${ve.size} 条无错误记录。`);
	}
	let P = (0, D.useMemo)(() => {
		let e = t.rows.filter((e) => e.decision === "include"), n = (t, n) => {
			let r = e.filter((e) => e.kind === t && (n === void 0 || e.mode === n));
			return {
				count: r.length,
				total: oa(r.map((e) => e.amount))
			};
		};
		return {
			newIncome: n("income", "new"),
			newExpense: n("expense", "new"),
			newRefund: n("refund", "new"),
			allocateIncome: n("income", "allocate"),
			allocateExpense: n("expense", "allocate"),
			allocateRefund: n("refund", "allocate"),
			transfer: n("transfer"),
			ignore: n("ignore"),
			skipCount: t.rows.length - e.length,
			periods: ua(e)
		};
	}, [t.rows]), Se = !c && !u && !te.error && N.includeCount > 0 && N.errorRowCount === 0 && N.pendingCount === 0;
	function Ce() {
		if (!u) {
			d(!0), _("");
			try {
				o(), x(!1), y("已确认入账并更新复盘。");
			} catch (e) {
				x(!1), y(""), _(e instanceof Error ? e.message : "确认入账失败，请检查核对清单后重试。");
			} finally {
				d(!1);
			}
		}
	}
	function Te() {
		try {
			_(""), s();
		} catch (e) {
			y(""), _(e instanceof Error ? e.message : "下载完整备份失败");
		}
	}
	let De = (0, D.useMemo)(() => [...t.batches].sort((e, t) => t.savedAt.localeCompare(e.savedAt)), [t.batches]), ke = g || te.error;
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "si-panel",
		children: [
			/* @__PURE__ */ (0, B.jsx)("input", {
				ref: w,
				type: "file",
				multiple: !0,
				accept: ".xlsx,.xls,.csv",
				className: "si-file-input",
				"aria-label": "选择流水文件",
				disabled: c || u,
				onChange: ne
			}),
			/* @__PURE__ */ (0, B.jsxs)("header", {
				className: "si-header",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-header-title",
					children: [/* @__PURE__ */ (0, B.jsx)("h2", { children: "每周流水导入" }), /* @__PURE__ */ (0, B.jsx)("p", { children: "待核对流水 · 仅在本机暂存" })]
				}), /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-actions",
					children: [/* @__PURE__ */ (0, B.jsxs)("button", {
						type: "button",
						className: "primary-button si-btn",
						disabled: c || u,
						onClick: () => w.current?.click(),
						children: [c ? /* @__PURE__ */ (0, B.jsx)(Ve, {
							size: 15,
							className: "si-spin"
						}) : /* @__PURE__ */ (0, B.jsx)(rt, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: c ? "正在读取文件..." : "选择流水文件" })]
					}), /* @__PURE__ */ (0, B.jsxs)("button", {
						type: "button",
						className: "secondary-button si-btn",
						disabled: u,
						onClick: Te,
						children: [/* @__PURE__ */ (0, B.jsx)(Ee, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "下载完整备份" })]
					})]
				})]
			}),
			c && /* @__PURE__ */ (0, B.jsx)("div", {
				className: "si-banner si-banner-loading",
				role: "status",
				"aria-live": "polite",
				children: /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-banner-body",
					children: [/* @__PURE__ */ (0, B.jsx)(Ve, {
						size: 15,
						className: "si-spin"
					}), /* @__PURE__ */ (0, B.jsx)("span", { children: "正在解析所选流水文件，请等待读取完成。" })]
				})
			}),
			ke && /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "si-banner si-banner-error",
				role: "alert",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-banner-body",
					children: [/* @__PURE__ */ (0, B.jsx)(xe, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: ke })]
				}), g && /* @__PURE__ */ (0, B.jsx)("button", {
					type: "button",
					className: "si-btn-ghost",
					"aria-label": "关闭错误提示",
					onClick: () => _(""),
					children: /* @__PURE__ */ (0, B.jsx)(st, { size: 14 })
				})]
			}),
			v && /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "si-banner si-banner-success",
				role: "status",
				"aria-live": "polite",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-banner-body",
					children: [/* @__PURE__ */ (0, B.jsx)(ye, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: v })]
				}), /* @__PURE__ */ (0, B.jsx)("button", {
					type: "button",
					className: "si-btn-ghost",
					"aria-label": "关闭状态提示",
					onClick: () => y(""),
					children: /* @__PURE__ */ (0, B.jsx)(st, { size: 14 })
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("section", {
				className: "si-section",
				"aria-label": "工作表与列映射",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-section-head",
					children: [/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-section-head-text",
						children: [/* @__PURE__ */ (0, B.jsxs)("h3", { children: [/* @__PURE__ */ (0, B.jsx)(Oe, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "工作表与列映射" })] }), /* @__PURE__ */ (0, B.jsxs)("span", {
							className: "si-meta",
							children: [
								"已加载 ",
								t.sheets.length,
								" 个工作表"
							]
						})]
					}), /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-actions",
						children: [t.rows.length > 0 && t.sheets.length > 0 && /* @__PURE__ */ (0, B.jsx)("span", {
							className: "si-meta",
							children: "重新生成将替换尚未确认的核对清单"
						}), /* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							className: "primary-button si-btn",
							disabled: t.sheets.length === 0 || c || u,
							onClick: M,
							children: [/* @__PURE__ */ (0, B.jsx)(Be, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "生成核对清单" })]
						})]
					})]
				}), t.sheets.length === 0 ? /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-empty",
					children: [/* @__PURE__ */ (0, B.jsx)("p", { children: "尚未选择流水文件" }), /* @__PURE__ */ (0, B.jsxs)("button", {
						type: "button",
						className: "secondary-button si-btn",
						disabled: c || u,
						onClick: () => w.current?.click(),
						children: [/* @__PURE__ */ (0, B.jsx)(rt, { size: 14 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "选择流水文件" })]
					})]
				}) : /* @__PURE__ */ (0, B.jsx)("div", {
					className: "si-sheet-list",
					children: t.sheets.map((e) => {
						let t = da(e), r = Math.max(1, e.rows.length), i = Math.max(1, Math.min(e.headerRow + 1, r));
						return /* @__PURE__ */ (0, B.jsxs)("div", {
							className: "si-sheet-item",
							children: [
								/* @__PURE__ */ (0, B.jsxs)("div", {
									className: "si-sheet-head",
									children: [/* @__PURE__ */ (0, B.jsxs)("div", {
										className: "si-sheet-name",
										children: [
											/* @__PURE__ */ (0, B.jsx)("strong", { children: e.fileName }),
											/* @__PURE__ */ (0, B.jsxs)("span", {
												className: "si-meta",
												children: ["工作表：", e.sheetName]
											}),
											/* @__PURE__ */ (0, B.jsxs)("span", {
												className: "si-meta",
												children: [
													"共 ",
													e.rows.length,
													" 行"
												]
											})
										]
									}), /* @__PURE__ */ (0, B.jsxs)("button", {
										type: "button",
										className: "si-btn si-btn-danger-ghost",
										disabled: c || u,
										onClick: () => ie(e.id),
										children: [/* @__PURE__ */ (0, B.jsx)($e, { size: 14 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "移除" })]
									})]
								}),
								/* @__PURE__ */ (0, B.jsxs)("div", {
									className: "si-sheet-base",
									children: [/* @__PURE__ */ (0, B.jsxs)("label", {
										className: "si-field",
										children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "对应账户" }), /* @__PURE__ */ (0, B.jsxs)("select", {
											"aria-label": `${e.fileName} ${e.sheetName} 账户`,
											disabled: A,
											value: e.accountId,
											onChange: (t) => re(e.id, (e) => ({
												...e,
												accountId: t.target.value
											})),
											children: [/* @__PURE__ */ (0, B.jsx)("option", {
												value: "",
												children: "未指定账户"
											}), n.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
												value: e.id,
												children: e.name
											}, e.id))]
										})]
									}), /* @__PURE__ */ (0, B.jsxs)("label", {
										className: "si-field",
										children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "表头行（从 1 起）" }), /* @__PURE__ */ (0, B.jsx)("input", {
											type: "number",
											min: 1,
											max: r,
											step: 1,
											"aria-label": `${e.fileName} ${e.sheetName} 表头行`,
											disabled: A,
											value: i,
											onChange: (t) => {
												let n = Number(t.target.value);
												if (!Number.isFinite(n)) return;
												let i = Math.max(1, Math.min(r, Math.floor(n)));
												re(e.id, (e) => ({
													...e,
													headerRow: i - 1
												}));
											}
										})]
									})]
								}),
								/* @__PURE__ */ (0, B.jsx)("div", {
									className: "si-mapping-grid",
									children: ia.map((n) => /* @__PURE__ */ (0, B.jsxs)("label", {
										className: "si-field",
										children: [/* @__PURE__ */ (0, B.jsx)("span", { children: n.label }), /* @__PURE__ */ (0, B.jsxs)("select", {
											"aria-label": `${e.sheetName} ${n.label}列映射`,
											disabled: A,
											value: e.mapping[n.key],
											onChange: (t) => {
												let r = Number(t.target.value);
												re(e.id, (e) => ({
													...e,
													mapping: {
														...e.mapping,
														[n.key]: r
													}
												}));
											},
											children: [/* @__PURE__ */ (0, B.jsx)("option", {
												value: -1,
												children: "不映射"
											}), t.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
												value: e.index,
												children: e.label
											}, e.index))]
										})]
									}, n.key))
								})
							]
						}, e.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("section", {
				className: "si-section",
				"aria-label": "核对清单与入账",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "si-section-head",
					children: [/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-section-head-text",
						children: [/* @__PURE__ */ (0, B.jsxs)("h3", { children: [/* @__PURE__ */ (0, B.jsx)(pe, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "核对清单" })] }), /* @__PURE__ */ (0, B.jsxs)("span", {
							className: "si-meta",
							children: [
								"共 ",
								t.rows.length,
								" 条"
							]
						})]
					}), /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-actions",
						children: [/* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							className: "primary-button si-btn",
							disabled: !Se,
							onClick: () => x(!0),
							children: [/* @__PURE__ */ (0, B.jsx)(ye, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "确认入账并更新复盘" })]
						}), /* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							className: "secondary-button si-btn",
							disabled: u,
							onClick: Te,
							children: [/* @__PURE__ */ (0, B.jsx)(Ee, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "下载完整备份" })]
						})]
					})]
				}), t.rows.length === 0 ? /* @__PURE__ */ (0, B.jsx)("div", {
					className: "si-empty",
					children: /* @__PURE__ */ (0, B.jsx)("p", { children: "暂无待核对流水" })
				}) : /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-summary-strip",
						children: [
							/* @__PURE__ */ (0, B.jsxs)("span", { children: ["纳入 ", /* @__PURE__ */ (0, B.jsx)("strong", { children: N.includeCount })] }),
							/* @__PURE__ */ (0, B.jsxs)("span", { children: ["已核对 ", /* @__PURE__ */ (0, B.jsx)("strong", {
								className: "si-num-ok",
								children: N.reviewedCount
							})] }),
							/* @__PURE__ */ (0, B.jsxs)("span", { children: ["待核对 ", /* @__PURE__ */ (0, B.jsx)("strong", { children: N.pendingCount })] }),
							/* @__PURE__ */ (0, B.jsxs)("span", { children: ["错误 ", /* @__PURE__ */ (0, B.jsx)("strong", {
								className: N.errorRowCount > 0 ? "si-num-danger" : "",
								children: N.errorRowCount
							})] }),
							/* @__PURE__ */ (0, B.jsxs)("span", { children: ["疑似重复 ", /* @__PURE__ */ (0, B.jsx)("strong", {
								className: N.duplicateCount > 0 ? "si-num-warn" : "",
								children: N.duplicateCount
							})] }),
							/* @__PURE__ */ (0, B.jsxs)("span", { children: ["跳过 ", /* @__PURE__ */ (0, B.jsx)("strong", { children: N.skipCount })] })
						]
					}),
					!Se && /* @__PURE__ */ (0, B.jsx)("p", {
						className: `si-gate-note ${N.errorRowCount > 0 ? "is-error" : ""}`,
						children: N.includeCount === 0 ? "当前没有设为“纳入”的记录，无法入账。" : N.errorRowCount > 0 ? `有 ${N.errorRowCount} 条纳入记录存在错误，修正或设为“跳过”后方可入账。` : `尚有 ${N.pendingCount} 条纳入记录未核对，全部勾选核对后方可确认入账。`
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-toolbar",
						children: [/* @__PURE__ */ (0, B.jsxs)("div", {
							className: "si-filter-tabs",
							role: "tablist",
							"aria-label": "核对清单筛选",
							children: [
								/* @__PURE__ */ (0, B.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": f === "all",
									className: f === "all" ? "active" : "",
									onClick: () => {
										p("all"), h(1);
									},
									children: [
										"全部 (",
										t.rows.length,
										")"
									]
								}),
								/* @__PURE__ */ (0, B.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": f === "pending",
									className: f === "pending" ? "active" : "",
									onClick: () => {
										p("pending"), h(1);
									},
									children: [
										"待核对 (",
										N.pendingCount,
										")"
									]
								}),
								/* @__PURE__ */ (0, B.jsxs)("button", {
									type: "button",
									role: "tab",
									"aria-selected": f === "duplicate",
									className: f === "duplicate" ? "active" : "",
									onClick: () => {
										p("duplicate"), h(1);
									},
									children: [
										"疑似重复 (",
										N.duplicateCount,
										")"
									]
								})
							]
						}), /* @__PURE__ */ (0, B.jsx)("div", {
							className: "si-actions",
							children: /* @__PURE__ */ (0, B.jsxs)("button", {
								type: "button",
								className: "secondary-button si-btn",
								disabled: A || ve.size === 0,
								onClick: be,
								children: [/* @__PURE__ */ (0, B.jsx)(pe, { size: 15 }), /* @__PURE__ */ (0, B.jsxs)("span", { children: ["核对本页", ve.size > 0 ? ` (${ve.size})` : ""] })]
							})
						})]
					}),
					ue.length === 0 ? /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-empty",
						children: [/* @__PURE__ */ (0, B.jsx)("p", { children: "当前筛选条件下无匹配记录。" }), /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button si-btn",
							onClick: () => {
								p("all"), h(1);
							},
							children: "显示全部记录"
						})]
					}) : /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("div", {
						className: "si-table-wrap",
						children: /* @__PURE__ */ (0, B.jsxs)("table", {
							className: "si-table",
							children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-check",
									children: "核对"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-decision",
									children: "处理"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-source",
									children: "来源"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-date",
									children: "日期"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-amount",
									children: "金额（正数）"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-kind",
									children: "类型"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-group",
									children: "分组"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-account",
									children: "账户"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-desc",
									children: "说明"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-mode",
									children: "入账方式"
								}),
								/* @__PURE__ */ (0, B.jsx)("th", {
									className: "si-col-status",
									children: "校验与重复提示"
								})
							] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: ge.map((e) => {
								let t = te.map.get(e.id), a = t?.errors ?? [], o = sa([...e.warnings, ...t?.warnings ?? []]), s = t?.duplicate ?? "", c = a.length > 0, l = e.decision === "skip", u = e.kind === "income", d = e.kind === "income" || e.kind === "expense" || e.kind === "refund", f = u ? ta : d ? na : ji, p = e.mode === "allocate" && d ? fa(e, r, i) : null;
								return /* @__PURE__ */ (0, B.jsxs)("tr", {
									className: l ? "si-row-skip" : c ? "si-row-error" : s ? "si-row-duplicate" : void 0,
									children: [
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-check",
											children: /* @__PURE__ */ (0, B.jsx)("label", {
												title: l ? "已跳过" : c ? "存在错误，无法核对" : "勾选确认已核对",
												children: /* @__PURE__ */ (0, B.jsx)("input", {
													type: "checkbox",
													"aria-label": `核对 ${e.fileName} 第 ${e.sourceRow} 行`,
													checked: e.reviewed,
													disabled: A || l || c && !e.reviewed,
													onChange: (t) => ae(e.id, (e) => ({
														...e,
														reviewed: t.target.checked
													}))
												})
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-decision",
											children: /* @__PURE__ */ (0, B.jsxs)("select", {
												"aria-label": `第 ${e.sourceRow} 行处理方式`,
												disabled: A,
												value: e.decision,
												onChange: (t) => {
													let n = t.target.value;
													ae(e.id, (e) => ({
														...e,
														decision: n
													}));
												},
												children: [/* @__PURE__ */ (0, B.jsx)("option", {
													value: "include",
													children: "纳入"
												}), /* @__PURE__ */ (0, B.jsx)("option", {
													value: "skip",
													children: "跳过"
												})]
											})
										}),
										/* @__PURE__ */ (0, B.jsxs)("td", {
											className: "si-col-source",
											children: [/* @__PURE__ */ (0, B.jsx)("span", {
												className: "si-source-main",
												children: e.fileName
											}), /* @__PURE__ */ (0, B.jsxs)("span", {
												className: "si-source-sub",
												children: [
													e.sheetName,
													" · 第 ",
													e.sourceRow,
													" 行"
												]
											})]
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-date",
											children: /* @__PURE__ */ (0, B.jsx)("input", {
												type: "date",
												"aria-label": `第 ${e.sourceRow} 行日期`,
												disabled: A,
												value: e.date,
												onChange: (t) => ae(e.id, (e) => ({
													...e,
													date: t.target.value
												}))
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-amount",
											children: /* @__PURE__ */ (0, B.jsx)(ma, {
												value: e.amount,
												disabled: A,
												ariaLabel: `第 ${e.sourceRow} 行金额`,
												onCommitValue: (t) => ae(e.id, (e) => ({
													...e,
													amount: t
												}))
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-kind",
											children: /* @__PURE__ */ (0, B.jsx)("select", {
												"aria-label": `第 ${e.sourceRow} 行类型`,
												disabled: A,
												value: e.kind,
												onChange: (t) => oe(e, t.target.value),
												children: ra.map(([e, t]) => /* @__PURE__ */ (0, B.jsx)("option", {
													value: e,
													children: t
												}, e))
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-group",
											children: /* @__PURE__ */ (0, B.jsx)("select", {
												"aria-label": `第 ${e.sourceRow} 行分组`,
												value: e.group,
												disabled: A || !d,
												onChange: (t) => se(e, t.target.value),
												children: f.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
													value: e.id,
													children: e.name
												}, e.id))
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-account",
											children: /* @__PURE__ */ (0, B.jsxs)("select", {
												"aria-label": `第 ${e.sourceRow} 行账户`,
												disabled: A,
												value: e.accountId,
												onChange: (t) => ae(e.id, (e) => ({
													...e,
													accountId: t.target.value
												})),
												children: [/* @__PURE__ */ (0, B.jsx)("option", {
													value: "",
													children: "未选择"
												}), n.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
													value: e.id,
													children: e.name
												}, e.id))]
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-desc",
											children: /* @__PURE__ */ (0, B.jsxs)("div", {
												className: "si-cell-stack",
												children: [
													/* @__PURE__ */ (0, B.jsx)("input", {
														type: "text",
														"aria-label": `第 ${e.sourceRow} 行说明`,
														disabled: A,
														value: e.description,
														onChange: (t) => ae(e.id, (e) => ({
															...e,
															description: t.target.value
														}))
													}),
													(e.reference || e.currency && !Qi.test(e.currency)) && /* @__PURE__ */ (0, B.jsx)("span", {
														className: "si-sub-note",
														children: [e.currency && !Qi.test(e.currency) ? `币种：${e.currency}` : "", e.reference].filter(Boolean).join(" · ")
													}),
													e.currency && !Qi.test(e.currency) && /* @__PURE__ */ (0, B.jsx)("button", {
														type: "button",
														className: "si-inline-link",
														disabled: A,
														onClick: () => ae(e.id, (e) => ({
															...e,
															currency: "CNY"
														})),
														children: "已核对为 CNY"
													})
												]
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-mode",
											children: d ? /* @__PURE__ */ (0, B.jsxs)("div", {
												className: "si-cell-stack",
												children: [/* @__PURE__ */ (0, B.jsxs)("select", {
													"aria-label": `第 ${e.sourceRow} 行入账方式`,
													disabled: A,
													value: e.mode,
													onChange: (t) => ce(e, t.target.value),
													children: [/* @__PURE__ */ (0, B.jsx)("option", {
														value: "new",
														children: "新发生"
													}), /* @__PURE__ */ (0, B.jsx)("option", {
														value: "allocate",
														children: "补录已有金额"
													})]
												}), e.mode === "allocate" && p && /* @__PURE__ */ (0, B.jsxs)("select", {
													"aria-label": `第 ${e.sourceRow} 行原月分类`,
													disabled: A,
													value: e.allocationId,
													onChange: (t) => ae(e.id, (e) => ({
														...e,
														allocationId: t.target.value
													})),
													children: [
														/* @__PURE__ */ (0, B.jsx)("option", {
															value: "",
															children: p.length > 0 ? "选择原月分类" : "暂无匹配分组分类"
														}),
														e.allocationId && !p.some((t) => t.id === e.allocationId) && /* @__PURE__ */ (0, B.jsxs)("option", {
															value: e.allocationId,
															children: ["当前值：", pa(e.allocationId, r)]
														}),
														p.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
															value: e.id,
															children: e.label
														}, e.id))
													]
												})]
											}) : /* @__PURE__ */ (0, B.jsx)("span", {
												className: "si-sub-note",
												children: "不计入收支"
											})
										}),
										/* @__PURE__ */ (0, B.jsx)("td", {
											className: "si-col-status",
											children: /* @__PURE__ */ (0, B.jsxs)("div", {
												className: "si-tag-list",
												children: [
													a.map((e, t) => /* @__PURE__ */ (0, B.jsxs)("span", {
														className: "si-tag si-tag-error",
														children: [/* @__PURE__ */ (0, B.jsx)(xe, { size: 12 }), /* @__PURE__ */ (0, B.jsx)("span", { children: e })]
													}, `err-${t}`)),
													s && /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("span", {
														className: "si-tag si-tag-duplicate",
														children: [/* @__PURE__ */ (0, B.jsx)(we, { size: 12 }), /* @__PURE__ */ (0, B.jsxs)("span", { children: ["疑似重复：", s] })]
													}), !l && /* @__PURE__ */ (0, B.jsx)("button", {
														type: "button",
														className: "si-inline-link",
														disabled: A,
														onClick: () => ae(e.id, (e) => ({
															...e,
															decision: "skip"
														})),
														children: "设为跳过"
													})] }),
													o.map((e, t) => /* @__PURE__ */ (0, B.jsxs)("span", {
														className: "si-tag si-tag-warn",
														children: [/* @__PURE__ */ (0, B.jsx)(tt, { size: 12 }), /* @__PURE__ */ (0, B.jsx)("span", { children: e })]
													}, `warn-${t}`)),
													!c && !s && o.length === 0 && /* @__PURE__ */ (0, B.jsx)("span", {
														className: `si-tag ${l ? "si-tag-muted" : e.reviewed ? "si-tag-ok" : "si-tag-muted"}`,
														children: l ? "已跳过" : e.reviewed ? "已核对" : "待核对"
													})
												]
											})
										})
									]
								}, e.id);
							}) })]
						})
					}), /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-pagination",
						children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: [
							"显示第 ",
							me + 1,
							" - ",
							Math.min(me + Ji, ue.length),
							" 条，共",
							" ",
							ue.length,
							" 条 · 第 ",
							fe,
							" / ",
							de,
							" 页"
						] }), /* @__PURE__ */ (0, B.jsxs)("div", {
							className: "si-actions",
							children: [/* @__PURE__ */ (0, B.jsxs)("button", {
								type: "button",
								className: "secondary-button si-btn",
								disabled: fe <= 1,
								onClick: () => h((e) => Math.max(1, e - 1)),
								children: [/* @__PURE__ */ (0, B.jsx)(he, { size: 14 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "上一页" })]
							}), /* @__PURE__ */ (0, B.jsxs)("button", {
								type: "button",
								className: "secondary-button si-btn",
								disabled: fe >= de,
								onClick: () => h((e) => Math.min(de, e + 1)),
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "下一页" }), /* @__PURE__ */ (0, B.jsx)(_e, { size: 14 })]
							})]
						})]
					})] })
				] })]
			}),
			/* @__PURE__ */ (0, B.jsxs)("section", {
				className: "si-section",
				"aria-label": "导入历史",
				children: [/* @__PURE__ */ (0, B.jsx)("div", {
					className: "si-section-head",
					children: /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-section-head-text",
						children: [/* @__PURE__ */ (0, B.jsxs)("h3", { children: [/* @__PURE__ */ (0, B.jsx)(qe, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "导入历史" })] }), /* @__PURE__ */ (0, B.jsxs)("span", {
							className: "si-meta",
							children: [
								"共 ",
								De.length,
								" 批"
							]
						})]
					})
				}), De.length === 0 ? /* @__PURE__ */ (0, B.jsx)("div", {
					className: "si-empty",
					children: /* @__PURE__ */ (0, B.jsx)("p", { children: "暂无导入历史记录。" })
				}) : /* @__PURE__ */ (0, B.jsx)("div", {
					className: "si-history-list",
					children: De.map((e) => {
						let t = e.rows.filter((e) => e.decision === "include").length, n = e.rows.length - t, i = e.periods.length > 0 ? e.periods.map(la) : ua(e.rows.filter((e) => e.decision === "include")).map((e) => e.label);
						return /* @__PURE__ */ (0, B.jsxs)("details", {
							className: "si-history-item",
							children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-history-summary-main",
								children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: ca(e.savedAt) }), /* @__PURE__ */ (0, B.jsxs)("span", {
									className: "si-meta",
									children: [
										"共 ",
										e.rows.length,
										" 条（纳入 ",
										t,
										" / 入账 ",
										e.entryIds.length,
										" / 跳过",
										" ",
										n,
										"）"
									]
								})]
							}), /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-history-periods",
								children: [
									/* @__PURE__ */ (0, B.jsx)(le, { size: 13 }),
									/* @__PURE__ */ (0, B.jsx)("span", { children: i.length > 0 ? i.join("、") : "无账期" }),
									e.weeks.length > 0 && /* @__PURE__ */ (0, B.jsxs)("span", { children: ["· 周次：", e.weeks.join("、")] })
								]
							})] }), /* @__PURE__ */ (0, B.jsx)("div", {
								className: "si-history-body",
								children: e.rows.length === 0 ? /* @__PURE__ */ (0, B.jsx)("p", {
									className: "si-meta",
									children: "该批次无明细记录。"
								}) : /* @__PURE__ */ (0, B.jsx)("div", {
									className: "si-table-wrap",
									children: /* @__PURE__ */ (0, B.jsxs)("table", {
										className: "si-table si-history-table",
										children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, B.jsx)("th", { children: "日期" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "账户" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "类型" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "分组" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "方式" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "处理" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "说明" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "来源" }),
											/* @__PURE__ */ (0, B.jsx)("th", { children: "原始字段" })
										] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.rows.map((e) => {
											let t = ji.find((t) => t.id === e.group)?.name ?? e.group, n = e.kind === "income" || e.kind === "expense" || e.kind === "refund";
											return /* @__PURE__ */ (0, B.jsxs)("tr", {
												className: e.decision === "skip" ? "si-row-skip" : void 0,
												children: [
													/* @__PURE__ */ (0, B.jsx)("td", { children: e.date || "—" }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: ee.get(e.accountId) ?? (e.accountId || "未指定") }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: Ai[e.kind] }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: n ? t : "—" }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.amount) }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: n ? e.mode === "allocate" ? `补录（${pa(e.allocationId, r)}）` : "新发生" : "—" }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: e.decision === "include" ? "纳入" : "跳过" }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: e.description || "—" }),
													/* @__PURE__ */ (0, B.jsxs)("td", { children: [/* @__PURE__ */ (0, B.jsx)("span", {
														className: "si-source-main",
														children: e.fileName
													}), /* @__PURE__ */ (0, B.jsxs)("span", {
														className: "si-source-sub",
														children: [
															e.sheetName,
															" · 第 ",
															e.sourceRow,
															" 行"
														]
													})] }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsxs)("details", {
														className: "si-raw-details",
														children: [/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
															"原始字段（",
															e.raw.length,
															" 列）"
														] }), e.raw.length > 0 ? /* @__PURE__ */ (0, B.jsx)("ol", {
															className: "si-raw-list",
															children: e.raw.map((e, t) => /* @__PURE__ */ (0, B.jsx)("li", { children: e || "（空）" }, t))
														}) : /* @__PURE__ */ (0, B.jsx)("span", {
															className: "si-sub-note",
															children: "无原始字段"
														})]
													}) })
												]
											}, e.id);
										}) })]
									})
								})
							})]
						}, e.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("dialog", {
				ref: E,
				className: "si-dialog",
				"aria-labelledby": "si-commit-dialog-title",
				onCancel: (e) => {
					e.preventDefault(), u || x(!1);
				},
				children: [
					/* @__PURE__ */ (0, B.jsx)("h3", {
						id: "si-commit-dialog-title",
						children: "确认入账并更新复盘"
					}),
					/* @__PURE__ */ (0, B.jsx)("p", { children: "请确认本次导入汇总与涉及账期，确认后将保留入账前记录、写入账本、更新复盘并自动下载完整备份。" }),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-dialog-summary",
						children: [
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "新增收入（新发生）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.newIncome.count,
									" 笔 · ",
									K(P.newIncome.total)
								] })]
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "新增消费支出（新发生）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.newExpense.count,
									" 笔 · ",
									K(P.newExpense.total)
								] })]
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "新增消费退款（新发生）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.newRefund.count,
									" 笔 · ",
									K(P.newRefund.total)
								] })]
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "补录已有金额 · 消费支出（不增总额）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.allocateExpense.count,
									" 笔 · ",
									K(P.allocateExpense.total)
								] })]
							}),
							P.allocateIncome.count > 0 && /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "补录已有金额 · 收入（不增总额）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.allocateIncome.count,
									" 笔 · ",
									K(P.allocateIncome.total)
								] })]
							}),
							P.allocateRefund.count > 0 && /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "补录已有金额 · 消费退款（不增总额）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.allocateRefund.count,
									" 笔 · ",
									K(P.allocateRefund.total)
								] })]
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "账户互转 / 还款（保留记录，不计入收支）" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [
									P.transfer.count,
									" 笔 · ",
									K(P.transfer.total)
								] })]
							}),
							P.ignore.count > 0 && /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "不计账" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [P.ignore.count, " 笔"] })]
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "si-dialog-row",
								children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "跳过" }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [P.skipCount, " 笔"] })]
							})
						]
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-dialog-periods",
						children: [/* @__PURE__ */ (0, B.jsxs)("div", {
							className: "si-dialog-periods-title",
							children: [/* @__PURE__ */ (0, B.jsx)(le, { size: 14 }), /* @__PURE__ */ (0, B.jsx)("span", { children: "涉及账期（每月 10 日至次月 9 日）" })]
						}), P.periods.length > 0 ? /* @__PURE__ */ (0, B.jsx)("ul", { children: P.periods.map((e) => /* @__PURE__ */ (0, B.jsx)("li", { children: e.label }, e.month)) }) : /* @__PURE__ */ (0, B.jsx)("span", { children: "无有效日期账期" })]
					}),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-dialog-actions",
						children: [/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button si-btn",
							disabled: u,
							onClick: () => x(!1),
							children: "取消"
						}), /* @__PURE__ */ (0, B.jsxs)("button", {
							type: "button",
							className: "primary-button si-btn",
							disabled: u || !Se,
							onClick: Ce,
							children: [u ? /* @__PURE__ */ (0, B.jsx)(Ve, {
								size: 15,
								className: "si-spin"
							}) : /* @__PURE__ */ (0, B.jsx)(ye, { size: 15 }), /* @__PURE__ */ (0, B.jsx)("span", { children: u ? "正在入账..." : "确认入账并更新复盘" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("dialog", {
				ref: O,
				className: "si-dialog",
				"aria-labelledby": "si-regen-dialog-title",
				onCancel: (e) => {
					e.preventDefault(), C(!1);
				},
				children: [
					/* @__PURE__ */ (0, B.jsx)("h3", {
						id: "si-regen-dialog-title",
						children: "重新生成核对清单"
					}),
					/* @__PURE__ */ (0, B.jsxs)("p", { children: [
						"当前存在 ",
						t.rows.length,
						" 条尚未确认的核对记录。重新生成将替换现有未确认清单与行内修改，已保存的导入历史不受影响。"
					] }),
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "si-dialog-actions",
						children: [/* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "secondary-button si-btn",
							onClick: () => C(!1),
							children: "取消"
						}), /* @__PURE__ */ (0, B.jsx)("button", {
							type: "button",
							className: "primary-button si-btn",
							onClick: () => {
								C(!1), j();
							},
							children: "确认重新生成"
						})]
					})
				]
			})
		]
	});
}
//#endregion
//#region app/finance-save-model.ts
var ga = "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份";
function _a(e) {
	let t = { ...e };
	return delete t._localSave, t;
}
function va(e) {
	return e._localSave?.cloudPending === !0;
}
function ya(e, t, n, r = !1, i = (/* @__PURE__ */ new Date()).toISOString(), a) {
	let o = e.getItem(t), s = null;
	try {
		s = o ? JSON.parse(o) : null;
	} catch {}
	if (a !== void 0 && JSON.stringify(s ? _a(s) : null) !== a) throw Error(ga);
	let c = _a(n), l = !s || JSON.stringify(_a(s)) !== JSON.stringify(c), u = {
		updatedAt: l ? i : s?._localSave?.updatedAt ?? i,
		cloudPending: !r && (l || !!(s && va(s)))
	};
	return e.setItem(t, JSON.stringify({
		...c,
		_localSave: u
	})), u;
}
function ba(e, t, n) {
	let r = e.getItem(t);
	if (!r) return !1;
	let i = JSON.parse(r);
	return JSON.stringify(_a(i)) === JSON.stringify(_a(n)) ? (ya(e, t, i, !0), !0) : !1;
}
function xa(e) {
	return JSON.stringify({
		data: _a(e.data),
		snapshots: e.snapshots,
		monthlyArchives: e.monthlyArchives
	});
}
function Sa(e, t) {
	let n = new Date(e.exportedAt).toISOString().replace(/[:.]/g, "-"), { version: r, exportedAt: i, data: a, snapshots: o, monthlyArchives: s } = e, c = a, l = (e) => Array.isArray(c[e]) ? c[e].length : 0, u = c.statementImports, d = {
		ledgerMonths: l("monthlyRecords"),
		datedEntries: l("datedEntries"),
		reviews: l("financeReviews"),
		updates: l("reviewUpdates"),
		weeklyNotes: c.weeklyNotes && typeof c.weeklyNotes == "object" ? Object.keys(c.weeklyNotes).length : 0,
		snapshots: o.length,
		monthlyArchives: s.length,
		...u ? {
			statementImportBatches: u.batches?.length ?? 0,
			statementPendingRows: u.rows?.length ?? 0,
			statementPendingSheets: u.sheets?.length ?? 0
		} : {}
	};
	return {
		name: `personal-finance-full-${n}-${t}.json`,
		content: JSON.stringify({
			version: r,
			exportedAt: i,
			data: a,
			snapshots: o,
			monthlyArchives: s,
			backupSummary: d
		}, null, 2),
		summary: d
	};
}
function Ca(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t.get(n.monthId);
		(!e || n.savedAt > e.savedAt) && t.set(n.monthId, n);
	}
	return [...t.values()];
}
//#endregion
//#region app/salary-model.ts
var wa = 13e3, Ta = "2026-10";
function Ea(e, t, n) {
	return e.map((e) => e.id >= n ? {
		...e,
		salary: t
	} : e);
}
function Da(e, t, n) {
	return n === 1 ? {
		salary: t,
		records: e
	} : {
		salary: wa,
		records: Ea(e, wa, Ta)
	};
}
//#endregion
//#region app/page.tsx
var Y = [
	"#4263d5",
	"#098968",
	"#c58a28",
	"#8a64c5",
	"#d44e52",
	"#4598ae",
	"#248a82",
	"#ac6b9a"
], Oa = [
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
], ka = [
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
function Aa(e = {}) {
	return ka.map((t) => ({
		...t,
		actual: e[t.id] ?? 0
	}));
}
var ja = [
	{
		id: "2026-06",
		label: "2026年6月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: ka.map((e) => ({ ...e }))
	},
	{
		id: "2026-07",
		label: "2026年7月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: Aa()
	},
	{
		id: "2026-08",
		label: "2026年8月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: Aa()
	},
	{
		id: "2026-09",
		label: "2026年9月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: Aa()
	},
	{
		id: "2026-10",
		label: "2026年10月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: Aa()
	},
	{
		id: "2026-11",
		label: "2026年11月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: Aa()
	},
	{
		id: "2026-12",
		label: "2026年12月",
		salary: wa,
		payday: 10,
		stockIncome: 0,
		otherIncome: 0,
		budgets: Aa()
	}
], Ma = [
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
], Na = [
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
], Pa = [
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
], Fa = [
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
], Ia = [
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
], La = [
	"应急",
	"旅行",
	"搬家",
	"分期",
	"投资",
	"家庭",
	"其他"
], Ra = [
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
], za = [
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
], Ba = [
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
], Va = "2026-06", Ha = "personal-finance-management-data-v2", Ua = "personal-finance-management-snapshots-v1", Wa = "personal-finance-management-monthly-archives-v1", Ga = "personal-finance-management-cloud-sync-v1", Ka = "personal-finance-management-cloud-passphrase-v1", qa = "personal-finance-management-sync.json", Ja = [
	{
		id: "statementImport",
		title: "每周流水导入",
		desc: "账户流水核对与本地导入记录"
	},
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
		title: "备份与云同步",
		desc: "完整备份、历史版本与加密同步"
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
function X(e) {
	return new Intl.NumberFormat("zh-CN", {
		style: "currency",
		currency: "CNY",
		maximumFractionDigits: 0
	}).format(Number.isFinite(e) ? e : 0);
}
function Ya(e, t = 0, n = 100) {
	return Math.min(n, Math.max(t, Number.isFinite(e) ? e : t));
}
function Xa(e) {
	let t = Number(e);
	return Number.isFinite(t) ? t : 0;
}
function Za(e) {
	return `${Ya(e * 100).toFixed(0)}%`;
}
function Qa(e) {
	return Number.isFinite(e) ? `${(e * 100).toFixed(1)}%` : "0.0%";
}
function $a(e) {
	return e.replace("2026年", "").replace("月", "月");
}
function eo(e, t) {
	let [n, r] = e.split("-"), i = Number(n), a = Number(r);
	if (!Number.isFinite(i) || !Number.isFinite(a)) return e;
	let o = new Date(Date.UTC(i, a - 1 + t, 1));
	return `${o.getUTCFullYear()}-${String(o.getUTCMonth() + 1).padStart(2, "0")}`;
}
function to(e) {
	let [t, n] = e.split("-"), r = Number(t), i = Number(n);
	return !Number.isFinite(r) || !Number.isFinite(i) ? e : `${r}年${i}月`;
}
function Z(e) {
	return e.salary + Math.max(e.stockIncome, 0) + e.otherIncome;
}
function no(e) {
	return e.budgets.reduce((e, t) => e + t.actual, 0);
}
function ro(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase();
	return t.includes("余额宝") && t.includes("8514") || t.includes("a股") ? "aShare" : t.includes("中国银行") && t.includes("8292") || t.includes("美股") || t.includes("us stock") || t.includes("us-stock") ? "usShare" : null;
}
function io(e) {
	return ro(e) !== null;
}
function ao(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase();
	return !io(e) && (t.includes("旅游") || t.includes("旅行"));
}
function oo(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase();
	return !io(e) && (t.includes("学习") || t.includes("教育") || t.includes("成长"));
}
function so(e) {
	if (io(e)) return "投资待投金";
	let t = `${e.name} ${e.type} ${e.purpose}`;
	return /应急|紧急/.test(t) ? "应急储备" : ao(e) ? "旅游专项" : oo(e) ? "学习专项" : /伴侣|情侣|共同|父母|家用|家庭/.test(t) ? "家庭专项" : null;
}
function co(e) {
	let t = `${e.name} ${e.type} ${e.purpose}`.toLowerCase().replace(/\s+/g, ""), n = e.id === "icbc2616" || t.includes("工行2616"), r = t.includes("微信") || t.includes("现金"), i = t.includes("银行卡") || t.includes("银行") || t.includes("工行"), a = t.includes("余额宝");
	return !n && !r && (i || a);
}
function lo(e) {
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
		let e = er(n);
		e === "travel" ? (t.travelCurrent += n.current, t.travelMonthly += n.monthly, t.travelActualMonthly += n.actualMonthly, t.hasTravel = !0) : e === "learning" ? (t.learningCurrent += n.current, t.learningMonthly += n.monthly, t.learningActualMonthly += n.actualMonthly, t.hasLearning = !0) : e === "parent" ? (t.parentCurrent += n.current, t.parentMonthly += n.monthly, t.parentActualMonthly += n.actualMonthly, t.hasParent = !0) : e === "partner" ? (t.partnerCurrent += n.current, t.partnerMonthly += n.monthly, t.partnerActualMonthly += n.actualMonthly, t.hasPartner = !0) : e === "emergency" ? (t.emergencyCurrent += n.current, t.emergencyMonthly += n.monthly, t.emergencyActualMonthly += n.actualMonthly, t.hasEmergency = !0) : e === "other" && (t.otherCurrent += n.current, t.otherMonthly += n.monthly, t.otherActualMonthly += n.actualMonthly);
	}
	return t;
}
function uo(e, t) {
	let n = e.find((e) => er(e) === "emergency")?.id, r = t.rows.find((e) => e.id === "emergency")?.[t.mode] ?? 0;
	return e.map((e) => er(e) === "emergency" ? {
		...e,
		monthly: e.id === n ? r : 0
	} : e);
}
function fo(e) {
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
			...n.parentReviewAmounts === void 0 ? {} : { parentReviewAmounts: ar(n.parentReviewAmounts) }
		};
	}).filter((e) => e !== null), n = t.length ? t : Ia, r = n.some((e) => er(e) === "parent") ? n : (() => {
		let e = Ia.find((e) => e.id === "parent-saving");
		return e ? [...n, e] : n;
	})();
	if (r.some((e) => er(e) === "partner")) return r;
	let i = Ia.find((e) => e.id === "partner");
	return i ? [...r, i] : r;
}
function po(e) {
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
function mo(e) {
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
function ho(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e, r = La.includes(n.kind) ? n.kind : "其他";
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
function go(e) {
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
function _o(e) {
	return Array.isArray(e) ? e.map((e, t) => {
		if (!e || typeof e != "object") return null;
		let n = e, r = typeof n.monthId == "string" && n.monthId ? n.monthId : "";
		return r ? {
			id: typeof n.id == "string" && n.id ? n.id : `${r}-${t}`,
			monthId: r,
			label: typeof n.label == "string" && n.label ? n.label : to(r),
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
			accounts: go(n.accounts)
		} : null;
	}).filter((e) => e !== null).sort((e, t) => t.monthId.localeCompare(e.monthId) || t.savedAt.localeCompare(e.savedAt)) : [];
}
function vo(e) {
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
function yo(e) {
	return Na.map((t) => ({
		...t,
		amount: t.id === "house-debt" ? e.houseDebt ?? 0 : t.id === "car-debt" ? e.carDebt ?? 0 : e.otherDebt ?? 0
	}));
}
function bo(e, t) {
	let [n, r] = e.split("-"), [i, a] = t.split("-"), o = Number(n), s = Number(r), c = Number(i), l = Number(a);
	return [
		o,
		s,
		c,
		l
	].every(Number.isFinite) ? Math.max(1, (c - o) * 12 + l - s + 1) : 1;
}
function xo(e) {
	return new Date(e).toLocaleString("zh-CN", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function So(e) {
	return e > 0 ? `+${X(e)}` : e < 0 ? `-${X(Math.abs(e))}` : X(0);
}
function Co(e) {
	return e > 0 ? "positive" : e < 0 ? "negative" : "calculated-cell";
}
function wo(e) {
	return [...e].sort((e, t) => e.monthId.localeCompare(t.monthId) || e.savedAt.localeCompare(t.savedAt));
}
function To(e, t) {
	return wo(e).filter((e) => e.monthId < t).at(-1);
}
function Eo(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 1) t += String.fromCharCode(e[n]);
	return window.btoa(t);
}
function Do(e) {
	let t = window.atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e += 1) n[e] = t.charCodeAt(e);
	return n;
}
async function Oo(e, t, n) {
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
async function ko(e, t) {
	let n = window.crypto.getRandomValues(new Uint8Array(16)), r = window.crypto.getRandomValues(new Uint8Array(12)), i = 18e4, a = await Oo(t, n, i), o = new TextEncoder().encode(JSON.stringify(e)), s = await window.crypto.subtle.encrypt({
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
			salt: Eo(n)
		},
		cipher: {
			name: "AES-GCM",
			iv: Eo(r),
			data: Eo(new Uint8Array(s))
		}
	};
}
async function Ao(e, t) {
	if (e.app !== "personal-finance-management" || e.version !== 1) throw Error("invalid cloud backup");
	let n = await Oo(t, Do(e.kdf.salt), e.kdf.iterations), r = await window.crypto.subtle.decrypt({
		name: "AES-GCM",
		iv: Do(e.cipher.iv)
	}, n, Do(e.cipher.data));
	return JSON.parse(new TextDecoder().decode(r));
}
async function jo(e, t, n = {}) {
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
async function Mo({ backup: e, gistId: t, passphrase: n, token: r }) {
	let i = await ko(e, n), a = {
		description: "Personal Finance Management encrypted sync data",
		public: !1,
		files: { [qa]: { content: JSON.stringify(i, null, 2) } }
	};
	return t.trim() ? jo(`/gists/${t.trim()}`, r, {
		method: "PATCH",
		body: JSON.stringify({ files: a.files })
	}) : jo("/gists", r, {
		method: "POST",
		body: JSON.stringify(a)
	});
}
async function No(e, t, n) {
	let r = await jo(`/gists/${e.trim()}`, t), i = r.files?.[qa] ?? Object.values(r.files ?? {})[0];
	if (!i?.content) throw Error("cloud sync file not found");
	return Ao(JSON.parse(i.content), n);
}
function Po({ label: e, value: t, onChange: n, step: r = 100, disabled: i = !1 }) {
	return /* @__PURE__ */ (0, B.jsxs)("label", {
		className: "field",
		children: [/* @__PURE__ */ (0, B.jsx)("span", { children: e }), /* @__PURE__ */ (0, B.jsx)("input", {
			disabled: i,
			inputMode: "decimal",
			min: "0",
			step: r,
			type: "number",
			value: Number.isFinite(t) ? t : 0,
			onChange: (e) => n(Xa(e.target.value))
		})]
	});
}
function Fo() {
	let e = An(), [t, n] = (0, D.useState)(wt), [r, i] = (0, D.useState)([]), [a, o] = (0, D.useState)({}), [s, c] = (0, D.useState)([]), [l, u] = (0, D.useState)(), [d, f] = (0, D.useState)([]), [p, m] = (0, D.useState)(ki), [h, g] = (0, D.useState)(gt), [_, v] = (0, D.useState)([]), [y, b] = (0, D.useState)({ id: "overview" }), [x, S] = (0, D.useState)("月"), [C, w] = (0, D.useState)("2026-06"), [T, E] = (0, D.useState)(ja), [O, ee] = (0, D.useState)(Oa), [te, k] = (0, D.useState)(Ma), [A, ne] = (0, D.useState)(7.25), [re, ie] = (0, D.useState)(.93), [j, ae] = (0, D.useState)(2250), [oe, se] = (0, D.useState)(1500), [ce, N] = (0, D.useState)(0), [le, ue] = (0, D.useState)(3e3), [de, fe] = (0, D.useState)(500), [pe, me] = (0, D.useState)(2e3), he = t.emergencyTargetMonths, ge = t.emergencyMonthlyNeed, _e = (e) => n((t) => Dt({
		...t,
		emergencyTargetMonths: e
	})), ve = (e) => n((t) => Dt({
		...t,
		emergencyMonthlyNeed: e
	})), [ye, be] = (0, D.useState)(Pa), [xe, P] = (0, D.useState)(Na), [Se, Ce] = (0, D.useState)(Fa), we = (0, D.useMemo)(() => Se.map((t) => Kt(t, e)), [Se, e]), [Te, Ee] = (0, D.useState)(Ia), De = nr(uo(Te, t), O), [Oe, ke] = (0, D.useState)(Ra), [Ae, je] = (0, D.useState)(za), [Me, Ne] = (0, D.useState)([]), [Pe, Fe] = (0, D.useState)([]), [Le, Re] = (0, D.useState)([]), [ze, Be] = (0, D.useState)([]), [F, Ve] = (0, D.useState)({
		gistId: "",
		token: "",
		autoSync: !1,
		rememberPassphrase: !1
	}), [He, I] = (0, D.useState)(""), [L, Ue] = (0, D.useState)("未连接云同步"), [We, Ge] = (0, D.useState)(!1), [Ke, qe] = (0, D.useState)(!1), [Je, R] = (0, D.useState)("正在读取本地数据…"), [Ye, Xe] = (0, D.useState)(""), [Ze, Qe] = (0, D.useState)("报告随数据自动更新"), [z, $e] = (0, D.useState)(!1), et = (0, D.useRef)(null), tt = (0, D.useRef)(!1), nt = (0, D.useRef)(!1), rt = (0, D.useRef)(""), it = (0, D.useRef)(void 0), ot = (0, D.useRef)(null);
	function st() {
		return {
			...p.sheets.length || p.rows.length || p.batches.length ? { statementImports: p } : {},
			salarySettingsVersion: 1,
			annualBudgetPlan: t,
			financeReviews: r,
			weeklyNotes: a,
			reviewUpdates: s,
			dashboardAsOf: l,
			datedEntries: d,
			monthlyCashPlan: h,
			period: x,
			selectedMonth: C,
			monthlyRecords: T,
			accounts: O,
			holdings: te,
			fxUsd: A,
			fxHkd: re,
			aSharePlan: j,
			usSharePlan: oe,
			hkSharePlan: ce,
			travelSaving: le,
			learningSaving: de,
			emergencyFund: pe,
			emergencyMonths: he,
			emergencyMonthlyNeed: ge,
			balanceAssets: ye,
			liabilities: xe,
			reminders: we,
			goals: nr(uo(Te, t), O),
			fundBuckets: Oe,
			futureCapabilities: Ae,
			cashflowHiddenBuiltinIds: Me,
			cashflowCustomItems: Pe
		};
	}
	function ct(e = st(), t = !1) {
		let n = ya(window.localStorage, Ha, e, t, void 0, it.current);
		return it.current = JSON.stringify(_a(e)), n;
	}
	function lt(e = {}) {
		return {
			version: 1,
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			data: e.data ?? st(),
			snapshots: e.snapshots ?? Le,
			monthlyArchives: e.monthlyArchives ?? ze
		};
	}
	function ut(e, t = He) {
		Ve(e), window.localStorage.setItem(Ga, JSON.stringify(e)), e.rememberPassphrase ? t.trim() && window.localStorage.setItem(Ka, t) : window.localStorage.removeItem(Ka);
	}
	function dt(e) {
		let t = Tr(e.reviewUpdates), r = e.financeReviews === void 0 ? void 0 : mn(e.financeReviews), a = hi(e.weeklyNotes), s = Pn(e.datedEntries), l = Wi(e.statementImports), d = Dt(e.annualBudgetPlan), p = Da(Array.isArray(e.monthlyRecords) ? e.monthlyRecords : ja, d.salary, e.salarySettingsVersion);
		c(t), u(e.dashboardAsOf), n({
			...d,
			salary: p.salary
		}), r && i(r), o(a), g({
			...vt(e.monthlyCashPlan),
			income: p.salary
		}), e.period && S(e.period), e.selectedMonth && w(e.selectedMonth), E(Rn(p.records, e.monthlyRecords ?? ja, s)), f(s), m(l), Array.isArray(e.accounts) && ee(e.accounts), Array.isArray(e.holdings) && k(e.holdings), typeof e.fxUsd == "number" && ne(e.fxUsd), typeof e.fxHkd == "number" && ie(e.fxHkd), typeof e.aSharePlan == "number" && ae(e.aSharePlan), typeof e.usSharePlan == "number" && se(e.usSharePlan), typeof e.hkSharePlan == "number" && N(e.hkSharePlan), typeof e.travelSaving == "number" && ue(e.travelSaving), typeof e.learningSaving == "number" && fe(e.learningSaving), typeof e.emergencyFund == "number" && me(e.emergencyFund);
		let h = mo(e.balanceAssets);
		Array.isArray(e.balanceAssets) && be(h);
		let _ = po(e.liabilities);
		Array.isArray(e.liabilities) ? P(_) : (typeof e.houseDebt == "number" || typeof e.carDebt == "number" || typeof e.otherDebt == "number") && P(yo(e)), Array.isArray(e.reminders) && Ce(e.reminders), Array.isArray(e.goals) && Ee(fo(e.goals)), Array.isArray(e.fundBuckets) && ke(ho(e.fundBuckets)), Array.isArray(e.futureCapabilities) && je(e.futureCapabilities), Array.isArray(e.cashflowHiddenBuiltinIds) && Ne(e.cashflowHiddenBuiltinIds.filter((e) => Ba.includes(e))), Array.isArray(e.cashflowCustomItems) && Fe(e.cashflowCustomItems);
	}
	(0, D.useEffect)(() => {
		let e = !1, t = window.setTimeout(() => {
			(async () => {
				let t = !1, n = !1, r = vo(null), i = "";
				try {
					let e = window.localStorage.getItem(Ha), a = window.localStorage.getItem(Ua), o = window.localStorage.getItem(Wa), s = window.localStorage.getItem(Ga);
					if (i = window.localStorage.getItem(Ka) ?? "", e) {
						let r = JSON.parse(e);
						it.current = JSON.stringify(_a(r)), dt(r), t = !0, n = va(r);
					}
					if (a) {
						let e = JSON.parse(a);
						Array.isArray(e) && Re(e);
					}
					o && Be(_o(JSON.parse(o))), s && (r = vo(JSON.parse(s)), Ve(r), r.rememberPassphrase && i && I(i), Ue(r.gistId ? "已读取云同步配置，准备连接云端" : "未连接云同步"));
				} catch {
					R("本地数据读取失败，原数据已保留；已暂停自动保存，请先恢复有效备份后刷新。");
					return;
				}
				let a = r.gistId.trim() && r.token.trim() && r.rememberPassphrase && !!i.trim();
				if (nt.current = n && !!r.gistId.trim(), a && n) nt.current = !0, R("已恢复本机修改，尚未同步云端"), Ue("本机有未同步修改，已保留；请保存到云端，或核对后手动拉取。");
				else if (a) {
					tt.current = !0, Ge(!0), Ue("正在打开时自动拉取云端数据…");
					try {
						let t = await No(r.gistId, r.token, i);
						if (e) return;
						W(t);
						let n = (/* @__PURE__ */ new Date()).toISOString();
						ut({
							...r,
							lastPulledAt: n
						}, i), R("已从云端自动恢复最新数据"), Ue(`云端数据已自动拉取 · ${xo(n)}`);
					} catch {
						nt.current = !0, e || (R(t ? "已恢复本机数据，云端自动拉取失败" : "已启用自动保存，云端自动拉取失败"), Ue("打开时自动拉取失败，请检查同步密码、Token 和 Gist ID。"));
					} finally {
						tt.current = !1, e || Ge(!1);
					}
				} else R(t ? "已恢复上次保存的数据" : "已启用自动保存"), t || ct(st(), !0);
				e || $e(!0);
			})();
		}, 0);
		return () => {
			e = !0, window.clearTimeout(t);
		};
	}, []);
	let ft = (0, D.useEffectEvent)(() => {
		if (!z || nt.current || tt.current || !F.autoSync || !F.gistId.trim() || !F.token.trim() || !He.trim()) return;
		let e = lt();
		xa(e) !== rt.current && zt(!0, e);
	}), _t = (0, D.useEffectEvent)(() => {
		if (z) try {
			ct(), R(`本机已自动保存 · ${(/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			})}`);
		} catch (e) {
			R(e instanceof Error && e.message === "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份" ? ga : "本机保存失败，请立即导出备份");
		}
	});
	(0, D.useEffect)(() => {
		if (!z) return;
		let e = window.setInterval(() => {
			_t(), ft();
		}, 3e4), t = () => _t(), n = () => {
			document.visibilityState === "hidden" && _t();
		};
		return window.addEventListener("pagehide", t), document.addEventListener("visibilitychange", n), () => {
			window.clearInterval(e), window.removeEventListener("pagehide", t), document.removeEventListener("visibilitychange", n);
		};
	}, [z]), (0, D.useEffect)(() => {
		if (!z) return;
		let e = window.setTimeout(() => {
			_t(), et.current && window.clearTimeout(et.current), et.current = window.setTimeout(() => ft(), 3500);
		}, 300);
		return () => {
			window.clearTimeout(e), et.current && window.clearTimeout(et.current);
		};
	}, [
		z,
		t,
		r,
		a,
		s,
		l,
		d,
		p,
		h,
		x,
		C,
		T,
		O,
		te,
		A,
		re,
		j,
		oe,
		ce,
		le,
		de,
		pe,
		he,
		ge,
		ye,
		xe,
		we,
		Te,
		Oe,
		Ae,
		Me,
		Pe,
		F.autoSync,
		F.gistId,
		F.token,
		He
	]);
	async function bt() {
		if (!(!z || tt.current)) try {
			let e = lt();
			ct(e.data), R(`本机已保存 · ${xo((/* @__PURE__ */ new Date()).toISOString())}`), F.token.trim() && He.trim() ? R(await zt(!1, e) ? "当前数据已保存到本机和云端" : "本机已保存，云端未更新") : Ue("未连接云同步，仅保存到本机");
		} catch (e) {
			R(e instanceof Error && e.message === "其他页面已更新数据，本页暂停保存；刷新前请先导出本页备份" ? ga : "保存失败，请立即导出备份；本次修改尚未确认保存");
		}
	}
	async function xt() {
		let e = {
			id: `${Date.now()}`,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			data: st()
		}, t = [e, ...Le];
		try {
			ct(e.data), window.localStorage.setItem(Ua, JSON.stringify(t));
		} catch {
			R("新快照未保存，已有历史未裁剪。请下载本地完整备份并检查浏览器存储空间。");
			return;
		}
		Re(t), qe(!0), R("历史版本已保存，正在同步云端…"), R(await zt(!1, lt({
			data: e.data,
			snapshots: t
		})) ? "完整版本已保存并上传云端" : "完整版本已保存到本机，云端未更新");
	}
	function V(e) {
		window.confirm(`确定恢复 ${xo(e.createdAt)} 的版本吗？当前数据会被该版本覆盖。`) && (dt(e.data), ct(e.data), R("历史版本已恢复并自动保存"));
	}
	function Tt(e) {
		let t = Le.filter((t) => t.id !== e);
		Re(t), window.localStorage.setItem(Ua, JSON.stringify(t));
	}
	function Et() {
		Ot();
	}
	function Ot(e) {
		if (!(!z || We)) try {
			let t = Sa(lt(e ? { data: e } : {}), window.crypto.randomUUID().slice(0, 8)), n = URL.createObjectURL(new Blob([t.content], { type: "application/json" })), r = document.createElement("a");
			r.href = n, r.download = t.name, document.body.appendChild(r);
			try {
				r.click();
			} finally {
				r.remove(), window.setTimeout(() => URL.revokeObjectURL(n), 1e3);
			}
			let i = t.summary, a = `已发起本地完整备份下载：${t.name}。${i.ledgerMonths} 个月账本、${i.datedEntries} 笔日期明细、${i.reviews} 期复盘、${i.updates} 次更新前后记录、${i.weeklyNotes} 条独立周说明、${i.snapshots} 个历史快照、${i.monthlyArchives} 条月度存档、${i.statementImportBatches ?? 0} 批流水导入历史及全部待核对流水。包含当前仍保留的全部历史，不含未提交的复盘输入；本次导出未上传云端。`;
			R(a), Xe(a);
		} catch {
			let e = "本地备份未能生成，请重试。账本与云端数据未因本次导出而修改。";
			R(e), Xe(e);
		}
	}
	function kt(e, t) {
		let n = {
			...st(),
			...e[t],
			reviewUpdates: s,
			statementImports: p
		}, r = URL.createObjectURL(new Blob([JSON.stringify(lt({ data: n }), null, 2)], { type: "application/json" })), i = document.createElement("a");
		i.href = r, i.download = `finance-${e.asOf}-${t}-${e.id.replace(/[^a-zA-Z0-9-]/g, "_")}.json`, i.click(), window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
	}
	async function H(e) {
		try {
			let t = JSON.parse(await e.text());
			if (!t.data || !Array.isArray(t.data.accounts) || !Array.isArray(t.data.monthlyRecords)) throw Error("invalid backup");
			if (dt(t.data), ct(t.data), Array.isArray(t.snapshots)) {
				let e = t.snapshots;
				Re(e), window.localStorage.setItem(Ua, JSON.stringify(e));
			}
			if (Array.isArray(t.monthlyArchives)) {
				let e = _o(t.monthlyArchives);
				Be(e), window.localStorage.setItem(Wa, JSON.stringify(e));
			}
			R("备份已导入并自动保存");
		} catch {
			window.alert("无法导入：请选择由本网页导出的 JSON 备份文件。");
		} finally {
			ot.current && (ot.current.value = "");
		}
	}
	function Mt(e) {
		ut({
			...F,
			...e
		});
	}
	function Ft(e) {
		I(e), F.rememberPassphrase && (e.trim() ? window.localStorage.setItem(Ka, e) : window.localStorage.removeItem(Ka));
	}
	function Lt() {
		ut({
			gistId: "",
			token: "",
			autoSync: !1,
			rememberPassphrase: !1
		}), I(""), Ue("已断开云同步配置");
	}
	function W(e) {
		dt(e.data);
		let t = Array.isArray(e.snapshots) ? e.snapshots : [], n = _o(e.monthlyArchives);
		Re(t), Be(n), ct(e.data, !0), window.localStorage.setItem(Ua, JSON.stringify(t)), window.localStorage.setItem(Wa, JSON.stringify(n)), rt.current = xa(e), nt.current = !1;
	}
	async function zt(e = !1, t = lt()) {
		if (!z || tt.current) return !1;
		let n = t.data.statementImports;
		if (n?.sheets.length || n?.rows.length) return Ue("流水待核对，云同步已暂停。请先完成核对或移除待导入流水。"), !1;
		if (!F.token.trim()) return e || (Dr("cloudSync"), window.alert("请先填写 GitHub Token。")), !1;
		if (!He.trim()) return e || (Dr("cloudSync"), window.alert("请先填写同步密码。这个密码用于加密云端数据。")), !1;
		tt.current = !0, Ge(!0), e || Ue("正在加密并上传到 GitHub Gist…");
		try {
			ct(t.data);
			let n = await Mo({
				backup: {
					...t,
					snapshots: t.snapshots.map((e) => {
						let t = e.data.statementImports;
						return !t?.sheets.length && !t?.rows.length ? e : {
							...e,
							data: {
								...e.data,
								statementImports: {
									...t,
									sheets: [],
									rows: []
								}
							}
						};
					})
				},
				gistId: F.gistId,
				passphrase: He,
				token: F.token
			}), r = (/* @__PURE__ */ new Date()).toISOString();
			ut({
				...F,
				gistId: n.id,
				lastPushedAt: r
			}), rt.current = xa(t), nt.current = !1;
			let i = ba(window.localStorage, Ha, t.data);
			return Ue(i ? `${e ? "已自动云同步" : "云端保存完成"} · ${xo(r)}` : "上一版已上传，最新本机修改待同步"), i;
		} catch (t) {
			return Ue("云端保存失败，请检查 Token、Gist ID 和网络。"), e || window.alert(t instanceof Error ? t.message : "云端保存失败"), !1;
		} finally {
			tt.current = !1, Ge(!1);
		}
	}
	async function Bt() {
		if (!tt.current) {
			if (!F.gistId.trim()) {
				window.alert("请先填写 Gist ID，或先上传一次创建云端存档。");
				return;
			}
			if (!F.token.trim()) {
				window.alert("请先填写 GitHub Token。");
				return;
			}
			if (!He.trim()) {
				window.alert("请先填写同步密码。");
				return;
			}
			if (window.confirm("确定从云端覆盖当前本机数据吗？建议覆盖前先导出备份。")) {
				tt.current = !0, Ge(!0), Ue("正在从 GitHub Gist 拉取并解密…");
				try {
					W(await No(F.gistId, F.token, He));
					let e = (/* @__PURE__ */ new Date()).toISOString();
					ut({
						...F,
						lastPulledAt: e
					}), R("已从云端恢复并自动保存到本机"), Ue(`云端数据已拉取 · ${xo(e)}`);
				} catch (e) {
					Ue("云端拉取失败，请检查同步密码、Token 和 Gist ID。"), window.alert(e instanceof Error ? e.message : "云端拉取失败");
				} finally {
					tt.current = !1, Ge(!1);
				}
			}
		}
	}
	let Vt = T.find((e) => e.id === C) ?? T[0], Ut = (0, D.useMemo)(() => Di(T, d, r, s), [
		T,
		d,
		r,
		s
	]), Wt = Ut.months.find((e) => e.id === Vt.id), Gt = Rt(Vt.id), qt = `${Gt.start} 至 ${Gt.end}`, Jt = Wt.salary, Yt = Wt.stockIncome, Xt = Wt.otherIncome, Zt = Vt.budgets, Qt = Wt.budgets, G = (e) => {
		let t = Rt(e);
		return yt(Oe, t.start, t.end);
	}, $t = G(Vt.id), en = (e) => Math.round((no(Ut.months.find((t) => t.id === e.id) ?? e) + G(e.id).total) * 100) / 100, tn = Jt + Math.max(Yt, 0) + Xt, nn = jt(t), rn = nn[t.mode], an = t.mode === "normal" ? "普通月" : "出差月", ln = At(t, Pe), un = O.filter((e) => e.includedInPersonal !== !1), q = !!l || s.some((e) => e.published && e.module === "accounts"), dn = It(un.map((e) => ({
		...e,
		reserve: so(e)
	})), Oe), fn = un.filter((e) => so(e) === "应急储备"), J = (() => {
		let e = un.reduce((e, t) => e + t.balance, 0), n = un.filter(co), r = n.reduce((e, t) => e + t.balance, 0), i = un.filter((e) => ro(e) === "aShare").reduce((e, t) => e + t.balance, 0), a = un.filter((e) => ro(e) === "usShare").reduce((e, t) => e + t.balance, 0), o = i + a, s = un.filter(ao).reduce((e, t) => e + t.balance, 0), c = un.filter(oo).reduce((e, t) => e + t.balance, 0), l = s + c, u = lo(De), d = un.some(ao) || q ? s : u.hasTravel ? u.travelCurrent : le, f = un.some(oo) || q ? c : u.hasLearning ? u.learningCurrent : de, p = fn.length ? fn.reduce((e, t) => e + t.balance, 0) : q ? 0 : u.hasEmergency ? u.emergencyCurrent : pe, m = u.parentCurrent, h = u.partnerCurrent, g = q ? 0 : u.otherCurrent, _ = h, v = d + f + g, y = q ? 0 : Math.max(0, v - l), b = e - o - l - (fn.length ? p : 0), x = un.filter((e) => e.liquid).reduce((e, t) => e + t.balance, 0), S = en(Vt), C = vi(tn, S, t), w = Zt.reduce((e, t) => e + t.plan, 0), T = C.remaining, E = Qt.filter((e) => e.fixed).reduce((e, t) => e + t.actual, 0), D = Zt.filter((e) => e.required).reduce((e, t) => e + t.plan, 0), O = Ht({
			holdings: te,
			fxUsd: A,
			fxHkd: re
		}), ee = te.reduce((e, t) => e + Io(t.cost, t.currency, A, re), 0), k = te.filter((e) => e.market === "A股").reduce((e, t) => e + Io(t.value, t.currency, A, re), 0), ne = te.filter((e) => e.market === "美股").reduce((e, t) => e + Io(t.value, t.currency, A, re), 0), ie = te.filter((e) => e.market === "港股").reduce((e, t) => e + Io(t.value, t.currency, A, re), 0), M = ye.reduce((e, t) => e + t.amount, 0), ae = xe.reduce((e, t) => e + t.amount, 0), se = e + O + y + (fn.length ? 0 : p) + M, N = Pe.filter((e) => e.direction === "outflow").reduce((e, t) => e + t.amount, 0), ue = (e, t) => Me.includes(e) ? 0 : t, fe = ue("spendingPlan", w), me = u.hasTravel ? u.travelActualMonthly : le, _e = u.hasLearning ? u.learningActualMonthly : de, ve = u.hasParent ? u.parentActualMonthly : 0, be = u.hasPartner ? u.partnerActualMonthly : 0, P = u.hasEmergency ? u.emergencyActualMonthly : 0, Se = u.hasTravel ? u.travelMonthly : le, Ce = u.hasLearning ? u.learningMonthly : de, we = u.hasParent ? u.parentMonthly : 0, Te = u.hasPartner ? u.partnerMonthly : 0, Ee = t.rows.find((e) => e.id === "emergency")?.[t.mode] ?? 0, Oe = ue("travelSaving", me), ke = ue("learningSaving", _e), Ae = ue("parentSaving", ve), je = ue("partnerSaving", be), Ne = ue("emergencyFund", P), Fe = ue("aSharePlan", j) + ue("usSharePlan", oe) + ue("hkSharePlan", ce), Ie = Oe + ke + Ae + je + Ne + Fe + N, Le = C.surplus, Re = tn ? E / tn : 0, ze = tn ? C.reserved / tn : 0, Be = Math.max(0, ge), F = Be * he, Ve = Be ? p / Be : 0, He = se ? ae / se : 0, I = Si(tn, Le, C.reserved, Ve, he, He, O, ee), L = I.score;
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
			budgetUsage: C,
			spendingPlan: w,
			budgetRemaining: T,
			fixedSpending: E,
			requiredSpending: D,
			investmentValue: O,
			investmentCost: ee,
			investmentPnL: O - ee,
			aShareValue: k,
			usShareValue: ne,
			hkShareValue: ie,
			manualAssetTotal: M,
			cashflowSpendingPlan: fe,
			travelAllocation: Oe,
			learningAllocation: ke,
			parentAllocation: Ae,
			partnerAllocation: je,
			emergencyAllocation: Ne,
			investmentSavingAllocation: Fe,
			customOutflow: N,
			travelAllocationSource: me,
			learningAllocationSource: _e,
			parentAllocationSource: ve,
			partnerAllocationSource: be,
			emergencyAllocationSource: P,
			travelExpectedSource: Se,
			learningExpectedSource: Ce,
			parentExpectedSource: we,
			partnerExpectedSource: Te,
			emergencyExpectedSource: Ee,
			travelSavings: d,
			learningSavings: f,
			parentSavings: m,
			partnerSavings: h,
			familyFund: _,
			otherSavings: g,
			totalSavings: v,
			savingsOutsideAccounts: y,
			totalDebt: ae,
			totalAssets: se,
			netWorth: se - ae,
			assetOutflow: Ie,
			monthlySurplus: Le,
			fixedRatio: Re,
			savingsRate: ze,
			emergencyCoverage: Ve,
			currentEmergencyFund: p,
			debtRatio: He,
			score: L,
			health: I,
			emergencyMonthlyNeed: Be,
			emergencyTarget: F
		};
	})();
	function pn(e, t) {
		return {
			id: t,
			monthId: C,
			label: Vt.label,
			savedAt: e,
			income: tn,
			spending: J.spendingActual,
			allocation: J.budgetUsage.reserved,
			surplus: J.monthlySurplus,
			accountTotal: J.accountTotal,
			totalAssets: J.totalAssets,
			netWorth: J.netWorth,
			totalDebt: J.totalDebt,
			emergencyFund: J.currentEmergencyFund,
			savings: J.totalSavingsAccountTotal,
			accounts: O.map((e) => ({
				id: e.id,
				name: e.name,
				type: e.type,
				balance: e.balance,
				purpose: e.purpose,
				liquid: e.liquid
			}))
		};
	}
	async function hn() {
		let e = (/* @__PURE__ */ new Date()).toISOString(), t = _o([pn(e, `${C}-${e}`), ...ze]);
		try {
			ct(), window.localStorage.setItem(Wa, JSON.stringify(t));
		} catch {
			R("新月报未保存，已有存档未裁剪。请下载本地完整备份并检查浏览器存储空间。");
			return;
		}
		Be(t), v((e) => e.includes("monthlyArchive") ? e : [...e, "monthlyArchive"]), R(`${Vt.label} 月报已保存，正在同步云端…`), R(await zt(!1, lt({ monthlyArchives: t })) ? `${Vt.label} 月报已保存并上传云端` : `${Vt.label} 月报已保存到本机，云端未更新`);
	}
	function gn(e) {
		let t = ze.filter((t) => t.id !== e);
		Be(t), window.localStorage.setItem(Wa, JSON.stringify(t));
	}
	let _n = pn("current-preview", `current-${C}`), vn = ze.find((e) => e.monthId === C), yn = vn ?? _n, bn = To(ze, C), xn = wo(Ca(_o([_n, ...ze.filter((e) => e.monthId !== C)]))), Sn = (() => {
		let e = [], t = dn.available;
		for (let n = 0; n < 6; n += 1) {
			let r = eo(on().slice(0, 7), n + 1), { inflow: i, outflow: a } = ln;
			t += i - a, e.push({
				month: $a(to(r)),
				inflow: i,
				outflow: a,
				balance: t
			});
		}
		return e;
	})(), Cn = (() => {
		let e = on().slice(0, 7);
		return [...we.map((e) => ({
			date: e.date,
			item: e.name,
			inflow: e.kind === "定存" ? e.amount : 0,
			outflow: e.kind === "定存" ? 0 : e.amount,
			kind: e.kind
		})), {
			date: `${e}-${String(Math.min(Math.max(T.find((t) => t.id === e)?.payday ?? 10, 1), new Date(Number(e.slice(0, 4)), Number(e.slice(5)), 0).getDate())).padStart(2, "0")}`,
			item: "工资计划",
			inflow: t.salary,
			outflow: 0,
			kind: "收入"
		}].filter((e) => e.date >= on()).sort((e, t) => e.date.localeCompare(t.date));
	})(), wn = [
		...$t.rows.map((e) => ({
			date: e.actualDate,
			item: e.name,
			inflow: 0,
			outflow: e.current,
			kind: "已记账"
		})),
		...d.filter((e) => U(e.date) === C).map((e) => ({
			date: e.date,
			item: e.flow === "income" ? e.categoryId === "salary" ? "工资" : "其他收入" : T.find((t) => t.id === e.date.slice(0, 7))?.budgets.find((t) => t.id === e.categoryId)?.name ?? "支出",
			inflow: e.flow === "income" ? e.amount : 0,
			outflow: e.flow === "expense" ? e.amount : 0,
			kind: "已记账"
		})),
		...Ci(we, C, Gt)
	].sort((e, t) => e.date.localeCompare(t.date));
	function Tn(e, t) {
		ee((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function En() {
		let e = O.length + 1;
		ee((t) => [...t, {
			id: `account-${Date.now()}`,
			name: `新账户 ${e}`,
			type: "银行卡",
			balance: 0,
			purpose: "待填写用途",
			liquid: !0
		}]);
	}
	function Dn(e) {
		ee((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function On(e, t) {
		ee((n) => {
			let r = n.findIndex((t) => t.id === e), i = n.findIndex((e) => e.id === t);
			if (r < 0 || i < 0 || r === i) return n;
			let a = [...n], [o] = a.splice(r, 1);
			return a.splice(i, 0, o), a;
		});
	}
	function kn(e, t) {
		E((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function jn() {
		E((e) => {
			let n = [...e].sort((e, t) => e.id.localeCompare(t.id)), r = n[n.length - 1] ?? ja[0], [i, a] = r.id.split("-"), o = new Date(Number(i), Number(a) - 1, 1), s = new Date(o.getFullYear(), o.getMonth() + 1, 1), c = `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}`, l = `${s.getFullYear()}年${s.getMonth() + 1}月`, u = r.budgets.length > 0 ? r.budgets : ka, d = {
				id: c,
				label: l,
				salary: t.salary,
				payday: r.payday,
				stockIncome: 0,
				otherIncome: 0,
				budgets: Jn(u)
			};
			return w(c), [...e, d].sort((e, t) => e.id.localeCompare(t.id));
		});
	}
	function Mn(e) {
		if (d.some((t) => t.date.startsWith(e + "-"))) {
			window.alert("该月份有日期收支明细，请先处理明细，避免丢失已登记的收支。");
			return;
		}
		E((t) => {
			if (t.length <= 1) return t;
			let n = [...t].sort((e, t) => e.id.localeCompare(t.id)), r = n.findIndex((t) => t.id === e), i = n.filter((t) => t.id !== e);
			return e === C && w((i[Math.max(0, r - 1)] ?? i[0]).id), i;
		});
	}
	function Nn(e) {
		e.salary !== t.salary && (E((t) => Rn(Ea(t, e.salary, on().slice(0, 7)), t, d)), g((t) => ({
			...t,
			income: e.salary
		}))), n(e);
	}
	function Fn() {
		Fe((e) => [...e, {
			id: `cashflow-${Date.now()}`,
			name: `新增现金流 ${e.length + 1}`,
			amount: 0,
			direction: "outflow"
		}]);
	}
	function In(e, t) {
		Fe((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function zn(e) {
		Fe((t) => t.filter((t) => t.id !== e));
	}
	function Bn(e, t) {
		E((n) => n.map((n) => n.id === C ? {
			...n,
			budgets: n.budgets.map((n) => n.id === e ? {
				...n,
				...t
			} : n)
		} : n));
	}
	function Vn() {
		E((e) => e.map((e) => e.id === C ? {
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
	function Hn(e) {
		if (d.some((t) => t.flow === "expense" && t.categoryId === e && t.date.startsWith(C + "-"))) {
			window.alert("该分类有日期收支明细，请先修改明细分类或删除对应明细。");
			return;
		}
		E((t) => t.map((t) => t.id === C && t.budgets.length > 1 ? {
			...t,
			budgets: t.budgets.filter((t) => t.id !== e)
		} : t));
	}
	function Un() {
		E((e) => e.map((e) => e.id === C ? {
			...e,
			budgets: qn(e.budgets)
		} : e));
	}
	function Wn(e) {
		if (!z) throw Error("本地数据尚未载入，请稍后再试。");
		let t = Wi(e);
		if (JSON.stringify(t.batches) !== JSON.stringify(p.batches)) throw Error("历史导入记录不可通过待核对清单修改。");
		try {
			ct({
				...st(),
				statementImports: t
			});
		} catch (e) {
			throw e instanceof DOMException && e.name === "QuotaExceededError" ? Error("本地空间不足，待核对清单未保存。原账本与历史未改动，请先下载完整备份，并减少单批流水。") : e;
		}
		m(t);
	}
	function Kn() {
		if (!z) throw Error("本地数据尚未载入，请稍后再试。");
		let e = qi(st());
		try {
			ct(e);
		} catch (e) {
			throw e instanceof DOMException && e.name === "QuotaExceededError" ? Error("本地空间不足，本批未入账，原账本与历史完整保留。请先下载完整备份，再减少单批流水。") : e;
		}
		E(e.monthlyRecords), f(e.datedEntries ?? []), i(e.financeReviews ?? []), c(e.reviewUpdates ?? []), m(e.statementImports), Ot(e);
	}
	function Xn(e, t, n, r) {
		let i = Ln(T, d, e, t, n, r === "unassigned" ? void 0 : r);
		ct({
			...st(),
			monthlyRecords: i.records,
			datedEntries: i.entries
		}), E(i.records), f(i.entries);
	}
	function Zn(e) {
		let t = Ln(T, d, null, e);
		ct({
			...st(),
			monthlyRecords: t.records,
			datedEntries: t.entries
		}), E(t.records), f(t.entries);
	}
	function Qn(e, t) {
		k((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function $n() {
		k((e) => [...e, {
			id: `holding-${Date.now()}`,
			name: `新投资 ${e.length + 1}`,
			market: "A股",
			cost: 0,
			value: 0,
			currency: "CNY"
		}]);
	}
	function tr(e) {
		k((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function rr(e, t) {
		be((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function ir() {
		be((e) => [...e, {
			id: `balance-asset-${Date.now()}`,
			name: `新资产 ${e.length + 1}`,
			amount: 0,
			note: "资产负债表补录"
		}]);
	}
	function ar(e) {
		be((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function sr(e, t) {
		P((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function cr() {
		P((e) => [...e, {
			id: `liability-${Date.now()}`,
			name: `新负债 ${e.length + 1}`,
			amount: 0
		}]);
	}
	function lr(e) {
		P((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function dr(t, n) {
		Ce((r) => r.map((r) => r.id === t ? {
			...Kt(r, e),
			...n
		} : r));
	}
	function fr() {
		Ce((e) => [...e, {
			id: `reminder-${Date.now()}`,
			name: `新提醒 ${e.length + 1}`,
			date: "2026-07-01",
			amount: 0,
			kind: "账单"
		}]);
	}
	function pr(e) {
		Ce((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function mr(e, n) {
		n.monthly !== void 0 && Te.some((t) => t.id === e && er(t) === "emergency") && Nn({
			...t,
			rows: t.rows.map((e) => e.id === "emergency" ? {
				...e,
				normal: n.monthly,
				trip: n.monthly
			} : e)
		}), Ee((t) => t.map((t) => t.id === e ? {
			...t,
			...n
		} : t));
	}
	function hr(e, t) {
		Ee((n) => {
			let r = n.find((t) => er(t) === e);
			return r ? n.map((e) => e.id === r.id ? {
				...e,
				...t
			} : e) : n;
		});
	}
	function _r(e) {
		if (fn.length === 1) {
			Tn(fn[0].id, { balance: e });
			return;
		}
		fn.length > 1 || (me(e), hr("emergency", { current: e }));
	}
	function vr() {
		Ee((e) => [...e, {
			id: `goal-${Date.now()}`,
			name: `新目标 ${e.length + 1}`,
			target: 0,
			current: 0,
			monthly: 0,
			actualMonthly: 0
		}]);
	}
	function yr(e) {
		Ee((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function br(e, t) {
		ke((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function Sr() {
		ke((e) => [...e, {
			id: `fund-bucket-${Date.now()}`,
			name: `新大花费项目 ${e.length + 1}`,
			kind: "其他",
			target: 0,
			current: 0,
			dueDate: C.length >= 7 ? `${C}-28` : "2026-12-31",
			locked: !0,
			note: "待分配"
		}]);
	}
	function Cr(e) {
		ke((t) => t.length > 1 ? t.filter((t) => t.id !== e) : t);
	}
	function wr(e, t) {
		je((n) => n.map((n) => n.id === e ? {
			...n,
			...t
		} : n));
	}
	function Dr(e) {
		e !== "overview" && v((t) => t.includes(e) ? t : [...t, e]), b({ id: e }), window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}
	(0, D.useEffect)(() => {
		if (!y) return;
		let e = window.requestAnimationFrame(() => {
			let e = document.getElementById(`finance-${y.id}`);
			if (!e || y.id === "cloudSync") return;
			let t = Array.from(document.querySelectorAll(".topbar, .selected-title")).reduce((e, t) => window.getComputedStyle(t).position === "sticky" ? Math.max(e, t.getBoundingClientRect().height) : e, 0);
			e.style.scrollMarginTop = `${t + 16}px`, e.focus({ preventScroll: !0 }), e.scrollIntoView({
				block: "start",
				behavior: "instant"
			});
		});
		return () => window.cancelAnimationFrame(e);
	}, [y]);
	let Or = xe.length ? `${xe.slice(0, 3).map((e) => `${e.name.trim() || "未命名负债"} ${X(e.amount)}`).join(" / ")}${xe.length > 3 ? " / 更多" : ""}` : "暂无负债", kr = [
		`旅游 ${X(J.travelSavings)}`,
		`学习 ${X(J.learningSavings)}`,
		J.otherSavings > 0 ? `其他 ${X(J.otherSavings)}` : ""
	].filter(Boolean).join(" / "), Ar = {
		label: "父母储蓄",
		value: J.parentSavings,
		detail: J.parentSavings > 0 || J.parentAllocation > 0 ? `当前 ${X(J.parentSavings)} / 本月投入 ${X(J.parentAllocation)}` : "目标管理父母储蓄，单独列示",
		color: Y[5]
	}, jr = {
		label: "家庭及伴侣储蓄",
		value: J.familyFund,
		detail: J.familyFund > 0 || J.partnerAllocation > 0 ? `伴侣基金 ${X(J.familyFund)} / 本月家庭投入 ${X(J.partnerAllocation)}` : "家庭共同资金单列，不计入个人总资产",
		color: Y[3],
		className: "family-fund-item"
	}, Mr = {
		label: "总负债",
		value: J.totalDebt,
		detail: Or,
		color: Y[4],
		className: "debt-breakdown-item"
	}, Nr = [
		J.aShareInvestmentReserve > 0 ? `A股待投 ${X(J.aShareInvestmentReserve)}` : "",
		J.usShareInvestmentReserve > 0 ? `美股待投 ${X(J.usShareInvestmentReserve)}` : "",
		J.accountSpecialSavings > 0 ? `专项 ${X(J.accountSpecialSavings)}` : ""
	].filter(Boolean).join(" / "), Pr = ye.filter((e) => e.amount > 0).slice(0, 3).map((e) => `${e.name.trim() || "未命名资产"} ${X(e.amount)}`).join(" / ") || "来自资产负债表资产项", Fr = [
		{
			label: "账户现金",
			value: J.operatingAccountTotal,
			detail: Nr ? `不含 ${Nr}` : "日常账户余额",
			color: Y[0]
		},
		{
			label: "A股待投储蓄",
			value: J.aShareInvestmentReserve,
			detail: "余额宝-8514，尚未进A股",
			color: Y[6]
		},
		{
			label: "美股待投储蓄",
			value: J.usShareInvestmentReserve,
			detail: "中国银行8292，尚未进美股",
			color: Y[5]
		},
		{
			label: "已投资市值",
			value: J.investmentValue,
			detail: `A股 ${X(J.aShareValue)} / 美股 ${X(J.usShareValue)} / 港股 ${X(J.hkShareValue)}`,
			color: Y[1]
		},
		{
			label: "个人专项储蓄",
			value: J.totalSavings,
			detail: kr,
			color: Y[3]
		},
		Ar,
		{
			label: "实物资产",
			value: J.manualAssetTotal,
			detail: Pr,
			color: Y[5]
		},
		{
			label: "应急金",
			value: J.currentEmergencyFund,
			detail: `覆盖 ${J.emergencyCoverage.toFixed(1)} 月 / 目标 ${he} 月`,
			color: Y[2]
		}
	], Ir = [
		...Fr.slice(0, 7),
		Mr,
		...Fr.slice(7),
		jr
	], Lr = un.filter((e) => e.balance !== 0).map((e) => ({
		label: e.name.trim() || "未命名账户",
		value: X(e.balance),
		note: e.purpose.trim() || e.type.trim() || "账户"
	})), Rr = [
		{
			id: "monthly-overview-income",
			title: "所选月已录收入",
			value: X(tn),
			detail: `${qt} / 工资 ${X(Jt)} / 其他及股票收益 ${X(Xt + Math.max(Yt, 0))}`,
			tone: "blue"
		},
		{
			id: "monthly-overview-living",
			title: "所选月实际支出",
			value: K(J.spendingActual),
			detail: `${qt} / 账本实际支出 ${K(no(Wt))} + 大花费项目实付 ${K($t.total)}`,
			tone: "green"
		},
		{
			id: "monthly-overview-surplus",
			title: "所选月实际收支结余",
			value: K(Math.round((tn - J.spendingActual) * 100) / 100),
			detail: "已录收入 - 实际支出；预算预留仅在可花预算剩余中扣除",
			tone: "violet"
		},
		{
			id: "monthly-overview-remaining",
			title: "所选月可花预算剩余",
			value: K(J.budgetUsage.remaining),
			detail: `${an}总预算 ${X(J.budgetUsage.budget)} - 含预留支出 ${X(J.budgetUsage.spending)}`,
			tone: J.budgetUsage.remaining < 0 ? "red" : "amber"
		},
		{
			title: "当前账户余额",
			value: X(J.accountTotal),
			detail: `${Lr.length} 个非零账户 / 可提取 ${X(dn.liquidCash)} / 扣除专项后可自由动用 ${X(dn.available)}`,
			tone: dn.available < 0 ? "red" : "green",
			items: Lr
		},
		{
			title: "目前总储蓄",
			value: X(J.totalSavingsAccountTotal),
			detail: `${J.totalSavingsAccountCount} 个储蓄账户 / 不含工行2616、微信、现金 / A股待投 ${X(J.aShareInvestmentReserve)} / 美股待投 ${X(J.usShareInvestmentReserve)}`,
			tone: "green"
		},
		{
			title: "目前总应急",
			value: X(J.currentEmergencyFund),
			detail: `覆盖 ${J.emergencyCoverage.toFixed(1)} 个月 / 目标 ${he} 个月`,
			tone: "amber"
		}
	], zr = [
		{
			label: "工资",
			value: Jt,
			color: Y[0]
		},
		{
			label: "炒股月结",
			value: Math.max(Yt, 0),
			color: Y[1]
		},
		{
			label: "其他收入",
			value: Xt,
			color: Y[3]
		}
	], Br = Ut.months.filter((e) => e.id >= Va).sort((e, t) => e.id.localeCompare(t.id)), Vr = Br.map((e, t) => ({
		label: $a(e.label),
		value: Z(e),
		color: e.id === C ? Y[0] : Y[t % Y.length],
		detail: e.id === C ? "当前月" : "月度"
	})), Hr = Br.map((e, n) => ({
		label: $a(e.label),
		value: vi(Z(e), en(e), t).spending,
		color: e.id === C ? Y[4] : Y[n % Y.length],
		detail: "按当前基金预留方案测算"
	})), Ur = Br.map((e, n) => ({
		label: $a(e.label),
		value: vi(Z(e), en(e), t).surplus,
		color: e.id === C ? Y[1] : Y[n % Y.length],
		detail: "已扣当前方案基金预留"
	})), Wr = un.map((e, t) => ({
		item: e,
		index: t
	})).sort((e, t) => t.item.balance - e.item.balance || e.index - t.index).map(({ item: e }, t) => ({
		label: e.name.trim() || "未命名账户",
		value: e.balance,
		color: Y[t % Y.length],
		detail: e.type.trim() || "未分类"
	})), Gr = bi(tn, Qt, t, $t.total), Kr = Gr.monthly.map((e, t) => ({
		...e,
		color: Y[t % Y.length],
		detail: X(e.value)
	})), qr = Ti(t, Qt, C, r, s), Jr = Gr.budget.map((e, t) => ({
		...e,
		color: Y[t % Y.length],
		completed: qr[e.id].completed,
		completionDetail: `本账期已记录 ${K(qr[e.id].actual)}${qr[e.id].uncertain ? "；跨账期划拨归属待确认" : ""}`
	})), Yr = [...Kr].sort((e, t) => t.value - e.value), Zr = Kr.map((e) => ({
		...e,
		max: Math.max(e.plan, Math.abs(e.value), 1),
		detail: `${X(e.value)} / ${X(e.plan)}`
	})), ei = Kr.map((e) => ({
		...e,
		detail: "已记净支出"
	})), ti = ln.inflow, ri = ln.outflow, ii = ti - ri, ai = [
		{
			id: "builtin-salary",
			name: "工资流入",
			amount: t.salary,
			direction: "inflow",
			source: "与年度工资规划同步；历史实际收入单独保留",
			onAmountChange: (e) => Nn({
				...t,
				salary: e
			})
		},
		...t.rows.map((e) => ({
			id: `plan-${e.id}`,
			name: e.name,
			amount: e[t.mode],
			direction: "outflow",
			source: `${an}统一预算${e.kind === "consumption" ? "" : "，划拨后仍属个人资产"}`,
			onAmountChange: (n) => Nn({
				...t,
				rows: t.rows.map((r) => r.id === e.id ? {
					...r,
					[t.mode]: n
				} : r)
			})
		})),
		...Pe.map((e) => ({
			id: e.id,
			name: e.name,
			amount: e.amount,
			direction: e.direction,
			source: "预算外追加（不得重复预算内费用）",
			onNameChange: (t) => In(e.id, { name: t }),
			onAmountChange: (t) => In(e.id, { amount: t }),
			onDirectionChange: (t) => In(e.id, { direction: t }),
			onDelete: () => zn(e.id)
		})),
		{
			id: "calculated-cashflow-expected-increase",
			name: "现金流预计增加",
			amount: ii,
			direction: ii >= 0 ? "inflow" : "outflow",
			source: "月流入 - 月流出，自动同步",
			readonlyAmount: !0,
			summaryOnly: !0
		}
	];
	ai.filter((e) => e.direction === "outflow" && !e.summaryOnly).map((e, t) => ({
		item: e,
		index: t
	})).sort((e, t) => t.item.amount - e.item.amount || e.index - t.index).map(({ item: e }, t) => ({
		label: e.name,
		value: e.amount,
		color: Y[(t + 4) % Y.length],
		detail: e.source
	}));
	let oi = Fr.filter((e) => e !== Ar).map((e, t) => ({
		item: e,
		index: t
	})).sort((e, t) => t.item.value - e.item.value || e.index - t.index).map(({ item: e }) => ({
		label: e.label,
		value: e.value,
		color: e.color
	})), si = [
		{
			label: "A股",
			value: J.aShareValue,
			color: Y[0]
		},
		{
			label: "美股",
			value: J.usShareValue,
			color: Y[1]
		},
		{
			label: "港股",
			value: J.hkShareValue,
			color: Y[3]
		}
	], ci = te.map((e) => {
		let t = Io(e.value, e.currency, A, re), n = Io(e.cost, e.currency, A, re);
		return {
			label: e.market,
			value: Math.abs(t - n),
			color: t >= n ? Y[1] : Y[4],
			detail: `${t >= n ? "浮盈" : "浮亏"} ${X(t - n)}`
		};
	}), li = Sn.map((e) => ({
		label: e.month,
		value: e.balance
	})), ui = Sn.map((e) => ({
		label: e.month,
		value: e.outflow,
		color: Y[4]
	})), di = [
		{
			label: "可动用起点",
			value: dn.available,
			kind: "start",
			color: Y[0]
		},
		{
			label: "预测收入",
			value: ti,
			kind: "positive",
			color: Y[1]
		},
		{
			label: "消费与预留",
			value: -ln.consumption,
			kind: "negative",
			color: Y[4]
		},
		{
			label: "投资与应急",
			value: -ln.saving,
			kind: "negative",
			color: Y[2]
		},
		{
			label: "预算外追加",
			value: -ln.extraOutflow,
			kind: "negative",
			color: Y[4]
		},
		{
			label: "一期后余量",
			value: dn.available + ii,
			kind: "end",
			color: Y[3]
		}
	], fi = [
		{
			label: "工资",
			value: t.salary,
			kind: "positive",
			color: Y[0]
		},
		{
			label: "生活消费",
			value: -rn.consumption,
			kind: "negative",
			color: Y[4]
		},
		{
			label: "投资预留",
			value: -J.budgetUsage.investment,
			kind: "negative",
			color: Y[2]
		},
		{
			label: "应急预留",
			value: -J.budgetUsage.emergency,
			kind: "negative",
			color: Y[3]
		},
		{
			label: "现金余量",
			value: t.salary - rn.totalOutflow,
			kind: "end"
		}
	], mi = Gr.waterfall.map((e, t) => ({
		...e,
		color: e.kind === "end" ? e.value < 0 ? Y[4] : Y[1] : Y[[
			0,
			4,
			2,
			3
		][t]]
	})), yi = nn.allocationRows.map((e) => ({
		label: e.name,
		value: e[t.mode]
	})).filter((e) => e.value > 0).map((e, t) => ({
		...e,
		color: Y[t % Y.length]
	})), xi = Gr.annual.map((e, t) => ({
		...e,
		color: Y[t % Y.length]
	})), wi = Ct(e, T, d, Oe), Ei = /* @__PURE__ */ (0, B.jsxs)(Q, {
		title: "年度资金分布",
		summary: St,
		children: [/* @__PURE__ */ (0, B.jsx)(ds, {
			data: xi,
			centerLabel: "12个月预算",
			centerValue: X(nn.annualOutflow)
		}), /* @__PURE__ */ (0, B.jsxs)("p", { children: [
			wi.status,
			" · 期内已记净消费 ",
			K(wi.spending),
			"（不含基金预留）",
			wi.undated ? "；跨界未标日期的金额暂不计入" : ""
		] })]
	}), Ai = Sn.map((e, t) => ({
		label: e.month,
		value: J.netWorth + (t + 1) * (ln.inflow - ln.consumption - ln.extraOutflow)
	})), ji = [
		{
			label: "总资产",
			value: J.totalAssets,
			color: Y[0]
		},
		{
			label: "总负债",
			value: J.totalDebt,
			color: Y[4]
		},
		{
			label: "净资产",
			value: Math.max(J.netWorth, 0),
			color: Y[1]
		}
	], Mi = ye.map((e, t) => ({
		label: e.name.trim() || "未命名资产",
		value: e.amount,
		color: Y[t % Y.length],
		detail: e.note.trim() || X(e.amount)
	})), Ni = xe.map((e, t) => ({
		label: e.name.trim() || "未命名负债",
		value: e.amount,
		color: Y[(t + 4) % Y.length]
	})), Pi = Te.map((e, t) => ({
		label: e.name,
		value: e.current,
		max: e.target,
		color: Y[t % Y.length],
		detail: `预期 ${X(e.monthly)} / 实际 ${X(e.actualMonthly)}`
	})), Fi = Te.reduce((e, t) => e + t.current, 0), Ii = Te.reduce((e, t) => e + t.target, 0), Li = De.reduce((e, t) => e + t.monthly, 0), Ri = Te.reduce((e, t) => e + t.actualMonthly, 0), zi = Math.max(0, Br.findIndex((e) => e.id === C)), Bi = Br.map((e, t) => ({
		label: $a(e.label),
		value: e.id === C ? Ri : Li,
		color: e.id === C ? Y[1] : Y[t % Y.length],
		detail: e.id === C ? "实际投入" : "预期准备"
	})), Vi = Br.map((e, t) => ({
		label: $a(e.label),
		value: en(e) + (e.id === C ? Ri : Li),
		color: e.id === C ? Y[2] : Y[t % Y.length],
		detail: `支出 ${X(en(e))}`
	})), Hi = Br.map((e, t) => ({
		label: $a(e.label),
		value: Math.min(Ii, Fi + Ri + Li * Math.max(0, t - zi - 1))
	})), Ui = Oe.map((e, t) => {
		let n = e.actualDate ? 0 : Math.max(0, e.target - e.current), r = e.dueDate < on(), i = bo(on().slice(0, 7), e.dueDate);
		return {
			...e,
			index: t,
			gap: n,
			monthsLeft: i,
			monthlyNeed: r ? 0 : n / i,
			status: e.actualDate ? "已按实际日期登记" : n <= 0 ? "已覆盖" : r ? "日期已过，状态待核实" : i <= 2 ? "紧急补齐" : "持续准备"
		};
	}), Ki = Ui.reduce((e, t) => e + t.current, 0), Ji = Ui.reduce((e, t) => e + t.target, 0), Yi = Ui.reduce((e, t) => e + t.gap, 0), Xi = Ui.filter((e) => e.gap > 0 && e.dueDate >= on() && e.monthsLeft <= 2).reduce((e, t) => e + t.gap, 0), Zi = Ui.reduce((e, t) => e + t.monthlyNeed, 0), Qi = dn.available, $i = t.rows.find((e) => e.id === "investment")?.[t.mode] ?? 0, ea = $i ? J.investmentReserve / $i : 0, ta = J.monthlySurplus, na = dn.deductions.map((e, t) => ({
		label: e.name,
		value: e.amount,
		color: Y[t % Y.length],
		detail: e.source
	})), ra = Ui.filter((e) => e.gap > 0).sort((e, t) => e.dueDate.localeCompare(t.dueDate)).map((e, t) => ({
		label: e.name,
		value: e.gap,
		color: e.monthsLeft <= 2 ? Y[4] : Y[(t + 2) % Y.length],
		detail: `${e.dueDate} / 每月需 ${X(e.monthlyNeed)}`
	})), ia = Ui.filter((e) => e.gap > 0).map((e, t) => ({
		label: e.name,
		value: e.monthlyNeed,
		color: e.monthsLeft <= 2 ? Y[4] : Y[t % Y.length],
		detail: `${e.monthsLeft} 个月内`
	})), aa = [
		{
			title: "现金流安全",
			tone: J.monthlySurplus < 0 ? "red" : ta < Zi ? "amber" : "green",
			summary: `扣除消费与基金预留后可用 ${X(J.monthlySurplus)}`,
			detail: `收入 ${X(tn)}，实际消费 ${X(J.spendingActual)}，投资预留 ${X(J.budgetUsage.investment)}，应急预留 ${X(J.budgetUsage.emergency)}；已记入消费的家用不再扣一次。`,
			action: J.monthlySurplus < 0 ? "先把当月余额转正，暂停非必要小旅行和新增非刚性支出。" : ta < Zi ? "未来大花费项目每月需求高于可用现金，优先压缩可调整项目或生活支出。" : "现金流可以覆盖当前安排，继续保持每月复盘。"
		},
		{
			title: "大花费项目覆盖",
			tone: Qi < 0 ? "red" : Xi > 0 ? "amber" : "green",
			summary: `大花费项目缺口 ${X(Yi)}，未分配现金 ${X(Qi)}`,
			detail: `手动项目实际 ${X(Ki)} / 目标 ${X(Ji)}；投资待投金 ${X(J.investmentReserve)} 单独锁定。`,
			action: Qi < 0 ? "资金标签超过可动用现金，需要减少已锁定金额或重新分配账户用途。" : Xi > 0 ? "两个月内到期的大花费项目仍有缺口，优先补齐搬家、分期和近期旅行。" : "大花费项目结构健康，按截止日期继续补齐缺口。"
		},
		{
			title: "投资纪律",
			tone: ea >= 2 ? "green" : ea >= 1 ? "amber" : "red",
			summary: `待投资金可覆盖 ${ea.toFixed(1)} 个月计划`,
			detail: `A股待投 ${X(J.aShareInvestmentReserve)}，美股待投 ${X(J.usShareInvestmentReserve)}，当前每月投资预算 ${X($i)}。`,
			action: ea >= 2 ? "不需要额外加速投入；保持只用待投资金，不动应急、旅行和家庭责任资金。" : "待投资金覆盖不足，新增投入前先确认应急金和大花费项目不被挤占。"
		},
		{
			title: "应急与负债",
			tone: J.emergencyCoverage >= 3 && J.totalDebt <= tn * .2 ? "green" : "amber",
			summary: `应急覆盖 ${J.emergencyCoverage.toFixed(1)} 个月，负债 ${X(J.totalDebt)}`,
			detail: `应急目标 ${X(J.emergencyTarget)}，当前 ${X(J.currentEmergencyFund)}；总负债率 ${Za(J.debtRatio)}。`,
			action: J.emergencyCoverage < 1 ? "先把硬应急金做到 1 个月必要支出，再追求更高投资速度。" : `应急金继续向 ${he} 个月、${X(J.emergencyTarget)} 的统一目标推进；分期余额按实际核对。`
		}
	], oa = Gn(Qt), sa = [
		`${Vt.label}财务分析报告`,
		"",
		`1. 净资产与现金：总资产 ${X(J.totalAssets)}，净资产 ${X(J.netWorth)}，可提取现金 ${X(dn.liquidCash)}，扣除专项后可自由动用 ${X(Qi)}。`,
		`2. 收支：收入 ${X(tn)}，实际消费 ${X(J.spendingActual)}，投资及应急预留 ${X(J.budgetUsage.reserved)}，含预留支出 ${X(J.budgetUsage.spending)}，当月可用结余 ${X(J.monthlySurplus)}。预留仍属个人资产，每月扣一次。`,
		`3. 家庭责任：父母 ${X(J.parentAllocation)}，伴侣 ${X(J.partnerAllocation)}，合计占收入 ${Za((J.parentAllocation + J.partnerAllocation) / Math.max(tn, 1))}。`,
		`4. 大花费项目：目标 ${X(Ji)}，实际 ${X(Ki)}，缺口 ${X(Yi)}，其中两个月内缺口 ${X(Xi)}。`,
		`5. 投资：投资市值 ${X(J.investmentValue)}，待投资金 ${X(J.investmentReserve)}，计划覆盖 ${ea.toFixed(1)} 个月，浮动盈亏 ${X(J.investmentPnL)}。`,
		`6. 应急与负债：应急覆盖 ${J.emergencyCoverage.toFixed(1)} 个月，总负债 ${X(J.totalDebt)}，负债率 ${Za(J.debtRatio)}。`,
		`7. 学习用途：已归类学习净支出 ${K(oa.total)}；${oa.rows.length ? oa.rows.map((e) => `${e.name} ${K(e.actual)}（${e.note?.trim() || "用途待补"}）`).join("；") : "暂无已归类明细，不能据此判断没有学习支出"}。${oa.unassigned === 0 ? "" : `另有 ${K(oa.unassigned)} 支出待归类。`}`,
		"",
		"行动建议：",
		...aa.map((e, t) => `${t + 1}. ${e.title}：${e.action}`)
	].join("\n"), ca = we.map((t, n) => ({
		label: t.name,
		value: t.amount,
		color: Y[n % Y.length],
		detail: cn(t.date, e)
	})), la = we.flatMap((t, n) => {
		let r = sn(t.date, e);
		return r === null || r < 0 ? [] : [{
			label: t.name,
			value: r,
			color: Y[n % Y.length],
			detail: `${t.date} / ${cn(t.date, e)}`
		}];
	}), ua = [
		{
			id: "salary",
			name: "工资",
			amount: Jt,
			flow: "收入",
			source: `${Vt.label}收入底表`
		},
		{
			id: "stock-income",
			name: "炒股月结",
			amount: Math.max(Yt, 0),
			flow: "收入",
			source: `${Vt.label}收入底表`
		},
		{
			id: "other-income",
			name: "其他收入",
			amount: Xt,
			flow: "收入",
			source: `${Vt.label}收入底表`
		},
		{
			id: "spending-actual",
			name: "账本实际支出",
			amount: no(Wt),
			flow: "支出",
			source: `${qt} 实际汇总`
		},
		{
			id: "project-payments",
			name: "大花费项目实付",
			amount: $t.total,
			flow: "支出",
			source: "按实际日期归月，不重复计入已记账项目"
		},
		{
			id: "investment-earmark",
			name: "投资基金预留",
			amount: J.budgetUsage.investment,
			flow: "支出",
			source: "当前预算方案，每月预留一次；非消费"
		},
		{
			id: "emergency-earmark",
			name: "应急基金预留",
			amount: J.budgetUsage.emergency,
			flow: "支出",
			source: "当前预算方案，每月预留一次；非消费"
		},
		{
			id: "spending-total",
			name: "支出合计（含预留）",
			amount: J.budgetUsage.spending,
			flow: "合计",
			source: "实际消费 + 投资预留 + 应急预留，不再叠加划拨"
		},
		{
			id: "spending-plan",
			name: "总预算（含基金）",
			amount: J.budgetUsage.budget,
			flow: "预算",
			source: "当前年度方案月度分配"
		},
		{
			id: "budget-remaining",
			name: "可花预算剩余",
			amount: J.budgetRemaining,
			flow: "可转储蓄",
			source: "总预算 - 含预留支出"
		},
		{
			id: "travel-saving",
			name: "旅游储蓄",
			amount: J.travelAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "learning-saving",
			name: "学习储蓄",
			amount: J.learningAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "parent-saving",
			name: "父母储蓄",
			amount: J.parentAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "partner-saving",
			name: "伴侣基金",
			amount: J.partnerAllocationSource,
			flow: "家庭分配",
			source: "目标管理本月实际投入，不计入个人总资产"
		},
		{
			id: "emergency-saving",
			name: "应急金投入",
			amount: J.emergencyAllocationSource,
			flow: "资产分配",
			source: "目标管理本月实际投入"
		},
		{
			id: "ashare-plan",
			name: "A股账本分配",
			amount: j,
			flow: "资产分配",
			source: "账本投资分配，非当前预测预算"
		},
		{
			id: "usshare-plan",
			name: "美股账本分配",
			amount: oe,
			flow: "资产分配",
			source: "账本投资分配，非当前预测预算"
		},
		{
			id: "hkshare-plan",
			name: "港股账本分配",
			amount: ce,
			flow: "资产分配",
			source: "账本投资分配，非当前预测预算"
		},
		{
			id: "investment-reserve",
			name: "投资待投金",
			amount: J.investmentReserve,
			flow: "大花费项目",
			source: "账户用途自动识别：A股待投 + 美股待投"
		},
		{
			id: "fund-bucket-gap",
			name: "大花费项目缺口",
			amount: Yi,
			flow: "大花费项目",
			source: "大花费项目目标 - 实际金额"
		},
		{
			id: "liquid-after-buckets",
			name: "可自由动用现金",
			amount: Qi,
			flow: "安全垫",
			source: "可提取账户 - 专项账户占用 - 项目追加锁定（关联后去重）"
		},
		{
			id: "monthly-surplus",
			name: "当月可用结余",
			amount: J.monthlySurplus,
			flow: "结余",
			source: "收入 - 实际消费 - 投资及应急预留；其他分配明细不再扣减"
		}
	], da = [
		{
			label: "收入",
			value: tn,
			color: Y[0]
		},
		{
			label: "实际消费",
			value: J.spendingActual,
			color: Y[4]
		},
		{
			label: "投资及应急预留",
			value: J.budgetUsage.reserved,
			color: Y[1]
		},
		{
			label: "月结余",
			value: J.monthlySurplus,
			color: Y[3]
		}
	], fa = te.map((e, t) => {
		let n = Io(e.value, e.currency, A, re), r = Io(e.cost, e.currency, A, re), i = J.investmentValue ? n / J.investmentValue * 100 : 0, a = r ? (n - r) / r * 100 : 0;
		return {
			label: e.market,
			x: Ya(i),
			y: Ya(a + 50),
			value: `${a.toFixed(1)}% / ${i.toFixed(0)}%`,
			color: Y[t % Y.length]
		};
	}), pa = J.health.dimensions.map((e, t) => ({
		...e,
		detail: `${e.value.toFixed(0)}分 · 权重 ${e.weight}%`,
		color: Y[t % Y.length]
	})), ma = [
		{
			label: "固定支出率",
			x: Ya(J.fixedRatio * 120),
			y: Ya(J.fixedRatio > .5 ? 86 : J.fixedRatio > .35 ? 62 : 32),
			value: Za(J.fixedRatio),
			color: J.fixedRatio > .5 ? Y[4] : J.fixedRatio > .35 ? Y[2] : Y[1]
		},
		{
			label: "应急金缺口",
			x: Ya(100 - J.emergencyCoverage / Math.max(he, 1) * 100),
			y: Ya(80 - J.emergencyCoverage * 10),
			value: `${J.emergencyCoverage.toFixed(1)}月`,
			color: Y[2]
		},
		{
			label: "预测期末余量",
			x: Ya((ri * 4 - (Sn[Sn.length - 1]?.balance ?? 0)) / Math.max(ri * 4, 1) * 100),
			y: Ya((ri * 3 - (Sn[Sn.length - 1]?.balance ?? 0)) / Math.max(ri * 3, 1) * 100),
			value: X(Sn[Sn.length - 1]?.balance ?? 0),
			color: Y[0]
		},
		{
			label: "负债率",
			x: Ya(J.debtRatio * 100),
			y: Ya(J.debtRatio * 120),
			value: Za(J.debtRatio),
			color: Y[4]
		},
		{
			label: "投资波动",
			x: Ya(Math.abs(J.investmentPnL) / Math.max(J.investmentCost, 1) * 100),
			y: J.investmentPnL >= 0 ? 34 : 72,
			value: X(J.investmentPnL),
			color: J.investmentPnL >= 0 ? Y[1] : Y[4]
		}
	], wa = Ae.map((e, t) => ({
		label: e.name,
		value: e.score,
		color: Y[t % Y.length]
	})), Ta = xn.map((e, t) => ({
		label: $a(e.label),
		value: e.income,
		color: e.monthId === C ? Y[0] : Y[t % Y.length],
		detail: e.monthId === C && !vn ? "当前预览" : "已存档"
	})), Aa = xn.map((e, t) => ({
		label: $a(e.label),
		value: e.spending,
		color: e.monthId === C ? Y[4] : Y[(t + 4) % Y.length],
		detail: e.monthId === C && !vn ? "当前预览" : "已存档"
	})), La = xn.map((e) => ({
		label: $a(e.label),
		value: e.netWorth
	})), qa = xn.map((e) => ({
		label: $a(e.label),
		value: e.accountTotal
	})), Xa = xn.map((e) => ({
		label: $a(e.label),
		value: e.surplus
	})), Qa = yn.income - (bn?.income ?? 0), io = yn.spending - (bn?.spending ?? 0), go = yn.accountTotal - (bn?.accountTotal ?? 0), Co = yn.netWorth - (bn?.netWorth ?? 0);
	async function Eo() {
		try {
			await navigator.clipboard.writeText(sa), Qe("报告已复制到剪贴板");
		} catch {
			Qe("复制失败，可以直接选中文本复制");
		}
	}
	return /* @__PURE__ */ (0, B.jsxs)("main", {
		className: "finance-page sure-app",
		children: [/* @__PURE__ */ (0, B.jsx)(pt, {
			active: y?.id ?? "overview",
			items: Ja,
			onNavigate: (e) => Dr(e),
			status: Je,
			syncStatus: L
		}), /* @__PURE__ */ (0, B.jsxs)("section", {
			className: "workspace",
			children: [
				/* @__PURE__ */ (0, B.jsx)(mt, {
					badge: We ? "同步中" : F.gistId ? "云同步已配置" : "本机账本",
					title: y?.id === "overview" ? "总览" : Ja.find((e) => e.id === y?.id)?.title ?? "总览",
					ready: z && !We,
					onExport: Et,
					onImport: () => ot.current?.click(),
					onHistory: () => qe((e) => !e)
				}),
				/* @__PURE__ */ (0, B.jsxs)("section", {
					className: "data-safety-bar",
					"aria-label": "数据保存与备份",
					hidden: y?.id !== "cloudSync",
					children: [/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "save-indicator",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { className: z ? "save-dot ready" : "save-dot" }), /* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: Je }), /* @__PURE__ */ (0, B.jsxs)("small", { children: ["本机自动保存 · 每 30 秒检查 · ", L] })] })]
					}), /* @__PURE__ */ (0, B.jsxs)("div", {
						className: "data-actions",
						children: [
							/* @__PURE__ */ (0, B.jsx)("button", {
								className: "primary-button",
								disabled: !z || We,
								type: "button",
								onClick: () => void bt(),
								children: "保存当前数据"
							}),
							/* @__PURE__ */ (0, B.jsx)("button", {
								className: "secondary-button",
								disabled: !z || We,
								type: "button",
								onClick: () => void hn(),
								children: "保存本月月报"
							}),
							/* @__PURE__ */ (0, B.jsx)("button", {
								className: "secondary-button",
								disabled: !z || We,
								type: "button",
								onClick: () => void xt(),
								children: "保存完整版本"
							}),
							/* @__PURE__ */ (0, B.jsxs)("button", {
								className: "secondary-button",
								type: "button",
								onClick: () => qe((e) => !e),
								children: ["历史版本 ", Le.length > 0 ? `(${Le.length})` : ""]
							}),
							/* @__PURE__ */ (0, B.jsx)("button", {
								className: "secondary-button",
								type: "button",
								disabled: !z || We,
								onClick: Et,
								children: "导出备份"
							}),
							/* @__PURE__ */ (0, B.jsx)("button", {
								className: "secondary-button",
								type: "button",
								onClick: () => ot.current?.click(),
								children: "导入备份"
							}),
							/* @__PURE__ */ (0, B.jsx)("input", {
								ref: ot,
								className: "visually-hidden",
								accept: "application/json,.json",
								type: "file",
								onChange: (e) => {
									let t = e.target.files?.[0];
									t && H(t);
								}
							})
						]
					})]
				}),
				Ke && /* @__PURE__ */ (0, B.jsxs)("section", {
					className: "history-panel",
					children: [/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "history-heading",
						children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("h2", { children: "历史版本" }), /* @__PURE__ */ (0, B.jsxs)("p", { children: [
							"已保存 ",
							Le.length,
							" 个手动快照。"
						] })] }), /* @__PURE__ */ (0, B.jsx)("button", {
							className: "secondary-button",
							type: "button",
							onClick: () => qe(!1),
							children: "关闭"
						})]
					}), Le.length === 0 ? /* @__PURE__ */ (0, B.jsx)("div", {
						className: "history-empty",
						children: "还没有历史版本。点击“保存历史版本”即可创建第一个快照。"
					}) : /* @__PURE__ */ (0, B.jsx)("div", {
						className: "history-list",
						children: Le.map((e) => /* @__PURE__ */ (0, B.jsxs)("article", {
							className: "history-item",
							children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: xo(e.createdAt) }), /* @__PURE__ */ (0, B.jsxs)("span", { children: [
								e.data.selectedMonth ?? C,
								" · ",
								e.data.accounts.length,
								" 个账户"
							] })] }), /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "history-actions",
								children: [/* @__PURE__ */ (0, B.jsx)("button", {
									className: "secondary-button",
									type: "button",
									onClick: () => V(e),
									children: "恢复"
								}), /* @__PURE__ */ (0, B.jsx)("button", {
									className: "danger-button",
									type: "button",
									onClick: () => Tt(e.id),
									children: "删除"
								})]
							})]
						}, e.id))
					})]
				}),
				y?.id === "budget" && /* @__PURE__ */ (0, B.jsx)(Pt, {
					plan: t,
					onChange: Nn,
					saveAction: /* @__PURE__ */ (0, B.jsx)("button", {
						type: "button",
						disabled: !z || We,
						onClick: () => void bt(),
						children: "保存分配预算"
					}),
					saveStatus: `${Je} · ${L}`
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "finance-ledger sure-ledger",
					children: [/* @__PURE__ */ (0, B.jsxs)("section", {
						className: "overview",
						id: "finance-overview",
						tabIndex: -1,
						"aria-labelledby": "finance-overview-title",
						hidden: y?.id !== "overview",
						children: [
							/* @__PURE__ */ (0, B.jsx)(ht, {
								month: C,
								months: T,
								onMonthChange: w,
								onReview: () => Dr("periodReview")
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "section-title",
								children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("h2", {
									id: "finance-overview-title",
									children: "本期收支"
								}), /* @__PURE__ */ (0, B.jsx)("p", { children: qt })] }), /* @__PURE__ */ (0, B.jsx)("span", {
									className: "sure-period-note",
									children: "每月 10 日起算"
								})]
							}),
							/* @__PURE__ */ (0, B.jsx)("div", {
								className: "overview-grid",
								"aria-label": "所选月收支概览",
								children: Rr.slice(0, 4).map((e) => /* @__PURE__ */ (0, B.jsxs)("article", {
									"data-testid": e.id,
									className: `overview-card ${e.tone}`,
									children: [
										/* @__PURE__ */ (0, B.jsx)("span", { children: e.title }),
										/* @__PURE__ */ (0, B.jsx)("strong", { children: e.value }),
										/* @__PURE__ */ (0, B.jsx)("small", { children: e.detail })
									]
								}, e.id))
							}),
							/* @__PURE__ */ (0, B.jsxs)("div", {
								className: "sure-wealth-strip",
								children: [
									/* @__PURE__ */ (0, B.jsxs)("div", { children: [
										/* @__PURE__ */ (0, B.jsx)(at, { size: 19 }),
										/* @__PURE__ */ (0, B.jsx)("span", { children: "账户现金" }),
										/* @__PURE__ */ (0, B.jsx)("strong", { children: X(J.accountTotal) })
									] }),
									/* @__PURE__ */ (0, B.jsxs)("div", { children: [
										/* @__PURE__ */ (0, B.jsx)(Ie, { size: 19 }),
										/* @__PURE__ */ (0, B.jsx)("span", { children: "个人净资产" }),
										/* @__PURE__ */ (0, B.jsx)("strong", { children: X(J.netWorth) })
									] }),
									/* @__PURE__ */ (0, B.jsxs)("button", {
										type: "button",
										onClick: () => Dr("accounts"),
										children: ["查看账户 ", /* @__PURE__ */ (0, B.jsx)(M, { size: 15 })]
									})
								]
							}),
							/* @__PURE__ */ (0, B.jsxs)("details", {
								className: "sure-deep-details",
								children: [
									/* @__PURE__ */ (0, B.jsx)("summary", { children: "资产与储备明细" }),
									/* @__PURE__ */ (0, B.jsxs)("article", {
										className: "total-assets-hero",
										children: [/* @__PURE__ */ (0, B.jsxs)("div", {
											className: "total-assets-main",
											children: [
												/* @__PURE__ */ (0, B.jsx)("span", { children: "当前总资产与负债" }),
												/* @__PURE__ */ (0, B.jsx)("strong", { children: X(J.totalAssets) }),
												/* @__PURE__ */ (0, B.jsxs)("small", { children: [
													"资产合计 ",
													X(J.totalAssets),
													" / 总负债 ",
													X(J.totalDebt),
													" / 净资产 ",
													X(J.netWorth),
													"；家庭及伴侣储蓄单列，不计入个人总资产。"
												] })
											]
										}), /* @__PURE__ */ (0, B.jsx)("div", {
											className: "total-assets-breakdown",
											"aria-label": "总资产和负债资金分布",
											children: Ir.map((e) => /* @__PURE__ */ (0, B.jsxs)("div", {
												className: `asset-breakdown-item ${e.className ?? ""}`.trim(),
												style: { "--asset-color": e.color },
												children: [
													/* @__PURE__ */ (0, B.jsx)("span", { children: e.label }),
													/* @__PURE__ */ (0, B.jsx)("strong", { children: X(e.value) }),
													/* @__PURE__ */ (0, B.jsx)("em", { children: e.detail })
												]
											}, e.label))
										})]
									}),
									/* @__PURE__ */ (0, B.jsx)("div", {
										className: "overview-grid",
										children: Rr.slice(4).map((e) => /* @__PURE__ */ (0, B.jsxs)("article", {
											"data-testid": e.id,
											className: `overview-card ${e.tone} ${e.items ? "with-line-items" : ""}`.trim(),
											children: [
												/* @__PURE__ */ (0, B.jsx)("span", { children: e.title }),
												/* @__PURE__ */ (0, B.jsx)("strong", { children: e.value }),
												e.items ? /* @__PURE__ */ (0, B.jsxs)("div", {
													className: "overview-detail-list",
													children: [/* @__PURE__ */ (0, B.jsx)("small", { children: e.detail }), /* @__PURE__ */ (0, B.jsx)("div", {
														className: "overview-line-items",
														"aria-label": `${e.title}明细`,
														children: e.items.map((e) => /* @__PURE__ */ (0, B.jsxs)("div", {
															className: "overview-line-item",
															children: [
																/* @__PURE__ */ (0, B.jsx)("span", { children: e.label }),
																/* @__PURE__ */ (0, B.jsx)("em", { children: e.value }),
																/* @__PURE__ */ (0, B.jsx)("small", { children: e.note })
															]
														}, e.label))
													})]
												}) : /* @__PURE__ */ (0, B.jsx)("small", { children: e.detail })
											]
										}, e.title))
									})
								]
							}),
							/* @__PURE__ */ (0, B.jsxs)("section", {
								className: "analytics-section",
								children: [
									/* @__PURE__ */ (0, B.jsx)("div", {
										className: "section-title compact",
										children: /* @__PURE__ */ (0, B.jsxs)("div", { children: [
											/* @__PURE__ */ (0, B.jsx)("h2", { children: "资金动态" }),
											Ut.undatedCount > 0 && /* @__PURE__ */ (0, B.jsxs)("p", { children: [
												"历史底表有 ",
												Ut.undatedCount,
												" 项未标日期金额，暂沿用原月份归属。"
											] }),
											Ut.warnings.length > 0 && /* @__PURE__ */ (0, B.jsxs)("p", {
												role: "alert",
												children: [
													"待确认：",
													Ut.warnings.join("；"),
													"。待确认金额未补算。"
												]
											})
										] })
									}),
									/* @__PURE__ */ (0, B.jsxs)("div", {
										className: "chart-grid four sure-primary-charts",
										children: [
											/* @__PURE__ */ (0, B.jsx)(Q, {
												title: "账本现金流日历",
												summary: qt,
												children: /* @__PURE__ */ (0, B.jsx)(vs, { events: wn })
											}),
											/* @__PURE__ */ (0, B.jsxs)(Q, {
												title: "本月实际收支",
												summary: qt,
												className: "monthly-actual-panel",
												children: [/* @__PURE__ */ (0, B.jsxs)("section", {
													className: "monthly-actual-section",
													"aria-label": "本月实际收入",
													children: [/* @__PURE__ */ (0, B.jsxs)("div", {
														className: "monthly-actual-heading",
														children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "本月实际收入" }), /* @__PURE__ */ (0, B.jsx)("strong", {
															className: "positive",
															children: K(tn)
														})]
													}), zr.some((e) => e.value !== 0) ? /* @__PURE__ */ (0, B.jsx)(ps, {
														data: zr.filter((e) => e.value !== 0),
														valueFormatter: X
													}) : /* @__PURE__ */ (0, B.jsx)("p", {
														className: "muted",
														children: "本月暂无实际收入"
													})]
												}), /* @__PURE__ */ (0, B.jsxs)("section", {
													className: "monthly-actual-section",
													"aria-label": "本月实际支出",
													children: [/* @__PURE__ */ (0, B.jsxs)("div", {
														className: "monthly-actual-heading",
														children: [/* @__PURE__ */ (0, B.jsx)("h3", { children: "本月实际支出" }), /* @__PURE__ */ (0, B.jsx)("strong", {
															className: "negative",
															children: K(J.spendingActual)
														})]
													}), Yr.length ? /* @__PURE__ */ (0, B.jsx)(ps, {
														data: Yr,
														valueFormatter: X
													}) : /* @__PURE__ */ (0, B.jsx)("p", {
														className: "muted",
														children: "本月暂无实际支出"
													})]
												})]
											}),
											/* @__PURE__ */ (0, B.jsx)(Q, {
												title: "本月收支现金瀑布",
												summary: `${qt} / 实际收支`,
												children: /* @__PURE__ */ (0, B.jsx)(ys, { data: mi })
											}),
											/* @__PURE__ */ (0, B.jsx)(Q, {
												title: "本月预算分配",
												summary: `计划 ${X(J.budgetUsage.budget)} / 含投资与应急预留`,
												children: /* @__PURE__ */ (0, B.jsx)(ps, {
													data: Jr,
													valueFormatter: X
												})
											})
										]
									}),
									/* @__PURE__ */ (0, B.jsxs)("details", {
										className: "sure-deep-details",
										children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "资产结构与长期规划" }), /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid four sure-secondary-charts",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "资产结构",
													summary: `总资产 ${X(J.totalAssets)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: oi,
														centerLabel: "总资产",
														centerValue: X(J.totalAssets)
													})
												}),
												Ei,
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "账本健康维度",
													summary: `${Vt.label} / 综合 ${J.score} 分`,
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: pa,
														valueFormatter: (e) => `${e.toFixed(0)}分`,
														percentMode: !0
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "账本风险矩阵",
													summary: `${Vt.label}账本模型`,
													className: "wide risk-panel",
													children: /* @__PURE__ */ (0, B.jsx)(bs, { data: ma })
												})
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, B.jsx)($r, {
								records: r,
								accounts: O,
								projects: Oe,
								importedFlow: Gi(r, s, Oe).at(-1),
								onOpen: () => Dr("periodReview")
							}),
							/* @__PURE__ */ (0, B.jsxs)("details", {
								className: "sure-deep-details",
								children: [
									/* @__PURE__ */ (0, B.jsx)("summary", { children: "每周项目与关键事项变化" }),
									/* @__PURE__ */ (0, B.jsx)(ni, {
										records: r,
										updates: s
									}),
									/* @__PURE__ */ (0, B.jsx)(pi, {
										today: e,
										records: r,
										updates: s,
										projects: Oe
									})
								]
							})
						]
					}), _.length > 0 && /* @__PURE__ */ (0, B.jsx)("section", {
						className: "selected-modules",
						children: _.map((f) => /* @__PURE__ */ (0, B.jsxs)("section", {
							className: "detail-panel",
							id: `finance-${f}`,
							tabIndex: -1,
							"aria-label": Ja.find((e) => e.id === f)?.title,
							hidden: y?.id !== f,
							children: [
								f === "statementImport" && /* @__PURE__ */ (0, B.jsx)(ha, {
									state: p,
									accounts: O,
									months: T,
									entries: d,
									onChange: Wn,
									onCommit: Kn,
									onBackup: Et
								}),
								f === "income" && /* @__PURE__ */ (0, B.jsxs)(Ro, {
									title: "收入",
									desc: "收入只看实际到账；炒股月结算单独记录，不进入现金流预测。",
									children: [/* @__PURE__ */ (0, B.jsx)(Po, {
										label: "每月工资规划（元）",
										value: t.salary,
										onChange: (e) => Nn({
											...t,
											salary: e
										})
									}), /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsx)(Qr, {
												records: r,
												projects: Oe,
												flow: "income"
											}),
											/* @__PURE__ */ (0, B.jsx)(Yn, {
												flow: "income",
												month: Vt,
												entries: d,
												onSave: Xn,
												onDelete: Zn
											}, `income-${Vt.id}`),
											/* @__PURE__ */ (0, B.jsx)(qo, {
												records: T,
												selectedMonth: C,
												onSelect: w,
												addMonthRecord: jn,
												deleteMonthRecord: Mn,
												updateMonthRecord: kn
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "收入结构",
													summary: `${Vt.label} ${X(tn)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: zr,
														centerLabel: "实际收入",
														centerValue: X(tn)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "收入口径",
													summary: "股票月结不进预测",
													children: /* @__PURE__ */ (0, B.jsx)(gs, {
														data: zr,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "月度收入趋势",
													summary: "按月份分开记录",
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Vr,
														valueFormatter: X
													})
												})
											]
										})
									})]
								}),
								f === "spending" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "支出",
									desc: "细项支出按大类归属；学习单列用途，日常使用可按咔皮记账报告核对。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsx)(Bo, {
												records: T,
												selectedMonth: C,
												onAddMonth: jn,
												onChange: w,
												onDeleteSelectedMonth: () => Mn(C)
											}),
											/* @__PURE__ */ (0, B.jsx)(Qr, {
												records: r,
												projects: Oe,
												flow: "expense"
											}),
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												"aria-label": "月度支出与基金预留",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "实际消费",
														value: X(J.spendingActual)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "投资基金预留",
														value: X(J.budgetUsage.investment)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "应急基金预留",
														value: X(J.budgetUsage.emergency)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "支出合计（含预留）",
														value: X(J.budgetUsage.spending)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "可花预算剩余",
														value: X(J.budgetUsage.remaining)
													})
												]
											}),
											/* @__PURE__ */ (0, B.jsx)("p", { children: "基金按当前预算方案每月自动预留一次，转入账户不再另记消费；以下账本保留实际消费明细。" }),
											/* @__PURE__ */ (0, B.jsx)(Yn, {
												flow: "expense",
												month: Vt,
												entries: d,
												onSave: Xn,
												onDelete: Zn
											}, `spending-${Vt.id}`),
											/* @__PURE__ */ (0, B.jsx)(Cs, {
												budgets: Zt,
												deleteBudget: Hn,
												addBudget: Vn,
												addDetailedBudgets: Un,
												updateBudget: Bn
											}),
											/* @__PURE__ */ (0, B.jsx)(ws, {
												budgets: Qt,
												monthLabel: qt,
												allowance: t.rows.find((e) => e.id === "learning")?.[t.mode] ?? 0
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "实际支出分类",
													summary: `合计 ${X(J.spendingActual)}`,
													className: "spending-top-panel",
													children: Yr.length ? /* @__PURE__ */ (0, B.jsx)(ps, {
														data: Yr,
														valueFormatter: X
													}) : /* @__PURE__ */ (0, B.jsx)("p", {
														className: "muted",
														children: "本月暂无实际支出"
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "实际支出占比",
													summary: "账本净消费与未重复记账的大花费实付",
													children: ei.length ? ei.some((e) => e.value < 0) ? /* @__PURE__ */ (0, B.jsx)(ps, {
														data: ei,
														valueFormatter: X
													}) : /* @__PURE__ */ (0, B.jsx)(ds, {
														data: ei,
														centerLabel: "实际支出",
														centerValue: X(J.spendingActual)
													}) : /* @__PURE__ */ (0, B.jsx)("p", {
														className: "muted",
														children: "本月暂无实际支出"
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "分类预算执行",
													summary: "已发生净支出 / 当前预算",
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: Zr,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "当前月预算结构",
													summary: an,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: yi,
														centerLabel: "全部预算",
														centerValue: X(J.budgetUsage.budget)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "月度支出趋势",
													summary: "实际消费 + 当前方案基金预留；历史存档不变",
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Hr,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "月度结余趋势",
													summary: "收入 - 实际消费 - 当前方案基金预留",
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Ur,
														valueFormatter: X
													})
												})
											]
										})
									})
								}),
								f === "cashflow" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "当前现金流预测",
									desc: "当前余额扣除专项占用，再测算六个完整月预算周期；不是本月剩余天数的到账预测。出差补贴未确认到账，不预支；历史账本不参与当前预算。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsx)(os, { liquidity: dn }),
											/* @__PURE__ */ (0, B.jsxs)("label", {
												className: "field",
												children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "预测月份类型" }), /* @__PURE__ */ (0, B.jsxs)("select", {
													"aria-label": "预测月份类型",
													value: t.mode,
													onChange: (e) => Nn({
														...t,
														mode: e.target.value
													}),
													children: [/* @__PURE__ */ (0, B.jsx)("option", {
														value: "normal",
														children: "普通月"
													}), /* @__PURE__ */ (0, B.jsx)("option", {
														value: "trip",
														disabled: t.awayMonths === 0,
														children: "出差月（不预支补贴）"
													})]
												})]
											}),
											/* @__PURE__ */ (0, B.jsx)(Zo, {
												accountTotal: dn.available,
												addCashflowCustomItem: Fn,
												monthlyInflow: ti,
												monthlyOutflow: ri,
												rows: ai
											}),
											/* @__PURE__ */ (0, B.jsx)(rs, {
												baseDate: e,
												reminders: we,
												addReminder: fr,
												deleteReminder: pr,
												updateReminder: dr
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "可动用余量情景",
													summary: `${an} × 6 个完整周期`,
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: li,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "月度流出压力",
													summary: `每月流出 ${X(ri)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: ui,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "现金瀑布",
													summary: "一个完整预算周期",
													children: /* @__PURE__ */ (0, B.jsx)(ys, { data: di })
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "现金流日历",
													summary: "事项提醒，不重复扣预算",
													children: /* @__PURE__ */ (0, B.jsx)(vs, { events: Cn })
												})
											]
										})
									})
								}),
								f === "accounts" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "账户管理",
									desc: "账户可以新增、删除、编辑和拖动排序，修改后会联动总资产、现金流和图表。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsx)(B.Fragment, { children: /* @__PURE__ */ (0, B.jsx)(Qo, {
											accounts: O,
											addAccount: En,
											deleteAccount: Dn,
											liquidAccountTotal: J.liquidAccountTotal,
											reorderAccount: On,
											total: J.accountTotal,
											updateAccount: Tn
										}) }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "账户余额分布",
													summary: `账户合计 ${X(J.accountTotal)} / 按余额降序`,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: Wr,
														centerLabel: "账户",
														centerValue: X(J.accountTotal)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "可提取账户余额",
													summary: `含专项 ${X(dn.liquidCash)} / 自由动用 ${X(dn.available)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: Wr,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "账户用途映射",
													summary: "账户余额流向 / 按余额降序",
													children: /* @__PURE__ */ (0, B.jsx)(xs, {
														data: Wr,
														source: "账户池",
														valueFormatter: X
													})
												})
											]
										})
									})
								}),
								f === "budget" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "预算管理",
									desc: "与首页完整分配表同步，按不出差月份、出差月份及全年预算计算。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "button-row",
												children: [/* @__PURE__ */ (0, B.jsx)("button", {
													type: "button",
													className: "ghost-button",
													"aria-pressed": t.mode === "normal",
													onClick: () => n({
														...t,
														mode: "normal"
													}),
													children: "不出差月份"
												}), /* @__PURE__ */ (0, B.jsx)("button", {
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
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: `${an}可分配资金`,
														value: X(rn.income)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: `${an}全部分配`,
														value: X(rn.totalOutflow)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: `${an}现金余量`,
														value: X(rn.surplus)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "全年全部分配",
														value: X(nn.annualOutflow)
													})
												]
											}),
											/* @__PURE__ */ (0, B.jsx)(Nt, {
												plan: t,
												onChange: Nn,
												titleId: "module-annual-allocation-title",
												saveAction: /* @__PURE__ */ (0, B.jsx)("button", {
													type: "button",
													disabled: !z || We,
													onClick: () => void bt(),
													children: "保存分配预算"
												}),
												saveStatus: `${Je} · ${L}`
											}),
											/* @__PURE__ */ (0, B.jsxs)("details", { children: [
												/* @__PURE__ */ (0, B.jsx)("summary", { children: "查看历史月份预算与实际支出" }),
												/* @__PURE__ */ (0, B.jsx)("p", {
													className: "ledger-context",
													children: "以下是已保存月份的账本数据，年度分配表用于当前计划；历史预算金额可在这里单独维护。"
												}),
												/* @__PURE__ */ (0, B.jsx)(Bo, {
													records: T,
													selectedMonth: C,
													onChange: w
												}),
												/* @__PURE__ */ (0, B.jsx)(Cs, {
													budgets: Zt,
													deleteBudget: Hn,
													addBudget: Vn,
													addDetailedBudgets: Un,
													updateBudget: Bn
												})
											] })
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												Ei,
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: `${an}分类分配`,
													summary: `合计 ${X(rn.totalOutflow)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: yi,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: `${an}现金流核对`,
													summary: "工资预算口径 / 不含未到账出差补贴",
													children: /* @__PURE__ */ (0, B.jsx)(ys, { data: fi })
												})
											]
										})
									})
								}),
								f === "investment" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "投资管理",
									desc: "投资理财单独成栏，A股 / 美股 / 港股分开看；计划投入和市值都能改。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("div", {
											className: "form-grid",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Po, {
													label: "美元兑人民币",
													value: A,
													onChange: ne,
													step: .01
												}),
												/* @__PURE__ */ (0, B.jsx)(Po, {
													label: "港币兑人民币",
													value: re,
													onChange: ie,
													step: .01
												}),
												/* @__PURE__ */ (0, B.jsx)(Po, {
													label: "A股月计划投入",
													value: j,
													onChange: ae
												}),
												/* @__PURE__ */ (0, B.jsx)(Po, {
													label: "美股月计划投入",
													value: oe,
													onChange: se
												}),
												/* @__PURE__ */ (0, B.jsx)(Po, {
													label: "港股月计划投入",
													value: ce,
													onChange: N
												})
											]
										}), /* @__PURE__ */ (0, B.jsx)($o, {
											holdings: te,
											addHolding: $n,
											deleteHolding: tr,
											fxHkd: re,
											fxUsd: A,
											updateHolding: Qn
										})] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "市场分布",
													summary: `投资市值 ${X(J.investmentValue)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: si,
														centerLabel: "投资",
														centerValue: X(J.investmentValue)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "盈亏绝对值",
													summary: `总盈亏 ${X(J.investmentPnL)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: ci,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "收益率 / 仓位",
													summary: "横轴仓位，纵轴收益",
													children: /* @__PURE__ */ (0, B.jsx)(Ss, {
														data: fa,
														xLabel: "仓位",
														yLabel: "收益"
													})
												})
											]
										})
									})
								}),
								f === "balance" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "资产负债表",
									desc: "资产项和负债项都支持新增、删除和直接编辑。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsx)(es, {
												addBalanceAsset: ir,
												balanceAssets: ye,
												deleteBalanceAsset: ar,
												totalAssets: J.totalAssets,
												updateBalanceAsset: rr
											}),
											/* @__PURE__ */ (0, B.jsx)(ts, {
												addLiability: cr,
												deleteLiability: lr,
												liabilities: xe,
												updateLiability: sr
											}),
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "总资产",
														value: X(J.totalAssets)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "总负债",
														value: X(J.totalDebt)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "净资产",
														value: X(J.netWorth)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "负债率",
														value: Za(J.debtRatio)
													})
												]
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "资产负债对比",
													summary: `净资产 ${X(J.netWorth)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: ji,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "负债结构",
													summary: J.totalDebt ? `负债 ${X(J.totalDebt)}` : "当前无负债",
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: Ni,
														centerLabel: "负债",
														centerValue: X(J.totalDebt)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "资产项结构",
													summary: `补录资产 ${X(J.manualAssetTotal)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: Mi,
														centerLabel: "资产项",
														centerValue: X(J.manualAssetTotal)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "净资产趋势",
													summary: "按 6 个月现金预测推演",
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: Ai,
														valueFormatter: X
													})
												})
											]
										})
									})
								}),
								f === "emergency" && /* @__PURE__ */ (0, B.jsxs)(Ro, {
									title: "应急&学习金",
									desc: "预算合并显示，应急储备与学习实际支出分开核算；学习额度不计为应急余额。",
									children: [/* @__PURE__ */ (0, B.jsxs)("div", {
										className: "stat-strip",
										children: [/* @__PURE__ */ (0, B.jsx)(zo, {
											label: "每月应急划拨预算",
											value: X(t.rows.find((e) => e.id === "emergency")?.[t.mode] ?? 0)
										}), /* @__PURE__ */ (0, B.jsx)(zo, {
											label: "每月学习消费预算",
											value: X(t.rows.find((e) => e.id === "learning")?.[t.mode] ?? 0)
										})]
									}), /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsx)(ns, {
												saveAction: /* @__PURE__ */ (0, B.jsx)("button", {
													className: "primary-button",
													disabled: !z || We,
													type: "button",
													onClick: () => void bt(),
													children: "保存应急设置"
												}),
												emergencyFund: J.currentEmergencyFund,
												accountCount: fn.length,
												emergencyMonthlyNeed: ge,
												emergencyMonths: he,
												setEmergencyFund: _r,
												setEmergencyMonthlyNeed: ve,
												setEmergencyMonths: _e
											}),
											/* @__PURE__ */ (0, B.jsxs)("p", {
												className: "review-caption",
												role: "status",
												children: [
													Je,
													" · ",
													L
												]
											}),
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "覆盖月数",
														value: `${J.emergencyCoverage.toFixed(1)} 个月`
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "目标金额",
														value: X(J.emergencyTarget)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "缺口",
														value: X(Math.max(0, J.emergencyTarget - J.currentEmergencyFund))
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "当前进度",
														value: Za(J.emergencyCoverage / Math.max(he, 1))
													})
												]
											}),
											/* @__PURE__ */ (0, B.jsxs)("label", {
												className: "field",
												children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "学习统计月份" }), /* @__PURE__ */ (0, B.jsx)("select", {
													"aria-label": "学习统计月份",
													value: C,
													onChange: (e) => w(e.target.value),
													children: T.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
														value: e.id,
														children: e.label
													}, e.id))
												})]
											}),
											/* @__PURE__ */ (0, B.jsx)(ws, {
												budgets: Qt,
												monthLabel: qt,
												allowance: t.rows.find((e) => e.id === "learning")?.[t.mode] ?? 0
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [/* @__PURE__ */ (0, B.jsx)(Q, {
												title: "应急金覆盖",
												summary: `${J.emergencyCoverage.toFixed(1)} / ${he} 个月`,
												children: /* @__PURE__ */ (0, B.jsx)(_s, {
													data: [{
														label: "应急金目标",
														value: J.currentEmergencyFund,
														max: J.emergencyTarget,
														color: Y[1],
														detail: `缺口 ${X(Math.max(0, J.emergencyTarget - J.currentEmergencyFund))}`
													}],
													valueFormatter: X
												})
											}), /* @__PURE__ */ (0, B.jsx)(Q, {
												title: "必要支出压力",
												summary: `应急基准 ${X(J.emergencyMonthlyNeed)}`,
												children: /* @__PURE__ */ (0, B.jsx)(ps, {
													data: [
														{
															label: "应急月均支出",
															value: J.emergencyMonthlyNeed,
															color: Y[1]
														},
														{
															label: "当前消费预留",
															value: rn.consumption,
															color: Y[2]
														},
														{
															label: "当前全部安排",
															value: rn.totalOutflow,
															color: Y[4]
														}
													],
													valueFormatter: X
												})
											})]
										})
									})]
								}),
								f === "reminders" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "账单与提醒",
									desc: "网页内提醒，默认提前 7 天；金额可先手动维护。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsx)(rs, {
											baseDate: e,
											reminders: we,
											addReminder: fr,
											deleteReminder: pr,
											updateReminder: dr
										}),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "提醒金额",
													summary: "避免漏扣",
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: ca,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "距离到期",
													summary: `北京时间 ${e} / 仅今日及未来事项`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: la,
														valueFormatter: (e) => `${e.toFixed(0)}天`
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "提醒日历",
													summary: "未来关键扣款",
													children: /* @__PURE__ */ (0, B.jsx)(vs, { events: Cn })
												})
											]
										})
									})
								}),
								f === "goals" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "目标管理",
									desc: "旅游、学习、父母储蓄、伴侣基金和大额支出目标都可以维护目标金额；预期准备用于规划，实际投入用于本月计算。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Bo, {
											records: T,
											selectedMonth: C,
											onChange: w
										}), /* @__PURE__ */ (0, B.jsx)(is, {
											goals: De,
											accounts: O,
											addGoal: vr,
											deleteGoal: yr,
											updateGoal: mr
										})] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "目标进度",
													summary: "当前 / 目标",
													children: /* @__PURE__ */ (0, B.jsx)(_s, {
														data: Pi,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "每月预期准备结构",
													summary: `预期 ${X(Li)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: De.map((e, t) => ({
															label: e.name,
															value: e.monthly,
															color: Y[t % Y.length]
														})),
														centerLabel: "每月",
														centerValue: X(Li)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "月度实际目标投入",
													summary: `实际投入 ${X(Ri)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Bi,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "支出与投入压力",
													summary: "实际支出 + 实际投入",
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Vi,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "累计准备变化",
													summary: `当前 ${X(Fi)}`,
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: Hi,
														valueFormatter: X
													})
												})
											]
										})
									})
								}),
								f === "fundBuckets" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "大花费项目",
									desc: "把旅行、搬家、手机分期、应急金和投资待投金拆开，避免同一笔钱被重复占用。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(os, { liquidity: dn }), /* @__PURE__ */ (0, B.jsx)(as, {
											accounts: O,
											buckets: Ui,
											addFundBucket: Sr,
											deleteFundBucket: Cr,
											investmentReserve: J.investmentReserve,
											liquidAfterBuckets: Qi,
											monthlyNeed: Zi,
											updateFundBucket: br
										})] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "已锁定资金",
													summary: "可提取现金中的占用，已去重",
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: na,
														centerLabel: "已锁定",
														centerValue: X(dn.reserved)
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "大花费项目缺口",
													summary: `总缺口 ${X(Yi)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: ra,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "每月补齐压力",
													summary: `每月需 ${X(Zi)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: ia,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "大花费项目结论",
													summary: Qi < 0 || dn.overallocated > 0 || dn.unlinkedCount > 0 ? "占用待核对" : "占用已核算",
													children: /* @__PURE__ */ (0, B.jsxs)("div", {
														className: "fund-bucket-note",
														children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: Qi < 0 || dn.overallocated > 0 ? "存在资金占用缺口" : dn.unlinkedCount > 0 ? "存在未关联账户的项目" : "当前余额可覆盖已锁定金额" }), /* @__PURE__ */ (0, B.jsx)("span", { children: "未准备的项目缺口不冒充已锁定资金。待付账单是否包含在预算内，仍需核对。" })]
													})
												})
											]
										})
									})
								}),
								f === "weeklyChanges" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "每周整体变化说明",
									desc: "按周排列，最近的记录在前。",
									children: /* @__PURE__ */ (0, B.jsx)(_i, {
										records: r,
										notes: a
									})
								}),
								f === "periodReview" && /* @__PURE__ */ (0, B.jsxs)(Ro, {
									title: "周期复盘",
									desc: "本期实际收支与期末余额；整期更新、历史版本及逐账户变化。",
									children: [
										p.batches.length > 0 && /* @__PURE__ */ (0, B.jsxs)("details", {
											className: "review-method",
											open: !0,
											children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "流水周汇总 · 已确认入账" }), /* @__PURE__ */ (0, B.jsx)("div", {
												className: "table-wrap",
												children: /* @__PURE__ */ (0, B.jsxs)("table", { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, B.jsx)("th", { children: "所属周 / 截至日" }),
													/* @__PURE__ */ (0, B.jsx)("th", { children: "实际收入" }),
													/* @__PURE__ */ (0, B.jsx)("th", { children: "实际消费" }),
													/* @__PURE__ */ (0, B.jsx)("th", { children: "收支结余" }),
													/* @__PURE__ */ (0, B.jsx)("th", { children: "复盘状态" })
												] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: Gi(r, s, Oe).reverse().map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, B.jsxs)("th", { children: [
														e.start,
														" 至 ",
														e.end
													] }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.income) }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.spending) }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.surplus) }),
													/* @__PURE__ */ (0, B.jsx)("td", { children: e.complete ? "收支已更新，原期末余额保留" : "收支已入账，期末余额待核对" })
												] }, e.start)) })] })
											})]
										}),
										/* @__PURE__ */ (0, B.jsx)(Xr, {
											records: r,
											plan: t,
											accounts: O,
											investments: {
												holdings: te,
												fxUsd: A,
												fxHkd: re
											},
											goals: De.map(({ id: e, name: t, current: n }) => ({
												id: e,
												name: t,
												current: n
											})),
											dashboardAsOf: l,
											sourceSignature: xr(st()),
											onExportBackup: Et,
											backupReady: z && !We,
											backupStatus: Ye,
											weeklyNotes: a,
											onSaveNote: (e, t) => {
												let n = gi(r, a, e, t);
												ct({
													...st(),
													...n
												}), o(n.weeklyNotes), i(n.financeReviews);
											},
											moduleUpdates: s,
											moduleSignatures: Object.fromEntries(Object.keys(or).map((e) => [e, ur(st(), e)])),
											onSaveModule: (e, t, n) => {
												let { data: r, patch: i } = gr(st(), e, t, n);
												return ct(r), c(r.reviewUpdates ?? []), ee(r.accounts), k(r.holdings), ne(r.fxUsd), ie(r.fxHkd), be(r.balanceAssets), P(r.liabilities), Ce(r.reminders), ke(r.fundBuckets), Ee(r.goals), E(r.monthlyRecords), r.selectedMonth && w(r.selectedMonth), R(`${or[t]}已更新并保存到本机`), {
													patch: i,
													moduleSignature: ur(r, t),
													sourceSignature: xr(r),
													goalsSignature: ur(r, "goals")
												};
											},
											ledgerMonths: T,
											datedEntries: d,
											onSaveIncome: Xn,
											onDeleteIncome: Zn,
											focusSource: {
												projects: Oe.map(({ id: e, name: t, target: n, current: r, dueDate: i, actualDate: a, includedInLedger: o }) => ({
													id: e,
													name: t,
													target: n,
													current: r,
													dueDate: i,
													actualDate: a,
													includedInLedger: o
												})),
												bills: we.map((e) => ({ ...e })),
												assets: ye.map(({ id: e, name: t, amount: n }) => ({
													id: e,
													name: t,
													amount: n
												})),
												debts: xe.map(({ id: e, name: t, amount: n }) => ({
													id: e,
													name: t,
													amount: n
												})),
												holdings: J.investmentValue
											},
											onOpenModule: Dr,
											onChange: (e, t) => {
												let n = Er(st(), e, t ?? { publish: !1 });
												return n.weeklyNotes = Object.fromEntries(Object.entries(a).filter(([t]) => !e.some((e) => e.id === `week:${t}`))), ct(n), o(n.weeklyNotes), i(n.financeReviews ?? []), c(n.reviewUpdates ?? []), u(n.dashboardAsOf), t?.publish && (E(n.monthlyRecords), n.selectedMonth && w(n.selectedMonth), ee(n.accounts), k(n.holdings), ne(n.fxUsd), ie(n.fxHkd), be(n.balanceAssets), P(n.liabilities), Ce(n.reminders), ke(n.fundBuckets), Ee(n.goals)), R("本期数据与更新前后历史已保存到本机"), {
													sourceSignature: xr(n),
													record: t ? n.financeReviews?.find((e) => e.id === t.record.id) : void 0,
													moduleSignatures: Object.fromEntries(Object.keys(or).map((e) => [e, ur(n, e)]))
												};
											}
										}),
										/* @__PURE__ */ (0, B.jsx)(Oi, {
											updates: s,
											onExport: kt
										})
									]
								}),
								f === "reports" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "财务报表",
									desc: "每月自动生成完整分析报告，覆盖净资产、现金流、投资、大花费项目、家庭责任和风险。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "收入",
														value: X(tn)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "支出（含基金预留）",
														value: X(J.budgetUsage.spending)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "结余",
														value: X(J.monthlySurplus)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "项目后现金",
														value: X(Qi)
													})
												]
											}),
											/* @__PURE__ */ (0, B.jsx)(ss, {
												copyStatus: Ze,
												reportText: sa,
												sections: aa,
												onCopy: Eo
											}),
											/* @__PURE__ */ (0, B.jsx)(cs, {
												allocation: J.budgetUsage.reserved,
												income: tn,
												rows: ua,
												spending: J.budgetUsage.spending,
												surplus: J.monthlySurplus
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "本月资金流向",
													summary: `基金预留占收入 ${Za(J.savingsRate)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: da,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "月度收支对比",
													summary: "收入和支出分月查看",
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: [...Vr, ...Hr],
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "现金流未来趋势",
													summary: `6个月末 ${X(Sn[Sn.length - 1]?.balance ?? 0)}`,
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: li,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "资金瀑布复盘",
													summary: `${Vt.label} / 实际收支，不含预算预留`,
													children: /* @__PURE__ */ (0, B.jsx)(ys, { data: mi })
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "风险矩阵",
													summary: "下月关注点",
													children: /* @__PURE__ */ (0, B.jsx)(bs, { data: ma })
												})
											]
										})
									})
								}),
								f === "monthlyArchive" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "月度存档",
									desc: "每月底保存一次月报，用来追踪收入、支出、账户余额和净资产的环比变化。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsx)(Bo, {
												records: T,
												selectedMonth: C,
												onAddMonth: jn,
												onChange: w,
												onDeleteSelectedMonth: () => Mn(C)
											}),
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "收入变化",
														value: bn ? So(Qa) : "待对比"
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "支出变化",
														value: bn ? So(io) : "待对比"
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "账户变化",
														value: bn ? So(go) : "待对比"
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "净资产变化",
														value: bn ? So(Co) : "待对比"
													})
												]
											}),
											/* @__PURE__ */ (0, B.jsx)(Yo, {
												archives: ze,
												currentArchive: _n,
												deleteMonthlyArchive: gn,
												saveMonthlyArchive: hn,
												selectedMonth: C,
												onSelectMonth: w
											}),
											/* @__PURE__ */ (0, B.jsx)(Xo, {
												currentArchive: yn,
												previousArchive: bn
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "存档收入趋势",
													summary: `${xn.length} 个月 / 当前 ${X(tn)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Ta,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "存档支出趋势",
													summary: `当前支出 ${X(J.spendingActual)}`,
													children: /* @__PURE__ */ (0, B.jsx)(ms, {
														data: Aa,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "账户余额变化",
													summary: `当前账户 ${X(J.accountTotal)}`,
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: qa,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "净资产变化",
													summary: `当前净资产 ${X(J.netWorth)}`,
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: La,
														valueFormatter: X
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "当月余额变化",
													summary: "收入 - 支出 - 分配",
													children: /* @__PURE__ */ (0, B.jsx)(hs, {
														data: Xa,
														valueFormatter: X
													})
												})
											]
										})
									})
								}),
								f === "cloudSync" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "云同步",
									desc: "点击保存会把加密数据写入 GitHub Gist；另一台电脑可从这里恢复同一份数据。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsx)(Jo, {
											cloudPassphrase: He,
											cloudStatus: L,
											cloudSyncing: We,
											clearCloudSyncSettings: Lt,
											downloadCloudSync: Bt,
											settings: F,
											setCloudPassphrase: Ft,
											updateCloudSyncSettings: Mt,
											uploadCloudSync: () => void zt(!1)
										}),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [/* @__PURE__ */ (0, B.jsx)(Q, {
												title: "同步状态",
												summary: F.gistId ? "已配置 Gist" : "未创建云端存档",
												children: /* @__PURE__ */ (0, B.jsxs)("div", {
													className: "cloud-status-board",
													children: [
														/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "云端 Gist" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: F.gistId || "未创建" })] }),
														/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "自动同步" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: F.autoSync ? "开启" : "关闭" })] }),
														/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "打开自动恢复" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: F.rememberPassphrase ? "开启" : "关闭" })] }),
														/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "上次上传" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: F.lastPushedAt ? xo(F.lastPushedAt) : "暂无" })] }),
														/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "上次拉取" }), /* @__PURE__ */ (0, B.jsx)("strong", { children: F.lastPulledAt ? xo(F.lastPulledAt) : "暂无" })] })
													]
												})
											}), /* @__PURE__ */ (0, B.jsx)(Q, {
												title: "本机数据包",
												summary: `${T.length} 个月 / ${ze.length} 条月报`,
												children: /* @__PURE__ */ (0, B.jsx)(ps, {
													data: [
														{
															label: "收入月份",
															value: T.length,
															color: Y[0]
														},
														{
															label: "月度存档",
															value: ze.length,
															color: Y[1]
														},
														{
															label: "完整版本",
															value: Le.length,
															color: Y[3]
														},
														{
															label: "账户数量",
															value: O.length,
															color: Y[2]
														}
													],
													valueFormatter: (e) => `${e.toFixed(0)} 条`
												})
											})]
										})
									})
								}),
								f === "health" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "财务健康评分",
									desc: "100 分制，用现金流、应急金、负债、增长和趋势综合判断。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "health-score",
												style: { "--score": `${J.score}%` },
												children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: J.score }), /* @__PURE__ */ (0, B.jsx)("span", { children: "财务健康分" })]
											}),
											/* @__PURE__ */ (0, B.jsx)(ls, {
												emergencyMonthlyNeed: ge,
												emergencyMonths: he,
												addLiability: cr,
												deleteLiability: lr,
												liabilities: xe,
												setEmergencyMonthlyNeed: ve,
												setEmergencyMonths: _e,
												updateLiability: sr
											}),
											/* @__PURE__ */ (0, B.jsxs)("div", {
												className: "stat-strip",
												children: [
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "固定支出率",
														value: Za(J.fixedRatio)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "应急覆盖",
														value: `${J.emergencyCoverage.toFixed(1)}个月`
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "负债率",
														value: Za(J.debtRatio)
													}),
													/* @__PURE__ */ (0, B.jsx)(zo, {
														label: "投资盈亏",
														value: X(J.investmentPnL)
													})
												]
											})
										] }),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "健康维度拆解",
													summary: "五项分数",
													children: /* @__PURE__ */ (0, B.jsx)(ps, {
														data: pa,
														valueFormatter: (e) => `${e.toFixed(0)}分`,
														percentMode: !0
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "资产抗风险结构",
													summary: "账户 / 应急 / 负债",
													children: /* @__PURE__ */ (0, B.jsx)(ds, {
														data: oi,
														centerLabel: "覆盖",
														centerValue: `${J.emergencyCoverage.toFixed(1)}月`
													})
												}),
												/* @__PURE__ */ (0, B.jsx)(Q, {
													title: "风险矩阵",
													summary: "影响 × 紧迫",
													children: /* @__PURE__ */ (0, B.jsx)(bs, { data: ma })
												})
											]
										})
									})
								}),
								f === "future" && /* @__PURE__ */ (0, B.jsx)(Ro, {
									title: "数据能力",
									desc: "债务、保险、数据质量、规则引擎先放结构，等后续数据补齐再激活。",
									children: /* @__PURE__ */ (0, B.jsx)(Lo, {
										data: /* @__PURE__ */ (0, B.jsx)(us, {
											capabilities: Ae,
											updateCapability: wr
										}),
										charts: /* @__PURE__ */ (0, B.jsxs)("div", {
											className: "chart-grid two",
											children: [/* @__PURE__ */ (0, B.jsx)(Q, {
												title: "能力成熟度",
												summary: "未来模块占位评分",
												children: /* @__PURE__ */ (0, B.jsx)(ps, {
													data: wa,
													valueFormatter: (e) => `${e.toFixed(0)}分`,
													percentMode: !0
												})
											}), /* @__PURE__ */ (0, B.jsx)(Q, {
												title: "规则覆盖路线",
												summary: "自动分类 / 校验 / 提醒",
												children: /* @__PURE__ */ (0, B.jsx)(gs, {
													data: wa,
													valueFormatter: (e) => `${e.toFixed(0)}分`
												})
											})]
										})
									})
								})
							]
						}, f))
					})]
				})
			]
		})]
	});
}
function Io(e, t, n, r) {
	return t === "USD" ? e * n : t === "HKD" ? e * r : e;
}
function Lo({ data: e, charts: t }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "data-chart-layout",
		children: [/* @__PURE__ */ (0, B.jsxs)("section", {
			className: "data-pane",
			children: [/* @__PURE__ */ (0, B.jsx)("div", {
				className: "pane-label",
				children: "数据区"
			}), e]
		}), /* @__PURE__ */ (0, B.jsxs)("section", {
			className: "chart-pane",
			children: [/* @__PURE__ */ (0, B.jsx)("div", {
				className: "pane-label",
				children: "图表区"
			}), t]
		})]
	});
}
function Ro({ title: e, desc: t, children: n }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("div", {
		className: "section-title",
		children: /* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("h2", { children: e }), /* @__PURE__ */ (0, B.jsx)("p", { children: t })] })
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "module-body",
		children: n
	})] });
}
function zo({ label: e, value: t }) {
	return /* @__PURE__ */ (0, B.jsxs)("article", {
		className: "stat-card",
		children: [/* @__PURE__ */ (0, B.jsx)("span", { children: e }), /* @__PURE__ */ (0, B.jsx)("strong", { children: t })]
	});
}
function Bo({ records: e, selectedMonth: t, onAddMonth: n, onChange: r, onDeleteSelectedMonth: i }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "month-selector-shell",
		children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: "month-selector",
			"aria-label": "月份切换",
			children: e.map((e) => /* @__PURE__ */ (0, B.jsxs)("button", {
				className: e.id === t ? "active" : "",
				type: "button",
				onClick: () => r(e.id),
				children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: $a(e.label) }), /* @__PURE__ */ (0, B.jsx)("span", { children: e.id === t ? "当前" : "切换" })]
			}, e.id))
		}), (n || i) && /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "month-selector-actions",
			children: [n && /* @__PURE__ */ (0, B.jsx)("button", {
				className: "secondary-button",
				type: "button",
				onClick: n,
				children: "新增月份"
			}), i && /* @__PURE__ */ (0, B.jsx)("button", {
				className: "danger-button",
				disabled: e.length <= 1,
				type: "button",
				onClick: i,
				children: "删除当前月"
			})]
		})]
	});
}
function Q({ title: e, summary: t, children: n, className: r = "" }) {
	return /* @__PURE__ */ (0, B.jsxs)("article", {
		className: `chart-panel ${r}`.trim(),
		children: [/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "chart-head",
			children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: e }), /* @__PURE__ */ (0, B.jsx)("span", { children: t })]
		}), n]
	});
}
function Vo({ value: e, onChange: t, min: n = 0, max: r, step: i = 100, ariaLabel: a }) {
	return /* @__PURE__ */ (0, B.jsx)("input", {
		"aria-label": a,
		className: "table-input",
		inputMode: "decimal",
		max: r,
		min: n,
		step: i,
		type: "number",
		value: Number.isFinite(e) ? e : 0,
		onChange: (e) => t(Xa(e.target.value))
	});
}
function Ho({ value: e, onChange: t, ariaLabel: n, placeholder: r }) {
	return /* @__PURE__ */ (0, B.jsx)("input", {
		"aria-label": n,
		className: "table-input text",
		placeholder: r,
		type: "text",
		value: e,
		onChange: (e) => t(e.target.value)
	});
}
function Uo({ value: e, onChange: t, ariaLabel: n }) {
	return /* @__PURE__ */ (0, B.jsx)("input", {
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
function Wo({ value: e, options: t, onChange: n, ariaLabel: r }) {
	return /* @__PURE__ */ (0, B.jsx)("select", {
		className: "table-input",
		"aria-label": r,
		value: e,
		onChange: (e) => n(e.target.value),
		children: t.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
			value: e,
			children: e
		}, e))
	});
}
function Go({ checked: e, onChange: t, ariaLabel: n }) {
	return /* @__PURE__ */ (0, B.jsx)("input", {
		"aria-label": n,
		checked: e,
		className: "table-check",
		type: "checkbox",
		onChange: (e) => t(e.target.checked)
	});
}
function Ko({ title: e, meta: t, action: n }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "table-toolbar",
		children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: e }), /* @__PURE__ */ (0, B.jsx)("span", { children: t })] }), n]
	});
}
function qo({ records: e, selectedMonth: t, onSelect: n, addMonthRecord: r, deleteMonthRecord: i, updateMonthRecord: a }) {
	let o = e.find((e) => e.id === t) ?? e[0];
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "月度收入底表",
		meta: `${e.length} 个月 / 当前 ${o.label} / 实际收入 ${X(Z(o))}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增月份"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "月份" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "工资到账记录" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "到账日" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "炒股月结" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "其他收入" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "实际收入" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "状态" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((r) => /* @__PURE__ */ (0, B.jsxs)("tr", {
				className: r.id === t ? "selected-row" : "",
				children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
						className: "row-select-button",
						type: "button",
						onClick: () => n(r.id),
						children: r.label
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${r.label} 工资`,
						value: r.salary,
						onChange: (e) => a(r.id, { salary: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${r.label} 到账日`,
						max: 31,
						min: 1,
						step: 1,
						value: r.payday,
						onChange: (e) => a(r.id, { payday: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${r.label} 炒股月结`,
						value: r.stockIncome,
						onChange: (e) => a(r.id, { stockIncome: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${r.label} 其他收入`,
						value: r.otherIncome,
						onChange: (e) => a(r.id, { otherIncome: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: "calculated-cell",
						children: X(Z(r))
					}),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("span", {
						className: r.id === t ? "pill good" : "pill",
						children: r.id === t ? "当前" : "可选"
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function Jo({ settings: e, cloudPassphrase: t, cloudStatus: n, cloudSyncing: r, updateCloudSyncSettings: i, setCloudPassphrase: a, uploadCloudSync: o, downloadCloudSync: s, clearCloudSyncSettings: c }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "云同步连接",
		meta: e.gistId ? `Gist ${e.gistId}` : "首次上传会自动创建私密 Gist",
		action: /* @__PURE__ */ (0, B.jsx)("span", {
			className: e.autoSync ? "pill good" : "pill",
			children: e.autoSync ? "自动云同步" : "手动同步"
		})
	}), /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "cloud-sync-card",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "form-grid cloud-sync-form",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "Gist ID" }), /* @__PURE__ */ (0, B.jsx)("input", {
							autoComplete: "off",
							placeholder: "首次上传可留空",
							value: e.gistId,
							onChange: (e) => i({ gistId: e.target.value.trim() })
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "GitHub Token" }), /* @__PURE__ */ (0, B.jsx)("input", {
							autoComplete: "off",
							placeholder: "需要 gist 权限",
							type: "password",
							value: e.token,
							onChange: (e) => i({ token: e.target.value.trim() })
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "同步密码" }), /* @__PURE__ */ (0, B.jsx)("input", {
							autoComplete: "new-password",
							placeholder: e.rememberPassphrase ? "已选择本机保存" : "默认不保存",
							type: "password",
							value: t,
							onChange: (e) => a(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field cloud-switch-field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "自动云同步" }), /* @__PURE__ */ (0, B.jsxs)("span", {
							className: "cloud-switch-row",
							children: [/* @__PURE__ */ (0, B.jsx)("input", {
								checked: e.autoSync,
								type: "checkbox",
								onChange: (e) => i({ autoSync: e.target.checked })
							}), /* @__PURE__ */ (0, B.jsx)("em", { children: e.autoSync ? "已开启" : "已关闭" })]
						})]
					}),
					/* @__PURE__ */ (0, B.jsxs)("label", {
						className: "field cloud-switch-field",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: "打开时自动恢复" }), /* @__PURE__ */ (0, B.jsxs)("span", {
							className: "cloud-switch-row",
							children: [/* @__PURE__ */ (0, B.jsx)("input", {
								checked: e.rememberPassphrase,
								type: "checkbox",
								onChange: (e) => i({ rememberPassphrase: e.target.checked })
							}), /* @__PURE__ */ (0, B.jsx)("em", { children: e.rememberPassphrase ? "本机记住密码" : "需手动输入密码" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "cloud-sync-actions",
				children: [
					/* @__PURE__ */ (0, B.jsx)("button", {
						className: "primary-button",
						disabled: r,
						type: "button",
						onClick: o,
						children: "保存到云端"
					}),
					/* @__PURE__ */ (0, B.jsx)("button", {
						className: "secondary-button",
						disabled: r,
						type: "button",
						onClick: s,
						children: "恢复云端数据"
					}),
					/* @__PURE__ */ (0, B.jsx)("button", {
						className: "danger-button",
						disabled: r && !e.gistId,
						type: "button",
						onClick: c,
						children: "断开本机配置"
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "cloud-sync-status",
				children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: r ? "同步中…" : n }), /* @__PURE__ */ (0, B.jsx)("span", { children: "云端内容使用同步密码加密；Token 和可选保存的同步密码只保存在当前浏览器。" })]
			})
		]
	})] });
}
function Yo({ archives: e, currentArchive: t, selectedMonth: n, saveMonthlyArchive: r, deleteMonthlyArchive: i, onSelectMonth: a }) {
	let o = [...e].sort((e, t) => t.monthId.localeCompare(e.monthId) || t.savedAt.localeCompare(e.savedAt)), s = e.find((e) => e.monthId === n), c = To(e, n), l = c ? t.income - c.income : 0, u = c ? t.spending - c.spending : 0, d = c ? t.accountTotal - c.accountTotal : 0, f = c ? t.netWorth - c.netWorth : 0;
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)(Ko, {
			title: "月度存档底表",
			meta: `${e.length} 条月报 / 当前 ${t.label}${s ? " 已保存" : " 未保存"}`,
			action: /* @__PURE__ */ (0, B.jsx)("button", {
				className: "primary-button",
				type: "button",
				onClick: () => void r(),
				children: "保存当前月报"
			})
		}),
		/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "archive-current-grid",
			"aria-label": "当前月报预览",
			children: [
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "当前收入" }),
						/* @__PURE__ */ (0, B.jsx)("strong", { children: X(t.income) }),
						/* @__PURE__ */ (0, B.jsx)("em", {
							className: c ? Co(l) : "",
							children: c ? So(l) : "等待上月月报"
						})
					]
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "当前支出" }),
						/* @__PURE__ */ (0, B.jsx)("strong", { children: X(t.spending) }),
						/* @__PURE__ */ (0, B.jsx)("em", { children: c ? So(u) : "等待上月月报" })
					]
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "账户余额" }),
						/* @__PURE__ */ (0, B.jsx)("strong", { children: X(t.accountTotal) }),
						/* @__PURE__ */ (0, B.jsx)("em", {
							className: c ? Co(d) : "",
							children: c ? So(d) : "等待上月月报"
						})
					]
				}),
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "archive-current-metric",
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: "净资产" }),
						/* @__PURE__ */ (0, B.jsx)("strong", { children: X(t.netWorth) }),
						/* @__PURE__ */ (0, B.jsx)("em", {
							className: c ? Co(f) : "",
							children: c ? So(f) : "等待上月月报"
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, B.jsx)("div", {
			className: "table-wrap spreadsheet-wrap",
			children: /* @__PURE__ */ (0, B.jsxs)("table", {
				className: "spreadsheet-table monthly-archive-table",
				children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("th", { children: "月份" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "保存时间" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "收入" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "支出" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "资产分配" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "当月余额" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "账户余额" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "净资产" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "环比变化" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
				] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [o.length === 0 && /* @__PURE__ */ (0, B.jsx)("tr", { children: /* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					colSpan: 10,
					children: "还没有月度存档。确认当月数据后点击“保存当前月报”。"
				}) }), o.map((t) => {
					let r = To(e, t.monthId), o = r ? t.income - r.income : 0, s = r ? t.spending - r.spending : 0, c = r ? t.accountTotal - r.accountTotal : 0, l = r ? t.netWorth - r.netWorth : 0;
					return /* @__PURE__ */ (0, B.jsxs)("tr", {
						className: t.monthId === n ? "selected-row" : "",
						children: [
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
								className: "row-select-button",
								type: "button",
								onClick: () => a(t.monthId),
								children: t.label
							}) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: xo(t.savedAt) }),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: "calculated-cell",
								children: X(t.income)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: "calculated-cell",
								children: X(t.spending)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: "calculated-cell",
								children: X(t.allocation)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: Co(t.surplus),
								children: X(t.surplus)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: "calculated-cell",
								children: X(t.accountTotal)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: "calculated-cell",
								children: X(t.netWorth)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", { children: r ? /* @__PURE__ */ (0, B.jsxs)("div", {
								className: "archive-change-stack",
								children: [
									/* @__PURE__ */ (0, B.jsxs)("span", {
										className: Co(o),
										children: ["收入 ", So(o)]
									}),
									/* @__PURE__ */ (0, B.jsxs)("span", { children: ["支出 ", So(s)] }),
									/* @__PURE__ */ (0, B.jsxs)("span", {
										className: Co(c),
										children: ["账户 ", So(c)]
									}),
									/* @__PURE__ */ (0, B.jsxs)("span", {
										className: Co(l),
										children: ["净资产 ", So(l)]
									})
								]
							}) : /* @__PURE__ */ (0, B.jsx)("span", {
								className: "pill",
								children: "首月基准"
							}) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function Xo({ currentArchive: e, previousArchive: t }) {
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
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "账户余额变化",
		meta: t ? `${t.label} → ${e.label}` : "保存至少两个不同月份后显示账户环比"
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table account-change-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "账户" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "用途" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "上次月报" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "当前月报" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "变化" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "状态" })
			] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [!t && /* @__PURE__ */ (0, B.jsx)("tr", { children: /* @__PURE__ */ (0, B.jsx)("td", {
				className: "calculated-cell",
				colSpan: 6,
				children: "暂无上一个月份的月报。保存两个不同月份后，这里会显示每个账户的增减。"
			}) }), t && i.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsxs)("td", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: e.name }), /* @__PURE__ */ (0, B.jsx)("span", {
					className: "table-subtext",
					children: e.type
				})] }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: e.purpose || "未填写" }),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					children: X(e.previousBalance)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					children: X(e.currentBalance)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: Co(e.delta),
					children: So(e.delta)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("span", {
					className: e.status === "持平" ? "pill" : "pill good",
					children: e.status
				}) })
			] }, e.id))] })]
		})
	})] });
}
function Zo({ accountTotal: e, addCashflowCustomItem: t, monthlyInflow: n, monthlyOutflow: r, rows: i }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "现金流参数底表",
		meta: `月流入 ${X(n)} / 月流出 ${X(r)} / 期初现金 ${X(e)}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: t,
			children: "新增现金流"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "口径" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [i.length === 0 && /* @__PURE__ */ (0, B.jsx)("tr", { children: /* @__PURE__ */ (0, B.jsx)("td", {
				className: "calculated-cell",
				colSpan: 4,
				children: "暂无现金流行，点击新增现金流开始录入。"
			}) }), i.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("td", { children: e.onNameChange ? /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${e.name} 项目`,
					value: e.name,
					onChange: e.onNameChange
				}) : e.name }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: e.readonlyAmount || !e.onAmountChange ? /* @__PURE__ */ (0, B.jsx)("span", {
					className: "calculated-cell",
					children: X(e.amount)
				}) : /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${e.name} 数值`,
					value: e.amount,
					onChange: e.onAmountChange
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: e.onDirectionChange ? /* @__PURE__ */ (0, B.jsx)(Wo, {
					ariaLabel: `${e.name} 口径`,
					options: ["现金流出", "计入预测"],
					value: e.direction === "inflow" ? "计入预测" : "现金流出",
					onChange: (t) => e.onDirectionChange?.(t === "计入预测" ? "inflow" : "outflow")
				}) : e.source }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: e.onDelete ? /* @__PURE__ */ (0, B.jsx)("button", {
					className: "danger-button compact",
					type: "button",
					onClick: e.onDelete,
					children: "删除"
				}) : /* @__PURE__ */ (0, B.jsx)("span", {
					className: "calculated-cell",
					children: "自动同步"
				}) })
			] }, e.id))] })]
		})
	})] });
}
function Qo({ accounts: e, total: t, liquidAccountTotal: n, updateAccount: r, addAccount: i, deleteAccount: a, reorderAccount: o }) {
	let [s, c] = (0, D.useState)(null);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "账户底表",
		meta: `${e.length} 个账户 / 合计 ${X(t)} / 可提取（含专项）${X(n)}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: i,
			children: "新增账户"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", {
					className: "drag-column",
					children: "排序"
				}),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "账户名称" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "类型" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "余额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "用途" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "可提取" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "计入个人现金" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((t, n) => /* @__PURE__ */ (0, B.jsxs)("tr", {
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
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: "drag-column",
						children: /* @__PURE__ */ (0, B.jsx)("span", {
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
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `${t.name} 账户名称`,
						value: t.name,
						onChange: (e) => r(t.id, { name: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `${t.name} 类型`,
						value: t.type,
						onChange: (e) => r(t.id, { type: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${t.name} 余额`,
						value: t.balance,
						onChange: (e) => r(t.id, { balance: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `${t.name} 用途`,
						value: t.purpose,
						onChange: (e) => r(t.id, { purpose: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Go, {
						ariaLabel: `${t.name} 可提取`,
						checked: t.liquid,
						onChange: (e) => r(t.id, { liquid: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Go, {
						ariaLabel: `${t.name} 计入个人现金`,
						checked: t.includedInPersonal !== !1,
						onChange: (e) => r(t.id, { includedInPersonal: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function $o({ holdings: e, fxUsd: t, fxHkd: n, updateHolding: r, addHolding: i, deleteHolding: a }) {
	let o = e.reduce((e, r) => e + Io(r.value, r.currency, t, n), 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "投资持仓底表",
		meta: `持仓 ${e.length} 项 / 市值 ${X(o)}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: i,
			children: "新增持仓"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "名称" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "市场" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "币种" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "成本" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "当前市值" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "折人民币" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "盈亏" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((i) => {
				let o = Io(i.value, i.currency, t, n), s = Io(i.cost, i.currency, t, n);
				return /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `${i.name} 名称`,
						value: i.name,
						onChange: (e) => r(i.id, { name: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Wo, {
						ariaLabel: `${i.name} 市场`,
						options: [
							"A股",
							"美股",
							"港股"
						],
						value: i.market,
						onChange: (e) => r(i.id, { market: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Wo, {
						ariaLabel: `${i.name} 币种`,
						options: [
							"CNY",
							"USD",
							"HKD"
						],
						value: i.currency,
						onChange: (e) => r(i.id, { currency: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${i.name} 成本`,
						value: i.cost,
						onChange: (e) => r(i.id, { cost: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${i.name} 当前市值`,
						value: i.value,
						onChange: (e) => r(i.id, { value: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: "calculated-cell",
						children: X(o)
					}),
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: o >= s ? "positive" : "negative",
						children: X(o - s)
					}),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function es({ balanceAssets: e, totalAssets: t, updateBalanceAsset: n, addBalanceAsset: r, deleteBalanceAsset: i }) {
	let a = e.reduce((e, t) => e + t.amount, 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "资产底表",
		meta: `${e.length} 项 / 补录资产 ${X(a)} / 总资产 ${X(t)}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增资产"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "资产项" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "说明" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "占总资产" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((r) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${r.name} 资产项`,
					value: r.name,
					onChange: (e) => n(r.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${r.name} 资产金额`,
					value: r.amount,
					onChange: (e) => n(r.id, { amount: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${r.name} 资产说明`,
					value: r.note,
					onChange: (e) => n(r.id, { note: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					children: Za(t ? r.amount / t : 0)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function ts({ liabilities: e, updateLiability: t, addLiability: n, deleteLiability: r }) {
	let i = e.reduce((e, t) => e + t.amount, 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "负债底表",
		meta: `${e.length} 项 / 总负债 ${X(i)}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: n,
			children: "新增负债"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "负债项" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "占比" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((n) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${n.name} 负债项`,
					value: n.name,
					onChange: (e) => t(n.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${n.name} 金额`,
					value: n.amount,
					onChange: (e) => t(n.id, { amount: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					children: Za(i ? n.amount / i : 0)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function ns({ saveAction: e, accountCount: t, emergencyFund: n, setEmergencyFund: r, emergencyMonths: i, setEmergencyMonths: a, emergencyMonthlyNeed: o, setEmergencyMonthlyNeed: s }) {
	let c = o * i;
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "应急金底表",
		meta: `目标 ${X(c)} / 当前 ${X(n)} / ${t ? `${t} 个应急账户实时余额` : "手动参考余额，未关联账户"}`,
		action: e
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "结果" })
			] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [
				/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: "当前应急金" }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: t > 1 ? /* @__PURE__ */ (0, B.jsxs)("span", {
						className: "calculated-cell",
						children: [X(n), "（账户管理汇总）"]
					}) : /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: "当前应急金",
						value: n,
						onChange: r
					}) }),
					/* @__PURE__ */ (0, B.jsxs)("td", {
						className: "calculated-cell",
						children: [
							"覆盖 ",
							o ? (n / o).toFixed(1) : "0.0",
							" 月"
						]
					})
				] }),
				/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: "目标覆盖月数" }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: "目标覆盖月数",
						step: 1,
						value: i,
						onChange: a
					}) }),
					/* @__PURE__ */ (0, B.jsxs)("td", {
						className: "calculated-cell",
						children: [i, " 个月"]
					})
				] }),
				/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: "月均必要支出" }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: "月均必要支出",
						value: o,
						onChange: s
					}) }),
					/* @__PURE__ */ (0, B.jsxs)("td", {
						className: "calculated-cell",
						children: ["缺口 ", X(Math.max(0, c - n))]
					})
				] })
			] })]
		})
	})] });
}
function rs({ baseDate: e, reminders: t, updateReminder: n, addReminder: r, deleteReminder: i }) {
	let a = t.reduce((e, t) => e + t.amount, 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "提醒底表",
		meta: `${t.length} 条 / 金额 ${K(a)} / 北京时间 ${e}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增提醒"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "事项" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "日期" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "金额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "类型" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "距离" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: t.map((r) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${r.name} 事项`,
					value: r.name,
					onChange: (e) => n(r.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Uo, {
					ariaLabel: `${r.name} 日期`,
					value: r.date,
					onChange: (e) => n(r.id, { date: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${r.name} 金额`,
					value: r.amount,
					onChange: (e) => n(r.id, { amount: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${r.name} 类型`,
					value: r.kind,
					onChange: (e) => n(r.id, { kind: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					children: Object.hasOwn(r.payments ?? {}, r.date.slice(0, 7)) ? `已缴费 ${r.payments?.[r.date.slice(0, 7)] ?? ""}` : cn(r.date, e)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function is({ goals: e, accounts: t, updateGoal: n, addGoal: r, deleteGoal: i }) {
	let a = e.reduce((e, t) => e + t.target, 0), o = e.reduce((e, t) => e + t.current, 0), s = e.reduce((e, t) => e + t.actualMonthly, 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "目标底表",
		meta: `当前 ${X(o)} / 目标 ${X(a)} / 本月实际投入 ${X(s)}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: r,
			children: "新增目标"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "目标" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "目标金额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "当前金额" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "每月预期准备" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "本月实际投入" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "进度" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((r) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${r.name} 名称`,
					value: r.name,
					onChange: (e) => n(r.id, { name: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${r.name} 目标金额`,
					value: r.target,
					onChange: (e) => n(r.id, { target: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: tr(r, e, t).mode === "accounts" ? /* @__PURE__ */ (0, B.jsxs)("span", {
					className: "calculated-cell",
					children: [X(r.current), /* @__PURE__ */ (0, B.jsx)("small", { children: tr(r, e, t).label })]
				}) : /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${r.name} 当前金额`,
					value: r.current,
					onChange: (e) => n(r.id, { current: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${r.name} 每月预期准备`,
					value: r.monthly,
					onChange: (e) => n(r.id, { monthly: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${r.name} 本月实际投入`,
					value: r.actualMonthly,
					onChange: (e) => n(r.id, { actualMonthly: e })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", {
					className: "calculated-cell",
					children: Za(r.target ? r.current / r.target : 0)
				}),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function as({ accounts: e, buckets: t, updateFundBucket: n, addFundBucket: r, deleteFundBucket: i, investmentReserve: a, liquidAfterBuckets: o, monthlyNeed: s }) {
	let c = t.reduce((e, t) => e + t.target, 0), l = t.reduce((e, t) => e + t.current, 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)(Ko, {
			title: "大花费项目底表",
			meta: `目标 ${X(c)} / 实际 ${X(l)} / 每月还需 ${X(s)} / 项目后现金 ${X(o)}`,
			action: /* @__PURE__ */ (0, B.jsx)("button", {
				className: "secondary-button",
				type: "button",
				onClick: r,
				children: "新增大花费项目"
			})
		}),
		/* @__PURE__ */ (0, B.jsxs)("div", {
			className: "auto-bucket-row",
			children: [/* @__PURE__ */ (0, B.jsxs)("strong", { children: ["自动锁定：投资待投金 ", X(a)] }), /* @__PURE__ */ (0, B.jsx)("span", { children: "应急、旅游、学习、家庭专户也计占用；关联同一账户的项目不重复扣款。未关联项目按额外占用计。" })]
		}),
		/* @__PURE__ */ (0, B.jsx)("p", {
			className: "table-subtext",
			children: "预算日期不入账。实付按10日至次月9日归属账期，10日前付款计入上一账期，不再锁定项目资金；已记入支出账本的项目不重复计入。"
		}),
		/* @__PURE__ */ (0, B.jsx)("div", {
			className: "table-wrap spreadsheet-wrap",
			children: /* @__PURE__ */ (0, B.jsxs)("table", {
				className: "spreadsheet-table fund-bucket-table",
				children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("th", { children: "大花费项目" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "类型" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "预算日期" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "实际日期（付款）" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "目标" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "实际" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "资金所在账户" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "已计入支出账本" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "缺口" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "每月需补" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "锁定" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "备注" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
				] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: t.map((r) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `${r.name} 名称`,
						value: r.name,
						onChange: (e) => n(r.id, { name: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Wo, {
						ariaLabel: `${r.name} 类型`,
						options: La,
						value: r.kind,
						onChange: (e) => n(r.id, { kind: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Uo, {
						ariaLabel: `${r.name} 预算日期`,
						value: r.dueDate,
						onChange: (e) => n(r.id, { dueDate: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Uo, {
						ariaLabel: `${r.name} 实际日期`,
						value: r.actualDate ?? "",
						onChange: (e) => n(r.id, { actualDate: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${r.name} 目标`,
						value: r.target,
						onChange: (e) => n(r.id, { target: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `${r.name} 实际`,
						value: r.current,
						onChange: (e) => n(r.id, { current: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsxs)("select", {
						"aria-label": `${r.name} 资金所在账户`,
						value: r.fundingAccountId ?? "",
						onChange: (e) => n(r.id, { fundingAccountId: e.target.value }),
						children: [
							/* @__PURE__ */ (0, B.jsx)("option", {
								value: "",
								children: "未关联（另占通用现金）"
							}),
							r.fundingAccountId && !e.some((e) => e.id === r.fundingAccountId) && /* @__PURE__ */ (0, B.jsx)("option", {
								value: r.fundingAccountId,
								children: "原账户已删除，待核对"
							}),
							e.map((e) => /* @__PURE__ */ (0, B.jsxs)("option", {
								value: e.id,
								children: [
									e.name,
									so(e) ? "（专项）" : "",
									e.liquid ? "" : "（不可提取）"
								]
							}, e.id))
						]
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Go, {
						ariaLabel: `${r.name} 已计入支出账本`,
						checked: !!r.includedInLedger,
						onChange: (e) => n(r.id, { includedInLedger: e })
					}) }),
					/* @__PURE__ */ (0, B.jsxs)("td", { children: [/* @__PURE__ */ (0, B.jsx)("span", {
						className: r.gap > 0 ? "negative" : "positive",
						children: X(r.gap)
					}), /* @__PURE__ */ (0, B.jsx)("span", {
						className: "table-subtext",
						children: r.status
					})] }),
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: "calculated-cell",
						children: X(r.monthlyNeed)
					}),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Go, {
						ariaLabel: `${r.name} 锁定`,
						checked: r.locked,
						onChange: (e) => n(r.id, { locked: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `${r.name} 备注`,
						value: r.note,
						onChange: (e) => n(r.id, { note: e })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function os({ liquidity: e }) {
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "liquidity-summary",
		"aria-label": "可动用现金核对",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "stat-strip",
				children: [
					/* @__PURE__ */ (0, B.jsx)(zo, {
						label: "可提取账户余额",
						value: X(e.liquidCash)
					}),
					/* @__PURE__ */ (0, B.jsx)(zo, {
						label: "专项账户占用",
						value: X(e.accountReserved)
					}),
					/* @__PURE__ */ (0, B.jsx)(zo, {
						label: "项目追加锁定",
						value: X(e.projectReserved)
					}),
					/* @__PURE__ */ (0, B.jsx)(zo, {
						label: "可自由动用",
						value: X(e.available)
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsxs)("details", {
				className: "liquidity-details",
				children: [/* @__PURE__ */ (0, B.jsx)("summary", { children: "资金占用明细" }), /* @__PURE__ */ (0, B.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, B.jsxs)("table", {
						className: "spreadsheet-table",
						children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", { children: "账户或项目" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "占用" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "口径" })
						] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [e.deductions.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("td", { children: e.name }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: X(e.amount) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: e.source })
						] }, e.id)), !e.deductions.length && /* @__PURE__ */ (0, B.jsx)("tr", { children: /* @__PURE__ */ (0, B.jsx)("td", {
							colSpan: 3,
							children: "暂无已识别专项占用"
						}) })] })]
					})
				})]
			}),
			e.unlinkedCount > 0 && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "table-subtext",
				children: [e.unlinkedCount, " 个项目的实际金额尚未关联账户，暂按额外占用扣减；若钱已在专项账户中，当前可动用金额可能偏低。"]
			}),
			e.overallocated > 0 && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "negative",
				role: "alert",
				children: [
					"关联项目超过账户余额 ",
					X(e.overallocated),
					"，请核对实际金额。"
				]
			}),
			e.available < 0 && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "negative",
				role: "alert",
				children: [
					"资金占用超出可提取余额 ",
					X(-e.available),
					"。"
				]
			})
		]
	});
}
function ss({ sections: e, reportText: t, copyStatus: n, onCopy: r }) {
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "monthly-report-panel",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "monthly-report-head",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: "本月财务分析报告" }), /* @__PURE__ */ (0, B.jsx)("span", { children: n })] }), /* @__PURE__ */ (0, B.jsx)("button", {
					className: "secondary-button",
					type: "button",
					onClick: r,
					children: "复制报告"
				})]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "report-section-grid",
				children: e.map((e) => /* @__PURE__ */ (0, B.jsxs)("article", {
					className: `report-section ${e.tone}`,
					children: [
						/* @__PURE__ */ (0, B.jsx)("span", { children: e.title }),
						/* @__PURE__ */ (0, B.jsx)("strong", { children: e.summary }),
						/* @__PURE__ */ (0, B.jsx)("p", { children: e.detail }),
						/* @__PURE__ */ (0, B.jsx)("em", { children: e.action })
					]
				}, e.title))
			}),
			/* @__PURE__ */ (0, B.jsx)("pre", {
				className: "monthly-report-text",
				children: t
			})
		]
	});
}
function cs({ rows: e, income: t, spending: n, allocation: r, surplus: i }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "报表自动同步表",
		meta: `收入 ${X(t)} / 含预留支出 ${X(n)}（其中基金预留 ${X(r)}）/ 可用结余 ${X(i)}`
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "占收入" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "流向" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "来源" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((e) => {
				let n = t ? e.amount / t : 0, r = `calculated-cell ${e.amount < 0 ? "negative" : ""}`.trim();
				return /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: e.name }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("span", {
						className: r,
						children: X(e.amount)
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("span", {
						className: r,
						children: Qa(n)
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: e.flow }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: e.source })
				] }, e.id);
			}) })]
		})
	})] });
}
function ls({ emergencyMonths: e, setEmergencyMonths: t, emergencyMonthlyNeed: n, setEmergencyMonthlyNeed: r, liabilities: i, updateLiability: a, addLiability: o, deleteLiability: s }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "健康评分输入底表",
		meta: `目标覆盖 ${e} 月 / 负债 ${X(i.reduce((e, t) => e + t.amount, 0))}`,
		action: /* @__PURE__ */ (0, B.jsx)("button", {
			className: "secondary-button",
			type: "button",
			onClick: o,
			children: "新增负债"
		})
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "项目" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "数值" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "影响" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
			] }) }), /* @__PURE__ */ (0, B.jsxs)("tbody", { children: [
				/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: "目标覆盖月数" }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: "健康目标覆盖月数",
						step: 1,
						value: e,
						onChange: t
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: "抗风险能力" }),
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: "calculated-cell",
						children: "固定项"
					})
				] }),
				/* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: "月均必要支出" }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: "健康月均必要支出",
						value: n,
						onChange: r
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: "应急覆盖" }),
					/* @__PURE__ */ (0, B.jsx)("td", {
						className: "calculated-cell",
						children: "固定项"
					})
				] }),
				i.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
						ariaLabel: `健康 ${e.name} 负债项`,
						value: e.name,
						onChange: (t) => a(e.id, { name: t })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
						ariaLabel: `健康 ${e.name} 金额`,
						value: e.amount,
						onChange: (t) => a(e.id, { amount: t })
					}) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: "负债率" }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function us({ capabilities: e, updateCapability: t }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(Ko, {
		title: "数据能力底表",
		meta: `平均成熟度 ${(e.reduce((e, t) => e + t.score, 0) / Math.max(e.length, 1)).toFixed(0)} 分`
	}), /* @__PURE__ */ (0, B.jsx)("div", {
		className: "table-wrap spreadsheet-wrap",
		children: /* @__PURE__ */ (0, B.jsxs)("table", {
			className: "spreadsheet-table",
			children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("th", { children: "能力" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "成熟度" }),
				/* @__PURE__ */ (0, B.jsx)("th", { children: "状态" })
			] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Ho, {
					ariaLabel: `${e.name} 名称`,
					value: e.name,
					onChange: (n) => t(e.id, { name: n })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
					ariaLabel: `${e.name} 成熟度`,
					max: 100,
					step: 1,
					value: e.score,
					onChange: (n) => t(e.id, { score: Ya(n) })
				}) }),
				/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("span", {
					className: e.score >= 70 ? "pill good" : e.score >= 40 ? "pill warn" : "pill",
					children: e.score >= 70 ? "可用" : e.score >= 40 ? "建设中" : "待补齐"
				}) })
			] }, e.id)) })]
		})
	})] });
}
function ds({ data: e, centerLabel: t, centerValue: n }) {
	let r = e.filter((e) => e.value > 0), i = r.reduce((e, t) => e + t.value, 0), a = r.map((e) => i ? e.value / i * 100 : 0), o = a.map((e, t) => a.slice(0, t).reduce((e, t) => e + t, 0)), s = r.map((e, t) => {
		let n = a[t] ?? 0, r = o[t] ?? 0, i = ((r + n / 2) / 100 * 360 - 90) * (Math.PI / 180), s = Math.cos(i), c = Math.sin(i), l = s >= 0 ? "right" : "left";
		return {
			...e,
			color: e.color ?? Y[t % Y.length],
			share: n,
			start: r,
			anchorX: 110 + s * 36.5,
			anchorY: 66 + c * 36.5,
			elbowX: 110 + s * 45,
			elbowY: 66 + c * 45,
			labelX: l === "right" ? 174 : 46,
			lineEndX: l === "right" ? 164 : 56,
			side: l,
			y: Ya(66 + c * 53, 18, 114)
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
		detail: e.detail?.includes("%") ? e.detail : `${Za(e.value / Math.max(i, 1))} / ${X(e.value)}${e.detail ? ` / ${e.detail}` : ""}`
	})) : [{
		label: "暂无数据",
		value: 1,
		color: "#b8c4d4",
		detail: "0%"
	}];
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "donut-layout",
		children: [/* @__PURE__ */ (0, B.jsxs)("svg", {
			className: "donut-chart",
			viewBox: "0 0 220 132",
			role: "img",
			"aria-label": `${t} ${n}`,
			children: [
				/* @__PURE__ */ (0, B.jsx)("circle", {
					cx: 110,
					cy: 66,
					r: 31,
					fill: "none",
					stroke: "#e5edf5",
					strokeWidth: 11
				}),
				i > 0 && s.map((e) => /* @__PURE__ */ (0, B.jsx)("circle", {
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
				l.map((e) => /* @__PURE__ */ (0, B.jsxs)("g", {
					className: "donut-annotation",
					children: [
						/* @__PURE__ */ (0, B.jsx)("polyline", { points: `${e.anchorX},${e.anchorY} ${e.elbowX},${e.elbowY} ${e.lineEndX},${e.y}` }),
						/* @__PURE__ */ (0, B.jsx)("title", { children: `${e.label} ${Za(e.value / Math.max(i, 1))}` }),
						/* @__PURE__ */ (0, B.jsxs)("text", {
							textAnchor: e.side === "right" ? "start" : "end",
							x: e.labelX,
							y: e.y + 2,
							children: [/* @__PURE__ */ (0, B.jsx)("tspan", {
								className: "donut-annotation-label",
								x: e.labelX,
								y: e.y - 2,
								children: e.label
							}), /* @__PURE__ */ (0, B.jsx)("tspan", {
								className: "donut-annotation-percent",
								x: e.labelX,
								y: e.y + 7,
								children: `${Math.round(e.share)}%`
							})]
						})
					]
				}, `${e.label}-${e.share}`)),
				/* @__PURE__ */ (0, B.jsx)("text", {
					className: "donut-value",
					x: 110,
					y: 62,
					children: n
				}),
				/* @__PURE__ */ (0, B.jsx)("text", {
					className: "donut-label",
					x: 110,
					y: 76,
					children: t
				})
			]
		}), /* @__PURE__ */ (0, B.jsx)(fs, {
			data: u,
			valueFormatter: X
		})]
	});
}
function fs({ data: e, valueFormatter: t }) {
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "legend",
		children: e.map((e, n) => /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "legend-item",
			children: [/* @__PURE__ */ (0, B.jsx)("span", {
				className: "legend-dot",
				style: { backgroundColor: e.color ?? Y[n % Y.length] }
			}), /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "legend-copy",
				children: [/* @__PURE__ */ (0, B.jsx)("strong", { children: e.label }), /* @__PURE__ */ (0, B.jsx)("em", { children: e.detail ?? t(e.value) })]
			})]
		}, e.label))
	});
}
function ps({ data: e, valueFormatter: t, percentMode: n = !1 }) {
	let r = Math.max(...e.map((e) => e.max ?? Math.abs(e.value)), n ? 100 : 1);
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "horizontal-bars",
		children: e.map((e, n) => {
			let i = e.max ?? r, a = Ya(Math.abs(e.value) / Math.max(i, 1) * 100);
			return /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "bar-row",
				children: [/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "bar-meta",
					children: [/* @__PURE__ */ (0, B.jsx)("span", { children: e.label }), /* @__PURE__ */ (0, B.jsxs)("strong", {
						className: e.completed === void 0 ? void 0 : "budget-completion-value",
						children: [e.detail ?? t(e.value), e.completed !== void 0 && /* @__PURE__ */ (0, B.jsx)("input", {
							className: "budget-completion-checkbox",
							type: "checkbox",
							disabled: !0,
							checked: e.completed,
							"aria-label": `${e.label}${e.completed ? "已完成" : "未完成"}`,
							title: `${e.completed ? "已完成" : "未完成"} · ${e.completionDetail}；按实际记录自动更新，不要求达到预算金额`
						})]
					})]
				}), /* @__PURE__ */ (0, B.jsx)("div", {
					className: "bar-track",
					"aria-label": `${e.label} ${t(e.value)}`,
					children: /* @__PURE__ */ (0, B.jsx)("span", {
						className: "bar-fill",
						style: {
							width: `${a}%`,
							minWidth: e.value === 0 ? 0 : void 0,
							backgroundColor: e.color ?? Y[n % Y.length]
						}
					})
				})]
			}, e.label);
		})
	});
}
function ms({ data: e, valueFormatter: t }) {
	let n = Math.max(...e.map((e) => e.value), 1);
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "vertical-bars",
		children: e.map((e, r) => {
			let i = Ya(e.value / n * 100, 4, 100);
			return /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "vbar",
				children: [
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "vbar-frame",
						"aria-label": `${e.label} ${t(e.value)}`,
						children: /* @__PURE__ */ (0, B.jsx)("span", {
							className: "vbar-fill",
							style: {
								height: `${i}%`,
								backgroundColor: e.color ?? Y[r % Y.length]
							}
						})
					}),
					/* @__PURE__ */ (0, B.jsx)("strong", { children: e.label }),
					/* @__PURE__ */ (0, B.jsx)("em", { children: e.detail ?? t(e.value) })
				]
			}, e.label);
		})
	});
}
function hs({ data: e, valueFormatter: t }) {
	let n = e.map((e) => e.value), r = Math.min(...n, 0), i = Math.max(...n, 1), a = Math.max(i - r, 1), o = e.map((t, n) => ({
		x: 34 + n / Math.max(e.length - 1, 1) * 312,
		y: 182 - (t.value - r) / a * 152,
		...t
	})), s = o.map((e) => `${e.x},${e.y}`).join(" "), c = `M ${o[0]?.x ?? 34} 182 L ${s} L ${o[o.length - 1]?.x ?? 346} 182 Z`;
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "line-chart-wrap",
		children: [/* @__PURE__ */ (0, B.jsxs)("svg", {
			className: "line-chart",
			viewBox: "0 0 380 212",
			role: "img",
			"aria-label": "趋势折线图",
			children: [
				/* @__PURE__ */ (0, B.jsx)("path", {
					d: c,
					fill: "rgba(31, 95, 191, 0.12)"
				}),
				/* @__PURE__ */ (0, B.jsx)("polyline", {
					fill: "none",
					points: s,
					stroke: "#1f5fbf",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					strokeWidth: "3"
				}),
				o.map((e) => /* @__PURE__ */ (0, B.jsxs)("g", { children: [/* @__PURE__ */ (0, B.jsx)("circle", {
					cx: e.x,
					cy: e.y,
					fill: "#ffffff",
					r: "4",
					stroke: "#1f5fbf",
					strokeWidth: "2"
				}), /* @__PURE__ */ (0, B.jsx)("text", {
					className: "line-label",
					x: e.x,
					y: 207,
					children: e.label
				})] }, e.label))
			]
		}), /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "chart-caption",
			children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: ["最低 ", t(n.length ? Math.min(...n) : 0)] }), /* @__PURE__ */ (0, B.jsxs)("span", { children: ["最高 ", t(n.length ? Math.max(...n) : 0)] })]
		})]
	});
}
function gs({ data: e, valueFormatter: t }) {
	let n = e.filter((e) => e.value > 0), r = n.reduce((e, t) => e + t.value, 0);
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "stacked-wrap",
		children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: "stacked-bar",
			"aria-label": `合计 ${t(r)}`,
			children: n.length ? n.map((e, n) => /* @__PURE__ */ (0, B.jsx)("span", {
				style: {
					width: `${e.value / Math.max(r, 1) * 100}%`,
					backgroundColor: e.color ?? Y[n % Y.length]
				},
				title: `${e.label} ${t(e.value)}`
			}, e.label)) : /* @__PURE__ */ (0, B.jsx)("span", { style: {
				width: "100%",
				backgroundColor: "#d8e2ee"
			} })
		}), /* @__PURE__ */ (0, B.jsx)(fs, {
			data: n.length ? n : [{
				label: "暂无数据",
				value: 0,
				color: "#b8c4d4"
			}],
			valueFormatter: t
		})]
	});
}
function _s({ data: e, valueFormatter: t }) {
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "progress-list",
		children: e.map((e, n) => {
			let r = Ya(e.value / Math.max(e.max ?? e.value, 1) * 100);
			return /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "progress-row",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "bar-meta",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: e.label }), /* @__PURE__ */ (0, B.jsxs)("strong", { children: [t(e.value), e.max ? ` / ${t(e.max)}` : ""] })]
					}),
					/* @__PURE__ */ (0, B.jsx)("div", {
						className: "progress-track",
						children: /* @__PURE__ */ (0, B.jsx)("span", {
							className: "progress-fill",
							style: {
								width: `${r}%`,
								backgroundColor: e.color ?? Y[n % Y.length]
							}
						})
					}),
					e.detail && /* @__PURE__ */ (0, B.jsx)("em", { children: e.detail })
				]
			}, e.label);
		})
	});
}
function vs({ events: e }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "cashflow-calendar",
		tabIndex: 0,
		role: "region",
		"aria-label": "本账期现金流日期明细",
		children: [!e.length && /* @__PURE__ */ (0, B.jsx)("p", {
			className: "muted",
			children: "暂无日期明细或提醒"
		}), e.map((e, t) => /* @__PURE__ */ (0, B.jsxs)("article", {
			className: `calendar-event${e.paid ? " calendar-event-paid" : ""}`,
			children: [
				/* @__PURE__ */ (0, B.jsx)("span", { children: e.date.length === 7 ? `${e.date.slice(5)}月 · 日期待补` : e.date.slice(5) }),
				/* @__PURE__ */ (0, B.jsx)("strong", { children: e.item }),
				e.paid !== void 0 && /* @__PURE__ */ (0, B.jsx)("span", {
					className: `calendar-payment-status ${e.paid ? "paid" : "unconfirmed"}`,
					children: e.paid ? "已缴费" : "未标记缴费"
				}),
				e.paid && /* @__PURE__ */ (0, B.jsx)("small", { children: e.paidDate ? `实缴 ${e.paidDate}` : "实缴日期待补" }),
				/* @__PURE__ */ (0, B.jsxs)("div", { children: [e.inflow !== 0 && /* @__PURE__ */ (0, B.jsx)("em", {
					className: e.inflow > 0 ? "positive" : "negative",
					children: X(e.inflow)
				}), e.outflow !== 0 && /* @__PURE__ */ (0, B.jsx)("em", {
					className: e.outflow > 0 ? "negative" : "positive",
					children: X(-e.outflow)
				})] }),
				/* @__PURE__ */ (0, B.jsx)("small", { children: e.kind === "已记账" ? "已记账，包含在月合计中" : "提醒金额，非新增记账" })
			]
		}, `${e.date}-${e.item}-${t}`))]
	});
}
function ys({ data: e }) {
	let t = xi(e), n = t.flatMap((e) => [
		e.before,
		e.after,
		0
	]), r = Math.min(...n), i = Math.max(...n, 1), a = Math.max(i - r, 1), o = (e) => 198 - (e - r) / a * 166, s = 356 / Math.max(t.length, 1), c = s * .58;
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "waterfall-wrap",
		children: [
			/* @__PURE__ */ (0, B.jsxs)("svg", {
				className: "waterfall-chart",
				viewBox: "0 0 420 230",
				role: "img",
				"aria-label": "现金瀑布图",
				children: [/* @__PURE__ */ (0, B.jsx)("line", {
					className: "axis-line",
					x1: 32,
					x2: 388,
					y1: o(0),
					y2: o(0)
				}), t.map((e, n) => {
					let r = 32 + (n + .5) * s - c / 2, i = Math.min(o(e.before), o(e.after)), a = Math.max(1, Math.abs(o(e.before) - o(e.after)));
					return /* @__PURE__ */ (0, B.jsxs)("g", { children: [
						/* @__PURE__ */ (0, B.jsxs)("title", { children: [
							e.label,
							" ",
							X(e.value),
							"；累计 ",
							X(e.after)
						] }),
						n < t.length - 1 && /* @__PURE__ */ (0, B.jsx)("line", {
							className: "waterfall-connector",
							x1: r + c,
							x2: r + s,
							y1: o(e.after),
							y2: o(e.after)
						}),
						/* @__PURE__ */ (0, B.jsx)("rect", {
							fill: e.color ?? (e.value >= 0 ? Y[1] : Y[4]),
							height: a,
							rx: "4",
							width: c,
							x: r,
							y: i
						}),
						/* @__PURE__ */ (0, B.jsx)("text", {
							className: "waterfall-label",
							x: r + c / 2,
							y: i - 7,
							children: X(e.value)
						}),
						/* @__PURE__ */ (0, B.jsx)("text", {
							className: "waterfall-label",
							x: r + c / 2,
							y: 224,
							children: e.label
						})
					] }, e.label);
				})]
			}),
			/* @__PURE__ */ (0, B.jsxs)("div", {
				className: "chart-caption",
				children: [/* @__PURE__ */ (0, B.jsxs)("span", { children: ["流入 ", X(e.filter((e) => e.value > 0 && e.kind !== "start" && e.kind !== "end").reduce((e, t) => e + t.value, 0))] }), /* @__PURE__ */ (0, B.jsxs)("span", { children: ["流出 ", X(Math.abs(e.filter((e) => e.value < 0 && e.kind !== "start" && e.kind !== "end").reduce((e, t) => e + t.value, 0)))] })]
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				className: "waterfall-values",
				children: t.map((e) => /* @__PURE__ */ (0, B.jsxs)("div", { children: [/* @__PURE__ */ (0, B.jsx)("span", { children: e.label }), /* @__PURE__ */ (0, B.jsx)("strong", { children: X(e.value) })] }, e.label))
			})
		]
	});
}
function bs({ data: e }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "matrix-layout",
		children: [/* @__PURE__ */ (0, B.jsxs)("svg", {
			className: "risk-matrix",
			viewBox: "0 0 360 360",
			role: "img",
			"aria-label": "风险矩阵",
			children: [
				/* @__PURE__ */ (0, B.jsx)("rect", {
					className: "matrix-zone low",
					height: 248 / 2,
					width: 248 / 2,
					x: 56,
					y: 180
				}),
				/* @__PURE__ */ (0, B.jsx)("rect", {
					className: "matrix-zone mid",
					height: 248 / 2,
					width: 248 / 2,
					x: 180,
					y: 180
				}),
				/* @__PURE__ */ (0, B.jsx)("rect", {
					className: "matrix-zone mid",
					height: 248 / 2,
					width: 248 / 2,
					x: 56,
					y: 56
				}),
				/* @__PURE__ */ (0, B.jsx)("rect", {
					className: "matrix-zone high",
					height: 248 / 2,
					width: 248 / 2,
					x: 180,
					y: 56
				}),
				/* @__PURE__ */ (0, B.jsx)("line", {
					className: "axis-line",
					x1: 56,
					x2: 304,
					y1: 304,
					y2: 304
				}),
				/* @__PURE__ */ (0, B.jsx)("line", {
					className: "axis-line",
					x1: 56,
					x2: 56,
					y1: 56,
					y2: 304
				}),
				/* @__PURE__ */ (0, B.jsx)("text", {
					className: "matrix-axis",
					x: 360 / 2,
					y: 355,
					children: "影响"
				}),
				/* @__PURE__ */ (0, B.jsx)("text", {
					className: "matrix-axis vertical",
					x: "12",
					y: 360 / 2,
					children: "紧迫"
				}),
				e.map((e) => {
					let t = 56 + Ya(e.x) / 100 * 248, n = 304 - Ya(e.y) / 100 * 248;
					return /* @__PURE__ */ (0, B.jsxs)("g", { children: [/* @__PURE__ */ (0, B.jsx)("circle", {
						cx: t,
						cy: n,
						fill: e.color ?? Y[0],
						r: "8"
					}), /* @__PURE__ */ (0, B.jsx)("text", {
						className: "matrix-point-label",
						x: t,
						y: n - 13,
						children: e.label
					})] }, e.label);
				})
			]
		}), /* @__PURE__ */ (0, B.jsx)(fs, {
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
function xs({ data: e, source: t, valueFormatter: n }) {
	let r = Math.max(...e.map((e) => e.value), 1);
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "flow-map",
		children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: "flow-source",
			children: t
		}), /* @__PURE__ */ (0, B.jsx)("div", {
			className: "flow-lines",
			children: e.map((e, t) => /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "flow-row",
				children: [
					/* @__PURE__ */ (0, B.jsx)("span", { style: {
						width: `${Ya(e.value / r * 100, 4, 100)}%`,
						backgroundColor: e.color ?? Y[t % Y.length]
					} }),
					/* @__PURE__ */ (0, B.jsx)("strong", { children: e.label }),
					/* @__PURE__ */ (0, B.jsx)("em", { children: n(e.value) })
				]
			}, e.label))
		})]
	});
}
function Ss({ data: e, xLabel: t, yLabel: n }) {
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "matrix-layout",
		children: [/* @__PURE__ */ (0, B.jsxs)("svg", {
			className: "risk-matrix",
			viewBox: "0 0 220 220",
			role: "img",
			"aria-label": `${t} 和 ${n} 散点图`,
			children: [
				/* @__PURE__ */ (0, B.jsx)("rect", {
					className: "matrix-zone low",
					height: 164,
					width: 164,
					x: 28,
					y: 28
				}),
				/* @__PURE__ */ (0, B.jsx)("line", {
					className: "axis-line",
					x1: 28,
					x2: 192,
					y1: 192,
					y2: 192
				}),
				/* @__PURE__ */ (0, B.jsx)("line", {
					className: "axis-line",
					x1: 28,
					x2: 28,
					y1: 28,
					y2: 192
				}),
				/* @__PURE__ */ (0, B.jsx)("text", {
					className: "matrix-axis",
					x: 220 / 2,
					y: 215,
					children: t
				}),
				/* @__PURE__ */ (0, B.jsx)("text", {
					className: "matrix-axis vertical",
					x: "12",
					y: 220 / 2,
					children: n
				}),
				e.map((e) => {
					let t = 28 + Ya(e.x) / 100 * 164, n = 192 - Ya(e.y) / 100 * 164;
					return /* @__PURE__ */ (0, B.jsxs)("g", { children: [/* @__PURE__ */ (0, B.jsx)("circle", {
						cx: t,
						cy: n,
						fill: e.color ?? Y[0],
						r: "7"
					}), /* @__PURE__ */ (0, B.jsx)("text", {
						className: "matrix-point-label",
						x: t,
						y: n - 10,
						children: e.label
					})] }, e.label);
				})
			]
		}), /* @__PURE__ */ (0, B.jsx)(fs, {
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
function Cs({ budgets: e, updateBudget: t, addBudget: n, deleteBudget: r, addDetailedBudgets: i }) {
	let [a, o] = (0, D.useState)(!1), s = e.reduce((e, t) => e + t.plan, 0), c = e.reduce((e, t) => e + t.actual, 0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)(Ko, {
			title: "支出细项底表",
			meta: a ? `细项参考 ${K(s)} / 已记实际 ${K(c)} / 参考差额 ${K(s - c)}` : `已记实际 ${K(c)} / ${e.length} 个细项`,
			action: /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "data-actions",
				children: [/* @__PURE__ */ (0, B.jsx)("button", {
					className: "secondary-button",
					type: "button",
					onClick: i,
					children: "补充常用细项"
				}), /* @__PURE__ */ (0, B.jsx)("button", {
					className: "secondary-button",
					type: "button",
					onClick: n,
					children: "新增分类"
				})]
			})
		}),
		/* @__PURE__ */ (0, B.jsxs)("label", {
			className: "spending-reference-toggle",
			children: [/* @__PURE__ */ (0, B.jsx)("input", {
				type: "checkbox",
				checked: a,
				onChange: (e) => o(e.target.checked)
			}), "细项参考额度"]
		}),
		/* @__PURE__ */ (0, B.jsx)("p", {
			className: "spending-detail-note",
			children: "日常使用账户单笔超过 10 元以咔皮记录核对；小额支付另做汇总。旧汇总与新细项不重复录入，未覆盖的小额支出不自动视为 0。学习填写课程、书籍、工具或会员名称。"
		}),
		/* @__PURE__ */ (0, B.jsx)("p", {
			className: "spending-detail-note",
			children: "投资和应急基金已在上方按月预留，计入月度支出占用与结余；下方仅记实际消费，转入基金不重复记账。周复盘汇总由对应复盘修订。"
		}),
		[
			...Hn.slice(0, 2),
			{
				id: "investment",
				name: "投资基金"
			},
			...Hn.slice(2),
			{
				id: "unassigned",
				name: "待归类（保留原始记录）"
			}
		].map((n) => /* @__PURE__ */ (0, B.jsxs)("details", {
			className: "review-method",
			children: [
				/* @__PURE__ */ (0, B.jsxs)("summary", { children: [
					n.name,
					" · ",
					n.id === "investment" ? "已按月预留" : `${K(e.filter((e) => Un(e) === n.id).reduce((e, t) => e + Math.round(t.actual * 100), 0) / 100)} · ${e.filter((e) => Un(e) === n.id).length} 项`
				] }),
				n.id === "investment" && /* @__PURE__ */ (0, B.jsx)("p", {
					className: "spending-detail-note",
					children: "月度投资预留已计入上方支出合计，实际净投入在周期复盘核对，不重复扣减。"
				}),
				/* @__PURE__ */ (0, B.jsx)("div", {
					className: "table-wrap spreadsheet-wrap",
					children: /* @__PURE__ */ (0, B.jsxs)("table", {
						className: `spreadsheet-table spending-detail-table${a ? " with-reference" : ""}`,
						children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("th", { children: "支出细项" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "所属大类" }),
							a && /* @__PURE__ */ (0, B.jsx)("th", { children: "细项参考" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "实际" }),
							a && /* @__PURE__ */ (0, B.jsx)("th", { children: "参考差额" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "具体用途 / 咔皮备注" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "必须" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "固定" }),
							/* @__PURE__ */ (0, B.jsx)("th", { children: "操作" })
						] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: e.filter((e) => Un(e) === n.id).map((n) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, B.jsx)("td", { children: n.reviewPeriod ? /* @__PURE__ */ (0, B.jsxs)("span", { children: [n.name, /* @__PURE__ */ (0, B.jsxs)("small", { children: [
								n.reviewPeriod.start,
								" 至 ",
								n.reviewPeriod.end
							] })] }) : /* @__PURE__ */ (0, B.jsx)(Ho, {
								ariaLabel: `${n.name} 分类`,
								value: n.name,
								onChange: (e) => t(n.id, { name: e })
							}) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsxs)("select", {
								className: "table-input",
								disabled: !!n.reviewPeriod,
								"aria-label": `${n.name} 所属大类`,
								value: Un(n),
								onChange: (e) => t(n.id, { group: e.target.value }),
								children: [/* @__PURE__ */ (0, B.jsx)("option", {
									value: "unassigned",
									children: "待归类"
								}), Hn.map((e) => /* @__PURE__ */ (0, B.jsx)("option", {
									value: e.id,
									children: e.name
								}, e.id))]
							}) }),
							a && /* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Vo, {
								ariaLabel: `${n.name} 预算`,
								value: n.plan,
								onChange: (e) => t(n.id, { plan: e })
							}) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: n.reviewPeriod ? K(n.actual) : /* @__PURE__ */ (0, B.jsx)(Vo, {
								ariaLabel: `${n.name} 实际`,
								step: .01,
								min: -1e8,
								value: n.actual,
								onChange: (e) => t(n.id, { actual: e })
							}) }),
							a && /* @__PURE__ */ (0, B.jsx)("td", {
								className: "calculated-cell",
								children: K(n.plan - n.actual)
							}),
							/* @__PURE__ */ (0, B.jsx)("td", {
								className: "spending-purpose",
								children: /* @__PURE__ */ (0, B.jsx)(Ho, {
									ariaLabel: `${n.name} 具体用途`,
									value: n.note ?? "",
									onChange: (e) => t(n.id, { note: e })
								})
							}),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Go, {
								ariaLabel: `${n.name} 必须`,
								checked: n.required,
								onChange: (e) => t(n.id, { required: e })
							}) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)(Go, {
								ariaLabel: `${n.name} 固定`,
								checked: n.fixed,
								onChange: (e) => t(n.id, { fixed: e })
							}) }),
							/* @__PURE__ */ (0, B.jsx)("td", { children: /* @__PURE__ */ (0, B.jsx)("button", {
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
function ws({ budgets: e, monthLabel: t, allowance: n }) {
	let r = Gn(e);
	return /* @__PURE__ */ (0, B.jsxs)("section", {
		className: "learning-usage",
		"aria-label": `${t}学习用途`,
		children: [
			/* @__PURE__ */ (0, B.jsxs)("h3", { children: [t, " · 学习用途"] }),
			/* @__PURE__ */ (0, B.jsxs)("p", { children: [
				"当前方案学习额度 ",
				K(n),
				" / 已归类净支出 ",
				K(r.total),
				" / 额度减已记支出 ",
				K(n - r.total)
			] }),
			r.rows.length ? /* @__PURE__ */ (0, B.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, B.jsxs)("table", { children: [/* @__PURE__ */ (0, B.jsx)("thead", { children: /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("th", { children: "学习项目" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "净支出" }),
					/* @__PURE__ */ (0, B.jsx)("th", { children: "具体学了什么" })
				] }) }), /* @__PURE__ */ (0, B.jsx)("tbody", { children: r.rows.map((e) => /* @__PURE__ */ (0, B.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, B.jsx)("th", {
						scope: "row",
						children: e.name
					}),
					/* @__PURE__ */ (0, B.jsx)("td", { children: K(e.actual) }),
					/* @__PURE__ */ (0, B.jsx)("td", { children: e.note?.trim() || "用途待补" })
				] }, e.id)) })] })
			}) : /* @__PURE__ */ (0, B.jsx)("p", { children: "暂无已归类的学习支出；未录入不代表本月没有花费。" }),
			r.unassigned !== 0 && /* @__PURE__ */ (0, B.jsxs)("p", {
				className: "spending-detail-note",
				children: [
					"另有 ",
					K(r.unassigned),
					" 支出尚未归类，未纳入上述学习统计。"
				]
			})
		]
	});
}
//#endregion
//#region app/static-entry.tsx
var Ts = document.getElementById("root");
Ts && (0, ut.createRoot)(Ts).render(/* @__PURE__ */ (0, B.jsx)(D.StrictMode, { children: /* @__PURE__ */ (0, B.jsx)(Fo, {}) }));
//#endregion
