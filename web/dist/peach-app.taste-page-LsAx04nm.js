(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "23100003-25dd-4955-9bba-23bdf688bd1d", e._sentryDebugIdIdentifier = "sentry-dbid-23100003-25dd-4955-9bba-23bdf688bd1d");
	} catch {}
})();
import { $542a13ca2fa5b484$export$5b6b19405a83ff9d as e, $7705c033048f6da7$export$353f5b6fc5456de1 as t, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as n, $b4f18e3395fe64d7$export$3e41faf802a29e71 as r, $b4f18e3395fe64d7$export$b2539bed5023c21c as i, $d1116acdf220c2da$export$35a3bebf7ef2d934 as a, ActivePoints as o, ActivityMotion as s, AnimatedItems as c, Button as l, ButtonLink as u, CHART_CARD as d, CHART_COLORS as f, CartesianLabelListContextProvider as p, ChartBackground as m, ChartContainer as h, ChartHead as g, ChartLegend as _, ChartLegendContent as v, ChartTip as y, ChartTooltip as b, ChartTooltipContent as x, DataLabelColorsContextProvider as S, DataLabelThemeContextProvider as C, DefaultZIndexes as w, DeleteIcon as T, Disclosure as E, Dots as D, E3 as ee, EmptyState as te, FLOW_LABEL_X as ne, FLOW_VIEWBOX as re, FileDropArea as ie, FillObjectDefinition as O, Gg as k, ImageWithFallback as A, Input as j, LEGACY_AVATAR_IMG as ae, LabelListFromLabelProp as M, Layer as N, LoadingIndicator as oe, MENU_ITEM as se, MENU_ITEM_INTERACTIVE as ce, MENU_POPOVER_SURFACE as le, MenuDialog as ue, Note as P, OV as de, PolarLabelContextProvider as fe, PolarLabelFromLabelProp as pe, Progress as me, RegisterGraphicalItemId as he, Rf as ge, SEGMENT as _e, SEGMENTED_TRACK as ve, STAT_STRIP as ye, SegmentedTabList as be, Select$1 as xe, SelectItem$1 as Se, SetPolarGraphicalItem as Ce, SetPolarLegendPayload as we, SetTooltipEntrySettings as Te, StatButton as Ee, TASTE_REFRESH_KEY as De, TASTE_REFRESH_TASK as Oe, TASTE_WINDOWS as ke, TaskProgress as Ae, Text as je, Tooltip as Me, TooltipTrigger as Ne, UploadProgress as Pe, Wt as Fe, Xt as Ie, ZIndexLayer as Le, _8 as Re, __toESM as ze, aB as Be, activityKind as Ve, adaptEventsOfChild as He, addRadiusAxis as Ue, arrayTooltipSearcher as We, avatarInner as Ge, busyProps as F, cB as Ke, cardClass as qe, clsx as I, cn as Je, codedText as L, configureTasteBrowser as Ye, confirmModal as Xe, createSelector as R, cx as z, defaultPolarRadiusAxisProps as Ze, errorMessage as B, f1 as Qe, fetchTaste as $e, fetchTasteJob as et, firstGrapheme as tt, fitLabel as nt, flowGraph as rt, flowLabel as it, fmtSize as at, g4 as ot, getAxisTypeBasedOnLayout as st, getBandSizeOfAxis as ct, getClassNameFromUnknown as lt, getColorsCount as ut, getDotSymbol as dt, getFillUrl as ft, getLegendPayloadDot as pt, getPercentValue as mt, getSeriesFillId as ht, getTooltipNameProp as gt, getValueByDataKey as _t, historySpan as vt, identity as yt, importTasteExport as bt, interpolate as xt, isArrayLike as St, isCategoricalAxis as Ct, isNullish as wt, iteratee as Tt, jobText as Et, joinList as Dt, keepPreviousData as Ot, mM as kt, matchAnimationItems as At, matchByIndex as jt, noop as Mt, polarToCartesian as V, pv as Nt, queryClient as Pt, r2 as Ft, radarRows as It, rankDetail as Lt, rankShares as Rt, removeRadiusAxis as zt, removeTasteSource as Bt, require_jsx_runtime as Vt, require_react as Ht, resolveDefaultProps as Ut, selectAngleAxis as Wt, selectAngleAxisRangeWithReversed as Gt, selectChartDataAndAlwaysIgnoreIndexes as Kt, selectChartLayout as qt, selectPolarViewBox as Jt, selectRadiusAxis as Yt, serverLabel as Xt, serverLabelList as Zt, siteMarkUrl as Qt, splitFill as $t, startTasteRefresh as en, svgPropertiesAndEvents as tn, svgPropertiesNoEvents as H, svgPropertiesNoEventsFromUnknown as nn, t as U, tasteDate as rn, tasteDimensions as an, tasteHours as on, tasteKey as sn, tasteMetricsSkeleton as cn, tasteRefetchInterval as ln, tasteSkeleton as un, tasteTime as dn, tone as fn, topScores as pn, uo as mn, useAnimationCallbacks as hn, useAnimationStartSnapshot as gn, useAppDispatch as _n, useAppSelector as W, useBackgroundJob as vn, useBackwardsCompatibleTheme as yn, useEffectiveDataKey as bn, useFillPaint as xn, useGraphicalItemIdentity as Sn, useGraphicalItemThemeFill as Cn, useIsPanorama as wn, useMutation as Tn, usePolarChartLayout as En, useQuery as Dn, useRechartsTheme as On, useSeriesDataLabelColors as kn, useSeriesLabelThemeResolver as An, useThemeFillObject as jn, useThemedActiveStyles as Mn, useUnthemedColors as Nn, withFillColor as Pn } from "./peach-app.js";
import { SnapshotStat as Fn } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ActivityHeat as In, BarList as Ln, PolarAngleAxis as Rn, Polygon as zn, selectPolarAngleAxisTicks as Bn, selectPolarAxisScale as Vn, selectPolarAxisTicks as Hn, shortCount as Un } from "./peach-app.bar-list-DoVpW998.js";
import { Page as Wn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Gn, defaultPolarChartProps as Kn, selectUnfilteredPolarItems as qn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as Jn } from "./peach-app.browser-icon-N9Od-bAf.js";
var Yn = R([(e, t) => Bn(e, "angleAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), Xn = R([(e, t) => Hn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), G = /* @__PURE__ */ ze(Ht()), Zn = [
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
function Qn(e, t) {
	if (e == null) return {};
	var n, r, i = $n(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function $n(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function K() {
	return K = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, K.apply(null, arguments);
}
function er(e, t) {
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
		t % 2 ? er(Object(n), !0).forEach(function(t) {
			tr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : er(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function tr(e, t, n) {
	return (t = nr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nr(e) {
	var t = rr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ir = (e, t, n, r) => {
	var i = "";
	return r.forEach((r, a) => {
		var o = V(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
}, ar = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.polarAngles, o = e.radialLines;
	if (!a || !a.length || !o) return null;
	var s = q({}, H(e));
	return /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid-angle" }, a.map((e) => {
		var a = V(t, n, r, e), o = V(t, n, i, e);
		return /*#__PURE__*/ G.createElement("line", K({ key: `line-${e}` }, s, {
			x1: a.x,
			y1: a.y,
			x2: o.x,
			y2: o.y
		}));
	}));
}, or = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = q({}, H(e));
	return /*#__PURE__*/ G.createElement("circle", K({}, i, {
		className: I("recharts-polar-grid-concentric-circle", e.className),
		cx: t,
		cy: n,
		r
	}));
}, sr = (e) => {
	var t = e.radius, n = q({}, H(e));
	return /*#__PURE__*/ G.createElement("path", K({}, n, {
		className: I("recharts-polar-grid-concentric-polygon", e.className),
		d: ir(t, e.cx, e.cy, e.polarAngles)
	}));
}, cr = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ G.createElement(or, K({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ G.createElement(sr, K({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ G.createElement(or, K({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ G.createElement(sr, K({ key: i }, e, {
			fill: "none",
			radius: t
		}));
	}));
}, lr = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, ur = {
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
	zIndex: w.grid
}, dr = (e) => {
	var t = q(q({}, e), {}, { fill: $t(e.fill).color }), n = yn((e) => Pn(e.grid), t, lr), r = jn((e) => e.grid), i = xn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = q(q(q({}, t), n), {}, { fill: i.paint }), o = Ut(a, ur), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = Qn(o, Zn), y = W(Jt), b = W((e) => Yn(e, l)), x = W((e) => Xn(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => mt(e, w)), E = q({
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
	return /*#__PURE__*/ G.createElement(Le, { zIndex: E.zIndex }, /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ G.createElement("defs", null, i.definition), /*#__PURE__*/ G.createElement(cr, K({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	})), /*#__PURE__*/ G.createElement(ar, K({
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
dr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function fr(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function pr(e, t = yt) {
	if (e == null) return;
	let n = fr(e);
	if (n.length === 0) return;
	let r = Tt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
function mr(e, t = yt) {
	if (e == null) return;
	let n = fr(e);
	if (n.length === 0) return;
	let r = Tt(t), i, a;
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
var hr = ["type"], gr = [
	"cx",
	"cy",
	"angle",
	"axisLine"
], _r = [
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
function vr() {
	return vr = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, vr.apply(null, arguments);
}
function yr(e, t) {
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
		t % 2 ? yr(Object(n), !0).forEach(function(t) {
			br(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function br(e, t, n) {
	return (t = xr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xr(e) {
	var t = Sr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Sr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Cr(e, t) {
	if (e == null) return {};
	var n, r, i = wr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function wr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Tr = "radiusAxis", Er = { stroke: "#ccc" };
function Dr(e) {
	var t = _n(), n = En(), r = (0, G.useMemo)(() => {
		var t = e.type, r = Cr(e, hr), i = st(n, "radiusAxis", t);
		if (i != null) return J(J({}, r), {}, { type: i });
	}, [e, n]);
	return (0, G.useEffect)(() => r == null ? Mt : (t(Ue(r)), () => {
		t(zt(r));
	}), [t, r]), null;
}
var Or = (e, t, n, r) => {
	var i = e.coordinate;
	return V(n, r, i, t);
}, kr = (e) => {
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
}, Ar = (e, t, n, r) => {
	var i = pr(r, (e) => e.coordinate || 0);
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
		innerRadius: mr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, jr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = Cr(e, gr), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = V(n, r, s[0], i), l = V(n, r, s[1], i), u = J(J(J({}, H(o)), {}, { fill: "none" }, H(a)), {}, {
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
	return /*#__PURE__*/ G.createElement("line", vr({ className: "recharts-polar-radius-axis-line" }, u));
}, Mr = (e, t, n) => /*#__PURE__*/ G.isValidElement(e) ? /*#__PURE__*/ G.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ G.createElement(je, vr({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Nr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = Cr(e, _r), s = kr(e.orientation), c = H(o), l = nn(a), u = t.map((t, o) => {
		var u = Or(t, e.angle, e.cx, e.cy), d = J(J(J(J({
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
		return /*#__PURE__*/ G.createElement(N, vr({
			className: I("recharts-polar-radius-axis-tick", lt(a)),
			key: `tick-${t.coordinate}`
		}, He(e, t, o)), Mr(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ G.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Pr = (e) => {
	var t = e.radiusAxisId, n = yn((e) => e.axis, {
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
	}, Er), r = W(Jt), i = W((e) => Vn(e, "radiusAxis", t)), a = W((e) => Hn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = J(J(J({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ G.createElement(Le, { zIndex: o.zIndex }, /*#__PURE__*/ G.createElement(N, { className: I("recharts-polar-radius-axis", Tr, o.className) }, c && jr(o, a), s && Nr(o, a), /*#__PURE__*/ G.createElement(fe, Ar(o.angle, o.cx, o.cy, a), /*#__PURE__*/ G.createElement(pe, { label: o.label }), o.children)));
};
function Fr(e) {
	var t = Ut(e, Ze);
	return /*#__PURE__*/ G.createElement(G.Fragment, null, /*#__PURE__*/ G.createElement(Dr, {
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
	}), /*#__PURE__*/ G.createElement(Pr, t));
}
Fr.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function Ir(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function Lr(e) {
	if (St(e) && e.length !== 0) return Ir(fr(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function Rr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function zr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Rr(Object(n), !0).forEach(function(t) {
			Br(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Rr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Br(e, t, n) {
	return (t = Vr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Vr(e) {
	var t = Hr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Hr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Ur = (e, t) => Vn(e, "radiusAxis", t), Wr = R([Ur], (e) => {
	if (e != null) return { scale: e };
}), Gr = R([Yt, Ur], (e, t) => {
	if (e != null && t != null) return zr(zr({}, e), {}, { scale: t });
}), Kr = (e, t, n, r) => Hn(e, "radiusAxis", t, r), qr = (e, t, n) => Wt(e, n), Jr = (e, t, n) => Vn(e, "angleAxis", n), Yr = R([qr, Jr], (e, t) => {
	if (e != null && t != null) return zr(zr({}, e), {}, { scale: t });
}), Xr = (e, t, n, r) => Hn(e, "angleAxis", n, r), Zr = R([
	qr,
	Jr,
	Jt,
	(e, t, n) => Gt(e, n)
], (e, t, n, r) => {
	if (n != null && t != null && r != null) return {
		scale: t,
		type: e.type,
		dataKey: e.dataKey,
		cx: n.cx,
		cy: n.cy,
		range: r
	};
}), Qr = (e, t, n, r, i) => i, $r = R([
	qt,
	Gr,
	Kr,
	Yr,
	Xr
], (e, t, n, r, i) => Ct(e, "radiusAxis") ? ct(t, n, !1) : ct(r, i, !1)), ei = R([qn, Qr], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), ti = R([
	Wr,
	Zr,
	Kt,
	ei,
	$r
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return hi({
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
}), ni = [
	"id",
	"dotFill",
	"unthemedColors"
], ri = [
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
function ii() {
	return ii = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ii.apply(null, arguments);
}
function ai(e, t) {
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
		t % 2 ? ai(Object(n), !0).forEach(function(t) {
			oi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ai(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function oi(e, t, n) {
	return (t = si(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function si(e) {
	var t = ci(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ci(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function li(e, t) {
	if (e == null) return {};
	var n, r, i = ui(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function ui(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function di(e, t) {
	return e && e !== "none" ? e : t;
}
var fi = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
		dot: pt(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: di(a, o),
		fill: n,
		value: gt(i, r),
		payload: e
	}];
}, pi = /*#__PURE__*/ G.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.tooltipType, c = e.id, l = {
		dataDefinedOnItem: void 0,
		getPosition: Mt,
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			nameKey: void 0,
			dataKey: t,
			name: gt(a, t),
			hide: o,
			type: s,
			color: di(n, i),
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ G.createElement(Te, { tooltipEntrySettings: l });
});
function mi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = li(n, ni), c = H(s);
	return /*#__PURE__*/ G.createElement(D, {
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: Y(Y({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
function hi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = _t(e, n.dataKey, r), u = _t(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Lr(u) : u, m = wt(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(Y(Y({}, V(o, s, m, f)), {}, {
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
			var n = e.value[0], r = wt(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(Y(Y({}, e), {}, { radius: r }, V(o, s, r, e.angle)));
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
function gi(e) {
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
	return /*#__PURE__*/ G.createElement(p, { value: t ? i : void 0 }, r);
}
function _i(e) {
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
	var s = r.fillObject, c = li(r, ri), l = s == null ? r.fill : ft(ht(r.id)), u = /*#__PURE__*/ G.isValidElement(i) ? /*#__PURE__*/ G.cloneElement(i, Y(Y({}, c), {}, {
		fill: l,
		points: t
	})) : typeof i == "function" ? i(Y(Y({}, c), {}, {
		fill: l,
		points: t
	})) : /*#__PURE__*/ G.createElement(zn, ii({}, tn(r), {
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
	return /*#__PURE__*/ G.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ G.createElement(mi, {
		props: r,
		points: t
	}));
}
var vi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [Y(Y({}, e.next), {}, {
	x: xt(e.prev.x, e.next.x, t),
	y: xt(e.prev.y, e.next.y, t)
})] : [Y(Y({}, e.next), {}, {
	x: xt(e.next.cx, e.next.x, t),
	y: xt(e.next.cy, e.next.y, t)
})]);
function yi(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, s = t.animationBegin, l = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = gn(t, r), g = h.startValue, _ = At(g ?? null, a, d), v = hn(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = En();
	return S == null ? null : /*#__PURE__*/ G.createElement(gi, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ G.createElement(c, {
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
		return h.syncStepValue(r, n), /*#__PURE__*/ G.createElement(_i, {
			points: e,
			baseLinePoints: r,
			props: t
		});
	}), /*#__PURE__*/ G.createElement(M, { label: t.label }), t.children);
}
function bi(e) {
	var t = (0, G.useRef)(void 0), n = (0, G.useRef)(void 0);
	return /*#__PURE__*/ G.createElement(yi, {
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
var xi = {
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: jt,
	animationInterpolateFn: vi,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
	zIndex: w.area
};
function Si(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
	var i = I("recharts-radar", n);
	return /*#__PURE__*/ G.createElement(Le, { zIndex: e.zIndex }, /*#__PURE__*/ G.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ G.createElement("defs", null, /*#__PURE__*/ G.createElement(O, {
		id: ht(e.id),
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ G.createElement(bi, e)), /*#__PURE__*/ G.createElement(o, {
		points: r,
		mainColor: di(e.stroke, e.fill),
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
function Ci(e) {
	var t = wn(), n = W((n) => ti(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ G.createElement(Si, ii({}, e, {
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
function wi(e) {
	var t = $t(e.fill), n = t.color, r = t.fillObject, i = Y(Y({}, e), {}, { fill: n }), a = On(), o = bn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? xi.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? xi.radiusAxisId
	}), s = Sn(o, i), c = Cn(o, i), l = r ?? c, u = An(s), d = yn(s, i, void 0), f = d?.strokeDasharray, p = Nn(i), m = Mn(s, i), h = Y(Y({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? dt(i.dot),
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
	}), g = Ut(h, xi), _ = i.fill ?? (a == null ? g.fill : di(g.stroke, d?.fill)), v = kn(di(g.stroke, g.fill));
	return /*#__PURE__*/ G.createElement(he, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ G.createElement(G.Fragment, null, /*#__PURE__*/ G.createElement(Ce, {
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
	}), /*#__PURE__*/ G.createElement(we, { legendPayload: fi(g, _, l) }), /*#__PURE__*/ G.createElement(pi, {
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
	}), /*#__PURE__*/ G.createElement(C, { value: u }, /*#__PURE__*/ G.createElement(S, { value: v }, /*#__PURE__*/ G.createElement(Ci, ii({}, g, {
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
wi.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Ti(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ei(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ti(Object(n), !0).forEach(function(t) {
			Di(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ti(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Di(e, t, n) {
	return (t = Oi(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Oi(e) {
	var t = ki(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ki(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Ai = ["axis"], ji = Ei(Ei({}, Kn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Mi = /*#__PURE__*/ (0, G.forwardRef)((e, t) => {
	var n = Ut(e, ji);
	return /*#__PURE__*/ G.createElement(Gn, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Ai,
		tooltipPayloadSearcher: We,
		categoricalChartProps: n,
		ref: t
	});
}), X = Vt(), Ni = G.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = G.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, X.jsx)(Fi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		case "colored-border": return /* @__PURE__ */ (0, X.jsx)(Ii, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
		default: return /* @__PURE__ */ (0, X.jsx)(Pi, {
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
}), Pi = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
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
Pi.displayName = "DefaultDot";
var Fi = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Je(a, "text-background"),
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
Fi.displayName = "PrimaryBorderDot";
var Ii = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Je(a, "text-background"),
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
Ii.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Li = 1, Ri = .3, zi = 6, Bi = 1500, Vi = "value", Hi = (0, G.createContext)(null);
function Ui() {
	let e = (0, G.use)(Hi);
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function Z({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
	let u = (0, G.useId)().replace(/:/g, ""), [d, f] = (0, G.useState)(o), p = $i(c, l), g = (0, G.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), _ = (0, G.useMemo)(() => ({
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
	return /* @__PURE__ */ (0, X.jsx)(Hi, {
		value: _,
		children: /* @__PURE__ */ (0, X.jsxs)(h, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, X.jsx)(oe, { isLoading: c }), /* @__PURE__ */ (0, X.jsxs)(Mi, {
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
	return G.Children.forEach(e, (e) => {
		if ((0, G.isValidElement)(e)) {
			if (e.type === Wi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, X.jsx)(Ni, {
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
			if (e.type === Gi) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, X.jsx)(Ni, {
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
	let r = ut(n[t] ?? {});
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
	let r = ut(n[t] ?? {});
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
	let r = ut(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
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
	[Vi]: 30 + Math.random() * 70
}));
function $i(e, t = zi) {
	let [n, r] = (0, G.useState)(0);
	return (0, G.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
		}, Bi);
		return () => clearInterval(t);
	}, [e]), (0, G.useMemo)(() => Qi(t), [t, n]);
}
var ea = () => /* @__PURE__ */ (0, X.jsx)(wi, {
	dataKey: Vi,
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
	animationDuration: Bi,
	animationEasing: "ease-in-out"
});
Z.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = Ri, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = Ui(), d = (0, G.useId)().replace(/:/g, "");
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
	}, m = t === "filled", { dot: h, activeDot: g } = Ki(a, d, e, p.dot);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(wi, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Li,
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
}, Z.Dot = Wi, Z.ActiveDot = Gi, Z.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, X.jsx)(dr, {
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
	let { isLoading: r } = Ui();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(Rn, {
		tick: e,
		tickLine: t,
		...n
	});
}, Z.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
	let { isLoading: i } = Ui();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(Fr, {
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = Ui();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, X.jsx)(x, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = Ui();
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
	return /* @__PURE__ */ (0, X.jsxs)("g", { children: [/* @__PURE__ */ (0, X.jsx)("title", { children: o }), /* @__PURE__ */ (0, X.jsx)(je, {
		...a,
		x: t,
		textAnchor: r,
		fill: "currentColor",
		fontSize: 12,
		children: nt(o, c - 4)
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
], ia = { radius: { value: {
	label: U("manage:tasteCharts.tagOccurrences"),
	colors: fn(f[3])
} }.value }, aa = (e, t) => Math.sqrt(e / t);
function oa({ rows: e, label: t }) {
	let n = It(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
		radius: aa(e.value, r)
	}));
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "img",
		"aria-label": U("manage:tasteCharts.radarSummary", {
			label: t,
			items: Dt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, X.jsxs)(Z, {
			data: i,
			config: ia,
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, X.jsx)(Z.PolarGrid, {}),
				/* @__PURE__ */ (0, X.jsx)(Z.PolarAngleAxis, {
					dataKey: "name",
					tick: /* @__PURE__ */ (0, X.jsx)(ta, {})
				}),
				/* @__PURE__ */ (0, X.jsx)(Z.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, X.jsx)(Z.Radar, { dataKey: "radius" }),
				/* @__PURE__ */ (0, X.jsx)(y, { valueKey: "value" })
			]
		})
	});
}
function sa({ rows: e, label: t }) {
	let n = pn(e, 8);
	if (!n.length) return null;
	let r = Math.max(1, ...n.map((e) => e.value));
	return /* @__PURE__ */ (0, X.jsx)("section", {
		"aria-label": t,
		className: "flex grow flex-col justify-center",
		children: /* @__PURE__ */ (0, X.jsx)(Ln, {
			size: "compact",
			previewCount: 8,
			className: "flex flex-col gap-1",
			rows: n.map((e) => ({
				key: e.name,
				share: e.value / r * 100,
				name: e.name,
				value: Un(e.value)
			}))
		})
	});
}
function ca({ flows: e }) {
	let [t, n] = (0, G.useState)(null), r = rt(e);
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: d,
		children: [
			/* @__PURE__ */ (0, X.jsx)(g, {
				title: U("manage:tasteCharts.creatorLeadSources"),
				figure: (t ? t.value : r.total).toLocaleString(),
				note: t ? t.label : U("manage:tasteCharts.leadsUnit", { count: r.total })
			}),
			/* @__PURE__ */ (0, X.jsx)("ol", {
				"aria-label": U("manage:tasteCharts.sitesAndCreatorLeads"),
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
					"aria-label": U("manage:tasteCharts.sitesAndCreatorLeads"),
					className: "block h-auto w-full",
					onPointerLeave: () => n(null),
					children: [/* @__PURE__ */ (0, X.jsx)("g", { children: r.links.map((e) => /* @__PURE__ */ (0, X.jsx)("path", {
						d: e.d,
						strokeWidth: e.width,
						tabIndex: 0,
						role: "img",
						"aria-label": U("manage:tasteCharts.leadCount", {
							name: e.label,
							count: e.value
						}),
						fillOpacity: 0,
						strokeOpacity: a(e, e.label) ? .55 : .08,
						className: z("outline-none transition-opacity", na[e.color]),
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
						"aria-label": U("manage:tasteCharts.leadCount", {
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
							x: ne[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
							children: [it(e.name), /* @__PURE__ */ (0, X.jsx)("tspan", {
								x: ne[e.side],
								dy: 15,
								className: "fill-text-primary text-caption-1-medium tabular-nums",
								children: e.side === "source" ? e.value.toLocaleString() : `${e.value.toLocaleString()} · ${e.share.toFixed(1)}%`
							})]
						})]
					}, e.id)) })]
				})
			}),
			/* @__PURE__ */ (0, X.jsxs)("footer", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary max-sm:hidden",
				children: [/* @__PURE__ */ (0, X.jsx)("span", { children: U("manage:tasteCharts.sourceSites") }), /* @__PURE__ */ (0, X.jsx)("span", { children: U("manage:tasteCharts.creatorsLeadShare") })]
			})
		]
	});
}
// src/react/taste/browser-sources.tsx
var la = "flex min-w-0 items-center gap-3 rounded-xl bg-background-primary-default p-3";
function ua({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, G.useState)(!1), [o, s] = (0, G.useState)(""), [c, u] = (0, G.useState)(""), d = Tn({
		mutationFn: (e) => Ye(e, n),
		onSuccess: (e) => {
			Pt.setQueryData(sn(n), e.dashboard), a(!1), s(""), u("");
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: `${qe()} flex flex-col gap-4`,
		"aria-label": U("manage:tasteSources.dataSources"),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, X.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: U("manage:tasteSources.dataSources")
				}), /* @__PURE__ */ (0, X.jsx)(l, {
					variant: "secondary",
					onClick: () => a(!0),
					disabled: i,
					children: U("manage:tasteSources.addBrowser")
				})]
			}),
			d.error ? /* @__PURE__ */ (0, X.jsx)(P, {
				tone: "error",
				children: B(d.error)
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
					/* @__PURE__ */ (0, X.jsx)(j, {
						label: U("manage:tasteSources.browserName"),
						value: o,
						onChange: s,
						maxLength: 80,
						isRequired: !0,
						isDisabled: d.isPending
					}),
					/* @__PURE__ */ (0, X.jsx)(j, {
						label: U("manage:tasteSources.profilePath"),
						value: c,
						onChange: u,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: d.isPending,
						hint: U("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, X.jsx)(l, {
							variant: "ghost",
							disabled: d.isPending,
							onClick: () => {
								a(!1), d.reset();
							},
							children: U("manage:shared.cancel")
						}), /* @__PURE__ */ (0, X.jsx)(l, {
							type: "submit",
							variant: "secondary",
							disabled: !o.trim() || !c.trim(),
							...F(d.isPending),
							children: U("manage:shared.add")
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
						className: la,
						children: [
							/* @__PURE__ */ (0, X.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, X.jsx)(Jn, { name: e.name })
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
										children: e.enabled ? e.available ? U("manage:tasteSources.profileCount", { count: e.profiles }) : U("manage:tasteSources.profileUnavailable") : U("manage:tasteSources.readingStopped")
									}),
									n.length ? /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "text-caption-1-regular text-text-secondary",
										children: [
											U("manage:tasteSources.historyCount", { count: r }),
											" · ",
											U("manage:tasteSources.bookmarkCount", { count: i })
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
									leadingIcon: e.enabled ? de : k,
									"aria-label": `${e.enabled ? U("manage:tasteSources.stopReading") : U("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
										e.enabled ? Xe({
											title: U("manage:tasteSources.stopReadingTitle", { browser: e.name }),
											body: U("manage:tasteSources.stopReadingBody"),
											confirmLabel: U("manage:tasteSources.stopReading"),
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
									leadingIcon: T,
									...F(d.isPending),
									"aria-label": U("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										Xe({
											title: U("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: U("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: U("manage:tasteSources.deleteBrowser"),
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
var da = 10, fa = z(se, ce, "text-body-2-medium"), pa = `${qe()} flex flex-col gap-4`, ma = "rounded-xl bg-background-primary-default p-3", ha = U("manage:taste.readHistoryTooltip"), ga = U("manage:taste.noSourceHint"), _a = U("manage:taste.noLeadHint"), va = U("manage:taste.noCategoryHint"), ya = U("manage:taste.gapHint"), ba = U("manage:taste.noBrowserTagHint"), xa = U("manage:taste.noBrowserCreatorHint"), Sa = U("manage:taste.noDomainHint"), Ca = U("manage:taste.noPeachTagHint"), wa = U("manage:taste.noPeachCreatorHint"), Ta = U("manage:taste.noPeachActressHint"), Ea = U("manage:taste.guideLocal"), Da = U("manage:taste.guideRemote"), Oa = U("manage:taste.guideRefresh"), ka = U("manage:taste.removeSourceBody"), Aa = "peach-taste-guide-dismissed", ja = "\0", Ma = (e, t) => {
	let [n = "", r = ""] = e.split(ja);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		n,
		t,
		r
	] });
}, Na = (0, G.createContext)(/* @__PURE__ */ (0, X.jsx)(u, {
	size: "small",
	href: "/",
	children: U("manage:shared.browseCollection")
}));
function Pa() {
	return (0, G.useContext)(Na);
}
function Q({ icon: e, term: t, figure: n, detail: r, accent: i, onOpen: a }) {
	let o = /* @__PURE__ */ (0, X.jsx)(Fn, {
		icon: e,
		label: t,
		figure: n,
		accent: i,
		meta: r
	});
	return a ? /* @__PURE__ */ (0, X.jsx)(Ee, {
		onPress: a,
		children: o
	}) : o;
}
var Fa = "scroll-mt-20 outline-none";
function $(e) {
	let t = document.getElementById(e);
	if (!t) return;
	let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t.scrollIntoView({
		behavior: n ? "auto" : "smooth",
		block: "start"
	}), t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 });
}
function Ia(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(U("shell:format.listSeparator"));
}
function La({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [tt(e).toUpperCase(), /* @__PURE__ */ (0, X.jsx)(A, {
			src: Qt({ domain: t }),
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
function Ra({ html: e }) {
	return /* @__PURE__ */ (0, X.jsx)("span", {
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary ${ae}`,
		dangerouslySetInnerHTML: { __html: e }
	});
}
function za({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, X.jsx)(te, {
		size: "compact",
		icon: Nt,
		title: U("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, X.jsx)(Pa, {}),
		children: r
	});
	let a = Rt(e);
	return /* @__PURE__ */ (0, X.jsx)(Ln, {
		previewCount: da,
		ranked: !0,
		className: "inline-grid w-full gap-x-7 gap-y-2 sm:grid-cols-2",
		rows: e.map((e, r) => {
			let o = String(e.source_domain || "");
			return {
				key: `${e.name}:${r}`,
				share: a[r] ?? 0,
				name: e.name,
				detail: Lt(e),
				leading: /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
					n === "domain" ? /* @__PURE__ */ (0, X.jsx)(La, {
						name: e.name,
						domain: e.name
					}) : null,
					n === "creator" && !e.entity_id && !e.has_avatar && o ? /* @__PURE__ */ (0, X.jsx)(La, {
						name: e.name,
						domain: o
					}) : null,
					n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !o) ? /* @__PURE__ */ (0, X.jsx)(Ra, { html: Ge(e.name, e.entity_id ? {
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
function Ba({ label: e, panels: t, onSignal: a, id: o, selected: s, onSelect: c }) {
	return /* @__PURE__ */ (0, X.jsxs)(i, {
		id: o,
		selectedKey: s,
		onSelectionChange: c ? (e) => c(String(e)) : void 0,
		className: z(qe({ padding: "none" }), "flex flex-col", o && Fa),
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, X.jsx)(be, {
				"aria-label": e,
				className: ve,
				children: t.map((e) => /* @__PURE__ */ (0, X.jsx)(r, {
					id: e.id,
					className: _e,
					children: e.name
				}, e.id))
			})
		}), t.map((e) => /* @__PURE__ */ (0, X.jsx)(n, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
			children: /* @__PURE__ */ (0, X.jsx)(za, {
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
function Va({ data: e, onSignal: n, navigate: r }) {
	let i = e.analysis;
	if (!i?.headline) return null;
	let a = i.confidence || {}, o = [...(i.explore || []).map((e) => ({
		key: `tag:${e.tag}`,
		title: L(e, "title"),
		detail: L(e, "detail"),
		act: () => n("tag", e.tag)
	})), ...(i.next_steps || []).map((e) => ({
		key: `route:${e.route}`,
		title: L(e, "title"),
		detail: L(e, "detail"),
		act: () => r(e.route)
	}))];
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: pa,
		"aria-label": U("manage:taste.summary"),
		children: [
			/* @__PURE__ */ (0, X.jsxs)("header", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, X.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: U("manage:taste.summary")
					}),
					/* @__PURE__ */ (0, X.jsx)("p", {
						className: "max-w-prose text-title-2-regular wrap-anywhere text-text-primary",
						children: L(i, "headline")
					}),
					/* @__PURE__ */ (0, X.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, X.jsx)("i", {
							"aria-hidden": !0,
							className: `size-2 shrink-0 rounded-full ${a.level === "high" ? "bg-status-lime-text" : a.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary"}`
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: L(a, "label") || U("manage:taste.stillLearning")
						})]
					})
				]
			}),
			i.points?.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
				children: i.points.map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
					className: `flex min-w-0 flex-col gap-1 ${ma}`,
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: L(e, "label")
					}), e.items?.length ? /* @__PURE__ */ (0, X.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": L(e, "label"),
						children: e.items.map((e) => /* @__PURE__ */ (0, X.jsx)("li", {
							className: "min-w-0",
							children: /* @__PURE__ */ (0, X.jsxs)(t, {
								"data-media-tag": "",
								"data-tag": e.name,
								"aria-label": U("manage:taste.openPreferredTag", {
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
						children: L(e, "text")
					})]
				}, e.label))
			}) : null,
			o.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "flex flex-col gap-2",
				children: o.map((e) => /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					onClick: e.act,
					className: `flex w-full min-w-0 cursor-pointer items-center gap-3 ${ma} text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
					children: [/* @__PURE__ */ (0, X.jsxs)("span", {
						className: "flex min-w-0 grow flex-col gap-1",
						children: [/* @__PURE__ */ (0, X.jsx)("b", {
							className: "text-body-2-medium wrap-anywhere text-text-primary",
							children: e.title
						}), /* @__PURE__ */ (0, X.jsx)("small", {
							className: "text-caption-1-regular wrap-anywhere text-text-secondary",
							children: e.detail
						})]
					}), /* @__PURE__ */ (0, X.jsx)(Ft, {
						"aria-hidden": !0,
						className: "size-4 shrink-0 text-text-tertiary"
					})]
				}, e.key))
			}) : /* @__PURE__ */ (0, X.jsx)(te, {
				size: "compact",
				icon: Nt,
				title: U("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, X.jsx)(u, {
					size: "small",
					href: "/",
					children: U("manage:shared.browseCollection")
				}),
				children: _a
			})
		]
	});
}
function Ha({ onboarding: e, done: t }) {
	let [n, r] = (0, G.useState)(() => {
		try {
			return localStorage.getItem(Aa) === "1";
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, X.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
		children: /* @__PURE__ */ (0, X.jsxs)(E, {
			trailing: !0,
			summary: U("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Ea
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Da
				}),
				/* @__PURE__ */ (0, X.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, X.jsx)("li", { children: Ma(U("manage:taste.guideChrome", { link: ja }), /* @__PURE__ */ (0, X.jsxs)("a", {
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["Google Takeout", /* @__PURE__ */ (0, X.jsx)(Fe, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, X.jsx)("li", { children: Ma(U("manage:taste.guideOther", { link: ja }), /* @__PURE__ */ (0, X.jsxs)("a", {
						href: "https://github.com/purarue/browserexport",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
						children: ["browserexport", /* @__PURE__ */ (0, X.jsx)(Fe, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) })]
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Oa
				}),
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, X.jsx)(l, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
								localStorage.setItem(Aa, "1");
							} catch {}
							r(!0);
						},
						children: U("manage:shared.skip")
					})
				})
			]
		})
	});
}
function Ua({ busy: t, onRefresh: n, onImport: r, onImportBookmarks: i }) {
	let o = (0, G.useRef)(null), [s, c] = (0, G.useState)(!1), u = (e) => {
		c(!1), e();
	};
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("span", {
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
		children: [/* @__PURE__ */ (0, X.jsxs)(Ne, { children: [/* @__PURE__ */ (0, X.jsx)(a, { children: /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			leadingIcon: ee,
			onClick: n,
			...F(t),
			children: U("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, X.jsx)(Me, {
			size: "md",
			children: ha
		})] }), /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			ref: o,
			iconOnly: !0,
			leadingIcon: Qe,
			"aria-label": U("manage:taste.moreHistoryOptions"),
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
		className: le,
		children: /* @__PURE__ */ (0, X.jsxs)(ue, {
			"aria-label": U("manage:taste.moreHistoryOptions"),
			className: "flex w-52 flex-col gap-1 outline-none",
			children: [
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: fa,
					onClick: () => u(n),
					children: [/* @__PURE__ */ (0, X.jsx)(ee, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), U("manage:taste.readBrowserHistory")]
				}),
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: fa,
					onClick: () => u(r),
					children: [/* @__PURE__ */ (0, X.jsx)(ge, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), U("manage:taste.importHistoryFile")]
				}),
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: fa,
					onClick: () => u(i),
					children: [/* @__PURE__ */ (0, X.jsx)(ot, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), U("manage:taste.importBookmarksFile")]
				})
			]
		})
	})] });
}
function Wa({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = Tn({
		mutationFn: (e) => Bt(e, n),
		onSuccess: (e) => {
			Pt.setQueryData(sn(n), e.dashboard), r(U("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)(ua, {
		browsers: t,
		sources: e,
		range: n,
		children: [a.error ? /* @__PURE__ */ (0, X.jsx)("div", {
			className: "sm:col-span-2",
			children: /* @__PURE__ */ (0, X.jsx)(P, {
				tone: "error",
				children: B(a.error)
			})
		}) : null, e.length ? /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: e.filter((e) => !t.some((t) => t.source_keys?.includes(e.source_key))).map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
			"data-taste-source": "import",
			className: la,
			children: [
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, X.jsx)(ge, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, X.jsx)(Re, {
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
						children: U(e.bookmarks ? "manage:taste.importedBookmarks" : "manage:taste.importedHistory", {
							host: e.host,
							count: Number(e.visits || e.bookmarks || 0)
						})
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)(l, {
					variant: "secondary",
					size: "small",
					"aria-label": U("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
					leadingIcon: T,
					...F(a.isPending),
					onClick: () => {
						a.isPending || Xe({
							title: U("manage:taste.removeSource"),
							body: ka,
							confirmLabel: U("manage:taste.removeSource"),
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, X.jsx)(te, {
			size: "compact",
			icon: Re,
			title: U("manage:taste.noSourcesTitle"),
			actions: i,
			children: ga
		})]
	});
}
function Ga(e) {
	let { onSignal: t, navigate: a, toast: o, onboarding: c } = e, [d, f] = (0, G.useState)("all"), [p, m] = (0, G.useState)("browser"), [h, g] = (0, G.useState)("tags"), _ = (0, G.useRef)(null), v = (0, G.useRef)(null), y = Dn({
		queryKey: sn(d),
		queryFn: ({ signal: e }) => $e(d, e),
		placeholderData: Ot,
		refetchInterval: ln
	}), { job: b, running: x, outcome: S, start: C } = vn({
		queryKey: De,
		queryFn: ({ signal: e }) => et(e),
		start: () => en(d),
		taskKey: Oe,
		onFinish: (e) => {
			e.status !== "failed" && (Pt.invalidateQueries({ queryKey: ["taste"] }), o(e.warnings?.length ? U("manage:taste.partialHistory") : U("manage:taste.analysisUpdated")));
		}
	}), w = Tn({
		mutationFn: (e) => $e(e, void 0, !0),
		onSuccess: (e, t) => {
			Pt.setQueryData(sn(t), e);
		}
	}), [T, E] = (0, G.useState)(null), D = Tn({
		mutationFn: (e) => bt(e, E),
		onSuccess: (e) => {
			Pt.setQueryData(sn("all"), e.dashboard), f("all"), o(U("manage:taste.dataImported"));
		}
	}), ee = (e) => {
		D.isPending || (D.reset(), E(null), D.mutate(e));
	}, ne = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && ee(t);
	}, re = () => {
		x || C.isPending || (C.reset(), C.mutate());
	}, O = y.data;
	if (y.isPending) return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "status",
		"aria-label": U("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: un() }
	});
	if (!O) return /* @__PURE__ */ (0, X.jsx)(Wn, { children: /* @__PURE__ */ (0, X.jsx)(P, {
		tone: "error",
		title: U("manage:taste.loadFailedTitle"),
		children: y.error ? B(y.error) : U("manage:taste.loadFailedBody")
	}) });
	let k = O.summary || {}, A = O.coverage || {}, j = O.rankings || {}, ae = O.storage || {}, M = an(j.browser_categories || []), N = It(M).length > 0, oe = O.gaps || [], se = A.tagged || 0, ce = A.identified || 0, le = C.error ? B(C.error) : D.error ? B(D.error) : w.error ? B(w.error) : S?.status === "failed" ? Et(S, "error") || U("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			...F(x || C.isPending || D.isPending),
			onClick: re,
			children: U("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			...F(D.isPending),
			onClick: () => _.current?.click(),
			children: U("manage:taste.importHistoryFile")
		})]
	});
	return /* @__PURE__ */ (0, X.jsx)(Wn, { children: /* @__PURE__ */ (0, X.jsxs)(Na, {
		value: d === "all" ? p === "peach" ? /* @__PURE__ */ (0, X.jsx)(u, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: U("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, X.jsx)(l, {
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: U("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, X.jsxs)(i, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, X.jsxs)(be, {
							"aria-label": U("manage:taste.evidenceLabel"),
							className: ve,
							children: [/* @__PURE__ */ (0, X.jsx)(r, {
								id: "peach",
								className: _e,
								children: U("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, X.jsx)(r, {
								id: "browser",
								className: _e,
								children: U("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, X.jsx)(xe, {
								"aria-label": U("manage:taste.rangeLabel"),
								selectedKey: d,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: ke.map(([e, t]) => /* @__PURE__ */ (0, X.jsx)(Se, {
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, X.jsxs)(ie, {
								label: U("manage:taste.importHistoryFile"),
								disabled: D.isPending || x || C.isPending,
								compact: !0,
								onFile: ee,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Ua, {
										busy: x || C.isPending || D.isPending,
										onRefresh: re,
										onImport: () => _.current?.click(),
										onImportBookmarks: () => v.current?.click()
									}),
									/* @__PURE__ */ (0, X.jsx)("input", {
										ref: _,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										onChange: ne
									}),
									/* @__PURE__ */ (0, X.jsx)("input", {
										ref: v,
										type: "file",
										tabIndex: -1,
										"aria-hidden": !0,
										className: "hidden",
										"data-bookmark-import": !0,
										onChange: ne
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, X.jsx)(Ha, {
						onboarding: c,
						done: !!(k.history_sources || O.updated_at)
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
							x ? /* @__PURE__ */ (0, X.jsx)(Ae, {
								kind: Ve("taste-refresh"),
								label: Et(b, "message") || U("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, X.jsx)(Ae, {
								kind: "gather",
								label: U("manage:taste.importing")
							}) : /* @__PURE__ */ (0, X.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
								children: /* @__PURE__ */ (0, X.jsx)(Pe, {
									reading: T,
									label: /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, X.jsx)(s, { kind: "linear-dots" }), U("manage:taste.uploading")]
									})
								})
							})),
							!y.isPlaceholderData && O.stale && O.error ? /* @__PURE__ */ (0, X.jsx)(P, {
								tone: "error",
								action: /* @__PURE__ */ (0, X.jsx)(l, {
									variant: "secondary",
									size: "small",
									...F(w.isPending),
									onClick: () => w.mutate(d),
									children: U("manage:shared.retryNow")
								}),
								children: U("manage:taste.updateFailedStale", {
									time: dn(O.computed_at),
									error: Xt(O.message_code ?? "", O.error, O.message_params)
								})
							}) : !y.isPlaceholderData && O.stale ? /* @__PURE__ */ (0, X.jsx)(Ae, {
								kind: Ve("taste-refresh"),
								label: U("manage:taste.updatingStale", { time: dn(O.computed_at) })
							}) : null,
							le ? /* @__PURE__ */ (0, X.jsx)(P, {
								tone: "error",
								children: le
							}) : null,
							S?.warnings?.length ? /* @__PURE__ */ (0, X.jsx)(P, {
								tone: "warning",
								children: Zt(S.warnings, S.warning_codes, S.warning_params).join(U("shell:format.semicolonSeparator"))
							}) : null
						]
					}),
					y.isPlaceholderData ? /* @__PURE__ */ (0, X.jsx)(n, {
						id: p,
						children: /* @__PURE__ */ (0, X.jsx)("div", {
							role: "status",
							"aria-label": U("shell:spinner.loading"),
							"aria-busy": "true",
							className: ye,
							dangerouslySetInnerHTML: { __html: cn(p === "peach" ? "peach" : "browser") }
						})
					}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)(n, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
								className: ye,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: mn,
										term: U("manage:tasteSkeleton.browsingHistory"),
										figure: Number(k.history_visits || 0).toLocaleString(),
										detail: vt(k),
										onOpen: () => $("taste-browser-activity")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 1,
										icon: kt,
										term: U("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Ia(M) || U("manage:taste.noTopDimension"),
										onOpen: () => $("taste-browser-profile")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 2,
										icon: Nt,
										term: U("manage:tasteSkeleton.browsingLeads"),
										figure: oe.length.toLocaleString(),
										detail: Ia(oe) || U("manage:taste.noBrowsingLeads"),
										onOpen: () => {
											g("gaps"), $("taste-browser-dimensions");
										}
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 3,
										icon: ot,
										term: U("manage:taste.bookmarks"),
										figure: Number(k.bookmarks || 0).toLocaleString(),
										detail: U("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: at(ae.bytes || 0)
										}),
										onOpen: () => $("taste-sources")
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								id: "taste-browser-profile",
								className: z(N ? `${pa} md:flex-row md:gap-6` : pa, Fa),
								"aria-label": U("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: N ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: U("manage:taste.browsingProfile")
										}),
										N ? /* @__PURE__ */ (0, X.jsx)(oa, {
											rows: M,
											label: U("manage:taste.topDimensions")
										}) : null,
										/* @__PURE__ */ (0, X.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: O.updated_at ? U("manage:taste.updatedAt", { date: rn(O.updated_at) }) : U("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, X.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
									children: M.length ? /* @__PURE__ */ (0, X.jsx)(sa, {
										rows: M,
										label: U("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, X.jsx)(te, {
										size: "compact",
										icon: Nt,
										title: U("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, X.jsx)(Pa, {}),
										children: va
									})
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)("div", {
								id: "taste-browser-activity",
								className: Fa,
								children: /* @__PURE__ */ (0, X.jsx)(In, {
									activity: O.activity,
									title: U("manage:taste.browsingActivity"),
									dailyTitle: U("manage:taste.dailyActivity"),
									words: {
										unit: (e) => U("manage:taste.siteVisitsUnit", { count: e }),
										series: U("manage:taste.visitsSeries"),
										cell: (e) => U("manage:taste.visitsCell", { count: e })
									},
									tone: 4,
									empty: U("manage:taste.noVisitsHint")
								})
							}),
							/* @__PURE__ */ (0, X.jsx)(ca, { flows: O.creator_flows }),
							/* @__PURE__ */ (0, X.jsx)(Ba, {
								label: U("manage:taste.browserDimensions"),
								onSignal: t,
								id: "taste-browser-dimensions",
								selected: h,
								onSelect: g,
								panels: [
									{
										id: "tags",
										name: U("manage:shared.tags"),
										props: {
											rows: j.browser_tags || [],
											kind: "tag",
											visual: "none",
											empty: ba
										}
									},
									{
										id: "creators",
										name: U("manage:shared.creators"),
										props: {
											rows: j.browser_creators || [],
											kind: "creator",
											visual: "creator",
											empty: xa
										}
									},
									{
										id: "performers",
										name: U("manage:shared.actresses"),
										props: {
											rows: j.browser_performers || [],
											kind: "performer",
											visual: "entity",
											empty: U("manage:taste.noActressHistory")
										}
									},
									{
										id: "domains",
										name: U("manage:taste.topSites"),
										props: {
											rows: j.domains || [],
											kind: "",
											visual: "domain",
											empty: Sa
										}
									},
									{
										id: "gaps",
										name: U("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: oe,
											kind: "",
											visual: "none",
											empty: ya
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
								className: ye,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: Ie,
										term: U("manage:taste.watchedInPeach"),
										figure: Number(k.peach_items || 0).toLocaleString(),
										detail: on(k.peach_seconds || 0),
										onOpen: () => $("taste-peach-viewing")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 1,
										icon: Be,
										term: U("manage:shared.like"),
										figure: Number(k.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 2,
										icon: Ke,
										term: U("manage:taste.disliked"),
										figure: Number(k.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 3,
										icon: kt,
										term: U("manage:taste.tagged"),
										figure: se.toLocaleString(),
										onOpen: () => $("taste-peach-viewing")
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								id: "taste-peach-viewing",
								className: z(`${pa} md:flex-row md:gap-6`, Fa),
								"aria-label": U("manage:taste.peachViewing"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-72 md:pr-6 md:pb-0",
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: U("manage:taste.peachViewing")
										}),
										/* @__PURE__ */ (0, X.jsx)("b", {
											className: "text-display-4-medium tabular-nums text-text-primary",
											children: Number(k.peach_items || 0).toLocaleString()
										}),
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-body-2-regular text-text-secondary",
											children: U("manage:taste.watchedOrRatedUnit", { count: Number(k.peach_items || 0) })
										})
									]
								}), /* @__PURE__ */ (0, X.jsxs)("div", {
									className: "flex min-w-0 grow flex-col",
									children: [/* @__PURE__ */ (0, X.jsx)(Ka, {
										term: U("manage:taste.tagged"),
										value: se,
										rest: A.untagged || 0
									}), /* @__PURE__ */ (0, X.jsx)(Ka, {
										term: U("manage:taste.identified"),
										value: ce,
										rest: A.unidentified || 0
									})]
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)(Ba, {
								label: U("manage:taste.peachDimensions"),
								onSignal: t,
								panels: [
									{
										id: "tags",
										name: U("manage:shared.tags"),
										props: {
											rows: j.peach_tags || [],
											kind: "tag",
											visual: "none",
											empty: Ca
										}
									},
									{
										id: "creators",
										name: U("manage:shared.creators"),
										props: {
											rows: j.peach_creators || [],
											kind: "creator",
											visual: "creator",
											empty: wa
										}
									},
									{
										id: "performers",
										name: U("manage:shared.actresses"),
										props: {
											rows: j.peach_performers || [],
											kind: "performer",
											visual: "entity",
											empty: Ta
										}
									}
								]
							})
						]
					})] })
				]
			}),
			/* @__PURE__ */ (0, X.jsx)(Va, {
				data: O,
				onSignal: t,
				navigate: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				id: "taste-sources",
				className: Fa,
				children: /* @__PURE__ */ (0, X.jsx)(Wa, {
					sources: O.sources || [],
					browsers: O.browsers || [],
					window: d,
					toast: o,
					emptyActions: ue
				})
			})
		]
	}) });
}
function Ka({ term: e, value: t, rest: n }) {
	let r = Math.max(t + n, 1);
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, X.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: e }), /* @__PURE__ */ (0, X.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [t.toLocaleString(), /* @__PURE__ */ (0, X.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: U("manage:taste.remainingCount", { count: n })
				})]
			})]
		}), /* @__PURE__ */ (0, X.jsx)(me, {
			meter: !0,
			label: U("manage:shared.termProgress", {
				term: e,
				value: t.toLocaleString(),
				total: r.toLocaleString()
			}),
			value: t,
			max: r
		})]
	});
}
export { Aa as TASTE_GUIDE_KEY, Ga as TastePage };

//# debugId=23100003-25dd-4955-9bba-23bdf688bd1d