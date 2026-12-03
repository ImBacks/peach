(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "184bdafd-1fc5-40c6-a6d9-c530954cb98a", e._sentryDebugIdIdentifier = "sentry-dbid-184bdafd-1fc5-40c6-a6d9-c530954cb98a");
	} catch {}
})();
import { Button as e, CHART_CARD as t, CategoryTick as n, ChartEmpty as r, ChartHead as i, ChartTip as a, Dot as o, EvilBarChart as s, FillObjectPaint as c, Layer as l, TIP_SURFACE as u, TIP_SWATCH as d, Text as f, TipRow as p, ZIndexLayer as m, __toESM as h, adaptEventsOfChild as g, addAngleAxis as _, categoryAxisWidth as v, clsx as y, combineAxisTicks as b, combineCategoricalDomain as x, combineConfiguredScale as S, combineGraphicalItemTicks as C, createSelector as w, cx as T, defaultPolarAngleAxisProps as E, degreeToRadian as D, f1 as O, getAxisTypeBasedOnLayout as ee, getClassNameFromUnknown as te, interfaceLanguage as ne, noop as re, pickAxisType as k, polarToCartesian as A, rechartsScaleFactory as ie, removeAngleAxis as ae, require_jsx_runtime as oe, require_react as se, resolveDefaultProps as ce, roundTemplateLiteral as le, selectAngleAxis as ue, selectAngleAxisRangeWithReversed as de, selectChartLayout as j, selectDuplicateDomain as fe, selectPolarViewBox as pe, selectRadiusAxis as me, selectRadiusAxisRangeWithReversed as he, selectRealScaleType as ge, selectRenderableAxisSettings as _e, svgPropertiesAndEvents as M, svgPropertiesNoEvents as N, svgPropertiesNoEventsFromUnknown as ve, t as P, tone as ye, useAppDispatch as be, useAppSelector as F, useIsPanorama as xe, usePolarChartLayout as Se, useRechartsTheme as Ce } from "./peach-app.js";
import { selectPolarAppliedValues as we, selectPolarAxisCheckedDomain as Te, selectPolarNiceTicks as Ee } from "./peach-app.PolarChart-CeCYLBHr.js";
// node_modules/recharts/es6/shape/Polygon.js
var I = /* @__PURE__ */ h(se()), De = [
	"points",
	"className",
	"baseLinePoints",
	"connectNulls"
], Oe;
function L() {
	return L = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, L.apply(null, arguments);
}
function ke(e, t) {
	if (e == null) return {};
	var n, r, i = Ae(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Ae(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function je(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var R = (e) => e != null && e.x === +e.x && e.y === +e.y, Me = function() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = [[]];
	e.forEach((e) => {
		var n = t[t.length - 1];
		R(e) ? n && n.push(e) : n && n.length > 0 && t.push([]);
	});
	var n = e[0], r = t[t.length - 1];
	R(n) && r && r.push(n);
	var i = t[t.length - 1];
	return i && i.length <= 0 && (t = t.slice(0, -1)), t;
}, z = (e, t) => {
	var n = Me(e);
	t && (n = [n.reduce((e, t) => [...e, ...t], [])]);
	var r = n.map((e) => e.reduce((e, t, n) => le(Oe ||= je([
		"",
		"",
		"",
		",",
		""
	]), e, n === 0 ? "M" : "L", t.x, t.y), "")).join("");
	return n.length === 1 ? `${r}Z` : r;
}, Ne = (e, t, n) => {
	var r = z(e, n);
	return `${r.slice(-1) === "Z" ? r.slice(0, -1) : r}L${z(Array.from(t).reverse(), n).slice(1)}`;
}, B = (e) => {
	var t = e.points, n = e.className, r = e.baseLinePoints, i = e.connectNulls, a = ke(e, De);
	if (!t || !t.length) return null;
	var o = y("recharts-polygon", n);
	if (r && r.length) {
		var s = a.stroke && a.stroke !== "none", c = Ne(t, r, i);
		return /*#__PURE__*/ I.createElement("g", { className: o }, /*#__PURE__*/ I.createElement("path", L({}, M(a), {
			fill: c.slice(-1) === "Z" ? a.fill : "none",
			stroke: "none",
			d: c
		})), s ? /*#__PURE__*/ I.createElement("path", L({}, M(a), {
			fill: "none",
			d: z(t, i)
		})) : null, s ? /*#__PURE__*/ I.createElement("path", L({}, M(a), {
			fill: "none",
			d: z(r, i)
		})) : null);
	}
	var l = z(t, i);
	return /*#__PURE__*/ I.createElement("path", L({}, M(a), {
		fill: l.slice(-1) === "Z" ? a.fill : "none",
		className: o,
		d: l
	}));
}, V = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ I.createElement(c, { fill: t }, (t) => /*#__PURE__*/ I.createElement(B, L({}, e, { fill: t }))) : /*#__PURE__*/ I.createElement(B, L({}, e, { fill: t }));
}, H = (e, t, n) => {
	switch (t) {
		case "angleAxis": return ue(e, n);
		case "radiusAxis": return me(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, U = (e, t, n) => {
	switch (t) {
		case "angleAxis": return de(e, n);
		case "radiusAxis": return he(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, Pe = w([
	H,
	ge,
	Te,
	U
], S), W = w([Pe], ie), G = w([
	j,
	we,
	_e,
	k
], x), Fe = w([
	j,
	H,
	ge,
	W,
	Ee,
	U,
	fe,
	G,
	k
], b), Ie = w([Fe], (e) => {
	if (e) {
		var t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			var n = (e.coordinate + 360) % 360;
			t.has(n) || t.set(n, e);
		}), Array.from(t.values());
	}
}), Le = w([
	j,
	H,
	W,
	U,
	fe,
	G,
	k
], C), Re = ["children", "type"], ze = ["ref"];
function K() {
	return K = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, K.apply(null, arguments);
}
function Be(e, t) {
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
		t % 2 ? Be(Object(n), !0).forEach(function(t) {
			Ve(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Be(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Ve(e, t, n) {
	return (t = He(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function He(e) {
	var t = Ue(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ue(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function We(e, t) {
	if (e == null) return {};
	var n, r, i = Ge(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Ge(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Ke = 1e-5, qe = Math.cos(D(45)), Je = "angleAxis";
function Ye(e) {
	var t = be(), n = Se(), r = (0, I.useMemo)(() => {
		e.children;
		var t = e.type, r = We(e, Re), i = ee(n, "angleAxis", t);
		if (i != null) return q(q({}, r), {}, { type: i });
	}, [e, n]), i = r === F((e) => ue(e, r?.id));
	return (0, I.useEffect)(() => r == null ? re : (t(_(r)), () => {
		t(ae(r));
	}), [t, r]), i ? e.children : null;
}
var Xe = (e, t) => {
	var n = t.cx, r = t.cy, i = t.radius, a = t.orientation, o = t.tickSize || 8, s = A(n, r, i, e.coordinate), c = A(n, r, i + (a === "inner" ? -1 : 1) * o, e.coordinate);
	return {
		x1: s.x,
		y1: s.y,
		x2: c.x,
		y2: c.y
	};
}, Ze = (e, t) => {
	var n = Math.cos(D(-e.coordinate));
	return n > Ke ? t === "outer" ? "start" : "end" : n < -Ke ? t === "outer" ? "end" : "start" : "middle";
}, Qe = (e) => {
	var t = Math.cos(D(-e.coordinate)), n = Math.sin(D(-e.coordinate));
	return Math.abs(t) <= qe ? n > 0 ? "start" : "end" : "middle";
}, $e = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = e.axisLineType, a = e.axisLine, s = e.ticks;
	if (!a) return null;
	var c = q(q({}, N(e)), {}, { fill: "none" }, N(a));
	if (i === "circle") return /*#__PURE__*/ I.createElement(o, K({ className: "recharts-polar-angle-axis-line" }, c, {
		cx: t,
		cy: n,
		r
	}));
	var l = s.map((e) => A(t, n, r, e.coordinate));
	return /*#__PURE__*/ I.createElement(V, K({ className: "recharts-polar-angle-axis-line" }, c, { points: l }));
}, et = (e) => {
	var t = e.tick, n = e.tickProps, r = e.value;
	return t ? /*#__PURE__*/ I.isValidElement(t) ? /*#__PURE__*/ I.cloneElement(t, n) : typeof t == "function" ? t(n) : /*#__PURE__*/ I.createElement(f, K({}, n, { className: "recharts-polar-angle-axis-tick-value" }), r) : null;
}, tt = (e) => {
	var t = e.tick, n = e.tickLine, r = e.tickFormatter, i = e.stroke, a = e.ticks, o = N(e);
	o.ref;
	var s = We(o, ze), c = ve(t), u = q(q({}, s), {}, { fill: "none" }, N(n)), d = a.map((a, o) => {
		var d = Xe(a, e), f = Ze(a, e.orientation), p = Qe(a), m = q(q(q({}, s), {}, {
			textAnchor: f,
			verticalAnchor: p,
			stroke: "none",
			fill: i
		}, c), {}, {
			index: o,
			payload: a,
			x: d.x2,
			y: d.y2
		});
		return /*#__PURE__*/ I.createElement(l, K({
			className: y("recharts-polar-angle-axis-tick", te(t)),
			key: `tick-${a.coordinate}`
		}, g(e, a, o)), n && /*#__PURE__*/ I.createElement("line", K({ className: "recharts-polar-angle-axis-tick-line" }, u, d)), /*#__PURE__*/ I.createElement(et, {
			tick: t,
			tickProps: m,
			value: r ? r(a.value, o) : a.value
		}));
	});
	return /*#__PURE__*/ I.createElement(l, { className: "recharts-polar-angle-axis-ticks" }, d);
}, nt = (e) => {
	var t = e.angleAxisId, n = F(pe), r = F((e) => W(e, "angleAxis", t)), i = xe(), a = F((e) => Ie(e, "angleAxis", t, i)), o = Ce();
	if (n == null || !a || !a.length || r == null) return null;
	var s = q(q(q({}, e), {}, { scale: r }, n), {}, {
		radius: n.outerRadius,
		ticks: a
	});
	return /*#__PURE__*/ I.createElement(m, { zIndex: s.zIndex }, /*#__PURE__*/ I.createElement(l, { className: y("recharts-polar-angle-axis", Je, s.className) }, /*#__PURE__*/ I.createElement($e, K({}, o?.axis, s)), /*#__PURE__*/ I.createElement(tt, K({}, o?.axis, s))));
};
function J(e) {
	var t = ce(e, E);
	return /*#__PURE__*/ I.createElement(Ye, {
		id: t.angleAxisId,
		scale: t.scale,
		type: t.type,
		dataKey: t.dataKey,
		unit: void 0,
		name: t.name,
		allowDuplicatedCategory: !1,
		allowDataOverflow: !1,
		reversed: t.reversed,
		includeHidden: !1,
		allowDecimals: t.allowDecimals,
		tickCount: t.tickCount,
		niceTicks: t.niceTicks ?? "auto",
		ticks: t.ticks,
		tick: t.tick,
		domain: t.domain
	}, /*#__PURE__*/ I.createElement(nt, t));
}
J.displayName = "PolarAngleAxis";
// src/react/charts/bar-card.tsx
var Y = oe(), X = [0, (e) => e * 1.2], rt = new Intl.NumberFormat(ne, {
	notation: "compact",
	maximumSignificantDigits: 3
});
function it(e) {
	return Math.abs(e) >= 1e5 ? rt.format(e) : e.toLocaleString();
}
var at = (e) => ({
	position: e,
	className: "fill-text-secondary",
	formatter: (e) => it(Number(e))
});
function ot({ title: e, unit: o, series: c, rows: l, color: u, empty: d, layout: f = "vertical", onOpen: p }) {
	let m = l.filter((e) => Number.isFinite(e.value) && e.value >= 0).map((e) => ({
		name: e.name,
		value: e.value,
		href: e.href
	})), h = m.reduce((e, t) => e + t.value, 0);
	if (!h) return /* @__PURE__ */ (0, Y.jsx)(r, {
		title: e,
		children: d
	});
	let g = f === "horizontal";
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: t,
		"aria-label": e,
		children: [/* @__PURE__ */ (0, Y.jsx)(i, {
			title: e,
			figure: h.toLocaleString(),
			note: o(h)
		}), /* @__PURE__ */ (0, Y.jsxs)(s, {
			data: m,
			config: { value: {
				label: c,
				colors: ye(u)
			} },
			layout: f,
			barRadius: 4,
			chartProps: g ? { margin: {
				top: 5,
				right: 56,
				bottom: 5,
				left: 5
			} } : void 0,
			className: g ? "aspect-auto h-64 flex-none text-text-secondary" : "aspect-auto h-56 flex-none text-text-secondary",
			children: [
				/* @__PURE__ */ (0, Y.jsx)(s.Grid, {}),
				g ? /* @__PURE__ */ (0, Y.jsx)(s.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, Y.jsx)(n, { along: "y" }),
					width: v(m.map((e) => e.name))
				}) : /* @__PURE__ */ (0, Y.jsx)(s.XAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, Y.jsx)(n, { along: "x" })
				}),
				g ? /* @__PURE__ */ (0, Y.jsx)(s.XAxis, {
					hide: !0,
					domain: X
				}) : /* @__PURE__ */ (0, Y.jsx)(s.YAxis, {
					hide: !0,
					domain: X
				}),
				/* @__PURE__ */ (0, Y.jsx)(s.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: at(g ? "right" : "top"),
						...p && m.some((e) => e.href) ? {
							className: "cursor-pointer",
							onClick: (e) => {
								e.payload?.href && p(e.payload.href);
							}
						} : {}
					}
				}),
				/* @__PURE__ */ (0, Y.jsx)(a, {})
			]
		})]
	});
}
// src/react/charts/heat.ts
var st = [
	P("manage:heatChart.monday"),
	P("manage:heatChart.tuesday"),
	P("manage:heatChart.wednesday"),
	P("manage:heatChart.thursday"),
	P("manage:heatChart.friday"),
	P("manage:heatChart.saturday"),
	P("manage:heatChart.sunday")
], ct = (e, t) => e ? Math.max(.12, e / t) : 0;
function lt(e) {
	let t = Array.from({ length: 7 }, () => Array(24).fill(0));
	for (let n of e?.hours || []) {
		let { weekday: e, hour: r, count: i } = n;
		!Number.isInteger(e) || e < 0 || e > 6 || !Number.isInteger(r) || r < 0 || r > 23 || !Number.isFinite(i) || i < 0 || (t[e][r] = (t[e][r] || 0) + i);
	}
	let n = t.flat(), r = Math.max(1, ...n);
	return {
		cells: t.flatMap((e, t) => e.map((e, n) => ({
			key: `${t}-${n}`,
			label: `${st[t]} ${n}:00`,
			count: e,
			share: ct(e, r)
		}))),
		total: n.reduce((e, t) => e + t, 0)
	};
}
function ut(e) {
	let t = (e?.days || []).filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.date) && Number.isFinite(e.count) && e.count >= 0).slice().sort((e, t) => e.date.localeCompare(t.date)), n = {
		cells: [],
		total: 0,
		start: "",
		end: ""
	};
	if (!t.length) return n;
	let r = /* @__PURE__ */ new Date(`${t.at(-1).date}T00:00:00Z`), i = new Date(r);
	i.setUTCDate(i.getUTCDate() - 90);
	let a = new Map(t.map((e) => [e.date, e.count])), o = Math.max(1, ...t.map((e) => e.count)), s = Array.from({ length: 91 }, (e, t) => {
		let n = new Date(i);
		n.setUTCDate(i.getUTCDate() + t);
		let r = n.toISOString().slice(0, 10), s = a.get(r) || 0;
		return {
			key: r,
			label: r,
			count: s,
			share: ct(s, o)
		};
	});
	return {
		cells: s,
		total: s.reduce((e, t) => e + t.count, 0),
		start: i.toISOString().slice(0, 10),
		end: t.at(-1).date
	};
}
// src/react/charts/heat-card.tsx
var Z = 14, Q = 17, dt = {
	4: {
		fill: "fill-chart-4",
		dot: "bg-chart-4"
	},
	5: {
		fill: "fill-chart-5",
		dot: "bg-chart-5"
	}
}, ft = {
	start: "translate-x-0",
	center: "-translate-x-1/2",
	end: "-translate-x-full"
};
function pt({ cell: e, series: t, tone: n, left: r, top: i, anchor: a }) {
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		"aria-hidden": !0,
		style: {
			left: `${r}%`,
			top: `${i}%`
		},
		className: T("pointer-events-none absolute z-10 -mt-2 -translate-y-full", u, ft[a]),
		children: [/* @__PURE__ */ (0, Y.jsx)("div", {
			className: "text-caption-1-medium text-text-primary",
			children: e.label
		}), /* @__PURE__ */ (0, Y.jsx)(p, {
			name: t,
			value: e.count,
			swatch: /* @__PURE__ */ (0, Y.jsx)("i", { className: T(d, dt[n].dot) })
		})]
	});
}
function $({ title: e, words: n, cells: r, total: a, columns: o, rows: s, axis: c, footer: l, tone: u }) {
	let [d, f] = (0, I.useState)(-1), [p, m] = (0, I.useState)(0), h = (0, I.useRef)(null), g = p < r.length ? p : 0, _ = c ? 30 : 0, v = c ? 18 : 0, y = _ + o * Q, b = v + s * Q, x = (e) => ({
		x: _ + e % o * Q,
		y: v + Math.floor(e / o) * Q
	}), S = r[d], C = S ? x(d) : null, w = C ? (C.x + Z / 2) / y : 0, E = w < .1 ? "start" : w > .9 ? "end" : "center", D = C ? {
		start: C.x,
		center: C.x + Z / 2,
		end: C.x + Z
	}[E] : 0, O = (e, t) => {
		let n = t - t % o, i = {
			ArrowLeft: t - 1,
			ArrowRight: t + 1,
			ArrowUp: t - o,
			ArrowDown: t + o,
			Home: n,
			End: Math.min(n + o, r.length) - 1
		}[e.key];
		i !== void 0 && (e.preventDefault(), i < 0 || i >= r.length || (m(i), h.current?.querySelector(`rect[data-cell="${i}"]`)?.focus()));
	};
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: t,
		children: [
			/* @__PURE__ */ (0, Y.jsx)(i, {
				title: e,
				figure: (S ? S.count : a).toLocaleString(),
				note: S ? S.label : n.unit(a)
			}),
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, Y.jsx)("div", {
					className: "min-w-0 overflow-x-auto",
					children: /* @__PURE__ */ (0, Y.jsxs)("svg", {
						ref: h,
						role: "img",
						"aria-label": e,
						onPointerLeave: () => f(-1),
						viewBox: `0 0 ${y} ${b}`,
						className: c ? "block h-auto min-w-80 w-full" : "block h-auto w-full",
						children: [c?.(d), r.map((e, t) => {
							let { x: r, y: i } = x(t);
							return /* @__PURE__ */ (0, Y.jsx)("rect", {
								"data-cell": t,
								tabIndex: t === g ? 0 : -1,
								role: "img",
								"aria-label": `${e.label}${P("shell:format.clauseSeparator")}${n.cell(e.count)}`,
								x: r,
								y: i,
								width: Z,
								height: Z,
								rx: 3,
								fillOpacity: e.share || 1,
								opacity: d >= 0 && d !== t ? .4 : 1,
								className: T("outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring", e.share ? dt[u].fill : "fill-chart-track"),
								onPointerEnter: () => f(t),
								onFocus: () => {
									f(t), m(t);
								},
								onBlur: () => f(-1),
								onKeyDown: (e) => O(e, t)
							}, e.key);
						})]
					})
				}), S && C ? /* @__PURE__ */ (0, Y.jsx)(pt, {
					cell: S,
					series: n.series,
					tone: u,
					anchor: E,
					left: D / y * 100,
					top: C.y / b * 100
				}) : null]
			}),
			/* @__PURE__ */ (0, Y.jsx)("footer", {
				className: "flex flex-wrap justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: l
			})
		]
	});
}
var mt = (e) => /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [st.map((t, n) => /* @__PURE__ */ (0, Y.jsx)("text", {
	x: 0,
	y: 18 + n * Q + 7,
	dominantBaseline: "middle",
	className: Math.floor(e / 24) === n ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
	children: t
}, t)), Array.from({ length: 24 }, (t, n) => n % 2 && n !== e % 24 ? null : /* @__PURE__ */ (0, Y.jsx)("text", {
	x: 30 + n * Q,
	y: 8,
	dominantBaseline: "middle",
	className: e % 24 === n ? "fill-text-primary text-caption-1-medium" : "fill-text-secondary text-caption-1-regular",
	children: n
}, n))] });
function ht({ activity: e, title: t, dailyTitle: n, words: i, tone: a, empty: o }) {
	let s = lt(e), c = ut(e);
	return c.cells.length ? /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "inline-grid w-full items-start gap-5 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, Y.jsx)($, {
			title: t,
			words: i,
			tone: a,
			cells: s.cells,
			total: s.total,
			columns: 24,
			rows: 7,
			axis: mt,
			footer: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: P("manage:charts.dayByHour") }), /* @__PURE__ */ (0, Y.jsx)("span", { children: e?.timezone || "UTC+08:00" })] })
		}), /* @__PURE__ */ (0, Y.jsx)($, {
			title: n,
			words: i,
			tone: a,
			cells: c.cells,
			total: c.total,
			columns: 13,
			rows: 7,
			footer: /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [/* @__PURE__ */ (0, Y.jsx)("span", { children: c.start }), /* @__PURE__ */ (0, Y.jsx)("span", { children: c.end })] })
		})]
	}) : /* @__PURE__ */ (0, Y.jsx)(r, {
		title: t,
		children: o
	});
}
// src/react/components/expandable-ranking.tsx
function gt({ children: t, className: n = "", previewCount: r = 10 }) {
	let i = (0, I.useId)(), a = (0, I.useRef)(null), [o, s] = (0, I.useState)(!1), [c, l] = (0, I.useState)(!1), u = I.Children.toArray(t), d = u.length > r;
	(0, I.useLayoutEffect)(() => {
		let e = a.current;
		if (!e || !d) return;
		let t = () => {
			let t = e.children[Math.min(r, e.children.length) - 1];
			t && e.offsetWidth && (e.style.setProperty("--ranking-collapsed-height", `${t.offsetTop - e.offsetTop + t.offsetHeight}px`), e.style.setProperty("--ranking-expanded-height", `${e.scrollHeight}px`));
		};
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [
		d,
		r,
		u.length
	]);
	let f = u.map((e, t) => !(0, I.isValidElement)(e) || t < r ? e : (0, I.cloneElement)(e, { inert: !o || void 0 }));
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		"data-expandable-ranking": !0,
		"data-expandable": d || void 0,
		"data-expanded": o || void 0,
		"data-animating": c || void 0,
		children: [/* @__PURE__ */ (0, Y.jsx)("ol", {
			id: i,
			ref: a,
			"data-expandable-ranking-list": !0,
			className: n,
			onTransitionEnd: (e) => {
				e.target === a.current && e.propertyName === "max-height" && l(!1);
			},
			children: f
		}), d ? /* @__PURE__ */ (0, Y.jsx)(e, {
			type: "button",
			variant: "secondary",
			size: "small",
			iconOnly: !0,
			leadingIcon: O,
			"data-ranking-toggle": !0,
			"aria-controls": i,
			"aria-expanded": o,
			"aria-label": P(o ? "shell:expandableRanking.collapse" : "shell:expandableRanking.expand"),
			onClick: () => {
				l(!0), s((e) => !e);
			}
		}) : null]
	});
}
export { ht as ActivityHeat, X as BAR_DOMAIN, ot as BarCard, gt as ExpandableRanking, J as PolarAngleAxis, V as Polygon, at as barLabel, Ie as selectPolarAngleAxisTicks, W as selectPolarAxisScale, Fe as selectPolarAxisTicks, Le as selectPolarGraphicalItemAxisTicks };

//# debugId=184bdafd-1fc5-40c6-a6d9-c530954cb98a