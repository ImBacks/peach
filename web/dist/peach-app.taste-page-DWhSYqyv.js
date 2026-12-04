(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-ComeZav6.js
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "61116320-57ef-414b-b8e5-d3ca47834dd8", e._sentryDebugIdIdentifier = "sentry-dbid-61116320-57ef-414b-b8e5-d3ca47834dd8");
	} catch {}
})();
import { $542a13ca2fa5b484$export$5b6b19405a83ff9d as e, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as t, $b4f18e3395fe64d7$export$3e41faf802a29e71 as n, $b4f18e3395fe64d7$export$b2539bed5023c21c as r, $d1116acdf220c2da$export$35a3bebf7ef2d934 as i, ActivePoints as a, ActivityMotion as o, AnimatedItems as s, Button as c, ButtonLink as l, CHART_CARD as u, CHART_COLORS as d, CartesianLabelListContextProvider as f, CategoryTick as p, ChartBackground as m, ChartContainer as h, ChartHead as g, ChartLegend as _, ChartLegendContent as v, ChartTip as y, ChartTooltip as b, ChartTooltipContent as x, DataLabelColorsContextProvider as S, DataLabelThemeContextProvider as C, DefaultZIndexes as w, DeleteIcon as T, Disclosure as E, Dots as ee, E3 as te, EmptyState as ne, EvilBarChart as D, FLOW_LABEL_X as O, FLOW_VIEWBOX as re, FileDropArea as ie, FillObjectDefinition as k, Gg as ae, ImageWithFallback as A, Input as oe, LEGACY_AVATAR_IMG as se, LabelListFromLabelProp as ce, Layer as j, LoadingIndicator as le, MENU_ITEM as ue, MENU_ITEM_INTERACTIVE as de, MENU_POPOVER_SURFACE as fe, MenuDialog as pe, Note as M, OV as me, PolarLabelContextProvider as he, PolarLabelFromLabelProp as ge, Progress as _e, RegisterGraphicalItemId as ve, Rf as ye, SEGMENT as be, SEGMENTED_TRACK as xe, STAT_STRIP as Se, SegmentedTabList as Ce, Select$1 as we, SelectItem$1 as Te, SetPolarGraphicalItem as Ee, SetPolarLegendPayload as De, SetTooltipEntrySettings as Oe, TASTE_REFRESH_KEY as ke, TASTE_REFRESH_TASK as Ae, TASTE_WINDOWS as je, TaskProgress as Me, Text as Ne, Tooltip as Pe, TooltipTrigger as Fe, UploadProgress as Ie, Wt as Le, Xt as Re, ZIndexLayer as ze, _8 as Be, __toESM as Ve, aB as He, activityKind as Ue, adaptEventsOfChild as We, addRadiusAxis as Ge, arrayTooltipSearcher as Ke, avatarInner as qe, busyProps as N, cB as Je, cardClass as Ye, categoryAxisWidth as Xe, clsx as P, cn as Ze, codedText as F, configureTasteBrowser as Qe, confirmModal as $e, createSelector as I, cx as et, defaultPolarRadiusAxisProps as tt, errorMessage as L, f1 as nt, fetchTaste as rt, fetchTasteJob as it, firstGrapheme as at, fitLabel as ot, flowGraph as st, flowLabel as ct, fmtSize as lt, g4 as ut, getAxisTypeBasedOnLayout as dt, getBandSizeOfAxis as ft, getClassNameFromUnknown as pt, getColorsCount as mt, getDotSymbol as ht, getFillUrl as gt, getLegendPayloadDot as _t, getPercentValue as vt, getSeriesFillId as yt, getTooltipNameProp as bt, getValueByDataKey as xt, historySpan as St, identity as Ct, importTasteExport as wt, interpolate as Tt, isArrayLike as Et, isCategoricalAxis as Dt, isNullish as Ot, iteratee as kt, jobText as At, joinList as jt, keepPreviousData as Mt, mM as Nt, matchAnimationItems as Pt, matchByIndex as Ft, noop as It, polarToCartesian as R, pv as Lt, queryClient as Rt, r2 as zt, radarRows as Bt, rankDetail as Vt, rankShares as Ht, removeRadiusAxis as Ut, removeTasteSource as Wt, require_jsx_runtime as Gt, require_react as Kt, resolveDefaultProps as qt, selectAngleAxis as Jt, selectAngleAxisRangeWithReversed as Yt, selectChartDataAndAlwaysIgnoreIndexes as Xt, selectChartLayout as Zt, selectPolarViewBox as Qt, selectRadiusAxis as $t, serverLabel as en, serverLabelList as tn, siteMarkUrl as nn, splitFill as rn, startTasteRefresh as an, svgPropertiesAndEvents as on, svgPropertiesNoEvents as z, svgPropertiesNoEventsFromUnknown as sn, t as B, tasteDate as cn, tasteDimensions as ln, tasteHours as un, tasteKey as V, tasteRefetchInterval as dn, tasteSkeleton as fn, tasteTime as pn, tone as mn, topScores as hn, uo as gn, useAnimationCallbacks as _n, useAnimationStartSnapshot as vn, useAppDispatch as yn, useAppSelector as H, useBackgroundJob as bn, useBackwardsCompatibleTheme as xn, useEffectiveDataKey as Sn, useFillPaint as Cn, useGraphicalItemIdentity as wn, useGraphicalItemThemeFill as Tn, useIsPanorama as En, useMutation as Dn, usePolarChartLayout as On, useQuery as kn, useRechartsTheme as An, useSeriesDataLabelColors as jn, useSeriesLabelThemeResolver as Mn, useThemeFillObject as Nn, useThemedActiveStyles as Pn, useUnthemedColors as Fn, withFillColor as In } from "./peach-app.js";
import { SnapshotStat as Ln } from "./peach-app.snapshot-stat-BHEm2-Z_.js";
import { ActivityHeat as Rn, BAR_DOMAIN as zn, ExpandableRanking as Bn, PolarAngleAxis as Vn, Polygon as Hn, barLabel as Un, selectPolarAngleAxisTicks as Wn, selectPolarAxisScale as Gn, selectPolarAxisTicks as Kn } from "./peach-app.expandable-ranking-BJ_4tsz0.js";
import { Page as qn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Jn, defaultPolarChartProps as Yn, selectUnfilteredPolarItems as Xn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as Zn } from "./peach-app.browser-icon-N9Od-bAf.js";
var Qn = I([(e, t) => Wn(e, "angleAxis", t, !1)], (e) => {
========
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "815cd3a8-6a06-4841-82ba-ad09c24580fb", e._sentryDebugIdIdentifier = "sentry-dbid-815cd3a8-6a06-4841-82ba-ad09c24580fb");
	} catch {}
})();
import { $542a13ca2fa5b484$export$5b6b19405a83ff9d as e, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as t, $b4f18e3395fe64d7$export$3e41faf802a29e71 as n, $b4f18e3395fe64d7$export$b2539bed5023c21c as r, ActivePoints as i, ActivityMotion as a, AnimatedItems as o, Button as s, ButtonLink as c, CHART_CARD as l, CHART_COLORS as u, CartesianLabelListContextProvider as d, CategoryTick as f, ChartBackground as p, ChartContainer as m, ChartHead as h, ChartLegend as g, ChartLegendContent as _, ChartTip as v, ChartTooltip as y, ChartTooltipContent as b, DataLabelColorsContextProvider as x, DataLabelThemeContextProvider as S, DefaultZIndexes as C, DeleteIcon as w, Disclosure as T, Dots as E, E3 as ee, EmptyState as te, EvilBarChart as D, FLOW_LABEL_X as O, FLOW_VIEWBOX as k, FileDropArea as ne, FillObjectDefinition as A, Gg as j, ImageWithFallback as re, Input as M, LEGACY_AVATAR_IMG as ie, LabelListFromLabelProp as ae, Layer as N, LoadingIndicator as oe, MENU_ITEM as se, MENU_ITEM_INTERACTIVE as ce, MENU_POPOVER_SURFACE as le, MenuDialog as ue, Note as P, OV as de, PolarLabelContextProvider as fe, PolarLabelFromLabelProp as pe, Progress as me, RegisterGraphicalItemId as he, Rf as ge, SEGMENT as _e, SEGMENTED_TRACK as ve, STAT_STRIP as ye, SegmentedTabList as be, Select$1 as xe, SelectItem$1 as Se, SetPolarGraphicalItem as Ce, SetPolarLegendPayload as we, SetTooltipEntrySettings as Te, TASTE_REFRESH_KEY as Ee, TASTE_REFRESH_TASK as De, TASTE_WINDOWS as Oe, TaskProgress as ke, Text as Ae, UploadProgress as je, Wt as Me, Xt as Ne, ZIndexLayer as Pe, _8 as Fe, __toESM as Ie, aB as Le, activityKind as Re, adaptEventsOfChild as ze, addRadiusAxis as Be, arrayTooltipSearcher as Ve, avatarInner as He, busyProps as F, cB as Ue, cardClass as We, categoryAxisWidth as Ge, clsx as Ke, cn as qe, codedText as I, configureTasteBrowser as Je, confirmModal as Ye, createSelector as L, cx as Xe, defaultPolarRadiusAxisProps as Ze, errorMessage as R, f1 as Qe, fetchTaste as $e, fetchTasteJob as et, firstGrapheme as tt, fitLabel as nt, flowGraph as rt, flowLabel as it, fmtSize as at, g4 as ot, getAxisTypeBasedOnLayout as st, getBandSizeOfAxis as ct, getClassNameFromUnknown as lt, getColorsCount as ut, getDotSymbol as dt, getFillUrl as ft, getLegendPayloadDot as pt, getPercentValue as mt, getSeriesFillId as ht, getTooltipNameProp as gt, getValueByDataKey as _t, historySpan as vt, identity as yt, importTasteExport as bt, interpolate as xt, isArrayLike as St, isCategoricalAxis as Ct, isNullish as wt, iteratee as Tt, jobText as Et, joinList as Dt, keepPreviousData as Ot, mM as kt, matchAnimationItems as At, matchByIndex as jt, noop as Mt, polarToCartesian as z, pv as Nt, queryClient as B, r2 as Pt, radarRows as Ft, rankDetail as It, rankShares as Lt, removeRadiusAxis as Rt, removeTasteSource as zt, require_jsx_runtime as Bt, require_react as Vt, resolveDefaultProps as Ht, selectAngleAxis as Ut, selectAngleAxisRangeWithReversed as Wt, selectChartDataAndAlwaysIgnoreIndexes as Gt, selectChartLayout as Kt, selectPolarViewBox as qt, selectRadiusAxis as Jt, serverLabel as Yt, serverLabelList as Xt, siteMarkUrl as Zt, splitFill as Qt, startTasteRefresh as $t, svgPropertiesAndEvents as en, svgPropertiesNoEvents as V, svgPropertiesNoEventsFromUnknown as tn, t as H, tasteDate as nn, tasteDimensions as rn, tasteHours as an, tasteKey as on, tasteRefetchInterval as sn, tasteSkeleton as cn, tasteTime as ln, tone as un, topScores as dn, uo as fn, useAnimationCallbacks as pn, useAnimationStartSnapshot as mn, useAppDispatch as hn, useAppSelector as U, useBackgroundJob as gn, useBackwardsCompatibleTheme as _n, useEffectiveDataKey as vn, useFillPaint as yn, useGraphicalItemIdentity as bn, useGraphicalItemThemeFill as xn, useIsPanorama as Sn, useMutation as Cn, usePolarChartLayout as wn, useQuery as Tn, useRechartsTheme as En, useSeriesDataLabelColors as Dn, useSeriesLabelThemeResolver as On, useThemeFillObject as kn, useThemedActiveStyles as An, useUnthemedColors as jn, withFillColor as Mn } from "./peach-app.js";
import { SnapshotStat as Nn } from "./peach-app.snapshot-stat-BHEm2-Z_.js";
import { ActivityHeat as Pn, BAR_DOMAIN as Fn, ExpandableRanking as In, PolarAngleAxis as Ln, Polygon as Rn, barLabel as zn, selectPolarAngleAxisTicks as Bn, selectPolarAxisScale as Vn, selectPolarAxisTicks as Hn } from "./peach-app.expandable-ranking-BJ_4tsz0.js";
import { Page as Un } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Wn, defaultPolarChartProps as Gn, selectUnfilteredPolarItems as Kn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as qn } from "./peach-app.browser-icon-N9Od-bAf.js";
var Jn = L([(e, t) => Bn(e, "angleAxis", t, !1)], (e) => {
>>>>>>>> origin/agent/claude/boardui-search-number-inputs:web/dist/peach-app.taste-page-DWhSYqyv.js
	if (e) return e.map((e) => e.coordinate);
}), $n = I([(e, t) => Kn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), U = /* @__PURE__ */ Ve(Kt()), er = [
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
function tr(e, t) {
	if (e == null) return {};
	var n, r, i = nr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function nr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function W() {
	return W = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, W.apply(null, arguments);
}
function rr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function G(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? rr(Object(n), !0).forEach(function(t) {
			ir(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : rr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ir(e, t, n) {
	return (t = ar(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ar(e) {
	var t = or(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function or(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var sr = (e, t, n, r) => {
	var i = "";
	return r.forEach((r, a) => {
		var o = R(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
}, cr = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.polarAngles, o = e.radialLines;
	if (!a || !a.length || !o) return null;
	var s = G({}, z(e));
	return /*#__PURE__*/ U.createElement("g", { className: "recharts-polar-grid-angle" }, a.map((e) => {
		var a = R(t, n, r, e), o = R(t, n, i, e);
		return /*#__PURE__*/ U.createElement("line", W({ key: `line-${e}` }, s, {
			x1: a.x,
			y1: a.y,
			x2: o.x,
			y2: o.y
		}));
	}));
}, lr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = G({}, z(e));
	return /*#__PURE__*/ U.createElement("circle", W({}, i, {
		className: P("recharts-polar-grid-concentric-circle", e.className),
		cx: t,
		cy: n,
		r
	}));
}, ur = (e) => {
	var t = e.radius, n = G({}, z(e));
	return /*#__PURE__*/ U.createElement("path", W({}, n, {
		className: P("recharts-polar-grid-concentric-polygon", e.className),
		d: sr(t, e.cx, e.cy, e.polarAngles)
	}));
}, dr = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ U.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ U.createElement(lr, W({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ U.createElement(ur, W({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ U.createElement(lr, W({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ U.createElement(ur, W({ key: i }, e, {
			fill: "none",
			radius: t
		}));
	}));
}, fr = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, pr = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
	zIndex: w.grid
}, mr = (e) => {
	var t = G(G({}, e), {}, { fill: rn(e.fill).color }), n = xn((e) => In(e.grid), t, fr), r = Nn((e) => e.grid), i = Cn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = G(G(G({}, t), n), {}, { fill: i.paint }), o = qt(a, pr), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = tr(o, er), y = H(Qt), b = H((e) => Qn(e, l)), x = H((e) => $n(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => vt(e, w)), E = G({
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
	return /*#__PURE__*/ U.createElement(ze, { zIndex: E.zIndex }, /*#__PURE__*/ U.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ U.createElement("defs", null, i.definition), /*#__PURE__*/ U.createElement(dr, W({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	})), /*#__PURE__*/ U.createElement(cr, W({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
mr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function hr(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function gr(e, t = Ct) {
	if (e == null) return;
	let n = hr(e);
	if (n.length === 0) return;
	let r = kt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
function _r(e, t = Ct) {
	if (e == null) return;
	let n = hr(e);
	if (n.length === 0) return;
	let r = kt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var vr = ["type"], yr = [
	"cx",
	"cy",
	"angle",
	"axisLine"
], br = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
function xr() {
	return xr = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, xr.apply(null, arguments);
}
function Sr(e, t) {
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
		t % 2 ? Sr(Object(n), !0).forEach(function(t) {
			Cr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Sr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Cr(e, t, n) {
	return (t = wr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function wr(e) {
	var t = Tr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Tr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Er(e, t) {
	if (e == null) return {};
	var n, r, i = Dr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Dr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Or = "radiusAxis", kr = { stroke: "#ccc" };
function Ar(e) {
	var t = yn(), n = On(), r = (0, U.useMemo)(() => {
		var t = e.type, r = Er(e, vr), i = dt(n, "radiusAxis", t);
		if (i != null) return K(K({}, r), {}, { type: i });
	}, [e, n]);
	return (0, U.useEffect)(() => r == null ? It : (t(Ge(r)), () => {
		t(Ut(r));
	}), [t, r]), null;
}
var jr = (e, t, n, r) => {
	var i = e.coordinate;
	return R(n, r, i, t);
}, Mr = (e) => {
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
}, Nr = (e, t, n, r) => {
	var i = gr(r, (e) => e.coordinate || 0);
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
		innerRadius: _r(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, Pr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = Er(e, yr), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = R(n, r, s[0], i), l = R(n, r, s[1], i), u = K(K(K({}, z(o)), {}, { fill: "none" }, z(a)), {}, {
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
	return /*#__PURE__*/ U.createElement("line", xr({ className: "recharts-polar-radius-axis-line" }, u));
}, Fr = (e, t, n) => /*#__PURE__*/ U.isValidElement(e) ? /*#__PURE__*/ U.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ U.createElement(Ne, xr({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Ir = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = Er(e, br), s = Mr(e.orientation), c = z(o), l = sn(a), u = t.map((t, o) => {
		var u = jr(t, e.angle, e.cx, e.cy), d = K(K(K(K({
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
		return /*#__PURE__*/ U.createElement(j, xr({
			className: P("recharts-polar-radius-axis-tick", pt(a)),
			key: `tick-${t.coordinate}`
		}, We(e, t, o)), Fr(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ U.createElement(j, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Lr = (e) => {
	var t = e.radiusAxisId, n = xn((e) => e.axis, {
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
	}, kr), r = H(Qt), i = H((e) => Gn(e, "radiusAxis", t)), a = H((e) => Kn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = K(K(K({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ U.createElement(ze, { zIndex: o.zIndex }, /*#__PURE__*/ U.createElement(j, { className: P("recharts-polar-radius-axis", Or, o.className) }, c && Pr(o, a), s && Ir(o, a), /*#__PURE__*/ U.createElement(he, Nr(o.angle, o.cx, o.cy, a), /*#__PURE__*/ U.createElement(ge, { label: o.label }), o.children)));
};
function Rr(e) {
	var t = qt(e, tt);
	return /*#__PURE__*/ U.createElement(U.Fragment, null, /*#__PURE__*/ U.createElement(Ar, {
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
	}), /*#__PURE__*/ U.createElement(Lr, t));
}
Rr.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function zr(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function Br(e) {
	if (Et(e) && e.length !== 0) return zr(hr(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function Vr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Hr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Vr(Object(n), !0).forEach(function(t) {
			Ur(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Vr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ur(e, t, n) {
	return (t = Wr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Wr(e) {
	var t = Gr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Gr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Kr = (e, t) => Gn(e, "radiusAxis", t), qr = I([Kr], (e) => {
	if (e != null) return { scale: e };
}), Jr = I([$t, Kr], (e, t) => {
	if (e != null && t != null) return Hr(Hr({}, e), {}, { scale: t });
}), Yr = (e, t, n, r) => Kn(e, "radiusAxis", t, r), Xr = (e, t, n) => Jt(e, n), Zr = (e, t, n) => Gn(e, "angleAxis", n), Qr = I([Xr, Zr], (e, t) => {
	if (e != null && t != null) return Hr(Hr({}, e), {}, { scale: t });
}), $r = (e, t, n, r) => Kn(e, "angleAxis", n, r), ei = I([
	Xr,
	Zr,
	Qt,
	(e, t, n) => Yt(e, n)
], (e, t, n, r) => {
	if (n != null && t != null && r != null) return {
		scale: t,
		type: e.type,
		dataKey: e.dataKey,
		cx: n.cx,
		cy: n.cy,
		range: r
	};
}), ti = (e, t, n, r, i) => i, ni = I([
	Zt,
	Jr,
	Yr,
	Qr,
	$r
], (e, t, n, r, i) => Dt(e, "radiusAxis") ? ft(t, n, !1) : ft(r, i, !1)), ri = I([Xn, ti], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), ii = I([
	qr,
	ei,
	Xt,
	ri,
	ni
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return gi({
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
}), ai = [
	"id",
	"dotFill",
	"unthemedColors"
], oi = [
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
function q() {
	return q = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, q.apply(null, arguments);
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
function Y(e, t) {
	return e && e !== "none" ? e : t;
}
var pi = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
		dot: _t(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: Y(a, o),
		fill: n,
		value: bt(i, r),
		payload: e
	}];
}, mi = /*#__PURE__*/ U.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.tooltipType, c = e.id, l = {
		dataDefinedOnItem: void 0,
		getPosition: It,
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			nameKey: void 0,
			dataKey: t,
			name: bt(a, t),
			hide: o,
			type: s,
			color: Y(n, i),
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ U.createElement(Oe, { tooltipEntrySettings: l });
});
function hi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = di(n, ai), c = z(s);
	return /*#__PURE__*/ U.createElement(ee, {
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: J(J({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
function gi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = xt(e, n.dataKey, r), u = xt(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Br(u) : u, m = Ot(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(J(J({}, R(o, s, m, f)), {}, {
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
			var n = e.value[0], r = Ot(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(J(J({}, e), {}, { radius: r }, R(o, s, r, e.angle)));
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
function _i(e) {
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
	return /*#__PURE__*/ U.createElement(f, { value: t ? i : void 0 }, r);
}
function vi(e) {
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
	var s = r.fillObject, c = di(r, oi), l = s == null ? r.fill : gt(yt(r.id)), u = /*#__PURE__*/ U.isValidElement(i) ? /*#__PURE__*/ U.cloneElement(i, J(J({}, c), {}, {
		fill: l,
		points: t
	})) : typeof i == "function" ? i(J(J({}, c), {}, {
		fill: l,
		points: t
	})) : /*#__PURE__*/ U.createElement(Hn, q({}, on(r), {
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
	return /*#__PURE__*/ U.createElement(j, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ U.createElement(hi, {
		props: r,
		points: t
	}));
}
var yi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [J(J({}, e.next), {}, {
	x: Tt(e.prev.x, e.next.x, t),
	y: Tt(e.prev.y, e.next.y, t)
})] : [J(J({}, e.next), {}, {
	x: Tt(e.next.cx, e.next.x, t),
	y: Tt(e.next.cy, e.next.y, t)
})]);
function bi(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, c = t.animationBegin, l = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = vn(t, r), g = h.startValue, _ = Pt(g ?? null, a, d), v = _n(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = On();
	return S == null ? null : /*#__PURE__*/ U.createElement(_i, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ U.createElement(s, {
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
		return h.syncStepValue(r, n), /*#__PURE__*/ U.createElement(vi, {
			points: e,
			baseLinePoints: r,
			props: t
		});
	}), /*#__PURE__*/ U.createElement(ce, { label: t.label }), t.children);
}
function xi(e) {
	var t = (0, U.useRef)(void 0), n = (0, U.useRef)(void 0);
	return /*#__PURE__*/ U.createElement(bi, {
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
var Si = {
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: Ft,
	animationInterpolateFn: yi,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: w.area
};
function Ci(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
	var i = P("recharts-radar", n);
	return /*#__PURE__*/ U.createElement(ze, { zIndex: e.zIndex }, /*#__PURE__*/ U.createElement(j, { className: i }, e.fillObject != null && /*#__PURE__*/ U.createElement("defs", null, /*#__PURE__*/ U.createElement(k, {
		id: yt(e.id),
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ U.createElement(xi, e)), /*#__PURE__*/ U.createElement(a, {
		points: r,
		mainColor: Y(e.stroke, e.fill),
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
function wi(e) {
	var t = En(), n = H((n) => ii(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ U.createElement(Ci, q({}, e, {
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
function Ti(e) {
	var t = rn(e.fill), n = t.color, r = t.fillObject, i = J(J({}, e), {}, { fill: n }), a = An(), o = Sn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? Si.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? Si.radiusAxisId
	}), s = wn(o, i), c = Tn(o, i), l = r ?? c, u = Mn(s), d = xn(s, i, void 0), f = d?.strokeDasharray, p = Fn(i), m = Pn(s, i), h = J(J({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? ht(i.dot),
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
	}), g = qt(h, Si), _ = i.fill ?? (a == null ? g.fill : Y(g.stroke, d?.fill)), v = jn(Y(g.stroke, g.fill));
	return /*#__PURE__*/ U.createElement(ve, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ U.createElement(U.Fragment, null, /*#__PURE__*/ U.createElement(Ee, {
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
	}), /*#__PURE__*/ U.createElement(De, { legendPayload: pi(g, _, l) }), /*#__PURE__*/ U.createElement(mi, {
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
	}), /*#__PURE__*/ U.createElement(C, { value: u }, /*#__PURE__*/ U.createElement(S, { value: v }, /*#__PURE__*/ U.createElement(wi, q({}, g, {
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
Ti.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Ei(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Di(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ei(Object(n), !0).forEach(function(t) {
			Oi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ei(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Oi(e, t, n) {
	return (t = ki(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ki(e) {
	var t = Ai(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ai(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ji = ["axis"], Mi = Di(Di({}, Yn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Ni = /*#__PURE__*/ (0, U.forwardRef)((e, t) => {
	var n = qt(e, Mi);
	return /*#__PURE__*/ U.createElement(Jn, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: ji,
		tooltipPayloadSearcher: Ke,
		categoricalChartProps: n,
		ref: t
	});
}), X = Gt(), Pi = U.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = U.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, X.jsx)(Ii, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		case "colored-border": return /* @__PURE__ */ (0, X.jsx)(Li, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		default: return /* @__PURE__ */ (0, X.jsx)(Fi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
}), Fi = U.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: a,
	mask: o ? `url(#${o})` : void 0,
	children: [/* @__PURE__ */ (0, X.jsx)("defs", { children: /* @__PURE__ */ (0, X.jsx)("clipPath", {
		id: `dot-clip-${n}`,
		children: /* @__PURE__ */ (0, X.jsx)("circle", {
			cx: e,
			cy: t,
			r: 3
		})
	}) }), /* @__PURE__ */ (0, X.jsx)("rect", {
		x: "0",
		y: t - 3,
		width: "100%",
		height: 6,
		fill: i,
		fillOpacity: r,
		clipPath: `url(#dot-clip-${n})`
	})]
}));
Fi.displayName = "DefaultDot";
var Ii = U.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Ze(a, "text-background"),
	mask: o ? `url(#${o})` : void 0,
	children: [
		/* @__PURE__ */ (0, X.jsx)("defs", { children: /* @__PURE__ */ (0, X.jsx)("clipPath", {
			id: `dot-clip-${n}`,
			children: /* @__PURE__ */ (0, X.jsx)("circle", {
				cx: e,
				cy: t,
				r: 6
			})
		}) }),
		/* @__PURE__ */ (0, X.jsx)("circle", {
			cx: e,
			cy: t,
			r: 6,
			fill: "currentColor"
		}),
		/* @__PURE__ */ (0, X.jsx)("rect", {
			x: "0",
			y: t - 3.5,
			width: "100%",
			height: 7,
			fill: i,
			fillOpacity: r,
			clipPath: `url(#dot-clip-inner-${n})`
		}),
		/* @__PURE__ */ (0, X.jsx)("defs", { children: /* @__PURE__ */ (0, X.jsx)("clipPath", {
			id: `dot-clip-inner-${n}`,
			children: /* @__PURE__ */ (0, X.jsx)("circle", {
				cx: e,
				cy: t,
				r: 3.5
			})
		}) })
	]
}));
Ii.displayName = "PrimaryBorderDot";
var Li = U.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Ze(a, "text-background"),
	mask: o ? `url(#${o})` : void 0,
	children: [
		/* @__PURE__ */ (0, X.jsx)("defs", { children: /* @__PURE__ */ (0, X.jsx)("clipPath", {
			id: `dot-clip-${n}`,
			children: /* @__PURE__ */ (0, X.jsx)("circle", {
				cx: e,
				cy: t,
				r: 3.5
			})
		}) }),
		/* @__PURE__ */ (0, X.jsx)("rect", {
			x: "0",
			y: t - 3 - .5,
			width: "100%",
			height: 7,
			fill: i,
			fillOpacity: r,
			clipPath: `url(#dot-clip-${n})`
		}),
		/* @__PURE__ */ (0, X.jsx)("circle", {
			cx: e,
			cy: t,
			r: 2.5,
			fill: "currentColor"
		})
	]
}));
Li.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Ri = 1, zi = .3, Bi = 6, Vi = 1500, Hi = "value", Ui = (0, U.createContext)(null);
function Z() {
	let e = (0, U.use)(Ui);
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function Q({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
	let u = (0, U.useId)().replace(/:/g, ""), [d, f] = (0, U.useState)(o), p = $i(c, l), g = (0, U.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), _ = (0, U.useMemo)(() => ({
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
	return /* @__PURE__ */ (0, X.jsx)(Ui, {
		value: _,
		children: /* @__PURE__ */ (0, X.jsxs)(h, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, X.jsx)(le, { isLoading: c }), /* @__PURE__ */ (0, X.jsxs)(Ni, {
				id: u,
				data: c ? p : t,
				...i,
				children: [
					a && /* @__PURE__ */ (0, X.jsx)(m, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, X.jsx)(ea, {})
				]
			})]
		})
	});
}
var Wi = () => null, Gi = () => null, Ki = (e, t, n, r) => {
	let i = !1, a = !1;
	return U.Children.forEach(e, (e) => {
		if ((0, U.isValidElement)(e)) {
			if (e.type === Wi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, X.jsx)(Pi, {
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
			if (e.type === Gi) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, X.jsx)(Pi, {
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
}, qi = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("stop", {
	offset: "0%",
	stopColor: `var(--color-${e}-0)`,
	stopOpacity: n?.[0]
}), /* @__PURE__ */ (0, X.jsx)("stop", {
	offset: "100%",
	stopColor: `var(--color-${e}-0)`,
	stopOpacity: n?.[n.length - 1]
})] }) : /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: Array.from({ length: t }, (r, i) => {
	let a = `${i / (t - 1) * 100}%`;
	return /* @__PURE__ */ (0, X.jsx)("stop", {
		offset: a,
		stopColor: `var(--color-${e}-${i}, var(--color-${e}-0))`,
		stopOpacity: n?.[i]
	}, a);
}) }), Ji = ({ id: e, dataKey: t, config: n }) => {
	let r = mt(n[t] ?? {});
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "0",
		children: /* @__PURE__ */ (0, X.jsx)(qi, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Yi = ({ id: e, dataKey: t, config: n }) => {
	let r = mt(n[t] ?? {});
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${e}-radar-stroke-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: /* @__PURE__ */ (0, X.jsx)(qi, {
			dataKey: t,
			colorsCount: r
		})
	});
}, Xi = ({ id: e, dataKey: t, config: n }) => {
	let r = mt(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
	return /* @__PURE__ */ (0, X.jsx)("radialGradient", {
		id: `${e}-radar-fill-${t}`,
		cx: "50%",
		cy: "50%",
		r: "50%",
		children: /* @__PURE__ */ (0, X.jsx)(qi, {
			dataKey: t,
			colorsCount: r,
			opacities: i
		})
	});
}, Zi = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, X.jsxs)("filter", {
	id: `${e}-radar-glow-${t}`,
	x: "-50%",
	y: "-50%",
	width: "200%",
	height: "200%",
	children: [
		/* @__PURE__ */ (0, X.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "4",
			result: "blur"
		}),
		/* @__PURE__ */ (0, X.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.6 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, X.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, X.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, X.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
}), Qi = (e) => [
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
].slice(0, e).map((e) => ({
	skill: e,
	[Hi]: 30 + Math.random() * 70
}));
function $i(e, t = Bi) {
	let [n, r] = (0, U.useState)(0);
	return (0, U.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
		}, Vi);
		return () => clearInterval(t);
	}, [e]), (0, U.useMemo)(() => Qi(t), [t, n]);
}
var ea = () => /* @__PURE__ */ (0, X.jsx)(Ti, {
	dataKey: Hi,
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
	animationDuration: Vi,
	animationEasing: "ease-in-out"
});
Q.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = zi, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = Z(), d = (0, U.useId)().replace(/:/g, "");
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
	}, m = t === "filled", { dot: h, activeDot: g } = Ki(a, d, e, p.dot);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Ti, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Ri,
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
	}), /* @__PURE__ */ (0, X.jsxs)("defs", { children: [
		/* @__PURE__ */ (0, X.jsx)(Ji, {
			id: d,
			dataKey: e,
			config: s
		}),
		/* @__PURE__ */ (0, X.jsx)(Yi, {
			id: d,
			dataKey: e,
			config: s
		}),
		m && /* @__PURE__ */ (0, X.jsx)(Xi, {
			id: d,
			dataKey: e,
			config: s
		}),
		r && /* @__PURE__ */ (0, X.jsx)(Zi, {
			id: d,
			dataKey: e
		})
	] })] });
}, Q.Dot = Wi, Q.ActiveDot = Gi, Q.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, X.jsx)(mr, {
		gridType: e,
		stroke: t,
		strokeOpacity: n,
		strokeDasharray: r,
		...i
	});
}, Q.PolarAngleAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 12
}, tickLine: t = !1, ...n }) {
	let { isLoading: r } = Z();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(Vn, {
		tick: e,
		tickLine: t,
		...n
	});
}, Q.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
	let { isLoading: i } = Z();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(Rr, {
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, Q.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = Z();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, X.jsx)(x, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, Q.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = Z();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(_, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, X.jsx)(v, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			variant: e
		})
	});
};
// src/react/taste/charts.tsx
function ta(e) {
	let { x: t = 0, cx: n, textAnchor: r, payload: i, ...a } = e, o = String(i?.value ?? ""), s = typeof n == "number" ? n * 2 : 0, c = s ? r === "start" ? s - t : r === "end" ? t : 2 * Math.min(t, s - t) : 56;
	return /* @__PURE__ */ (0, X.jsxs)("g", { children: [/* @__PURE__ */ (0, X.jsx)("title", { children: o }), /* @__PURE__ */ (0, X.jsx)(Ne, {
		...a,
		x: t,
		textAnchor: r,
		fill: "currentColor",
		fontSize: 12,
		children: ot(o, c - 4)
	})] });
}
var na = [
	"stroke-chart-1",
	"stroke-chart-2",
	"stroke-chart-3",
	"stroke-chart-4",
	"stroke-chart-5",
	"stroke-chart-6"
], ra = [
	"fill-chart-1",
	"fill-chart-2",
	"fill-chart-3",
	"fill-chart-4",
	"fill-chart-5",
	"fill-chart-6"
], ia = { value: {
	label: B("manage:tasteCharts.tagOccurrences"),
	colors: mn(d[3])
} }, aa = [
	"min-h-24",
	"min-h-24",
	"min-h-24",
	"min-h-32",
	"min-h-40",
	"min-h-48",
	"min-h-52",
	"min-h-60",
	"min-h-64"
], oa = 26, sa = { radius: ia.value }, ca = (e, t) => Math.sqrt(e / t);
function la({ rows: e, label: t }) {
	let n = Bt(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
		radius: ca(e.value, r)
	}));
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "img",
		"aria-label": B("manage:tasteCharts.radarSummary", {
			label: t,
			items: jt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, X.jsxs)(Q, {
			data: i,
			config: sa,
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, X.jsx)(Q.PolarGrid, {}),
				/* @__PURE__ */ (0, X.jsx)(Q.PolarAngleAxis, {
					dataKey: "name",
					tick: /* @__PURE__ */ (0, X.jsx)(ta, {})
				}),
				/* @__PURE__ */ (0, X.jsx)(Q.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, X.jsx)(Q.Radar, { dataKey: "radius" }),
				/* @__PURE__ */ (0, X.jsx)(y, { valueKey: "value" })
			]
		})
	});
}
function ua({ rows: e, label: t }) {
	let n = hn(e, 8);
	return n.length ? /* @__PURE__ */ (0, X.jsx)("section", {
		"aria-label": t,
		className: `flex grow flex-col ${aa[n.length]}`,
		children: /* @__PURE__ */ (0, X.jsxs)(D, {
			data: n,
			config: ia,
			layout: "horizontal",
			barRadius: 4,
			chartProps: {
				maxBarSize: oa,
				margin: {
					top: 5,
					right: 56,
					bottom: 5,
					left: 5
				}
			},
			className: "aspect-auto text-text-secondary",
			children: [
				/* @__PURE__ */ (0, X.jsx)(D.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, X.jsx)(p, { along: "y" }),
					width: Xe(n.map((e) => e.name))
				}),
				/* @__PURE__ */ (0, X.jsx)(D.XAxis, {
					hide: !0,
					domain: zn
				}),
				/* @__PURE__ */ (0, X.jsx)(D.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: Un("right")
					}
				}),
				/* @__PURE__ */ (0, X.jsx)(y, {})
			]
		})
	}) : null;
}
function da({ flows: e }) {
	let [t, n] = (0, U.useState)(null), r = st(e);
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: u,
		children: [
			/* @__PURE__ */ (0, X.jsx)(g, {
				title: B("manage:tasteCharts.creatorLeadSources"),
				figure: (t ? t.value : r.total).toLocaleString(),
				note: t ? t.label : B("manage:tasteCharts.leadsUnit", { count: r.total })
			}),
			/* @__PURE__ */ (0, X.jsx)("ol", {
				"aria-label": B("manage:tasteCharts.sitesAndCreatorLeads"),
				className: "flex flex-col sm:hidden",
				children: [...r.links].sort((e, t) => t.value - e.value).map((e) => /* @__PURE__ */ (0, X.jsxs)("li", {
					className: "flex items-baseline justify-between gap-3 border-b border-separator-border py-2 text-body-2-regular text-text-primary last:border-b-0",
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "min-w-0 wrap-anywhere",
						children: e.label
					}), /* @__PURE__ */ (0, X.jsx)("b", {
						className: "shrink-0 text-body-2-medium tabular-nums",
						children: e.value.toLocaleString()
					})]
				}, e.key))
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "min-w-0 max-sm:hidden",
				children: /* @__PURE__ */ (0, X.jsxs)("svg", {
					viewBox: `0 0 ${re.width} ${r.height}`,
					fill: "none",
					role: "img",
					"aria-label": B("manage:tasteCharts.sitesAndCreatorLeads"),
					className: "block h-auto w-full",
					onPointerLeave: () => n(null),
					children: [/* @__PURE__ */ (0, X.jsx)("g", { children: r.links.map((e) => /* @__PURE__ */ (0, X.jsx)("path", {
						d: e.d,
						strokeWidth: e.width,
						tabIndex: 0,
						role: "img",
						"aria-label": B("manage:tasteCharts.leadCount", {
							name: e.label,
							count: e.value
						}),
						fillOpacity: 0,
						strokeOpacity: a(e, e.label) ? .55 : .08,
						className: et("outline-none transition-opacity", na[e.color]),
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
					}, e.key)) }), /* @__PURE__ */ (0, X.jsx)("g", { children: r.nodes.map((e) => /* @__PURE__ */ (0, X.jsxs)("g", {
						tabIndex: 0,
						role: "img",
						"aria-label": B("manage:tasteCharts.leadCount", {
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
						children: [/* @__PURE__ */ (0, X.jsx)("rect", {
							x: e.x,
							y: e.y,
							width: 10,
							height: e.height,
							rx: 5,
							className: e.side === "source" ? ra[e.color] : "fill-text-secondary"
						}), /* @__PURE__ */ (0, X.jsxs)("text", {
							x: O[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
							children: [ct(e.name), /* @__PURE__ */ (0, X.jsx)("tspan", {
								x: O[e.side],
								dy: 15,
								children: e.side === "source" ? e.value.toLocaleString() : `${e.share.toFixed(1)}%`
							})]
						})]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, X.jsxs)("footer", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary max-sm:hidden",
				children: [/* @__PURE__ */ (0, X.jsx)("span", { children: B("manage:tasteCharts.sourceSites") }), /* @__PURE__ */ (0, X.jsx)("span", { children: B("manage:tasteCharts.creatorsLeadShare") })]
			})
		]
	});
}
// src/react/taste/browser-sources.tsx
var fa = "flex min-w-0 items-center gap-3 rounded-xl bg-background-primary-default p-3";
function pa({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, U.useState)(!1), [o, s] = (0, U.useState)(""), [l, u] = (0, U.useState)(""), d = Dn({
		mutationFn: (e) => Qe(e, n),
		onSuccess: (e) => {
			Rt.setQueryData(V(n), e.dashboard), a(!1), s(""), u("");
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: `${Ye()} flex flex-col gap-4`,
		"aria-label": B("manage:tasteSources.dataSources"),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, X.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: B("manage:tasteSources.dataSources")
				}), /* @__PURE__ */ (0, X.jsx)(c, {
					variant: "secondary",
					onClick: () => a(!0),
					disabled: i,
					children: B("manage:tasteSources.addBrowser")
				})]
			}),
			d.error ? /* @__PURE__ */ (0, X.jsx)(M, {
				tone: "error",
				children: L(d.error)
			}) : null,
			i ? /* @__PURE__ */ (0, X.jsxs)("form", {
				className: "flex flex-col gap-3",
				onSubmit: (e) => {
					e.preventDefault(), d.isPending || d.mutate({
						operation: "add",
						name: o,
						path: l
					});
				},
				children: [
					/* @__PURE__ */ (0, X.jsx)(oe, {
						label: B("manage:tasteSources.browserName"),
						value: o,
						onChange: s,
						maxLength: 80,
						isRequired: !0,
						isDisabled: d.isPending
					}),
					/* @__PURE__ */ (0, X.jsx)(oe, {
						label: B("manage:tasteSources.profilePath"),
						value: l,
						onChange: u,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: d.isPending,
						hint: B("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, X.jsx)(c, {
							variant: "ghost",
							disabled: d.isPending,
							onClick: () => {
								a(!1), d.reset();
							},
							children: B("manage:shared.cancel")
						}), /* @__PURE__ */ (0, X.jsx)(c, {
							type: "submit",
							variant: "secondary",
							disabled: !o.trim() || !l.trim(),
							...N(d.isPending),
							children: B("manage:shared.add")
						})]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "inline-grid w-full min-w-0 gap-2 sm:grid-cols-2",
				children: [r, e.map((e) => {
					let n = t.filter((t) => e.source_keys?.includes(t.source_key)), r = n.reduce((e, t) => e + (t.visits || 0), 0), i = n.reduce((e, t) => e + (t.bookmarks || 0), 0);
					return /* @__PURE__ */ (0, X.jsxs)("div", {
						"data-taste-source": "browser",
						className: fa,
						children: [
							/* @__PURE__ */ (0, X.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, X.jsx)(Zn, { name: e.name })
							}),
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: "flex min-w-0 grow flex-col gap-0.5",
								children: [
									/* @__PURE__ */ (0, X.jsx)("b", {
										className: "text-body-2-medium break-words text-text-primary",
										children: e.name
									}),
									/* @__PURE__ */ (0, X.jsx)("span", {
										className: "break-all text-caption-1-regular text-text-secondary",
										children: e.path
									}),
									/* @__PURE__ */ (0, X.jsx)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: e.enabled ? e.available ? B("manage:tasteSources.profileCount", { count: e.profiles }) : B("manage:tasteSources.profileUnavailable") : B("manage:tasteSources.readingStopped")
									}),
									n.length ? /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: [
											B("manage:tasteSources.historyCount", { count: r }),
											" · ",
											B("manage:tasteSources.bookmarkCount", { count: i })
										]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("span", {
								className: "flex shrink-0 gap-1",
								children: [/* @__PURE__ */ (0, X.jsx)(c, {
									variant: "secondary",
									size: "small",
									...N(d.isPending),
									iconOnly: !0,
									leadingIcon: e.enabled ? me : ae,
									"aria-label": `${e.enabled ? B("manage:tasteSources.stopReading") : B("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
										e.enabled ? $e({
											title: B("manage:tasteSources.stopReadingTitle", { browser: e.name }),
											body: B("manage:tasteSources.stopReadingBody"),
											confirmLabel: B("manage:tasteSources.stopReading"),
											onConfirm: () => d.mutateAsync({
												operation: "disable",
												id: e.id
											})
										}) : d.mutate({
											operation: "enable",
											id: e.id
										});
									}
								}), /* @__PURE__ */ (0, X.jsx)(c, {
									variant: "secondary",
									size: "small",
									iconOnly: !0,
									leadingIcon: T,
									...N(d.isPending),
									"aria-label": B("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										$e({
											title: B("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: B("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: B("manage:tasteSources.deleteBrowser"),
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
var ma = 10, ha = et(ue, de, "text-body-2-medium"), ga = `${Ye()} flex flex-col gap-4`, _a = "rounded-xl bg-background-primary-default p-3", va = B("manage:taste.readHistoryTooltip"), ya = B("manage:taste.noSourceHint"), ba = B("manage:taste.noLeadHint"), xa = B("manage:taste.noCategoryHint"), Sa = B("manage:taste.gapHint"), Ca = B("manage:taste.noBrowserTagHint"), wa = B("manage:taste.noBrowserCreatorHint"), Ta = B("manage:taste.noDomainHint"), Ea = B("manage:taste.noPeachTagHint"), Da = B("manage:taste.noPeachCreatorHint"), Oa = B("manage:taste.noPeachActressHint"), ka = B("manage:taste.guideLocal"), Aa = B("manage:taste.guideRemote"), ja = B("manage:taste.guideRefresh"), Ma = B("manage:taste.removeSourceBody"), Na = "peach-taste-guide-dismissed", Pa = "\0", Fa = (e, t) => {
	let [n = "", r = ""] = e.split(Pa);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		n,
		t,
		r
	] });
}, Ia = (0, U.createContext)(/* @__PURE__ */ (0, X.jsx)(l, {
	size: "small",
	href: "/",
	children: B("manage:shared.browseCollection")
}));
function La() {
	return (0, U.useContext)(Ia);
}
function $({ icon: e, term: t, figure: n, detail: r, detailTitle: i, accent: a }) {
	return /* @__PURE__ */ (0, X.jsx)(Ln, {
		icon: e,
		label: t,
		figure: n,
		accent: a,
		meta: r,
		hint: i && i !== r ? i : void 0
	});
}
function Ra({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [at(e).toUpperCase(), /* @__PURE__ */ (0, X.jsx)(A, {
			src: nn({ domain: t }),
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
function za({ html: e }) {
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary ${se}`,
		dangerouslySetInnerHTML: { __html: e }
	});
}
function Ba({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, X.jsx)(ne, {
		size: "compact",
		icon: Lt,
		title: B("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, X.jsx)(La, {}),
		children: r
	});
	let a = Ht(e);
	return /* @__PURE__ */ (0, X.jsx)(Bn, {
		previewCount: ma,
		className: "inline-grid w-full gap-x-7 gap-y-2 sm:grid-cols-2",
		children: e.map((e, r) => {
			let o = !!t && !!e.peach_items, s = String(e.source_domain || ""), c = /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
				/* @__PURE__ */ (0, X.jsx)("svg", {
					viewBox: "0 0 100 1",
					preserveAspectRatio: "none",
					"aria-hidden": !0,
					className: "absolute inset-0 -z-10 size-full overflow-hidden rounded-lg opacity-15",
					children: /* @__PURE__ */ (0, X.jsx)("rect", {
						width: a[r],
						height: 1,
						className: "fill-chart-4"
					})
				}),
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary",
					children: r + 1
				}),
				n === "domain" ? /* @__PURE__ */ (0, X.jsx)(Ra, {
					name: e.name,
					domain: e.name
				}) : null,
				n === "creator" && !e.entity_id && !e.has_avatar && s ? /* @__PURE__ */ (0, X.jsx)(Ra, {
					name: e.name,
					domain: s
				}) : null,
				n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !s) ? /* @__PURE__ */ (0, X.jsx)(za, { html: qe(e.name, e.entity_id ? {
					id: e.entity_id,
					has_image: !!e.has_image,
					image_version: e.image_version,
					avatar_focus: e.avatar_focus,
					avatar_stand_in: e.avatar_stand_in
				} : null, e.has_avatar ? e.representative_asset_id ?? null : null, n === "creator" ? "creator" : t || "performer") }) : null,
				/* @__PURE__ */ (0, X.jsxs)("span", {
					className: "flex min-w-0 grow flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, X.jsx)("b", {
						className: "min-w-0 text-body-medium break-words text-text-primary",
						children: e.name
					}), /* @__PURE__ */ (0, X.jsx)("small", {
						className: "text-caption-1-regular text-text-secondary",
						children: Vt(e)
					})]
				}),
				o ? /* @__PURE__ */ (0, X.jsx)(zt, {
					"aria-hidden": !0,
					className: "size-4 shrink-0 text-text-tertiary"
				}) : null
			] }), l = "relative isolate flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left";
			return /* @__PURE__ */ (0, X.jsx)("li", {
				className: "min-w-0",
				children: o ? /* @__PURE__ */ (0, X.jsx)("button", {
					type: "button",
					onClick: () => i(t, e.name),
					className: `${l} cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
					children: c
				}) : /* @__PURE__ */ (0, X.jsx)("div", {
					className: l,
					children: c
				})
			}, `${e.name}:${r}`);
		})
	});
}
function Va({ label: e, panels: i, onSignal: a }) {
	return /* @__PURE__ */ (0, X.jsxs)(r, {
		className: `${Ye({ padding: "none" })} flex flex-col`,
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, X.jsx)(Ce, {
				"aria-label": e,
				className: xe,
				children: i.map((e) => /* @__PURE__ */ (0, X.jsx)(n, {
					id: e.id,
					className: be,
					children: e.name
				}, e.id))
			})
		}), i.map((e) => /* @__PURE__ */ (0, X.jsx)(t, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
			children: /* @__PURE__ */ (0, X.jsx)(Ba, {
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
function Ha({ data: e, onSignal: t, navigate: n }) {
	let r = e.analysis;
	if (!r?.headline) return null;
	let i = r.confidence || {}, a = [...(r.explore || []).map((e) => ({
		key: `tag:${e.tag}`,
		title: F(e, "title"),
		detail: F(e, "detail"),
		act: () => t("tag", e.tag)
	})), ...(r.next_steps || []).map((e) => ({
		key: `route:${e.route}`,
		title: F(e, "title"),
		detail: F(e, "detail"),
		act: () => n(e.route)
	}))];
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: ga,
		"aria-label": B("manage:taste.summary"),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, X.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: B("manage:taste.summary")
					}),
					/* @__PURE__ */ (0, X.jsx)("p", {
						className: "max-w-prose text-title-2-regular wrap-anywhere text-text-primary",
						children: F(r, "headline")
					}),
					/* @__PURE__ */ (0, X.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, X.jsx)("i", {
							"aria-hidden": !0,
							className: `size-2 shrink-0 rounded-full ${i.level === "high" ? "bg-status-lime-text" : i.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary"}`
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: F(i, "label") || B("manage:taste.stillLearning")
						})]
					})
				]
			}),
			r.points?.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
				children: r.points.map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
					className: `flex min-w-0 flex-col gap-1 ${_a}`,
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: F(e, "label")
					}), /* @__PURE__ */ (0, X.jsx)("b", {
						className: "text-body-2-medium break-words text-text-primary",
						children: F(e, "text")
					})]
				}, e.label))
			}) : null,
			a.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "flex flex-col gap-2",
				children: a.map((e) => /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					onClick: e.act,
					className: `flex w-full min-w-0 cursor-pointer items-center gap-3 ${_a} text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
					children: [/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex min-w-0 grow flex-col gap-1",
						children: [/* @__PURE__ */ (0, X.jsx)("b", {
							className: "text-body-2-medium wrap-anywhere text-text-primary",
							children: e.title
						}), /* @__PURE__ */ (0, X.jsx)("small", {
							className: "text-caption-1-regular wrap-anywhere text-text-secondary",
							children: e.detail
						})]
					}), /* @__PURE__ */ (0, X.jsx)(zt, {
						"aria-hidden": !0,
						className: "size-4 shrink-0 text-text-tertiary"
					})]
				}, e.key))
			}) : /* @__PURE__ */ (0, X.jsx)(ne, {
				size: "compact",
				icon: Lt,
				title: B("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, X.jsx)(l, {
					size: "small",
					href: "/",
					children: B("manage:shared.browseCollection")
				}),
				children: ba
			})
		]
	});
}
function Ua({ onboarding: e, done: t }) {
	let [n, r] = (0, U.useState)(() => {
		try {
			return localStorage.getItem(Na) === "1";
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, X.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
		children: /* @__PURE__ */ (0, X.jsxs)(E, {
			trailing: !0,
			summary: B("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: ka
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Aa
				}),
				/* @__PURE__ */ (0, X.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, X.jsx)("li", { children: Fa(B("manage:taste.guideChrome", { link: Pa }), /* @__PURE__ */ (0, X.jsxs)("a", {
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["Google Takeout", /* @__PURE__ */ (0, X.jsx)(Le, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, X.jsx)("li", { children: Fa(B("manage:taste.guideOther", { link: Pa }), /* @__PURE__ */ (0, X.jsxs)("a", {
						href: "https://github.com/purarue/browserexport",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["browserexport", /* @__PURE__ */ (0, X.jsx)(Le, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) })]
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: ja
				}),
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, X.jsx)(c, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
								localStorage.setItem(Na, "1");
							} catch {}
							r(!0);
						},
						children: B("manage:shared.skip")
					})
				})
			]
		})
	});
}
function Wa({ busy: t, onRefresh: n, onImport: r, onImportBookmarks: a }) {
	let o = (0, U.useRef)(null), [s, l] = (0, U.useState)(!1), u = (e) => {
		l(!1), e();
	};
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("span", {
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
		children: [/* @__PURE__ */ (0, X.jsxs)(Fe, { children: [/* @__PURE__ */ (0, X.jsx)(i, { children: /* @__PURE__ */ (0, X.jsx)(c, {
			size: "small",
			leadingIcon: te,
			onClick: n,
			...N(t),
			children: B("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, X.jsx)(Pe, {
			size: "md",
			children: va
		})] }), /* @__PURE__ */ (0, X.jsx)(c, {
			size: "small",
			ref: o,
			iconOnly: !0,
			leadingIcon: nt,
			"aria-label": B("manage:taste.moreHistoryOptions"),
			"aria-haspopup": "dialog",
			"aria-expanded": s,
			...N(t),
			onClick: () => {
				t || l(!0);
			}
		})]
	}), /* @__PURE__ */ (0, X.jsx)(e, {
		triggerRef: o,
		isOpen: s,
		onOpenChange: l,
		placement: "bottom end",
		offset: 4,
		className: fe,
		children: /* @__PURE__ */ (0, X.jsxs)(pe, {
			"aria-label": B("manage:taste.moreHistoryOptions"),
			className: "flex w-52 flex-col gap-1 outline-none",
			children: [
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: ha,
					onClick: () => u(n),
					children: [/* @__PURE__ */ (0, X.jsx)(te, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), B("manage:taste.readBrowserHistory")]
				}),
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: ha,
					onClick: () => u(r),
					children: [/* @__PURE__ */ (0, X.jsx)(ye, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), B("manage:taste.importHistoryFile")]
				}),
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: ha,
					onClick: () => u(a),
					children: [/* @__PURE__ */ (0, X.jsx)(ut, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), B("manage:taste.importBookmarksFile")]
				})
			]
		})
	})] });
}
function Ga({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = Dn({
		mutationFn: (e) => Wt(e, n),
		onSuccess: (e) => {
			Rt.setQueryData(V(n), e.dashboard), r(B("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)(pa, {
		browsers: t,
		sources: e,
		range: n,
		children: [a.error ? /* @__PURE__ */ (0, X.jsx)("div", {
			className: "sm:col-span-2",
			children: /* @__PURE__ */ (0, X.jsx)(M, {
				tone: "error",
				children: L(a.error)
			})
		}) : null, e.length ? /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: e.filter((e) => !t.some((t) => t.source_keys?.includes(e.source_key))).map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
			"data-taste-source": "import",
			className: fa,
			children: [
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, X.jsx)(ye, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, X.jsx)(Be, {
						"aria-hidden": !0,
						className: "size-4"
					})
				}),
				/* @__PURE__ */ (0, X.jsxs)("span", {
					className: "flex min-w-0 grow flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, X.jsx)("b", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.profile
					}), /* @__PURE__ */ (0, X.jsx)("small", {
						className: "min-w-0 text-caption-1-regular break-words text-text-secondary",
						children: B(e.bookmarks ? "manage:taste.importedBookmarks" : "manage:taste.importedHistory", {
							host: e.host,
							count: Number(e.visits || e.bookmarks || 0)
						})
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)(c, {
					variant: "secondary",
					size: "small",
					"aria-label": B("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
					leadingIcon: T,
					...N(a.isPending),
					onClick: () => {
						a.isPending || $e({
							title: B("manage:taste.removeSource"),
							body: Ma,
							confirmLabel: B("manage:taste.removeSource"),
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, X.jsx)(ne, {
			size: "compact",
			icon: Be,
			title: B("manage:taste.noSourcesTitle"),
			actions: i,
			children: ya
		})]
	});
}
function Ka(e) {
	let { onSignal: i, navigate: a, toast: s, onboarding: u } = e, [d, f] = (0, U.useState)("all"), [p, m] = (0, U.useState)("browser"), h = (0, U.useRef)(null), g = (0, U.useRef)(null), _ = kn({
		queryKey: V(d),
		queryFn: ({ signal: e }) => rt(d, e),
		placeholderData: Mt,
		refetchInterval: dn
	}), { job: v, running: y, outcome: b, start: x } = bn({
		queryKey: ke,
		queryFn: ({ signal: e }) => it(e),
		start: () => an(d),
		taskKey: Ae,
		onFinish: (e) => {
			e.status !== "failed" && (Rt.invalidateQueries({ queryKey: ["taste"] }), s(e.warnings?.length ? B("manage:taste.partialHistory") : B("manage:taste.analysisUpdated")));
		}
	}), S = Dn({
		mutationFn: (e) => rt(e, void 0, !0),
		onSuccess: (e, t) => {
			Rt.setQueryData(V(t), e);
		}
	}), [C, w] = (0, U.useState)(null), T = Dn({
		mutationFn: (e) => wt(e, w),
		onSuccess: (e) => {
			Rt.setQueryData(V("all"), e.dashboard), f("all"), s(B("manage:taste.dataImported"));
		}
	}), E = (e) => {
		T.isPending || (T.reset(), w(null), T.mutate(e));
	}, ee = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && E(t);
	}, te = () => {
		y || x.isPending || (x.reset(), x.mutate());
	}, D = _.data;
	if (_.isPending) return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "status",
		"aria-label": B("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: fn() }
	});
	if (!D) return /* @__PURE__ */ (0, X.jsx)(qn, { children: /* @__PURE__ */ (0, X.jsx)(M, {
		tone: "error",
		title: B("manage:taste.loadFailedTitle"),
		children: _.error ? L(_.error) : B("manage:taste.loadFailedBody")
	}) });
	let O = D.summary || {}, re = D.coverage || {}, k = D.rankings || {}, ae = D.storage || {}, A = ln(k.browser_categories || []), oe = Bt(A).length > 0, se = D.gaps || [], ce = re.tagged || 0, j = re.identified || 0, le = x.error ? L(x.error) : T.error ? L(T.error) : S.error ? L(S.error) : b?.status === "failed" ? At(b, "error") || B("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, X.jsx)(c, {
			variant: "secondary",
			...N(y || x.isPending || T.isPending),
			onClick: te,
			children: B("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, X.jsx)(c, {
			variant: "secondary",
			...N(T.isPending),
			onClick: () => h.current?.click(),
			children: B("manage:taste.importHistoryFile")
		})]
	});
	return /* @__PURE__ */ (0, X.jsx)(qn, { children: /* @__PURE__ */ (0, X.jsxs)(Ia, {
		value: d === "all" ? p === "peach" ? /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: B("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, X.jsx)(c, {
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: B("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, X.jsxs)(r, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, X.jsxs)(Ce, {
							"aria-label": B("manage:taste.evidenceLabel"),
							className: xe,
							children: [/* @__PURE__ */ (0, X.jsx)(n, {
								id: "peach",
								className: be,
								children: B("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, X.jsx)(n, {
								id: "browser",
								className: be,
								children: B("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, X.jsx)(we, {
								"aria-label": B("manage:taste.rangeLabel"),
								selectedKey: d,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: je.map(([e, t]) => /* @__PURE__ */ (0, X.jsx)(Te, {
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, X.jsxs)(ie, {
								label: B("manage:taste.importHistoryFile"),
								disabled: T.isPending || y || x.isPending,
								compact: !0,
								onFile: E,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Wa, {
										busy: y || x.isPending || T.isPending,
										onRefresh: te,
										onImport: () => h.current?.click(),
										onImportBookmarks: () => g.current?.click()
									}),
									/* @__PURE__ */ (0, X.jsx)("input", {
										ref: h,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										onChange: ee
									}),
									/* @__PURE__ */ (0, X.jsx)("input", {
										ref: g,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										"data-bookmark-import": !0,
										onChange: ee
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, X.jsx)(Ua, {
						onboarding: u,
						done: !!(O.history_sources || D.updated_at)
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
							y ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: Ue("taste-refresh"),
								label: At(v, "message") || B("manage:taste.refreshing"),
								value: v?.checked,
								total: v?.total
							}) : null,
							T.isPending && (C?.sent ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: "gather",
								label: B("manage:taste.importing")
							}) : /* @__PURE__ */ (0, X.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
								children: /* @__PURE__ */ (0, X.jsx)(Ie, {
									reading: C,
									label: /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, X.jsx)(o, { kind: "linear-dots" }), B("manage:taste.uploading")]
									})
								})
							})),
							!_.isPlaceholderData && D.stale && D.error ? /* @__PURE__ */ (0, X.jsx)(M, {
								tone: "error",
								action: /* @__PURE__ */ (0, X.jsx)(c, {
									variant: "secondary",
									size: "small",
									...N(S.isPending),
									onClick: () => S.mutate(d),
									children: B("manage:shared.retryNow")
								}),
								children: B("manage:taste.updateFailedStale", {
									time: pn(D.computed_at),
									error: en(D.message_code ?? "", D.error, D.message_params)
								})
							}) : !_.isPlaceholderData && D.stale ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: Ue("taste-refresh"),
								label: B("manage:taste.updatingStale", { time: pn(D.computed_at) })
							}) : null,
							le ? /* @__PURE__ */ (0, X.jsx)(M, {
								tone: "error",
								children: le
							}) : null,
							b?.warnings?.length ? /* @__PURE__ */ (0, X.jsx)(M, {
								tone: "warning",
								children: tn(b.warnings, b.warning_codes, b.warning_params).join(B("shell:format.semicolonSeparator"))
							}) : null
						]
					}),
					_.isPlaceholderData ? /* @__PURE__ */ (0, X.jsx)(t, {
						id: p,
						children: /* @__PURE__ */ (0, X.jsx)("div", {
							role: "status",
							"aria-label": B("shell:spinner.loading"),
							"aria-busy": "true",
							className: Se,
							children: [
								0,
								1,
								2,
								3
							].map((e) => /* @__PURE__ */ (0, X.jsx)("div", {
								"aria-hidden": "true",
								className: "skeleton-sheen h-28 rounded-2xl"
							}, e))
						})
					}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)(t, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: Se,
								children: [
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 0,
										icon: gn,
										term: B("manage:tasteSkeleton.browsingHistory"),
										figure: Number(O.history_visits || 0).toLocaleString(),
										detail: St(O),
										detailTitle: O.range_start && O.range_end ? `${cn(O.range_start)}—${cn(O.range_end)}` : void 0
									}),
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 1,
										icon: Nt,
										term: B("manage:tasteSkeleton.tasteDimensions"),
										figure: A.length.toLocaleString(),
										detail: A[0]?.name || B("manage:taste.noTopDimension")
									}),
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 2,
										icon: Lt,
										term: B("manage:tasteSkeleton.browsingLeads"),
										figure: se.length.toLocaleString(),
										detail: se[0]?.name || B("manage:taste.noBrowsingLeads")
									}),
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 3,
										icon: ut,
										term: B("manage:taste.bookmarks"),
										figure: Number(O.bookmarks || 0).toLocaleString(),
										detail: B("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: lt(ae.bytes || 0)
										})
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								className: oe ? `${ga} md:flex-row md:gap-6` : ga,
								"aria-label": B("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: oe ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: B("manage:taste.browsingProfile")
										}),
										oe ? /* @__PURE__ */ (0, X.jsx)(la, {
											rows: A,
											label: B("manage:taste.topDimensions")
										}) : null,
										/* @__PURE__ */ (0, X.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: D.updated_at ? B("manage:taste.updatedAt", { date: cn(D.updated_at) }) : B("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, X.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
									children: A.length ? /* @__PURE__ */ (0, X.jsx)(ua, {
										rows: A,
										label: B("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, X.jsx)(ne, {
										size: "compact",
										icon: Lt,
										title: B("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, X.jsx)(La, {}),
										children: xa
									})
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)(Rn, {
								activity: D.activity,
								title: B("manage:taste.browsingActivity"),
								dailyTitle: B("manage:taste.dailyActivity"),
								words: {
									unit: (e) => B("manage:taste.siteVisitsUnit", { count: e }),
									series: B("manage:taste.visitsSeries"),
									cell: (e) => B("manage:taste.visitsCell", { count: e })
								},
								tone: 4,
								empty: B("manage:taste.noVisitsHint")
							}),
							/* @__PURE__ */ (0, X.jsx)(da, { flows: D.creator_flows }),
							/* @__PURE__ */ (0, X.jsx)(Va, {
								label: B("manage:taste.browserDimensions"),
								onSignal: i,
								panels: [
									{
										id: "tags",
										name: B("manage:shared.tags"),
										props: {
											rows: k.browser_tags || [],
											kind: "tag",
											visual: "none",
											empty: Ca
										}
									},
									{
										id: "creators",
										name: B("manage:shared.creators"),
										props: {
											rows: k.browser_creators || [],
											kind: "creator",
											visual: "creator",
											empty: wa
										}
									},
									{
										id: "performers",
										name: B("manage:shared.actresses"),
										props: {
											rows: k.browser_performers || [],
											kind: "performer",
											visual: "entity",
											empty: B("manage:taste.noActressHistory")
										}
									},
									{
										id: "domains",
										name: B("manage:taste.topSites"),
										props: {
											rows: k.domains || [],
											kind: "",
											visual: "domain",
											empty: Ta
										}
									},
									{
										id: "gaps",
										name: B("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: se,
											kind: "",
											visual: "none",
											empty: Sa
										}
									}
								]
							})
						]
					}), /* @__PURE__ */ (0, X.jsxs)(t, {
						id: "peach",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: Se,
								children: [
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 0,
										icon: Re,
										term: B("manage:taste.watchedInPeach"),
										figure: Number(O.peach_items || 0).toLocaleString(),
										detail: un(O.peach_seconds || 0)
									}),
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 1,
										icon: He,
										term: B("manage:shared.like"),
										figure: Number(O.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 2,
										icon: Je,
										term: B("manage:taste.disliked"),
										figure: Number(O.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)($, {
										accent: 3,
										icon: Nt,
										term: B("manage:taste.tagged"),
										figure: ce.toLocaleString()
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								className: `${ga} md:flex-row md:gap-6`,
								"aria-label": B("manage:taste.peachViewing"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-72 md:pr-6 md:pb-0",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: B("manage:taste.peachViewing")
										}),
										/* @__PURE__ */ (0, X.jsx)("b", {
											className: "text-display-4-medium tabular-nums text-text-primary",
											children: Number(O.peach_items || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-body-2-regular text-text-secondary",
											children: B("manage:taste.watchedOrRatedUnit", { count: Number(O.peach_items || 0) })
										})
									]
								}), /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex min-w-0 grow flex-col",
									children: [/* @__PURE__ */ (0, X.jsx)(qa, {
										term: B("manage:taste.tagged"),
										value: ce,
										rest: re.untagged || 0
									}), /* @__PURE__ */ (0, X.jsx)(qa, {
										term: B("manage:taste.identified"),
										value: j,
										rest: re.unidentified || 0
									})]
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)(Va, {
								label: B("manage:taste.peachDimensions"),
								onSignal: i,
								panels: [
									{
										id: "tags",
										name: B("manage:shared.tags"),
										props: {
											rows: k.peach_tags || [],
											kind: "tag",
											visual: "none",
											empty: Ea
										}
									},
									{
										id: "creators",
										name: B("manage:shared.creators"),
										props: {
											rows: k.peach_creators || [],
											kind: "creator",
											visual: "creator",
											empty: Da
										}
									},
									{
										id: "performers",
										name: B("manage:shared.actresses"),
										props: {
											rows: k.peach_performers || [],
											kind: "performer",
											visual: "entity",
											empty: Oa
										}
									}
								]
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, X.jsx)(Ha, {
				data: D,
				onSignal: i,
				navigate: a
			}),
			/* @__PURE__ */ (0, X.jsx)(Ga, {
				sources: D.sources || [],
				browsers: D.browsers || [],
				window: d,
				toast: s,
				emptyActions: ue
			})
		]
	}) });
}
function qa({ term: e, value: t, rest: n }) {
	let r = Math.max(t + n, 1);
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, X.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: e }), /* @__PURE__ */ (0, X.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [t.toLocaleString(), /* @__PURE__ */ (0, X.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: B("manage:taste.remainingCount", { count: n })
				})]
			})]
		}), /* @__PURE__ */ (0, X.jsx)(_e, {
			meter: !0,
			label: B("manage:shared.termProgress", {
				term: e,
				value: t.toLocaleString(),
				total: r.toLocaleString()
			}),
			value: t,
			max: r
		})]
	});
}
export { Na as TASTE_GUIDE_KEY, Ka as TastePage };

<<<<<<<< HEAD:web/dist/peach-app.taste-page-ComeZav6.js
//# debugId=61116320-57ef-414b-b8e5-d3ca47834dd8
========
//# debugId=815cd3a8-6a06-4841-82ba-ad09c24580fb
>>>>>>>> origin/agent/claude/boardui-search-number-inputs:web/dist/peach-app.taste-page-DWhSYqyv.js
