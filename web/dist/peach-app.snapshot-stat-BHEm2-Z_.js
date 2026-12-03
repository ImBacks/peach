(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "e401ba21-d5b9-47f9-9de9-83f7c2fac701", e._sentryDebugIdIdentifier = "sentry-dbid-e401ba21-d5b9-47f9-9de9-83f7c2fac701");
	} catch {}
})();
import { $d1116acdf220c2da$export$35a3bebf7ef2d934 as e, Bc as t, Chip as n, Gd as r, Od as i, Pa as a, SF as o, TemplateCopyProvider as s, Tooltip as c, TooltipTrigger as l, __toESM as u, a2 as d, c3 as f, cx as p, p1 as m, pZ as h, q9 as g, require_jsx_runtime as _, require_react as v, t as y, uc as b, useTemplateCopy as x, ya as S } from "./peach-app.js";
// src/react/boardui/components/application/dashboard/stat-cards.tsx
var C = /* @__PURE__ */ u(v(), 1), w = _(), T = [
	{
		icon: t,
		label: "Customers",
		value: "14,592",
		delta: "+5.3%",
		deltaColor: "lime"
	},
	{
		icon: o,
		label: "Unit sold",
		value: "385",
		delta: "-2.1%",
		deltaColor: "rose"
	},
	{
		icon: i,
		label: "Orders",
		value: "1,394",
		delta: "0.00%",
		deltaColor: "neutral"
	},
	{
		icon: g,
		label: "Support tickets",
		value: "708",
		delta: "+12.8%",
		deltaColor: "lime"
	}
], E = [
	{
		icon: f,
		label: "Total revenue",
		value: "$152,313.92",
		delta: "16%",
		deltaColor: "lime",
		tone: "blue",
		hint: "Gross revenue across every channel this month, before refunds. The change is against the same days last month."
	},
	{
		icon: r,
		label: "Total orders",
		value: "25,162",
		delta: "20%",
		deltaColor: "lime",
		tone: "orange",
		hint: "Checkouts completed this month, repeat purchases included. The change is against the same days last month."
	},
	{
		icon: b,
		label: "New customers",
		value: "3,847",
		delta: "8.1%",
		deltaColor: "lime",
		tone: "purple",
		hint: "People who bought for the first time this month. The change is against the same days last month."
	},
	{
		icon: h,
		label: "Refunds",
		value: "$4,209.44",
		delta: "2.4%",
		deltaColor: "rose",
		tone: "pink",
		hint: "Value of orders refunded this month. Down is good here, so the change reads in red when refunds rise."
	}
], D = {
	blue: "from-blue-500 to-blue-600",
	orange: "from-orange-400 to-orange-500",
	purple: "from-purple-500 to-purple-600",
	pink: "from-pink-500 to-pink-600",
	sky: "from-sky-400 to-sky-500",
	emerald: "from-emerald-500 to-emerald-600"
}, O = {
	lime: {
		icon: d,
		className: "text-status-lime-text",
		pill: "bg-status-lime-background"
	},
	rose: {
		icon: m,
		className: "text-status-rose-text",
		pill: "bg-status-rose-background"
	},
	neutral: {
		icon: a,
		className: "text-text-secondary",
		pill: "bg-background-secondary-default"
	}
};
function k({ delta: e, deltaColor: t }) {
	let n = x(), { icon: r, className: i, pill: a } = O[t];
	return n(/* @__PURE__ */ (0, w.jsxs)("span", {
		className: p("flex shrink-0 items-center gap-1 rounded-full py-0.5 pe-2 ps-1", a),
		children: [/* @__PURE__ */ (0, w.jsx)(r, {
			className: p("size-4 shrink-0", i),
			"aria-hidden": !0
		}), /* @__PURE__ */ (0, w.jsx)("span", {
			className: p("text-body-medium whitespace-nowrap tabular-nums", i),
			children: e
		})]
	}));
}
function A({ label: t, hint: n }) {
	let r = x(), [i, a] = (0, C.useState)(!1);
	return r(/* @__PURE__ */ (0, w.jsxs)(l, {
		delay: 200,
		isOpen: i,
		onOpenChange: a,
		children: [/* @__PURE__ */ (0, w.jsx)(e, { children: /* @__PURE__ */ (0, w.jsx)("button", {
			type: "button",
			"aria-label": `About ${t}`,
			onClick: () => a((e) => !e),
			className: "flex shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground-icon-secondary outline-none transition-colors duration-150 ease hover:text-foreground-icon-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: /* @__PURE__ */ (0, w.jsx)(S, {
				className: "size-5",
				"aria-hidden": !0
			})
		}) }), /* @__PURE__ */ (0, w.jsx)(c, {
			size: "md",
			children: n
		})]
	}));
}
function j({ stat: e }) {
	return x()(/* @__PURE__ */ (0, w.jsxs)("section", {
		className: "flex h-[132px] min-w-0 flex-col items-start justify-between rounded-2xl bg-background-secondary-default p-4",
		children: [/* @__PURE__ */ (0, w.jsx)("span", {
			className: "flex items-center rounded-md bg-stat-card-icon-background p-1.5",
			children: /* @__PURE__ */ (0, w.jsx)(e.icon, {
				className: "size-5 shrink-0 text-foreground-icon-primary",
				"aria-hidden": !0
			})
		}), /* @__PURE__ */ (0, w.jsxs)("div", {
			className: "flex w-full flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, w.jsx)("p", {
				className: "w-full text-body-medium text-text-secondary",
				children: e.label
			}), /* @__PURE__ */ (0, w.jsxs)("div", {
				className: "flex w-full flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, w.jsx)("p", {
					className: "text-title-1-medium whitespace-nowrap text-text-primary",
					children: e.value
				}), /* @__PURE__ */ (0, w.jsx)(n, {
					variant: "bold",
					color: e.deltaColor,
					children: e.delta
				})]
			})]
		})]
	}));
}
function M({ stat: e }) {
	return x()(/* @__PURE__ */ (0, w.jsxs)("section", {
		className: "flex min-w-0 flex-col rounded-2xl bg-background-secondary-default p-2",
		children: [
			/* @__PURE__ */ (0, w.jsxs)("div", {
				className: "flex w-full items-start justify-between gap-2.5 p-2",
				children: [/* @__PURE__ */ (0, w.jsx)("span", {
					className: p("flex size-10 shrink-0 items-center justify-center rounded-2lg bg-linear-to-b", D[e.tone ?? "blue"]),
					children: /* @__PURE__ */ (0, w.jsx)(e.icon, {
						className: "size-5 shrink-0 text-white",
						"aria-hidden": !0
					})
				}), e.hint && /* @__PURE__ */ (0, w.jsx)(A, {
					label: e.label,
					hint: e.hint
				})]
			}),
			/* @__PURE__ */ (0, w.jsxs)("div", {
				className: "flex flex-col gap-0.5 px-2 pt-2.5 pb-3.5",
				children: [/* @__PURE__ */ (0, w.jsx)("p", {
					className: "truncate text-body-medium text-text-secondary",
					children: e.label
				}), /* @__PURE__ */ (0, w.jsx)("p", {
					className: "text-display-4-medium whitespace-nowrap text-text-primary tabular-nums",
					children: e.value
				})]
			}),
			/* @__PURE__ */ (0, w.jsxs)("div", {
				className: "mt-auto flex w-full items-center justify-between gap-2 rounded-2lg bg-background-inner-default py-1.5 pe-1.5 ps-2.5 shadow-card",
				children: [/* @__PURE__ */ (0, w.jsx)("p", {
					className: "truncate text-body-regular text-text-secondary",
					children: e.caption ?? "From last month"
				}), /* @__PURE__ */ (0, w.jsx)(k, {
					delta: e.delta,
					deltaColor: e.deltaColor
				})]
			})
		]
	}));
}
function N({ variant: e = "plain", stats: t, count: n, columns: r = 4, className: i } = {}) {
	let a = x(), o = t ?? (e === "footer" ? E : T);
	return a(/* @__PURE__ */ (0, w.jsx)("div", {
		className: p("grid w-full gap-4", r === 1 ? "grid-cols-1" : e === "footer" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2", r === 4 && (e === "footer" ? "xl:grid-cols-4" : "lg:grid-cols-4"), i),
		children: o.slice(0, n ?? o.length).map((t) => e === "footer" ? /* @__PURE__ */ (0, w.jsx)(M, { stat: t }, t.label) : /* @__PURE__ */ (0, w.jsx)(j, { stat: t }, t.label))
	}));
}
// src/react/components/snapshot-stat.tsx
var P = [
	"blue",
	"purple",
	"emerald",
	"orange"
];
function F({ label: e, icon: t, figure: n, meta: r = "", hint: i, accent: a = 0, children: o }) {
	return /* @__PURE__ */ (0, w.jsxs)("div", {
		"data-snapshot-stat": "",
		"data-has-caption": !!r || void 0,
		children: [/* @__PURE__ */ (0, w.jsx)(s, {
			translate: (t) => t === `About ${e}` ? y("shell:snapshotStat.about", { label: e }) : t,
			children: /* @__PURE__ */ (0, w.jsx)(N, {
				variant: "footer",
				columns: 1,
				className: "inline-grid h-full min-w-0",
				stats: [{
					icon: t,
					label: e,
					value: n,
					caption: r,
					hint: i,
					tone: P[a % P.length],
					delta: "",
					deltaColor: "neutral"
				}]
			})
		}), o]
	});
}
export { F as SnapshotStat };

//# debugId=e401ba21-d5b9-47f9-9de9-83f7c2fac701