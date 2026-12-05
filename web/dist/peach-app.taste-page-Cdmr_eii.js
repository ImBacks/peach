(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "91c5b98b-266c-42a8-9a19-1c81dbd910a5", e._sentryDebugIdIdentifier = "sentry-dbid-91c5b98b-266c-42a8-9a19-1c81dbd910a5");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as t, $b4f18e3395fe64d7$export$3e41faf802a29e71 as n, $b4f18e3395fe64d7$export$b2539bed5023c21c as r, $d1116acdf220c2da$export$35a3bebf7ef2d934 as i, ActionMenu as a, ActionMenuItem as o, ActivePoints as s, ActivityMotion as c, AnimatedItems as l, Button as u, ButtonLink as d, CHART_CARD as f, CHART_COLORS as p, CartesianLabelListContextProvider as m, ChartBackground as h, ChartContainer as g, ChartHead as _, ChartLegend as v, ChartLegendContent as y, ChartTip as b, ChartTooltip as x, ChartTooltipContent as S, DataLabelColorsContextProvider as C, DataLabelThemeContextProvider as w, DefaultZIndexes as T, DeleteIcon as E, Disclosure as D, Dots as ee, E3 as te, EmptyState as ne, FLOW_LABEL_X as re, FLOW_VIEWBOX as O, FileDropArea as ie, FillObjectDefinition as k, Gg as A, ImageWithFallback as j, Input as ae, LEGACY_AVATAR_IMG as M, LabelListFromLabelProp as oe, Layer as N, LoadingIndicator as se, Note as P, OV as ce, PolarLabelContextProvider as le, PolarLabelFromLabelProp as ue, Progress as de, RegisterGraphicalItemId as fe, Rf as pe, SEGMENT as me, SEGMENTED_TRACK as he, STAT_STRIP as ge, SegmentedTabList as _e, Select$1 as ve, SelectItem$1 as ye, SetPolarGraphicalItem as be, SetPolarLegendPayload as xe, SetTooltipEntrySettings as Se, StatButton as Ce, TASTE_REFRESH_KEY as we, TASTE_REFRESH_TASK as Te, TASTE_WINDOWS as Ee, TaskProgress as De, Text as Oe, Tooltip as ke, TooltipTrigger as Ae, UploadProgress as je, Wt as Me, Xt as Ne, ZIndexLayer as Pe, _8 as Fe, __toESM as Ie, aB as Le, activityKind as Re, adaptEventsOfChild as ze, addRadiusAxis as Be, arrayTooltipSearcher as Ve, avatarInner as He, busyProps as F, cB as Ue, cardClass as We, clsx as Ge, cn as Ke, codedText as I, configureTasteBrowser as qe, confirmModal as Je, createSelector as L, cx as R, defaultPolarRadiusAxisProps as Ye, errorMessage as z, f1 as Xe, fetchTaste as Ze, fetchTasteJob as Qe, firstGrapheme as $e, fitLabel as et, flowGraph as tt, flowLabel as nt, fmtSize as rt, g4 as it, getAxisTypeBasedOnLayout as at, getBandSizeOfAxis as ot, getClassNameFromUnknown as st, getColorsCount as ct, getDotSymbol as lt, getFillUrl as ut, getLegendPayloadDot as dt, getPercentValue as ft, getSeriesFillId as pt, getTooltipNameProp as mt, getValueByDataKey as ht, historySpan as gt, identity as _t, importTasteExport as vt, interpolate as yt, isArrayLike as bt, isCategoricalAxis as xt, isNullish as St, iteratee as Ct, jobText as wt, joinList as Tt, keepPreviousData as Et, mM as Dt, matchAnimationItems as Ot, matchByIndex as kt, noop as At, polarToCartesian as B, pv as jt, queryClient as Mt, r2 as Nt, radarRows as Pt, rankDetail as Ft, rankShares as It, removeRadiusAxis as Lt, removeTasteSource as Rt, require_jsx_runtime as zt, require_react as Bt, resolveDefaultProps as Vt, selectAngleAxis as Ht, selectAngleAxisRangeWithReversed as Ut, selectChartDataAndAlwaysIgnoreIndexes as Wt, selectChartLayout as Gt, selectPolarViewBox as Kt, selectRadiusAxis as qt, serverLabel as Jt, serverLabelList as Yt, siteMarkUrl as Xt, splitFill as Zt, startTasteRefresh as Qt, svgPropertiesAndEvents as $t, svgPropertiesNoEvents as V, svgPropertiesNoEventsFromUnknown as en, t as H, tasteDate as tn, tasteDimensions as nn, tasteHours as rn, tasteKey as an, tasteMetricsSkeleton as on, tasteRefetchInterval as sn, tasteSkeleton as cn, tasteTime as ln, tone as un, topScores as dn, uo as fn, useAnimationCallbacks as pn, useAnimationStartSnapshot as mn, useAppDispatch as hn, useAppSelector as U, useBackgroundJob as gn, useBackwardsCompatibleTheme as _n, useEffectiveDataKey as vn, useFillPaint as yn, useGraphicalItemIdentity as bn, useGraphicalItemThemeFill as xn, useIsPanorama as Sn, useMutation as Cn, usePolarChartLayout as wn, useQuery as Tn, useRechartsTheme as En, useSeriesDataLabelColors as Dn, useSeriesLabelThemeResolver as On, useThemeFillObject as kn, useThemedActiveStyles as An, useUnthemedColors as jn, withFillColor as Mn } from "./peach-app.js";
import { SnapshotStat as Nn } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ActivityHeat as Pn, BarList as Fn, PolarAngleAxis as In, Polygon as Ln, selectPolarAngleAxisTicks as Rn, selectPolarAxisScale as zn, selectPolarAxisTicks as Bn, shortCount as Vn } from "./peach-app.bar-list-DoVpW998.js";
import { Page as Hn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Un, defaultPolarChartProps as Wn, selectUnfilteredPolarItems as Gn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as Kn } from "./peach-app.browser-icon-BO5ehGJ_.js";
var qn = L([(e, t) => Rn(e, "angleAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), Jn = L([(e, t) => Bn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), W = /* @__PURE__ */ Ie(Bt()), Yn = [
	"gridType",
	"radialLines",
	"angleAxisId",
	"radiusAxisId",
	"cx",
	"cy",
	"innerRadius",
	"outerRadius",
	"polarAngles",
	"polarRadius",
	"zIndex"
];
function Xn(e, t) {
	if (e == null) return {};
	var n, r, i = Zn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Zn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function G() {
	return G = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, G.apply(null, arguments);
}
function Qn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function K(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Qn(Object(n), !0).forEach(function(t) {
			$n(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Qn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function $n(e, t, n) {
	return (t = er(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function er(e) {
	var t = tr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function tr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var nr = (e, t, n, r) => {
	var i = "";
	return r.forEach((r, a) => {
		var o = B(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
}, rr = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.polarAngles, o = e.radialLines;
	if (!a || !a.length || !o) return null;
	var s = K({}, V(e));
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-angle" }, a.map((e) => {
		var a = B(t, n, r, e), o = B(t, n, i, e);
		return /*#__PURE__*/ W.createElement("line", G({ key: `line-${e}` }, s, {
			x1: a.x,
			y1: a.y,
			x2: o.x,
			y2: o.y
		}));
	}));
}, ir = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = K({}, V(e));
	return /*#__PURE__*/ W.createElement("circle", G({}, i, {
		className: Ge("recharts-polar-grid-concentric-circle", e.className),
		cx: t,
		cy: n,
		r
	}));
}, ar = (e) => {
	var t = e.radius, n = K({}, V(e));
	return /*#__PURE__*/ W.createElement("path", G({}, n, {
		className: Ge("recharts-polar-grid-concentric-polygon", e.className),
		d: nr(t, e.cx, e.cy, e.polarAngles)
	}));
}, or = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ W.createElement(ir, G({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ W.createElement(ar, G({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ W.createElement(ir, G({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ W.createElement(ar, G({ key: i }, e, {
			fill: "none",
			radius: t
		}));
	}));
}, sr = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, cr = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
	zIndex: T.grid
}, lr = (e) => {
	var t = K(K({}, e), {}, { fill: Zt(e.fill).color }), n = _n((e) => Mn(e.grid), t, sr), r = kn((e) => e.grid), i = yn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = K(K(K({}, t), n), {}, { fill: i.paint }), o = Vt(a, cr), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = Xn(o, Yn), y = U(Kt), b = U((e) => qn(e, l)), x = U((e) => Jn(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => ft(e, w)), E = K({
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
	return /*#__PURE__*/ W.createElement(Pe, { zIndex: E.zIndex }, /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ W.createElement("defs", null, i.definition), /*#__PURE__*/ W.createElement(or, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	})), /*#__PURE__*/ W.createElement(rr, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
lr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function ur(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function dr(e, t = _t) {
	if (e == null) return;
	let n = ur(e);
	if (n.length === 0) return;
	let r = Ct(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
function fr(e, t = _t) {
	if (e == null) return;
	let n = ur(e);
	if (n.length === 0) return;
	let r = Ct(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var pr = ["type"], mr = [
	"cx",
	"cy",
	"angle",
	"axisLine"
], hr = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
function gr() {
	return gr = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, gr.apply(null, arguments);
}
function _r(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function q(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _r(Object(n), !0).forEach(function(t) {
			vr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _r(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function vr(e, t, n) {
	return (t = yr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function yr(e) {
	var t = br(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function br(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function xr(e, t) {
	if (e == null) return {};
	var n, r, i = Sr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Sr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Cr = "radiusAxis", wr = { stroke: "#ccc" };
function Tr(e) {
	var t = hn(), n = wn(), r = (0, W.useMemo)(() => {
		var t = e.type, r = xr(e, pr), i = at(n, "radiusAxis", t);
		if (i != null) return q(q({}, r), {}, { type: i });
	}, [e, n]);
	return (0, W.useEffect)(() => r == null ? At : (t(Be(r)), () => {
		t(Lt(r));
	}), [t, r]), null;
}
var Er = (e, t, n, r) => {
	var i = e.coordinate;
	return B(n, r, i, t);
}, Dr = (e) => {
	var t;
	switch (e) {
		case "left":
			t = "end";
			break;
		case "right":
			t = "start";
			break;
		default: t = "middle";
	}
	return t;
}, Or = (e, t, n, r) => {
	var i = dr(r, (e) => e.coordinate || 0);
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
		innerRadius: fr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, kr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = xr(e, mr), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = B(n, r, s[0], i), l = B(n, r, s[1], i), u = q(q(q({}, V(o)), {}, { fill: "none" }, V(a)), {}, {
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
	return /*#__PURE__*/ W.createElement("line", gr({ className: "recharts-polar-radius-axis-line" }, u));
}, Ar = (e, t, n) => /*#__PURE__*/ W.isValidElement(e) ? /*#__PURE__*/ W.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ W.createElement(Oe, gr({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), jr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = xr(e, hr), s = Dr(e.orientation), c = V(o), l = en(a), u = t.map((t, o) => {
		var u = Er(t, e.angle, e.cx, e.cy), d = q(q(q(q({
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
		return /*#__PURE__*/ W.createElement(N, gr({
			className: Ge("recharts-polar-radius-axis-tick", st(a)),
			key: `tick-${t.coordinate}`
		}, ze(e, t, o)), Ar(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Mr = (e) => {
	var t = e.radiusAxisId, n = _n((e) => e.axis, {
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
	}, wr), r = U(Kt), i = U((e) => zn(e, "radiusAxis", t)), a = U((e) => Bn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = q(q(q({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ W.createElement(Pe, { zIndex: o.zIndex }, /*#__PURE__*/ W.createElement(N, { className: Ge("recharts-polar-radius-axis", Cr, o.className) }, c && kr(o, a), s && jr(o, a), /*#__PURE__*/ W.createElement(le, Or(o.angle, o.cx, o.cy, a), /*#__PURE__*/ W.createElement(ue, { label: o.label }), o.children)));
};
function Nr(e) {
	var t = Vt(e, Ye);
	return /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(Tr, {
		domain: t.domain,
		id: t.radiusAxisId,
		scale: t.scale,
		type: t.type,
		dataKey: t.dataKey,
		unit: void 0,
		name: t.name,
		allowDuplicatedCategory: t.allowDuplicatedCategory,
		allowDataOverflow: t.allowDataOverflow,
		reversed: t.reversed,
		includeHidden: t.includeHidden,
		allowDecimals: t.allowDecimals,
		niceTicks: t.niceTicks ?? "auto",
		ticks: t.ticks,
		tickCount: t.tickCount,
		tick: t.tick
	}), /*#__PURE__*/ W.createElement(Mr, t));
}
Nr.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function Pr(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function Fr(e) {
	if (bt(e) && e.length !== 0) return Pr(ur(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function Ir(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Lr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ir(Object(n), !0).forEach(function(t) {
			Rr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ir(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Rr(e, t, n) {
	return (t = zr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function zr(e) {
	var t = Br(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Br(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Vr = (e, t) => zn(e, "radiusAxis", t), Hr = L([Vr], (e) => {
	if (e != null) return { scale: e };
}), Ur = L([qt, Vr], (e, t) => {
	if (e != null && t != null) return Lr(Lr({}, e), {}, { scale: t });
}), Wr = (e, t, n, r) => Bn(e, "radiusAxis", t, r), Gr = (e, t, n) => Ht(e, n), Kr = (e, t, n) => zn(e, "angleAxis", n), qr = L([Gr, Kr], (e, t) => {
	if (e != null && t != null) return Lr(Lr({}, e), {}, { scale: t });
}), Jr = (e, t, n, r) => Bn(e, "angleAxis", n, r), Yr = L([
	Gr,
	Kr,
	Kt,
	(e, t, n) => Ut(e, n)
], (e, t, n, r) => {
	if (n != null && t != null && r != null) return {
		scale: t,
		type: e.type,
		dataKey: e.dataKey,
		cx: n.cx,
		cy: n.cy,
		range: r
	};
}), Xr = (e, t, n, r, i) => i, Zr = L([
	Gt,
	Ur,
	Wr,
	qr,
	Jr
], (e, t, n, r, i) => xt(e, "radiusAxis") ? ot(t, n, !1) : ot(r, i, !1)), Qr = L([Gn, Xr], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), $r = L([
	Hr,
	Yr,
	Wt,
	Qr,
	Zr
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return pi({
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
}), ei = [
	"id",
	"dotFill",
	"unthemedColors"
], ti = [
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
function ni() {
	return ni = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ni.apply(null, arguments);
}
function ri(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function J(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ri(Object(n), !0).forEach(function(t) {
			ii(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ri(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ii(e, t, n) {
	return (t = ai(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ai(e) {
	var t = oi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function oi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function si(e, t) {
	if (e == null) return {};
	var n, r, i = ci(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function ci(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function li(e, t) {
	return e && e !== "none" ? e : t;
}
var ui = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
		dot: dt(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: li(a, o),
		fill: n,
		value: mt(i, r),
		payload: e
	}];
}, di = /*#__PURE__*/ W.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.tooltipType, c = e.id, l = {
		dataDefinedOnItem: void 0,
		getPosition: At,
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			nameKey: void 0,
			dataKey: t,
			name: mt(a, t),
			hide: o,
			type: s,
			color: li(n, i),
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ W.createElement(Se, { tooltipEntrySettings: l });
});
function fi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = si(n, ei), c = V(s);
	return /*#__PURE__*/ W.createElement(ee, {
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: J(J({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
function pi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = ht(e, n.dataKey, r), u = ht(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Fr(u) : u, m = St(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(J(J({}, B(o, s, m, f)), {}, {
			name: a,
			value: u,
			cx: o,
			cy: s,
			radius: m,
			angle: f,
			payload: e
		}));
	});
	var f = [];
	return c && l.forEach((e) => {
		if (Array.isArray(e.value)) {
			var n = e.value[0], r = St(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(J(J({}, e), {}, { radius: r }, B(o, s, r, e.angle)));
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
function mi(e) {
	var t = e.showLabels, n = e.points, r = e.children, i = n.map((e) => {
		var t = {
			x: e.x,
			y: e.y,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return J(J({}, t), {}, {
			value: e.value ?? "",
			payload: e.payload,
			parentViewBox: void 0,
			viewBox: t,
			fill: void 0
		});
	});
	return /*#__PURE__*/ W.createElement(m, { value: t ? i : void 0 }, r);
}
function hi(e) {
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
	var s = r.fillObject, c = si(r, ti), l = s == null ? r.fill : ut(pt(r.id)), u = /*#__PURE__*/ W.isValidElement(i) ? /*#__PURE__*/ W.cloneElement(i, J(J({}, c), {}, {
		fill: l,
		points: t
	})) : typeof i == "function" ? i(J(J({}, c), {}, {
		fill: l,
		points: t
	})) : /*#__PURE__*/ W.createElement(Ln, ni({}, $t(r), {
		fill: l,
		onMouseEnter: (e) => {
			var t = r.onMouseEnter;
			t && t(r, e);
		},
		onMouseLeave: (e) => {
			var t = r.onMouseLeave;
			t && t(r, e);
		},
		points: t,
		baseLinePoints: a ? n : void 0,
		connectNulls: o
	}));
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ W.createElement(fi, {
		props: r,
		points: t
	}));
}
var gi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [J(J({}, e.next), {}, {
	x: yt(e.prev.x, e.next.x, t),
	y: yt(e.prev.y, e.next.y, t)
})] : [J(J({}, e.next), {}, {
	x: yt(e.next.cx, e.next.x, t),
	y: yt(e.next.cy, e.next.y, t)
})]);
function _i(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, s = t.animationBegin, c = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = mn(t, r), g = h.startValue, _ = Ot(g ?? null, a, d), v = pn(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = wn();
	return S == null ? null : /*#__PURE__*/ W.createElement(mi, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ W.createElement(l, {
		animationInput: t,
		animationIdPrefix: "recharts-radar-",
		items: i,
		previousItemsRef: n,
		isAnimationActive: o,
		animationBegin: s,
		animationDuration: c,
		animationEasing: u,
		onAnimationStart: b,
		onAnimationEnd: x,
		animationInterpolateFn: f,
		animationMatchBy: d,
		layout: S
	}, (e, n) => {
		var r = n === 1 ? a : f(_, n, S);
		return h.syncStepValue(r, n), /*#__PURE__*/ W.createElement(hi, {
			points: e,
			baseLinePoints: r,
			props: t
		});
	}), /*#__PURE__*/ W.createElement(oe, { label: t.label }), t.children);
}
function vi(e) {
	var t = (0, W.useRef)(void 0), n = (0, W.useRef)(void 0);
	return /*#__PURE__*/ W.createElement(_i, {
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
var yi = {
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: kt,
	animationInterpolateFn: gi,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: T.area
};
function bi(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
	var i = Ge("recharts-radar", n);
	return /*#__PURE__*/ W.createElement(Pe, { zIndex: e.zIndex }, /*#__PURE__*/ W.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ W.createElement("defs", null, /*#__PURE__*/ W.createElement(k, {
		id: pt(e.id),
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ W.createElement(vi, e)), /*#__PURE__*/ W.createElement(s, {
		points: r,
		mainColor: li(e.stroke, e.fill),
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
function xi(e) {
	var t = Sn(), n = U((n) => $r(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ W.createElement(bi, ni({}, e, {
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
function Si(e) {
	var t = Zt(e.fill), n = t.color, r = t.fillObject, i = J(J({}, e), {}, { fill: n }), a = En(), o = vn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? yi.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? yi.radiusAxisId
	}), s = bn(o, i), c = xn(o, i), l = r ?? c, u = On(s), d = _n(s, i, void 0), f = d?.strokeDasharray, p = jn(i), m = An(s, i), h = J(J({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? lt(i.dot),
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
	}), g = Vt(h, yi), _ = i.fill ?? (a == null ? g.fill : li(g.stroke, d?.fill)), v = Dn(li(g.stroke, g.fill));
	return /*#__PURE__*/ W.createElement(fe, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(be, {
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
	}), /*#__PURE__*/ W.createElement(xe, { legendPayload: ui(g, _, l) }), /*#__PURE__*/ W.createElement(di, {
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
	}), /*#__PURE__*/ W.createElement(w, { value: u }, /*#__PURE__*/ W.createElement(C, { value: v }, /*#__PURE__*/ W.createElement(xi, ni({}, g, {
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
Si.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Ci(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function wi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ci(Object(n), !0).forEach(function(t) {
			Ti(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ci(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ti(e, t, n) {
	return (t = Ei(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ei(e) {
	var t = Di(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Di(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Oi = ["axis"], ki = wi(wi({}, Wn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Ai = /*#__PURE__*/ (0, W.forwardRef)((e, t) => {
	var n = Vt(e, ki);
	return /*#__PURE__*/ W.createElement(Un, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Oi,
		tooltipPayloadSearcher: Ve,
		categoricalChartProps: n,
		ref: t
	});
}), Y = zt(), ji = W.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = W.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, Y.jsx)(Ni, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		case "colored-border": return /* @__PURE__ */ (0, Y.jsx)(Pi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		default: return /* @__PURE__ */ (0, Y.jsx)(Mi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
}), Mi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: a,
	mask: o ? `url(#${o})` : void 0,
	children: [/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
		id: `dot-clip-${n}`,
		children: /* @__PURE__ */ (0, Y.jsx)("circle", {
			cx: e,
			cy: t,
			r: 3
		})
	}) }), /* @__PURE__ */ (0, Y.jsx)("rect", {
		x: "0",
		y: t - 3,
		width: "100%",
		height: 6,
		fill: i,
		fillOpacity: r,
		clipPath: `url(#dot-clip-${n})`
	})]
}));
Mi.displayName = "DefaultDot";
var Ni = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: Ke(a, "text-background"),
	mask: o ? `url(#${o})` : void 0,
	children: [
		/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
			id: `dot-clip-${n}`,
			children: /* @__PURE__ */ (0, Y.jsx)("circle", {
				cx: e,
				cy: t,
				r: 6
			})
		}) }),
		/* @__PURE__ */ (0, Y.jsx)("circle", {
			cx: e,
			cy: t,
			r: 6,
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, Y.jsx)("rect", {
			x: "0",
			y: t - 3.5,
			width: "100%",
			height: 7,
			fill: i,
			fillOpacity: r,
			clipPath: `url(#dot-clip-inner-${n})`
		}),
		/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
			id: `dot-clip-inner-${n}`,
			children: /* @__PURE__ */ (0, Y.jsx)("circle", {
				cx: e,
				cy: t,
				r: 3.5
			})
		}) })
	]
}));
Ni.displayName = "PrimaryBorderDot";
var Pi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: Ke(a, "text-background"),
	mask: o ? `url(#${o})` : void 0,
	children: [
		/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)("clipPath", {
			id: `dot-clip-${n}`,
			children: /* @__PURE__ */ (0, Y.jsx)("circle", {
				cx: e,
				cy: t,
				r: 3.5
			})
		}) }),
		/* @__PURE__ */ (0, Y.jsx)("rect", {
			x: "0",
			y: t - 3 - .5,
			width: "100%",
			height: 7,
			fill: i,
			fillOpacity: r,
			clipPath: `url(#dot-clip-${n})`
		}),
		/* @__PURE__ */ (0, Y.jsx)("circle", {
			cx: e,
			cy: t,
			r: 2.5,
			fill: "currentColor"
		})
	]
}));
Pi.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Fi = 1, Ii = .3, Li = 6, Ri = 1500, zi = "value", Bi = (0, W.createContext)(null);
function Vi() {
	let e = (0, W.use)(Bi);
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function X({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
	let u = (0, W.useId)().replace(/:/g, ""), [d, f] = (0, W.useState)(o), p = Zi(c, l), m = (0, W.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), _ = (0, W.useMemo)(() => ({
		config: e,
		isLoading: c,
		selectedDataKey: d,
		selectDataKey: m
	}), [
		e,
		c,
		d,
		m
	]);
	return /* @__PURE__ */ (0, Y.jsx)(Bi, {
		value: _,
		children: /* @__PURE__ */ (0, Y.jsxs)(g, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, Y.jsx)(se, { isLoading: c }), /* @__PURE__ */ (0, Y.jsxs)(Ai, {
				id: u,
				data: c ? p : t,
				...i,
				children: [
					a && /* @__PURE__ */ (0, Y.jsx)(h, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, Y.jsx)(Qi, {})
				]
			})]
		})
	});
}
var Hi = () => null, Ui = () => null, Wi = (e, t, n, r) => {
	let i = !1, a = !1;
	return W.Children.forEach(e, (e) => {
		if ((0, W.isValidElement)(e)) {
			if (e.type === Hi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, Y.jsx)(ji, {
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
			if (e.type === Ui) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, Y.jsx)(ji, {
					type: i,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
		}
	}), {
		dot: i,
		activeDot: a
	};
}, Gi = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("stop", {
	offset: "0%",
	stopColor: `var(--color-${e}-0)`,
	stopOpacity: n?.[0]
}), /* @__PURE__ */ (0, Y.jsx)("stop", {
	offset: "100%",
	stopColor: `var(--color-${e}-0)`,
	stopOpacity: n?.[n.length - 1]
})] }) : /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: Array.from({ length: t }, (r, i) => {
	let a = `${i / (t - 1) * 100}%`;
	return /* @__PURE__ */ (0, Y.jsx)("stop", {
		offset: a,
		stopColor: `var(--color-${e}-${i}, var(--color-${e}-0))`,
		stopOpacity: n?.[i]
	}, a);
}) }), Ki = ({ id: e, dataKey: t, config: n }) => {
	let r = ct(n[t] ?? {});
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "0",
		children: /* @__PURE__ */ (0, Y.jsx)(Gi, {
			dataKey: t,
			colorsCount: r
		})
	});
}, qi = ({ id: e, dataKey: t, config: n }) => {
	let r = ct(n[t] ?? {});
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${e}-radar-stroke-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: /* @__PURE__ */ (0, Y.jsx)(Gi, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Ji = ({ id: e, dataKey: t, config: n }) => {
	let r = ct(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
	return /* @__PURE__ */ (0, Y.jsx)("radialGradient", {
		id: `${e}-radar-fill-${t}`,
		cx: "50%",
		cy: "50%",
		r: "50%",
		children: /* @__PURE__ */ (0, Y.jsx)(Gi, {
			dataKey: t,
			colorsCount: r,
			opacities: i
		})
	});
}, Yi = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, Y.jsxs)("filter", {
	id: `${e}-radar-glow-${t}`,
	x: "-50%",
	y: "-50%",
	width: "200%",
	height: "200%",
	children: [
		/* @__PURE__ */ (0, Y.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "4",
			result: "blur"
		}),
		/* @__PURE__ */ (0, Y.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.6 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, Y.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, Y.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, Y.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
}), Xi = (e) => [
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
].slice(0, e).map((e) => ({
	skill: e,
	[zi]: 30 + Math.random() * 70
}));
function Zi(e, t = Li) {
	let [n, r] = (0, W.useState)(0);
	return (0, W.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
		}, Ri);
		return () => clearInterval(t);
	}, [e]), (0, W.useMemo)(() => Xi(t), [t, n]);
}
var Qi = () => /* @__PURE__ */ (0, Y.jsx)(Si, {
	dataKey: zi,
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
	animationDuration: Ri,
	animationEasing: "ease-in-out"
});
X.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = Ii, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = Vi(), d = (0, W.useId)().replace(/:/g, "");
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
	}, m = t === "filled", { dot: h, activeDot: g } = Wi(a, d, e, p.dot);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(Si, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Fi,
		fill: m ? `url(#${d}-radar-fill-${e})` : "none",
		fillOpacity: m ? n * p.fill : 0,
		dot: h,
		activeDot: g,
		filter: r ? `url(#${d}-radar-glow-${e})` : void 0,
		className: "transition-opacity duration-200",
		style: i ? { cursor: "pointer" } : void 0,
		onClick: () => {
			i && u(l === e ? null : e);
		},
		...o
	}), /* @__PURE__ */ (0, Y.jsxs)("defs", { children: [
		/* @__PURE__ */ (0, Y.jsx)(Ki, {
			id: d,
			dataKey: e,
			config: s
		}),
		/* @__PURE__ */ (0, Y.jsx)(qi, {
			id: d,
			dataKey: e,
			config: s
		}),
		m && /* @__PURE__ */ (0, Y.jsx)(Ji, {
			id: d,
			dataKey: e,
			config: s
		}),
		r && /* @__PURE__ */ (0, Y.jsx)(Yi, {
			id: d,
			dataKey: e
		})
	] })] });
}, X.Dot = Hi, X.ActiveDot = Ui, X.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, Y.jsx)(lr, {
		gridType: e,
		stroke: t,
		strokeOpacity: n,
		strokeDasharray: r,
		...i
	});
}, X.PolarAngleAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 12
}, tickLine: t = !1, ...n }) {
	let { isLoading: r } = Vi();
	return r ? null : /* @__PURE__ */ (0, Y.jsx)(In, {
		tick: e,
		tickLine: t,
		...n
	});
}, X.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
	let { isLoading: i } = Vi();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(Nr, {
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, X.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = Vi();
	return r ? null : /* @__PURE__ */ (0, Y.jsx)(x, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, Y.jsx)(S, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, X.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = Vi();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(v, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, Y.jsx)(y, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			variant: e
		})
	});
};
// src/react/taste/charts.tsx
function $i(e) {
	let { x: t = 0, cx: n, textAnchor: r, payload: i, ...a } = e, o = String(i?.value ?? ""), s = typeof n == "number" ? n * 2 : 0, c = s ? r === "start" ? s - t : r === "end" ? t : 2 * Math.min(t, s - t) : 56;
	return /* @__PURE__ */ (0, Y.jsxs)("g", { children: [/* @__PURE__ */ (0, Y.jsx)("title", { children: o }), /* @__PURE__ */ (0, Y.jsx)(Oe, {
		...a,
		x: t,
		textAnchor: r,
		fill: "currentColor",
		fontSize: 12,
		children: et(o, c - 4)
	})] });
}
var ea = [
	"stroke-chart-1",
	"stroke-chart-2",
	"stroke-chart-3",
	"stroke-chart-4",
	"stroke-chart-5",
	"stroke-chart-6"
], ta = [
	"fill-chart-1",
	"fill-chart-2",
	"fill-chart-3",
	"fill-chart-4",
	"fill-chart-5",
	"fill-chart-6"
], na = { radius: { value: {
	label: H("manage:tasteCharts.tagOccurrences"),
	colors: un(p[3])
} }.value }, ra = (e, t) => Math.sqrt(e / t);
function ia({ rows: e, label: t }) {
	let n = Pt(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
		radius: ra(e.value, r)
	}));
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		role: "img",
		"aria-label": H("manage:tasteCharts.radarSummary", {
			label: t,
			items: Tt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, Y.jsxs)(X, {
			data: i,
			config: na,
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(X.PolarGrid, {}),
				/* @__PURE__ */ (0, Y.jsx)(X.PolarAngleAxis, {
					dataKey: "name",
					tick: /* @__PURE__ */ (0, Y.jsx)($i, {})
				}),
				/* @__PURE__ */ (0, Y.jsx)(X.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, Y.jsx)(X.Radar, { dataKey: "radius" }),
				/* @__PURE__ */ (0, Y.jsx)(b, { valueKey: "value" })
			]
		})
	});
}
function aa({ rows: e, label: t }) {
	let n = dn(e, 8);
	if (!n.length) return null;
	let r = Math.max(1, ...n.map((e) => e.value));
	return /* @__PURE__ */ (0, Y.jsx)("section", {
		"aria-label": t,
		className: "flex grow flex-col justify-center",
		children: /* @__PURE__ */ (0, Y.jsx)(Fn, {
			size: "compact",
			previewCount: 8,
			className: "flex flex-col gap-1",
			rows: n.map((e) => ({
				key: e.name,
				share: e.value / r * 100,
				name: e.name,
				value: Vn(e.value)
			}))
		})
	});
}
function oa({ flows: e }) {
	let [t, n] = (0, W.useState)(null), r = tt(e);
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: f,
		children: [
			/* @__PURE__ */ (0, Y.jsx)(_, {
				title: H("manage:tasteCharts.creatorLeadSources"),
				figure: (t ? t.value : r.total).toLocaleString(),
				note: t ? t.label : H("manage:tasteCharts.leadsUnit", { count: r.total })
			}),
			/* @__PURE__ */ (0, Y.jsx)("ol", {
				"aria-label": H("manage:tasteCharts.sitesAndCreatorLeads"),
				className: "flex flex-col sm:hidden",
				children: [...r.links].sort((e, t) => t.value - e.value).map((e) => /* @__PURE__ */ (0, Y.jsxs)("li", {
					className: "flex items-baseline justify-between gap-3 border-b border-separator-border py-2 text-body-2-regular text-text-primary last:border-b-0",
					children: [/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "min-w-0 wrap-anywhere",
						children: e.label
					}), /* @__PURE__ */ (0, Y.jsx)("b", {
						className: "shrink-0 text-body-2-medium tabular-nums",
						children: e.value.toLocaleString()
					})]
				}, e.key))
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				className: "min-w-0 max-sm:hidden",
				children: /* @__PURE__ */ (0, Y.jsxs)("svg", {
					viewBox: `0 0 ${O.width} ${r.height}`,
					fill: "none",
					role: "img",
					"aria-label": H("manage:tasteCharts.sitesAndCreatorLeads"),
					className: "block h-auto w-full",
					onPointerLeave: () => n(null),
					children: [/* @__PURE__ */ (0, Y.jsx)("g", { children: r.links.map((e) => /* @__PURE__ */ (0, Y.jsx)("path", {
						d: e.d,
						strokeWidth: e.width,
						tabIndex: 0,
						role: "img",
						"aria-label": H("manage:tasteCharts.leadCount", {
							name: e.label,
							count: e.value
						}),
						fillOpacity: 0,
						strokeOpacity: a(e, e.label) ? .55 : .08,
						className: R("outline-none transition-opacity", ea[e.color]),
						onPointerEnter: () => n({
							value: e.value,
							label: e.label,
							node: null
						}),
						onFocus: () => n({
							value: e.value,
							label: e.label,
							node: null
						}),
						onBlur: () => n(null)
					}, e.key)) }), /* @__PURE__ */ (0, Y.jsx)("g", { children: r.nodes.map((e) => /* @__PURE__ */ (0, Y.jsxs)("g", {
						tabIndex: 0,
						role: "img",
						"aria-label": H("manage:tasteCharts.leadCount", {
							name: e.name,
							count: e.value
						}),
						className: "outline-none focus-visible:opacity-100",
						onPointerEnter: () => n({
							value: e.value,
							label: e.name,
							node: e.index
						}),
						onFocus: () => n({
							value: e.value,
							label: e.name,
							node: e.index
						}),
						onBlur: () => n(null),
						children: [/* @__PURE__ */ (0, Y.jsx)("rect", {
							x: e.x,
							y: e.y,
							width: 10,
							height: e.height,
							rx: 5,
							className: e.side === "source" ? ta[e.color] : "fill-text-secondary"
						}), /* @__PURE__ */ (0, Y.jsxs)("text", {
							x: re[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
							children: [nt(e.name), /* @__PURE__ */ (0, Y.jsx)("tspan", {
								x: re[e.side],
								dy: 15,
								className: "fill-text-primary text-caption-1-medium tabular-nums",
								children: e.side === "source" ? e.value.toLocaleString() : `${e.value.toLocaleString()} · ${e.share.toFixed(1)}%`
							})]
						})]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, Y.jsxs)("footer", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary max-sm:hidden",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: H("manage:tasteCharts.sourceSites") }), /* @__PURE__ */ (0, Y.jsx)("span", { children: H("manage:tasteCharts.creatorsLeadShare") })]
			})
		]
	});
}
// src/react/taste/browser-sources.tsx
var sa = We({
	variant: "raised",
	radius: "tile",
	padding: "tile",
	className: "flex items-center gap-3"
});
function ca({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, W.useState)(!1), [o, s] = (0, W.useState)(""), [c, l] = (0, W.useState)(""), d = Cn({
		mutationFn: (e) => qe(e, n),
		onSuccess: (e) => {
			Mt.setQueryData(an(n), e.dashboard), a(!1), s(""), l("");
		}
	});
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: We({ className: "flex flex-col gap-4" }),
		"aria-label": H("manage:tasteSources.dataSources"),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: H("manage:tasteSources.dataSources")
				}), /* @__PURE__ */ (0, Y.jsx)(u, {
					variant: "secondary",
					onClick: () => a(!0),
					disabled: i,
					children: H("manage:tasteSources.addBrowser")
				})]
			}),
			d.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
				tone: "error",
				children: z(d.error)
			}) : null,
			i ? /* @__PURE__ */ (0, Y.jsxs)("form", {
				className: "flex flex-col gap-3",
				onSubmit: (e) => {
					e.preventDefault(), d.isPending || d.mutate({
						operation: "add",
						name: o,
						path: c
					});
				},
				children: [
					/* @__PURE__ */ (0, Y.jsx)(ae, {
						label: H("manage:tasteSources.browserName"),
						value: o,
						onChange: s,
						maxLength: 80,
						isRequired: !0,
						isDisabled: d.isPending
					}),
					/* @__PURE__ */ (0, Y.jsx)(ae, {
						label: H("manage:tasteSources.profilePath"),
						value: c,
						onChange: l,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: d.isPending,
						hint: H("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, Y.jsx)(u, {
							variant: "ghost",
							disabled: d.isPending,
							onClick: () => {
								a(!1), d.reset();
							},
							children: H("manage:shared.cancel")
						}), /* @__PURE__ */ (0, Y.jsx)(u, {
							type: "submit",
							variant: "secondary",
							disabled: !o.trim() || !c.trim(),
							...F(d.isPending),
							children: H("manage:shared.add")
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "inline-grid w-full min-w-0 gap-2 sm:grid-cols-2",
				children: [r, e.map((e) => {
					let n = t.filter((t) => e.source_keys?.includes(t.source_key)), r = n.reduce((e, t) => e + (t.visits || 0), 0), i = n.reduce((e, t) => e + (t.bookmarks || 0), 0);
					return /* @__PURE__ */ (0, Y.jsxs)("div", {
						"data-taste-source": "browser",
						className: sa,
						children: [
							/* @__PURE__ */ (0, Y.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, Y.jsx)(Kn, { name: e.name })
							}),
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: "flex min-w-0 grow flex-col gap-0.5",
								children: [
									/* @__PURE__ */ (0, Y.jsx)("b", {
										className: "text-body-2-medium break-words text-text-primary",
										children: e.name
									}),
									/* @__PURE__ */ (0, Y.jsx)("span", {
										className: "break-all text-caption-1-regular text-text-secondary",
										children: e.path
									}),
									/* @__PURE__ */ (0, Y.jsx)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: e.enabled ? e.available ? H("manage:tasteSources.profileCount", { count: e.profiles }) : H("manage:tasteSources.profileUnavailable") : H("manage:tasteSources.readingStopped")
									}),
									n.length ? /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: [
											H("manage:tasteSources.historyCount", { count: r }),
											" · ",
											H("manage:tasteSources.bookmarkCount", { count: i })
										]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("span", {
								className: "flex shrink-0 gap-1",
								children: [/* @__PURE__ */ (0, Y.jsx)(u, {
									variant: "secondary",
									size: "small",
									...F(d.isPending),
									iconOnly: !0,
									leadingIcon: e.enabled ? ce : A,
									"aria-label": `${e.enabled ? H("manage:tasteSources.stopReading") : H("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
										e.enabled ? Je({
											title: H("manage:tasteSources.stopReadingTitle", { browser: e.name }),
											body: H("manage:tasteSources.stopReadingBody"),
											confirmLabel: H("manage:tasteSources.stopReading"),
											onConfirm: () => d.mutateAsync({
												operation: "disable",
												id: e.id
											})
										}) : d.mutate({
											operation: "enable",
											id: e.id
										});
									}
								}), /* @__PURE__ */ (0, Y.jsx)(u, {
									variant: "secondary",
									size: "small",
									iconOnly: !0,
									leadingIcon: E,
									...F(d.isPending),
									"aria-label": H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										Je({
											title: H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: H("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: H("manage:tasteSources.deleteBrowser"),
											danger: !0,
											holdToConfirm: !0,
											onConfirm: () => d.mutateAsync({
												operation: "delete_browser",
												id: e.id
											})
										});
									}
								})]
							})
						]
					}, e.id);
				})]
			})
		]
	});
}
// src/react/taste/taste-page.tsx
var la = 10, ua = We({ className: "flex flex-col gap-4" }), da = We({
	variant: "raised",
	radius: "tile",
	padding: "tile"
}), fa = H("manage:taste.readHistoryTooltip"), pa = H("manage:taste.noSourceHint"), ma = H("manage:taste.noLeadHint"), ha = H("manage:taste.noCategoryHint"), ga = H("manage:taste.gapHint"), _a = H("manage:taste.noBrowserTagHint"), va = H("manage:taste.noBrowserCreatorHint"), ya = H("manage:taste.noDomainHint"), ba = H("manage:taste.noPeachTagHint"), xa = H("manage:taste.noPeachCreatorHint"), Sa = H("manage:taste.noPeachActressHint"), Ca = H("manage:taste.guideLocal"), wa = H("manage:taste.guideRemote"), Ta = H("manage:taste.guideRefresh"), Ea = H("manage:taste.removeSourceBody"), Da = "peach-taste-guide-dismissed", Oa = "\0", ka = (e, t) => {
	let [n = "", r = ""] = e.split(Oa);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		n,
		t,
		r
	] });
}, Aa = (0, W.createContext)(/* @__PURE__ */ (0, Y.jsx)(d, {
	size: "small",
	href: "/",
	children: H("manage:shared.browseCollection")
}));
function ja() {
	return (0, W.useContext)(Aa);
}
function Z({ icon: e, term: t, figure: n, detail: r, accent: i, onOpen: a }) {
	let o = /* @__PURE__ */ (0, Y.jsx)(Nn, {
		icon: e,
		label: t,
		figure: n,
		accent: i,
		meta: r
	});
	return a ? /* @__PURE__ */ (0, Y.jsx)(Ce, {
		onPress: a,
		children: o
	}) : o;
}
var Q = "scroll-mt-20 outline-none";
function $(e) {
	let t = document.getElementById(e);
	if (!t) return;
	let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t.scrollIntoView({
		behavior: n ? "auto" : "smooth",
		block: "start"
	}), t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 });
}
function Ma(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(H("shell:format.listSeparator"));
}
function Na({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [$e(e).toUpperCase(), /* @__PURE__ */ (0, Y.jsx)(j, {
			src: Xt({ domain: t }),
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
function Pa({ html: e }) {
	return /* @__PURE__ */ (0, Y.jsx)("span", {
		className: R("relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary", M),
		dangerouslySetInnerHTML: { __html: e }
	});
}
function Fa({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, Y.jsx)(ne, {
		size: "compact",
		icon: jt,
		title: H("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, Y.jsx)(ja, {}),
		children: r
	});
	let a = It(e);
	return /* @__PURE__ */ (0, Y.jsx)(Fn, {
		previewCount: la,
		ranked: !0,
		className: "inline-grid w-full gap-x-7 gap-y-2 sm:grid-cols-2",
		rows: e.map((e, r) => {
			let o = String(e.source_domain || "");
			return {
				key: `${e.name}:${r}`,
				share: a[r] ?? 0,
				name: e.name,
				detail: Ft(e),
				leading: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
					n === "domain" ? /* @__PURE__ */ (0, Y.jsx)(Na, {
						name: e.name,
						domain: e.name
					}) : null,
					n === "creator" && !e.entity_id && !e.has_avatar && o ? /* @__PURE__ */ (0, Y.jsx)(Na, {
						name: e.name,
						domain: o
					}) : null,
					n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !o) ? /* @__PURE__ */ (0, Y.jsx)(Pa, { html: He(e.name, e.entity_id ? {
						id: e.entity_id,
						has_image: !!e.has_image,
						image_version: e.image_version,
						avatar_focus: e.avatar_focus,
						avatar_stand_in: e.avatar_stand_in
					} : null, e.has_avatar ? e.representative_asset_id ?? null : null, n === "creator" ? "creator" : t || "performer") }) : null
				] }),
				onPress: t && e.peach_items ? () => i(t, e.name) : void 0
			};
		})
	});
}
function Ia({ label: e, panels: i, onSignal: a, id: o, selected: s, onSelect: c }) {
	return /* @__PURE__ */ (0, Y.jsxs)(r, {
		id: o,
		selectedKey: s,
		onSelectionChange: c ? (e) => c(String(e)) : void 0,
		className: R(We({ padding: "none" }), "flex flex-col", o && Q),
		children: [/* @__PURE__ */ (0, Y.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, Y.jsx)(_e, {
				"aria-label": e,
				className: he,
				children: i.map((e) => /* @__PURE__ */ (0, Y.jsx)(n, {
					id: e.id,
					className: me,
					children: e.name
				}, e.id))
			})
		}), i.map((e) => /* @__PURE__ */ (0, Y.jsx)(t, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
			children: /* @__PURE__ */ (0, Y.jsx)(Fa, {
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
function La({ data: t, onSignal: n, navigate: r }) {
	let i = t.analysis;
	if (!i?.headline) return null;
	let a = i.confidence || {}, o = [...(i.explore || []).map((e) => ({
		key: `tag:${e.tag}`,
		title: I(e, "title"),
		detail: I(e, "detail"),
		act: () => n("tag", e.tag)
	})), ...(i.next_steps || []).map((e) => ({
		key: `route:${e.route}`,
		title: I(e, "title"),
		detail: I(e, "detail"),
		act: () => r(e.route)
	}))];
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: ua,
		"aria-label": H("manage:taste.summary"),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: H("manage:taste.summary")
					}),
					/* @__PURE__ */ (0, Y.jsx)("p", {
						className: "max-w-prose text-title-2-regular wrap-anywhere text-text-primary",
						children: I(i, "headline")
					}),
					/* @__PURE__ */ (0, Y.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, Y.jsx)("i", {
							"aria-hidden": !0,
							className: R("size-2 shrink-0 rounded-full", a.level === "high" ? "bg-status-lime-text" : a.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary")
						}), /* @__PURE__ */ (0, Y.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: I(a, "label") || H("manage:taste.stillLearning")
						})]
					})
				]
			}),
			i.points?.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
				children: i.points.map((t) => /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: R(da, "flex flex-col gap-1"),
					children: [/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: I(t, "label")
					}), t.items?.length ? /* @__PURE__ */ (0, Y.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": I(t, "label"),
						children: t.items.map((t) => /* @__PURE__ */ (0, Y.jsx)("li", {
							className: "min-w-0",
							children: /* @__PURE__ */ (0, Y.jsxs)(e, {
								"data-media-tag": "",
								"data-tag": t.name,
								"aria-label": H("manage:taste.openPreferredTag", {
									tag: t.name,
									count: t.count
								}),
								onPress: () => n("tag", t.name),
								children: [t.name, /* @__PURE__ */ (0, Y.jsx)("span", {
									className: "ms-1 tabular-nums opacity-60",
									children: t.count.toLocaleString()
								})]
							})
						}, t.name))
					}) : /* @__PURE__ */ (0, Y.jsx)("span", {
						className: "text-body-2-regular break-words text-text-primary",
						children: I(t, "text")
					})]
				}, t.label))
			}) : null,
			o.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
				className: "flex flex-col gap-2",
				children: o.map((e) => /* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					onClick: e.act,
					className: R(da, "flex w-full cursor-pointer items-center gap-3 text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"),
					children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
						className: "flex min-w-0 grow flex-col gap-1",
						children: [/* @__PURE__ */ (0, Y.jsx)("b", {
							className: "text-body-2-medium wrap-anywhere text-text-primary",
							children: e.title
						}), /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "text-caption-1-regular wrap-anywhere text-text-secondary",
							children: e.detail
						})]
					}), /* @__PURE__ */ (0, Y.jsx)(Nt, {
						"aria-hidden": !0,
						className: "size-4 shrink-0 text-text-tertiary"
					})]
				}, e.key))
			}) : /* @__PURE__ */ (0, Y.jsx)(ne, {
				size: "compact",
				icon: jt,
				title: H("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, Y.jsx)(d, {
					size: "small",
					href: "/",
					children: H("manage:shared.browseCollection")
				}),
				children: ma
			})
		]
	});
}
function Ra({ onboarding: e, done: t }) {
	let [n, r] = (0, W.useState)(() => {
		try {
			return localStorage.getItem(Da) === "1";
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, Y.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
		children: /* @__PURE__ */ (0, Y.jsxs)(D, {
			trailing: !0,
			summary: H("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Ca
				}),
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: wa
				}),
				/* @__PURE__ */ (0, Y.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, Y.jsx)("li", { children: ka(H("manage:taste.guideChrome", { link: Oa }), /* @__PURE__ */ (0, Y.jsxs)("a", {
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["Google Takeout", /* @__PURE__ */ (0, Y.jsx)(Me, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, Y.jsx)("li", { children: ka(H("manage:taste.guideOther", { link: Oa }), /* @__PURE__ */ (0, Y.jsxs)("a", {
						href: "https://github.com/purarue/browserexport",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["browserexport", /* @__PURE__ */ (0, Y.jsx)(Me, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) })]
				}),
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Ta
				}),
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, Y.jsx)(u, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
								localStorage.setItem(Da, "1");
							} catch {}
							r(!0);
						},
						children: H("manage:shared.skip")
					})
				})
			]
		})
	});
}
function za({ busy: e, onRefresh: t, onImport: n, onImportBookmarks: r }) {
	let [s, c] = (0, W.useState)(!1);
	return /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: /* @__PURE__ */ (0, Y.jsxs)("span", {
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
		children: [/* @__PURE__ */ (0, Y.jsxs)(Ae, { children: [/* @__PURE__ */ (0, Y.jsx)(i, { children: /* @__PURE__ */ (0, Y.jsx)(u, {
			size: "small",
			leadingIcon: te,
			onClick: t,
			...F(e),
			children: H("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, Y.jsx)(ke, {
			size: "md",
			children: fa
		})] }), /* @__PURE__ */ (0, Y.jsxs)(a, {
			label: H("manage:taste.moreHistoryOptions"),
			className: "w-52",
			isOpen: s,
			onOpenChange: (t) => c(t && !e),
			trigger: /* @__PURE__ */ (0, Y.jsx)(u, {
				size: "small",
				iconOnly: !0,
				leadingIcon: Xe,
				"aria-label": H("manage:taste.moreHistoryOptions"),
				...F(e)
			}),
			children: [
				/* @__PURE__ */ (0, Y.jsx)(o, {
					id: "refresh",
					icon: /* @__PURE__ */ (0, Y.jsx)(te, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: t,
					children: H("manage:taste.readBrowserHistory")
				}),
				/* @__PURE__ */ (0, Y.jsx)(o, {
					id: "import",
					icon: /* @__PURE__ */ (0, Y.jsx)(pe, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: n,
					children: H("manage:taste.importHistoryFile")
				}),
				/* @__PURE__ */ (0, Y.jsx)(o, {
					id: "bookmarks",
					icon: /* @__PURE__ */ (0, Y.jsx)(it, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: r,
					children: H("manage:taste.importBookmarksFile")
				})
			]
		})]
	}) });
}
function Ba({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = Cn({
		mutationFn: (e) => Rt(e, n),
		onSuccess: (e) => {
			Mt.setQueryData(an(n), e.dashboard), r(H("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, Y.jsxs)(ca, {
		browsers: t,
		sources: e,
		range: n,
		children: [a.error ? /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "sm:col-span-2",
			children: /* @__PURE__ */ (0, Y.jsx)(P, {
				tone: "error",
				children: z(a.error)
			})
		}) : null, e.length ? /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: e.filter((e) => !t.some((t) => t.source_keys?.includes(e.source_key))).map((e) => /* @__PURE__ */ (0, Y.jsxs)("div", {
			"data-taste-source": "import",
			className: sa,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, Y.jsx)(pe, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, Y.jsx)(Fe, {
						"aria-hidden": !0,
						className: "size-4"
					})
				}),
				/* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex min-w-0 grow flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, Y.jsx)("b", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.profile
					}), /* @__PURE__ */ (0, Y.jsx)("small", {
						className: "min-w-0 text-caption-1-regular break-words text-text-secondary",
						children: H(e.bookmarks ? "manage:taste.importedBookmarks" : "manage:taste.importedHistory", {
							host: e.host,
							count: Number(e.visits || e.bookmarks || 0)
						})
					})]
				}),
				/* @__PURE__ */ (0, Y.jsx)(u, {
					variant: "secondary",
					size: "small",
					"aria-label": H("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
					leadingIcon: E,
					...F(a.isPending),
					onClick: () => {
						a.isPending || Je({
							title: H("manage:taste.removeSource"),
							body: Ea,
							confirmLabel: H("manage:taste.removeSource"),
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, Y.jsx)(ne, {
			size: "compact",
			icon: Fe,
			title: H("manage:taste.noSourcesTitle"),
			actions: i,
			children: pa
		})]
	});
}
function Va(e) {
	let { onSignal: i, navigate: a, toast: o, onboarding: s } = e, [l, f] = (0, W.useState)("all"), [p, m] = (0, W.useState)("browser"), [h, g] = (0, W.useState)("tags"), _ = (0, W.useRef)(null), v = (0, W.useRef)(null), y = Tn({
		queryKey: an(l),
		queryFn: ({ signal: e }) => Ze(l, e),
		placeholderData: Et,
		refetchInterval: sn
	}), { job: b, running: x, outcome: S, start: C } = gn({
		queryKey: we,
		queryFn: ({ signal: e }) => Qe(e),
		start: () => Qt(l),
		taskKey: Te,
		onFinish: (e) => {
			e.status !== "failed" && (Mt.invalidateQueries({ queryKey: ["taste"] }), o(e.warnings?.length ? H("manage:taste.partialHistory") : H("manage:taste.analysisUpdated")));
		}
	}), w = Cn({
		mutationFn: (e) => Ze(e, void 0, !0),
		onSuccess: (e, t) => {
			Mt.setQueryData(an(t), e);
		}
	}), [T, E] = (0, W.useState)(null), D = Cn({
		mutationFn: (e) => vt(e, E),
		onSuccess: (e) => {
			Mt.setQueryData(an("all"), e.dashboard), f("all"), o(H("manage:taste.dataImported"));
		}
	}), ee = (e) => {
		D.isPending || (D.reset(), E(null), D.mutate(e));
	}, te = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && ee(t);
	}, re = () => {
		x || C.isPending || (C.reset(), C.mutate());
	}, O = y.data;
	if (y.isPending) return /* @__PURE__ */ (0, Y.jsx)("div", {
		role: "status",
		"aria-label": H("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: cn() }
	});
	if (!O) return /* @__PURE__ */ (0, Y.jsx)(Hn, { children: /* @__PURE__ */ (0, Y.jsx)(P, {
		tone: "error",
		title: H("manage:taste.loadFailedTitle"),
		children: y.error ? z(y.error) : H("manage:taste.loadFailedBody")
	}) });
	let k = O.summary || {}, A = O.coverage || {}, j = O.rankings || {}, ae = O.storage || {}, M = nn(j.browser_categories || []), oe = Pt(M).length > 0, N = O.gaps || [], se = A.tagged || 0, ce = A.identified || 0, le = C.error ? z(C.error) : D.error ? z(D.error) : w.error ? z(w.error) : S?.status === "failed" ? wt(S, "error") || H("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, Y.jsx)(u, {
			variant: "secondary",
			...F(x || C.isPending || D.isPending),
			onClick: re,
			children: H("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, Y.jsx)(u, {
			variant: "secondary",
			...F(D.isPending),
			onClick: () => _.current?.click(),
			children: H("manage:taste.importHistoryFile")
		})]
	});
	return /* @__PURE__ */ (0, Y.jsx)(Hn, { children: /* @__PURE__ */ (0, Y.jsxs)(Aa, {
		value: l === "all" ? p === "peach" ? /* @__PURE__ */ (0, Y.jsx)(d, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: H("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, Y.jsx)(u, {
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: H("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)(r, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, Y.jsxs)(_e, {
							"aria-label": H("manage:taste.evidenceLabel"),
							className: he,
							children: [/* @__PURE__ */ (0, Y.jsx)(n, {
								id: "peach",
								className: me,
								children: H("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, Y.jsx)(n, {
								id: "browser",
								className: me,
								children: H("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, Y.jsx)(ve, {
								"aria-label": H("manage:taste.rangeLabel"),
								selectedKey: l,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: Ee.map(([e, t]) => /* @__PURE__ */ (0, Y.jsx)(ye, {
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, Y.jsxs)(ie, {
								label: H("manage:taste.importHistoryFile"),
								disabled: D.isPending || x || C.isPending,
								compact: !0,
								onFile: ee,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(za, {
										busy: x || C.isPending || D.isPending,
										onRefresh: re,
										onImport: () => _.current?.click(),
										onImportBookmarks: () => v.current?.click()
									}),
									/* @__PURE__ */ (0, Y.jsx)("input", {
										ref: _,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										onChange: te
									}),
									/* @__PURE__ */ (0, Y.jsx)("input", {
										ref: v,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										"data-bookmark-import": !0,
										onChange: te
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, Y.jsx)(Ra, {
						onboarding: s,
						done: !!(k.history_sources || O.updated_at)
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
							x ? /* @__PURE__ */ (0, Y.jsx)(De, {
								kind: Re("taste-refresh"),
								label: wt(b, "message") || H("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, Y.jsx)(De, {
								kind: "gather",
								label: H("manage:taste.importing")
							}) : /* @__PURE__ */ (0, Y.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
								children: /* @__PURE__ */ (0, Y.jsx)(je, {
									reading: T,
									label: /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, Y.jsx)(c, { kind: "linear-dots" }), H("manage:taste.uploading")]
									})
								})
							})),
							!y.isPlaceholderData && O.stale && O.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "error",
								action: /* @__PURE__ */ (0, Y.jsx)(u, {
									variant: "secondary",
									size: "small",
									...F(w.isPending),
									onClick: () => w.mutate(l),
									children: H("manage:shared.retryNow")
								}),
								children: H("manage:taste.updateFailedStale", {
									time: ln(O.computed_at),
									error: Jt(O.message_code ?? "", O.error, O.message_params)
								})
							}) : !y.isPlaceholderData && O.stale ? /* @__PURE__ */ (0, Y.jsx)(De, {
								kind: Re("taste-refresh"),
								label: H("manage:taste.updatingStale", { time: ln(O.computed_at) })
							}) : null,
							le ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "error",
								children: le
							}) : null,
							S?.warnings?.length ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "warning",
								children: Yt(S.warnings, S.warning_codes, S.warning_params).join(H("shell:format.semicolonSeparator"))
							}) : null
						]
					}),
					y.isPlaceholderData ? /* @__PURE__ */ (0, Y.jsx)(t, {
						id: p,
						children: /* @__PURE__ */ (0, Y.jsx)("div", {
							role: "status",
							"aria-label": H("shell:spinner.loading"),
							"aria-busy": "true",
							className: ge,
							dangerouslySetInnerHTML: { __html: on(p === "peach" ? "peach" : "browser") }
						})
					}) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)(t, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: ge,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 0,
										icon: fn,
										term: H("manage:tasteSkeleton.browsingHistory"),
										figure: Number(k.history_visits || 0).toLocaleString(),
										detail: gt(k),
										onOpen: () => $("taste-browser-activity")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 1,
										icon: Dt,
										term: H("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Ma(M) || H("manage:taste.noTopDimension"),
										onOpen: () => $("taste-browser-profile")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 2,
										icon: jt,
										term: H("manage:tasteSkeleton.browsingLeads"),
										figure: N.length.toLocaleString(),
										detail: Ma(N) || H("manage:taste.noBrowsingLeads"),
										onOpen: () => {
											g("gaps"), $("taste-browser-dimensions");
										}
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 3,
										icon: it,
										term: H("manage:taste.bookmarks"),
										figure: Number(k.bookmarks || 0).toLocaleString(),
										detail: H("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: rt(ae.bytes || 0)
										}),
										onOpen: () => $("taste-sources")
									})
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("section", {
								id: "taste-browser-profile",
								className: R(oe ? `${ua} md:flex-row md:gap-6` : ua, Q),
								"aria-label": H("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: oe ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: H("manage:taste.browsingProfile")
										}),
										oe ? /* @__PURE__ */ (0, Y.jsx)(ia, {
											rows: M,
											label: H("manage:taste.topDimensions")
										}) : null,
										/* @__PURE__ */ (0, Y.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: O.updated_at ? H("manage:taste.updatedAt", { date: tn(O.updated_at) }) : H("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, Y.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
									children: M.length ? /* @__PURE__ */ (0, Y.jsx)(aa, {
										rows: M,
										label: H("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, Y.jsx)(ne, {
										size: "compact",
										icon: jt,
										title: H("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, Y.jsx)(ja, {}),
										children: ha
									})
								})]
							}),
							/* @__PURE__ */ (0, Y.jsx)("div", {
								id: "taste-browser-activity",
								className: Q,
								children: /* @__PURE__ */ (0, Y.jsx)(Pn, {
									activity: O.activity,
									title: H("manage:taste.browsingActivity"),
									dailyTitle: H("manage:taste.dailyActivity"),
									words: {
										unit: (e) => H("manage:taste.siteVisitsUnit", { count: e }),
										series: H("manage:taste.visitsSeries"),
										cell: (e) => H("manage:taste.visitsCell", { count: e })
									},
									tone: 4,
									empty: H("manage:taste.noVisitsHint")
								})
							}),
							/* @__PURE__ */ (0, Y.jsx)(oa, { flows: O.creator_flows }),
							/* @__PURE__ */ (0, Y.jsx)(Ia, {
								label: H("manage:taste.browserDimensions"),
								onSignal: i,
								id: "taste-browser-dimensions",
								selected: h,
								onSelect: g,
								panels: [
									{
										id: "tags",
										name: H("manage:shared.tags"),
										props: {
											rows: j.browser_tags || [],
											kind: "tag",
											visual: "none",
											empty: _a
										}
									},
									{
										id: "creators",
										name: H("manage:shared.creators"),
										props: {
											rows: j.browser_creators || [],
											kind: "creator",
											visual: "creator",
											empty: va
										}
									},
									{
										id: "performers",
										name: H("manage:shared.actresses"),
										props: {
											rows: j.browser_performers || [],
											kind: "performer",
											visual: "entity",
											empty: H("manage:taste.noActressHistory")
										}
									},
									{
										id: "domains",
										name: H("manage:taste.topSites"),
										props: {
											rows: j.domains || [],
											kind: "",
											visual: "domain",
											empty: ya
										}
									},
									{
										id: "gaps",
										name: H("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: N,
											kind: "",
											visual: "none",
											empty: ga
										}
									}
								]
							})
						]
					}), /* @__PURE__ */ (0, Y.jsxs)(t, {
						id: "peach",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: ge,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 0,
										icon: Ne,
										term: H("manage:taste.watchedInPeach"),
										figure: Number(k.peach_items || 0).toLocaleString(),
										detail: rn(k.peach_seconds || 0),
										onOpen: () => $("taste-peach-viewing")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 1,
										icon: Le,
										term: H("manage:shared.like"),
										figure: Number(k.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 2,
										icon: Ue,
										term: H("manage:taste.disliked"),
										figure: Number(k.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, Y.jsx)(Z, {
										accent: 3,
										icon: Dt,
										term: H("manage:taste.tagged"),
										figure: se.toLocaleString(),
										onOpen: () => $("taste-peach-viewing")
									})
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("section", {
								id: "taste-peach-viewing",
								className: R(`${ua} md:flex-row md:gap-6`, Q),
								"aria-label": H("manage:taste.peachViewing"),
								children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-72 md:pr-6 md:pb-0",
									children: [
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: H("manage:taste.peachViewing")
										}),
										/* @__PURE__ */ (0, Y.jsx)("b", {
											className: "text-display-4-medium tabular-nums text-text-primary",
											children: Number(k.peach_items || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-body-2-regular text-text-secondary",
											children: H("manage:taste.watchedOrRatedUnit", { count: Number(k.peach_items || 0) })
										})
									]
								}), /* @__PURE__ */ (0, Y.jsxs)("div", {
									className: "flex min-w-0 grow flex-col",
									children: [/* @__PURE__ */ (0, Y.jsx)(Ha, {
										term: H("manage:taste.tagged"),
										value: se,
										rest: A.untagged || 0
									}), /* @__PURE__ */ (0, Y.jsx)(Ha, {
										term: H("manage:taste.identified"),
										value: ce,
										rest: A.unidentified || 0
									})]
								})]
							}),
							/* @__PURE__ */ (0, Y.jsx)(Ia, {
								label: H("manage:taste.peachDimensions"),
								onSignal: i,
								panels: [
									{
										id: "tags",
										name: H("manage:shared.tags"),
										props: {
											rows: j.peach_tags || [],
											kind: "tag",
											visual: "none",
											empty: ba
										}
									},
									{
										id: "creators",
										name: H("manage:shared.creators"),
										props: {
											rows: j.peach_creators || [],
											kind: "creator",
											visual: "creator",
											empty: xa
										}
									},
									{
										id: "performers",
										name: H("manage:shared.actresses"),
										props: {
											rows: j.peach_performers || [],
											kind: "performer",
											visual: "entity",
											empty: Sa
										}
									}
								]
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, Y.jsx)(La, {
				data: O,
				onSignal: i,
				navigate: a
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				id: "taste-sources",
				className: Q,
				children: /* @__PURE__ */ (0, Y.jsx)(Ba, {
					sources: O.sources || [],
					browsers: O.browsers || [],
					window: l,
					toast: o,
					emptyActions: ue
				})
			})
		]
	}) });
}
function Ha({ term: e, value: t, rest: n }) {
	let r = Math.max(t + n, 1);
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, Y.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: e }), /* @__PURE__ */ (0, Y.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [t.toLocaleString(), /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: H("manage:taste.remainingCount", { count: n })
				})]
			})]
		}), /* @__PURE__ */ (0, Y.jsx)(de, {
			meter: !0,
			label: H("manage:shared.termProgress", {
				term: e,
				value: t.toLocaleString(),
				total: r.toLocaleString()
			}),
			value: t,
			max: r
		})]
	});
}
export { Da as TASTE_GUIDE_KEY, Va as TastePage };

//# debugId=91c5b98b-266c-42a8-9a19-1c81dbd910a5