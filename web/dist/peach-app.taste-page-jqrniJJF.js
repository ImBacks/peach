(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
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
========
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "2b97e8df-ccc7-4a93-87e8-41e72fc997f4", e._sentryDebugIdIdentifier = "sentry-dbid-2b97e8df-ccc7-4a93-87e8-41e72fc997f4");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, $b4f18e3395fe64d7$export$3d96ec278d3efce4 as t, $b4f18e3395fe64d7$export$3e41faf802a29e71 as n, $b4f18e3395fe64d7$export$b2539bed5023c21c as r, $d1116acdf220c2da$export$35a3bebf7ef2d934 as i, ActionMenu as a, ActionMenuItem as o, ActivePoints as s, ActivityMotion as c, AnimatedItems as l, Button as u, ButtonLink as d, CHART_CARD as f, CHART_COLORS as p, CartesianLabelListContextProvider as m, CategoryTick as h, ChartBackground as g, ChartContainer as _, ChartHead as v, ChartLegend as y, ChartLegendContent as b, ChartTip as x, ChartTooltip as S, ChartTooltipContent as C, DataLabelColorsContextProvider as w, DataLabelThemeContextProvider as T, DefaultZIndexes as E, DeleteIcon as D, Disclosure as ee, Dots as te, E3 as ne, EmptyState as re, EvilBarChart as O, FLOW_LABEL_X as k, FLOW_VIEWBOX as A, FileDropArea as ie, FillObjectDefinition as j, Gg as ae, ImageWithFallback as M, Input as oe, LEGACY_AVATAR_IMG as se, LabelListFromLabelProp as ce, Layer as N, LoadingIndicator as le, Note as P, OV as ue, PolarLabelContextProvider as de, PolarLabelFromLabelProp as fe, Progress as pe, RegisterGraphicalItemId as me, Rf as he, SEGMENT as ge, SEGMENTED_TRACK as _e, STAT_STRIP as ve, SegmentedTabList as ye, Select$1 as be, SelectItem$1 as xe, SetPolarGraphicalItem as Se, SetPolarLegendPayload as Ce, SetTooltipEntrySettings as we, StatButton as Te, TASTE_REFRESH_KEY as Ee, TASTE_REFRESH_TASK as De, TASTE_WINDOWS as Oe, TaskProgress as ke, Text as Ae, Tooltip as je, TooltipTrigger as Me, UploadProgress as Ne, Wt as Pe, Xt as Fe, ZIndexLayer as Ie, _8 as Le, __toESM as Re, aB as ze, activityKind as Be, adaptEventsOfChild as Ve, addRadiusAxis as He, arrayTooltipSearcher as Ue, avatarInner as We, busyProps as F, cB as Ge, cardClass as Ke, categoryAxisWidth as qe, clsx as I, cn as Je, codedText as L, configureTasteBrowser as Ye, confirmModal as Xe, createSelector as R, cx as Ze, defaultPolarRadiusAxisProps as Qe, errorMessage as z, f1 as $e, fetchTaste as et, fetchTasteJob as tt, firstGrapheme as nt, fitLabel as rt, flowGraph as it, flowLabel as at, fmtSize as ot, g4 as st, getAxisTypeBasedOnLayout as ct, getBandSizeOfAxis as lt, getClassNameFromUnknown as ut, getColorsCount as dt, getDotSymbol as ft, getFillUrl as pt, getLegendPayloadDot as mt, getPercentValue as ht, getSeriesFillId as gt, getTooltipNameProp as _t, getValueByDataKey as vt, historySpan as yt, identity as bt, importTasteExport as xt, interpolate as St, isArrayLike as Ct, isCategoricalAxis as wt, isNullish as Tt, iteratee as Et, jobText as Dt, joinList as Ot, keepPreviousData as kt, mM as At, matchAnimationItems as jt, matchByIndex as Mt, noop as Nt, polarToCartesian as B, pv as Pt, queryClient as V, r2 as Ft, radarRows as It, rankDetail as Lt, rankShares as Rt, removeRadiusAxis as zt, removeTasteSource as Bt, require_jsx_runtime as Vt, require_react as Ht, resolveDefaultProps as Ut, selectAngleAxis as Wt, selectAngleAxisRangeWithReversed as Gt, selectChartDataAndAlwaysIgnoreIndexes as Kt, selectChartLayout as qt, selectPolarViewBox as Jt, selectRadiusAxis as Yt, serverLabel as Xt, serverLabelList as Zt, siteMarkUrl as Qt, splitFill as $t, startTasteRefresh as en, svgPropertiesAndEvents as tn, svgPropertiesNoEvents as H, svgPropertiesNoEventsFromUnknown as nn, t as U, tasteDate as rn, tasteDimensions as an, tasteHours as on, tasteKey as sn, tasteMetricsSkeleton as cn, tasteRefetchInterval as ln, tasteSkeleton as un, tasteTime as dn, tone as fn, topScores as pn, uo as mn, useAnimationCallbacks as hn, useAnimationStartSnapshot as gn, useAppDispatch as _n, useAppSelector as W, useBackgroundJob as vn, useBackwardsCompatibleTheme as yn, useEffectiveDataKey as bn, useFillPaint as xn, useGraphicalItemIdentity as Sn, useGraphicalItemThemeFill as Cn, useIsPanorama as wn, useMutation as Tn, usePolarChartLayout as En, useQuery as Dn, useRechartsTheme as On, useSeriesDataLabelColors as kn, useSeriesLabelThemeResolver as An, useThemeFillObject as jn, useThemedActiveStyles as Mn, useUnthemedColors as Nn, withFillColor as Pn } from "./peach-app.js";
import { SnapshotStat as Fn } from "./peach-app.snapshot-stat-DUcHhH00.js";
import { ActivityHeat as In, BAR_DOMAIN as Ln, ExpandableRanking as Rn, PolarAngleAxis as zn, Polygon as Bn, barLabel as Vn, selectPolarAngleAxisTicks as Hn, selectPolarAxisScale as Un, selectPolarAxisTicks as Wn } from "./peach-app.expandable-ranking-C7fLvC66.js";
import { Page as Gn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as Kn, defaultPolarChartProps as qn, selectUnfilteredPolarItems as Jn } from "./peach-app.PolarChart-CeCYLBHr.js";
import { BrowserIcon as Yn } from "./peach-app.browser-icon-N9Od-bAf.js";
var Xn = R([(e, t) => Hn(e, "angleAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), Zn = R([(e, t) => Wn(e, "radiusAxis", t, !1)], (e) => {
	if (e) return e.map((e) => e.coordinate);
}), G = /* @__PURE__ */ Re(Ht()), Qn = [
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function $n(e, t) {
	if (e == null) return {};
	var n, r, i = er(e, t);
========
function Qn(e, t) {
	if (e == null) return {};
	var n, r, i = $n(e, t);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function er(e, t) {
========
function $n(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function tr(e, t) {
========
function er(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		t % 2 ? tr(Object(n), !0).forEach(function(t) {
			nr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : tr(Object(n)).forEach(function(t) {
========
		t % 2 ? er(Object(n), !0).forEach(function(t) {
			tr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : er(Object(n)).forEach(function(t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function nr(e, t, n) {
	return (t = rr(t)) in e ? Object.defineProperty(e, t, {
========
function tr(e, t, n) {
	return (t = nr(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function rr(e) {
	var t = ir(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ir(e, t) {
========
function nr(e) {
	var t = rr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rr(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var ar = (e, t, n, r) => {
========
var ir = (e, t, n, r) => {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	var i = "";
	return r.forEach((r, a) => {
		var o = V(t, n, e, r);
		i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
	}), i += "Z", i;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, or = (e) => {
========
}, ar = (e) => {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.polarAngles, o = e.radialLines;
	if (!a || !a.length || !o) return null;
	var s = q({}, H(e));
	return /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid-angle" }, a.map((e) => {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		var a = B(t, n, r, e), o = B(t, n, i, e);
========
		var a = V(t, n, r, e), o = V(t, n, i, e);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		return /*#__PURE__*/ G.createElement("line", K({ key: `line-${e}` }, s, {
			x1: a.x,
			y1: a.y,
			x2: o.x,
			y2: o.y
		}));
	}));
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, dr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = K({}, V(e));
	return /*#__PURE__*/ W.createElement("circle", G({}, i, {
		className: Ze("recharts-polar-grid-concentric-circle", e.className),
========
}, sr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = q({}, H(e));
	return /*#__PURE__*/ G.createElement("circle", K({}, i, {
		className: I("recharts-polar-grid-concentric-circle", e.className),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
}, or = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = q({}, H(e));
	return /*#__PURE__*/ G.createElement("circle", K({}, i, {
		className: I("recharts-polar-grid-concentric-circle", e.className),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		cx: t,
		cy: n,
		r
	}));
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, fr = (e) => {
	var t = e.radius, n = K({}, V(e));
	return /*#__PURE__*/ W.createElement("path", G({}, n, {
		className: Ze("recharts-polar-grid-concentric-polygon", e.className),
		d: lr(t, e.cx, e.cy, e.polarAngles)
========
}, cr = (e) => {
	var t = e.radius, n = q({}, H(e));
	return /*#__PURE__*/ G.createElement("path", K({}, n, {
		className: I("recharts-polar-grid-concentric-polygon", e.className),
		d: ar(t, e.cx, e.cy, e.polarAngles)
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
	}));
}, lr = (e) => {
	var t = e.polarRadius, n = e.gridType;
	if (!t || !t.length) return null;
	var r = Math.max(...t), i = e.fill && e.fill !== "none";
	return /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid-concentric" }, i && n === "circle" && /*#__PURE__*/ G.createElement(sr, K({}, e, { radius: r })), i && n !== "circle" && /*#__PURE__*/ G.createElement(cr, K({}, e, { radius: r })), t.map((t, r) => {
		var i = r;
		return n === "circle" ? /*#__PURE__*/ G.createElement(sr, K({ key: i }, e, {
			fill: "none",
			radius: t
		})) : /*#__PURE__*/ G.createElement(cr, K({ key: i }, e, {
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			fill: "none",
			radius: t
		}));
	}));
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, ur = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, dr = {
========
}, lr = {
	stroke: "#ccc",
	strokeWidth: 1,
	fill: "none"
}, ur = {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	angleAxisId: 0,
	radiusAxisId: 0,
	gridType: "polygon",
	radialLines: !0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	zIndex: E.grid
}, fr = (e) => {
	var t = q(q({}, e), {}, { fill: $t(e.fill).color }), n = yn((e) => Pn(e.grid), t, ur), r = jn((e) => e.grid), i = xn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = q(q(q({}, t), n), {}, { fill: i.paint }), o = Ut(a, dr), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = $n(o, Qn), y = W(Jt), b = W((e) => Xn(e, l)), x = W((e) => Zn(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => ht(e, w)), E = q({
========
	zIndex: w.grid
}, dr = (e) => {
	var t = q(q({}, e), {}, { fill: $t(e.fill).color }), n = yn((e) => Pn(e.grid), t, lr), r = jn((e) => e.grid), i = xn(e.fill ?? r, n.fill, "recharts-polar-grid-fill"), a = q(q(q({}, t), n), {}, { fill: i.paint }), o = Ut(a, ur), s = o.gridType, c = o.radialLines, l = o.angleAxisId, u = o.radiusAxisId, d = o.cx, f = o.cy, p = o.innerRadius, m = o.outerRadius, h = o.polarAngles, g = o.polarRadius, _ = o.zIndex, v = Qn(o, Zn), y = W(Jt), b = W((e) => Yn(e, l)), x = W((e) => Xn(e, u)), S = Array.isArray(h) ? h : b, C = Array.isArray(g) ? g : x;
	if (S == null || C == null) return null;
	var w = y?.outerRadius ?? m ?? 0;
	if (w <= 0) return null;
	var T = C.map((e) => mt(e, w)), E = q({
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		cx: y?.cx ?? d ?? 0,
		cy: y?.cy ?? f ?? 0,
		innerRadius: y?.innerRadius ?? p ?? 0,
		outerRadius: w,
		polarAngles: S,
		polarRadius: T,
		zIndex: _
	}, v);
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /*#__PURE__*/ W.createElement(ze, { zIndex: E.zIndex }, /*#__PURE__*/ W.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ W.createElement("defs", null, i.definition), /*#__PURE__*/ W.createElement(pr, G({
========
	return /*#__PURE__*/ G.createElement(Ie, { zIndex: E.zIndex }, /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ G.createElement("defs", null, i.definition), /*#__PURE__*/ G.createElement(lr, K({
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	return /*#__PURE__*/ G.createElement(Le, { zIndex: E.zIndex }, /*#__PURE__*/ G.createElement("g", { className: "recharts-polar-grid" }, i.definition != null && /*#__PURE__*/ G.createElement("defs", null, i.definition), /*#__PURE__*/ G.createElement(cr, K({
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	})), /*#__PURE__*/ G.createElement(or, K({
========
	})), /*#__PURE__*/ G.createElement(ar, K({
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		gridType: s,
		radialLines: c
	}, E, {
		polarAngles: S,
		polarRadius: T
	}))));
};
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
fr.displayName = "PolarGrid";
// node_modules/es-toolkit/dist/compat/_internal/toArray.mjs
function pr(e) {
	return Array.isArray(e) ? e : Array.from(e);
}
// node_modules/es-toolkit/dist/compat/math/maxBy.mjs
function mr(e, t = bt) {
	if (e == null) return;
	let n = pr(e);
	if (n.length === 0) return;
	let r = Et(t), i, a;
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o > a) && (a = o, i = t);
	}
	return i;
}
// node_modules/es-toolkit/dist/compat/math/minBy.mjs
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function hr(e, t = bt) {
	if (e == null) return;
	let n = pr(e);
	if (n.length === 0) return;
	let r = Et(t), i, a;
========
function mr(e, t = yt) {
	if (e == null) return;
	let n = fr(e);
	if (n.length === 0) return;
	let r = Tt(t), i, a;
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	for (let e = 0; e < n.length; e++) {
		let t = n[e], o = r(t, e, n);
		o == null || Number.isNaN(o) || typeof o == "symbol" || (a === void 0 || o < a) && (a = o, i = t);
	}
	return i;
}
// node_modules/recharts/es6/polar/PolarRadiusAxis.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var gr = ["type"], _r = [
========
var hr = ["type"], gr = [
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	"cx",
	"cy",
	"angle",
	"axisLine"
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
], vr = [
========
], _r = [
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	"angle",
	"tickFormatter",
	"stroke",
	"tick"
];
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function yr() {
	return yr = Object.assign ? Object.assign.bind() : function(e) {
========
function vr() {
	return vr = Object.assign ? Object.assign.bind() : function(e) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}, yr.apply(null, arguments);
}
function br(e, t) {
========
	}, vr.apply(null, arguments);
}
function yr(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		t % 2 ? br(Object(n), !0).forEach(function(t) {
			xr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : br(Object(n)).forEach(function(t) {
========
		t % 2 ? yr(Object(n), !0).forEach(function(t) {
			br(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yr(Object(n)).forEach(function(t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function xr(e, t, n) {
	return (t = Sr(t)) in e ? Object.defineProperty(e, t, {
========
function br(e, t, n) {
	return (t = xr(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Sr(e) {
	var t = Cr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Cr(e, t) {
========
function xr(e) {
	var t = Sr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Sr(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function wr(e, t) {
	if (e == null) return {};
	var n, r, i = Tr(e, t);
========
function Cr(e, t) {
	if (e == null) return {};
	var n, r, i = wr(e, t);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Tr(e, t) {
========
function wr(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var Er = "radiusAxis", Dr = { stroke: "#ccc" };
function Or(e) {
	var t = _n(), n = En(), r = (0, G.useMemo)(() => {
		var t = e.type, r = wr(e, gr), i = ct(n, "radiusAxis", t);
		if (i != null) return J(J({}, r), {}, { type: i });
	}, [e, n]);
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return (0, W.useEffect)(() => r == null ? It : (t(Ge(r)), () => {
		t(Ut(r));
========
	return (0, G.useEffect)(() => r == null ? Nt : (t(He(r)), () => {
		t(zt(r));
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
	}), [t, r]), null;
}
var kr = (e, t, n, r) => {
	var i = e.coordinate;
	return B(n, r, i, t);
}, Ar = (e) => {
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, jr = (e, t, n, r) => {
	var i = mr(r, (e) => e.coordinate || 0);
========
}, Ar = (e, t, n, r) => {
	var i = pr(r, (e) => e.coordinate || 0);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	return {
		cx: t,
		cy: n,
		startAngle: e,
		endAngle: e,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		innerRadius: hr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, Mr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = wr(e, _r), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = B(n, r, s[0], i), l = B(n, r, s[1], i), u = J(J(J({}, H(o)), {}, { fill: "none" }, H(a)), {}, {
========
		innerRadius: mr(r, (e) => e.coordinate || 0)?.coordinate || 0,
		outerRadius: i?.coordinate || 0,
		clockWise: !1
	};
}, jr = (e, t) => {
	var n = e.cx, r = e.cy, i = e.angle, a = e.axisLine, o = Cr(e, gr), s = t.reduce((e, t) => [Math.min(e[0], t.coordinate), Math.max(e[1], t.coordinate)], [1e400, -1e400]), c = V(n, r, s[0], i), l = V(n, r, s[1], i), u = J(J(J({}, H(o)), {}, { fill: "none" }, H(a)), {}, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		x1: c.x,
		y1: c.y,
		x2: l.x,
		y2: l.y
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /*#__PURE__*/ W.createElement("line", q({ className: "recharts-polar-radius-axis-line" }, u));
}, Ir = (e, t, n) => /*#__PURE__*/ W.isValidElement(e) ? /*#__PURE__*/ W.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ W.createElement(Ne, q({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Lr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = Dr(e, Sr), s = Nr(e.orientation), c = V(o), l = sn(a), u = t.map((t, o) => {
		var u = Mr(t, e.angle, e.cx, e.cy), d = J(J(J(J({
========
	return /*#__PURE__*/ G.createElement("line", yr({ className: "recharts-polar-radius-axis-line" }, u));
}, Nr = (e, t, n) => /*#__PURE__*/ G.isValidElement(e) ? /*#__PURE__*/ G.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ G.createElement(Ae, yr({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Pr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = wr(e, vr), s = Ar(e.orientation), c = H(o), l = nn(a), u = t.map((t, o) => {
		var u = kr(t, e.angle, e.cx, e.cy), d = J(J(J(J({
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	return /*#__PURE__*/ G.createElement("line", vr({ className: "recharts-polar-radius-axis-line" }, u));
}, Mr = (e, t, n) => /*#__PURE__*/ G.isValidElement(e) ? /*#__PURE__*/ G.cloneElement(e, t) : typeof e == "function" ? e(t) : /*#__PURE__*/ G.createElement(je, vr({}, t, { className: "recharts-polar-radius-axis-tick-value" }), n), Nr = (e, t) => {
	var n = e.angle, r = e.tickFormatter, i = e.stroke, a = e.tick, o = Cr(e, _r), s = kr(e.orientation), c = H(o), l = nn(a), u = t.map((t, o) => {
		var u = Or(t, e.angle, e.cx, e.cy), d = J(J(J(J({
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			textAnchor: s,
			transform: `rotate(${90 - n}, ${u.x}, ${u.y})`
		}, c), {}, {
			stroke: "none",
			fill: i
		}, l), {}, { index: o }, u), {}, { payload: t });
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		return /*#__PURE__*/ W.createElement(N, q({
			className: Ze("recharts-polar-radius-axis-tick", pt(a)),
			key: `tick-${t.coordinate}`
		}, We(e, t, o)), Ir(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Rr = (e) => {
	var t = e.radiusAxisId, n = Cn((e) => e.axis, {
========
		return /*#__PURE__*/ G.createElement(N, yr({
			className: I("recharts-polar-radius-axis-tick", ut(a)),
			key: `tick-${t.coordinate}`
		}, Ve(e, t, o)), Nr(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ G.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Fr = (e) => {
	var t = e.radiusAxisId, n = yn((e) => e.axis, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
		return /*#__PURE__*/ G.createElement(N, vr({
			className: I("recharts-polar-radius-axis-tick", lt(a)),
			key: `tick-${t.coordinate}`
		}, He(e, t, o)), Mr(a, d, r ? r(t.value, o) : t.value));
	});
	return /*#__PURE__*/ G.createElement(N, { className: "recharts-polar-radius-axis-ticks" }, u);
}, Pr = (e) => {
	var t = e.radiusAxisId, n = yn((e) => e.axis, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		strokeOpacity: e.strokeOpacity,
		strokeDasharray: e.strokeDasharray
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}, Dr), r = W(Jt), i = W((e) => Un(e, "radiusAxis", t)), a = W((e) => Wn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = J(J(J({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /*#__PURE__*/ W.createElement(ze, { zIndex: o.zIndex }, /*#__PURE__*/ W.createElement(N, { className: Ze("recharts-polar-radius-axis", kr, o.className) }, c && Fr(o, a), s && Lr(o, a), /*#__PURE__*/ W.createElement(me, Pr(o.angle, o.cx, o.cy, a), /*#__PURE__*/ W.createElement(he, { label: o.label }), o.children)));
========
	return /*#__PURE__*/ G.createElement(Ie, { zIndex: o.zIndex }, /*#__PURE__*/ G.createElement(N, { className: I("recharts-polar-radius-axis", Er, o.className) }, c && Mr(o, a), s && Pr(o, a), /*#__PURE__*/ G.createElement(de, jr(o.angle, o.cx, o.cy, a), /*#__PURE__*/ G.createElement(fe, { label: o.label }), o.children)));
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
};
function Ir(e) {
	var t = Ut(e, Qe);
	return /*#__PURE__*/ G.createElement(G.Fragment, null, /*#__PURE__*/ G.createElement(Or, {
========
	}, Er), r = W(Jt), i = W((e) => Vn(e, "radiusAxis", t)), a = W((e) => Hn(e, "radiusAxis", t, !1));
	if (r == null || !a || !a.length || i == null) return null;
	var o = J(J(J({}, e), n), {}, { scale: i }, r), s = o.tick, c = o.axisLine;
	return /*#__PURE__*/ G.createElement(Le, { zIndex: o.zIndex }, /*#__PURE__*/ G.createElement(N, { className: I("recharts-polar-radius-axis", Tr, o.className) }, c && jr(o, a), s && Nr(o, a), /*#__PURE__*/ G.createElement(fe, Ar(o.angle, o.cx, o.cy, a), /*#__PURE__*/ G.createElement(pe, { label: o.label }), o.children)));
};
function Fr(e) {
	var t = Ut(e, Ze);
	return /*#__PURE__*/ G.createElement(G.Fragment, null, /*#__PURE__*/ G.createElement(Dr, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}), /*#__PURE__*/ G.createElement(Fr, t));
}
Ir.displayName = "PolarRadiusAxis";
// node_modules/es-toolkit/dist/array/last.mjs
function Lr(e) {
	return e[e.length - 1];
}
// node_modules/es-toolkit/dist/compat/array/last.mjs
function Rr(e) {
	if (Ct(e) && e.length !== 0) return Lr(pr(e));
}
// node_modules/recharts/es6/state/selectors/radarSelectors.js
function zr(e, t) {
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Br(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? zr(Object(n), !0).forEach(function(t) {
			Vr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zr(Object(n)).forEach(function(t) {
========
function zr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Rr(Object(n), !0).forEach(function(t) {
			Br(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Rr(Object(n)).forEach(function(t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Vr(e, t, n) {
	return (t = Hr(t)) in e ? Object.defineProperty(e, t, {
========
function Br(e, t, n) {
	return (t = Vr(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Hr(e) {
	var t = Ur(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ur(e, t) {
========
function Vr(e) {
	var t = Hr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Hr(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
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
========
var Wr = (e, t) => Un(e, "radiusAxis", t), Gr = R([Wr], (e) => {
	if (e != null) return { scale: e };
}), Kr = R([Yt, Wr], (e, t) => {
	if (e != null && t != null) return Br(Br({}, e), {}, { scale: t });
}), qr = (e, t, n, r) => Wn(e, "radiusAxis", t, r), Jr = (e, t, n) => Wt(e, n), Yr = (e, t, n) => Un(e, "angleAxis", n), Xr = R([Jr, Yr], (e, t) => {
	if (e != null && t != null) return Br(Br({}, e), {}, { scale: t });
}), Zr = (e, t, n, r) => Wn(e, "angleAxis", n, r), Qr = R([
	Jr,
	Yr,
	Jt,
	(e, t, n) => Gt(e, n)
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
], (e, t, n, r) => {
	if (n != null && t != null && r != null) return {
		scale: t,
		type: e.type,
		dataKey: e.dataKey,
		cx: n.cx,
		cy: n.cy,
		range: r
	};
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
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
========
}), $r = (e, t, n, r, i) => i, ei = R([
	qt,
	Kr,
	qr,
	Xr,
	Zr
], (e, t, n, r, i) => wt(e, "radiusAxis") ? lt(t, n, !1) : lt(r, i, !1)), ti = R([Jn, $r], (e, t) => {
	if (e != null) return e.find((e) => e.type === "radar" && t === e.id)?.dataKey;
}), ni = R([
	Gr,
	Qr,
	Kt,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
	ti,
	ei
], (e, t, n, r, i) => {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex;
	if (e != null && t != null && a != null && i != null && r != null) return gi({
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		radiusAxis: e,
		angleAxis: t,
		displayedData: a.slice(o, s + 1),
		dataKey: r,
		bandSize: i
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}), ri = [
	"id",
	"dotFill",
	"unthemedColors"
], ii = [
========
}), ni = [
	"id",
	"dotFill",
	"unthemedColors"
], ri = [
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	"shape",
	"isRange",
	"connectNulls",
	"dotFill",
	"fillObject"
];
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function ai() {
	return ai = Object.assign ? Object.assign.bind() : function(e) {
========
function ii() {
	return ii = Object.assign ? Object.assign.bind() : function(e) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}, ai.apply(null, arguments);
}
function oi(e, t) {
========
	}, ii.apply(null, arguments);
}
function ai(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		t % 2 ? oi(Object(n), !0).forEach(function(t) {
			si(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : oi(Object(n)).forEach(function(t) {
========
		t % 2 ? ai(Object(n), !0).forEach(function(t) {
			oi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ai(Object(n)).forEach(function(t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function si(e, t, n) {
	return (t = ci(t)) in e ? Object.defineProperty(e, t, {
========
function oi(e, t, n) {
	return (t = si(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function ci(e) {
	var t = li(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function li(e, t) {
========
function si(e) {
	var t = ci(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ci(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function ui(e, t) {
	if (e == null) return {};
	var n, r, i = di(e, t);
========
function li(e, t) {
	if (e == null) return {};
	var n, r, i = ui(e, t);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function di(e, t) {
========
function ui(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function fi(e, t) {
	return e && e !== "none" ? e : t;
}
var pi = (e, t, n) => {
========
function di(e, t) {
	return e && e !== "none" ? e : t;
}
var fi = (e, t, n) => {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType, c = e.hide, l = e.dot;
	return [{
		inactive: c,
		dataKey: r,
		type: s,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		dot: mt(l, {
			fill: t ?? o,
			stroke: a
		}, !1),
		color: fi(a, o),
		fill: n,
		value: _t(i, r),
		payload: e
	}];
}, mi = /*#__PURE__*/ G.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.tooltipType, c = e.id, l = {
		dataDefinedOnItem: void 0,
		getPosition: Nt,
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			nameKey: void 0,
			dataKey: t,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			name: _t(a, t),
			hide: o,
			type: s,
			color: fi(n, i),
========
			name: gt(a, t),
			hide: o,
			type: s,
			color: di(n, i),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			unit: "",
			graphicalItemId: c,
			ignoreDataEntryColors: !0
		}
	};
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /*#__PURE__*/ W.createElement(De, { tooltipEntrySettings: l });
========
	return /*#__PURE__*/ G.createElement(we, { tooltipEntrySettings: l });
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
});
function hi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = ui(n, ri), c = H(s);
	return /*#__PURE__*/ G.createElement(te, {
========
	return /*#__PURE__*/ G.createElement(Te, { tooltipEntrySettings: l });
});
function mi(e) {
	var t = e.points, n = e.props, r = n.dot, i = n.dataKey;
	n.id;
	var a = n.dotFill, o = n.unthemedColors, s = li(n, ni), c = H(s);
	return /*#__PURE__*/ G.createElement(D, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		points: t,
		dot: r,
		className: "recharts-radar-dots",
		dotClassName: "recharts-radar-dot",
		dataKey: i,
		baseProps: Y(Y({}, c), {}, { fill: a ?? c.fill }),
		unthemedColors: o
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function gi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = vt(e, n.dataKey, r), u = vt(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Rr(u) : u, m = Tt(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(Y(Y({}, B(o, s, m, f)), {}, {
========
function hi(e) {
	var t = e.radiusAxis, n = e.angleAxis, r = e.displayedData, i = e.dataKey, a = e.bandSize, o = n.cx, s = n.cy, c = !1, l = [], u = n.range[0] > n.range[1], d = n.type !== "number" && u ? a ?? 0 : 0;
	r.forEach((e, r) => {
		var a = _t(e, n.dataKey, r), u = _t(e, i), f = (n.scale.map(a) ?? 0) + d, p = Array.isArray(u) ? Lr(u) : u, m = wt(p) ? NaN : t.scale.map(p) ?? 0;
		Array.isArray(u) && u.length >= 2 && (c = !0), l.push(Y(Y({}, V(o, s, m, f)), {}, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			var n = e.value[0], r = Tt(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(Y(Y({}, e), {}, { radius: r }, B(o, s, r, e.angle)));
========
			var n = e.value[0], r = wt(n) ? NaN : t.scale.map(n) ?? 0;
			f.push(Y(Y({}, e), {}, { radius: r }, V(o, s, r, e.angle)));
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		} else f.push(e);
	}), {
		points: l,
		isRange: c,
		baseLinePoints: f
	};
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function _i(e) {
========
function gi(e) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /*#__PURE__*/ G.createElement(m, { value: t ? i : void 0 }, r);
}
function vi(e) {
========
	return /*#__PURE__*/ G.createElement(p, { value: t ? i : void 0 }, r);
}
function _i(e) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	var t = e.points, n = e.baseLinePoints, r = e.props;
	if (t == null) return null;
	var i = r.shape, a = r.isRange, o = r.connectNulls;
	r.dotFill;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	var s = r.fillObject, c = ui(r, ii), l = s == null ? r.fill : pt(gt(r.id)), u = /*#__PURE__*/ G.isValidElement(i) ? /*#__PURE__*/ G.cloneElement(i, Y(Y({}, c), {}, {
========
	var s = r.fillObject, c = li(r, ri), l = s == null ? r.fill : ft(ht(r.id)), u = /*#__PURE__*/ G.isValidElement(i) ? /*#__PURE__*/ G.cloneElement(i, Y(Y({}, c), {}, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		fill: l,
		points: t
	})) : typeof i == "function" ? i(Y(Y({}, c), {}, {
		fill: l,
		points: t
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	})) : /*#__PURE__*/ G.createElement(Bn, ai({}, tn(r), {
========
	})) : /*#__PURE__*/ G.createElement(zn, ii({}, tn(r), {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /*#__PURE__*/ W.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ W.createElement(vi, {
========
	return /*#__PURE__*/ G.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ G.createElement(hi, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	return /*#__PURE__*/ G.createElement(N, { className: "recharts-radar-polygon" }, u, /*#__PURE__*/ G.createElement(mi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		props: r,
		points: t
	}));
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var yi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [Y(Y({}, e.next), {}, {
	x: St(e.prev.x, e.next.x, t),
	y: St(e.prev.y, e.next.y, t)
})] : [Y(Y({}, e.next), {}, {
	x: St(e.next.cx, e.next.x, t),
	y: St(e.next.cy, e.next.y, t)
})]);
function bi(e) {
	var t = e.props, n = e.previousPointsRef, r = e.previousBaseLinePointsRef, i = t.points, a = t.baseLinePoints, o = t.isAnimationActive, s = t.animationBegin, c = t.animationDuration, u = t.animationEasing, d = t.animationMatchBy, f = t.animationInterpolateFn, p = t.onAnimationStart, m = t.onAnimationEnd, h = gn(t, r), g = h.startValue, _ = jt(g ?? null, a, d), v = hn(p, m), y = v.isAnimating, b = v.handleAnimationStart, x = v.handleAnimationEnd, S = En();
	return S == null ? null : /*#__PURE__*/ G.createElement(_i, {
		showLabels: !y,
		points: i
	}, /*#__PURE__*/ G.createElement(l, {
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		return h.syncStepValue(r, n), /*#__PURE__*/ G.createElement(vi, {
========
		return h.syncStepValue(r, n), /*#__PURE__*/ G.createElement(_i, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			points: e,
			baseLinePoints: r,
			props: t
		});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}), /*#__PURE__*/ W.createElement(se, { label: t.label }), t.children);
========
	}), /*#__PURE__*/ G.createElement(ce, { label: t.label }), t.children);
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
}
function xi(e) {
	var t = (0, G.useRef)(void 0), n = (0, G.useRef)(void 0);
	return /*#__PURE__*/ G.createElement(bi, {
========
	}), /*#__PURE__*/ G.createElement(M, { label: t.label }), t.children);
}
function bi(e) {
	var t = (0, G.useRef)(void 0), n = (0, G.useRef)(void 0);
	return /*#__PURE__*/ G.createElement(yi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		props: e,
		previousPointsRef: t,
		previousBaseLinePointsRef: n
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var Si = {
========
var xi = {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	activeDot: !0,
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	animationMatchBy: Mt,
	animationInterpolateFn: yi,
========
	animationMatchBy: jt,
	animationInterpolateFn: vi,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	radiusAxisId: 0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	zIndex: E.area
};
function Ci(e) {
	var t = e.hide, n = e.className, r = e.points;
	if (t) return null;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	var i = Ze("recharts-radar", n);
	return /*#__PURE__*/ W.createElement(ze, { zIndex: e.zIndex }, /*#__PURE__*/ W.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ W.createElement("defs", null, /*#__PURE__*/ W.createElement(ie, {
		id: yt(e.id),
========
	var i = I("recharts-radar", n);
	return /*#__PURE__*/ G.createElement(Ie, { zIndex: e.zIndex }, /*#__PURE__*/ G.createElement(N, { className: i }, e.fillObject != null && /*#__PURE__*/ G.createElement("defs", null, /*#__PURE__*/ G.createElement(j, {
		id: gt(e.id),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
		fillObject: e.fillObject,
		color: e.fill
	})), /*#__PURE__*/ G.createElement(xi, e)), /*#__PURE__*/ G.createElement(s, {
		points: r,
		mainColor: fi(e.stroke, e.fill),
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		itemDataKey: e.dataKey,
		activeDot: e.activeDot,
		themedActiveStyles: e.themedActiveStyles
	}));
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function wi(e) {
	var t = wn(), n = W((n) => ni(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ G.createElement(Ci, ai({}, e, {
========
function Ci(e) {
	var t = wn(), n = W((n) => ti(n, e.radiusAxisId, e.angleAxisId, t, e.id));
	return n?.points == null ? null : /*#__PURE__*/ G.createElement(Si, ii({}, e, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		points: n?.points,
		baseLinePoints: n?.baseLinePoints,
		isRange: n?.isRange
	}));
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Ti(e) {
	var t = $t(e.fill), n = t.color, r = t.fillObject, i = Y(Y({}, e), {}, { fill: n }), a = On(), o = bn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? Si.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? Si.radiusAxisId
	}), s = Sn(o, i), c = Cn(o, i), l = r ?? c, u = An(s), d = yn(s, i, void 0), f = d?.strokeDasharray, p = Nn(i), m = Mn(s, i), h = Y(Y({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? ft(i.dot),
========
function wi(e) {
	var t = $t(e.fill), n = t.color, r = t.fillObject, i = Y(Y({}, e), {}, { fill: n }), a = On(), o = bn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? xi.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? xi.radiusAxisId
	}), s = Sn(o, i), c = Cn(o, i), l = r ?? c, u = An(s), d = yn(s, i, void 0), f = d?.strokeDasharray, p = Nn(i), m = Mn(s, i), h = Y(Y({}, i), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? dt(i.dot),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		fill: i.fill ?? d?.fill,
		fillOpacity: i.fillOpacity ?? d?.fillOpacity,
		stroke: i.stroke ?? d?.stroke,
		strokeOpacity: i.strokeOpacity ?? d?.strokeOpacity,
		strokeWidth: i.strokeWidth ?? d?.strokeWidth,
		strokeDasharray: i.strokeDasharray ?? (Array.isArray(f) ? f.join(",") : f)
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}), g = qt(h, Ti), _ = i.fill ?? (a == null ? g.fill : hi(g.stroke, d?.fill)), v = Nn(hi(g.stroke, g.fill));
	return /*#__PURE__*/ W.createElement(_e, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ W.createElement(W.Fragment, null, /*#__PURE__*/ W.createElement(Te, {
========
	}), g = Ut(h, Si), _ = i.fill ?? (a == null ? g.fill : fi(g.stroke, d?.fill)), v = kn(fi(g.stroke, g.fill));
	return /*#__PURE__*/ G.createElement(me, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ G.createElement(G.Fragment, null, /*#__PURE__*/ G.createElement(Se, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	}), g = Ut(h, xi), _ = i.fill ?? (a == null ? g.fill : di(g.stroke, d?.fill)), v = kn(di(g.stroke, g.fill));
	return /*#__PURE__*/ G.createElement(he, {
		id: g.id,
		type: "radar"
	}, (e) => /*#__PURE__*/ G.createElement(G.Fragment, null, /*#__PURE__*/ G.createElement(Ce, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		type: "radar",
		id: e,
		data: void 0,
		dataKey: g.dataKey,
		hide: g.hide,
		angleAxisId: g.angleAxisId,
		radiusAxisId: g.radiusAxisId
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}), /*#__PURE__*/ W.createElement(Ee, { legendPayload: gi(g, _, l) }), /*#__PURE__*/ W.createElement(_i, {
========
	}), /*#__PURE__*/ G.createElement(Ce, { legendPayload: pi(g, _, l) }), /*#__PURE__*/ G.createElement(mi, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	}), /*#__PURE__*/ G.createElement(we, { legendPayload: fi(g, _, l) }), /*#__PURE__*/ G.createElement(pi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		dataKey: g.dataKey,
		stroke: g.stroke,
		strokeWidth: g.strokeWidth,
		fill: g.fill,
		name: g.name,
		hide: g.hide,
		tooltipType: g.tooltipType,
		id: e
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}), /*#__PURE__*/ G.createElement(T, { value: u }, /*#__PURE__*/ G.createElement(w, { value: v }, /*#__PURE__*/ G.createElement(wi, ai({}, g, {
========
	}), /*#__PURE__*/ G.createElement(C, { value: u }, /*#__PURE__*/ G.createElement(S, { value: v }, /*#__PURE__*/ G.createElement(Ci, ii({}, g, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		id: e,
		dotFill: _,
		fillObject: l,
		unthemedColors: p,
		themedActiveStyles: m
	}))))));
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
Ti.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Ei(e, t) {
========
wi.displayName = "Radar";
// node_modules/recharts/es6/chart/RadarChart.js
function Ti(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Di(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ei(Object(n), !0).forEach(function(t) {
			Oi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ei(Object(n)).forEach(function(t) {
========
function Ei(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ti(Object(n), !0).forEach(function(t) {
			Di(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ti(Object(n)).forEach(function(t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Oi(e, t, n) {
	return (t = ki(t)) in e ? Object.defineProperty(e, t, {
========
function Di(e, t, n) {
	return (t = Oi(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function ki(e) {
	var t = Ai(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ai(e, t) {
========
function Oi(e) {
	var t = ki(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ki(e, t) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var ji = ["axis"], Mi = Di(Di({}, qn), {}, {
	layout: "centric",
	startAngle: 90,
	endAngle: -270
}), Ni = /*#__PURE__*/ (0, G.forwardRef)((e, t) => {
	var n = Ut(e, Mi);
	return /*#__PURE__*/ G.createElement(Kn, {
		chartName: "RadarChart",
		defaultTooltipEventType: "axis",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		validateTooltipEventTypes: Pi,
		tooltipPayloadSearcher: Ke,
========
		validateTooltipEventTypes: ji,
		tooltipPayloadSearcher: Ue,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
		categoricalChartProps: n,
		ref: t
	});
}), X = Vt(), Pi = G.memo(function({ cx: e, cy: t, dataKey: n, chartId: r, className: i, fillOpacity: a = 1, type: o = "default", maskId: s }) {
	let c = G.useId().replace(/:/g, ""), l = `url(#${r}-colors-${String(n)})`;
	if (e === void 0 || t === void 0) return null;
	switch (o) {
		case "border": return /* @__PURE__ */ (0, X.jsx)(Ii, {
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		case "colored-border": return /* @__PURE__ */ (0, X.jsx)(Li, {
========
		case "colored-border": return /* @__PURE__ */ (0, X.jsx)(Ii, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		default: return /* @__PURE__ */ (0, X.jsx)(Fi, {
========
		default: return /* @__PURE__ */ (0, X.jsx)(Pi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			cx: e,
			cy: t,
			dotId: c,
			fillOpacity: a,
			gradientUrl: l,
			className: i,
			maskId: s
		});
	}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}), Fi = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
========
}), Pi = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
Ri.displayName = "DefaultDot";
var zi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Qe(a, "text-background"),
========
Fi.displayName = "DefaultDot";
var Ii = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Je(a, "text-background"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
Pi.displayName = "DefaultDot";
var Fi = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Je(a, "text-background"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
zi.displayName = "PrimaryBorderDot";
var Bi = W.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Qe(a, "text-background"),
========
Ii.displayName = "PrimaryBorderDot";
var Li = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Je(a, "text-background"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
Fi.displayName = "PrimaryBorderDot";
var Ii = G.memo(({ cx: e, cy: t, dotId: n, fillOpacity: r, gradientUrl: i, className: a, maskId: o }) => /* @__PURE__ */ (0, X.jsxs)("g", {
	className: Je(a, "text-background"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
Li.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Ri = 1, zi = .3, Bi = 6, Vi = 1500, Hi = "value", Ui = (0, G.createContext)(null);
function Wi() {
	let e = (0, G.use)(Ui);
========
Ii.displayName = "ColoredBorderDot";
// src/react/evilcharts/registry/charts/recharts-radar-chart.tsx
var Li = 1, Ri = .3, zi = 6, Bi = 1500, Vi = "value", Hi = (0, G.createContext)(null);
function Ui() {
	let e = (0, G.use)(Hi);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (!e) throw Error("Radar chart parts (<Radar />, <PolarAngleAxis />, …) must be used within <EvilRadarChart />");
	return e;
}
function Z({ config: e, data: t, children: n, className: r, chartProps: i, backgroundVariant: a, defaultSelectedDataKey: o = null, onSelectionChange: s, isLoading: c = !1, loadingPoints: l }) {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	let u = (0, G.useId)().replace(/:/g, ""), [d, f] = (0, G.useState)(o), p = ea(c, l), m = (0, G.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), h = (0, G.useMemo)(() => ({
========
	let u = (0, G.useId)().replace(/:/g, ""), [d, f] = (0, G.useState)(o), p = $i(c, l), g = (0, G.useCallback)((e) => {
		f(e), s?.(e);
	}, [s]), _ = (0, G.useMemo)(() => ({
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /* @__PURE__ */ (0, X.jsx)(Ui, {
		value: h,
		children: /* @__PURE__ */ (0, X.jsxs)(_, {
			className: r,
			config: e,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			children: [/* @__PURE__ */ (0, X.jsx)(ce, { isLoading: c }), /* @__PURE__ */ (0, X.jsxs)(Ii, {
========
			children: [/* @__PURE__ */ (0, X.jsx)(le, { isLoading: c }), /* @__PURE__ */ (0, X.jsxs)(Ni, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	return /* @__PURE__ */ (0, X.jsx)(Hi, {
		value: _,
		children: /* @__PURE__ */ (0, X.jsxs)(h, {
			className: r,
			config: e,
			children: [/* @__PURE__ */ (0, X.jsx)(oe, { isLoading: c }), /* @__PURE__ */ (0, X.jsxs)(Mi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				id: u,
				data: c ? p : t,
				...i,
				children: [
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					a && /* @__PURE__ */ (0, X.jsx)(g, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, X.jsx)(ta, {})
========
					a && /* @__PURE__ */ (0, X.jsx)(m, { variant: a }),
					n,
					c && /* @__PURE__ */ (0, X.jsx)(ea, {})
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				]
			})]
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var Gi = () => null, Ki = () => null, qi = (e, t, n, r) => {
	let i = !1, a = !1;
	return G.Children.forEach(e, (e) => {
		if ((0, G.isValidElement)(e)) {
			if (e.type === Gi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, X.jsx)(Pi, {
========
var Wi = () => null, Gi = () => null, Ki = (e, t, n, r) => {
	let i = !1, a = !1;
	return G.Children.forEach(e, (e) => {
		if ((0, G.isValidElement)(e)) {
			if (e.type === Wi) {
				let { variant: a } = e.props;
				i = /* @__PURE__ */ (0, X.jsx)(Ni, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
					type: a,
					dataKey: n,
					chartId: t,
					fillOpacity: r
				});
			}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			if (e.type === Ki) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, X.jsx)(Pi, {
========
			if (e.type === Gi) {
				let { variant: i } = e.props;
				a = /* @__PURE__ */ (0, X.jsx)(Ni, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, Ji = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("stop", {
========
}, qi = ({ dataKey: e, colorsCount: t, opacities: n }) => t === 1 ? /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)("stop", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}) }), Yi = ({ id: e, dataKey: t, config: n }) => {
	let r = dt(n[t] ?? {});
========
}) }), Ji = ({ id: e, dataKey: t, config: n }) => {
	let r = ut(n[t] ?? {});
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "0",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: /* @__PURE__ */ (0, X.jsx)(Ji, {
========
		children: /* @__PURE__ */ (0, X.jsx)(qi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			dataKey: t,
			colorsCount: r
		})
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, Xi = ({ id: e, dataKey: t, config: n }) => {
	let r = dt(n[t] ?? {});
========
}, Yi = ({ id: e, dataKey: t, config: n }) => {
	let r = ut(n[t] ?? {});
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	return /* @__PURE__ */ (0, X.jsx)("linearGradient", {
		id: `${e}-radar-stroke-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: /* @__PURE__ */ (0, X.jsx)(Ji, {
========
		children: /* @__PURE__ */ (0, X.jsx)(qi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			dataKey: t,
			colorsCount: r
		})
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, Zi = ({ id: e, dataKey: t, config: n }) => {
	let r = dt(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
========
}, Xi = ({ id: e, dataKey: t, config: n }) => {
	let r = ut(n[t] ?? {}), i = r === 1 ? [.8, .3] : Array.from({ length: r }, (e, t) => t === 0 ? .8 : .3);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	return /* @__PURE__ */ (0, X.jsx)("radialGradient", {
		id: `${e}-radar-fill-${t}`,
		cx: "50%",
		cy: "50%",
		r: "50%",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: /* @__PURE__ */ (0, X.jsx)(Ji, {
========
		children: /* @__PURE__ */ (0, X.jsx)(qi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			dataKey: t,
			colorsCount: r,
			opacities: i
		})
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, Qi = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, X.jsxs)("filter", {
========
}, Zi = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, X.jsxs)("filter", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}), $i = (e) => [
========
}), Qi = (e) => [
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
].slice(0, e).map((e) => ({
	skill: e,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	[Hi]: 30 + Math.random() * 70
}));
function ea(e, t = Bi) {
========
	[Vi]: 30 + Math.random() * 70
}));
function $i(e, t = zi) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	let [n, r] = (0, G.useState)(0);
	return (0, G.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			r((e) => e + 1);
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		}, Vi);
		return () => clearInterval(t);
	}, [e]), (0, G.useMemo)(() => $i(t), [t, n]);
}
var ta = () => /* @__PURE__ */ (0, X.jsx)(Ti, {
	dataKey: Hi,
========
		}, Bi);
		return () => clearInterval(t);
	}, [e]), (0, G.useMemo)(() => Qi(t), [t, n]);
}
var ea = () => /* @__PURE__ */ (0, X.jsx)(wi, {
	dataKey: Vi,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	stroke: "currentColor",
	strokeOpacity: .3,
	strokeWidth: 2,
	fill: "currentColor",
	fillOpacity: .1,
	dot: !1,
	isAnimationActive: !0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	animationDuration: Vi,
	animationEasing: "ease-in-out"
});
Z.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = zi, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = Wi(), d = (0, G.useId)().replace(/:/g, "");
========
	animationDuration: Bi,
	animationEasing: "ease-in-out"
});
Z.Radar = function({ dataKey: e, variant: t = "filled", fillOpacity: n = Ri, isGlowing: r = !1, isClickable: i = !1, children: a, radarProps: o }) {
	let { config: s, isLoading: c, selectedDataKey: l, selectDataKey: u } = Ui(), d = (0, G.useId)().replace(/:/g, "");
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (c) return null;
	let f = i && l !== null && l !== e, p = {
		stroke: f ? .2 : 1,
		fill: f ? .1 : 1,
		dot: f ? .2 : 1
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}, m = t === "filled", { dot: h, activeDot: g } = qi(a, d, e, p.dot);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(Ti, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Ri,
========
	}, m = t === "filled", { dot: h, activeDot: g } = Ki(a, d, e, p.dot);
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsx)(wi, {
		dataKey: e,
		stroke: `url(#${d}-radar-stroke-${e})`,
		strokeOpacity: p.stroke,
		strokeWidth: Li,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		/* @__PURE__ */ (0, X.jsx)(Yi, {
========
		/* @__PURE__ */ (0, X.jsx)(Ji, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			id: d,
			dataKey: e,
			config: s
		}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		/* @__PURE__ */ (0, X.jsx)(Xi, {
========
		/* @__PURE__ */ (0, X.jsx)(Yi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			id: d,
			dataKey: e,
			config: s
		}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		m && /* @__PURE__ */ (0, X.jsx)(Zi, {
========
		m && /* @__PURE__ */ (0, X.jsx)(Xi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			id: d,
			dataKey: e,
			config: s
		}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		r && /* @__PURE__ */ (0, X.jsx)(Qi, {
========
		r && /* @__PURE__ */ (0, X.jsx)(Zi, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			id: d,
			dataKey: e
		})
	] })] });
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, Z.Dot = Gi, Z.ActiveDot = Ki, Z.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, X.jsx)(fr, {
========
}, Z.Dot = Wi, Z.ActiveDot = Gi, Z.PolarGrid = function({ gridType: e = "polygon", stroke: t = "currentColor", strokeOpacity: n = .2, strokeDasharray: r = "3 4", ...i }) {
	return /* @__PURE__ */ (0, X.jsx)(dr, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	let { isLoading: r } = Wi();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(zn, {
========
	let { isLoading: r } = Ui();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(Rn, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		tick: e,
		tickLine: t,
		...n
	});
}, Z.PolarRadiusAxis = function({ tick: e = {
	fill: "currentColor",
	fontSize: 10
}, tickLine: t = !1, axisLine: n = !1, ...r }) {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	let { isLoading: i } = Wi();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(Ir, {
========
	let { isLoading: i } = Ui();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(Fr, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		tick: e,
		tickLine: t,
		axisLine: n,
		...r
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	let { isLoading: r, selectedDataKey: i } = Wi();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(S, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, X.jsx)(C, {
========
	let { isLoading: r, selectedDataKey: i } = Ui();
	return r ? null : /* @__PURE__ */ (0, X.jsx)(b, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, X.jsx)(x, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = Wi();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(y, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, X.jsx)(b, {
========
	let { isLoading: i, selectedDataKey: a, selectDataKey: o } = Ui();
	return i ? null : /* @__PURE__ */ (0, X.jsx)(_, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, X.jsx)(v, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			selected: a,
			onSelectChange: o,
			isClickable: r,
			variant: e
		})
	});
};
// src/react/taste/charts.tsx
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function na(e) {
	let { x: t = 0, cx: n, textAnchor: r, payload: i, ...a } = e, o = String(i?.value ?? ""), s = typeof n == "number" ? n * 2 : 0, c = s ? r === "start" ? s - t : r === "end" ? t : 2 * Math.min(t, s - t) : 56;
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /* @__PURE__ */ (0, X.jsxs)("g", { children: [/* @__PURE__ */ (0, X.jsx)("title", { children: o }), /* @__PURE__ */ (0, X.jsx)(Ne, {
========
	return /* @__PURE__ */ (0, X.jsxs)("g", { children: [/* @__PURE__ */ (0, X.jsx)("title", { children: o }), /* @__PURE__ */ (0, X.jsx)(Ae, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
function ta(e) {
	let { x: t = 0, cx: n, textAnchor: r, payload: i, ...a } = e, o = String(i?.value ?? ""), s = typeof n == "number" ? n * 2 : 0, c = s ? r === "start" ? s - t : r === "end" ? t : 2 * Math.min(t, s - t) : 56;
	return /* @__PURE__ */ (0, X.jsxs)("g", { children: [/* @__PURE__ */ (0, X.jsx)("title", { children: o }), /* @__PURE__ */ (0, X.jsx)(je, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		...a,
		x: t,
		textAnchor: r,
		fill: "currentColor",
		fontSize: 12,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: rt(o, c - 4)
	})] });
}
var ra = [
========
		children: nt(o, c - 4)
	})] });
}
var na = [
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	"stroke-chart-1",
	"stroke-chart-2",
	"stroke-chart-3",
	"stroke-chart-4",
	"stroke-chart-5",
	"stroke-chart-6"
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
], ia = [
========
], ra = [
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	"fill-chart-1",
	"fill-chart-2",
	"fill-chart-3",
	"fill-chart-4",
	"fill-chart-5",
	"fill-chart-6"
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
], aa = { value: {
	label: U("manage:tasteCharts.tagOccurrences"),
	colors: fn(p[3])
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
========
], ia = { radius: { value: {
	label: U("manage:tasteCharts.tagOccurrences"),
	colors: fn(f[3])
} }.value }, aa = (e, t) => Math.sqrt(e / t);
function oa({ rows: e, label: t }) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	let n = It(e);
	if (!n.length) return null;
	let r = n[0].value, i = n.map((e) => ({
		...e,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		radius: la(e.value, r)
========
		radius: aa(e.value, r)
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	}));
	return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "img",
		"aria-label": U("manage:tasteCharts.radarSummary", {
			label: t,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			items: Ot(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, X.jsxs)(Z, {
			data: i,
			config: ca,
========
			items: Dt(i.map((e) => e.name))
		}),
		children: /* @__PURE__ */ (0, X.jsxs)(Z, {
			data: i,
			config: ia,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			chartProps: { outerRadius: "58%" },
			className: "aspect-auto h-70 text-text-secondary",
			children: [
				/* @__PURE__ */ (0, X.jsx)(Z.PolarGrid, {}),
				/* @__PURE__ */ (0, X.jsx)(Z.PolarAngleAxis, {
					dataKey: "name",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					tick: /* @__PURE__ */ (0, X.jsx)(na, {})
========
					tick: /* @__PURE__ */ (0, X.jsx)(ta, {})
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				}),
				/* @__PURE__ */ (0, X.jsx)(Z.PolarRadiusAxis, {
					domain: [0, 1],
					allowDecimals: !0,
					tick: !1
				}),
				/* @__PURE__ */ (0, X.jsx)(Z.Radar, { dataKey: "radius" }),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				/* @__PURE__ */ (0, X.jsx)(x, { valueKey: "value" })
========
				/* @__PURE__ */ (0, X.jsx)(y, { valueKey: "value" })
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			]
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function da({ rows: e, label: t }) {
	let n = pn(e, 8);
	return n.length ? /* @__PURE__ */ (0, X.jsx)("section", {
		"aria-label": t,
		className: `flex grow flex-col ${oa[n.length]}`,
		children: /* @__PURE__ */ (0, X.jsxs)(O, {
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
				/* @__PURE__ */ (0, X.jsx)(O.YAxis, {
					dataKey: "name",
					interval: 0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					tick: /* @__PURE__ */ (0, X.jsx)(m, { along: "y" }),
					width: Xe(n.map((e) => e.name))
========
					tick: /* @__PURE__ */ (0, X.jsx)(h, { along: "y" }),
					width: qe(n.map((e) => e.name))
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
				}),
				/* @__PURE__ */ (0, X.jsx)(O.XAxis, {
					hide: !0,
					domain: Ln
				}),
				/* @__PURE__ */ (0, X.jsx)(O.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: Vn("right")
					}
				}),
				/* @__PURE__ */ (0, X.jsx)(x, {})
			]
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function fa({ flows: e }) {
	let [t, n] = (0, G.useState)(null), r = it(e);
========
function ca({ flows: e }) {
	let [t, n] = (0, G.useState)(null), r = rt(e);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	if (!r) return null;
	let i = t?.node ?? null, a = (e, n) => t ? i === null ? t.label === n : e.source === i || e.target === i : !0;
	return /* @__PURE__ */ (0, X.jsxs)("section", {
		className: f,
		children: [
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			/* @__PURE__ */ (0, X.jsx)(v, {
========
			/* @__PURE__ */ (0, X.jsx)(g, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
						className: R("outline-none transition-opacity", oa[e.color]),
========
						className: Ze("outline-none transition-opacity", ra[e.color]),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
						className: z("outline-none transition-opacity", na[e.color]),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							className: e.side === "source" ? ia[e.color] : "fill-text-secondary"
========
							className: e.side === "source" ? ra[e.color] : "fill-text-secondary"
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						}), /* @__PURE__ */ (0, X.jsxs)("text", {
							x: ne[e.side],
							y: e.y + e.height / 2,
							textAnchor: e.side === "source" ? "end" : "start",
							dominantBaseline: "middle",
							className: t?.node === e.index ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							children: [at(e.name), /* @__PURE__ */ (0, X.jsx)("tspan", {
								x: k[e.side],
========
							children: [it(e.name), /* @__PURE__ */ (0, X.jsx)("tspan", {
								x: ne[e.side],
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var ga = Ye({
	variant: "raised",
	radius: "tile",
	padding: "tile",
	className: "flex items-center gap-3"
});
function _a({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, W.useState)(!1), [o, s] = (0, W.useState)(""), [c, u] = (0, W.useState)(""), d = kn({
		mutationFn: (e) => $e(e, n),
========
var pa = "flex min-w-0 items-center gap-3 rounded-xl bg-background-primary-default p-3";
function ma({ browsers: e, sources: t, range: n, children: r }) {
	let [i, a] = (0, G.useState)(!1), [o, s] = (0, G.useState)(""), [c, l] = (0, G.useState)(""), d = Tn({
		mutationFn: (e) => Ye(e, n),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
		onSuccess: (e) => {
			V.setQueryData(sn(n), e.dashboard), a(!1), s(""), l("");
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)("section", {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		className: Ye({ className: "flex flex-col gap-4" }),
		"aria-label": H("manage:tasteSources.dataSources"),
========
		className: `${Ke()} flex flex-col gap-4`,
		"aria-label": U("manage:tasteSources.dataSources"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		children: [
			/* @__PURE__ */ (0, X.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, X.jsx)("h3", {
					className: "text-title-2-medium text-text-primary",
					children: U("manage:tasteSources.dataSources")
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				}), /* @__PURE__ */ (0, X.jsx)(u, {
========
				}), /* @__PURE__ */ (0, X.jsx)(l, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					/* @__PURE__ */ (0, X.jsx)(M, {
						label: H("manage:tasteSources.browserName"),
========
					/* @__PURE__ */ (0, X.jsx)(oe, {
						label: U("manage:tasteSources.browserName"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
					/* @__PURE__ */ (0, X.jsx)(j, {
						label: U("manage:tasteSources.browserName"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						value: o,
						onChange: s,
						maxLength: 80,
						isRequired: !0,
						isDisabled: d.isPending
					}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					/* @__PURE__ */ (0, X.jsx)(M, {
						label: H("manage:tasteSources.profilePath"),
========
					/* @__PURE__ */ (0, X.jsx)(oe, {
						label: U("manage:tasteSources.profilePath"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
					/* @__PURE__ */ (0, X.jsx)(j, {
						label: U("manage:tasteSources.profilePath"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						value: c,
						onChange: l,
						maxLength: 1024,
						isRequired: !0,
						isDisabled: d.isPending,
						hint: U("manage:tasteSources.profilePathHint")
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, X.jsx)(u, {
							variant: "ghost",
							disabled: d.isPending,
							onClick: () => {
								a(!1), d.reset();
							},
							children: U("manage:shared.cancel")
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
						}), /* @__PURE__ */ (0, X.jsx)(u, {
========
						}), /* @__PURE__ */ (0, X.jsx)(l, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
							type: "submit",
							variant: "secondary",
							disabled: !o.trim() || !c.trim(),
							...F(d.isPending),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							children: H("manage:shared.add")
========
							children: U("manage:shared.add")
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
							children: U("manage:shared.add")
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
						className: pa,
						children: [
							/* @__PURE__ */ (0, X.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, X.jsx)(Yn, { name: e.name })
========
						className: la,
						children: [
							/* @__PURE__ */ (0, X.jsx)("span", {
								className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
								children: /* @__PURE__ */ (0, X.jsx)(Jn, { name: e.name })
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
								children: [/* @__PURE__ */ (0, X.jsx)(u, {
									variant: "secondary",
									size: "small",
									...F(d.isPending),
									iconOnly: !0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
									leadingIcon: e.enabled ? pe : j,
									"aria-label": `${e.enabled ? H("manage:tasteSources.stopReading") : H("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
										e.enabled ? et({
											title: H("manage:tasteSources.stopReadingTitle", { browser: e.name }),
											body: H("manage:tasteSources.stopReadingBody"),
											confirmLabel: H("manage:tasteSources.stopReading"),
========
									leadingIcon: e.enabled ? ue : ae,
									"aria-label": `${e.enabled ? U("manage:tasteSources.stopReading") : U("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
========
									leadingIcon: e.enabled ? de : k,
									"aria-label": `${e.enabled ? U("manage:tasteSources.stopReading") : U("manage:customSources.enable")} ${e.name}`,
									onClick: () => {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										e.enabled ? Xe({
											title: U("manage:tasteSources.stopReadingTitle", { browser: e.name }),
											body: U("manage:tasteSources.stopReadingBody"),
											confirmLabel: U("manage:tasteSources.stopReading"),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
											onConfirm: () => d.mutateAsync({
												operation: "disable",
												id: e.id
											})
										}) : d.mutate({
											operation: "enable",
											id: e.id
										});
									}
								}), /* @__PURE__ */ (0, X.jsx)(u, {
									variant: "secondary",
									size: "small",
									iconOnly: !0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
									leadingIcon: E,
									...F(d.isPending),
									"aria-label": H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
										et({
											title: H("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: H("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: H("manage:tasteSources.deleteBrowser"),
========
									leadingIcon: D,
									...F(d.isPending),
									"aria-label": U("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
========
									leadingIcon: T,
									...F(d.isPending),
									"aria-label": U("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
									onClick: () => {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										Xe({
											title: U("manage:tasteSources.deleteBrowserTitle", { browser: e.name }),
											body: U("manage:tasteSources.deleteBrowserBody"),
											confirmLabel: U("manage:tasteSources.deleteBrowser"),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var va = 10, ya = R(le, ue, "text-body-2-medium"), ba = Ye({ className: "flex flex-col gap-4" }), xa = Ye({
	variant: "raised",
	radius: "tile",
	padding: "tile"
}), Sa = H("manage:taste.readHistoryTooltip"), Ca = H("manage:taste.noSourceHint"), wa = H("manage:taste.noLeadHint"), Ta = H("manage:taste.noCategoryHint"), Ea = H("manage:taste.gapHint"), Da = H("manage:taste.noBrowserTagHint"), Oa = H("manage:taste.noBrowserCreatorHint"), ka = H("manage:taste.noDomainHint"), Aa = H("manage:taste.noPeachTagHint"), ja = H("manage:taste.noPeachCreatorHint"), Ma = H("manage:taste.noPeachActressHint"), Na = H("manage:taste.guideLocal"), Pa = H("manage:taste.guideRemote"), Fa = H("manage:taste.guideRefresh"), Ia = H("manage:taste.removeSourceBody"), La = "peach-taste-guide-dismissed", Ra = "\0", za = (e, t) => {
	let [n = "", r = ""] = e.split(Ra);
========
var ha = 10, ga = `${Ke()} flex flex-col gap-4`, _a = "rounded-xl bg-background-primary-default p-3", va = U("manage:taste.readHistoryTooltip"), ya = U("manage:taste.noSourceHint"), ba = U("manage:taste.noLeadHint"), xa = U("manage:taste.noCategoryHint"), Sa = U("manage:taste.gapHint"), Ca = U("manage:taste.noBrowserTagHint"), wa = U("manage:taste.noBrowserCreatorHint"), Ta = U("manage:taste.noDomainHint"), Ea = U("manage:taste.noPeachTagHint"), Da = U("manage:taste.noPeachCreatorHint"), Oa = U("manage:taste.noPeachActressHint"), ka = U("manage:taste.guideLocal"), Aa = U("manage:taste.guideRemote"), ja = U("manage:taste.guideRefresh"), Ma = U("manage:taste.removeSourceBody"), Na = "peach-taste-guide-dismissed", Pa = "\0", Fa = (e, t) => {
	let [n = "", r = ""] = e.split(Pa);
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
var da = 10, fa = z(se, ce, "text-body-2-medium"), pa = `${qe()} flex flex-col gap-4`, ma = "rounded-xl bg-background-primary-default p-3", ha = U("manage:taste.readHistoryTooltip"), ga = U("manage:taste.noSourceHint"), _a = U("manage:taste.noLeadHint"), va = U("manage:taste.noCategoryHint"), ya = U("manage:taste.gapHint"), ba = U("manage:taste.noBrowserTagHint"), xa = U("manage:taste.noBrowserCreatorHint"), Sa = U("manage:taste.noDomainHint"), Ca = U("manage:taste.noPeachTagHint"), wa = U("manage:taste.noPeachCreatorHint"), Ta = U("manage:taste.noPeachActressHint"), Ea = U("manage:taste.guideLocal"), Da = U("manage:taste.guideRemote"), Oa = U("manage:taste.guideRefresh"), ka = U("manage:taste.removeSourceBody"), Aa = "peach-taste-guide-dismissed", ja = "\0", Ma = (e, t) => {
	let [n = "", r = ""] = e.split(ja);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [
		n,
		t,
		r
	] });
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
}, Ia = (0, G.createContext)(/* @__PURE__ */ (0, X.jsx)(d, {
========
}, Na = (0, G.createContext)(/* @__PURE__ */ (0, X.jsx)(u, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	size: "small",
	href: "/",
	children: U("manage:shared.browseCollection")
}));
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function La() {
	return (0, G.useContext)(Ia);
========
function Pa() {
	return (0, G.useContext)(Na);
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
}
function Q({ icon: e, term: t, figure: n, detail: r, accent: i, onOpen: a }) {
	let o = /* @__PURE__ */ (0, X.jsx)(Fn, {
		icon: e,
		label: t,
		figure: n,
		accent: i,
		meta: r
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return a ? /* @__PURE__ */ (0, X.jsx)(Oe, {
========
	return a ? /* @__PURE__ */ (0, X.jsx)(Te, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	return a ? /* @__PURE__ */ (0, X.jsx)(Ee, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		onPress: a,
		children: o
	}) : o;
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
var Ra = "scroll-mt-20 outline-none";
========
var Fa = "scroll-mt-20 outline-none";
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
function $(e) {
	let t = document.getElementById(e);
	if (!t) return;
	let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t.scrollIntoView({
		behavior: n ? "auto" : "smooth",
		block: "start"
	}), t.hasAttribute("tabindex") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 });
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function za(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(U("shell:format.listSeparator"));
}
function Ba({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: [at(e).toUpperCase(), /* @__PURE__ */ (0, X.jsx)(ae, {
			src: nn({ domain: t }),
========
		children: [nt(e).toUpperCase(), /* @__PURE__ */ (0, X.jsx)(M, {
			src: Qt({ domain: t }),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
function Ia(e) {
	return e.slice(0, 3).map((e) => e.name).filter(Boolean).join(U("shell:format.listSeparator"));
}
function La({ name: e, domain: t }) {
	return /* @__PURE__ */ (0, X.jsxs)("span", {
		className: "relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-background-tertiary-default text-caption-1-medium text-text-secondary",
		children: [tt(e).toUpperCase(), /* @__PURE__ */ (0, X.jsx)(A, {
			src: Qt({ domain: t }),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			alt: "",
			loading: "lazy",
			width: 20,
			height: 20,
			className: "absolute size-5 object-contain"
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Va({ html: e }) {
========
function Ra({ html: e }) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
	return /* @__PURE__ */ (0, X.jsx)("span", {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		className: R("relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary", oe),
========
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary ${se}`,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
		dangerouslySetInnerHTML: { __html: e }
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Ha({ rows: e, kind: t, visual: n, empty: r, onSignal: i }) {
	if (!e.length) return /* @__PURE__ */ (0, X.jsx)(re, {
		size: "compact",
		icon: Pt,
		title: U("manage:taste.notEnoughData"),
		actions: /* @__PURE__ */ (0, X.jsx)(La, {}),
		children: r
	});
	let a = Rt(e);
	return /* @__PURE__ */ (0, X.jsx)(Rn, {
		previewCount: ha,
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
				n === "domain" ? /* @__PURE__ */ (0, X.jsx)(Ba, {
					name: e.name,
					domain: e.name
				}) : null,
				n === "creator" && !e.entity_id && !e.has_avatar && s ? /* @__PURE__ */ (0, X.jsx)(Ba, {
					name: e.name,
					domain: s
				}) : null,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !s) ? /* @__PURE__ */ (0, X.jsx)(Ga, { html: qe(e.name, e.entity_id ? {
========
				n !== "none" && n !== "domain" && (e.entity_id || e.has_avatar || !s) ? /* @__PURE__ */ (0, X.jsx)(Va, { html: We(e.name, e.entity_id ? {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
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
						children: Lt(e)
					})]
				}),
				o ? /* @__PURE__ */ (0, X.jsx)(Ft, {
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
function Ua({ label: e, panels: i, onSignal: a, id: o, selected: s, onSelect: c }) {
	return /* @__PURE__ */ (0, X.jsxs)(r, {
		id: o,
		selectedKey: s,
		onSelectionChange: c ? (e) => c(String(e)) : void 0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		className: R(Ye({ padding: "none" }), "flex flex-col", o && Ha),
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, X.jsx)(Se, {
				"aria-label": e,
				className: be,
				children: t.map((e) => /* @__PURE__ */ (0, X.jsx)(r, {
					id: e.id,
					className: ye,
========
		className: Ze(Ke({ padding: "none" }), "flex flex-col", o && Ra),
		children: [/* @__PURE__ */ (0, X.jsx)("div", {
			className: "px-4 pt-3",
			children: /* @__PURE__ */ (0, X.jsx)(ye, {
				"aria-label": e,
				className: _e,
				children: i.map((e) => /* @__PURE__ */ (0, X.jsx)(n, {
					id: e.id,
					className: ge,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
					children: e.name
				}, e.id))
			})
		}), i.map((e) => /* @__PURE__ */ (0, X.jsx)(t, {
			id: e.id,
			className: "px-4 pt-3.5 pb-4",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			children: /* @__PURE__ */ (0, X.jsx)(Ha, {
========
			children: /* @__PURE__ */ (0, X.jsx)(za, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				...e.props,
				onSignal: a
			})
		}, e.id))]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Wa({ data: t, onSignal: n, navigate: r }) {
	let i = t.analysis;
========
function Va({ data: e, onSignal: n, navigate: r }) {
	let i = e.analysis;
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		className: ga,
========
		className: pa,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
						children: I(i, "headline")
					}),
					/* @__PURE__ */ (0, X.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2 text-body-2-regular text-text-secondary",
						children: [/* @__PURE__ */ (0, X.jsx)("i", {
							"aria-hidden": !0,
							className: R("size-2 shrink-0 rounded-full", a.level === "high" ? "bg-status-lime-text" : a.level === "medium" ? "bg-status-yellow-text" : "bg-text-tertiary")
						}), /* @__PURE__ */ (0, X.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							children: I(a, "label") || H("manage:taste.stillLearning")
========
							children: L(a, "label") || U("manage:taste.stillLearning")
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
							children: L(a, "label") || U("manage:taste.stillLearning")
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						})]
					})
				]
			}),
			i.points?.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "inline-grid w-full gap-3 sm:grid-cols-2",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				children: i.points.map((e) => /* @__PURE__ */ (0, X.jsxs)("div", {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					className: R(xa, "flex flex-col gap-1"),
========
					className: `flex min-w-0 flex-col gap-1 ${ma}`,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: I(e, "label")
					}), e.items?.length ? /* @__PURE__ */ (0, X.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": I(e, "label"),
						children: e.items.map((e) => /* @__PURE__ */ (0, X.jsx)("li", {
========
				children: i.points.map((t) => /* @__PURE__ */ (0, X.jsxs)("div", {
					className: `flex min-w-0 flex-col gap-1 ${_a}`,
					children: [/* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: L(t, "label")
					}), t.items?.length ? /* @__PURE__ */ (0, X.jsx)("ul", {
						className: "flex flex-wrap gap-1.5",
						"aria-label": L(t, "label"),
						children: t.items.map((t) => /* @__PURE__ */ (0, X.jsx)("li", {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
							className: "min-w-0",
							children: /* @__PURE__ */ (0, X.jsxs)(e, {
								"data-media-tag": "",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								"data-tag": t.name,
								"aria-label": U("manage:taste.openPreferredTag", {
									tag: t.name,
									count: t.count
========
								"data-tag": e.name,
								"aria-label": U("manage:taste.openPreferredTag", {
									tag: e.name,
									count: e.count
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								}),
								onPress: () => n("tag", t.name),
								children: [t.name, /* @__PURE__ */ (0, X.jsx)("span", {
									className: "ms-1 tabular-nums opacity-60",
									children: t.count.toLocaleString()
								})]
							})
						}, t.name))
					}) : /* @__PURE__ */ (0, X.jsx)("span", {
						className: "text-body-2-regular break-words text-text-primary",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
						children: I(e, "text")
========
						children: L(t, "text")
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
					})]
				}, t.label))
			}) : null,
			o.length ? /* @__PURE__ */ (0, X.jsx)("div", {
				className: "flex flex-col gap-2",
				children: o.map((e) => /* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					onClick: e.act,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					className: R(xa, "flex w-full cursor-pointer items-center gap-3 text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring"),
========
					className: `flex w-full min-w-0 cursor-pointer items-center gap-3 ${_a} text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
					className: `flex w-full min-w-0 cursor-pointer items-center gap-3 ${ma} text-left outline-none hover:bg-background-primary-hover focus-visible:ring-2 focus-visible:ring-border-focus-ring`,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			}) : /* @__PURE__ */ (0, X.jsx)(re, {
				size: "compact",
				icon: Pt,
				title: U("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, X.jsx)(d, {
========
			}) : /* @__PURE__ */ (0, X.jsx)(te, {
				size: "compact",
				icon: Nt,
				title: U("manage:taste.nothingToExplore"),
				actions: /* @__PURE__ */ (0, X.jsx)(u, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
					size: "small",
					href: "/",
					children: U("manage:shared.browseCollection")
				}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				children: ba
========
				children: _a
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			})
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Ga({ onboarding: e, done: t }) {
	let [n, r] = (0, G.useState)(() => {
		try {
			return localStorage.getItem(Na) === "1";
========
function Ha({ onboarding: e, done: t }) {
	let [n, r] = (0, G.useState)(() => {
		try {
			return localStorage.getItem(Aa) === "1";
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		} catch {
			return !1;
		}
	});
	return t || n ? null : /* @__PURE__ */ (0, X.jsx)("div", {
		"data-history-guide": "",
		className: "min-w-0 [&_summary]:min-h-9 [&_summary]:w-fit [&_summary]:gap-2",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: /* @__PURE__ */ (0, X.jsxs)(ee, {
========
		children: /* @__PURE__ */ (0, X.jsxs)(E, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			trailing: !0,
			summary: U("manage:taste.importGuide"),
			defaultOpen: e,
			children: [
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					children: ka
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Aa
				}),
				/* @__PURE__ */ (0, X.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, X.jsx)("li", { children: Fa(U("manage:taste.guideChrome", { link: Pa }), /* @__PURE__ */ (0, X.jsxs)("a", {
========
					children: Ea
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: Da
				}),
				/* @__PURE__ */ (0, X.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [/* @__PURE__ */ (0, X.jsx)("li", { children: Ma(U("manage:taste.guideChrome", { link: ja }), /* @__PURE__ */ (0, X.jsxs)("a", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						href: "https://takeout.google.com/",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
						children: ["Google Takeout", /* @__PURE__ */ (0, X.jsx)(Le, {
========
						children: ["Google Takeout", /* @__PURE__ */ (0, X.jsx)(Pe, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, X.jsx)("li", { children: Fa(U("manage:taste.guideOther", { link: Pa }), /* @__PURE__ */ (0, X.jsxs)("a", {
========
						children: ["Google Takeout", /* @__PURE__ */ (0, X.jsx)(Fe, {
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) }), /* @__PURE__ */ (0, X.jsx)("li", { children: Ma(U("manage:taste.guideOther", { link: ja }), /* @__PURE__ */ (0, X.jsxs)("a", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						href: "https://github.com/purarue/browserexport",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-text-primary underline-offset-4 hover:underline",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
						children: ["browserexport", /* @__PURE__ */ (0, X.jsx)(Le, {
========
						children: ["browserexport", /* @__PURE__ */ (0, X.jsx)(Pe, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
						children: ["browserexport", /* @__PURE__ */ (0, X.jsx)(Fe, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
							"aria-hidden": !0,
							className: "size-(--icon-inline) shrink-0"
						})]
					})) })]
				}),
				/* @__PURE__ */ (0, X.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					children: ja
========
					children: Oa
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				}),
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "self-start",
					children: /* @__PURE__ */ (0, X.jsx)(u, {
						variant: "secondary",
						size: "small",
						onClick: () => {
							try {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								localStorage.setItem(Na, "1");
========
								localStorage.setItem(Aa, "1");
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Ka({ busy: e, onRefresh: t, onImport: n, onImportBookmarks: r }) {
	let [s, c] = (0, G.useState)(!1);
	return /* @__PURE__ */ (0, X.jsx)(X.Fragment, { children: /* @__PURE__ */ (0, X.jsxs)("span", {
========
function Ua({ busy: t, onRefresh: n, onImport: r, onImportBookmarks: i }) {
	let o = (0, G.useRef)(null), [s, c] = (0, G.useState)(!1), u = (e) => {
		c(!1), e();
	};
	return /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)("span", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		"data-guide-target": "history-import",
		"data-split-size": "small",
		"data-button-group": !0,
		"data-split-button": !0,
		"data-variant": "primary",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		children: [/* @__PURE__ */ (0, X.jsxs)(Fe, { children: [/* @__PURE__ */ (0, X.jsx)(a, { children: /* @__PURE__ */ (0, X.jsx)(l, {
========
		children: [/* @__PURE__ */ (0, X.jsxs)(Ne, { children: [/* @__PURE__ */ (0, X.jsx)(a, { children: /* @__PURE__ */ (0, X.jsx)(l, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			size: "small",
			leadingIcon: ee,
			onClick: n,
			...F(t),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			children: H("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, X.jsx)(Pe, {
========
			children: U("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, X.jsx)(Me, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		className: de,
		children: /* @__PURE__ */ (0, X.jsxs)(fe, {
			"aria-label": H("manage:taste.moreHistoryOptions"),
========
		className: le,
		children: /* @__PURE__ */ (0, X.jsxs)(ue, {
			"aria-label": U("manage:taste.moreHistoryOptions"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			className: "flex w-52 flex-col gap-1 outline-none",
========
		children: [/* @__PURE__ */ (0, X.jsxs)(Me, { children: [/* @__PURE__ */ (0, X.jsx)(i, { children: /* @__PURE__ */ (0, X.jsx)(u, {
			size: "small",
			leadingIcon: ne,
			onClick: t,
			...F(e),
			children: U("manage:taste.readBrowserHistory")
		}) }), /* @__PURE__ */ (0, X.jsx)(je, {
			size: "md",
			children: va
		})] }), /* @__PURE__ */ (0, X.jsxs)(a, {
			label: U("manage:taste.moreHistoryOptions"),
			className: "w-52",
			isOpen: s,
			onOpenChange: (t) => c(t && !e),
			trigger: /* @__PURE__ */ (0, X.jsx)(u, {
				size: "small",
				iconOnly: !0,
				leadingIcon: $e,
				"aria-label": U("manage:taste.moreHistoryOptions"),
				...F(e)
			}),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
			children: [
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				/* @__PURE__ */ (0, X.jsx)(o, {
					id: "refresh",
					icon: /* @__PURE__ */ (0, X.jsx)(ne, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: t,
					children: U("manage:taste.readBrowserHistory")
========
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: fa,
					onClick: () => u(n),
					children: [/* @__PURE__ */ (0, X.jsx)(ee, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}), U("manage:taste.readBrowserHistory")]
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				/* @__PURE__ */ (0, X.jsxs)("button", {
					type: "button",
					className: fa,
					onClick: () => u(r),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					children: [/* @__PURE__ */ (0, X.jsx)(ve, {
========
				/* @__PURE__ */ (0, X.jsx)(o, {
					id: "import",
					icon: /* @__PURE__ */ (0, X.jsx)(he, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: n,
					children: U("manage:taste.importHistoryFile")
				}),
				/* @__PURE__ */ (0, X.jsx)(o, {
					id: "bookmarks",
					icon: /* @__PURE__ */ (0, X.jsx)(st, {
						"aria-hidden": !0,
						className: "size-4 shrink-0"
					}),
					onAction: r,
					children: U("manage:taste.importBookmarksFile")
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				})
			]
		})]
	}) });
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function qa({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = Tn({
		mutationFn: (e) => Bt(e, n),
		onSuccess: (e) => {
			V.setQueryData(sn(n), e.dashboard), r(U("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)(ma, {
========
function Wa({ sources: e, browsers: t, window: n, toast: r, emptyActions: i }) {
	let a = Tn({
		mutationFn: (e) => Bt(e, n),
		onSuccess: (e) => {
			Pt.setQueryData(sn(n), e.dashboard), r(U("manage:taste.sourceRemoved"));
		}
	});
	return /* @__PURE__ */ (0, X.jsxs)(ua, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			className: pa,
			children: [
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, X.jsx)(ve, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, X.jsx)(Be, {
========
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, X.jsx)(he, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, X.jsx)(Le, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
			className: la,
			children: [
				/* @__PURE__ */ (0, X.jsx)("span", {
					className: "inline-grid size-8 shrink-0 place-items-center rounded-lg text-text-secondary",
					children: e.browser === "browserexport" ? /* @__PURE__ */ (0, X.jsx)(ge, {
						"aria-hidden": !0,
						className: "size-4"
					}) : /* @__PURE__ */ (0, X.jsx)(Re, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
				/* @__PURE__ */ (0, X.jsx)(u, {
					variant: "secondary",
					size: "small",
					"aria-label": U("manage:taste.removeSourceLabel", { source: e.profile }),
					className: "shrink-0",
					iconOnly: !0,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					leadingIcon: E,
					...F(a.isPending),
					onClick: () => {
						a.isPending || et({
							title: H("manage:taste.removeSource"),
							body: Ia,
							confirmLabel: H("manage:taste.removeSource"),
========
					leadingIcon: D,
					...F(a.isPending),
					onClick: () => {
						a.isPending || Xe({
							title: U("manage:taste.removeSource"),
							body: Ma,
							confirmLabel: U("manage:taste.removeSource"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
					leadingIcon: T,
					...F(a.isPending),
					onClick: () => {
						a.isPending || Xe({
							title: U("manage:taste.removeSource"),
							body: ka,
							confirmLabel: U("manage:taste.removeSource"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
							holdToConfirm: !0,
							onConfirm: () => a.mutateAsync(e.source_key)
						});
					}
				})
			]
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		}, e.source_key)) }) : t.length ? null : /* @__PURE__ */ (0, X.jsx)(re, {
			size: "compact",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			icon: Be,
			title: H("manage:taste.noSourcesTitle"),
========
			icon: Le,
			title: U("manage:taste.noSourcesTitle"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
			actions: i,
			children: ya
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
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
========
function Ja(e) {
	let { onSignal: i, navigate: a, toast: o, onboarding: s } = e, [l, f] = (0, G.useState)("all"), [p, m] = (0, G.useState)("browser"), [h, g] = (0, G.useState)("tags"), _ = (0, G.useRef)(null), v = (0, G.useRef)(null), y = Dn({
		queryKey: sn(l),
		queryFn: ({ signal: e }) => et(l, e),
		placeholderData: kt,
		refetchInterval: ln
	}), { job: b, running: x, outcome: S, start: C } = vn({
		queryKey: Ee,
		queryFn: ({ signal: e }) => tt(e),
		start: () => en(l),
		taskKey: De,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
		onFinish: (e) => {
			e.status !== "failed" && (V.invalidateQueries({ queryKey: ["taste"] }), o(e.warnings?.length ? U("manage:taste.partialHistory") : U("manage:taste.analysisUpdated")));
		}
	}), w = Tn({
		mutationFn: (e) => et(e, void 0, !0),
		onSuccess: (e, t) => {
			V.setQueryData(sn(t), e);
		}
	}), [T, E] = (0, G.useState)(null), D = Tn({
		mutationFn: (e) => xt(e, E),
		onSuccess: (e) => {
			V.setQueryData(sn("all"), e.dashboard), f("all"), o(U("manage:taste.dataImported"));
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		}
	}), ee = (e) => {
		D.isPending || (D.reset(), E(null), D.mutate(e));
	}, ne = (e) => {
		let t = e.currentTarget.files?.[0];
		e.currentTarget.value = "", t && ee(t);
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	}, ne = () => {
========
	}, re = () => {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		x || C.isPending || (C.reset(), C.mutate());
	}, O = y.data;
	if (y.isPending) return /* @__PURE__ */ (0, X.jsx)("div", {
		role: "status",
		"aria-label": U("shell:spinner.loading"),
		dangerouslySetInnerHTML: { __html: un() }
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	if (!k) return /* @__PURE__ */ (0, X.jsx)(Yn, { children: /* @__PURE__ */ (0, X.jsx)(P, {
========
	if (!O) return /* @__PURE__ */ (0, X.jsx)(Gn, { children: /* @__PURE__ */ (0, X.jsx)(P, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
		tone: "error",
		title: U("manage:taste.loadFailedTitle"),
		children: y.error ? z(y.error) : U("manage:taste.loadFailedBody")
	}) });
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	let A = k.summary || {}, ie = k.coverage || {}, j = k.rankings || {}, ae = k.storage || {}, M = ln(j.browser_categories || []), oe = Bt(M).length > 0, se = k.gaps || [], N = ie.tagged || 0, ce = ie.identified || 0, le = C.error ? z(C.error) : D.error ? z(D.error) : w.error ? z(w.error) : S?.status === "failed" ? At(S, "error") || H("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, X.jsxs)("div", {
========
	let k = O.summary || {}, A = O.coverage || {}, j = O.rankings || {}, ae = O.storage || {}, M = an(j.browser_categories || []), oe = It(M).length > 0, se = O.gaps || [], ce = A.tagged || 0, N = A.identified || 0, le = C.error ? z(C.error) : D.error ? z(D.error) : w.error ? z(w.error) : S?.status === "failed" ? Dt(S, "error") || U("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, X.jsxs)("div", {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	if (!O) return /* @__PURE__ */ (0, X.jsx)(Wn, { children: /* @__PURE__ */ (0, X.jsx)(P, {
		tone: "error",
		title: U("manage:taste.loadFailedTitle"),
		children: y.error ? B(y.error) : U("manage:taste.loadFailedBody")
	}) });
	let k = O.summary || {}, A = O.coverage || {}, j = O.rankings || {}, ae = O.storage || {}, M = an(j.browser_categories || []), N = It(M).length > 0, oe = O.gaps || [], se = A.tagged || 0, ce = A.identified || 0, le = C.error ? B(C.error) : D.error ? B(D.error) : w.error ? B(w.error) : S?.status === "failed" ? Et(S, "error") || U("manage:taste.readNotFound") : "", ue = /* @__PURE__ */ (0, X.jsxs)("div", {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		className: "flex flex-wrap justify-center gap-2",
		children: [/* @__PURE__ */ (0, X.jsx)(u, {
			variant: "secondary",
			...F(x || C.isPending || D.isPending),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			onClick: O,
			children: H("manage:taste.readBrowserHistory")
========
			onClick: re,
			children: U("manage:taste.readBrowserHistory")
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
		}), /* @__PURE__ */ (0, X.jsx)(l, {
========
			onClick: ne,
			children: U("manage:taste.readBrowserHistory")
		}), /* @__PURE__ */ (0, X.jsx)(u, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
			variant: "secondary",
			...F(D.isPending),
			onClick: () => _.current?.click(),
			children: U("manage:taste.importHistoryFile")
		})]
	});
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
	return /* @__PURE__ */ (0, X.jsx)(Gn, { children: /* @__PURE__ */ (0, X.jsxs)(Ia, {
		value: l === "all" ? p === "peach" ? /* @__PURE__ */ (0, X.jsx)(d, {
			size: "small",
			variant: "secondary",
			href: "/",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			children: H("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, X.jsx)(l, {
========
			children: U("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, X.jsx)(u, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
	return /* @__PURE__ */ (0, X.jsx)(Wn, { children: /* @__PURE__ */ (0, X.jsxs)(Na, {
		value: d === "all" ? p === "peach" ? /* @__PURE__ */ (0, X.jsx)(u, {
			size: "small",
			variant: "secondary",
			href: "/",
			children: U("manage:shared.browseCollection")
		}) : ue : /* @__PURE__ */ (0, X.jsx)(l, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
			size: "small",
			variant: "secondary",
			onClick: () => f("all"),
			children: U("manage:taste.viewAllTime")
		}),
		children: [
			/* @__PURE__ */ (0, X.jsxs)(r, {
				selectedKey: p,
				onSelectionChange: (e) => m(String(e)),
				className: "flex flex-col gap-5",
				children: [
					/* @__PURE__ */ (0, X.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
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
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								selectedKey: d,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								children: je.map(([e, t]) => /* @__PURE__ */ (0, X.jsx)(we, {
========
						children: [/* @__PURE__ */ (0, X.jsxs)(ye, {
							"aria-label": U("manage:taste.evidenceLabel"),
							className: _e,
							children: [/* @__PURE__ */ (0, X.jsx)(n, {
								id: "peach",
								className: ge,
								children: U("manage:taste.peachActivity")
							}), /* @__PURE__ */ (0, X.jsx)(n, {
								id: "browser",
								className: ge,
								children: U("manage:taste.browserHistory")
							})]
						}), /* @__PURE__ */ (0, X.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, X.jsx)(be, {
								"aria-label": U("manage:taste.rangeLabel"),
								selectedKey: l,
								onSelectionChange: (e) => {
									e !== null && f(String(e));
								},
								children: Oe.map(([e, t]) => /* @__PURE__ */ (0, X.jsx)(xe, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
								children: ke.map(([e, t]) => /* @__PURE__ */ (0, X.jsx)(Se, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
									id: e,
									children: t
								}, e))
							}), /* @__PURE__ */ (0, X.jsxs)(ie, {
								label: U("manage:taste.importHistoryFile"),
								disabled: D.isPending || x || C.isPending,
								compact: !0,
								onFile: ee,
								children: [
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
									/* @__PURE__ */ (0, X.jsx)(Ka, {
										busy: x || C.isPending || D.isPending,
										onRefresh: ne,
========
									/* @__PURE__ */ (0, X.jsx)(Ua, {
										busy: x || C.isPending || D.isPending,
										onRefresh: re,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
					/* @__PURE__ */ (0, X.jsx)(Ga, {
						onboarding: s,
========
					/* @__PURE__ */ (0, X.jsx)(Ha, {
						onboarding: c,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						done: !!(k.history_sources || O.updated_at)
					}),
					/* @__PURE__ */ (0, X.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-3 empty:hidden",
						children: [
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							x ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: Ue("taste-refresh"),
								label: At(b, "message") || H("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, X.jsx)(Me, {
========
							x ? /* @__PURE__ */ (0, X.jsx)(ke, {
								kind: Be("taste-refresh"),
								label: Dt(b, "message") || U("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, X.jsx)(ke, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
							x ? /* @__PURE__ */ (0, X.jsx)(Ae, {
								kind: Ve("taste-refresh"),
								label: Et(b, "message") || U("manage:taste.refreshing"),
								value: b?.checked,
								total: b?.total
							}) : null,
							D.isPending && (T?.sent ? /* @__PURE__ */ (0, X.jsx)(Ae, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								kind: "gather",
								label: U("manage:taste.importing")
							}) : /* @__PURE__ */ (0, X.jsx)("div", {
								className: "rounded-2lg bg-background-tertiary-default px-4 py-3",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								children: /* @__PURE__ */ (0, X.jsx)(Ie, {
========
								children: /* @__PURE__ */ (0, X.jsx)(Ne, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
									reading: T,
									label: /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, X.jsx)(c, { kind: "linear-dots" }), U("manage:taste.uploading")]
									})
								})
							})),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							!y.isPlaceholderData && k.stale && k.error ? /* @__PURE__ */ (0, X.jsx)(P, {
========
							!y.isPlaceholderData && O.stale && O.error ? /* @__PURE__ */ (0, X.jsx)(P, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
								children: /* @__PURE__ */ (0, X.jsx)(Pe, {
									reading: T,
									label: /* @__PURE__ */ (0, X.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, X.jsx)(s, { kind: "linear-dots" }), U("manage:taste.uploading")]
									})
								})
							})),
							!y.isPlaceholderData && O.stale && O.error ? /* @__PURE__ */ (0, X.jsx)(P, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								tone: "error",
								action: /* @__PURE__ */ (0, X.jsx)(u, {
									variant: "secondary",
									size: "small",
									...F(w.isPending),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
									onClick: () => w.mutate(d),
									children: H("manage:shared.retryNow")
========
									onClick: () => w.mutate(l),
									children: U("manage:shared.retryNow")
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
									onClick: () => w.mutate(d),
									children: U("manage:shared.retryNow")
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								}),
								children: U("manage:taste.updateFailedStale", {
									time: dn(O.computed_at),
									error: Xt(O.message_code ?? "", O.error, O.message_params)
								})
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							}) : !y.isPlaceholderData && k.stale ? /* @__PURE__ */ (0, X.jsx)(Me, {
								kind: Ue("taste-refresh"),
								label: H("manage:taste.updatingStale", { time: hn(k.computed_at) })
========
							}) : !y.isPlaceholderData && O.stale ? /* @__PURE__ */ (0, X.jsx)(ke, {
								kind: Be("taste-refresh"),
								label: U("manage:taste.updatingStale", { time: dn(O.computed_at) })
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
							}) : !y.isPlaceholderData && O.stale ? /* @__PURE__ */ (0, X.jsx)(Ae, {
								kind: Ve("taste-refresh"),
								label: U("manage:taste.updatingStale", { time: dn(O.computed_at) })
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
					y.isPlaceholderData ? /* @__PURE__ */ (0, X.jsx)(t, {
						id: p,
						children: /* @__PURE__ */ (0, X.jsx)("div", {
							role: "status",
							"aria-label": U("shell:spinner.loading"),
							"aria-busy": "true",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							className: xe,
							dangerouslySetInnerHTML: { __html: fn(p === "peach" ? "peach" : "browser") }
========
							className: ve,
							dangerouslySetInnerHTML: { __html: cn(p === "peach" ? "peach" : "browser") }
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
							className: ye,
							dangerouslySetInnerHTML: { __html: cn(p === "peach" ? "peach" : "browser") }
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
						})
					}) : /* @__PURE__ */ (0, X.jsxs)(X.Fragment, { children: [/* @__PURE__ */ (0, X.jsxs)(t, {
						id: "browser",
						className: "flex flex-col gap-5",
						children: [
							/* @__PURE__ */ (0, X.jsxs)("div", {
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								className: xe,
========
								className: ve,
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
								className: ye,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: mn,
										term: U("manage:tasteSkeleton.browsingHistory"),
										figure: Number(k.history_visits || 0).toLocaleString(),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
										detail: yt(k),
========
										detail: vt(k),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										onOpen: () => $("taste-browser-activity")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 1,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
										icon: Nt,
										term: H("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Ua(M) || H("manage:taste.noTopDimension"),
========
										icon: At,
										term: U("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: za(M) || U("manage:taste.noTopDimension"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
										icon: kt,
										term: U("manage:tasteSkeleton.tasteDimensions"),
										figure: M.length.toLocaleString(),
										detail: Ia(M) || U("manage:taste.noTopDimension"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										onOpen: () => $("taste-browser-profile")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 2,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
										icon: Lt,
										term: H("manage:tasteSkeleton.browsingLeads"),
										figure: se.length.toLocaleString(),
										detail: Ua(se) || H("manage:taste.noBrowsingLeads"),
========
										icon: Pt,
										term: U("manage:tasteSkeleton.browsingLeads"),
										figure: se.length.toLocaleString(),
										detail: za(se) || U("manage:taste.noBrowsingLeads"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
										icon: Nt,
										term: U("manage:tasteSkeleton.browsingLeads"),
										figure: oe.length.toLocaleString(),
										detail: Ia(oe) || U("manage:taste.noBrowsingLeads"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										onOpen: () => {
											g("gaps"), $("taste-browser-dimensions");
										}
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 3,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
										icon: ut,
										term: H("manage:taste.bookmarks"),
										figure: Number(A.bookmarks || 0).toLocaleString(),
										detail: H("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
											size: lt(ae.bytes || 0)
========
										icon: st,
========
										icon: ot,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										term: U("manage:taste.bookmarks"),
										figure: Number(k.bookmarks || 0).toLocaleString(),
										detail: U("manage:taste.privateExports", {
											count: Number(ae.exports || 0),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											size: ot(ae.bytes || 0)
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
											size: at(ae.bytes || 0)
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}),
										onOpen: () => $("taste-sources")
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								id: "taste-browser-profile",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								className: R(oe ? `${ba} md:flex-row md:gap-6` : ba, Ha),
								"aria-label": H("manage:taste.browsingProfile"),
========
								className: Ze(oe ? `${ga} md:flex-row md:gap-6` : ga, Ra),
								"aria-label": U("manage:taste.browsingProfile"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: oe ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
========
								className: z(N ? `${pa} md:flex-row md:gap-6` : pa, Fa),
								"aria-label": U("manage:taste.browsingProfile"),
								children: [/* @__PURE__ */ (0, X.jsxs)("div", {
									className: N ? "flex shrink-0 flex-col gap-2 pb-5 md:w-80 md:pr-6 md:pb-0" : "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1",
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
									children: [
										/* @__PURE__ */ (0, X.jsx)("span", {
											className: "text-caption-1-regular text-text-secondary",
											children: U("manage:taste.browsingProfile")
										}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
										oe ? /* @__PURE__ */ (0, X.jsx)(pa, {
											rows: M,
											label: H("manage:taste.topDimensions")
========
										oe ? /* @__PURE__ */ (0, X.jsx)(ua, {
											rows: M,
											label: U("manage:taste.topDimensions")
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
										N ? /* @__PURE__ */ (0, X.jsx)(oa, {
											rows: M,
											label: U("manage:taste.topDimensions")
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}) : null,
										/* @__PURE__ */ (0, X.jsx)("small", {
											className: "text-caption-1-regular text-text-secondary",
											children: O.updated_at ? U("manage:taste.updatedAt", { date: rn(O.updated_at) }) : U("manage:taste.historyNotFetched")
										})
									]
								}), /* @__PURE__ */ (0, X.jsx)("div", {
									className: "flex min-w-0 grow flex-col",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
									children: M.length ? /* @__PURE__ */ (0, X.jsx)(ma, {
										rows: M,
										label: H("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, X.jsx)(ne, {
========
									children: M.length ? /* @__PURE__ */ (0, X.jsx)(da, {
										rows: M,
										label: U("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, X.jsx)(re, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
										size: "compact",
										icon: Pt,
										title: U("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, X.jsx)(La, {}),
										children: xa
========
									children: M.length ? /* @__PURE__ */ (0, X.jsx)(sa, {
										rows: M,
										label: U("manage:taste.dimensionRanking")
									}) : /* @__PURE__ */ (0, X.jsx)(te, {
										size: "compact",
										icon: Nt,
										title: U("manage:taste.noDimensions"),
										actions: /* @__PURE__ */ (0, X.jsx)(Pa, {}),
										children: va
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
									})
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)("div", {
								id: "taste-browser-activity",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								className: Ra,
========
								className: Fa,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
							/* @__PURE__ */ (0, X.jsx)(fa, { flows: O.creator_flows }),
							/* @__PURE__ */ (0, X.jsx)(Ua, {
								label: U("manage:taste.browserDimensions"),
								onSignal: i,
========
							/* @__PURE__ */ (0, X.jsx)(ca, { flows: O.creator_flows }),
							/* @__PURE__ */ (0, X.jsx)(Ba, {
								label: U("manage:taste.browserDimensions"),
								onSignal: t,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: Ca
========
											empty: ba
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}
									},
									{
										id: "creators",
										name: U("manage:shared.creators"),
										props: {
											rows: j.browser_creators || [],
											kind: "creator",
											visual: "creator",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: wa
========
											empty: xa
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: Ta
========
											empty: Sa
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}
									},
									{
										id: "gaps",
										name: U("manage:tasteSkeleton.browsingLeads"),
										props: {
											rows: se,
											kind: "",
											visual: "none",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: Sa
========
											empty: ya
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								className: xe,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: Re,
										term: H("manage:taste.watchedInPeach"),
										figure: Number(A.peach_items || 0).toLocaleString(),
										detail: un(A.peach_seconds || 0),
========
								className: ve,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: Fe,
										term: U("manage:taste.watchedInPeach"),
										figure: Number(k.peach_items || 0).toLocaleString(),
										detail: on(k.peach_seconds || 0),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
								className: ye,
								children: [
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 0,
										icon: Ie,
										term: U("manage:taste.watchedInPeach"),
										figure: Number(k.peach_items || 0).toLocaleString(),
										detail: on(k.peach_seconds || 0),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										onOpen: () => $("taste-peach-viewing")
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 1,
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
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
========
										icon: ze,
										term: U("manage:shared.like"),
										figure: Number(k.liked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 2,
										icon: Ge,
										term: U("manage:taste.disliked"),
										figure: Number(k.disliked || 0).toLocaleString()
									}),
									/* @__PURE__ */ (0, X.jsx)(Q, {
										accent: 3,
										icon: At,
										term: U("manage:taste.tagged"),
										figure: ce.toLocaleString(),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										onOpen: () => $("taste-peach-viewing")
									})
								]
							}),
							/* @__PURE__ */ (0, X.jsxs)("section", {
								id: "taste-peach-viewing",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
								className: R(`${ba} md:flex-row md:gap-6`, Ha),
								"aria-label": H("manage:taste.peachViewing"),
========
								className: Ze(`${ga} md:flex-row md:gap-6`, Ra),
								"aria-label": U("manage:taste.peachViewing"),
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
								className: z(`${pa} md:flex-row md:gap-6`, Fa),
								"aria-label": U("manage:taste.peachViewing"),
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
									children: [/* @__PURE__ */ (0, X.jsx)($a, {
										term: H("manage:taste.tagged"),
										value: N,
										rest: ie.untagged || 0
									}), /* @__PURE__ */ (0, X.jsx)($a, {
										term: H("manage:taste.identified"),
										value: ce,
										rest: ie.unidentified || 0
========
									children: [/* @__PURE__ */ (0, X.jsx)(Ya, {
										term: U("manage:taste.tagged"),
										value: ce,
										rest: A.untagged || 0
									}), /* @__PURE__ */ (0, X.jsx)(Ya, {
										term: U("manage:taste.identified"),
										value: N,
										rest: A.unidentified || 0
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
									})]
								})]
							}),
							/* @__PURE__ */ (0, X.jsx)(Ua, {
								label: U("manage:taste.peachDimensions"),
								onSignal: i,
========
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
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
								panels: [
									{
										id: "tags",
										name: U("manage:shared.tags"),
										props: {
											rows: j.peach_tags || [],
											kind: "tag",
											visual: "none",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: Ea
========
											empty: Ca
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}
									},
									{
										id: "creators",
										name: U("manage:shared.creators"),
										props: {
											rows: j.peach_creators || [],
											kind: "creator",
											visual: "creator",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: Da
========
											empty: wa
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}
									},
									{
										id: "performers",
										name: U("manage:shared.actresses"),
										props: {
											rows: j.peach_performers || [],
											kind: "performer",
											visual: "entity",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
											empty: Oa
========
											empty: Ta
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
										}
									}
								]
							})
						]
					})] })
				]
			}),
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
			/* @__PURE__ */ (0, X.jsx)(Wa, {
				data: O,
				onSignal: i,
========
			/* @__PURE__ */ (0, X.jsx)(Va, {
				data: O,
				onSignal: t,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
				navigate: a
			}),
			/* @__PURE__ */ (0, X.jsx)("div", {
				id: "taste-sources",
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
				className: Ra,
				children: /* @__PURE__ */ (0, X.jsx)(qa, {
					sources: O.sources || [],
					browsers: O.browsers || [],
					window: l,
========
				className: Fa,
				children: /* @__PURE__ */ (0, X.jsx)(Wa, {
					sources: O.sources || [],
					browsers: O.browsers || [],
					window: d,
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
					toast: o,
					emptyActions: ue
				})
			})
		]
	}) });
}
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
function Ya({ term: e, value: t, rest: n }) {
========
function Ka({ term: e, value: t, rest: n }) {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
		}), /* @__PURE__ */ (0, X.jsx)(ge, {
========
		}), /* @__PURE__ */ (0, X.jsx)(pe, {
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
		}), /* @__PURE__ */ (0, X.jsx)(me, {
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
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
<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
export { Na as TASTE_GUIDE_KEY, Ja as TastePage };

<<<<<<<< HEAD:web/dist/peach-app.taste-page-jqrniJJF.js
//# debugId=d58ccf7b-2754-4c4a-ba3c-e96296687bbe
========
//# debugId=2b97e8df-ccc7-4a93-87e8-41e72fc997f4
>>>>>>>> agent/claude/boardui-nav-menus:web/dist/peach-app.taste-page-DUp-4nPF.js
========
export { Aa as TASTE_GUIDE_KEY, Ga as TastePage };

//# debugId=23100003-25dd-4955-9bba-23bdf688bd1d
>>>>>>>> agent/claude/boardui-pro-blocks:web/dist/peach-app.taste-page-LsAx04nm.js
