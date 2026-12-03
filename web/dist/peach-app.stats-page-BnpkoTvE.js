(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "7aca5fc3-81a3-408b-83ee-d6198885b92f", e._sentryDebugIdIdentifier = "sentry-dbid-7aca5fc3-81a3-408b-83ee-d6198885b92f");
	} catch {}
})();
import { $b4f18e3395fe64d7$export$3d96ec278d3efce4 as e, $b4f18e3395fe64d7$export$3e41faf802a29e71 as t, $b4f18e3395fe64d7$export$b2539bed5023c21c as n, $b4f18e3395fe64d7$export$e51a686c67fdaa2d as r, AnimatedItems as i, BC as a, Breadcrumb as o, BreadcrumbItem as s, Button as c, ButtonLink as l, CHART_CARD as u, CHART_COLORS as d, COVERAGE_LABELS as f, Cell as p, ChartBackground as m, ChartContainer as h, ChartEmpty as g, ChartLegend as _, ChartLegendContent as v, ChartTip as y, ChartTooltip as b, ChartTooltipContent as x, DataLabelColorsContextProvider as S, DataLabelThemeContextProvider as C, DataTable as w, DefaultZIndexes as T, EmptyState as E, EntryFillDefinitions as ee, FillObjectDefinition as te, IndexSearch as D, LOC as ne, LabelListFromLabelProp as re, Layer as O, LinkButton as ie, ListCredits as ae, ListIdentity as oe, ListLibrary as se, ListPeople as ce, LoadingIndicator as le, MEDIA_SOURCE_ICONS as ue, NR as de, OpenDetailsIcon as fe, PolarLabelListContextProvider as pe, Progress as k, QueryErrorNote as me, RegisterGraphicalItemId as he, SEGMENT as ge, SEGMENTED_TRACK as _e, STATS_KEY as ve, STAT_STRIP as ye, Sector as A, SegmentedTabList as be, SetPolarGraphicalItem as xe, SetPolarLegendPayload as Se, SetTooltipEntrySettings as Ce, Shape as we, SourceMark as Te, StatusLabel as Ee, Xc as De, Xt as Oe, ZIndexLayer as ke, _8 as Ae, __toESM as je, adaptEventsOfChild as Me, appSettingsStore as Ne, arrayTooltipSearcher as Pe, bandRows as Fe, busyProps as Ie, cardClass as Le, catalogHref as j, clsx as Re, codedText as ze, combineAllBarPositions as Be, combineBarPosition as Ve, combineBarSizeList as He, combineStackedData as Ue, coverageRoute as We, createSelector as M, entityPath as Ge, fetchStats as Ke, findAllByType as qe, fmtCount as N, fmtSize as P, getActiveStyleOverrides as Je, getBandSizeOfAxis as F, getBaseValueOfBar as Ye, getCateCoordinateOfBar as Xe, getColorsCount as Ze, getEntryColor as Qe, getEntryFillId as $e, getEntryFillObject as et, getEntryShapeColors as tt, getEntryStyleOverrides as nt, getFillUrl as rt, getNormalizedStackId as it, getSeriesFillId as at, getTooltipNameProp as ot, getValueByDataKey as st, getZIndexFromUnknown as ct, hasEntryFillObjects as lt, i2 as ut, interpolate as dt, isCategoricalAxis as ft, isNullish as pt, javDisplayName as mt, javTitleHtml as ht, known as gt, lengthRows as _t, mM as I, matchAppend as vt, mathSign as L, mediumRows as yt, noop as bt, omit as xt, omitEntrySvgProps as St, peachHistory$1 as Ct, percentText as wt, playedFor as Tt, radialArc as Et, radialBarSize as Dt, radialCeiling as Ot, radialSlices as kt, reachedShare as At, readEntryFill as jt, rememberPageSize as Mt, replayRows as Nt, require_jsx_runtime as Pt, require_react as Ft, resolveDefaultProps as It, selectActiveTooltipIndex as Lt, selectAngleAxis as Rt, selectBarCategoryGap as zt, selectBarGap as Bt, selectChartDataAndAlwaysIgnoreIndexes as Vt, selectChartDataWithIndexes as Ht, selectChartLayout as R, selectPolarViewBox as Ut, selectRadiusAxis as Wt, selectRootBarSize as Gt, selectRootMaxBarSize as Kt, settingsPath as qt, shellNavigate as Jt, showToast$1 as Yt, sliceConfig as Xt, sliceKey as Zt, splitFill as Qt, statHostClass as $t, statsItemsQuery as en, statsPath as z, statsSkeleton as tn, svgPropertiesNoEvents as nn, svgPropertiesNoEventsFromUnknown as rn, t as B, truncateByDomain as an, uo as on, updateManagedRoute as sn, useAction as cn, useAnimationCallbacks as ln, useAppSelector as un, useBackwardsCompatibleTheme as dn, useCatalogArtworkWindow as fn, useEffectiveDataKey as pn, useGraphicalItemIdentity as mn, useGraphicalItemThemeFill as hn, useMouseClickItemDispatch as gn, useMouseEnterItemDispatch as _n, useMouseLeaveItemDispatch as vn, usePolarChartLayout as yn, useQuery as bn, useSeriesLabelThemeResolver as xn, useThemedActiveStyles as Sn, useUnthemedColors as Cn, watchNote as wn, watchedShare as Tn, withEntryFillColor as En } from "./peach-app.js";
import { ActivityHeat as Dn, BarCard as V, ExpandableRanking as On, PolarAngleAxis as kn, selectPolarAxisScale as An, selectPolarAxisTicks as jn, selectPolarGraphicalItemAxisTicks as Mn } from "./peach-app.expandable-ranking-C7fLvC66.js";
import { ConnectionStatus as Nn } from "./peach-app.connection-status-C8hVIgjG.js";
import { Page as Pn } from "./peach-app.page-QAncjzM1.js";
import { SnapshotStat as Fn } from "./peach-app.snapshot-stat-B-zhK0df.js";
import { PolarChart as In, defaultPolarChartProps as Ln, selectPolarStackGroups as Rn, selectUnfilteredPolarItems as zn } from "./peach-app.PolarChart-CeCYLBHr.js";
// node_modules/recharts/es6/util/RadialBarUtils.js
var H = /* @__PURE__ */ je(Ft()), Bn = ["option"];
function Vn(e, t) {
	if (e == null) return {};
	var n, r, i = Hn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Hn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Un = A;
function Wn(e) {
	return typeof e == "string" ? parseInt(e, 10) : e;
}
function Gn(e) {
	var t = e.option, n = Vn(e, Bn);
	return /*#__PURE__*/ H.createElement(we, {
		option: t,
		DefaultShape: Un,
		shapeProps: n
	});
}
// node_modules/recharts/es6/state/selectors/radialBarSelectors.js
function Kn(e, t) {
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
		t % 2 ? Kn(Object(n), !0).forEach(function(t) {
			qn(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Kn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function qn(e, t, n) {
	return (t = Jn(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Jn(e) {
	var t = Yn(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Yn(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var W = M([(e, t) => Wt(e, t), (e, t) => An(e, "radiusAxis", t)], (e, t) => {
	if (e != null && t != null) return U(U({}, e), {}, { scale: t });
}), Xn = (e, t) => Mn(e, "radiusAxis", t, !1), G = M([(e, t, n) => Rt(e, n), (e, t, n) => An(e, "angleAxis", n)], (e, t) => {
	if (e != null && t != null) return U(U({}, e), {}, { scale: t });
}), Zn = (e, t, n) => jn(e, "angleAxis", n, !1), Qn = M([zn, (e, t, n, r) => r], (e, t) => {
	if (e.some((e) => e.type === "radialBar" && t.dataKey === e.dataKey && t.stackId === e.stackId)) return t;
}), $n = M([
	R,
	W,
	Xn,
	G,
	Zn
], (e, t, n, r, i) => ft(e, "radiusAxis") ? F(t, n, !1) : F(r, i, !1)), er = M([
	G,
	W,
	R
], (e, t, n) => {
	var r = n === "radial" ? e : t;
	if (r != null && r.scale != null) return Ye({ numericAxis: r });
}), tr = (e, t, n, r, i) => i, nr = (e, t, n, r, i) => n, rr = (e, t, n, r, i) => t, ir = (e, t, n, r, i) => r.maxBarSize, ar = (e) => e.type === "radialBar", or = M([
	R,
	zn,
	nr,
	rr
], (e, t, n, r) => t.filter((t) => e === "centric" ? t.angleAxisId === n : t.radiusAxisId === r).filter((e) => e.hide === !1).filter(ar)), sr = M([
	or,
	Gt,
	() => void 0
], He), cr = M([
	R,
	Kt,
	G,
	Zn,
	W,
	Xn,
	ir
], (e, t, n, r, i, a, o) => {
	var s = pt(o) ? t : o;
	return e === "centric" ? F(n, r, !0) ?? s ?? 0 : F(i, a, !0) ?? s ?? 0;
}), lr = M([
	sr,
	Kt,
	Bt,
	zt,
	cr,
	$n,
	ir
], Be), ur = M([lr, Qn], Ve), dr = M([(e, t, n) => R(e) === "centric" ? Rn(e, "radiusAxis", t) : Rn(e, "angleAxis", n), Qn], Ue), fr = M([
	G,
	Zn,
	W,
	Xn,
	Ht,
	Qn,
	$n,
	R,
	er,
	Ut,
	tr,
	ur,
	dr
], (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
	var p = i.chartData, m = i.dataStartIndex, h = i.dataEndIndex;
	if (a == null || n == null || e == null || p == null || o == null || d == null || s !== "centric" && s !== "radial" || r == null || l == null) return [];
	var g = a.dataKey, _ = a.minAngle, v = a.minPointSize, y = l.cx, b = l.cy, x = l.startAngle, S = l.endAngle;
	return Ir({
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
}), pr = M([Vt, (e, t) => t], (e, t) => {
	var n = e.chartData, r = e.dataStartIndex, i = e.dataEndIndex;
	if (n == null) return [];
	var a = n.slice(r, i + 1);
	return a.length === 0 ? [] : a.map((e) => ({
		type: t,
		value: e.name,
		payload: e
	}));
}), mr = [
	"shape",
	"activeShape",
	"cornerRadius",
	"id",
	"unthemedColors",
	"themedActiveStyles",
	"fillObject"
], hr = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], gr = ["value", "background"];
function K() {
	return K = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, K.apply(null, arguments);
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
var Cr = [], wr = [];
function Tr(e) {
	var t = e.showLabels, n = e.sectors, r = e.fill, i = e.stroke, a = e.unthemedColors, o = e.children, s = H.useMemo(() => ({
		hasFilledShapes: !0,
		getShapeColors: (e) => tt(n[e], r, i, a)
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
	return /*#__PURE__*/ H.createElement(pe, { value: t ? c : void 0 }, /*#__PURE__*/ H.createElement(S, { value: s }, o));
}
function Er(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = e.showLabels, i = e.animationElapsedTime, a = e.isAnimating, o = e.isEntrance, s = n.shape, c = n.activeShape, l = n.cornerRadius, u = n.id, d = n.unthemedColors, f = n.themedActiveStyles, p = n.fillObject, m = xr(n, mr), h = nn(m), g = p == null ? h : q(q({}, h), {}, { fill: rt(at(u)) }), _ = un(Lt), v = n.onMouseEnter, y = n.onClick, b = n.onMouseLeave, x = xr(n, hr), S = _n(v, n.dataKey, u), C = vn(b), w = gn(y, n.dataKey, u);
	return t == null ? null : /*#__PURE__*/ H.createElement(Tr, {
		showLabels: r,
		sectors: t,
		fill: m.fill,
		stroke: m.stroke,
		unthemedColors: d
	}, t.map((e, t) => {
		var n = !!(c && _ === String(t)), r = S(e, t), p = C(e, t), h = w(e, t), v = q(q(q(q(q(q(q({}, g), {}, { cornerRadius: Wn(l) }, nt(e, d)), e), jt(e.payload).fillObject == null ? void 0 : { fill: rt($e(u, t)) }), n ? Je(c, f, e) : void 0), Me(x, e, t)), {}, {
			onMouseEnter: r,
			onMouseLeave: p,
			onClick: h,
			className: Re("recharts-radial-bar-sector", e.className),
			forceCornerRadius: m.forceCornerRadius,
			cornerIsExternal: m.cornerIsExternal,
			animationElapsedTime: i,
			isAnimating: a,
			isEntrance: o,
			isActive: n,
			option: n && c != null ? c : s,
			index: t
		});
		return n ? /*#__PURE__*/ H.createElement(ke, {
			zIndex: T.activeBar,
			key: `sector-${t}`
		}, /*#__PURE__*/ H.createElement(Gn, v)) : /*#__PURE__*/ H.createElement(Gn, K({ key: `sector-${t}` }, v));
	}), /*#__PURE__*/ H.createElement(re, { label: n.label }), n.children);
}
var Dr = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [q(q({}, e.next), {}, {
	startAngle: dt(e.prev.startAngle, e.next.startAngle, t),
	endAngle: dt(e.prev.endAngle, e.next.endAngle, t)
})] : [q(q({}, e.next), {}, { endAngle: dt(e.next.startAngle, e.next.endAngle, t) })]);
function Or(e) {
	var t = e.props, n = e.previousSectorsRef, r = t.sectors, a = t.isAnimationActive, o = t.animationBegin, s = t.animationDuration, c = t.animationEasing, l = t.onAnimationStart, u = t.onAnimationEnd, d = ln(l, u), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = yn();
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
	}, (e, n, r) => /*#__PURE__*/ H.createElement(Er, {
		sectors: e,
		allOtherRadialBarProps: t,
		showLabels: !f,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: r
	}));
}
function kr(e) {
	var t = (0, H.useRef)(null);
	return /*#__PURE__*/ H.createElement(Or, {
		props: e,
		previousSectorsRef: t
	});
}
function Ar(e) {
	var t = e.legendType, n = e.fill, r = e.stroke, i = e.unthemedColors, a = e.fillObject, o = e.children, s = H.useMemo(() => qe(o, p), [o]), c = un((e) => pr(e, t)), l = H.useMemo(() => c?.map((e, t) => {
		var o = q(q({}, e.payload), s[t]?.props);
		return q(q({}, e), {}, {
			color: Qe(o, n, r, i),
			fill: et(o, a)
		});
	}) ?? wr, [
		c,
		s,
		n,
		r,
		i,
		a
	]);
	return /*#__PURE__*/ H.createElement(Se, { legendPayload: l });
}
var jr = /*#__PURE__*/ H.memo((e) => {
	var t = e.dataKey, n = e.sectors, r = e.stroke, i = e.strokeWidth, a = e.name, o = e.hide, s = e.fill, c = e.tooltipType, l = e.formatter, u = e.id, d = e.unthemedColors, f = {
		dataDefinedOnItem: n,
		getPosition: bt,
		getEntryColor: (e) => Qe(e, s, r, d),
		settings: {
			graphicalItemId: u,
			stroke: r,
			strokeWidth: i,
			fill: s,
			nameKey: void 0,
			dataKey: t,
			name: ot(a, t),
			hide: o,
			type: c,
			color: s,
			unit: "",
			formatter: l
		}
	};
	return /*#__PURE__*/ H.createElement(Ce, { tooltipEntrySettings: f });
}), Mr = { fill: "#eee" };
function Nr(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = n.cornerRadius, i = n.background, a = rn(i), o = dn((e) => e.barBackground, a ?? {}, Mr);
	return t == null ? null : /*#__PURE__*/ H.createElement(ke, { zIndex: ct(i, T.barBackground) }, t.map((e, t) => {
		e.value;
		var s = e.background, c = xr(e, gr);
		if (!s) return null;
		var l = q(q(q(q(q(q({ cornerRadius: Wn(r) }, St(c)), o), s), a), Me(n, e, t)), {}, {
			index: t,
			className: Re("recharts-radial-bar-background-sector", a?.className == null ? void 0 : String(a.className)),
			option: /*#__PURE__*/ H.isValidElement(i) || typeof i == "function" ? i : s,
			isActive: !1
		});
		return /*#__PURE__*/ H.createElement(Gn, K({ key: `background-${c.cx}-${c.cy}-${c.innerRadius}-${c.outerRadius}-${c.startAngle}-${c.endAngle}-${t}` }, l));
	}));
}
var Pr = class extends H.PureComponent {
	renderBackground(e) {
		return /*#__PURE__*/ H.createElement(Nr, {
			sectors: e,
			allOtherRadialBarProps: this.props
		});
	}
	render() {
		var e = this.props, t = e.hide, n = e.sectors, r = e.className, i = e.background, a = e.fillObject, o = e.id, s = e.fill, c = e.stroke, l = e.unthemedColors;
		if (t) return null;
		var u = Re("recharts-area", r), d = lt(n.map((e) => e.payload));
		return /*#__PURE__*/ H.createElement(ke, { zIndex: this.props.zIndex }, /*#__PURE__*/ H.createElement(O, { className: u }, (a != null || d) && /*#__PURE__*/ H.createElement("defs", null, a != null && /*#__PURE__*/ H.createElement(te, {
			id: at(o),
			fillObject: a,
			color: s
		}), d && /*#__PURE__*/ H.createElement(ee, {
			id: o,
			entries: n.map((e, t) => ({
				index: t,
				payload: e.payload,
				color: tt(e.payload, s, c, l).fill
			}))
		})), i && /*#__PURE__*/ H.createElement(O, { className: "recharts-radial-bar-background" }, this.renderBackground(n)), /*#__PURE__*/ H.createElement(O, { className: "recharts-radial-bar-sectors" }, /*#__PURE__*/ H.createElement(kr, this.props))));
	}
};
function Fr(e) {
	var t = H.useMemo(() => qe(e.children, p), [e.children]), n = H.useMemo(() => ({
		data: void 0,
		hide: !1,
		id: e.id,
		dataKey: e.dataKey,
		minAngle: e.minAngle,
		minPointSize: e.minPointSize,
		stackId: it(e.stackId),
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
	]), r = un((r) => fr(r, e.radiusAxisId, e.angleAxisId, n, t)) ?? Cr;
	return /*#__PURE__*/ H.createElement(H.Fragment, null, /*#__PURE__*/ H.createElement(jr, {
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
	}), /*#__PURE__*/ H.createElement(Pr, K({}, e, { sectors: r })));
}
var J = {
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: vt,
	animationInterpolateFn: Dr,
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
	shape: Un,
	zIndex: T.bar
};
function Ir(e) {
	var t = e.displayedData, n = e.stackedData, r = e.dataStartIndex, i = e.stackedDomain, a = e.dataKey, o = e.baseValue, s = e.layout, c = e.radiusAxis, l = e.radiusAxisTicks, u = e.bandSize, d = e.pos, f = e.angleAxis, p = e.minAngle, m = e.minPointSize, h = e.cx, g = e.cy, _ = e.angleAxisTicks, v = e.cells, y = e.startAngle, b = e.endAngle;
	return _ == null || l == null ? Cr : (t ?? []).map((e, t) => {
		var x = typeof e == "object" && e ? xt(e, ["id"]) : e, S, C, w, T, E, ee;
		if (n ? S = an(n[r + t], i) : (S = st(e, a), Array.isArray(S) || (S = [o, S])), s === "radial") {
			T = f.scale.map(S[0]) ?? y;
			var te = f.scale.map(S[1]);
			if (E = te ?? T, C = Xe({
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
					var ne = L(D || m) * (Math.abs(m) - Math.abs(D));
					E += ne, D = E - T;
				}
				if (Math.abs(p) > 0 && D !== 0 && Math.abs(D) < Math.abs(p)) {
					var re = L(D) * (Math.abs(p) - Math.abs(D));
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
		} else if (C = c.scale.map(S[0]), w = c.scale.map(S[1]), T = Xe({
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
				var ie = L(O || m) * (Math.abs(m) - Math.abs(O));
				w += ie;
			}
		}
		return En(q(q(q({}, x), ee), {}, {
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
function Lr(e) {
	var t = Qt(e.fill), n = t.color, r = t.fillObject, i = q(q({}, e), {}, { fill: n }), a = pn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? J.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? J.radiusAxisId
	}), o = mn(a, i), s = hn(a, i), c = r ?? s, l = xn(o), u = Cn(i), d = Sn(o, i), f = dn(o, i, void 0), p = It(q(q({}, i), {}, { dataKey: a }), J), m = i.fill ?? f?.fill, h = i.stroke ?? f?.stroke, g = i.strokeWidth ?? f?.strokeWidth, _ = i.strokeOpacity ?? f?.strokeOpacity, v = i.strokeDasharray ?? f?.strokeDasharray, y = i.fillOpacity ?? f?.fillOpacity, b = {};
	return m !== void 0 && (b.fill = m), h !== void 0 && (b.stroke = h), g !== void 0 && (b.strokeWidth = g), _ !== void 0 && (b.strokeOpacity = _), v !== void 0 && (b.strokeDasharray = v), y !== void 0 && (b.fillOpacity = y), /*#__PURE__*/ H.createElement(he, {
		id: p.id,
		type: "radialBar"
	}, (e) => /*#__PURE__*/ H.createElement(H.Fragment, null, /*#__PURE__*/ H.createElement(xe, {
		type: "radialBar",
		id: e,
		data: void 0,
		dataKey: p.dataKey,
		hide: p.hide ?? J.hide,
		angleAxisId: p.angleAxisId ?? J.angleAxisId,
		radiusAxisId: p.radiusAxisId ?? J.radiusAxisId,
		stackId: it(p.stackId),
		barSize: p.barSize,
		minAngle: p.minAngle,
		minPointSize: p.minPointSize,
		maxBarSize: p.maxBarSize
	}), /*#__PURE__*/ H.createElement(Ar, {
		legendType: p.legendType,
		fill: b.fill,
		stroke: b.stroke,
		unthemedColors: u,
		fillObject: c
	}, p.children), /*#__PURE__*/ H.createElement(C, { value: l }, /*#__PURE__*/ H.createElement(Fr, K({}, p, b, {
		id: e,
		fillObject: c,
		unthemedColors: u,
		themedActiveStyles: d
	})))));
}
Lr.displayName = "RadialBar";
// node_modules/recharts/es6/chart/RadialBarChart.js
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
var Ur = ["axis", "item"], Wr = zr(zr({}, Ln), {}, {
	layout: "radial",
	startAngle: 0,
	endAngle: 360
}), Gr = /*#__PURE__*/ (0, H.forwardRef)((e, t) => {
	var n = It(e, Wr);
	return /*#__PURE__*/ H.createElement(In, {
		chartName: "RadialBarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Ur,
		tooltipPayloadSearcher: Pe,
		categoricalChartProps: n,
		ref: t
	});
}), Y = Pt(), Kr = (e) => `${e.kind ?? "library"}:${e.id}`, qr = (e) => `/${e.kind === "online" ? "posts" : "assets"}/${e.id}`, Jr = (e) => ({
	...e,
	name: e.name || "",
	creator: e.creator || "",
	code: e.code || ""
}), Yr = {
	displayName: mt,
	titleHtml: ht
}, Xr = (e, t) => Ct.push(Ge(e, t)), Zr = () => Ct.push("/?owner=none");
function Qr({ row: e }) {
	let t = Jr(e);
	if (e.kind !== "online" || t.creator_entity) return /* @__PURE__ */ (0, Y.jsx)(ce, {
		item: e.kind === "online" && t.creator_entity ? {
			...t,
			creator: t.creator_entity.name || t.creator || ""
		} : t,
		selectMode: !1,
		openEntity: Xr,
		openUnowned: Zr
	});
	let n = e.author_name || e.creator, r = e.author_key ? "/follow?" + new URLSearchParams({ author: e.author_key }) : "";
	return /* @__PURE__ */ (0, Y.jsx)(ae, {
		avatar: e.author_avatar_url ? /* @__PURE__ */ (0, Y.jsx)("span", {
			"data-media-avatar": "",
			children: /* @__PURE__ */ (0, Y.jsx)("img", {
				src: e.author_avatar_url,
				alt: "",
				loading: "lazy"
			})
		}) : null,
		cast: null,
		children: r ? /* @__PURE__ */ (0, Y.jsx)("a", {
			href: r,
			"data-media-who": "",
			children: n || e.author_key
		}) : n || "—"
	});
}
function $r({ columns: e, selectionScope: t = "", ...n }) {
	let [r, i] = (0, H.useState)({
		scope: t,
		ids: []
	});
	r.scope !== t && i({
		scope: t,
		ids: []
	});
	let o = cn(), s = fn(), l = (e) => mt(Jr(e), e.catalog_title || e.name || "") || B("catalog:catalogList.untitled"), u = (e) => void o.run("copy", () => navigator.clipboard.writeText(e.map((e) => new URL(qr(e), location.origin).href).join("\n")), () => Yt("stats-copy", {
		html: B("shell:shared.copied"),
		timeout: 3e3,
		alert: !1,
		action: null
	}));
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(w, {
		...n,
		panel: !1,
		mediaRows: !0,
		unit: B("catalog:catalogList.footerUnit"),
		columns: [
			{
				id: "title",
				label: B("manage:shared.video"),
				min: 230,
				width: 400,
				value: l,
				render: (e) => /* @__PURE__ */ (0, Y.jsx)(oe, {
					item: {
						...Jr(e),
						name: e.catalog_title || e.name || ""
					},
					helpers: Yr,
					href: qr(e),
					javImage: Ne().value.javImage,
					watchArtwork: n.items.length >= 50 && typeof IntersectionObserver < "u" ? s : void 0
				})
			},
			{
				id: "people",
				label: B("catalog:shared.performers"),
				width: 210,
				min: 140,
				render: (e) => /* @__PURE__ */ (0, Y.jsx)(Qr, { row: e })
			},
			...e
		],
		rowId: Kr,
		rowLabel: l,
		selected: r.ids,
		onSelected: (e) => i({
			scope: t,
			ids: e
		}),
		contextOperations: (e) => [{
			id: "open",
			label: B("catalog:mediaActions.open"),
			icon: fe,
			run: () => Ct.push(qr(e))
		}, {
			id: "copy",
			label: B("cleanup:links.copyLink"),
			icon: a,
			run: () => u([e])
		}],
		controls: (e) => /* @__PURE__ */ (0, Y.jsx)(c, {
			size: "small",
			variant: "secondary",
			...Ie(o.busy === "copy"),
			onClick: () => u(e),
			children: B("cleanup:links.copyLink")
		})
	}), o.error ? /* @__PURE__ */ (0, Y.jsx)("p", {
		role: "alert",
		className: "text-body-2-regular text-text-error-primary",
		children: o.error
	}) : null] });
}
// src/react/evilcharts/registry/charts/recharts-radial-chart.tsx
var ei = "30%", ti = "100%", ni = 5, ri = 14, ii = 5, ai = 1500, oi = (0, H.createContext)(null);
function si() {
	let e = (0, H.use)(oi);
	if (!e) throw Error("Radial chart parts (<RadialBar />, <Tooltip />, …) must be used within <EvilRadialChart />");
	return e;
}
function X({ config: e, data: t, nameKey: n, children: r, className: i, chartProps: a, variant: o = "full", max: s, innerRadius: c = ei, outerRadius: l = ti, defaultSelectedDataKey: u = null, onSelectionChange: d, isLoading: f = !1, backgroundVariant: p }) {
	let g = (0, H.useId)().replace(/:/g, ""), [_, v] = (0, H.useState)(u), y = di(f), b = ci(o), x = (0, H.useCallback)((e, t) => {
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
	return /* @__PURE__ */ (0, Y.jsx)(oi, {
		value: C,
		children: /* @__PURE__ */ (0, Y.jsxs)(h, {
			className: i,
			config: e,
			children: [/* @__PURE__ */ (0, Y.jsx)(le, { isLoading: f }), /* @__PURE__ */ (0, Y.jsxs)(Gr, {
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
					s != null && s > 0 && /* @__PURE__ */ (0, Y.jsx)(kn, {
						type: "number",
						domain: [0, s],
						tick: !1,
						axisLine: !1
					}),
					p && /* @__PURE__ */ (0, Y.jsx)(m, { variant: p }),
					r,
					f && /* @__PURE__ */ (0, Y.jsx)(fi, {}),
					/* @__PURE__ */ (0, Y.jsx)("defs", { children: /* @__PURE__ */ (0, Y.jsx)(li, {
						config: e,
						chartId: g
					}) })
				]
			})]
		})
	});
}
function ci(e) {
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
var li = ({ config: e, chartId: t }) => /* @__PURE__ */ (0, Y.jsx)(Y.Fragment, { children: Object.entries(e).map(([e, n]) => {
	let r = Ze(n);
	return /* @__PURE__ */ (0, Y.jsx)("linearGradient", {
		id: `${t}-radial-colors-${e}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${e}-0)`
		}), /* @__PURE__ */ (0, Y.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${e}-0)`
		})] }) : Array.from({ length: r }, (t, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, Y.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${e}-${n}, var(--color-${e}-0))`
			}, i);
		})
	}, `${t}-radial-colors-${e}`);
}) });
function ui() {
	return Array.from({ length: ii }, (e, t) => ({
		name: `loading${t}`,
		value: 40 + Math.random() * 60
	}));
}
function di(e) {
	let [t, n] = (0, H.useState)(0);
	return (0, H.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			n((e) => e + 1);
		}, ai);
		return () => clearInterval(t);
	}, [e]), (0, H.useMemo)(() => ui(), [t]);
}
var fi = () => /* @__PURE__ */ (0, Y.jsx)(Lr, {
	dataKey: "value",
	cornerRadius: ni,
	barSize: ri,
	background: !0,
	isAnimationActive: !0,
	animationDuration: ai,
	animationEasing: "ease-in-out",
	shape: (e) => /* @__PURE__ */ (0, Y.jsx)(A, {
		...e,
		fill: "currentColor",
		fillOpacity: .25
	})
});
X.RadialBar = function({ dataKey: e, cornerRadius: t = ni, barSize: n = ri, showBackground: r = !0, isClickable: i = !1, radialBarProps: a }) {
	let { nameKey: o, isLoading: s, selectedBar: c, selectBar: l } = si();
	return s ? null : /* @__PURE__ */ (0, Y.jsx)(Lr, {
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
			return /* @__PURE__ */ (0, Y.jsx)(A, {
				...e,
				opacity: i && !n ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...a
	});
}, X.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { nameKey: r, isLoading: i } = si();
	return i ? null : /* @__PURE__ */ (0, Y.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, Y.jsx)(x, {
			nameKey: r,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, X.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, isLoading: a, selectedBar: o, selectBar: s } = si();
	return a ? null : /* @__PURE__ */ (0, Y.jsx)(_, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, Y.jsx)(v, {
			selected: o,
			onSelectChange: s,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
};
// src/react/stats/radial-card.tsx
var pi = [
	"bg-chart-1",
	"bg-chart-2",
	"bg-chart-3",
	"bg-chart-4",
	"bg-chart-5",
	"bg-chart-6"
], mi = [
	"aria-pressed:bg-chart-1/10 aria-pressed:ring-chart-1",
	"aria-pressed:bg-chart-2/10 aria-pressed:ring-chart-2",
	"aria-pressed:bg-chart-3/10 aria-pressed:ring-chart-3",
	"aria-pressed:bg-chart-4/10 aria-pressed:ring-chart-4",
	"aria-pressed:bg-chart-5/10 aria-pressed:ring-chart-5",
	"aria-pressed:bg-chart-6/10 aria-pressed:ring-chart-6"
];
function hi({ title: e, rows: t, empty: n, unit: r = (e) => B("manage:radialCard.videoUnit", { count: e }) }) {
	let [i, a] = (0, H.useState)(-1), [o, s] = (0, H.useState)(-1), c = kt(t);
	if (!c.length) return /* @__PURE__ */ (0, Y.jsx)(g, {
		title: e,
		children: n
	});
	let d = o >= 0 ? o : i, f = c.reduce((e, t) => e + t.value, 0), p = c[d], m = c[i]?.href ? c[i] : void 0, h = (e) => a((t) => t === e ? -1 : e), _ = Ot(c.map((e) => e.value)), v = c.map((e, t) => ({
		slice: Zt(t),
		count: e.value,
		arc: Et(e.value, _)
	}));
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: u,
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex min-h-8 items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, Y.jsxs)("h3", {
						className: "flex min-w-0 items-center gap-1.5 text-title-2-medium wrap-anywhere text-text-primary",
						children: [p?.mark ? /* @__PURE__ */ (0, Y.jsx)(Te, { mark: p.mark }) : null, p ? p.name : e]
					}), m ? /* @__PURE__ */ (0, Y.jsx)(l, {
						href: m.href,
						variant: "secondary",
						size: "small",
						trailingIcon: ut,
						className: "shrink-0",
						"aria-label": B("manage:radialCard.openInCatalog", { name: m.name }),
						"data-radial-open": "",
						children: B("manage:radialCard.openInCatalogShort")
					}) : null]
				}), /* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "flex items-baseline gap-1.5",
					children: [/* @__PURE__ */ (0, Y.jsx)("b", {
						className: "text-display-4-medium tabular-nums text-text-primary",
						children: (p ? p.value : f).toLocaleString()
					}), /* @__PURE__ */ (0, Y.jsx)("small", {
						className: "text-body-2-regular text-text-secondary",
						children: r(p ? p.value : f)
					})]
				})]
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				role: "img",
				"aria-label": e,
				onPointerLeave: () => s(-1),
				children: /* @__PURE__ */ (0, Y.jsxs)(X, {
					data: v,
					nameKey: "slice",
					config: Xt(c.map((e) => e.name)),
					max: _,
					innerRadius: "22%",
					className: "aspect-auto h-75 max-sm:h-65",
					children: [/* @__PURE__ */ (0, Y.jsx)(X.RadialBar, {
						dataKey: "arc",
						barSize: Dt(c.length),
						radialBarProps: {
							shape: (e) => /* @__PURE__ */ (0, Y.jsx)(A, {
								...e,
								opacity: d >= 0 && d !== e.index ? .3 : 1,
								className: "cursor-pointer transition-opacity duration-200"
							}),
							onClick: (e, t) => h(t),
							onMouseEnter: (e, t) => s(t)
						}
					}), /* @__PURE__ */ (0, Y.jsx)(y, {
						nameKey: "slice",
						valueKey: "count",
						hideLabel: !0
					})]
				})
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				className: "inline-grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2",
				children: c.map((e, t) => /* @__PURE__ */ (0, Y.jsxs)("button", {
					type: "button",
					"aria-pressed": i === t,
					onClick: () => h(t),
					onPointerEnter: () => s(t),
					onPointerLeave: () => s(-1),
					onFocus: () => s(t),
					onBlur: () => s(-1),
					className: `flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-xl bg-background-tertiary-default p-2.5 text-left outline-none aria-pressed:ring-1 aria-pressed:ring-inset focus-visible:ring-2 focus-visible:ring-border-focus-ring ${mi[t % 6]}`,
					children: [
						/* @__PURE__ */ (0, Y.jsxs)("span", {
							className: "flex min-w-0 max-w-full items-start gap-1.5 text-caption-1-regular text-text-secondary",
							children: [/* @__PURE__ */ (0, Y.jsx)("i", {
								"aria-hidden": !0,
								className: `mt-0.5 size-3 shrink-0 rounded-sm ${pi[t % 6]}`
							}), /* @__PURE__ */ (0, Y.jsxs)("span", {
								className: "inline-flex min-w-0 items-start gap-1.5 wrap-anywhere",
								children: [e.mark ? /* @__PURE__ */ (0, Y.jsx)(Te, { mark: e.mark }) : null, e.name]
							})]
						}),
						/* @__PURE__ */ (0, Y.jsx)("b", {
							className: "text-title-2-medium tabular-nums text-text-primary",
							children: e.value.toLocaleString()
						}),
						e.bytes == null ? null : /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "text-caption-1-regular text-text-secondary",
							children: P(e.bytes)
						})
					]
				}, Zt(t)))
			})
		]
	});
}
// src/react/stats/coverage-items.tsx
var gi = [
	{
		id: "code",
		label: B("manage:shared.code"),
		min: 108,
		width: 150,
		value: (e) => e.code || "",
		render: (e) => e.code || "—"
	},
	{
		id: "location",
		label: B("manage:reviewEvidence.fileLocation"),
		min: 88,
		width: 112,
		value: (e) => e.location,
		render: (e) => ne[e.location] ?? e.location
	},
	{
		id: "library",
		label: B("catalog:shared.library"),
		width: 144,
		render: (e) => /* @__PURE__ */ (0, Y.jsx)(se, { item: { library_id: e.library_id } })
	},
	{
		id: "name",
		label: B("manage:shared.fileName"),
		min: 140,
		width: 240,
		value: (e) => e.name || "",
		render: (e) => /* @__PURE__ */ (0, Y.jsx)("span", {
			className: "block truncate",
			title: e.name || void 0,
			children: e.name || "—"
		})
	}
];
function _i({ search: e, route: t }) {
	let n = bn(en(t)), r = n.data, i = B(f[t.field][+(t.state === "missing")]), a = z(e, {
		tab: "coverage",
		metric: null,
		state: null,
		page: null,
		limit: null,
		sort: null,
		dir: null,
		q: null
	}), c = (t) => {
		let n = z(e, t);
		Jt(n), sn(document.getElementById("stats"), { search: new URL(n, location.origin).search });
	}, l = n.error ? /* @__PURE__ */ (0, Y.jsx)(me, {
		titleKey: "manage:stats.itemsLoadFailed",
		query: n
	}) : null;
	return /* @__PURE__ */ (0, Y.jsx)(Pn, { children: /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)(o, {
				"aria-label": B("manage:manageHeader.breadcrumbLabel"),
				children: [/* @__PURE__ */ (0, Y.jsx)(s, {
					href: a,
					children: /* @__PURE__ */ (0, Y.jsx)("span", {
						"data-copy-key": "manage.stats.coverageSummary",
						children: B("manage:stats.coverageSummary")
					})
				}), /* @__PURE__ */ (0, Y.jsx)(s, {
					current: !0,
					children: i
				})]
			}),
			r && l,
			/* @__PURE__ */ (0, Y.jsx)($r, {
				selectionScope: t.q,
				preferenceId: "stats-coverage",
				label: i,
				items: r?.items ?? [],
				columns: gi,
				busy: n.isPending,
				unavailable: r ? null : l,
				emptyState: t.q ? /* @__PURE__ */ (0, Y.jsx)("span", {
					"data-copy-key": "manage.stats.noMatchingWorks",
					children: B("manage:stats.noMatchingWorks")
				}) : void 0,
				toolbarSearch: /* @__PURE__ */ (0, Y.jsx)(D, {
					value: t.q,
					fullWidth: !0,
					label: B("catalog:videoWall.searchPlaceholder"),
					placeholder: B("catalog:videoWall.searchPlaceholder"),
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
						n !== t.limit && Mt("stats-coverage", n), c({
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
var vi = qt("library"), yi = 10, bi = d[5], xi = d[4], Si = `${Le()} flex flex-col gap-4`, Ci = (e) => B("manage:radialCard.videoUnit", { count: e }), wi = (e) => B("manage:stats.viewingUnit", { count: e }), Ti = B("manage:stats.noVideoHint"), Ei = B("manage:stats.noTagHint"), Di = B("manage:stats.noWatchHint"), Oi = B("manage:stats.noTagSourceHint"), ki = B("manage:stats.noVolumeHint"), Ai = B("manage:stats.noLibraryHint"), ji = B("manage:stats.noLengthHint"), Mi = B("manage:stats.noQualityHint"), Ni = B("manage:stats.noPlayTimeHint"), Pi = B("manage:stats.noReplayHint"), Fi = (e, t) => Math.min(Math.max(e, 0), t), Ii = "flex min-h-16 min-w-0 flex-col gap-1.5 rounded-2lg bg-background-primary-default p-3", Li = "cursor-pointer outline-none hover:bg-card-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring focus-visible:ring-offset-3";
function Z({ term: e, value: t, href: n }) {
	let r = /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("span", {
		className: "text-caption-1-regular text-text-secondary",
		children: e
	}), /* @__PURE__ */ (0, Y.jsx)("b", {
		className: "text-title-3-medium tabular-nums text-text-primary",
		children: N(t)
	})] });
	return n ? /* @__PURE__ */ (0, Y.jsx)("a", {
		href: n,
		"data-stat-fact": "",
		className: `${Ii} ${Li}`,
		children: r
	}) : /* @__PURE__ */ (0, Y.jsx)("div", {
		className: Ii,
		children: r
	});
}
function Ri({ field: e, value: t, total: n, search: r }) {
	let i = Math.max(n, 1), [a, o] = f[e], s = B(a);
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: gt(t) ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 tabular-nums",
			children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex items-baseline gap-2",
				children: [/* @__PURE__ */ (0, Y.jsxs)(ie, {
					href: z(r, {
						metric: e,
						state: "present"
					}),
					size: "small",
					variant: "secondary",
					children: [
						/* @__PURE__ */ (0, Y.jsx)("span", {
							"data-copy-key": a.replace(":", "."),
							children: s
						}),
						" ",
						N(t)
					]
				}), /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: wt(t, n)
				})]
			}), /* @__PURE__ */ (0, Y.jsxs)(ie, {
				href: z(r, {
					metric: e,
					state: "missing"
				}),
				size: "small",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("span", {
						"data-copy-key": o.replace(":", "."),
						children: B(o)
					}),
					" ",
					N(n - t)
				]
			})]
		}), /* @__PURE__ */ (0, Y.jsx)(k, {
			meter: !0,
			label: B("manage:shared.termProgress", {
				term: s,
				value: N(t),
				total: n.toLocaleString()
			}),
			value: Fi(t, i),
			max: i
		})] }) : /* @__PURE__ */ (0, Y.jsxs)("p", {
			className: "flex justify-between gap-3 text-body-2-regular text-text-secondary",
			children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: s }), /* @__PURE__ */ (0, Y.jsx)("span", { children: B("manage:shared.unknown") })]
		})
	});
}
function zi({ term: e, figure: t, unit: n }) {
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-64 md:pr-6 md:pb-0",
		children: [
			/* @__PURE__ */ (0, Y.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, Y.jsx)("b", {
				className: "text-display-4-medium tabular-nums text-text-primary",
				children: t
			}),
			/* @__PURE__ */ (0, Y.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: n
			})
		]
	});
}
function Q({ headline: e, children: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: `${Si} md:flex-row md:gap-6`,
		children: [e, /* @__PURE__ */ (0, Y.jsx)("div", {
			className: "min-w-0 grow",
			children: t
		})]
	});
}
function Bi({ data: e }) {
	return e.by_loc.reduce((e, t) => e + t.videos, 0) ? /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, Y.jsx)(hi, {
				title: B("manage:stats.cloudAndLocal"),
				empty: Ti,
				rows: e.by_loc.map((e) => ({
					name: ne[e.k] ?? e.k,
					value: e.videos,
					bytes: e.bytes,
					mark: ue[e.k] || "database",
					href: j({ loc: e.k })
				}))
			}), /* @__PURE__ */ (0, Y.jsx)(hi, {
				title: B("manage:shared.library"),
				empty: Ai,
				rows: e.by_library.map((e) => ({
					name: e.name,
					value: e.videos,
					bytes: e.bytes,
					mark: ue[e.icon] || e.icon || "database",
					href: j({ column_filters: JSON.stringify({ library: [e.k] }) })
				}))
			})]
		}), /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(V, {
					title: B("manage:shared.duration"),
					unit: Ci,
					series: B("manage:processingTraffic.sourceVideos"),
					color: bi,
					rows: _t(e.by_length).map((t, n) => ({
						...t,
						href: j({ len: e.by_length[n].k })
					})),
					empty: ji,
					onOpen: Jt
				}),
				/* @__PURE__ */ (0, Y.jsx)(V, {
					title: B("manage:shared.quality"),
					unit: Ci,
					series: B("manage:processingTraffic.sourceVideos"),
					color: bi,
					rows: Fe(e.by_quality),
					empty: Mi
				}),
				/* @__PURE__ */ (0, Y.jsx)(V, {
					title: B("manage:stats.fileTypes"),
					unit: (e) => B("manage:stats.itemsUnit", { count: e }),
					series: B("manage:stats.itemsSeries"),
					color: bi,
					layout: "horizontal",
					rows: yt(e.by_medium),
					empty: Ti
				})
			]
		})]
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: de,
		title: B("manage:stats.noVideosTitle"),
		actions: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: "/subscriptions?tab=add",
			size: "small",
			children: B("manage:stats.newFollow")
		}), /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "primary",
			href: vi,
			size: "small",
			children: B("manage:shared.addMedia")
		})] }),
		children: Ti
	});
}
function Vi({ data: e }) {
	return /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)(Dn, {
		activity: e.play_activity,
		title: B("manage:stats.playTimes"),
		dailyTitle: B("manage:stats.dailyPlays"),
		words: {
			unit: wi,
			series: B("manage:shared.video"),
			cell: (e) => B("manage:stats.viewingCell", { count: e })
		},
		tone: 5,
		empty: Ni
	}), /* @__PURE__ */ (0, Y.jsx)(V, {
		title: B("manage:stats.plays"),
		unit: wi,
		series: B("manage:shared.video"),
		color: xi,
		rows: Nt(e.replays),
		empty: Pi
	})] });
}
function Hi({ attribution: e, search: t }) {
	return /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "flex flex-col",
		children: Object.keys(f).map((n) => /* @__PURE__ */ (0, Y.jsx)(Ri, {
			field: n,
			value: e[n],
			total: e.videos,
			search: t
		}, n))
	});
}
function Ui({ volume: e }) {
	let t = e.total, n = e.used ?? 0, r = ze(e, "label");
	return /* @__PURE__ */ (0, Y.jsxs)("article", {
		className: "flex min-w-0 flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("header", {
				className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
				children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
					className: "min-w-0 break-words",
					children: r
				}), t == null ? e.online ? /* @__PURE__ */ (0, Y.jsx)(Ee, { children: B("manage:stats.capacityNotFound") }) : /* @__PURE__ */ (0, Y.jsx)(Nn, { online: !1 }) : /* @__PURE__ */ (0, Y.jsxs)("b", {
					className: "whitespace-nowrap tabular-nums",
					children: [P(n), /* @__PURE__ */ (0, Y.jsx)("span", {
						className: "ml-1.5 text-caption-1-regular text-text-secondary",
						children: wt(n, t)
					})]
				})]
			}),
			t == null ? null : /* @__PURE__ */ (0, Y.jsx)(k, {
				meter: !0,
				label: B("manage:stats.volumeUsage", { volume: r }),
				value: Fi(n, Math.max(t, 1)),
				max: Math.max(t, 1)
			}),
			/* @__PURE__ */ (0, Y.jsxs)("p", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "min-w-0 break-words",
					children: e.root ?? B("manage:stats.notMapped")
				}), t == null ? null : /* @__PURE__ */ (0, Y.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: B("manage:stats.volumeFreeTotal", {
						free: P(e.free ?? 0),
						total: P(t)
					})
				})]
			})
		]
	});
}
function Wi({ volumes: e }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "flex flex-col",
		children: e.map((e) => /* @__PURE__ */ (0, Y.jsx)(Ui, { volume: e }, `${e.kind}:${e.label}`))
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: De,
		title: B("manage:stats.noStorageTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "primary",
			href: vi,
			size: "small",
			children: B("manage:shared.addMedia")
		}),
		children: ki
	});
}
function Gi({ tags: e, tagLabel: t, onTag: n, hasMedia: r }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)(On, {
		previewCount: yi,
		className: "inline-grid w-full gap-x-6 gap-y-1 sm:grid-cols-2",
		children: e.map((e, r) => /* @__PURE__ */ (0, Y.jsx)("li", {
			className: "min-w-0",
			children: /* @__PURE__ */ (0, Y.jsxs)("button", {
				type: "button",
				onClick: () => n(e.k),
				className: "flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary",
						children: r + 1
					}),
					/* @__PURE__ */ (0, Y.jsx)("span", {
						className: "min-w-0 grow text-body-2-regular break-words text-text-primary",
						children: t(e.k)
					}),
					/* @__PURE__ */ (0, Y.jsx)("b", {
						className: "text-body-2-medium tabular-nums text-text-secondary",
						children: e.n.toLocaleString()
					})
				]
			})
		}, `${e.k}:${r}`))
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: I,
		title: B("manage:stats.noContentTagsTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: r ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: B(r ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: Ei
	});
}
var Ki = [{
	id: "progress",
	label: B("catalog:catalogList.watchProgress"),
	min: 180,
	width: 240,
	value: Tn,
	render: (e) => {
		let t = Tn(e);
		return /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-1",
			children: [/* @__PURE__ */ (0, Y.jsx)(k, {
				meter: !0,
				label: B("manage:stats.watchedShare", { percent: t.toFixed(0) }),
				value: t
			}), /* @__PURE__ */ (0, Y.jsxs)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: [
					B("manage:stats.watchedReached", {
						watched: t.toFixed(0),
						reached: At(e).toFixed(0)
					}),
					" · ",
					wn(e)
				]
			})]
		});
	}
}];
function qi({ rows: e, hasMedia: t }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)($r, {
		preferenceId: "stats-recent",
		searchText: (e) => [e.name, e.creator].filter(Boolean).join(" "),
		label: B("manage:stats.recentlyWatched"),
		items: e,
		columns: Ki
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: on,
		title: B("manage:stats.noWatchHistoryTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: t ? "/" : "/settings/library",
			size: "small",
			children: B(t ? "manage:shared.browseCollection" : "manage:shared.addMedia")
		}),
		children: Di
	});
}
function Ji({ sources: e, videos: t }) {
	return e.length ? /* @__PURE__ */ (0, Y.jsx)("div", {
		className: "inline-grid w-full gap-x-8 gap-y-6 sm:grid-cols-2",
		children: e.map((e) => /* @__PURE__ */ (0, Y.jsxs)("article", {
			className: "flex min-w-0 flex-col gap-1.5",
			children: [
				/* @__PURE__ */ (0, Y.jsxs)("header", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.k
					}), /* @__PURE__ */ (0, Y.jsxs)("b", {
						className: "text-body-2-medium whitespace-nowrap text-text-primary",
						children: [e.assets.toLocaleString(), /* @__PURE__ */ (0, Y.jsx)("small", {
							className: "ml-1 text-caption-1-regular font-normal text-text-secondary",
							children: Ci(e.assets)
						})]
					})]
				}),
				/* @__PURE__ */ (0, Y.jsx)(k, {
					meter: !0,
					label: B("manage:stats.tagSourceCoverage", { source: e.k }),
					value: Fi(e.assets, Math.max(t, 1)),
					max: Math.max(t, 1)
				}),
				/* @__PURE__ */ (0, Y.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: B("manage:stats.tagsCount", { count: e.n })
				})
			]
		}, e.k))
	}) : /* @__PURE__ */ (0, Y.jsx)(E, {
		icon: I,
		title: B("manage:stats.noTagSourcesTitle"),
		actions: /* @__PURE__ */ (0, Y.jsx)(l, {
			variant: "secondary",
			href: t ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: B(t ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: Oi
	});
}
function $({ id: e, label: n, figure: r, detail: i, icon: a, accent: o }) {
	return /* @__PURE__ */ (0, Y.jsx)(t, {
		id: e,
		"data-stat-host": "",
		className: $t({ selectable: !0 }),
		children: /* @__PURE__ */ (0, Y.jsx)(Fn, {
			label: n,
			icon: a,
			accent: o,
			figure: r,
			meta: i
		})
	});
}
function Yi({ search: e = "", ...t }) {
	let n = We(e);
	return n ? /* @__PURE__ */ (0, Y.jsx)(_i, {
		search: e,
		route: n
	}) : /* @__PURE__ */ (0, Y.jsx)(Xi, {
		...t,
		search: e
	});
}
function Xi({ search: i, ...a }) {
	let [o, s] = (0, H.useState)(() => new URLSearchParams(i)), c = o.get("tab") || "inventory", l = o.get("breakdown") || "tags";
	function u(e, t) {
		let n = new URLSearchParams(o);
		n.set(e, t), s(n), Jt(z(n.toString(), {}), { replace: !0 });
	}
	let d = bn({
		queryKey: ve,
		queryFn: ({ signal: e }) => Ke(e)
	}), f = d.data;
	if (!f) return /* @__PURE__ */ (0, Y.jsx)(Pn, { children: d.isPending ? /* @__PURE__ */ (0, Y.jsx)("div", {
		"data-skeleton": "",
		dangerouslySetInnerHTML: { __html: tn() }
	}) : /* @__PURE__ */ (0, Y.jsx)(me, {
		titleKey: "manage:stats.loadFailedTitle",
		query: d
	}) });
	let p = f.consumption, m = f.storage_summary, h = f.by_loc.reduce((e, t) => e + t.videos, 0), g = f.by_loc.reduce((e, t) => e + t.bytes, 0), _ = gt(f.tag_cov) ? wt(f.tag_cov, f.attribution.videos) : B("manage:shared.unknown"), v = `${N(f.tag_cov)} / ${f.attribution.videos.toLocaleString()}`, y = h > 0 || f.top_tags.length > 0 || f.recent.length > 0 || f.tag_source.length > 0;
	return /* @__PURE__ */ (0, Y.jsxs)(Pn, { children: [
		d.error ? /* @__PURE__ */ (0, Y.jsx)(me, {
			titleKey: "manage:stats.loadFailedTitle",
			query: d
		}) : null,
		/* @__PURE__ */ (0, Y.jsxs)(n, {
			selectedKey: [
				"inventory",
				"viewing",
				"coverage",
				"storage"
			].includes(c) ? c : "inventory",
			onSelectionChange: (e) => u("tab", String(e)),
			className: "flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, Y.jsxs)(r, {
					"aria-label": B("manage:stats.viewsLabel"),
					className: ye,
					children: [
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "inventory",
							label: B("manage:statsSkeleton.collection"),
							icon: Ae,
							accent: 0,
							figure: h.toLocaleString(),
							detail: P(g)
						}),
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "viewing",
							label: B("manage:shared.watched"),
							icon: Oe,
							accent: 1,
							figure: N(p.played),
							detail: Tt(p.play_seconds)
						}),
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "coverage",
							label: B("manage:statsSkeleton.contentTags"),
							icon: I,
							accent: 2,
							figure: _,
							detail: v
						}),
						/* @__PURE__ */ (0, Y.jsx)($, {
							id: "storage",
							label: B("manage:statsSkeleton.spaceUsed"),
							icon: De,
							accent: 3,
							figure: B("manage:stats.volumeCount", { count: m.online }),
							detail: m.measured ? B("manage:stats.usedSize", { size: P(m.used) }) : B("manage:stats.capacityNotFound")
						})
					]
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "inventory",
					children: /* @__PURE__ */ (0, Y.jsx)(Bi, {
						data: f,
						...a
					})
				}),
				/* @__PURE__ */ (0, Y.jsxs)(e, {
					id: "viewing",
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, Y.jsx)(Q, {
						headline: /* @__PURE__ */ (0, Y.jsx)(zi, {
							term: B("manage:stats.watchedTerm"),
							figure: N(p.played),
							unit: B("manage:stats.videosWithPlays", { count: p.played ?? 0 })
						}),
						children: /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "inline-grid w-full gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:stats.watchedInCollection"),
									value: p.library_played,
									href: j({ state: "played" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:stats.watchedOnline"),
									value: p.online_played
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:stats.climaxCount"),
									value: p.o_total
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:stats.skimmed"),
									value: p.skimmed
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:shared.like"),
									value: p.liked,
									href: j({ state: "liked" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:stats.disliked"),
									value: p.dislike,
									href: j({ state: "dislike" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:stats.seenIt"),
									value: p.seen,
									href: j({ state: "seen" })
								}),
								/* @__PURE__ */ (0, Y.jsx)(Z, {
									term: B("manage:managePages.trash"),
									value: p.trash,
									href: "/trash"
								})
							]
						})
					}), /* @__PURE__ */ (0, Y.jsx)(Vi, { data: f })]
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "coverage",
					children: /* @__PURE__ */ (0, Y.jsx)(Q, {
						headline: /* @__PURE__ */ (0, Y.jsx)(zi, {
							term: B("manage:stats.contentTagCoverage"),
							figure: _,
							unit: v
						}),
						children: /* @__PURE__ */ (0, Y.jsx)(Hi, {
							attribution: f.attribution,
							search: o.toString()
						})
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "storage",
					children: /* @__PURE__ */ (0, Y.jsx)(Q, {
						headline: /* @__PURE__ */ (0, Y.jsx)(zi, {
							term: B("manage:statsSkeleton.spaceUsed"),
							figure: m.measured.toLocaleString(),
							unit: B("manage:stats.volumesMeasured", { count: m.measured })
						}),
						children: /* @__PURE__ */ (0, Y.jsx)(Wi, {
							volumes: f.storage_volumes,
							...a
						})
					})
				})
			]
		}),
		y ? /* @__PURE__ */ (0, Y.jsxs)(n, {
			selectedKey: [
				"tags",
				"recent",
				"sources"
			].includes(l) ? l : "tags",
			onSelectionChange: (e) => u("breakdown", String(e)),
			className: `${Le({ padding: "none" })} flex flex-col`,
			children: [
				/* @__PURE__ */ (0, Y.jsx)("div", {
					className: "px-4 pt-3",
					children: /* @__PURE__ */ (0, Y.jsxs)(be, {
						"aria-label": B("manage:stats.breakdownsLabel"),
						className: _e,
						children: [
							/* @__PURE__ */ (0, Y.jsx)(t, {
								id: "tags",
								className: ge,
								children: B("manage:statsSkeleton.contentTags")
							}),
							/* @__PURE__ */ (0, Y.jsx)(t, {
								id: "recent",
								className: ge,
								children: B("manage:stats.recentlyWatched")
							}),
							/* @__PURE__ */ (0, Y.jsx)(t, {
								id: "sources",
								className: ge,
								children: B("manage:stats.tagSources")
							})
						]
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "tags",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, Y.jsx)(Gi, {
						tags: f.top_tags,
						hasMedia: h > 0,
						...a
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "recent",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, Y.jsx)(qi, {
						rows: f.recent,
						hasMedia: h > 0
					})
				}),
				/* @__PURE__ */ (0, Y.jsx)(e, {
					id: "sources",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, Y.jsx)(Ji, {
						sources: f.tag_source,
						videos: f.attribution.videos
					})
				})
			]
		}) : null
	] });
}
export { Yi as StatsPage };

//# debugId=7aca5fc3-81a3-408b-83ee-d6198885b92f