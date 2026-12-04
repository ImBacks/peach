(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "d58ccf7b-2754-4c4a-ba3c-e96296687bbe", e._sentryDebugIdIdentifier = "sentry-dbid-d58ccf7b-2754-4c4a-ba3c-e96296687bbe");
	} catch {}
})();
import { $542a13ca2fa5b484$export$5b6b19405a83ff9d as e, $7705c033048f6da7$export$353f5b6fc5456de1 as t, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as n, $b4f18e3395fe64d7$export$3e41faf802a29e71 as r, $b4f18e3395fe64d7$export$b2539bed5023c21c as i, $d1116acdf220c2da$export$35a3bebf7ef2d934 as a, ActivePoints as o, ActivityMotion as s, AnimatedItems as c, Button as l, ButtonLink as u, CHART_CARD as d, CHART_COLORS as f, CartesianLabelListContextProvider as p, CategoryTick as m, ChartBackground as h, ChartContainer as g, ChartHead as _, ChartLegend as v, ChartLegendContent as y, ChartTip as b, ChartTooltip as x, ChartTooltipContent as S, DataLabelColorsContextProvider as C, DataLabelThemeContextProvider as w, DefaultZIndexes as T, DeleteIcon as E, Disclosure as D, Dots as ee, E3 as te, EmptyState as ne, EvilBarChart as O, FLOW_LABEL_X as k, FLOW_VIEWBOX as A, FileDropArea as re, FillObjectDefinition as ie, Gg as j, ImageWithFallback as ae, Input as M, LEGACY_AVATAR_IMG as oe, LabelListFromLabelProp as se, Layer as N, LoadingIndicator as ce, MENU_ITEM as le, MENU_ITEM_INTERACTIVE as ue, MENU_POPOVER_SURFACE as de, MenuDialog as fe, Note as P, OV as pe, PolarLabelContextProvider as me, PolarLabelFromLabelProp as he, Progress as ge, RegisterGraphicalItemId as _e, Rf as ve, SEGMENT as ye, SEGMENTED_TRACK as be, STAT_STRIP as xe, SegmentedTabList as Se, Select$1 as Ce, SelectItem$1 as we, SetPolarGraphicalItem as Te, SetPolarLegendPayload as Ee, SetTooltipEntrySettings as De, StatButton as Oe, TASTE_REFRESH_KEY as ke, TASTE_REFRESH_TASK as Ae, TASTE_WINDOWS as je, TaskProgress as Me, Text as Ne, Tooltip as Pe, TooltipTrigger as Fe, UploadProgress as Ie, Wt as Le, Xt as Re, ZIndexLayer as ze, _8 as Be, __toESM as Ve, aB as He, activityKind as Ue, adaptEventsOfChild as We, addRadiusAxis as Ge, arrayTooltipSearcher as Ke, avatarInner as qe, busyProps as F, cB as Je, cardClass as Ye, categoryAxisWidth as Xe, clsx as Ze, cn as Qe, codedText as I, configureTasteBrowser as $e, confirmModal as et, createSelector as L, cx as R, defaultPolarRadiusAxisProps as tt, errorMessage as z, f1 as nt, fetchTaste as rt, fetchTasteJob as it, firstGrapheme as at, fitLabel as ot, flowGraph as st, flowLabel as ct, fmtSize as lt, g4 as ut, getAxisTypeBasedOnLayout as dt, getBandSizeOfAxis as ft, getClassNameFromUnknown as pt, getColorsCount as mt, getDotSymbol as ht, getFillUrl as gt, getLegendPayloadDot as _t, getPercentValue as vt, getSeriesFillId as yt, getTooltipNameProp as bt, getValueByDataKey as xt, historySpan as St, identity as Ct, importTasteExport as wt, interpolate as Tt, isArrayLike as Et, isCategoricalAxis as Dt, isNullish as Ot, iteratee as kt, jobText as At, joinList as jt, keepPreviousData as Mt, mM as Nt, matchAnimationItems as Pt, matchByIndex as Ft, noop as It, polarToCartesian as B, pv as Lt, queryClient as Rt, r2 as zt, radarRows as Bt, rankDetail as Vt, rankShares as Ht, removeRadiusAxis as Ut, removeTasteSource as Wt, require_jsx_runtime as Gt, require_react as Kt, resolveDefaultProps as qt, selectAngleAxis as Jt, selectAngleAxisRangeWithReversed as Yt, selectChartDataAndAlwaysIgnoreIndexes as Xt, selectChartLayout as Zt, selectPolarViewBox as Qt, selectRadiusAxis as $t, serverLabel as en, serverLabelList as tn, siteMarkUrl as nn, splitFill as rn, startTasteRefresh as an, svgPropertiesAndEvents as on, svgPropertiesNoEvents as V, svgPropertiesNoEventsFromUnknown as sn, t as H, tasteDate as cn, tasteDimensions as ln, tasteHours as un, tasteKey as dn, tasteMetricsSkeleton as fn, tasteRefetchInterval as pn, tasteSkeleton as mn, tasteTime as hn, tone as gn, topScores as _n, uo as vn, useAnimationCallbacks as yn, useAnimationStartSnapshot as bn, useAppDispatch as xn, useAppSelector as U, useBackgroundJob as Sn, useBackwardsCompatibleTheme as Cn, useEffectiveDataKey as wn, useFillPaint as Tn, useGraphicalItemIdentity as En, useGraphicalItemThemeFill as Dn, useIsPanorama as On, useMutation as kn, usePolarChartLayout as An, useQuery as jn, useRechartsTheme as Mn, useSeriesDataLabelColors as Nn, useSeriesLabelThemeResolver as Pn, useThemeFillObject as Fn, useThemedActiveStyles as In, useUnthemedColors as Ln, withFillColor as Rn } from "./peach-app.js";
import { SnapshotStat as zn } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ActivityHeat as Bn, BAR_DOMAIN as Vn, ExpandableRanking as Hn, PolarAngleAxis as Un, Polygon as Wn, barLabel as Gn, selectPolarAngleAxisTicks as Kn, selectPolarAxisScale as qn, selectPolarAxisTicks as Jn } from "./peach-app.expandable-ranking-C7fLvC66.js";
import { Page as Yn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Xn, defaultPolarChartProps as Zn, selectUnfilteredPolarItems as Qn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as $n } from "./peach-app.browser-icon-BO5ehGJ_.js";
var er = L([(e, t) => Kn(e, "angleAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), tr = L([(e, t) => Jn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), W = /* @__PURE__ */ Ve(Kt()), nr = [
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
function rr(e, t) {
	if (e == null) return {};
	var n, r, i = ir(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function ir(e, t) {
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
function ar(e, t) {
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
		t % 2 ? ar(Object(n), !0).forEach(function(t) {
			or(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ar(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function or(e, t, n) {
	return (t = sr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function sr(e) {
	var t = cr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function cr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var lr = (e, t, n, r) => {
	var i = "";
	return r.forEach((r, a) => {
		var o = B(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
}, ur = (e) => {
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
}, dr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = K({}, V(e));
	return /*#__PURE__*/ W.createElement("circle", G({}, i, {
		className: Ze("recharts-polar-grid-concentric-circle", e.className),
		cx: t,
		cy: n,
		r
	}));
}, fr = (e) => {
	var t = e.radius, n = K({}, V(e));
	return /*#__PURE__*/ W.createElement("path", G({}, n, {
		className: Ze("recharts-polar-grid-concentric-polygon", e.className),
		d: lr(t, e.cx, e.cy, e.polarAngles)
	}));
}, pr = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ W.createElement(dr, G({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ W.createElement(fr, G({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ W.createElement(dr, G({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ W.createElement(fr, G({ key: i }, e, {
			fill: "none",
			radius: t
		}));
	}));
}, mr = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, hr = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
	zIndex: T.grid
}, gr = (e) => {
	var t = K(K({}, e), {}, { fill: rn(e.fill).color }), n = Cn((e) => Rn(e.grid), t, mr), r = Fn((e) => e.grid), i = Tn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = K(K(K({}, t), n), {}, { fill: i.paint }), o = qt(a, hr), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = rr(o, nr), y = U(Qt), b = U((e) => er(e, l)), x = U((e) => tr(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => vt(e, w)), E = K({
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
	return /*#__PURE__*/ W.createElement(ze, { zIndex: E.zIndex }, /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ W.createElement("defs", null, i.definition), /*#__PURE__*/ W.createElement(pr, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	})), /*#__PURE__*/ W.createElement(ur, G({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
gr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function _r(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function vr(e, t = Ct) {
	if (e == null) return;
	let n = _r(e);
	if (n.length === 0) return;
	let r = kt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
function yr(e, t = Ct) {
	if (e == null) return;
	let n = _r(e);
	if (n.length === 0) return;
	let r = kt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var br = ["type"], xr = [
	"cx",
	"cy",
	"angle",
	"axisLine"
], Sr = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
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
function Cr(e, t) {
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
		t % 2 ? Cr(Object(n), !0).forEach(function(t) {
			wr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Cr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function wr(e, t, n) {
	return (t = Tr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Tr(e) {
	var t = Er(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Er(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Dr(e, t) {
	if (e == null) return {};
	var n, r, i = Or(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Or(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var kr = "radiusAxis", Ar = { stroke: "#ccc" };
function jr(e) {
	var t = xn(), n = An(), r = (0, W.useMemo)(() => {
		var t = e.type, r = Dr(e, br), i = dt(n, "radiusAxis", t);
		if (i != null) return J(J({}, r), {}, { type: i });
	}, [e, n]);
	return (0, W.useEffect)(() => r == null ? It : (t(Ge(r)), () => {
		t(Ut(r));
	}), [t, r]), null;
}
var Mr = (e, t, n, r) => {
	var i = e.coordinate;
	return B(n, r, i, t);
}, Nr = (e) => {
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
}, Pr = (e, t, n, r) => {
	var i = vr(r, (e) => e.coordinate || 0);
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
		innerRadius: yr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, Fr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = Dr(e, xr), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = B(n, r, s[0], i), l = B(n, r, s[1], i), u = J(J(J({}, V(o)), {}, { fill: "none" }, V(a)), {}, {
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
	return /*#__PURE__*/ W.createElement("line", q({ className: "recharts-polar-radius-axis-line" }, u));
}, Ir = (e, t, n) => /*#__PURE__*/ W.isValidElement(e) ? /*#__PURE__*/ W.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ W.createElement(Ne, q({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Lr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = Dr(e, Sr), s = Nr(e.orientation), c = V(o), l = sn(a), u = t.map((t, o) => {
		var u = Mr(t, e.angle, e.cx, e.cy), d = J(J(J(J({
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
		return /*#__PURE__*/ W.createElement(N, q({
			className: Ze("recharts-polar-radius-axis-tick", pt(a)),
			key: `tick-${t.coordinate}`
		}, We(e, t, o)), Ir(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Rr = (e) => {
	var t = e.radiusAxisId, n = Cn((e) => e.axis, {
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
	}, Ar), r = U(Qt), i = U((e) => qn(e, "radiusAxis", t)), a = U((e) => Jn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = J(J(J({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ W.createElement(ze, { zIndex: o.zIndex }, /*#__PURE__*/ W.createElement(N, { className: Ze("recharts-polar-radius-axis", kr, o.className) }, c && Fr(o, a), s && Lr(o, a), /*#__PURE__*/ W.createElement(me, Pr(o.angle, o.cx, o.cy, a), /*#__PURE__*/ W.createElement(he, { label: o.label }), o.children)));
};
function zr(e) {
	var t = qt(e, tt);
	return /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(jr, {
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
	}), /*#__PURE__*/ W.createElement(Rr, t));
}
zr.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function Br(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function Vr(e) {
	if (Et(e) && e.length !== 0) return Br(_r(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function Hr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ur(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Hr(Object(n), !0).forEach(function(t) {
			Wr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Hr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Wr(e, t, n) {
	return (t = Gr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Gr(e) {
	var t = Kr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Kr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var qr = (e, t) => qn(e, "radiusAxis", t), Jr = L([qr], (e) => {
	if (e != null) return { scale: e };
}), Yr = L([$t, qr], (e, t) => {
	if (e != null && t != null) return Ur(Ur({}, e), {}, { scale: t });
}), Xr = (e, t, n, r) => Jn(e, "radiusAxis", t, r), Zr = (e, t, n) => Jt(e, n), Qr = (e, t, n) => qn(e, "angleAxis", n), $r = L([Zr, Qr], (e, t) => {
	if (e != null && t != null) return Ur(Ur({}, e), {}, { scale: t });
}), ei = (e, t, n, r) => Jn(e, "angleAxis", n, r), ti = L([
	Zr,
	Qr,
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
}), ni = (e, t, n, r, i) => i, ri = L([
	Zt,
	Yr,
	Xr,
	$r,
	ei
], (e, t, n, r, i) => Dt(e, "radiusAxis") ? ft(t, n, !1) : ft(r, i, !1)), ii = L([Qn, ni], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), ai = L([
	Jr,
	ti,
	Xt,
	ii,
	ri
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return yi({
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
}), oi = [
	"id",
	"dotFill",
	"unthemedColors"
], si = [
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
function ci() {
	return ci = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ci.apply(null, arguments);
}
function li(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Y(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? li(Object(n), !0).forEach(function(t) {
			ui(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : li(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ui(e, t, n) {
	return (t = di(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function di(e) {
	var t = fi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function fi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function pi(e, t) {
	if (e == null) return {};
	var n, r, i = mi(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function mi(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function hi(e, t) {
	return e && e !== "none" ? e : t;
}
var gi = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
		dot: _t(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: hi(a, o),
		fill: n,
		value: bt(i, r),
		payload: e
	}];
}, _i = /*#__PURE__*/ W.memo((e) => {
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
			color: hi(n, i),
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ W.createElement(De, { tooltipEntrySettings: l });
});
function vi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = pi(n, oi), c = V(s);
	return /*#__PURE__*/ W.createElement(ee, {
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: Y(Y({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
function yi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = xt(e, n.dataKey, r), u = xt(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Vr(u) : u, m = Ot(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(Y(Y({}, B(o, s, m, f)), {}, {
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
			f.push(Y(Y({}, e), {}, { radius: r }, B(o, s, r, e.angle)));
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
function bi(e) {
	var t = e.showLabels, n = e.points, r = e.children, i = n.map((e) => {
		var t = {
			x: e.x,
			y: e.y,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return Y(Y({}, t), {}, {
			value: e.value ?? "",
			payload: e.payload,
			parentViewBox: void 0,
			viewBox: t,
			fill: void 0
		});
	});
	return /*#__PURE__*/ W.createElement(p, { value: t ? i : void 0 }, r);
}
function xi(e) {
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
	var s = r.fillObject, c = pi(r, si), l = s == null ? r.fill : gt(yt(r.id)), u = /*#__PURE__*/ W.isValidElement(i) ? /*#__PURE__*/ W.cloneElement(i, Y(Y({}, c), {}, {
		fill: l,
		points: t
	})) : typeof i == "function" ? i(Y(Y({}, c), {}, {
		fill: l,
		points: t
	})) : /*#__PURE__*/ W.createElement(Wn, ci({}, on(r), {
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
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ W.createElement(vi, {
		props: r,
		points: t
	}));
}
var Si = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [Y(Y({}, e.next), {}, {
	x: Tt(e.prev.x, e.next.x, t),
	y: Tt(e.prev.y, e.next.y, t)
})] : [Y(Y({}, e.next), {}, {
	x: Tt(e.next.cx, e.next.x, t),
	y: Tt(e.next.cy, e.next.y, t)
})]);
function Ci(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, s = t.animationBegin, l = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = bn(t, r), g = h.startValue, _ = Pt(g ?? null, a, d), v = yn(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = An();
	return S == null ? null : /*#__PURE__*/ W.createElement(bi, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ W.createElement(c, {
		animationInput: t,
		animationIdPrefix: "recharts-radar-",
		items: i,
		previousItemsRef: n,
		isAnimationActive: o,
		animationBegin: s,
		animationDuration: l,
		animationEasing: u,
		onAnimationStart: b,
		onAnimationEnd: x,
		animationInterpolateFn: f,
		animationMatchBy: d,
		layout: S
	}, (e, n) => {
		var r = n === 1 ? a : f(_, n, S);
		return h.syncStepValue(r, n), /*#__PURE__*/ W.createElement(xi, {
			points: e,
			baseLinePoints: r,
			props: t
		});
	}), /*#__PURE__*/ W.createElement(se, { label: t.label }), t.children);
}
function wi(e) {
	var t = (0, W.useRef)(void 0), n = (0, W.useRef)(void 0);
	return /*#__PURE__*/ W.createElement(Ci, {
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
var Ti = {
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: Ft,
	animationInterpolateFn: Si,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: T.area
};
function Ei(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
	var i = Ze("recharts-radar", n);
	return /*#__PURE__*/ W.createElement(ze, { zIndex: e.zIndex }, /*#__PURE__*/ W.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ W.createElement("defs", null, /*#__PURE__*/ W.createElement(ie, {
		id: yt(e.id),
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ W.createElement(wi, e)), /*#__PURE__*/ W.createElement(o, {
		points: r,
		mainColor: hi(e.stroke, e.fill),
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
function Di(e) {
	var t = On(), n = U((n) => ai(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ W.createElement(Ei, ci({}, e, {
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
function Oi(e) {
	var t = rn(e.fill), n = t.color, r = t.fillObject, i = Y(Y({}, e), {}, { fill: n }), a = Mn(), o = wn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? Ti.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? Ti.radiusAxisId
	}), s = En(o, i), c = Dn(o, i), l = r ?? c, u = Pn(s), d = Cn(s, i, void 0), f = d?.strokeDasharray, p = Ln(i), m = In(s, i), h = Y(Y({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? ht(i.dot),
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
	}), g = qt(h, Ti), _ = i.fill ?? (a == null ? g.fill : hi(g.stroke, d?.fill)), v = Nn(hi(g.stroke, g.fill));
	return /*#__PURE__*/ W.createElement(_e, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(Te, {
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
	}), /*#__PURE__*/ W.createElement(Ee, { legendPayload: gi(g, _, l) }), /*#__PURE__*/ W.createElement(_i, {
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
	}), /*#__PURE__*/ W.createElement(w, { value: u }, /*#__PURE__*/ W.createElement(C, { value: v }, /*#__PURE__*/ W.createElement(Di, ci({}, g, {
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
Oi.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function ki(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ai(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ki(Object(n), !0).forEach(function(t) {
			ji(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ki(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ji(e, t, n) {
	return (t = Mi(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Mi(e) {
	var t = Ni(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ni(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Pi = ["axis"], Fi = Ai(Ai({}, Zn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Ii = /*#__PURE__*/ (0, W.forwardRef)((e, t) => {
	var n = qt(e, Fi);
	return /*#__PURE__*/ W.createElement(Xn, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Pi,
		tooltipPayloadSearcher: Ke,
		categoricalChartProps: n,
		ref: t
	});
}), X = Gt(), Li = W.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = W.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, X.jsx)(zi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		case "colored-border": return /* @__PURE__ */ (0, X.jsx)(Bi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		default: return /* @__PURE__ */ (0, X.jsx)(Ri, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
}), Ri = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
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
Ri.displayName = "DefaultDot";
var zi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Qe(a, "text-background"),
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
zi.displayName = "PrimaryBorderDot";
var Bi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Qe(a, "text-background"),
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
Bi.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Vi = 1, Hi = .3, Ui = 6, Wi = 1500, Gi = "value", Ki = (0, W.createContext)(null);
function qi() {
	let e = (0, W.use)(Ki);
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function Z({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
	let u = (0, W.useId)().replace(/:/g, ""), [d, f] = (0, W.useState)(o), p = ra(c, l), m = (0, W.useCallback)((e) => {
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
	return /* @__PURE__ */ (0, X.jsx)(Ki, {
		value: _,
		children: /* @__PURE__ */ (0, X.jsxs)(g, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, X.jsx)(ce, { isLoading: c }), /* @__PURE__ */ (0, X.jsxs)(Ii, {
				id: u,
				data: c ? p : t,
				...i,
				children: [
					a && /* @__PURE__ */ (0, X.jsx)(h, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, X.jsx)(ia, {})
				]
			})]
		})
	});
}
var Ji = () => null, Yi = () => null, Xi = (e, t, n, r) => {
	let i = !1, a = !1;
	return W.Children.forEach(e, (e) => {
		if ((0, W.isValidElement)(e)) {
			if (e.type === Ji) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, X.jsx)(Li, {
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
			if (e.type === Yi) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, X.jsx)(Li, {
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
}, Zi = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("stop", {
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
}) }), Qi = ({ id: e, dataKey: t, config: n }) => {
	let r = mt(n[t] ?? {});
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "0",
		children: /* @__PURE__ */ (0, X.jsx)(Zi, {
			dataKey: t,
			colorsCount: r
		})
	});
}, $i = ({ id: e, dataKey: t, config: n }) => {
	let r = mt(n[t] ?? {});
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${e}-radar-stroke-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: /* @__PURE__ */ (0, X.jsx)(Zi, {
			dataKey: t,
			colorsCount: r
		})
	});
}, ea = ({ id: e, dataKey: t, config: n }) => {
	let r = mt(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
	return /* @__PURE__ */ (0, X.jsx)("radialGradient", {
		id: `${e}-radar-fill-${t}`,
		cx: "50%",
		cy: "50%",
		r: "50%",
		children: /* @__PURE__ */ (0, X.jsx)(Zi, {
			dataKey: t,
			colorsCount: r,
			opacities: i
		})
	});
}, ta = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, X.jsxs)("filter", {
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
}), na = (e) => [
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
].slice(0, e).map((e) => ({
	skill: e,
	[Gi]: 30 + Math.random() * 70
}));
function ra(e, t = Ui) {
	let [n, r] = (0, W.useState)(0);
	return (0, W.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
		}, Wi);
		return () => clearInterval(t);
	}, [e]), (0, W.useMemo)(() => na(t), [t, n]);
}
var ia = () => /* @__PURE__ */ (0, X.jsx)(Oi, {
	dataKey: Gi,
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
	animationDuration: Wi,
	animationEasing: "ease-in-out"
});
Z.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = Hi, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = qi(), d = (0, W.useId)().replace(/:/g, "");
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
	}, m = t === "filled", { dot: h, activeDot: g } = Xi(a, d, e, p.dot);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Oi, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Vi,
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
		/* @__PURE__ */ (0, X.jsx)(Qi, {
			id: d,
			dataKey: e,
			config: s
		}),
		/* @__PURE__ */ (0, X.jsx)($i, {
			id: d,
			dataKey: e,
			config: s
		}),
		m && /* @__PURE__ */ (0, X.jsx)(ea, {
			id: d,
			dataKey: e,
			config: s
		}),
		r && /* @__PURE__ */ (0, X.jsx)(ta, {
			id: d,
			dataKey: e
		})
	] })] });
}, Z.Dot = Ji, Z.ActiveDot = Yi, Z.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, X.jsx)(gr, {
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
	let { isLoading: r } = qi();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(Un, {
		tick: e,
		tickLine: t,
		...n
	});
}, Z.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
	let { isLoading: i } = qi();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(zr, {
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = qi();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(x, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, X.jsx)(S, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = qi();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(v, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, X.jsx)(y, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			variant: e
		})
	});
};
// src/react/taste/charts.tsx
function aa(e) {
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
var oa = [
	"stroke-chart-1",
	"stroke-chart-2",
	"stroke-chart-3",
	"stroke-chart-4",
	"stroke-chart-5",
	"stroke-chart-6"
], sa = [
	"fill-chart-1",
	"fill-chart-2",
	"fill-chart-3",
	"fill-chart-4",
	"fill-chart-5",
	"fill-chart-6"
], ca = { value: {
	label: H("manage:tasteCharts.tagOccurrences"),
	colors: gn(f[3])
} }, la = [
	"min-h-24",
	"min-h-24",
	"min-h-24",
	"min-h-32",
	"min-h-40",
	"min-h-48",
	"min-h-52",
	"min-h-60",
	"min-h-64"
], ua = 26, da = { radius: ca.value }, fa = (e, t) => Math.sqrt(e / t);
function pa({ rows: e, label: t }) {
	let n = Bt(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
		radius: fa(e.value, r)
	}));
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "img",
		"aria-label": H("manage:tasteCharts.radarSummary", {
			label: t,
			items: jt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, X.jsxs)(Z, {
			data: i,
			config: da,
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, X.jsx)(Z.PolarGrid, {}),
				/* @__PURE__ */ (0, X.jsx)(Z.PolarAngleAxis, {
					dataKey: "name",
					tick: /* @__PURE__ */ (0, X.jsx)(aa, {})
				}),
				/* @__PURE__ */ (0, X.jsx)(Z.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, X.jsx)(Z.Radar, { dataKey: "radius" }),
				/* @__PURE__ */ (0, X.jsx)(b, { valueKey: "value" })
			]
		})
	});
}
function ma({ rows: e, label: t }) {
	let n = _n(e, 8);
	return n.length ? /* @__PURE__ */ (0, X.jsx)("section", {
		"aria-label": t,
		className: `flex grow flex-col ${la[n.length]}`,
		children: /* @__PURE__ */ (0, X.jsxs)(O, {
			data: n,
			config: ca,
			layout: "horizontal",
			barRadius: 4,
			chartProps: {
				maxBarSize: ua,
				margin: {
					top: 5,
					right: 56,
					bottom: 5,
					left: 5
				}
			},
			className: "aspect-auto text-text-secondary",
			children: [
				/* @__PURE__ */ (0, X.jsx)(O.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, X.jsx)(m, { along: "y" }),
					width: Xe(n.map((e) => e.name))
				}),
				/* @__PURE__ */ (0, X.jsx)(O.XAxis, {
					hide: !0,
					domain: Vn
				}),
				/* @__PURE__ */ (0, X.jsx)(O.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: Gn("right")
					}
				}),
				/* @__PURE__ */ (0, X.jsx)(b, {})
			]
		})
	}) : null;
}
function ha({ flows: e }) {
	let [t, n] = (0, W.useState)(null), r = st(e);
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: d,
		children: [
			/* @__PURE__ */ (0, X.jsx)(_, {
				title: H("manage:tasteCharts.creatorLeadSources"),
				figure: (t ? t.value : r.total).toLocaleString(),
				note: t ? t.label : H("manage:tasteCharts.leadsUnit", { count: r.total })
			}),
			/* @__PURE__ */ (0, X.jsx)("ol", {
				"aria-label": H("manage:tasteCharts.sitesAndCreatorLeads"),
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
					viewBox: `0 0 ${A.width} ${r.height}`,
					fill: "none",
					role: "img",
					"aria-label": H("manage:tasteCharts.sitesAndCreatorLeads"),
					className: "block h-auto w-full",
					onPointerLeave: () => n(null),
					children: [/* @__PURE__ */ (0, X.jsx)("g", { children: r.links.map((e) => /* @__PURE__ */ (0, X.jsx)("path", {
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
						className: R("outline-none transition-opacity", oa[e.color]),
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
						children: [/* @__PURE__ */ (0, X.jsx)("rect", {
							x: e.x,
							y: e.y,
							width: 10,
							height: e.height,
							rx: 5,
							className: e.side === "source" ? sa[e.color] : "fill-text-secondary"
						}), /* @__PURE__ */ (0, X.jsxs)("text", {
							x: k[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
							children: [ct(e.name), /* @__PURE__ */ (0, X.jsx)("tspan", {
								x: k[e.side],
								dy: 15,
								children: e.side === "source" ? e.value.toLocaleString() : `${e.share.toFixed(1)}%`
							})]
						})]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, X.jsxs)("footer", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary max-sm:hidden",
				children: [/* @__PURE__ */ (0, X.jsx)("span", { children: H("manage:tasteCharts.sourceSites") }), /* @__PURE__ */ (0, X.jsx)("span", { children: H("manage:tasteCharts.creatorsLeadShare") })]
			})
		]
	});
}
// src/react/taste/browser-sources.tsx
var ga = Ye({
	variant: "raised",
	radius: "tile",
	padding: "tile",
	className: "flex items-center gap-3"
});
function _a({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, W.useState)(!1), [o, s] = (0, W.useState)(""), [c, u] = (0, W.useState)(""), d = kn({
		mutationFn: (e) => $e(e, n),
		onSuccess: (e) => {
			Rt.setQueryData(dn(n), e.dashboard), a(!1), s(""), u("");
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: Ye({ className: "flex flex-col gap-4" }),
		"aria-label": H("manage:tasteSources.dataSources"),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, X.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: H("manage:tasteSources.dataSources")
				}), /* @__PURE__ */ (0, X.jsx)(l, {
					variant: "secondary",
					onClick: () => a(!0),
					disabled: i,
					children: H("manage:tasteSources.addBrowser")
				})]
			}),
			d.error ? /* @__PURE__ */ (0, X.jsx)(P, {
				tone: "error",
				children: z(d.error)
			}) : null,
			i ? /* @__PURE__ */ (0, X.jsxs)("form", {
				className: "flex flex-col gap-3",
				onSubmit: (e) => {
					e.preventDefault(), d.isPending || d.mutate({
						operation: "add",
						name: o,
						path: c
					});
				},
				children: [
					/* @__PURE__ */ (0, X.jsx)(M, {
						label: H("manage:tasteSources.browserName"),
						value: o,
						onChange: s,
						maxLength: 80,
						isRequired: !0,
						isDisabled: d.isPending
					}),
					/* @__PURE__ */ (0, X.jsx)(M, {
						label: H("manage:tasteSources.profilePath"),
						value: c,
						onChange: u,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: d.isPending,
						hint: H("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, X.jsx)(l, {
							variant: "ghost",
							disabled: d.isPending,
							onClick: () => {
								a(!1), d.reset();
							},
							children: H("manage:shared.cancel")
						}), /* @__PURE__ */ (0, X.jsx)(l, {
							type: "submit",
							variant: "secondary",
							disabled: !o.trim() || !c.trim(),
							...F(d.isPending),
							children: H("manage:shared.add")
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
						className: ga,
						children: [
							/* @__PURE__ */ (0, X.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, X.jsx)($n, { name: e.name })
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
										children: e.enabled ? e.available ? H("manage:tasteSources.profileCount", { count: e.profiles }) : H("manage:tasteSources.profileUnavailable") : H("manage:tasteSources.readingStopped")
									}),
									n.length ? /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: [
											H("manage:tasteSources.historyCount", { count: r }),
											" · ",
											H("manage:tasteSources.bookmarkCount", { count: i })
										]
									}) : null
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("span", {
								className: "flex shrink-0 gap-1",
								children: [/* @__PURE__ */ (0, X.jsx)(l, {
									variant: "secondary",
									size: "small",
									...F(d.isPending),
									iconOnly: !0,
									leadingIcon: e.enabled ? pe : j,
									"aria-label": `${e.enabled ? H("manage:tasteSources.stopReading") : H("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
										e.enabled ? et({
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
								}), /* @__PURE__ */ (0, X.jsx)(l, {
									variant: "secondary",
									size: "small",
									iconOnly: !0,
									leadingIcon: E,
									...F(d.isPending),
									"aria-label": H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										et({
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
var va = 10, ya = R(le, ue, "text-body-2-medium"), ba = Ye({ className: "flex flex-col gap-4" }), xa = Ye({
	variant: "raised",
	radius: "tile",
	padding: "tile"
}), Sa = H("manage:taste.readHistoryTooltip"), Ca = H("manage:taste.noSourceHint"), wa = H("manage:taste.noLeadHint"), Ta = H("manage:taste.noCategoryHint"), Ea = H("manage:taste.gapHint"), Da = H("manage:taste.noBrowserTagHint"), Oa = H("manage:taste.noBrowserCreatorHint"), ka = H("manage:taste.noDomainHint"), Aa = H("manage:taste.noPeachTagHint"), ja = H("manage:taste.noPeachCreatorHint"), Ma = H("manage:taste.noPeachActressHint"), Na = H("manage:taste.guideLocal"), Pa = H("manage:taste.guideRemote"), Fa = H("manage:taste.guideRefresh"), Ia = H("manage:taste.removeSourceBody"), La = "peach-taste-guide-dismissed", Ra = "\0", za = (e, t) => {
	let [n = "", r = ""] = e.split(Ra);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		n,
		t,
		r
	] });
}, Ba = (0, W.createContext)(/* @__PURE__ */ (0, X.jsx)(u, {
	size: "small",
	href: "/",
	children: H("manage:shared.browseCollection")
}));
function Va() {
	return (0, W.useContext)(Ba);
}
function Q({ icon: e, term: t, figure: n, detail: r, accent: i, onOpen: a }) {
	let o = /* @__PURE__ */ (0, X.jsx)(zn, {
		icon: e,
		label: t,
		figure: n,
		accent: i,
		meta: r
	});
	return a ? /* @__PURE__ */ (0, X.jsx)(Oe, {
		onPress: a,
		children: o
	}) : o;
}
var Ha = "scroll-mt-20 outline-none";
function $(e) {
	let t = document.getElementById(e);
	if (!t) return;
	let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t.scrollIntoView({
		behavior: n ? "auto" : "smooth",
		block: "start"
	}), t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 });
}
function Ua(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(H("shell:format.listSeparator"));
}
function Wa({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [at(e).toUpperCase(), /* @__PURE__ */ (0, X.jsx)(ae, {
			src: nn({ domain: t }),
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
function Ga({ html: e }) {
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: R("relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary", oe),
		dangerouslySetInnerHTML: { __html: e }
	});
}
function Ka({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, X.jsx)(ne, {
		size: "compact",
		icon: Lt,
		title: H("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, X.jsx)(Va, {}),
		children: r
	});
	let a = Ht(e);
	return /* @__PURE__ */ (0, X.jsx)(Hn, {
		previewCount: va,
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
				n === "domain" ? /* @__PURE__ */ (0, X.jsx)(Wa, {
					name: e.name,
					domain: e.name
				}) : null,
				n === "creator" && !e.entity_id && !e.has_avatar && s ? /* @__PURE__ */ (0, X.jsx)(Wa, {
					name: e.name,
					domain: s
				}) : null,
				n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !s) ? /* @__PURE__ */ (0, X.jsx)(Ga, { html: qe(e.name, e.entity_id ? {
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
					className: R(l, "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"),
					children: c
				}) : /* @__PURE__ */ (0, X.jsx)("div", {
					className: l,
					children: c
				})
			}, `${e.name}:${r}`);
		})
	});
}
function qa({ label: e, panels: t, onSignal: a, id: o, selected: s, onSelect: c }) {
	return /* @__PURE__ */ (0, X.jsxs)(i, {
		id: o,
		selectedKey: s,
		onSelectionChange: c ? (e) => c(String(e)) : void 0,
		className: R(Ye({ padding: "none" }), "flex flex-col", o && Ha),
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, X.jsx)(Se, {
				"aria-label": e,
				className: be,
				children: t.map((e) => /* @__PURE__ */ (0, X.jsx)(r, {
					id: e.id,
					className: ye,
					children: e.name
				}, e.id))
			})
		}), t.map((e) => /* @__PURE__ */ (0, X.jsx)(n, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
			children: /* @__PURE__ */ (0, X.jsx)(Ka, {
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
function Ja({ data: e, onSignal: n, navigate: r }) {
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
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: ba,
		"aria-label": H("manage:taste.summary"),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, X.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: H("manage:taste.summary")
					}),
					/* @__PURE__ */ (0, X.jsx)("p", {
						className: "max-w-prose text-title-2-regular wrap-anywhere text-text-primary",
						children: I(i, "headline")
					}),
					/* @__PURE__ */ (0, X.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, X.jsx)("i", {
							"aria-hidden": !0,
							className: R("size-2 shrink-0 rounded-full", a.level === "high" ? "bg-status-lime-text" : a.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary")
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: I(a, "label") || H("manage:taste.stillLearning")
						})]
					})
				]
			}),
			i.points?.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
				children: i.points.map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
					className: R(xa, "flex flex-col gap-1"),
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: I(e, "label")
					}), e.items?.length ? /* @__PURE__ */ (0, X.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": I(e, "label"),
						children: e.items.map((e) => /* @__PURE__ */ (0, X.jsx)("li", {
							className: "min-w-0",
							children: /* @__PURE__ */ (0, X.jsxs)(t, {
								"data-media-tag": "",
								"data-tag": e.name,
								"aria-label": H("manage:taste.openPreferredTag", {
									tag: e.name,
									count: e.count
								}),
								onPress: () => n("tag", e.name),
								children: [e.name, /* @__PURE__ */ (0, X.jsx)("span", {
									className: "ms-1 tabular-nums opacity-60",
									children: e.count.toLocaleString()
								})]
							})
						}, e.name))
					}) : /* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-body-2-regular break-words text-text-primary",
						children: I(e, "text")
					})]
				}, e.label))
			}) : null,
			o.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "flex flex-col gap-2",
				children: o.map((e) => /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					onClick: e.act,
					className: R(xa, "flex w-full cursor-pointer items-center gap-3 text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"),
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
				title: H("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, X.jsx)(u, {
					size: "small",
					href: "/",
					children: H("manage:shared.browseCollection")
				}),
				children: wa
			})
		]
	});
}
function Ya({ onboarding: e, done: t }) {
	let [n, r] = (0, W.useState)(() => {
		try {
			return localStorage.getItem(La) === "1";
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, X.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
		children: /* @__PURE__ */ (0, X.jsxs)(D, {
			trailing: !0,
			summary: H("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Na
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Pa
				}),
				/* @__PURE__ */ (0, X.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, X.jsx)("li", { children: za(H("manage:taste.guideChrome", { link: Ra }), /* @__PURE__ */ (0, X.jsxs)("a", {
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["Google Takeout", /* @__PURE__ */ (0, X.jsx)(Le, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, X.jsx)("li", { children: za(H("manage:taste.guideOther", { link: Ra }), /* @__PURE__ */ (0, X.jsxs)("a", {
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
					children: Fa
				}),
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, X.jsx)(l, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
								localStorage.setItem(La, "1");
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
function Xa({ busy: t, onRefresh: n, onImport: r, onImportBookmarks: i }) {
	let o = (0, W.useRef)(null), [s, c] = (0, W.useState)(!1), u = (e) => {
		c(!1), e();
	};
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("span", {
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
		children: [/* @__PURE__ */ (0, X.jsxs)(Fe, { children: [/* @__PURE__ */ (0, X.jsx)(a, { children: /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			leadingIcon: te,
			onClick: n,
			...F(t),
			children: H("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, X.jsx)(Pe, {
			size: "md",
			children: Sa
		})] }), /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			ref: o,
			iconOnly: !0,
			leadingIcon: nt,
			"aria-label": H("manage:taste.moreHistoryOptions"),
			"aria-haspopup": "dialog",
			"aria-expanded": s,
			...F(t),
			onClick: () => {
				t || c(!0);
			}
		})]
	}), /* @__PURE__ */ (0, X.jsx)(e, {
		triggerRef: o,
		isOpen: s,
		onOpenChange: c,
		placement: "bottom end",
		offset: 4,
		className: de,
		children: /* @__PURE__ */ (0, X.jsxs)(fe, {
			"aria-label": H("manage:taste.moreHistoryOptions"),
			className: "flex w-52 flex-col gap-1 outline-none",
			children: [
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: ya,
					onClick: () => u(n),
					children: [/* @__PURE__ */ (0, X.jsx)(te, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), H("manage:taste.readBrowserHistory")]
				}),
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: ya,
					onClick: () => u(r),
					children: [/* @__PURE__ */ (0, X.jsx)(ve, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), H("manage:taste.importHistoryFile")]
				}),
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: ya,
					onClick: () => u(i),
					children: [/* @__PURE__ */ (0, X.jsx)(ut, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), H("manage:taste.importBookmarksFile")]
				})
			]
		})
	})] });
}
function Za({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = kn({
		mutationFn: (e) => Wt(e, n),
		onSuccess: (e) => {
			Rt.setQueryData(dn(n), e.dashboard), r(H("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)(_a, {
		browsers: t,
		sources: e,
		range: n,
		children: [a.error ? /* @__PURE__ */ (0, X.jsx)("div", {
			className: "sm:col-span-2",
			children: /* @__PURE__ */ (0, X.jsx)(P, {
				tone: "error",
				children: z(a.error)
			})
		}) : null, e.length ? /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: e.filter((e) => !t.some((t) => t.source_keys?.includes(e.source_key))).map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
			"data-taste-source": "import",
			className: ga,
			children: [
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, X.jsx)(ve, {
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
						children: H(e.bookmarks ? "manage:taste.importedBookmarks" : "manage:taste.importedHistory", {
							host: e.host,
							count: Number(e.visits || e.bookmarks || 0)
						})
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)(l, {
					variant: "secondary",
					size: "small",
					"aria-label": H("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
					leadingIcon: E,
					...F(a.isPending),
					onClick: () => {
						a.isPending || et({
							title: H("manage:taste.removeSource"),
							body: Ia,
							confirmLabel: H("manage:taste.removeSource"),
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, X.jsx)(ne, {
			size: "compact",
			icon: Be,
			title: H("manage:taste.noSourcesTitle"),
			actions: i,
			children: Ca
		})]
	});
}
function Qa(e) {
	let { onSignal: t, navigate: a, toast: o, onboarding: c } = e, [d, f] = (0, W.useState)("all"), [p, m] = (0, W.useState)("browser"), [h, g] = (0, W.useState)("tags"), _ = (0, W.useRef)(null), v = (0, W.useRef)(null), y = jn({
		queryKey: dn(d),
		queryFn: ({ signal: e }) => rt(d, e),
		placeholderData: Mt,
		refetchInterval: pn
	}), { job: b, running: x, outcome: S, start: C } = Sn({
		queryKey: ke,
		queryFn: ({ signal: e }) => it(e),
		start: () => an(d),
		taskKey: Ae,
		onFinish: (e) => {
			e.status !== "failed" && (Rt.invalidateQueries({ queryKey: ["taste"] }), o(e.warnings?.length ? H("manage:taste.partialHistory") : H("manage:taste.analysisUpdated")));
		}
	}), w = kn({
		mutationFn: (e) => rt(e, void 0, !0),
		onSuccess: (e, t) => {
			Rt.setQueryData(dn(t), e);
		}
	}), [T, E] = (0, W.useState)(null), D = kn({
		mutationFn: (e) => wt(e, E),
		onSuccess: (e) => {
			Rt.setQueryData(dn("all"), e.dashboard), f("all"), o(H("manage:taste.dataImported"));
		}
	}), ee = (e) => {
		D.isPending || (D.reset(), E(null), D.mutate(e));
	}, te = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && ee(t);
	}, O = () => {
		x || C.isPending || (C.reset(), C.mutate());
	}, k = y.data;
	if (y.isPending) return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "status",
		"aria-label": H("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: mn() }
	});
	if (!k) return /* @__PURE__ */ (0, X.jsx)(Yn, { children: /* @__PURE__ */ (0, X.jsx)(P, {
		tone: "error",
		title: H("manage:taste.loadFailedTitle"),
		children: y.error ? z(y.error) : H("manage:taste.loadFailedBody")
	}) });
	let A = k.summary || {}, ie = k.coverage || {}, j = k.rankings || {}, ae = k.storage || {}, M = ln(j.browser_categories || []), oe = Bt(M).length > 0, se = k.gaps || [], N = ie.tagged || 0, ce = ie.identified || 0, le = C.error ? z(C.error) : D.error ? z(D.error) : w.error ? z(w.error) : S?.status === "failed" ? At(S, "error") || H("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			...F(x || C.isPending || D.isPending),
			onClick: O,
			children: H("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			...F(D.isPending),
			onClick: () => _.current?.click(),
			children: H("manage:taste.importHistoryFile")
		})]
	});
	return /* @__PURE__ */ (0, X.jsx)(Yn, { children: /* @__PURE__ */ (0, X.jsxs)(Ba, {
		value: d === "all" ? p === "peach" ? /* @__PURE__ */ (0, X.jsx)(u, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: H("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: H("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, X.jsxs)(i, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, X.jsxs)(Se, {
							"aria-label": H("manage:taste.evidenceLabel"),
							className: be,
							children: [/* @__PURE__ */ (0, X.jsx)(r, {
								id: "peach",
								className: ye,
								children: H("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, X.jsx)(r, {
								id: "browser",
								className: ye,
								children: H("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, X.jsx)(Ce, {
								"aria-label": H("manage:taste.rangeLabel"),
								selectedKey: d,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: je.map(([e, t]) => /* @__PURE__ */ (0, X.jsx)(we, {
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, X.jsxs)(re, {
								label: H("manage:taste.importHistoryFile"),
								disabled: D.isPending || x || C.isPending,
								compact: !0,
								onFile: ee,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Xa, {
										busy: x || C.isPending || D.isPending,
										onRefresh: O,
										onImport: () => _.current?.click(),
										onImportBookmarks: () => v.current?.click()
									}),
									/* @__PURE__ */ (0, X.jsx)("input", {
										ref: _,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										onChange: te
									}),
									/* @__PURE__ */ (0, X.jsx)("input", {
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
					/* @__PURE__ */ (0, X.jsx)(Ya, {
						onboarding: c,
						done: !!(A.history_sources || k.updated_at)
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
							x ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: Ue("taste-refresh"),
								label: At(b, "message") || H("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: "gather",
								label: H("manage:taste.importing")
							}) : /* @__PURE__ */ (0, X.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
								children: /* @__PURE__ */ (0, X.jsx)(Ie, {
									reading: T,
									label: /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, X.jsx)(s, { kind: "linear-dots" }), H("manage:taste.uploading")]
									})
								})
							})),
							!y.isPlaceholderData && k.stale && k.error ? /* @__PURE__ */ (0, X.jsx)(P, {
								tone: "error",
								action: /* @__PURE__ */ (0, X.jsx)(l, {
									variant: "secondary",
									size: "small",
									...F(w.isPending),
									onClick: () => w.mutate(d),
									children: H("manage:shared.retryNow")
								}),
								children: H("manage:taste.updateFailedStale", {
									time: hn(k.computed_at),
									error: en(k.message_code ?? "", k.error, k.message_params)
								})
							}) : !y.isPlaceholderData && k.stale ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: Ue("taste-refresh"),
								label: H("manage:taste.updatingStale", { time: hn(k.computed_at) })
							}) : null,
							le ? /* @__PURE__ */ (0, X.jsx)(P, {
								tone: "error",
								children: le
							}) : null,
							S?.warnings?.length ? /* @__PURE__ */ (0, X.jsx)(P, {
								tone: "warning",
								children: tn(S.warnings, S.warning_codes, S.warning_params).join(H("shell:format.semicolonSeparator"))
							}) : null
						]
					}),
					y.isPlaceholderData ? /* @__PURE__ */ (0, X.jsx)(n, {
						id: p,
						children: /* @__PURE__ */ (0, X.jsx)("div", {
							role: "status",
							"aria-label": H("shell:spinner.loading"),
							"aria-busy": "true",
							className: xe,
							dangerouslySetInnerHTML: { __html: fn(p === "peach" ? "peach" : "browser") }
						})
					}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)(n, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: xe,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: vn,
										term: H("manage:tasteSkeleton.browsingHistory"),
										figure: Number(A.history_visits || 0).toLocaleString(),
										detail: St(A),
										onOpen: () => $("taste-browser-activity")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 1,
										icon: Nt,
										term: H("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Ua(M) || H("manage:taste.noTopDimension"),
										onOpen: () => $("taste-browser-profile")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 2,
										icon: Lt,
										term: H("manage:tasteSkeleton.browsingLeads"),
										figure: se.length.toLocaleString(),
										detail: Ua(se) || H("manage:taste.noBrowsingLeads"),
										onOpen: () => {
											g("gaps"), $("taste-browser-dimensions");
										}
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 3,
										icon: ut,
										term: H("manage:taste.bookmarks"),
										figure: Number(A.bookmarks || 0).toLocaleString(),
										detail: H("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: lt(ae.bytes || 0)
										}),
										onOpen: () => $("taste-sources")
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								id: "taste-browser-profile",
								className: R(oe ? `${ba} md:flex-row md:gap-6` : ba, Ha),
								"aria-label": H("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: oe ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: H("manage:taste.browsingProfile")
										}),
										oe ? /* @__PURE__ */ (0, X.jsx)(pa, {
											rows: M,
											label: H("manage:taste.topDimensions")
										}) : null,
										/* @__PURE__ */ (0, X.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: k.updated_at ? H("manage:taste.updatedAt", { date: cn(k.updated_at) }) : H("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, X.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
									children: M.length ? /* @__PURE__ */ (0, X.jsx)(ma, {
										rows: M,
										label: H("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, X.jsx)(ne, {
										size: "compact",
										icon: Lt,
										title: H("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, X.jsx)(Va, {}),
										children: Ta
									})
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)("div", {
								id: "taste-browser-activity",
								className: Ha,
								children: /* @__PURE__ */ (0, X.jsx)(Bn, {
									activity: k.activity,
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
							/* @__PURE__ */ (0, X.jsx)(ha, { flows: k.creator_flows }),
							/* @__PURE__ */ (0, X.jsx)(qa, {
								label: H("manage:taste.browserDimensions"),
								onSignal: t,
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
											empty: Da
										}
									},
									{
										id: "creators",
										name: H("manage:shared.creators"),
										props: {
											rows: j.browser_creators || [],
											kind: "creator",
											visual: "creator",
											empty: Oa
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
											empty: ka
										}
									},
									{
										id: "gaps",
										name: H("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: se,
											kind: "",
											visual: "none",
											empty: Ea
										}
									}
								]
							})
						]
					}), /* @__PURE__ */ (0, X.jsxs)(n, {
						id: "peach",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: xe,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: Re,
										term: H("manage:taste.watchedInPeach"),
										figure: Number(A.peach_items || 0).toLocaleString(),
										detail: un(A.peach_seconds || 0),
										onOpen: () => $("taste-peach-viewing")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 1,
										icon: He,
										term: H("manage:shared.like"),
										figure: Number(A.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 2,
										icon: Je,
										term: H("manage:taste.disliked"),
										figure: Number(A.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 3,
										icon: Nt,
										term: H("manage:taste.tagged"),
										figure: N.toLocaleString(),
										onOpen: () => $("taste-peach-viewing")
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								id: "taste-peach-viewing",
								className: R(`${ba} md:flex-row md:gap-6`, Ha),
								"aria-label": H("manage:taste.peachViewing"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-72 md:pr-6 md:pb-0",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: H("manage:taste.peachViewing")
										}),
										/* @__PURE__ */ (0, X.jsx)("b", {
											className: "text-display-4-medium tabular-nums text-text-primary",
											children: Number(A.peach_items || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-body-2-regular text-text-secondary",
											children: H("manage:taste.watchedOrRatedUnit", { count: Number(A.peach_items || 0) })
										})
									]
								}), /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex min-w-0 grow flex-col",
									children: [/* @__PURE__ */ (0, X.jsx)($a, {
										term: H("manage:taste.tagged"),
										value: N,
										rest: ie.untagged || 0
									}), /* @__PURE__ */ (0, X.jsx)($a, {
										term: H("manage:taste.identified"),
										value: ce,
										rest: ie.unidentified || 0
									})]
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)(qa, {
								label: H("manage:taste.peachDimensions"),
								onSignal: t,
								panels: [
									{
										id: "tags",
										name: H("manage:shared.tags"),
										props: {
											rows: j.peach_tags || [],
											kind: "tag",
											visual: "none",
											empty: Aa
										}
									},
									{
										id: "creators",
										name: H("manage:shared.creators"),
										props: {
											rows: j.peach_creators || [],
											kind: "creator",
											visual: "creator",
											empty: ja
										}
									},
									{
										id: "performers",
										name: H("manage:shared.actresses"),
										props: {
											rows: j.peach_performers || [],
											kind: "performer",
											visual: "entity",
											empty: Ma
										}
									}
								]
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, X.jsx)(Ja, {
				data: k,
				onSignal: t,
				navigate: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				id: "taste-sources",
				className: Ha,
				children: /* @__PURE__ */ (0, X.jsx)(Za, {
					sources: k.sources || [],
					browsers: k.browsers || [],
					window: d,
					toast: o,
					emptyActions: ue
				})
			})
		]
	}) });
}
function $a({ term: e, value: t, rest: n }) {
	let r = Math.max(t + n, 1);
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, X.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: e }), /* @__PURE__ */ (0, X.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [t.toLocaleString(), /* @__PURE__ */ (0, X.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: H("manage:taste.remainingCount", { count: n })
				})]
			})]
		}), /* @__PURE__ */ (0, X.jsx)(ge, {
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
export { La as TASTE_GUIDE_KEY, Qa as TastePage };

//# debugId=d58ccf7b-2754-4c4a-ba3c-e96296687bbe