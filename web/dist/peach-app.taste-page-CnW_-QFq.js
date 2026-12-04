(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "57f1225e-c4bb-4cdd-8d82-d80090876e97", e._sentryDebugIdIdentifier = "sentry-dbid-57f1225e-c4bb-4cdd-8d82-d80090876e97");
	} catch {}
})();
import { $542a13ca2fa5b484$export$5b6b19405a83ff9d as e, $7705c033048f6da7$export$353f5b6fc5456de1 as t, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as n, $b4f18e3395fe64d7$export$3e41faf802a29e71 as r, $b4f18e3395fe64d7$export$b2539bed5023c21c as i, ActivePoints as a, ActivityMotion as o, AnimatedItems as s, Button as c, ButtonLink as l, CHART_CARD as u, CHART_COLORS as d, CartesianLabelListContextProvider as f, CategoryTick as p, ChartBackground as m, ChartContainer as h, ChartHead as g, ChartLegend as _, ChartLegendContent as v, ChartTip as y, ChartTooltip as b, ChartTooltipContent as x, DataLabelColorsContextProvider as S, DataLabelThemeContextProvider as C, DefaultZIndexes as w, DeleteIcon as T, Disclosure as E, Dots as D, E3 as ee, EmptyState as te, EvilBarChart as O, FLOW_LABEL_X as ne, FLOW_VIEWBOX as k, FileDropArea as re, FillObjectDefinition as A, Gg as ie, ImageWithFallback as j, Input as ae, LEGACY_AVATAR_IMG as M, LabelListFromLabelProp as oe, Layer as N, LoadingIndicator as se, MENU_ITEM as ce, MENU_ITEM_INTERACTIVE as le, MENU_POPOVER_SURFACE as ue, MenuDialog as de, Note as P, OV as fe, PolarLabelContextProvider as pe, PolarLabelFromLabelProp as me, Progress as he, RegisterGraphicalItemId as ge, Rf as _e, SEGMENT as ve, SEGMENTED_TRACK as ye, STAT_STRIP as be, SegmentedTabList as xe, Select$1 as Se, SelectItem$1 as Ce, SetPolarGraphicalItem as we, SetPolarLegendPayload as Te, SetTooltipEntrySettings as Ee, StatButton as De, TASTE_REFRESH_KEY as Oe, TASTE_REFRESH_TASK as ke, TASTE_WINDOWS as Ae, TaskProgress as je, Text as Me, UploadProgress as Ne, Wt as Pe, Xt as Fe, ZIndexLayer as Ie, _8 as Le, __toESM as Re, aB as ze, activityKind as Be, adaptEventsOfChild as Ve, addRadiusAxis as He, arrayTooltipSearcher as Ue, avatarInner as We, busyProps as F, cB as Ge, cardClass as Ke, categoryAxisWidth as qe, clsx as Je, cn as Ye, codedText as I, configureTasteBrowser as Xe, confirmModal as Ze, createSelector as L, cx as Qe, defaultPolarRadiusAxisProps as $e, errorMessage as R, f1 as et, fetchTaste as tt, fetchTasteJob as nt, firstGrapheme as rt, fitLabel as it, flowGraph as at, flowLabel as ot, fmtSize as st, g4 as ct, getAxisTypeBasedOnLayout as lt, getBandSizeOfAxis as ut, getClassNameFromUnknown as dt, getColorsCount as ft, getDotSymbol as pt, getFillUrl as mt, getLegendPayloadDot as ht, getPercentValue as gt, getSeriesFillId as _t, getTooltipNameProp as vt, getValueByDataKey as yt, historySpan as bt, identity as xt, importTasteExport as St, interpolate as Ct, isArrayLike as wt, isCategoricalAxis as Tt, isNullish as Et, iteratee as Dt, jobText as Ot, joinList as kt, keepPreviousData as At, mM as jt, matchAnimationItems as Mt, matchByIndex as Nt, noop as Pt, polarToCartesian as z, pv as Ft, queryClient as It, r2 as Lt, radarRows as Rt, rankDetail as zt, rankShares as Bt, removeRadiusAxis as Vt, removeTasteSource as Ht, require_jsx_runtime as Ut, require_react as Wt, resolveDefaultProps as Gt, selectAngleAxis as Kt, selectAngleAxisRangeWithReversed as qt, selectChartDataAndAlwaysIgnoreIndexes as Jt, selectChartLayout as Yt, selectPolarViewBox as Xt, selectRadiusAxis as Zt, serverLabel as Qt, serverLabelList as $t, siteMarkUrl as en, splitFill as tn, startTasteRefresh as nn, svgPropertiesAndEvents as rn, svgPropertiesNoEvents as B, svgPropertiesNoEventsFromUnknown as an, t as V, tasteDate as on, tasteDimensions as sn, tasteHours as cn, tasteKey as H, tasteMetricsSkeleton as ln, tasteRefetchInterval as un, tasteSkeleton as dn, tasteTime as fn, tone as pn, topScores as mn, uo as hn, useAnimationCallbacks as gn, useAnimationStartSnapshot as _n, useAppDispatch as vn, useAppSelector as U, useBackgroundJob as yn, useBackwardsCompatibleTheme as bn, useEffectiveDataKey as xn, useFillPaint as Sn, useGraphicalItemIdentity as Cn, useGraphicalItemThemeFill as wn, useIsPanorama as Tn, useMutation as En, usePolarChartLayout as Dn, useQuery as On, useRechartsTheme as kn, useSeriesDataLabelColors as An, useSeriesLabelThemeResolver as jn, useThemeFillObject as Mn, useThemedActiveStyles as Nn, useUnthemedColors as Pn, withFillColor as Fn } from "./peach-app.js";
import { SnapshotStat as In } from "./peach-app.snapshot-stat-B-zhK0df.js";
import { ActivityHeat as Ln, BAR_DOMAIN as Rn, ExpandableRanking as zn, PolarAngleAxis as Bn, Polygon as Vn, barLabel as Hn, selectPolarAngleAxisTicks as Un, selectPolarAxisScale as Wn, selectPolarAxisTicks as Gn } from "./peach-app.expandable-ranking-C7fLvC66.js";
import { Page as Kn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as qn, defaultPolarChartProps as Jn, selectUnfilteredPolarItems as Yn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as Xn } from "./peach-app.browser-icon-N9Od-bAf.js";
var Zn = L([(e, t) => Un(e, "angleAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), Qn = L([(e, t) => Gn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), W = /* @__PURE__ */ Re(Wt()), $n = [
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
function er(e, t) {
	if (e == null) return {};
	var n, r, i = tr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function tr(e, t) {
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
function nr(e, t) {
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
		t % 2 ? nr(Object(n), !0).forEach(function(t) {
			rr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function rr(e, t, n) {
	return (t = ir(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ir(e) {
	var t = ar(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ar(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var or = (e, t, n, r) => {
	var i = "";
	return r.forEach((r, a) => {
		var o = z(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
}, sr = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.polarAngles, o = e.radialLines;
	if (!a || !a.length || !o) return null;
	var s = K({}, B(e));
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-angle" }, a.map((e) => {
		var a = z(t, n, r, e), o = z(t, n, i, e);
		return /*#__PURE__*/ W.createElement("line", G({ key: `line-${e}` }, s, {
			x1: a.x,
			y1: a.y,
			x2: o.x,
			y2: o.y
		}));
	}));
}, cr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = K({}, B(e));
	return /*#__PURE__*/ W.createElement("circle", G({}, i, {
		className: Je("recharts-polar-grid-concentric-circle", e.className),
		cx: t,
		cy: n,
		r
	}));
}, lr = (e) => {
	var t = e.radius, n = K({}, B(e));
	return /*#__PURE__*/ W.createElement("path", G({}, n, {
		className: Je("recharts-polar-grid-concentric-polygon", e.className),
		d: or(t, e.cx, e.cy, e.polarAngles)
	}));
}, ur = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ W.createElement(cr, G({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ W.createElement(lr, G({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ W.createElement(cr, G({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ W.createElement(lr, G({ key: i }, e, {
			fill: "none",
			radius: t
		}));
	}));
}, dr = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, fr = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
	zIndex: w.grid
}, pr = (e) => {
	var t = K(K({}, e), {}, { fill: tn(e.fill).color }), n = bn((e) => Fn(e.grid), t, dr), r = Mn((e) => e.grid), i = Sn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = K(K(K({}, t), n), {}, { fill: i.paint }), o = Gt(a, fr), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = er(o, $n), y = U(Xt), b = U((e) => Zn(e, l)), x = U((e) => Qn(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => gt(e, w)), E = K({
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
	return /*#__PURE__*/ W.createElement(Ie, { zIndex: E.zIndex }, /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ W.createElement("defs", null, i.definition), /*#__PURE__*/ W.createElement(ur, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	})), /*#__PURE__*/ W.createElement(sr, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
pr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function mr(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function hr(e, t = xt) {
	if (e == null) return;
	let n = mr(e);
	if (n.length === 0) return;
	let r = Dt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
function gr(e, t = xt) {
	if (e == null) return;
	let n = mr(e);
	if (n.length === 0) return;
	let r = Dt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var _r = ["type"], vr = [
	"cx",
	"cy",
	"angle",
	"axisLine"
], yr = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
function br() {
	return br = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, br.apply(null, arguments);
}
function xr(e, t) {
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
		t % 2 ? xr(Object(n), !0).forEach(function(t) {
			Sr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Sr(e, t, n) {
	return (t = Cr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Cr(e) {
	var t = wr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function wr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Tr(e, t) {
	if (e == null) return {};
	var n, r, i = Er(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Er(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Dr = "radiusAxis", Or = { stroke: "#ccc" };
function kr(e) {
	var t = vn(), n = Dn(), r = (0, W.useMemo)(() => {
		var t = e.type, r = Tr(e, _r), i = lt(n, "radiusAxis", t);
		if (i != null) return q(q({}, r), {}, { type: i });
	}, [e, n]);
	return (0, W.useEffect)(() => r == null ? Pt : (t(He(r)), () => {
		t(Vt(r));
	}), [t, r]), null;
}
var Ar = (e, t, n, r) => {
	var i = e.coordinate;
	return z(n, r, i, t);
}, jr = (e) => {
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
}, Mr = (e, t, n, r) => {
	var i = hr(r, (e) => e.coordinate || 0);
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
		innerRadius: gr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, Nr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = Tr(e, vr), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = z(n, r, s[0], i), l = z(n, r, s[1], i), u = q(q(q({}, B(o)), {}, { fill: "none" }, B(a)), {}, {
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
	return /*#__PURE__*/ W.createElement("line", br({ className: "recharts-polar-radius-axis-line" }, u));
}, Pr = (e, t, n) => /*#__PURE__*/ W.isValidElement(e) ? /*#__PURE__*/ W.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ W.createElement(Me, br({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Fr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = Tr(e, yr), s = jr(e.orientation), c = B(o), l = an(a), u = t.map((t, o) => {
		var u = Ar(t, e.angle, e.cx, e.cy), d = q(q(q(q({
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
		return /*#__PURE__*/ W.createElement(N, br({
			className: Je("recharts-polar-radius-axis-tick", dt(a)),
			key: `tick-${t.coordinate}`
		}, Ve(e, t, o)), Pr(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Ir = (e) => {
	var t = e.radiusAxisId, n = bn((e) => e.axis, {
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
	}, Or), r = U(Xt), i = U((e) => Wn(e, "radiusAxis", t)), a = U((e) => Gn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = q(q(q({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ W.createElement(Ie, { zIndex: o.zIndex }, /*#__PURE__*/ W.createElement(N, { className: Je("recharts-polar-radius-axis", Dr, o.className) }, c && Nr(o, a), s && Fr(o, a), /*#__PURE__*/ W.createElement(pe, Mr(o.angle, o.cx, o.cy, a), /*#__PURE__*/ W.createElement(me, { label: o.label }), o.children)));
};
function Lr(e) {
	var t = Gt(e, $e);
	return /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(kr, {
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
	}), /*#__PURE__*/ W.createElement(Ir, t));
}
Lr.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function Rr(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function zr(e) {
	if (wt(e) && e.length !== 0) return Rr(mr(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function Br(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Vr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Br(Object(n), !0).forEach(function(t) {
			Hr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Br(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Hr(e, t, n) {
	return (t = Ur(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ur(e) {
	var t = Wr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Wr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Gr = (e, t) => Wn(e, "radiusAxis", t), Kr = L([Gr], (e) => {
	if (e != null) return { scale: e };
}), qr = L([Zt, Gr], (e, t) => {
	if (e != null && t != null) return Vr(Vr({}, e), {}, { scale: t });
}), Jr = (e, t, n, r) => Gn(e, "radiusAxis", t, r), Yr = (e, t, n) => Kt(e, n), Xr = (e, t, n) => Wn(e, "angleAxis", n), Zr = L([Yr, Xr], (e, t) => {
	if (e != null && t != null) return Vr(Vr({}, e), {}, { scale: t });
}), Qr = (e, t, n, r) => Gn(e, "angleAxis", n, r), $r = L([
	Yr,
	Xr,
	Xt,
	(e, t, n) => qt(e, n)
], (e, t, n, r) => {
	if (n != null && t != null && r != null) return {
		scale: t,
		type: e.type,
		dataKey: e.dataKey,
		cx: n.cx,
		cy: n.cy,
		range: r
	};
}), ei = (e, t, n, r, i) => i, ti = L([
	Yt,
	qr,
	Jr,
	Zr,
	Qr
], (e, t, n, r, i) => Tt(e, "radiusAxis") ? ut(t, n, !1) : ut(r, i, !1)), ni = L([Yn, ei], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), ri = L([
	Kr,
	$r,
	Jt,
	ni,
	ti
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return _i({
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
}), ii = [
	"id",
	"dotFill",
	"unthemedColors"
], ai = [
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
function oi() {
	return oi = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, oi.apply(null, arguments);
}
function si(e, t) {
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
		t % 2 ? si(Object(n), !0).forEach(function(t) {
			ci(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : si(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ci(e, t, n) {
	return (t = li(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function li(e) {
	var t = ui(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ui(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function di(e, t) {
	if (e == null) return {};
	var n, r, i = fi(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function fi(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function pi(e, t) {
	return e && e !== "none" ? e : t;
}
var mi = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
		dot: ht(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: pi(a, o),
		fill: n,
		value: vt(i, r),
		payload: e
	}];
}, hi = /*#__PURE__*/ W.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.tooltipType, c = e.id, l = {
		dataDefinedOnItem: void 0,
		getPosition: Pt,
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			nameKey: void 0,
			dataKey: t,
			name: vt(a, t),
			hide: o,
			type: s,
			color: pi(n, i),
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ W.createElement(Ee, { tooltipEntrySettings: l });
});
function gi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = di(n, ii), c = B(s);
	return /*#__PURE__*/ W.createElement(D, {
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: J(J({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
function _i(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = yt(e, n.dataKey, r), u = yt(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? zr(u) : u, m = Et(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(J(J({}, z(o, s, m, f)), {}, {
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
			var n = e.value[0], r = Et(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(J(J({}, e), {}, { radius: r }, z(o, s, r, e.angle)));
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
function vi(e) {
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
	return /*#__PURE__*/ W.createElement(f, { value: t ? i : void 0 }, r);
}
function yi(e) {
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
	var s = r.fillObject, c = di(r, ai), l = s == null ? r.fill : mt(_t(r.id)), u = /*#__PURE__*/ W.isValidElement(i) ? /*#__PURE__*/ W.cloneElement(i, J(J({}, c), {}, {
		fill: l,
		points: t
	})) : typeof i == "function" ? i(J(J({}, c), {}, {
		fill: l,
		points: t
	})) : /*#__PURE__*/ W.createElement(Vn, oi({}, rn(r), {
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
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ W.createElement(gi, {
		props: r,
		points: t
	}));
}
var bi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [J(J({}, e.next), {}, {
	x: Ct(e.prev.x, e.next.x, t),
	y: Ct(e.prev.y, e.next.y, t)
})] : [J(J({}, e.next), {}, {
	x: Ct(e.next.cx, e.next.x, t),
	y: Ct(e.next.cy, e.next.y, t)
})]);
function xi(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, c = t.animationBegin, l = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = _n(t, r), g = h.startValue, _ = Mt(g ?? null, a, d), v = gn(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = Dn();
	return S == null ? null : /*#__PURE__*/ W.createElement(vi, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ W.createElement(s, {
		animationInput: t,
		animationIdPrefix: "recharts-radar-",
		items: i,
		previousItemsRef: n,
		isAnimationActive: o,
		animationBegin: c,
		animationDuration: l,
		animationEasing: u,
		onAnimationStart: b,
		onAnimationEnd: x,
		animationInterpolateFn: f,
		animationMatchBy: d,
		layout: S
	}, (e, n) => {
		var r = n === 1 ? a : f(_, n, S);
		return h.syncStepValue(r, n), /*#__PURE__*/ W.createElement(yi, {
			points: e,
			baseLinePoints: r,
			props: t
		});
	}), /*#__PURE__*/ W.createElement(oe, { label: t.label }), t.children);
}
function Si(e) {
	var t = (0, W.useRef)(void 0), n = (0, W.useRef)(void 0);
	return /*#__PURE__*/ W.createElement(xi, {
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
var Ci = {
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: Nt,
	animationInterpolateFn: bi,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: w.area
};
function wi(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
	var i = Je("recharts-radar", n);
	return /*#__PURE__*/ W.createElement(Ie, { zIndex: e.zIndex }, /*#__PURE__*/ W.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ W.createElement("defs", null, /*#__PURE__*/ W.createElement(A, {
		id: _t(e.id),
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ W.createElement(Si, e)), /*#__PURE__*/ W.createElement(a, {
		points: r,
		mainColor: pi(e.stroke, e.fill),
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
function Ti(e) {
	var t = Tn(), n = U((n) => ri(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ W.createElement(wi, oi({}, e, {
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
function Ei(e) {
	var t = tn(e.fill), n = t.color, r = t.fillObject, i = J(J({}, e), {}, { fill: n }), a = kn(), o = xn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? Ci.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? Ci.radiusAxisId
	}), s = Cn(o, i), c = wn(o, i), l = r ?? c, u = jn(s), d = bn(s, i, void 0), f = d?.strokeDasharray, p = Pn(i), m = Nn(s, i), h = J(J({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? pt(i.dot),
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
	}), g = Gt(h, Ci), _ = i.fill ?? (a == null ? g.fill : pi(g.stroke, d?.fill)), v = An(pi(g.stroke, g.fill));
	return /*#__PURE__*/ W.createElement(ge, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(we, {
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
	}), /*#__PURE__*/ W.createElement(Te, { legendPayload: mi(g, _, l) }), /*#__PURE__*/ W.createElement(hi, {
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
	}), /*#__PURE__*/ W.createElement(C, { value: u }, /*#__PURE__*/ W.createElement(S, { value: v }, /*#__PURE__*/ W.createElement(Ti, oi({}, g, {
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
Ei.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Di(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Oi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Di(Object(n), !0).forEach(function(t) {
			ki(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Di(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ki(e, t, n) {
	return (t = Ai(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ai(e) {
	var t = ji(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ji(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Mi = ["axis"], Ni = Oi(Oi({}, Jn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Pi = /*#__PURE__*/ (0, W.forwardRef)((e, t) => {
	var n = Gt(e, Ni);
	return /*#__PURE__*/ W.createElement(qn, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Mi,
		tooltipPayloadSearcher: Ue,
		categoricalChartProps: n,
		ref: t
	});
}), Y = Ut(), Fi = W.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = W.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, Y.jsx)(Li, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		case "colored-border": return /* @__PURE__ */ (0, Y.jsx)(Ri, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		default: return /* @__PURE__ */ (0, Y.jsx)(Ii, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
}), Ii = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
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
Ii.displayName = "DefaultDot";
var Li = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: Ye(a, "text-background"),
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
Li.displayName = "PrimaryBorderDot";
var Ri = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, Y.jsxs)("g", {
	className: Ye(a, "text-background"),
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
Ri.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var zi = 1, Bi = .3, Vi = 6, Hi = 1500, Ui = "value", Wi = (0, W.createContext)(null);
function X() {
	let e = (0, W.use)(Wi);
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function Z({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
	let u = (0, W.useId)().replace(/:/g, ""), [d, f] = (0, W.useState)(o), p = ea(c, l), g = (0, W.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), _ = (0, W.useMemo)(() => ({
		config: e,
		isLoading: c,
		selectedDataKey: d,
		selectDataKey: g
	}), [
		e,
		c,
		d,
		g
	]);
	return /* @__PURE__ */ (0, Y.jsx)(Wi, {
		value: _,
		children: /* @__PURE__ */ (0, Y.jsxs)(h, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, Y.jsx)(se, { isLoading: c }), /* @__PURE__ */ (0, Y.jsxs)(Pi, {
				id: u,
				data: c ? p : t,
				...i,
				children: [
					a && /* @__PURE__ */ (0, Y.jsx)(m, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, Y.jsx)(ta, {})
				]
			})]
		})
	});
}
var Gi = () => null, Ki = () => null, qi = (e, t, n, r) => {
	let i = !1, a = !1;
	return W.Children.forEach(e, (e) => {
		if ((0, W.isValidElement)(e)) {
			if (e.type === Gi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, Y.jsx)(Fi, {
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
			if (e.type === Ki) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, Y.jsx)(Fi, {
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
}, Ji = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("stop", {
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
}) }), Yi = ({ id: e, dataKey: t, config: n }) => {
	let r = ft(n[t] ?? {});
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "0",
		children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Xi = ({ id: e, dataKey: t, config: n }) => {
	let r = ft(n[t] ?? {});
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${e}-radar-stroke-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Zi = ({ id: e, dataKey: t, config: n }) => {
	let r = ft(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
	return /* @__PURE__ */ (0, Y.jsx)("radialGradient", {
		id: `${e}-radar-fill-${t}`,
		cx: "50%",
		cy: "50%",
		r: "50%",
		children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
			dataKey: t,
			colorsCount: r,
			opacities: i
		})
	});
}, Qi = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, Y.jsxs)("filter", {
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
}), $i = (e) => [
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
].slice(0, e).map((e) => ({
	skill: e,
	[Ui]: 30 + Math.random() * 70
}));
function ea(e, t = Vi) {
	let [n, r] = (0, W.useState)(0);
	return (0, W.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
		}, Hi);
		return () => clearInterval(t);
	}, [e]), (0, W.useMemo)(() => $i(t), [t, n]);
}
var ta = () => /* @__PURE__ */ (0, Y.jsx)(Ei, {
	dataKey: Ui,
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
	animationDuration: Hi,
	animationEasing: "ease-in-out"
});
Z.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = Bi, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = X(), d = (0, W.useId)().replace(/:/g, "");
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
	}, m = t === "filled", { dot: h, activeDot: g } = qi(a, d, e, p.dot);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(Ei, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: zi,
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
		/* @__PURE__ */ (0, Y.jsx)(Yi, {
			id: d,
			dataKey: e,
			config: s
		}),
		/* @__PURE__ */ (0, Y.jsx)(Xi, {
			id: d,
			dataKey: e,
			config: s
		}),
		m && /* @__PURE__ */ (0, Y.jsx)(Zi, {
			id: d,
			dataKey: e,
			config: s
		}),
		r && /* @__PURE__ */ (0, Y.jsx)(Qi, {
			id: d,
			dataKey: e
		})
	] })] });
}, Z.Dot = Gi, Z.ActiveDot = Ki, Z.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, Y.jsx)(pr, {
		gridType: e,
		stroke: t,
		strokeOpacity: n,
		strokeDasharray: r,
		...i
	});
}, Z.PolarAngleAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 12
}, tickLine: t = !1, ...n }) {
	let { isLoading: r } = X();
	return r ? null : /* @__PURE__ */ (0, Y.jsx)(Bn, {
		tick: e,
		tickLine: t,
		...n
	});
}, Z.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
	let { isLoading: i } = X();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(Lr, {
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = X();
	return r ? null : /* @__PURE__ */ (0, Y.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, Y.jsx)(x, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = X();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(_, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, Y.jsx)(v, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			variant: e
		})
	});
};
// src/react/taste/charts.tsx
function na(e) {
	let { x: t = 0, cx: n, textAnchor: r, payload: i, ...a } = e, o = String(i?.value ?? ""), s = typeof n == "number" ? n * 2 : 0, c = s ? r === "start" ? s - t : r === "end" ? t : 2 * Math.min(t, s - t) : 56;
	return /* @__PURE__ */ (0, Y.jsxs)("g", { children: [/* @__PURE__ */ (0, Y.jsx)("title", { children: o }), /* @__PURE__ */ (0, Y.jsx)(Me, {
		...a,
		x: t,
		textAnchor: r,
		fill: "currentColor",
		fontSize: 12,
		children: it(o, c - 4)
	})] });
}
var ra = [
	"stroke-chart-1",
	"stroke-chart-2",
	"stroke-chart-3",
	"stroke-chart-4",
	"stroke-chart-5",
	"stroke-chart-6"
], ia = [
	"fill-chart-1",
	"fill-chart-2",
	"fill-chart-3",
	"fill-chart-4",
	"fill-chart-5",
	"fill-chart-6"
], aa = { value: {
	label: V("manage:tasteCharts.tagOccurrences"),
	colors: pn(d[3])
} }, oa = [
	"min-h-24",
	"min-h-24",
	"min-h-24",
	"min-h-32",
	"min-h-40",
	"min-h-48",
	"min-h-52",
	"min-h-60",
	"min-h-64"
], sa = 26, ca = { radius: aa.value }, la = (e, t) => Math.sqrt(e / t);
function ua({ rows: e, label: t }) {
	let n = Rt(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
		radius: la(e.value, r)
	}));
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		role: "img",
		"aria-label": V("manage:tasteCharts.radarSummary", {
			label: t,
			items: kt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, Y.jsxs)(Z, {
			data: i,
			config: ca,
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(Z.PolarGrid, {}),
				/* @__PURE__ */ (0, Y.jsx)(Z.PolarAngleAxis, {
					dataKey: "name",
					tick: /* @__PURE__ */ (0, Y.jsx)(na, {})
				}),
				/* @__PURE__ */ (0, Y.jsx)(Z.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, Y.jsx)(Z.Radar, { dataKey: "radius" }),
				/* @__PURE__ */ (0, Y.jsx)(y, { valueKey: "value" })
			]
		})
	});
}
function da({ rows: e, label: t }) {
	let n = mn(e, 8);
	return n.length ? /* @__PURE__ */ (0, Y.jsx)("section", {
		"aria-label": t,
		className: `flex grow flex-col ${oa[n.length]}`,
		children: /* @__PURE__ */ (0, Y.jsxs)(O, {
			data: n,
			config: aa,
			layout: "horizontal",
			barRadius: 4,
			chartProps: {
				maxBarSize: sa,
				margin: {
					top: 5,
					right: 56,
					bottom: 5,
					left: 5
				}
			},
			className: "aspect-auto text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(O.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, Y.jsx)(p, { along: "y" }),
					width: qe(n.map((e) => e.name))
				}),
				/* @__PURE__ */ (0, Y.jsx)(O.XAxis, {
					hide: !0,
					domain: Rn
				}),
				/* @__PURE__ */ (0, Y.jsx)(O.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: Hn("right")
					}
				}),
				/* @__PURE__ */ (0, Y.jsx)(y, {})
			]
		})
	}) : null;
}
function fa({ flows: e }) {
	let [t, n] = (0, W.useState)(null), r = at(e);
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: u,
		children: [
			/* @__PURE__ */ (0, Y.jsx)(g, {
				title: V("manage:tasteCharts.creatorLeadSources"),
				figure: (t ? t.value : r.total).toLocaleString(),
				note: t ? t.label : V("manage:tasteCharts.leadsUnit", { count: r.total })
			}),
			/* @__PURE__ */ (0, Y.jsx)("ol", {
				"aria-label": V("manage:tasteCharts.sitesAndCreatorLeads"),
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
					viewBox: `0 0 ${k.width} ${r.height}`,
					fill: "none",
					role: "img",
					"aria-label": V("manage:tasteCharts.sitesAndCreatorLeads"),
					className: "block h-auto w-full",
					onPointerLeave: () => n(null),
					children: [/* @__PURE__ */ (0, Y.jsx)("g", { children: r.links.map((e) => /* @__PURE__ */ (0, Y.jsx)("path", {
						d: e.d,
						strokeWidth: e.width,
						tabIndex: 0,
						role: "img",
						"aria-label": V("manage:tasteCharts.leadCount", {
							name: e.label,
							count: e.value
						}),
						fillOpacity: 0,
						strokeOpacity: a(e, e.label) ? .55 : .08,
						className: Qe("outline-none transition-opacity", ra[e.color]),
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
						"aria-label": V("manage:tasteCharts.leadCount", {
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
							className: e.side === "source" ? ia[e.color] : "fill-text-secondary"
						}), /* @__PURE__ */ (0, Y.jsxs)("text", {
							x: ne[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
							children: [ot(e.name), /* @__PURE__ */ (0, Y.jsx)("tspan", {
								x: ne[e.side],
								dy: 15,
								children: e.side === "source" ? e.value.toLocaleString() : `${e.share.toFixed(1)}%`
							})]
						})]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, Y.jsxs)("footer", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary max-sm:hidden",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: V("manage:tasteCharts.sourceSites") }), /* @__PURE__ */ (0, Y.jsx)("span", { children: V("manage:tasteCharts.creatorsLeadShare") })]
			})
		]
	});
}
// src/react/taste/browser-sources.tsx
var pa = "flex min-w-0 items-center gap-3 rounded-xl bg-background-primary-default p-3";
function ma({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, W.useState)(!1), [o, s] = (0, W.useState)(""), [l, u] = (0, W.useState)(""), d = En({
		mutationFn: (e) => Xe(e, n),
		onSuccess: (e) => {
			It.setQueryData(H(n), e.dashboard), a(!1), s(""), u("");
		}
	});
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: `${Ke()} flex flex-col gap-4`,
		"aria-label": V("manage:tasteSources.dataSources"),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: V("manage:tasteSources.dataSources")
				}), /* @__PURE__ */ (0, Y.jsx)(c, {
					variant: "secondary",
					onClick: () => a(!0),
					disabled: i,
					children: V("manage:tasteSources.addBrowser")
				})]
			}),
			d.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
				tone: "error",
				children: R(d.error)
			}) : null,
			i ? /* @__PURE__ */ (0, Y.jsxs)("form", {
				className: "flex flex-col gap-3",
				onSubmit: (e) => {
					e.preventDefault(), d.isPending || d.mutate({
						operation: "add",
						name: o,
						path: l
					});
				},
				children: [
					/* @__PURE__ */ (0, Y.jsx)(ae, {
						label: V("manage:tasteSources.browserName"),
						value: o,
						onChange: s,
						maxLength: 80,
						isRequired: !0,
						isDisabled: d.isPending
					}),
					/* @__PURE__ */ (0, Y.jsx)(ae, {
						label: V("manage:tasteSources.profilePath"),
						value: l,
						onChange: u,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: d.isPending,
						hint: V("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, Y.jsx)(c, {
							variant: "ghost",
							disabled: d.isPending,
							onClick: () => {
								a(!1), d.reset();
							},
							children: V("manage:shared.cancel")
						}), /* @__PURE__ */ (0, Y.jsx)(c, {
							type: "submit",
							variant: "secondary",
							disabled: !o.trim() || !l.trim(),
							...F(d.isPending),
							children: V("manage:shared.add")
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
						className: pa,
						children: [
							/* @__PURE__ */ (0, Y.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, Y.jsx)(Xn, { name: e.name })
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
										children: e.enabled ? e.available ? V("manage:tasteSources.profileCount", { count: e.profiles }) : V("manage:tasteSources.profileUnavailable") : V("manage:tasteSources.readingStopped")
									}),
									n.length ? /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: [
											V("manage:tasteSources.historyCount", { count: r }),
											" · ",
											V("manage:tasteSources.bookmarkCount", { count: i })
										]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("span", {
								className: "flex shrink-0 gap-1",
								children: [/* @__PURE__ */ (0, Y.jsx)(c, {
									variant: "secondary",
									size: "small",
									...F(d.isPending),
									iconOnly: !0,
									leadingIcon: e.enabled ? fe : ie,
									"aria-label": `${e.enabled ? V("manage:tasteSources.stopReading") : V("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
										e.enabled ? Ze({
											title: V("manage:tasteSources.stopReadingTitle", { browser: e.name }),
											body: V("manage:tasteSources.stopReadingBody"),
											confirmLabel: V("manage:tasteSources.stopReading"),
											onConfirm: () => d.mutateAsync({
												operation: "disable",
												id: e.id
											})
										}) : d.mutate({
											operation: "enable",
											id: e.id
										});
									}
								}), /* @__PURE__ */ (0, Y.jsx)(c, {
									variant: "secondary",
									size: "small",
									iconOnly: !0,
									leadingIcon: T,
									...F(d.isPending),
									"aria-label": V("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										Ze({
											title: V("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: V("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: V("manage:tasteSources.deleteBrowser"),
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
var ha = 10, ga = Qe(ce, le, "text-body-2-medium"), _a = `${Ke()} flex flex-col gap-4`, va = "rounded-xl bg-background-primary-default p-3", ya = V("manage:taste.readHistoryTooltip"), ba = V("manage:taste.noSourceHint"), xa = V("manage:taste.noLeadHint"), Sa = V("manage:taste.noCategoryHint"), Ca = V("manage:taste.gapHint"), wa = V("manage:taste.noBrowserTagHint"), Ta = V("manage:taste.noBrowserCreatorHint"), Ea = V("manage:taste.noDomainHint"), Da = V("manage:taste.noPeachTagHint"), Oa = V("manage:taste.noPeachCreatorHint"), ka = V("manage:taste.noPeachActressHint"), Aa = V("manage:taste.guideLocal"), ja = V("manage:taste.guideRemote"), Ma = V("manage:taste.guideRefresh"), Na = V("manage:taste.removeSourceBody"), Pa = "peach-taste-guide-dismissed", Fa = "\0", Ia = (e, t) => {
	let [n = "", r = ""] = e.split(Fa);
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
		n,
		t,
		r
	] });
}, La = (0, W.createContext)(/* @__PURE__ */ (0, Y.jsx)(l, {
	size: "small",
	href: "/",
	children: V("manage:shared.browseCollection")
}));
function Ra() {
	return (0, W.useContext)(La);
}
function Q({ icon: e, term: t, figure: n, detail: r, accent: i, onOpen: a }) {
	let o = /* @__PURE__ */ (0, Y.jsx)(In, {
		icon: e,
		label: t,
		figure: n,
		accent: i,
		meta: r
	});
	return a ? /* @__PURE__ */ (0, Y.jsx)(De, {
		onPress: a,
		children: o
	}) : o;
}
var za = "scroll-mt-20 outline-none";
function $(e) {
	let t = document.getElementById(e);
	if (!t) return;
	let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t.scrollIntoView({
		behavior: n ? "auto" : "smooth",
		block: "start"
	}), t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 });
}
function Ba(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(V("shell:format.listSeparator"));
}
function Va({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [rt(e).toUpperCase(), /* @__PURE__ */ (0, Y.jsx)(j, {
			src: en({ domain: t }),
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
function Ha({ html: e }) {
	return /* @__PURE__ */ (0, Y.jsx)("span", {
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary ${M}`,
		dangerouslySetInnerHTML: { __html: e }
	});
}
function Ua({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, Y.jsx)(te, {
		size: "compact",
		icon: Ft,
		title: V("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, Y.jsx)(Ra, {}),
		children: r
	});
	let a = Bt(e);
	return /* @__PURE__ */ (0, Y.jsx)(zn, {
		previewCount: ha,
		className: "inline-grid w-full gap-x-7 gap-y-2 sm:grid-cols-2",
		children: e.map((e, r) => {
			let o = !!t && !!e.peach_items, s = String(e.source_domain || ""), c = /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
				/* @__PURE__ */ (0, Y.jsx)("svg", {
					viewBox: "0 0 100 1",
					preserveAspectRatio: "none",
					"aria-hidden": !0,
					className: "absolute inset-0 -z-10 size-full overflow-hidden rounded-lg opacity-15",
					children: /* @__PURE__ */ (0, Y.jsx)("rect", {
						width: a[r],
						height: 1,
						className: "fill-chart-4"
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary",
					children: r + 1
				}),
				n === "domain" ? /* @__PURE__ */ (0, Y.jsx)(Va, {
					name: e.name,
					domain: e.name
				}) : null,
				n === "creator" && !e.entity_id && !e.has_avatar && s ? /* @__PURE__ */ (0, Y.jsx)(Va, {
					name: e.name,
					domain: s
				}) : null,
				n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !s) ? /* @__PURE__ */ (0, Y.jsx)(Ha, { html: We(e.name, e.entity_id ? {
					id: e.entity_id,
					has_image: !!e.has_image,
					image_version: e.image_version,
					avatar_focus: e.avatar_focus,
					avatar_stand_in: e.avatar_stand_in
				} : null, e.has_avatar ? e.representative_asset_id ?? null : null, n === "creator" ? "creator" : t || "performer") }) : null,
				/* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex min-w-0 grow flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, Y.jsx)("b", {
						className: "min-w-0 text-body-medium break-words text-text-primary",
						children: e.name
					}), /* @__PURE__ */ (0, Y.jsx)("small", {
						className: "text-caption-1-regular text-text-secondary",
						children: zt(e)
					})]
				}),
				o ? /* @__PURE__ */ (0, Y.jsx)(Lt, {
					"aria-hidden": !0,
					className: "size-4 shrink-0 text-text-tertiary"
				}) : null
			] }), l = "relative isolate flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left";
			return /* @__PURE__ */ (0, Y.jsx)("li", {
				className: "min-w-0",
				children: o ? /* @__PURE__ */ (0, Y.jsx)("button", {
					type: "button",
					onClick: () => i(t, e.name),
					className: `${l} cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
					children: c
				}) : /* @__PURE__ */ (0, Y.jsx)("div", {
					className: l,
					children: c
				})
			}, `${e.name}:${r}`);
		})
	});
}
function Wa({ label: e, panels: t, onSignal: a, id: o, selected: s, onSelect: c }) {
	return /* @__PURE__ */ (0, Y.jsxs)(i, {
		id: o,
		selectedKey: s,
		onSelectionChange: c ? (e) => c(String(e)) : void 0,
		className: Qe(Ke({ padding: "none" }), "flex flex-col", o && za),
		children: [/* @__PURE__ */ (0, Y.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, Y.jsx)(xe, {
				"aria-label": e,
				className: ye,
				children: t.map((e) => /* @__PURE__ */ (0, Y.jsx)(r, {
					id: e.id,
					className: ve,
					children: e.name
				}, e.id))
			})
		}), t.map((e) => /* @__PURE__ */ (0, Y.jsx)(n, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
			children: /* @__PURE__ */ (0, Y.jsx)(Ua, {
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
function Ga({ data: e, onSignal: n, navigate: r }) {
	let i = e.analysis;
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
		className: _a,
		"aria-label": V("manage:taste.summary"),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: V("manage:taste.summary")
					}),
					/* @__PURE__ */ (0, Y.jsx)("p", {
						className: "max-w-prose text-title-2-regular wrap-anywhere text-text-primary",
						children: I(i, "headline")
					}),
					/* @__PURE__ */ (0, Y.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, Y.jsx)("i", {
							"aria-hidden": !0,
							className: `size-2 shrink-0 rounded-full ${a.level === "high" ? "bg-status-lime-text" : a.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary"}`
						}), /* @__PURE__ */ (0, Y.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: I(a, "label") || V("manage:taste.stillLearning")
						})]
					})
				]
			}),
			i.points?.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
				children: i.points.map((e) => /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: `flex min-w-0 flex-col gap-1 ${va}`,
					children: [/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: I(e, "label")
					}), e.items?.length ? /* @__PURE__ */ (0, Y.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": I(e, "label"),
						children: e.items.map((e) => /* @__PURE__ */ (0, Y.jsx)("li", {
							className: "min-w-0",
							children: /* @__PURE__ */ (0, Y.jsxs)(t, {
								"data-media-tag": "",
								"data-tag": e.name,
								"aria-label": V("manage:taste.openPreferredTag", {
									tag: e.name,
									count: e.count
								}),
								onPress: () => n("tag", e.name),
								children: [e.name, /* @__PURE__ */ (0, Y.jsx)("span", {
									className: "ms-1 tabular-nums opacity-60",
									children: e.count.toLocaleString()
								})]
							})
						}, e.name))
					}) : /* @__PURE__ */ (0, Y.jsx)("span", {
						className: "text-body-2-regular break-words text-text-primary",
						children: I(e, "text")
					})]
				}, e.label))
			}) : null,
			o.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
				className: "flex flex-col gap-2",
				children: o.map((e) => /* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					onClick: e.act,
					className: `flex w-full min-w-0 cursor-pointer items-center gap-3 ${va} text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
					children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
						className: "flex min-w-0 grow flex-col gap-1",
						children: [/* @__PURE__ */ (0, Y.jsx)("b", {
							className: "text-body-2-medium wrap-anywhere text-text-primary",
							children: e.title
						}), /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "text-caption-1-regular wrap-anywhere text-text-secondary",
							children: e.detail
						})]
					}), /* @__PURE__ */ (0, Y.jsx)(Lt, {
						"aria-hidden": !0,
						className: "size-4 shrink-0 text-text-tertiary"
					})]
				}, e.key))
			}) : /* @__PURE__ */ (0, Y.jsx)(te, {
				size: "compact",
				icon: Ft,
				title: V("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, Y.jsx)(l, {
					size: "small",
					href: "/",
					children: V("manage:shared.browseCollection")
				}),
				children: xa
			})
		]
	});
}
function Ka({ onboarding: e, done: t }) {
	let [n, r] = (0, W.useState)(() => {
		try {
			return localStorage.getItem(Pa) === "1";
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, Y.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
		children: /* @__PURE__ */ (0, Y.jsxs)(E, {
			trailing: !0,
			summary: V("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Aa
				}),
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: ja
				}),
				/* @__PURE__ */ (0, Y.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, Y.jsx)("li", { children: Ia(V("manage:taste.guideChrome", { link: Fa }), /* @__PURE__ */ (0, Y.jsxs)("a", {
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["Google Takeout", /* @__PURE__ */ (0, Y.jsx)(Pe, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, Y.jsx)("li", { children: Ia(V("manage:taste.guideOther", { link: Fa }), /* @__PURE__ */ (0, Y.jsxs)("a", {
						href: "https://github.com/purarue/browserexport",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["browserexport", /* @__PURE__ */ (0, Y.jsx)(Pe, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) })]
				}),
				/* @__PURE__ */ (0, Y.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Ma
				}),
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, Y.jsx)(c, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
								localStorage.setItem(Pa, "1");
							} catch {}
							r(!0);
						},
						children: V("manage:shared.skip")
					})
				})
			]
		})
	});
}
function qa({ busy: t, onRefresh: n, onImport: r, onImportBookmarks: i }) {
	let a = (0, W.useRef)(null), [o, s] = (0, W.useState)(!1), l = (e) => {
		s(!1), e();
	};
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
		children: [/* @__PURE__ */ (0, Y.jsx)(c, {
			size: "small",
			leadingIcon: ee,
			title: ya,
			onClick: n,
			...F(t),
			children: V("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, Y.jsx)(c, {
			size: "small",
			ref: a,
			iconOnly: !0,
			leadingIcon: et,
			"aria-label": V("manage:taste.moreHistoryOptions"),
			"aria-haspopup": "dialog",
			"aria-expanded": o,
			...F(t),
			onClick: () => {
				t || s(!0);
			}
		})]
	}), /* @__PURE__ */ (0, Y.jsx)(e, {
		triggerRef: a,
		isOpen: o,
		onOpenChange: s,
		placement: "bottom end",
		offset: 4,
		className: ue,
		children: /* @__PURE__ */ (0, Y.jsxs)(de, {
			"aria-label": V("manage:taste.moreHistoryOptions"),
			className: "flex w-52 flex-col gap-1 outline-none",
			children: [
				/* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					className: ga,
					onClick: () => l(n),
					children: [/* @__PURE__ */ (0, Y.jsx)(ee, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), V("manage:taste.readBrowserHistory")]
				}),
				/* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					className: ga,
					onClick: () => l(r),
					children: [/* @__PURE__ */ (0, Y.jsx)(_e, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), V("manage:taste.importHistoryFile")]
				}),
				/* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					className: ga,
					onClick: () => l(i),
					children: [/* @__PURE__ */ (0, Y.jsx)(ct, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), V("manage:taste.importBookmarksFile")]
				})
			]
		})
	})] });
}
function Ja({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = En({
		mutationFn: (e) => Ht(e, n),
		onSuccess: (e) => {
			It.setQueryData(H(n), e.dashboard), r(V("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, Y.jsxs)(ma, {
		browsers: t,
		sources: e,
		range: n,
		children: [a.error ? /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "sm:col-span-2",
			children: /* @__PURE__ */ (0, Y.jsx)(P, {
				tone: "error",
				children: R(a.error)
			})
		}) : null, e.length ? /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: e.filter((e) => !t.some((t) => t.source_keys?.includes(e.source_key))).map((e) => /* @__PURE__ */ (0, Y.jsxs)("div", {
			"data-taste-source": "import",
			className: pa,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, Y.jsx)(_e, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, Y.jsx)(Le, {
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
						children: V(e.bookmarks ? "manage:taste.importedBookmarks" : "manage:taste.importedHistory", {
							host: e.host,
							count: Number(e.visits || e.bookmarks || 0)
						})
					})]
				}),
				/* @__PURE__ */ (0, Y.jsx)(c, {
					variant: "secondary",
					size: "small",
					"aria-label": V("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
					leadingIcon: T,
					...F(a.isPending),
					onClick: () => {
						a.isPending || Ze({
							title: V("manage:taste.removeSource"),
							body: Na,
							confirmLabel: V("manage:taste.removeSource"),
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, Y.jsx)(te, {
			size: "compact",
			icon: Le,
			title: V("manage:taste.noSourcesTitle"),
			actions: i,
			children: ba
		})]
	});
}
function Ya(e) {
	let { onSignal: t, navigate: a, toast: s, onboarding: u } = e, [d, f] = (0, W.useState)("all"), [p, m] = (0, W.useState)("browser"), [h, g] = (0, W.useState)("tags"), _ = (0, W.useRef)(null), v = (0, W.useRef)(null), y = On({
		queryKey: H(d),
		queryFn: ({ signal: e }) => tt(d, e),
		placeholderData: At,
		refetchInterval: un
	}), { job: b, running: x, outcome: S, start: C } = yn({
		queryKey: Oe,
		queryFn: ({ signal: e }) => nt(e),
		start: () => nn(d),
		taskKey: ke,
		onFinish: (e) => {
			e.status !== "failed" && (It.invalidateQueries({ queryKey: ["taste"] }), s(e.warnings?.length ? V("manage:taste.partialHistory") : V("manage:taste.analysisUpdated")));
		}
	}), w = En({
		mutationFn: (e) => tt(e, void 0, !0),
		onSuccess: (e, t) => {
			It.setQueryData(H(t), e);
		}
	}), [T, E] = (0, W.useState)(null), D = En({
		mutationFn: (e) => St(e, E),
		onSuccess: (e) => {
			It.setQueryData(H("all"), e.dashboard), f("all"), s(V("manage:taste.dataImported"));
		}
	}), ee = (e) => {
		D.isPending || (D.reset(), E(null), D.mutate(e));
	}, O = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && ee(t);
	}, ne = () => {
		x || C.isPending || (C.reset(), C.mutate());
	}, k = y.data;
	if (y.isPending) return /* @__PURE__ */ (0, Y.jsx)("div", {
		role: "status",
		"aria-label": V("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: dn() }
	});
	if (!k) return /* @__PURE__ */ (0, Y.jsx)(Kn, { children: /* @__PURE__ */ (0, Y.jsx)(P, {
		tone: "error",
		title: V("manage:taste.loadFailedTitle"),
		children: y.error ? R(y.error) : V("manage:taste.loadFailedBody")
	}) });
	let A = k.summary || {}, ie = k.coverage || {}, j = k.rankings || {}, ae = k.storage || {}, M = sn(j.browser_categories || []), oe = Rt(M).length > 0, N = k.gaps || [], se = ie.tagged || 0, ce = ie.identified || 0, le = C.error ? R(C.error) : D.error ? R(D.error) : w.error ? R(w.error) : S?.status === "failed" ? Ot(S, "error") || V("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, Y.jsx)(c, {
			variant: "secondary",
			...F(x || C.isPending || D.isPending),
			onClick: ne,
			children: V("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, Y.jsx)(c, {
			variant: "secondary",
			...F(D.isPending),
			onClick: () => _.current?.click(),
			children: V("manage:taste.importHistoryFile")
		})]
	});
	return /* @__PURE__ */ (0, Y.jsx)(Kn, { children: /* @__PURE__ */ (0, Y.jsxs)(La, {
		value: d === "all" ? p === "peach" ? /* @__PURE__ */ (0, Y.jsx)(l, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: V("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, Y.jsx)(c, {
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: V("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, Y.jsxs)(i, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, Y.jsxs)(xe, {
							"aria-label": V("manage:taste.evidenceLabel"),
							className: ye,
							children: [/* @__PURE__ */ (0, Y.jsx)(r, {
								id: "peach",
								className: ve,
								children: V("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, Y.jsx)(r, {
								id: "browser",
								className: ve,
								children: V("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, Y.jsx)(Se, {
								"aria-label": V("manage:taste.rangeLabel"),
								selectedKey: d,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: Ae.map(([e, t]) => /* @__PURE__ */ (0, Y.jsx)(Ce, {
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, Y.jsxs)(re, {
								label: V("manage:taste.importHistoryFile"),
								disabled: D.isPending || x || C.isPending,
								compact: !0,
								onFile: ee,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(qa, {
										busy: x || C.isPending || D.isPending,
										onRefresh: ne,
										onImport: () => _.current?.click(),
										onImportBookmarks: () => v.current?.click()
									}),
									/* @__PURE__ */ (0, Y.jsx)("input", {
										ref: _,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										onChange: O
									}),
									/* @__PURE__ */ (0, Y.jsx)("input", {
										ref: v,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										"data-bookmark-import": !0,
										onChange: O
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, Y.jsx)(Ka, {
						onboarding: u,
						done: !!(A.history_sources || k.updated_at)
					}),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
							x ? /* @__PURE__ */ (0, Y.jsx)(je, {
								kind: Be("taste-refresh"),
								label: Ot(b, "message") || V("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, Y.jsx)(je, {
								kind: "gather",
								label: V("manage:taste.importing")
							}) : /* @__PURE__ */ (0, Y.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
								children: /* @__PURE__ */ (0, Y.jsx)(Ne, {
									reading: T,
									label: /* @__PURE__ */ (0, Y.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, Y.jsx)(o, { kind: "linear-dots" }), V("manage:taste.uploading")]
									})
								})
							})),
							!y.isPlaceholderData && k.stale && k.error ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "error",
								action: /* @__PURE__ */ (0, Y.jsx)(c, {
									variant: "secondary",
									size: "small",
									...F(w.isPending),
									onClick: () => w.mutate(d),
									children: V("manage:shared.retryNow")
								}),
								children: V("manage:taste.updateFailedStale", {
									time: fn(k.computed_at),
									error: Qt(k.message_code ?? "", k.error, k.message_params)
								})
							}) : !y.isPlaceholderData && k.stale ? /* @__PURE__ */ (0, Y.jsx)(je, {
								kind: Be("taste-refresh"),
								label: V("manage:taste.updatingStale", { time: fn(k.computed_at) })
							}) : null,
							le ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "error",
								children: le
							}) : null,
							S?.warnings?.length ? /* @__PURE__ */ (0, Y.jsx)(P, {
								tone: "warning",
								children: $t(S.warnings, S.warning_codes, S.warning_params).join(V("shell:format.semicolonSeparator"))
							}) : null
						]
					}),
					y.isPlaceholderData ? /* @__PURE__ */ (0, Y.jsx)(n, {
						id: p,
						children: /* @__PURE__ */ (0, Y.jsx)("div", {
							role: "status",
							"aria-label": V("shell:spinner.loading"),
							"aria-busy": "true",
							className: be,
							dangerouslySetInnerHTML: { __html: ln(p === "peach" ? "peach" : "browser") }
						})
					}) : /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)(n, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: be,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 0,
										icon: hn,
										term: V("manage:tasteSkeleton.browsingHistory"),
										figure: Number(A.history_visits || 0).toLocaleString(),
										detail: bt(A),
										onOpen: () => $("taste-browser-activity")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 1,
										icon: jt,
										term: V("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Ba(M) || V("manage:taste.noTopDimension"),
										onOpen: () => $("taste-browser-profile")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 2,
										icon: Ft,
										term: V("manage:tasteSkeleton.browsingLeads"),
										figure: N.length.toLocaleString(),
										detail: Ba(N) || V("manage:taste.noBrowsingLeads"),
										onOpen: () => {
											g("gaps"), $("taste-browser-dimensions");
										}
									}),
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 3,
										icon: ct,
										term: V("manage:taste.bookmarks"),
										figure: Number(A.bookmarks || 0).toLocaleString(),
										detail: V("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: st(ae.bytes || 0)
										}),
										onOpen: () => $("taste-sources")
									})
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("section", {
								id: "taste-browser-profile",
								className: Qe(oe ? `${_a} md:flex-row md:gap-6` : _a, za),
								"aria-label": V("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: oe ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: V("manage:taste.browsingProfile")
										}),
										oe ? /* @__PURE__ */ (0, Y.jsx)(ua, {
											rows: M,
											label: V("manage:taste.topDimensions")
										}) : null,
										/* @__PURE__ */ (0, Y.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: k.updated_at ? V("manage:taste.updatedAt", { date: on(k.updated_at) }) : V("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, Y.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
									children: M.length ? /* @__PURE__ */ (0, Y.jsx)(da, {
										rows: M,
										label: V("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, Y.jsx)(te, {
										size: "compact",
										icon: Ft,
										title: V("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, Y.jsx)(Ra, {}),
										children: Sa
									})
								})]
							}),
							/* @__PURE__ */ (0, Y.jsx)("div", {
								id: "taste-browser-activity",
								className: za,
								children: /* @__PURE__ */ (0, Y.jsx)(Ln, {
									activity: k.activity,
									title: V("manage:taste.browsingActivity"),
									dailyTitle: V("manage:taste.dailyActivity"),
									words: {
										unit: (e) => V("manage:taste.siteVisitsUnit", { count: e }),
										series: V("manage:taste.visitsSeries"),
										cell: (e) => V("manage:taste.visitsCell", { count: e })
									},
									tone: 4,
									empty: V("manage:taste.noVisitsHint")
								})
							}),
							/* @__PURE__ */ (0, Y.jsx)(fa, { flows: k.creator_flows }),
							/* @__PURE__ */ (0, Y.jsx)(Wa, {
								label: V("manage:taste.browserDimensions"),
								onSignal: t,
								id: "taste-browser-dimensions",
								selected: h,
								onSelect: g,
								panels: [
									{
										id: "tags",
										name: V("manage:shared.tags"),
										props: {
											rows: j.browser_tags || [],
											kind: "tag",
											visual: "none",
											empty: wa
										}
									},
									{
										id: "creators",
										name: V("manage:shared.creators"),
										props: {
											rows: j.browser_creators || [],
											kind: "creator",
											visual: "creator",
											empty: Ta
										}
									},
									{
										id: "performers",
										name: V("manage:shared.actresses"),
										props: {
											rows: j.browser_performers || [],
											kind: "performer",
											visual: "entity",
											empty: V("manage:taste.noActressHistory")
										}
									},
									{
										id: "domains",
										name: V("manage:taste.topSites"),
										props: {
											rows: j.domains || [],
											kind: "",
											visual: "domain",
											empty: Ea
										}
									},
									{
										id: "gaps",
										name: V("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: N,
											kind: "",
											visual: "none",
											empty: Ca
										}
									}
								]
							})
						]
					}), /* @__PURE__ */ (0, Y.jsxs)(n, {
						id: "peach",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, Y.jsxs)("div", {
								className: be,
								children: [
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 0,
										icon: Fe,
										term: V("manage:taste.watchedInPeach"),
										figure: Number(A.peach_items || 0).toLocaleString(),
										detail: cn(A.peach_seconds || 0),
										onOpen: () => $("taste-peach-viewing")
									}),
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 1,
										icon: ze,
										term: V("manage:shared.like"),
										figure: Number(A.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 2,
										icon: Ge,
										term: V("manage:taste.disliked"),
										figure: Number(A.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, Y.jsx)(Q, {
										accent: 3,
										icon: jt,
										term: V("manage:taste.tagged"),
										figure: se.toLocaleString(),
										onOpen: () => $("taste-peach-viewing")
									})
								]
							}),
							/* @__PURE__ */ (0, Y.jsxs)("section", {
								id: "taste-peach-viewing",
								className: Qe(`${_a} md:flex-row md:gap-6`, za),
								"aria-label": V("manage:taste.peachViewing"),
								children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
									className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-72 md:pr-6 md:pb-0",
									children: [
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: V("manage:taste.peachViewing")
										}),
										/* @__PURE__ */ (0, Y.jsx)("b", {
											className: "text-display-4-medium tabular-nums text-text-primary",
											children: Number(A.peach_items || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "text-body-2-regular text-text-secondary",
											children: V("manage:taste.watchedOrRatedUnit", { count: Number(A.peach_items || 0) })
										})
									]
								}), /* @__PURE__ */ (0, Y.jsxs)("div", {
									className: "flex min-w-0 grow flex-col",
									children: [/* @__PURE__ */ (0, Y.jsx)(Xa, {
										term: V("manage:taste.tagged"),
										value: se,
										rest: ie.untagged || 0
									}), /* @__PURE__ */ (0, Y.jsx)(Xa, {
										term: V("manage:taste.identified"),
										value: ce,
										rest: ie.unidentified || 0
									})]
								})]
							}),
							/* @__PURE__ */ (0, Y.jsx)(Wa, {
								label: V("manage:taste.peachDimensions"),
								onSignal: t,
								panels: [
									{
										id: "tags",
										name: V("manage:shared.tags"),
										props: {
											rows: j.peach_tags || [],
											kind: "tag",
											visual: "none",
											empty: Da
										}
									},
									{
										id: "creators",
										name: V("manage:shared.creators"),
										props: {
											rows: j.peach_creators || [],
											kind: "creator",
											visual: "creator",
											empty: Oa
										}
									},
									{
										id: "performers",
										name: V("manage:shared.actresses"),
										props: {
											rows: j.peach_performers || [],
											kind: "performer",
											visual: "entity",
											empty: ka
										}
									}
								]
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, Y.jsx)(Ga, {
				data: k,
				onSignal: t,
				navigate: a
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				id: "taste-sources",
				className: za,
				children: /* @__PURE__ */ (0, Y.jsx)(Ja, {
					sources: k.sources || [],
					browsers: k.browsers || [],
					window: d,
					toast: s,
					emptyActions: ue
				})
			})
		]
	}) });
}
function Xa({ term: e, value: t, rest: n }) {
	let r = Math.max(t + n, 1);
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, Y.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: e }), /* @__PURE__ */ (0, Y.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [t.toLocaleString(), /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: V("manage:taste.remainingCount", { count: n })
				})]
			})]
		}), /* @__PURE__ */ (0, Y.jsx)(he, {
			meter: !0,
			label: V("manage:shared.termProgress", {
				term: e,
				value: t.toLocaleString(),
				total: r.toLocaleString()
			}),
			value: t,
			max: r
		})]
	});
}
export { Pa as TASTE_GUIDE_KEY, Ya as TastePage };

//# debugId=57f1225e-c4bb-4cdd-8d82-d80090876e97