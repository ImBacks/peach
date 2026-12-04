(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "97063581-b798-42be-a8f1-9a7ce43af825", e._sentryDebugIdIdentifier = "sentry-dbid-97063581-b798-42be-a8f1-9a7ce43af825");
	} catch {}
})();
import { $b4f18e3395fe64d7$export$3d96ec278d3efce4 as e, $b4f18e3395fe64d7$export$3e41faf802a29e71 as t, $b4f18e3395fe64d7$export$b2539bed5023c21c as n, $b4f18e3395fe64d7$export$e51a686c67fdaa2d as r, AnimatedItems as i, BC as a, Breadcrumb as o, BreadcrumbItem as s, Button as c, ButtonLink as l, CHART_CARD as u, CHART_COLORS as d, COVERAGE_LABELS as f, Cell as p, ChartBackground as m, ChartContainer as h, ChartEmpty as g, ChartLegend as _, ChartLegendContent as v, ChartTip as y, ChartTooltip as b, ChartTooltipContent as x, DataLabelColorsContextProvider as S, DataLabelThemeContextProvider as C, DataTable as w, DefaultZIndexes as T, EmptyState as E, EntryFillDefinitions as ee, FillObjectDefinition as te, IndexSearch as D, LOC as ne, LabelListFromLabelProp as re, Layer as O, LinkButton as ie, ListCredits as ae, ListIdentity as oe, ListLibrary as se, ListPeople as ce, LoadingIndicator as le, MEDIA_SOURCE_ICONS as ue, NR as de, Note as fe, OpenDetailsIcon as pe, PolarLabelListContextProvider as me, Progress as k, QueryErrorNote as he, RegisterGraphicalItemId as ge, SEGMENT as _e, SEGMENTED_TRACK as ve, STATS_KEY as ye, STAT_STRIP as be, Sector as A, SegmentedTabList as xe, SetPolarGraphicalItem as Se, SetPolarLegendPayload as Ce, SetTooltipEntrySettings as we, Shape as Te, SourceMark as Ee, StatCard as De, StatusLabel as Oe, Xc as ke, Xt as Ae, ZIndexLayer as je, _8 as Me, __toESM as Ne, adaptEventsOfChild as Pe, appSettingsStore as Fe, arrayTooltipSearcher as Ie, bandRows as Le, busyProps as Re, cardClass as ze, clsx as j, codedText as Be, combineAllBarPositions as Ve, combineBarPosition as He, combineBarSizeList as Ue, combineStackedData as We, coverageRoute as Ge, createSelector as M, entityPath as Ke, fetchStats as qe, findAllByType as Je, fmtCount as N, fmtSize as P, getActiveStyleOverrides as Ye, getBandSizeOfAxis as F, getBaseValueOfBar as Xe, getCateCoordinateOfBar as Ze, getColorsCount as Qe, getEntryColor as $e, getEntryFillId as et, getEntryFillObject as tt, getEntryShapeColors as nt, getEntryStyleOverrides as rt, getFillUrl as it, getNormalizedStackId as at, getSeriesFillId as ot, getTooltipNameProp as st, getValueByDataKey as ct, getZIndexFromUnknown as lt, hasEntryFillObjects as ut, interpolate as dt, isCategoricalAxis as ft, isNullish as pt, javDisplayName as mt, javTitleHtml as ht, known as gt, lengthRows as _t, mM as vt, matchAppend as yt, mathSign as I, mediumRows as bt, noop as xt, omit as St, omitEntrySvgProps as Ct, peachHistory$1 as wt, percentText as Tt, playedFor as Et, radialArc as Dt, radialBarSize as Ot, radialCeiling as kt, radialSlices as At, reachedShare as jt, readEntryFill as Mt, rememberPageSize as Nt, replayRows as Pt, require_jsx_runtime as Ft, require_react as It, resolveDefaultProps as Lt, selectActiveTooltipIndex as Rt, selectAngleAxis as zt, selectBarCategoryGap as Bt, selectBarGap as Vt, selectChartDataAndAlwaysIgnoreIndexes as Ht, selectChartDataWithIndexes as Ut, selectChartLayout as L, selectPolarViewBox as Wt, selectRadiusAxis as Gt, selectRootBarSize as Kt, selectRootMaxBarSize as qt, settingsPath as Jt, shellNavigate as Yt, showToast$1 as Xt, sliceConfig as Zt, sliceKey as Qt, splitFill as $t, statCardClass as en, statsItemsQuery as tn, statsPath as R, statsSkeleton as nn, svgPropertiesNoEvents as rn, svgPropertiesNoEventsFromUnknown as an, t as z, truncateByDomain as on, uo as sn, updateManagedRoute as cn, useAction as ln, useAnimationCallbacks as un, useAppSelector as dn, useBackwardsCompatibleTheme as fn, useCatalogArtworkWindow as pn, useEffectiveDataKey as mn, useGraphicalItemIdentity as hn, useGraphicalItemThemeFill as gn, useMouseClickItemDispatch as _n, useMouseEnterItemDispatch as vn, useMouseLeaveItemDispatch as yn, usePolarChartLayout as bn, useQuery as xn, useSeriesLabelThemeResolver as Sn, useThemedActiveStyles as Cn, useUnthemedColors as wn, watchNote as Tn, watchedShare as En, withEntryFillColor as Dn } from "./peach-app.js";
import { ActivityHeat as On, BarCard as B, ExpandableRanking as kn, PolarAngleAxis as An, selectPolarAxisScale as jn, selectPolarAxisTicks as Mn, selectPolarGraphicalItemAxisTicks as Nn } from "./peach-app.expandable-ranking-BJ_4tsz0.js";
import { ConnectionStatus as Pn } from "./peach-app.connection-status-C8hVIgjG.js";
import { Page as V } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Fn, defaultPolarChartProps as In, selectPolarStackGroups as Ln, selectUnfilteredPolarItems as Rn } from "./peach-app.PolarChart-CeCYLBHr.js";
// node_modules/recharts/es6/util/RadialBarUtils.js
var H = /* @__PURE__ */ Ne(It()), zn = ["option"];
function Bn(e, t) {
	if (e == null) return {};
	var n, r, i = Vn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Vn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Hn = A;
function Un(e) {
	return typeof e == "string" ? parseInt(e, 10) : e;
}
function Wn(e) {
	var t = e.option, n = Bn(e, zn);
	return /*#__PURE__*/ H.createElement(Te, {
		option: t,
		DefaultShape: Hn,
		shapeProps: n
	});
}
// node_modules/recharts/es6/state/selectors/radialBarSelectors.js
function Gn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function U(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Gn(Object(n), !0).forEach(function(t) {
			Kn(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Gn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Kn(e, t, n) {
	return (t = qn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function qn(e) {
	var t = Jn(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Jn(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var W = M([(e, t) => Gt(e, t), (e, t) => jn(e, "radiusAxis", t)], (e, t) => {
	if (e != null && t != null) return U(U({}, e), {}, { scale: t });
}), Yn = (e, t) => Nn(e, "radiusAxis", t, !1), G = M([(e, t, n) => zt(e, n), (e, t, n) => jn(e, "angleAxis", n)], (e, t) => {
	if (e != null && t != null) return U(U({}, e), {}, { scale: t });
}), K = (e, t, n) => Mn(e, "angleAxis", n, !1), Xn = M([Rn, (e, t, n, r) => r], (e, t) => {
	if (e.some((e) => e.type === "radialBar" && t.dataKey === e.dataKey && t.stackId === e.stackId)) return t;
}), Zn = M([
	L,
	W,
	Yn,
	G,
	K
], (e, t, n, r, i) => ft(e, "radiusAxis") ? F(t, n, !1) : F(r, i, !1)), Qn = M([
	G,
	W,
	L
], (e, t, n) => {
	var r = n === "radial" ? e : t;
	if (r != null && r.scale != null) return Xe({ numericAxis: r });
}), $n = (e, t, n, r, i) => i, er = (e, t, n, r, i) => n, tr = (e, t, n, r, i) => t, nr = (e, t, n, r, i) => r.maxBarSize, rr = (e) => e.type === "radialBar", ir = M([
	L,
	Rn,
	er,
	tr
], (e, t, n, r) => t.filter((t) => e === "centric" ? t.angleAxisId === n : t.radiusAxisId === r).filter((e) => e.hide === !1).filter(rr)), ar = M([
	ir,
	Kt,
	() => void 0
], Ue), or = M([
	L,
	qt,
	G,
	K,
	W,
	Yn,
	nr
], (e, t, n, r, i, a, o) => {
	var s = pt(o) ? t : o;
	return e === "centric" ? F(n, r, !0) ?? s ?? 0 : F(i, a, !0) ?? s ?? 0;
}), sr = M([
	ar,
	qt,
	Vt,
	Bt,
	or,
	Zn,
	nr
], Ve), cr = M([sr, Xn], He), lr = M([(e, t, n) => L(e) === "centric" ? Ln(e, "radiusAxis", t) : Ln(e, "angleAxis", n), Xn], We), ur = M([
	G,
	K,
	W,
	Yn,
	Ut,
	Xn,
	Zn,
	L,
	Qn,
	Wt,
	$n,
	cr,
	lr
], (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
	var p = i.chartData, m = i.dataStartIndex, h = i.dataEndIndex;
	if (a == null || n == null || e == null || p == null || o == null || d == null || s !== "centric" && s !== "radial" || r == null || l == null) return [];
	var g = a.dataKey, _ = a.minAngle, v = a.minPointSize, y = l.cx, b = l.cy, x = l.startAngle, S = l.endAngle;
	return Pr({
		angleAxis: e,
		angleAxisTicks: t,
		bandSize: o,
		baseValue: c,
		cells: u,
		cx: y,
		cy: b,
		dataKey: g,
		dataStartIndex: m,
		displayedData: p.slice(m, h + 1),
		endAngle: S,
		layout: s,
		minAngle: _,
		minPointSize: v,
		pos: d,
		radiusAxis: n,
		radiusAxisTicks: r,
		stackedData: f,
		stackedDomain: f ? (s === "centric" ? n : e).scale.domain() : null,
		startAngle: x
	});
}), dr = M([Ht, (e, t) => t], (e, t) => {
	var n = e.chartData, r = e.dataStartIndex, i = e.dataEndIndex;
	if (n == null) return [];
	var a = n.slice(r, i + 1);
	return a.length === 0 ? [] : a.map((e) => ({
		type: t,
		value: e.name,
		payload: e
	}));
}), fr = [
	"shape",
	"activeShape",
	"cornerRadius",
	"id",
	"unthemedColors",
	"themedActiveStyles",
	"fillObject"
], pr = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], mr = ["value", "background"];
function q() {
	return q = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, q.apply(null, arguments);
}
function hr(e, t) {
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
		t % 2 ? hr(Object(n), !0).forEach(function(t) {
			gr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : hr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function gr(e, t, n) {
	return (t = _r(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _r(e) {
	var t = vr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function vr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function yr(e, t) {
	if (e == null) return {};
	var n, r, i = br(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function br(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var xr = [], Sr = [];
function Cr(e) {
	var t = e.showLabels, n = e.sectors, r = e.fill, i = e.stroke, a = e.unthemedColors, o = e.children, s = H.useMemo(() => ({
		hasFilledShapes: !0,
		getShapeColors: (e) => nt(n[e], r, i, a)
	}), [
		n,
		r,
		i,
		a
	]), c = n.map((e) => ({
		value: e.value,
		payload: e.payload,
		parentViewBox: void 0,
		clockWise: !1,
		viewBox: {
			cx: e.cx,
			cy: e.cy,
			innerRadius: e.innerRadius,
			outerRadius: e.outerRadius,
			startAngle: e.startAngle,
			endAngle: e.endAngle,
			clockWise: !1
		},
		fill: e.fill
	}));
	return /*#__PURE__*/ H.createElement(me, { value: t ? c : void 0 }, /*#__PURE__*/ H.createElement(S, { value: s }, o));
}
function wr(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = e.showLabels, i = e.animationElapsedTime, a = e.isAnimating, o = e.isEntrance, s = n.shape, c = n.activeShape, l = n.cornerRadius, u = n.id, d = n.unthemedColors, f = n.themedActiveStyles, p = n.fillObject, m = yr(n, fr), h = rn(m), g = p == null ? h : J(J({}, h), {}, { fill: it(ot(u)) }), _ = dn(Rt), v = n.onMouseEnter, y = n.onClick, b = n.onMouseLeave, x = yr(n, pr), S = vn(v, n.dataKey, u), C = yn(b), w = _n(y, n.dataKey, u);
	return t == null ? null : /*#__PURE__*/ H.createElement(Cr, {
		showLabels: r,
		sectors: t,
		fill: m.fill,
		stroke: m.stroke,
		unthemedColors: d
	}, t.map((e, t) => {
		var n = !!(c && _ === String(t)), r = S(e, t), p = C(e, t), h = w(e, t), v = J(J(J(J(J(J(J({}, g), {}, { cornerRadius: Un(l) }, rt(e, d)), e), Mt(e.payload).fillObject == null ? void 0 : { fill: it(et(u, t)) }), n ? Ye(c, f, e) : void 0), Pe(x, e, t)), {}, {
			onMouseEnter: r,
			onMouseLeave: p,
			onClick: h,
			className: j("recharts-radial-bar-sector", e.className),
			forceCornerRadius: m.forceCornerRadius,
			cornerIsExternal: m.cornerIsExternal,
			animationElapsedTime: i,
			isAnimating: a,
			isEntrance: o,
			isActive: n,
			option: n && c != null ? c : s,
			index: t
		});
		return n ? /*#__PURE__*/ H.createElement(je, {
			zIndex: T.activeBar,
			key: `sector-${t}`
		}, /*#__PURE__*/ H.createElement(Wn, v)) : /*#__PURE__*/ H.createElement(Wn, q({ key: `sector-${t}` }, v));
	}), /*#__PURE__*/ H.createElement(re, { label: n.label }), n.children);
}
var Tr = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [J(J({}, e.next), {}, {
	startAngle: dt(e.prev.startAngle, e.next.startAngle, t),
	endAngle: dt(e.prev.endAngle, e.next.endAngle, t)
})] : [J(J({}, e.next), {}, { endAngle: dt(e.next.startAngle, e.next.endAngle, t) })]);
function Er(e) {
	var t = e.props, n = e.previousSectorsRef, r = t.sectors, a = t.isAnimationActive, o = t.animationBegin, s = t.animationDuration, c = t.animationEasing, l = t.onAnimationStart, u = t.onAnimationEnd, d = un(l, u), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = bn();
	return h == null ? null : /*#__PURE__*/ H.createElement(i, {
		animationInput: t,
		animationIdPrefix: "recharts-radialbar-",
		items: r,
		previousItemsRef: n,
		isAnimationActive: a,
		animationBegin: o,
		animationDuration: s,
		animationEasing: c,
		onAnimationStart: p,
		onAnimationEnd: m,
		animationInterpolateFn: t.animationInterpolateFn,
		animationMatchBy: t.animationMatchBy,
		layout: h
	}, (e, n, r) => /*#__PURE__*/ H.createElement(wr, {
		sectors: e,
		allOtherRadialBarProps: t,
		showLabels: !f,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: r
	}));
}
function Dr(e) {
	var t = (0, H.useRef)(null);
	return /*#__PURE__*/ H.createElement(Er, {
		props: e,
		previousSectorsRef: t
	});
}
function Or(e) {
	var t = e.legendType, n = e.fill, r = e.stroke, i = e.unthemedColors, a = e.fillObject, o = e.children, s = H.useMemo(() => Je(o, p), [o]), c = dn((e) => dr(e, t)), l = H.useMemo(() => c?.map((e, t) => {
		var o = J(J({}, e.payload), s[t]?.props);
		return J(J({}, e), {}, {
			color: $e(o, n, r, i),
			fill: tt(o, a)
		});
	}) ?? Sr, [
		c,
		s,
		n,
		r,
		i,
		a
	]);
	return /*#__PURE__*/ H.createElement(Ce, { legendPayload: l });
}
var kr = /*#__PURE__*/ H.memo((e) => {
	var t = e.dataKey, n = e.sectors, r = e.stroke, i = e.strokeWidth, a = e.name, o = e.hide, s = e.fill, c = e.tooltipType, l = e.formatter, u = e.id, d = e.unthemedColors, f = {
		dataDefinedOnItem: n,
		getPosition: xt,
		getEntryColor: (e) => $e(e, s, r, d),
		settings: {
			graphicalItemId: u,
			stroke: r,
			strokeWidth: i,
			fill: s,
			nameKey: void 0,
			dataKey: t,
			name: st(a, t),
			hide: o,
			type: c,
			color: s,
			unit: "",
			formatter: l
		}
	};
	return /*#__PURE__*/ H.createElement(we, { tooltipEntrySettings: f });
}), Ar = { fill: "#eee" };
function jr(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = n.cornerRadius, i = n.background, a = an(i), o = fn((e) => e.barBackground, a ?? {}, Ar);
	return t == null ? null : /*#__PURE__*/ H.createElement(je, { zIndex: lt(i, T.barBackground) }, t.map((e, t) => {
		e.value;
		var s = e.background, c = yr(e, mr);
		if (!s) return null;
		var l = J(J(J(J(J(J({ cornerRadius: Un(r) }, Ct(c)), o), s), a), Pe(n, e, t)), {}, {
			index: t,
			className: j("recharts-radial-bar-background-sector", a?.className == null ? void 0 : String(a.className)),
			option: /*#__PURE__*/ H.isValidElement(i) || typeof i == "function" ? i : s,
			isActive: !1
		});
		return /*#__PURE__*/ H.createElement(Wn, q({ key: `background-${c.cx}-${c.cy}-${c.innerRadius}-${c.outerRadius}-${c.startAngle}-${c.endAngle}-${t}` }, l));
	}));
}
var Mr = class extends H.PureComponent {
	renderBackground(e) {
		return /*#__PURE__*/ H.createElement(jr, {
			sectors: e,
			allOtherRadialBarProps: this.props
		});
	}
	render() {
		var e = this.props, t = e.hide, n = e.sectors, r = e.className, i = e.background, a = e.fillObject, o = e.id, s = e.fill, c = e.stroke, l = e.unthemedColors;
		if (t) return null;
		var u = j("recharts-area", r), d = ut(n.map((e) => e.payload));
		return /*#__PURE__*/ H.createElement(je, { zIndex: this.props.zIndex }, /*#__PURE__*/ H.createElement(O, { className: u }, (a != null || d) && /*#__PURE__*/ H.createElement("defs", null, a != null && /*#__PURE__*/ H.createElement(te, {
			id: ot(o),
			fillObject: a,
			color: s
		}), d && /*#__PURE__*/ H.createElement(ee, {
			id: o,
			entries: n.map((e, t) => ({
				index: t,
				payload: e.payload,
				color: nt(e.payload, s, c, l).fill
			}))
		})), i && /*#__PURE__*/ H.createElement(O, { className: "recharts-radial-bar-background" }, this.renderBackground(n)), /*#__PURE__*/ H.createElement(O, { className: "recharts-radial-bar-sectors" }, /*#__PURE__*/ H.createElement(Dr, this.props))));
	}
};
function Nr(e) {
	var t = H.useMemo(() => Je(e.children, p), [e.children]), n = H.useMemo(() => ({
		data: void 0,
		hide: !1,
		id: e.id,
		dataKey: e.dataKey,
		minAngle: e.minAngle,
		minPointSize: e.minPointSize,
		stackId: at(e.stackId),
		maxBarSize: e.maxBarSize,
		barSize: e.barSize,
		type: "radialBar",
		angleAxisId: e.angleAxisId,
		radiusAxisId: e.radiusAxisId
	}), [
		e.id,
		e.dataKey,
		e.minAngle,
		e.minPointSize,
		e.stackId,
		e.maxBarSize,
		e.barSize,
		e.angleAxisId,
		e.radiusAxisId
	]), r = dn((r) => ur(r, e.radiusAxisId, e.angleAxisId, n, t)) ?? xr;
	return /*#__PURE__*/ H.createElement(H.Fragment, null, /*#__PURE__*/ H.createElement(kr, {
		dataKey: e.dataKey,
		sectors: r,
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		name: e.name,
		hide: e.hide,
		fill: e.fill,
		tooltipType: e.tooltipType,
		formatter: e.formatter,
		id: e.id,
		unthemedColors: e.unthemedColors
	}), /*#__PURE__*/ H.createElement(Mr, q({}, e, { sectors: r })));
}
var Y = {
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: yt,
	animationInterpolateFn: Tr,
	background: !1,
	cornerIsExternal: !1,
	cornerRadius: 0,
	forceCornerRadius: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	minAngle: 0,
	minPointSize: 0,
	radiusAxisId: 0,
	shape: Hn,
	zIndex: T.bar
};
function Pr(e) {
	var t = e.displayedData, n = e.stackedData, r = e.dataStartIndex, i = e.stackedDomain, a = e.dataKey, o = e.baseValue, s = e.layout, c = e.radiusAxis, l = e.radiusAxisTicks, u = e.bandSize, d = e.pos, f = e.angleAxis, p = e.minAngle, m = e.minPointSize, h = e.cx, g = e.cy, _ = e.angleAxisTicks, v = e.cells, y = e.startAngle, b = e.endAngle;
	return _ == null || l == null ? xr : (t ?? []).map((e, t) => {
		var x = typeof e == "object" && e ? St(e, ["id"]) : e, S, C, w, T, E, ee;
		if (n ? S = on(n[r + t], i) : (S = ct(e, a), Array.isArray(S) || (S = [o, S])), s === "radial") {
			T = f.scale.map(S[0]) ?? y;
			var te = f.scale.map(S[1]);
			if (E = te ?? T, C = Ze({
				axis: c,
				ticks: l,
				bandSize: u,
				offset: d.offset,
				entry: e,
				index: t
			}), C != null && E != null && T != null) {
				w = C + d.size;
				var D = E - T;
				if (te != null && Math.abs(m) > 0 && Math.abs(D) < Math.abs(m)) {
					var ne = I(D || m) * (Math.abs(m) - Math.abs(D));
					E += ne, D = E - T;
				}
				if (Math.abs(p) > 0 && D !== 0 && Math.abs(D) < Math.abs(p)) {
					var re = I(D) * (Math.abs(p) - Math.abs(D));
					E += re;
				}
				ee = { background: {
					cx: h,
					cy: g,
					innerRadius: C,
					outerRadius: w,
					startAngle: y,
					endAngle: b
				} };
			}
		} else if (C = c.scale.map(S[0]), w = c.scale.map(S[1]), T = Ze({
			axis: f,
			ticks: _,
			bandSize: u,
			offset: d.offset,
			entry: e,
			index: t
		}), C != null && w != null && T != null) {
			E = T + d.size;
			var O = w - C;
			if (Math.abs(m) > 0 && Math.abs(O) < Math.abs(m)) {
				var ie = I(O || m) * (Math.abs(m) - Math.abs(O));
				w += ie;
			}
		}
		return Dn(J(J(J({}, x), ee), {}, {
			payload: e,
			value: n ? S : S[1],
			cx: h,
			cy: g,
			innerRadius: C,
			outerRadius: w,
			startAngle: T,
			endAngle: E
		}, v && v[t] && v[t].props), e);
	});
}
function Fr(e) {
	var t = $t(e.fill), n = t.color, r = t.fillObject, i = J(J({}, e), {}, { fill: n }), a = mn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? Y.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? Y.radiusAxisId
	}), o = hn(a, i), s = gn(a, i), c = r ?? s, l = Sn(o), u = wn(i), d = Cn(o, i), f = fn(o, i, void 0), p = Lt(J(J({}, i), {}, { dataKey: a }), Y), m = i.fill ?? f?.fill, h = i.stroke ?? f?.stroke, g = i.strokeWidth ?? f?.strokeWidth, _ = i.strokeOpacity ?? f?.strokeOpacity, v = i.strokeDasharray ?? f?.strokeDasharray, y = i.fillOpacity ?? f?.fillOpacity, b = {};
	return m !== void 0 && (b.fill = m), h !== void 0 && (b.stroke = h), g !== void 0 && (b.strokeWidth = g), _ !== void 0 && (b.strokeOpacity = _), v !== void 0 && (b.strokeDasharray = v), y !== void 0 && (b.fillOpacity = y), /*#__PURE__*/ H.createElement(ge, {
		id: p.id,
		type: "radialBar"
	}, (e) => /*#__PURE__*/ H.createElement(H.Fragment, null, /*#__PURE__*/ H.createElement(Se, {
		type: "radialBar",
		id: e,
		data: void 0,
		dataKey: p.dataKey,
		hide: p.hide ?? Y.hide,
		angleAxisId: p.angleAxisId ?? Y.angleAxisId,
		radiusAxisId: p.radiusAxisId ?? Y.radiusAxisId,
		stackId: at(p.stackId),
		barSize: p.barSize,
		minAngle: p.minAngle,
		minPointSize: p.minPointSize,
		maxBarSize: p.maxBarSize
	}), /*#__PURE__*/ H.createElement(Or, {
		legendType: p.legendType,
		fill: b.fill,
		stroke: b.stroke,
		unthemedColors: u,
		fillObject: c
	}, p.children), /*#__PURE__*/ H.createElement(C, { value: l }, /*#__PURE__*/ H.createElement(Nr, q({}, p, b, {
		id: e,
		fillObject: c,
		unthemedColors: u,
		themedActiveStyles: d
	})))));
}
Fr.displayName = "RadialBar";
// node_modules/recharts/es6/chart/RadialBarChart.js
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
var Vr = ["axis", "item"], Hr = Lr(Lr({}, In), {}, {
	layout: "radial",
	startAngle: 0,
	endAngle: 360
}), Ur = /*#__PURE__*/ (0, H.forwardRef)((e, t) => {
	var n = Lt(e, Hr);
	return /*#__PURE__*/ H.createElement(Fn, {
		chartName: "RadialBarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Vr,
		tooltipPayloadSearcher: Ie,
		categoricalChartProps: n,
		ref: t
	});
}), X = Ft(), Wr = (e) => `${e.kind ?? "library"}:${e.id}`, Gr = (e) => `/${e.kind === "online" ? "posts" : "assets"}/${e.id}`, Kr = (e) => ({
	...e,
	name: e.name || "",
	creator: e.creator || "",
	code: e.code || ""
}), qr = {
	displayName: mt,
	titleHtml: ht
}, Jr = (e, t) => wt.push(Ke(e, t)), Yr = () => wt.push("/?owner=none");
function Xr({ row: e }) {
	let t = Kr(e);
	if (e.kind !== "online" || t.creator_entity) return /* @__PURE__ */ (0, X.jsx)(ce, {
		item: e.kind === "online" && t.creator_entity ? {
			...t,
			creator: t.creator_entity.name || t.creator || ""
		} : t,
		selectMode: !1,
		openEntity: Jr,
		openUnowned: Yr
	});
	let n = e.author_name || e.creator, r = e.author_key ? "/follow?" + new URLSearchParams({ author: e.author_key }) : "";
	return /* @__PURE__ */ (0, X.jsx)(ae, {
		avatar: e.author_avatar_url ? /* @__PURE__ */ (0, X.jsx)("span", {
			"data-media-avatar": "",
			children: /* @__PURE__ */ (0, X.jsx)("img", {
				src: e.author_avatar_url,
				alt: "",
				loading: "lazy"
			})
		}) : null,
		cast: null,
		children: r ? /* @__PURE__ */ (0, X.jsx)("a", {
			href: r,
			"data-media-who": "",
			children: n || e.author_key
		}) : n || "—"
	});
}
function Zr({ columns: e, selectionScope: t = "", ...n }) {
	let [r, i] = (0, H.useState)({
		scope: t,
		ids: []
	});
	r.scope !== t && i({
		scope: t,
		ids: []
	});
	let o = ln(), s = pn(), l = (e) => mt(Kr(e), e.catalog_title || e.name || "") || z("catalog:catalogList.untitled"), u = (e) => void o.run("copy", () => navigator.clipboard.writeText(e.map((e) => new URL(Gr(e), location.origin).href).join("\n")), () => Xt("stats-copy", {
		html: z("shell:shared.copied"),
		timeout: 3e3,
		alert: !1,
		action: null
	}));
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(w, {
		...n,
		panel: !1,
		mediaRows: !0,
		unit: z("catalog:catalogList.footerUnit"),
		columns: [
			{
				id: "title",
				label: z("manage:shared.video"),
				min: 230,
				width: 400,
				value: l,
				render: (e) => /* @__PURE__ */ (0, X.jsx)(oe, {
					item: {
						...Kr(e),
						name: e.catalog_title || e.name || ""
					},
					helpers: qr,
					href: Gr(e),
					javImage: Fe().value.javImage,
					watchArtwork: n.items.length >= 50 && typeof IntersectionObserver < "u" ? s : void 0
				})
			},
			{
				id: "people",
				label: z("catalog:shared.performers"),
				width: 210,
				min: 140,
				render: (e) => /* @__PURE__ */ (0, X.jsx)(Xr, { row: e })
			},
			...e
		],
		rowId: Wr,
		rowLabel: l,
		selected: r.ids,
		onSelected: (e) => i({
			scope: t,
			ids: e
		}),
		contextOperations: (e) => [{
			id: "open",
			label: z("catalog:mediaActions.open"),
			icon: pe,
			run: () => wt.push(Gr(e))
		}, {
			id: "copy",
			label: z("cleanup:links.copyLink"),
			icon: a,
			run: () => u([e])
		}],
		controls: (e) => /* @__PURE__ */ (0, X.jsx)(c, {
			size: "small",
			variant: "secondary",
			...Re(o.busy === "copy"),
			onClick: () => u(e),
			children: z("cleanup:links.copyLink")
		})
	}), o.error ? /* @__PURE__ */ (0, X.jsx)(fe, {
		tone: "error",
		children: o.error
	}) : null] });
}
// src/react/evilcharts/registry/charts/recharts-radial-chart.tsx
var Qr = "30%", $r = "100%", ei = 5, ti = 14, ni = 5, ri = 1500, ii = (0, H.createContext)(null);
function ai() {
	let e = (0, H.use)(ii);
	if (!e) throw Error("Radial chart parts (<RadialBar />, <Tooltip />, …) must be used within <EvilRadialChart />");
	return e;
}
function Z({ config: e, data: t, nameKey: n, children: r, className: i, chartProps: a, variant: o = "full", max: s, innerRadius: c = Qr, outerRadius: l = $r, defaultSelectedDataKey: u = null, onSelectionChange: d, isLoading: f = !1, backgroundVariant: p }) {
	let g = (0, H.useId)().replace(/:/g, ""), [_, v] = (0, H.useState)(u), y = li(f), b = oi(o), x = (0, H.useCallback)((e, t) => {
		v(e), d?.(e === null ? null : {
			dataKey: e,
			value: t ?? 0
		});
	}, [d]), S = (0, H.useMemo)(() => t.map((e) => ({
		...e,
		fill: `url(#${g}-radial-colors-${e[n]})`
	})), [
		t,
		n,
		g
	]), C = (0, H.useMemo)(() => ({
		config: e,
		nameKey: n,
		chartId: g,
		isLoading: f,
		selectedBar: _,
		selectBar: x
	}), [
		e,
		n,
		g,
		f,
		_,
		x
	]);
	return /* @__PURE__ */ (0, X.jsx)(ii, {
		value: C,
		children: /* @__PURE__ */ (0, X.jsxs)(h, {
			className: i,
			config: e,
			children: [/* @__PURE__ */ (0, X.jsx)(le, { isLoading: f }), /* @__PURE__ */ (0, X.jsxs)(Ur, {
				id: g,
				data: f ? y : S,
				innerRadius: c,
				outerRadius: l,
				startAngle: b.startAngle,
				endAngle: b.endAngle,
				cx: b.cx,
				cy: b.cy,
				...a,
				children: [
					s != null && s > 0 && /* @__PURE__ */ (0, X.jsx)(An, {
						type: "number",
						domain: [0, s],
						tick: !1,
						axisLine: !1
					}),
					p && /* @__PURE__ */ (0, X.jsx)(m, { variant: p }),
					r,
					f && /* @__PURE__ */ (0, X.jsx)(ui, {}),
					/* @__PURE__ */ (0, X.jsx)("defs", { children: /* @__PURE__ */ (0, X.jsx)(si, {
						config: e,
						chartId: g
					}) })
				]
			})]
		})
	});
}
function oi(e) {
	return e === "semi" ? {
		startAngle: 180,
		endAngle: 0,
		cx: "50%",
		cy: "70%"
	} : {
		startAngle: 90,
		endAngle: -270,
		cx: "50%",
		cy: "50%"
	};
}
var si = ({ config: e, chartId: t }) => /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: Object.entries(e).map(([e, n]) => {
	let r = Qe(n);
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${t}-radial-colors-${e}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${e}-0)`
		}), /* @__PURE__ */ (0, X.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${e}-0)`
		})] }) : Array.from({ length: r }, (t, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, X.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${e}-${n}, var(--color-${e}-0))`
			}, i);
		})
	}, `${t}-radial-colors-${e}`);
}) });
function ci() {
	return Array.from({ length: ni }, (e, t) => ({
		name: `loading${t}`,
		value: 40 + Math.random() * 60
	}));
}
function li(e) {
	let [t, n] = (0, H.useState)(0);
	return (0, H.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			n((e) => e + 1);
		}, ri);
		return () => clearInterval(t);
	}, [e]), (0, H.useMemo)(() => ci(), [t]);
}
var ui = () => /* @__PURE__ */ (0, X.jsx)(Fr, {
	dataKey: "value",
	cornerRadius: ei,
	barSize: ti,
	background: !0,
	isAnimationActive: !0,
	animationDuration: ri,
	animationEasing: "ease-in-out",
	shape: (e) => /* @__PURE__ */ (0, X.jsx)(A, {
		...e,
		fill: "currentColor",
		fillOpacity: .25
	})
});
Z.RadialBar = function({ dataKey: e, cornerRadius: t = ei, barSize: n = ti, showBackground: r = !0, isClickable: i = !1, radialBarProps: a }) {
	let { nameKey: o, isLoading: s, selectedBar: c, selectBar: l } = ai();
	return s ? null : /* @__PURE__ */ (0, X.jsx)(Fr, {
		dataKey: e,
		cornerRadius: t,
		barSize: n,
		background: r,
		className: "drop-shadow-sm",
		style: i ? { cursor: "pointer" } : void 0,
		onClick: (t, n) => {
			if (!i) return;
			let r = t, a = r?.[o] ?? String(n), s = Number(r?.[e] ?? 0);
			l(c === a ? null : a, s);
		},
		shape: (e) => {
			let t = e[o], n = c === null || c === t;
			return /* @__PURE__ */ (0, X.jsx)(A, {
				...e,
				opacity: i && !n ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...a
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { nameKey: r, isLoading: i } = ai();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, X.jsx)(x, {
			nameKey: r,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, isLoading: a, selectedBar: o, selectBar: s } = ai();
	return a ? null : /* @__PURE__ */ (0, X.jsx)(_, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, X.jsx)(v, {
			selected: o,
			onSelectChange: s,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
};
// src/react/stats/radial-card.tsx
var di = [
	"bg-chart-1",
	"bg-chart-2",
	"bg-chart-3",
	"bg-chart-4",
	"bg-chart-5",
	"bg-chart-6"
], fi = [
	"aria-pressed:bg-chart-1/10 aria-pressed:ring-chart-1",
	"aria-pressed:bg-chart-2/10 aria-pressed:ring-chart-2",
	"aria-pressed:bg-chart-3/10 aria-pressed:ring-chart-3",
	"aria-pressed:bg-chart-4/10 aria-pressed:ring-chart-4",
	"aria-pressed:bg-chart-5/10 aria-pressed:ring-chart-5",
	"aria-pressed:bg-chart-6/10 aria-pressed:ring-chart-6"
];
function pi({ title: e, rows: t, empty: n, unit: r = (e) => z("manage:radialCard.videoUnit", { count: e }) }) {
	let [i, a] = (0, H.useState)(-1), [o, s] = (0, H.useState)(-1), c = At(t);
	if (!c.length) return /* @__PURE__ */ (0, X.jsx)(g, {
		title: e,
		children: n
	});
	let l = o >= 0 ? o : i, d = c.reduce((e, t) => e + t.value, 0), f = c[l], p = (e) => a((t) => t === e ? -1 : e), m = kt(c.map((e) => e.value)), h = c.map((e, t) => ({
		slice: Qt(t),
		count: e.value,
		arc: Dt(e.value, m)
	}));
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: u,
		children: [
			/* @__PURE__ */ (0, X.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-x-4 gap-y-1",
				children: [/* @__PURE__ */ (0, X.jsxs)("span", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, X.jsxs)("h3", {
						className: "flex items-center gap-1.5 text-title-2-medium wrap-anywhere text-text-primary",
						children: [f?.mark ? /* @__PURE__ */ (0, X.jsx)(Ee, { mark: f.mark }) : null, f ? f.name : e]
					}), /* @__PURE__ */ (0, X.jsx)("b", {
						className: "text-display-4-medium tabular-nums text-text-primary",
						children: (f ? f.value : d).toLocaleString()
					})]
				}), /* @__PURE__ */ (0, X.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: r(f ? f.value : d)
				})]
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				role: "img",
				"aria-label": e,
				onPointerLeave: () => s(-1),
				children: /* @__PURE__ */ (0, X.jsxs)(Z, {
					data: h,
					nameKey: "slice",
					config: Zt(c.map((e) => e.name)),
					max: m,
					innerRadius: "22%",
					className: "aspect-auto h-75 max-sm:h-65",
					children: [/* @__PURE__ */ (0, X.jsx)(Z.RadialBar, {
						dataKey: "arc",
						barSize: Ot(c.length),
						radialBarProps: {
							shape: (e) => /* @__PURE__ */ (0, X.jsx)(A, {
								...e,
								opacity: l >= 0 && l !== e.index ? .3 : 1,
								className: "cursor-pointer transition-opacity duration-200"
							}),
							onClick: (e, t) => p(t),
							onMouseEnter: (e, t) => s(t)
						}
					}), /* @__PURE__ */ (0, X.jsx)(y, {
						nameKey: "slice",
						valueKey: "count",
						hideLabel: !0
					})]
				})
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				className: "inline-grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2",
				children: c.map((e, t) => /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					"aria-pressed": i === t,
					onClick: () => p(t),
					onPointerEnter: () => s(t),
					onPointerLeave: () => s(-1),
					onFocus: () => s(t),
					onBlur: () => s(-1),
					className: `flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-xl bg-background-tertiary-default p-2.5 text-left outline-none aria-pressed:ring-1 aria-pressed:ring-inset focus-visible:ring-2 focus-visible:ring-border-focus-ring ${fi[t % 6]}`,
					children: [
						/* @__PURE__ */ (0, X.jsxs)("span", {
							className: "flex min-w-0 max-w-full items-start gap-1.5 text-caption-1-regular text-text-secondary",
							children: [/* @__PURE__ */ (0, X.jsx)("i", {
								"aria-hidden": !0,
								className: `mt-0.5 size-3 shrink-0 rounded-sm ${di[t % 6]}`
							}), /* @__PURE__ */ (0, X.jsxs)("span", {
								className: "inline-flex min-w-0 items-start gap-1.5 wrap-anywhere",
								children: [e.mark ? /* @__PURE__ */ (0, X.jsx)(Ee, { mark: e.mark }) : null, e.name]
							})]
						}),
						/* @__PURE__ */ (0, X.jsx)("b", {
							className: "text-title-2-medium tabular-nums text-text-primary",
							children: e.value.toLocaleString()
						}),
						e.bytes == null ? null : /* @__PURE__ */ (0, X.jsx)("small", {
							className: "text-caption-1-regular text-text-secondary",
							children: P(e.bytes)
						})
					]
				}, Qt(t)))
			})
		]
	});
}
// src/react/stats/coverage-items.tsx
var mi = [
	{
		id: "code",
		label: z("manage:shared.code"),
		min: 108,
		width: 150,
		value: (e) => e.code || "",
		render: (e) => e.code || "—"
	},
	{
		id: "location",
		label: z("manage:reviewEvidence.fileLocation"),
		min: 88,
		width: 112,
		value: (e) => e.location,
		render: (e) => ne[e.location] ?? e.location
	},
	{
		id: "library",
		label: z("catalog:shared.library"),
		width: 144,
		render: (e) => /* @__PURE__ */ (0, X.jsx)(se, { item: { library_id: e.library_id } })
	},
	{
		id: "name",
		label: z("manage:shared.fileName"),
		min: 140,
		width: 240,
		value: (e) => e.name || "",
		render: (e) => /* @__PURE__ */ (0, X.jsx)("span", {
			className: "block truncate",
			title: e.name || void 0,
			children: e.name || "—"
		})
	}
];
function hi({ search: e, route: t }) {
	let n = xn(tn(t)), r = n.data, i = z(f[t.field][+(t.state === "missing")]), a = R(e, {
		tab: "coverage",
		metric: null,
		state: null,
		page: null,
		limit: null,
		sort: null,
		dir: null,
		q: null
	}), c = (t) => {
		let n = R(e, t);
		Yt(n), cn(document.getElementById("stats"), { search: new URL(n, location.origin).search });
	}, l = n.error ? /* @__PURE__ */ (0, X.jsx)(he, {
		titleKey: "manage:stats.itemsLoadFailed",
		query: n
	}) : null;
	return /* @__PURE__ */ (0, X.jsx)(V, { children: /* @__PURE__ */ (0, X.jsxs)("section", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, X.jsxs)(o, {
				"aria-label": z("manage:manageHeader.breadcrumbLabel"),
				children: [/* @__PURE__ */ (0, X.jsx)(s, {
					href: a,
					children: /* @__PURE__ */ (0, X.jsx)("span", {
						"data-copy-key": "manage.stats.coverageSummary",
						children: z("manage:stats.coverageSummary")
					})
				}), /* @__PURE__ */ (0, X.jsx)(s, {
					current: !0,
					children: i
				})]
			}),
			r && l,
			/* @__PURE__ */ (0, X.jsx)(Zr, {
				selectionScope: t.q,
				preferenceId: "stats-coverage",
				label: i,
				items: r?.items ?? [],
				columns: mi,
				busy: n.isPending,
				unavailable: r ? null : l,
				emptyState: t.q ? /* @__PURE__ */ (0, X.jsx)("span", {
					"data-copy-key": "manage.stats.noMatchingWorks",
					children: z("manage:stats.noMatchingWorks")
				}) : void 0,
				toolbarSearch: /* @__PURE__ */ (0, X.jsx)(D, {
					value: t.q,
					fullWidth: !0,
					label: z("catalog:videoWall.searchPlaceholder"),
					placeholder: z("catalog:videoWall.searchPlaceholder"),
					onQuery: (e) => {
						e !== t.q && c({
							q: e || null,
							page: null
						});
					}
				}),
				remotePage: {
					total: r?.total,
					pagination: {
						pageIndex: (r?.page ?? t.page) - 1,
						pageSize: t.limit
					},
					sorting: t.sort ? [{
						id: t.sort,
						desc: t.desc
					}] : [],
					onSort: ([e]) => c({
						sort: e?.id ?? null,
						dir: e?.desc ? "desc" : null,
						page: null
					}),
					onPage: ({ pageIndex: e, pageSize: n }) => {
						n !== t.limit && Nt("stats-coverage", n), c({
							page: e ? String(e + 1) : null,
							limit: String(n)
						});
					}
				}
			}, `${t.field}:${t.state}`)
		]
	}) });
}
// src/react/stats/stats-page.tsx
var gi = Jt("library"), _i = 10, vi = d[5], yi = d[4], bi = `${ze()} flex flex-col gap-4`, xi = (e) => z("manage:radialCard.videoUnit", { count: e }), Si = (e) => z("manage:stats.viewingUnit", { count: e }), Ci = z("manage:stats.noVideoHint"), wi = z("manage:stats.noTagHint"), Ti = z("manage:stats.noWatchHint"), Ei = z("manage:stats.noTagSourceHint"), Di = z("manage:stats.noVolumeHint"), Oi = z("manage:stats.noLibraryHint"), ki = z("manage:stats.noLengthHint"), Ai = z("manage:stats.noQualityHint"), ji = z("manage:stats.noPlayTimeHint"), Mi = z("manage:stats.noReplayHint"), Ni = (e, t) => Math.min(Math.max(e, 0), t);
function Q({ term: e, value: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex min-h-16 min-w-0 flex-col gap-1.5 rounded-2lg bg-background-primary-default p-3",
		children: [/* @__PURE__ */ (0, X.jsx)("span", {
			className: "text-caption-1-regular text-text-secondary",
			children: e
		}), /* @__PURE__ */ (0, X.jsx)("b", {
			className: "text-title-3-medium tabular-nums text-text-primary",
			children: N(t)
		})]
	});
}
function Pi({ field: e, value: t, total: n, search: r }) {
	let i = Math.max(n, 1), [a, o] = f[e], s = z(a);
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: gt(t) ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 tabular-nums",
			children: [/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex items-baseline gap-2",
				children: [/* @__PURE__ */ (0, X.jsxs)(ie, {
					href: R(r, {
						metric: e,
						state: "present"
					}),
					size: "small",
					variant: "secondary",
					children: [
						/* @__PURE__ */ (0, X.jsx)("span", {
							"data-copy-key": a.replace(":", "."),
							children: s
						}),
						" ",
						N(t)
					]
				}), /* @__PURE__ */ (0, X.jsx)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: Tt(t, n)
				})]
			}), /* @__PURE__ */ (0, X.jsxs)(ie, {
				href: R(r, {
					metric: e,
					state: "missing"
				}),
				size: "small",
				children: [
					/* @__PURE__ */ (0, X.jsx)("span", {
						"data-copy-key": o.replace(":", "."),
						children: z(o)
					}),
					" ",
					N(n - t)
				]
			})]
		}), /* @__PURE__ */ (0, X.jsx)(k, {
			meter: !0,
			label: z("manage:shared.termProgress", {
				term: s,
				value: N(t),
				total: n.toLocaleString()
			}),
			value: Ni(t, i),
			max: i
		})] }) : /* @__PURE__ */ (0, X.jsxs)("p", {
			className: "flex justify-between gap-3 text-body-2-regular text-text-secondary",
			children: [/* @__PURE__ */ (0, X.jsx)("span", { children: s }), /* @__PURE__ */ (0, X.jsx)("span", { children: z("manage:shared.unknown") })]
		})
	});
}
function Fi({ term: e, figure: t, unit: n }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-64 md:pr-6 md:pb-0",
		children: [
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, X.jsx)("b", {
				className: "text-display-4-medium tabular-nums text-text-primary",
				children: t
			}),
			/* @__PURE__ */ (0, X.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: n
			})
		]
	});
}
function Ii({ headline: e, children: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("div", {
		className: `${bi} md:flex-row md:gap-6`,
		children: [e, /* @__PURE__ */ (0, X.jsx)("div", {
			className: "min-w-0 grow",
			children: t
		})]
	});
}
function Li({ data: e }) {
	return e.by_loc.reduce((e, t) => e + t.videos, 0) ? /* @__PURE__ */ (0, X.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, X.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, X.jsx)(pi, {
				title: z("manage:stats.cloudAndLocal"),
				empty: Ci,
				rows: e.by_loc.map((e) => ({
					name: ne[e.k] ?? e.k,
					value: e.videos,
					bytes: e.bytes,
					mark: ue[e.k] || "database"
				}))
			}), /* @__PURE__ */ (0, X.jsx)(pi, {
				title: z("manage:shared.library"),
				empty: Oi,
				rows: e.by_library.map((e) => ({
					name: e.name,
					value: e.videos,
					bytes: e.bytes,
					mark: ue[e.icon] || e.icon || "database"
				}))
			})]
		}), /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, X.jsx)(B, {
					title: z("manage:shared.duration"),
					unit: xi,
					series: z("manage:processingTraffic.sourceVideos"),
					color: vi,
					rows: _t(e.by_length),
					empty: ki
				}),
				/* @__PURE__ */ (0, X.jsx)(B, {
					title: z("manage:shared.quality"),
					unit: xi,
					series: z("manage:processingTraffic.sourceVideos"),
					color: vi,
					rows: Le(e.by_quality),
					empty: Ai
				}),
				/* @__PURE__ */ (0, X.jsx)(B, {
					title: z("manage:stats.fileTypes"),
					unit: (e) => z("manage:stats.itemsUnit", { count: e }),
					series: z("manage:stats.itemsSeries"),
					color: vi,
					layout: "horizontal",
					rows: bt(e.by_medium),
					empty: Ci
				})
			]
		})]
	}) : /* @__PURE__ */ (0, X.jsx)(E, {
		icon: de,
		title: z("manage:stats.noVideosTitle"),
		actions: /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			href: "/subscriptions?tab=add",
			size: "small",
			children: z("manage:stats.newFollow")
		}), /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "primary",
			href: gi,
			size: "small",
			children: z("manage:shared.addMedia")
		})] }),
		children: Ci
	});
}
function Ri({ data: e }) {
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(On, {
		activity: e.play_activity,
		title: z("manage:stats.playTimes"),
		dailyTitle: z("manage:stats.dailyPlays"),
		words: {
			unit: Si,
			series: z("manage:shared.video"),
			cell: (e) => z("manage:stats.viewingCell", { count: e })
		},
		tone: 5,
		empty: ji
	}), /* @__PURE__ */ (0, X.jsx)(B, {
		title: z("manage:stats.plays"),
		unit: Si,
		series: z("manage:shared.video"),
		color: yi,
		rows: Pt(e.replays),
		empty: Mi
	})] });
}
function zi({ attribution: e, search: t }) {
	return /* @__PURE__ */ (0, X.jsx)("div", {
		className: "flex flex-col",
		children: Object.keys(f).map((n) => /* @__PURE__ */ (0, X.jsx)(Pi, {
			field: n,
			value: e[n],
			total: e.videos,
			search: t
		}, n))
	});
}
function Bi({ volume: e }) {
	let t = e.total, n = e.used ?? 0, r = Be(e, "label");
	return /* @__PURE__ */ (0, X.jsxs)("article", {
		className: "flex min-w-0 flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [
			/* @__PURE__ */ (0, X.jsxs)("header", {
				className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
				children: [/* @__PURE__ */ (0, X.jsx)("h3", {
					className: "min-w-0 break-words",
					children: r
				}), t == null ? e.online ? /* @__PURE__ */ (0, X.jsx)(Oe, { children: z("manage:stats.capacityNotFound") }) : /* @__PURE__ */ (0, X.jsx)(Pn, { online: !1 }) : /* @__PURE__ */ (0, X.jsxs)("b", {
					className: "whitespace-nowrap tabular-nums",
					children: [P(n), /* @__PURE__ */ (0, X.jsx)("span", {
						className: "ml-1.5 text-caption-1-regular text-text-secondary",
						children: Tt(n, t)
					})]
				})]
			}),
			t == null ? null : /* @__PURE__ */ (0, X.jsx)(k, {
				meter: !0,
				label: z("manage:stats.volumeUsage", { volume: r }),
				value: Ni(n, Math.max(t, 1)),
				max: Math.max(t, 1)
			}),
			/* @__PURE__ */ (0, X.jsxs)("p", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: [/* @__PURE__ */ (0, X.jsx)("span", {
					className: "min-w-0 break-words",
					children: e.root ?? z("manage:stats.notMapped")
				}), t == null ? null : /* @__PURE__ */ (0, X.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: z("manage:stats.volumeFreeTotal", {
						free: P(e.free ?? 0),
						total: P(t)
					})
				})]
			})
		]
	});
}
function Vi({ volumes: e }) {
	return e.length ? /* @__PURE__ */ (0, X.jsx)("div", {
		className: "flex flex-col",
		children: e.map((e) => /* @__PURE__ */ (0, X.jsx)(Bi, { volume: e }, `${e.kind}:${e.label}`))
	}) : /* @__PURE__ */ (0, X.jsx)(E, {
		icon: ke,
		title: z("manage:stats.noStorageTitle"),
		actions: /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "primary",
			href: gi,
			size: "small",
			children: z("manage:shared.addMedia")
		}),
		children: Di
	});
}
function Hi({ tags: e, tagLabel: t, onTag: n, hasMedia: r }) {
	return e.length ? /* @__PURE__ */ (0, X.jsx)(kn, {
		previewCount: _i,
		className: "inline-grid w-full gap-x-6 gap-y-1 sm:grid-cols-2",
		children: e.map((e, r) => /* @__PURE__ */ (0, X.jsx)("li", {
			className: "min-w-0",
			children: /* @__PURE__ */ (0, X.jsxs)("button", {
				type: "button",
				onClick: () => n(e.k),
				className: "flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
				children: [
					/* @__PURE__ */ (0, X.jsx)("span", {
						className: "w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary",
						children: r + 1
					}),
					/* @__PURE__ */ (0, X.jsx)("span", {
						className: "min-w-0 grow text-body-2-regular break-words text-text-primary",
						children: t(e.k)
					}),
					/* @__PURE__ */ (0, X.jsx)("b", {
						className: "text-body-2-medium tabular-nums text-text-secondary",
						children: e.n.toLocaleString()
					})
				]
			})
		}, `${e.k}:${r}`))
	}) : /* @__PURE__ */ (0, X.jsx)(E, {
		icon: vt,
		title: z("manage:stats.noContentTagsTitle"),
		actions: /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			href: r ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: z(r ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: wi
	});
}
var Ui = [{
	id: "progress",
	label: z("catalog:catalogList.watchProgress"),
	min: 180,
	width: 240,
	value: En,
	render: (e) => {
		let t = En(e);
		return /* @__PURE__ */ (0, X.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-1",
			children: [/* @__PURE__ */ (0, X.jsx)(k, {
				meter: !0,
				label: z("manage:stats.watchedShare", { percent: t.toFixed(0) }),
				value: t
			}), /* @__PURE__ */ (0, X.jsxs)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: [
					z("manage:stats.watchedReached", {
						watched: t.toFixed(0),
						reached: jt(e).toFixed(0)
					}),
					" · ",
					Tn(e)
				]
			})]
		});
	}
}];
function Wi({ rows: e, hasMedia: t }) {
	return e.length ? /* @__PURE__ */ (0, X.jsx)(Zr, {
		preferenceId: "stats-recent",
		searchText: (e) => [e.name, e.creator].filter(Boolean).join(" "),
		label: z("manage:stats.recentlyWatched"),
		items: e,
		columns: Ui
	}) : /* @__PURE__ */ (0, X.jsx)(E, {
		icon: sn,
		title: z("manage:stats.noWatchHistoryTitle"),
		actions: /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			href: t ? "/" : "/settings/library",
			size: "small",
			children: z(t ? "manage:shared.browseCollection" : "manage:shared.addMedia")
		}),
		children: Ti
	});
}
function Gi({ sources: e, videos: t }) {
	return e.length ? /* @__PURE__ */ (0, X.jsx)("div", {
		className: "inline-grid w-full gap-x-8 gap-y-6 sm:grid-cols-2",
		children: e.map((e) => /* @__PURE__ */ (0, X.jsxs)("article", {
			className: "flex min-w-0 flex-col gap-1.5",
			children: [
				/* @__PURE__ */ (0, X.jsxs)("header", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, X.jsx)("h3", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.k
					}), /* @__PURE__ */ (0, X.jsxs)("b", {
						className: "text-body-2-medium whitespace-nowrap text-text-primary",
						children: [e.assets.toLocaleString(), /* @__PURE__ */ (0, X.jsx)("small", {
							className: "ml-1 text-caption-1-regular font-normal text-text-secondary",
							children: xi(e.assets)
						})]
					})]
				}),
				/* @__PURE__ */ (0, X.jsx)(k, {
					meter: !0,
					label: z("manage:stats.tagSourceCoverage", { source: e.k }),
					value: Ni(e.assets, Math.max(t, 1)),
					max: Math.max(t, 1)
				}),
				/* @__PURE__ */ (0, X.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: z("manage:stats.tagsCount", { count: e.n })
				})
			]
		}, e.k))
	}) : /* @__PURE__ */ (0, X.jsx)(E, {
		icon: vt,
		title: z("manage:stats.noTagSourcesTitle"),
		actions: /* @__PURE__ */ (0, X.jsx)(l, {
			variant: "secondary",
			href: t ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: z(t ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: Ei
	});
}
function $({ id: e, label: n, figure: r, detail: i, icon: a, accent: o }) {
	return /* @__PURE__ */ (0, X.jsx)(t, {
		id: e,
		className: en({
			interactive: !0,
			selectable: !0
		}),
		children: /* @__PURE__ */ (0, X.jsx)(De, {
			label: n,
			icon: a,
			accent: o,
			figure: r,
			footer: i
		})
	});
}
function Ki({ search: e = "", ...t }) {
	let n = Ge(e);
	return n ? /* @__PURE__ */ (0, X.jsx)(hi, {
		search: e,
		route: n
	}) : /* @__PURE__ */ (0, X.jsx)(qi, {
		...t,
		search: e
	});
}
function qi({ search: i, ...a }) {
	let [o, s] = (0, H.useState)(() => new URLSearchParams(i)), c = o.get("tab") || "inventory", l = o.get("breakdown") || "tags";
	function u(e, t) {
		let n = new URLSearchParams(o);
		n.set(e, t), s(n), Yt(R(n.toString(), {}), { replace: !0 });
	}
	let d = xn({
		queryKey: ye,
		queryFn: ({ signal: e }) => qe(e)
	}), f = d.data;
	if (!f) return /* @__PURE__ */ (0, X.jsx)(V, { children: d.isPending ? /* @__PURE__ */ (0, X.jsx)("div", {
		"data-skeleton": "",
		dangerouslySetInnerHTML: { __html: nn() }
	}) : /* @__PURE__ */ (0, X.jsx)(he, {
		titleKey: "manage:stats.loadFailedTitle",
		query: d
	}) });
	let p = f.consumption, m = f.storage_summary, h = f.by_loc.reduce((e, t) => e + t.videos, 0), g = f.by_loc.reduce((e, t) => e + t.bytes, 0), _ = gt(f.tag_cov) ? Tt(f.tag_cov, f.attribution.videos) : z("manage:shared.unknown"), v = `${N(f.tag_cov)} / ${f.attribution.videos.toLocaleString()}`, y = h > 0 || f.top_tags.length > 0 || f.recent.length > 0 || f.tag_source.length > 0;
	return /* @__PURE__ */ (0, X.jsxs)(V, { children: [
		d.error ? /* @__PURE__ */ (0, X.jsx)(he, {
			titleKey: "manage:stats.loadFailedTitle",
			query: d
		}) : null,
		/* @__PURE__ */ (0, X.jsxs)(n, {
			selectedKey: [
				"inventory",
				"viewing",
				"coverage",
				"storage"
			].includes(c) ? c : "inventory",
			onSelectionChange: (e) => u("tab", String(e)),
			className: "flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, X.jsxs)(r, {
					"aria-label": z("manage:stats.viewsLabel"),
					className: be,
					children: [
						/* @__PURE__ */ (0, X.jsx)($, {
							id: "inventory",
							label: z("manage:statsSkeleton.collection"),
							icon: Me,
							accent: 0,
							figure: h.toLocaleString(),
							detail: P(g)
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							id: "viewing",
							label: z("manage:shared.watched"),
							icon: Ae,
							accent: 1,
							figure: N(p.played),
							detail: Et(p.play_seconds)
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							id: "coverage",
							label: z("manage:statsSkeleton.contentTags"),
							icon: vt,
							accent: 2,
							figure: _,
							detail: v
						}),
						/* @__PURE__ */ (0, X.jsx)($, {
							id: "storage",
							label: z("manage:statsSkeleton.spaceUsed"),
							icon: ke,
							accent: 3,
							figure: z("manage:stats.volumeCount", { count: m.online }),
							detail: m.measured ? z("manage:stats.usedSize", { size: P(m.used) }) : z("manage:stats.capacityNotFound")
						})
					]
				}),
				/* @__PURE__ */ (0, X.jsx)(e, {
					id: "inventory",
					children: /* @__PURE__ */ (0, X.jsx)(Li, {
						data: f,
						...a
					})
				}),
				/* @__PURE__ */ (0, X.jsxs)(e, {
					id: "viewing",
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, X.jsx)(Ii, {
						headline: /* @__PURE__ */ (0, X.jsx)(Fi, {
							term: z("manage:stats.watchedTerm"),
							figure: N(p.played),
							unit: z("manage:stats.videosWithPlays", { count: p.played ?? 0 })
						}),
						children: /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "inline-grid w-full gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:stats.watchedInCollection"),
									value: p.library_played
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:stats.watchedOnline"),
									value: p.online_played
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:stats.climaxCount"),
									value: p.o_total
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:stats.skimmed"),
									value: p.skimmed
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:shared.like"),
									value: p.liked
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:stats.disliked"),
									value: p.dislike
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:stats.seenIt"),
									value: p.seen
								}),
								/* @__PURE__ */ (0, X.jsx)(Q, {
									term: z("manage:managePages.trash"),
									value: p.trash
								})
							]
						})
					}), /* @__PURE__ */ (0, X.jsx)(Ri, { data: f })]
				}),
				/* @__PURE__ */ (0, X.jsx)(e, {
					id: "coverage",
					children: /* @__PURE__ */ (0, X.jsx)(Ii, {
						headline: /* @__PURE__ */ (0, X.jsx)(Fi, {
							term: z("manage:stats.contentTagCoverage"),
							figure: _,
							unit: v
						}),
						children: /* @__PURE__ */ (0, X.jsx)(zi, {
							attribution: f.attribution,
							search: o.toString()
						})
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(e, {
					id: "storage",
					children: /* @__PURE__ */ (0, X.jsx)(Ii, {
						headline: /* @__PURE__ */ (0, X.jsx)(Fi, {
							term: z("manage:statsSkeleton.spaceUsed"),
							figure: m.measured.toLocaleString(),
							unit: z("manage:stats.volumesMeasured", { count: m.measured })
						}),
						children: /* @__PURE__ */ (0, X.jsx)(Vi, {
							volumes: f.storage_volumes,
							...a
						})
					})
				})
			]
		}),
		y ? /* @__PURE__ */ (0, X.jsxs)(n, {
			selectedKey: [
				"tags",
				"recent",
				"sources"
			].includes(l) ? l : "tags",
			onSelectionChange: (e) => u("breakdown", String(e)),
			className: `${ze({ padding: "none" })} flex flex-col`,
			children: [
				/* @__PURE__ */ (0, X.jsx)("div", {
					className: "px-4 pt-3",
					children: /* @__PURE__ */ (0, X.jsxs)(xe, {
						"aria-label": z("manage:stats.breakdownsLabel"),
						className: ve,
						children: [
							/* @__PURE__ */ (0, X.jsx)(t, {
								id: "tags",
								className: _e,
								children: z("manage:statsSkeleton.contentTags")
							}),
							/* @__PURE__ */ (0, X.jsx)(t, {
								id: "recent",
								className: _e,
								children: z("manage:stats.recentlyWatched")
							}),
							/* @__PURE__ */ (0, X.jsx)(t, {
								id: "sources",
								className: _e,
								children: z("manage:stats.tagSources")
							})
						]
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(e, {
					id: "tags",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, X.jsx)(Hi, {
						tags: f.top_tags,
						hasMedia: h > 0,
						...a
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(e, {
					id: "recent",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, X.jsx)(Wi, {
						rows: f.recent,
						hasMedia: h > 0
					})
				}),
				/* @__PURE__ */ (0, X.jsx)(e, {
					id: "sources",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, X.jsx)(Gi, {
						sources: f.tag_source,
						videos: f.attribution.videos
					})
				})
			]
		}) : null
	] });
}
export { Ki as StatsPage };

//# debugId=97063581-b798-42be-a8f1-9a7ce43af825