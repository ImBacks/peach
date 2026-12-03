(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "9a84f667-2d76-4f34-bec1-269b8875bc64", e._sentryDebugIdIdentifier = "sentry-dbid-9a84f667-2d76-4f34-bec1-269b8875bc64");
	} catch {}
})();
import { $7705c033048f6da7$export$353f5b6fc5456de1 as e, Chip as t, require_jsx_runtime as n } from "./peach-app.js";
// src/react/components/status-count.tsx
var r = n();
function i({ children: n, label: i, controls: a, onPress: o, className: s = "" }) {
	return /* @__PURE__ */ (0, r.jsx)(e, {
		"aria-label": i,
		"aria-controls": a,
		onPress: o,
		className: `inline-flex shrink-0 cursor-pointer rounded-md outline-none hover:ring-1 hover:ring-status-rose-text/40 focus-visible:ring-2 focus-visible:ring-border-focus-ring ${s}`,
		children: /* @__PURE__ */ (0, r.jsx)(t, {
			variant: "caption",
			color: "rose",
			children: n
		})
	});
}
export { i as StatusCount };

//# debugId=9a84f667-2d76-4f34-bec1-269b8875bc64