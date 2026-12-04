(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "7a1960dc-44cf-412d-b3c1-7cf382c8861a", e._sentryDebugIdIdentifier = "sentry-dbid-7a1960dc-44cf-412d-b3c1-7cf382c8861a");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, Chip as t, require_jsx_runtime as n } from "./peach-app.js";
// src/react/components/status-count.tsx
var r = n(), i = {
	rose: "hover:ring-status-rose-text/40",
	yellow: "hover:ring-status-yellow-text/40"
};
function a({ children: n, label: a, controls: o, onPress: s, color: c = "rose", className: l = "" }) {
	return /* @__PURE__ */ (0, r.jsx)(e, {
		"aria-label": a,
		"aria-controls": o,
		onPress: s,
		className: `inline-flex shrink-0 cursor-pointer rounded-md outline-none hover:ring-1 ${i[c]} focus-visible:ring-2 focus-visible:ring-border-focus-ring ${l}`,
		children: /* @__PURE__ */ (0, r.jsx)(t, {
			variant: "caption",
			color: c,
			children: n
		})
	});
}
export { a as StatusCount };

//# debugId=7a1960dc-44cf-412d-b3c1-7cf382c8861a