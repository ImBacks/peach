(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "6c5096a2-9b42-4019-94a6-ffcdec1e1288", e._sentryDebugIdIdentifier = "sentry-dbid-6c5096a2-9b42-4019-94a6-ffcdec1e1288");
	} catch {}
})();
import { $ea3928288112382f$export$439d29a4e110a164 as e, $fe21c36db05242bb$export$d7b12c4107be0d61 as t, Button as n, ButtonLink as r, Checkbox as i, CheckboxGlyph as a, Chip as o, CollapseChevron as s, CollapseRegion as c, DEFAULT_CATEGORY as l, DataTable as u, DataTableFooter as d, ENTITY_REVIEW_KINDS as ee, Ea as te, EmptyState as f, ExternalLink as ne, FIELDSET_FOOT as re, FilterGlassRows as p, FilterSearch as m, InputBase as h, LEGACY_AVATAR_IMG as g, LinkButton as _, Note as ie, OpenDetailsIcon as v, REVIEW_CATEGORIES as y, REVIEW_DECISION_LABELS as ae, REVIEW_KEY as b, REVIEW_LABELS as x, REVIEW_QUEUES as S, REVIEW_QUEUE_LABELS as C, RadioDot as w, RadioGroup as T, Select as E, SelectItem as D, SelectItemsIcon as O, SelectionActions as k, SelectionDock as A, SortableBoardTabs as oe, TextField as j, Wt as se, Xf as ce, Yt as M, __toESM as le, apiGet as N, apiSend as P, avatarInner as F, b1 as ue, busyProps as I, canApprove as de, cardClass as fe, codedText as pe, commonReviewSources as me, composingKey as he, currentReviewRow as ge, cx as L, decisionPayload as _e, decisionReceipt as ve, defaultChoice as ye, enterPageSelection as be, errorMessage as R, exitPageSelection as xe, fetchReview as Se, filterReviewRows as Ce, gB as we, groupReviewRows as Te, isReviewCategory as Ee, joinList as De, localTime as z, m7 as Oe, mirrorText as ke, pendingGenres as B, queryClient as Ae, quoted as V, radioGroupKeys as je, radioKey as Me, recordGenre as Ne, reloadReview as Pe, require_jsx_runtime as Fe, require_react as H, reviewGroupingOptions as Ie, reviewQueueData as Le, reviewQueueOf as Re, reviewWindow as ze, rowEvidence as Be, rowFieldName as U, rowSelectionOperation as Ve, rowSubject as He, rowTags as Ue, rowTitle as We, s7 as Ge, selectReviewRange as Ke, serverLabel as qe, serverLabelList as Je, settleReviewRows as Ye, submitDecision as Xe, t as W, useMutation as Ze, useNavigationOrder as Qe, useOverlayScrollbar as $e, usePageSelection as et, useQuery as tt, useRectangleSelection as nt, useViewGlide as rt, useWorkContextMenu as it } from "./peach-app.js";
import { Page as at } from "./peach-app.page-QAncjzM1.js";
import { ComparisonText as G } from "./peach-app.comparison-text-CyF--PA8.js";
// src/react/review/auto-landings.ts
var K = /* @__PURE__ */ le(H(), 1), ot = "/api/review/auto-landings", st = "/api/review/auto-landings/revert", ct = ["review", "auto-landings"], q = (e) => qe(e.field_code ?? "", e.field), J = (e) => qe(e.label_code ?? "", e.label), lt = (e) => N(ot, e), Y = (e) => N(`${ot}?items=${encodeURIComponent(e.join("\n"))}`), X = (e, t) => P(st, {
	items: e,
	token: t
}), ut = (e) => e.at === null ? "" : z((/* @__PURE__ */ new Date(e.at * 1e3)).toISOString()), Z = (e) => e.code || e.name || (e.asset_id ? `#${e.asset_id}` : W("manage:autoLandings.unknownVideo")), Q = (e) => e ? V(e) : W("manage:autoLandings.emptyValue"), dt = (e) => e.tags.length ? De(e.tags) : e.value, ft = (e) => e.tags.length ? W("manage:autoLandings.existingTagsKept") : W("manage:autoLandings.previousValue", { value: e.previous.length ? De(e.previous.map(Q)) : W("manage:autoLandings.emptyValue") });
function pt(e) {
	return [
		...e.restores.map((e) => W("manage:autoLandings.previewRestore", {
			video: Z(e),
			field: q(e),
			current: Q(e.current),
			previous: Q(e.previous)
		})),
		...e.tags.map((e) => W("manage:autoLandings.previewRemoveTag", {
			video: Z(e),
			tag: e.tag
		})),
		...e.changed.map((e) => e.gone ? W("manage:autoLandings.previewGone", {
			video: Z(e),
			field: q(e)
		}) : W("manage:autoLandings.previewEdited", {
			video: Z(e),
			field: q(e)
		}))
	];
}
function mt(e) {
	let t = [e.restores.length ? W("manage:autoLandings.previewRestoreCount", { count: e.restores.length }) : "", e.tags.length ? W("manage:autoLandings.previewRemoveTags", { count: e.tags.length }) : ""].filter(Boolean);
	return [
		t.length ? W("manage:autoLandings.previewRevert", {
			count: e.decisions,
			details: t.join(W("shell:format.clauseSeparator"))
		}) : W("manage:autoLandings.previewRevertNothing", { count: e.decisions }),
		e.changed.length ? W("manage:autoLandings.previewUnchanged", { count: e.changed.length }) : "",
		W("manage:autoLandings.revertBackupNote")
	].filter(Boolean).join(W("shell:format.sentenceGap"));
}
function ht(e) {
	let t = [e.restored ? W("manage:autoLandings.resultRestoreCount", { count: e.restored }) : "", e.removed_tags ? W("manage:autoLandings.resultRemovedTags", { count: e.removed_tags }) : ""].filter(Boolean);
	return t.length ? W("manage:autoLandings.resultSummaryDetails", {
		count: e.decisions,
		details: t.join(W("shell:format.clauseSeparator"))
	}) : W("manage:autoLandings.resultSummary", { count: e.decisions });
}
// src/react/review/auto-landings-card.tsx
var $ = Fe(), gt = W("manage:autoLandings.description");
function _t({ item: t, openItem: n }) {
	let r = t.asset_id && !t.gone ? () => n(t.asset_id) : void 0;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			disabled: !r,
			onClick: r,
			className: "flex aspect-card-cover w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-default",
			children: [t.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: t.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: W("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(e, { children: W("manage:autoLandings.openVideo", { name: Z(t) }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: [Z(t), t.assets > 1 ? /* @__PURE__ */ (0, $.jsx)("small", {
					className: "ml-1 text-caption-1-regular text-text-secondary",
					children: W("manage:autoLandings.fileCount", { count: t.assets })
				}) : null]
			}), /* @__PURE__ */ (0, $.jsx)("small", {
				title: t.name,
				className: "truncate text-caption-1-regular text-text-secondary",
				children: t.gone ? W("manage:autoLandings.videoGone") : t.name
			})]
		})]
	});
}
function vt({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			title: dt(e),
			className: "truncate text-body-regular text-text-primary",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-text-secondary",
				children: W("shell:format.labelPrefix", { label: q(e) })
			}), dt(e)]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			title: ft(e),
			className: "truncate text-caption-1-regular text-text-secondary",
			children: ft(e)
		})]
	});
}
function yt({ locked: e, openItem: t, toast: n }) {
	let [r, i] = (0, K.useState)([]), [a, o] = (0, K.useState)(null), s = tt({
		queryKey: ct,
		queryFn: ({ signal: e }) => lt(e)
	}), c = s.data?.items ?? [], l = (e) => {
		let t = null, n = null;
		return {
			key: "revert",
			label: W("manage:autoLandings.revertSelected", { count: e }),
			reversal: "irreversible",
			confirm: async (e) => (t = await Y(e.map((e) => e.item_key)), {
				title: W("manage:autoLandings.revertTitle"),
				body: mt(t),
				items: pt(t),
				confirmLabel: W("manage:shared.revert")
			}),
			run: async () => {
				n = await X(t.items, t.token), o(n), Ae.invalidateQueries({ queryKey: b });
			},
			receipt: () => n ? ht(n) : ""
		};
	}, d = {
		receipt: n,
		failure: (e) => n(R(e))
	};
	if (!c.length && !a && !s.isError) return null;
	let ee = [
		{
			id: "work",
			label: W("manage:shared.video"),
			width: 300,
			min: 240,
			value: (e) => Z(e),
			render: (e) => /* @__PURE__ */ (0, $.jsx)(_t, {
				item: e,
				openItem: t
			})
		},
		{
			id: "written",
			label: W("manage:autoLandings.columnWritten"),
			width: 320,
			min: 220,
			value: (e) => `${q(e)}${dt(e)}`,
			filter: { values: q },
			render: (e) => /* @__PURE__ */ (0, $.jsx)(vt, { item: e })
		},
		{
			id: "rule",
			label: W("manage:autoLandings.columnRule"),
			width: 142,
			min: 100,
			value: J,
			filter: { values: J },
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: J(e),
				className: "block truncate text-body-2-regular text-text-secondary",
				children: J(e)
			})
		},
		{
			id: "at",
			label: W("manage:autoLandings.columnTime"),
			width: 152,
			min: 132,
			value: (e) => e.at ?? 0,
			filter: {
				range: "timestamp",
				value: (e) => e.at
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: e.batch,
				className: "whitespace-nowrap tabular-nums text-caption-1-regular text-text-secondary",
				children: ut(e) || W("manage:autoLandings.timeUnknown")
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-labelledby": "auto-landings-title",
		className: "flex flex-col gap-4",
		children: [a ? /* @__PURE__ */ (0, $.jsxs)(ie, {
			tone: "success",
			title: ht(a),
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular",
				children: W("manage:autoLandings.backupDone", { path: a.backup })
			}), a.changed.length ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-2-regular",
				children: [W("manage:autoLandings.leftUnchanged", { count: a.changed.length }), a.changed.map((e) => e.gone ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-text-secondary",
					children: W("manage:autoLandings.deletedAsset", { id: e.asset_id })
				}, `${e.asset_id}:${e.field}`) : /* @__PURE__ */ (0, $.jsx)(_, {
					size: "small",
					onClick: () => t(e.asset_id),
					children: Z(e)
				}, `${e.asset_id}:${e.field}`))]
			}) : null]
		}) : null, s.isError ? /* @__PURE__ */ (0, $.jsx)(ie, {
			tone: "error",
			title: W("manage:autoLandings.loadFailed"),
			children: R(s.error)
		}) : c.length ? /* @__PURE__ */ (0, $.jsx)(u, {
			preferenceId: "auto-landings",
			label: W("manage:autoLandings.title"),
			items: c,
			columns: ee,
			title: W("manage:autoLandings.title"),
			titleId: "auto-landings-title",
			unit: W("manage:autoLandings.unit"),
			description: gt,
			searchText: (e) => [
				Z(e),
				q(e),
				dt(e),
				J(e)
			].join(" "),
			rowId: (e) => e.item_key,
			rowLabel: (e) => `${Z(e)} ${q(e)}`,
			selected: r,
			onSelected: i,
			contextOperations: ({ asset_id: e, gone: n }) => e && !n ? [{
				id: "open",
				label: W("catalog:mediaActions.open"),
				icon: v,
				run: () => t(e)
			}] : [],
			actions: (t, n) => [{
				action: l(t.length),
				items: t,
				host: d,
				disabled: e,
				done: n,
				rowAction: {
					label: W("manage:shared.revert"),
					icon: ue
				}
			}]
		}) : null]
	});
}
// src/react/review/bulk-toolbar.tsx
function bt(e) {
	let { groupOptions: t, groupBy: r, onGroupBy: i, groups: a, filter: o, onFilter: s, pageKeys: c, allKeys: l = c, selected: u, onSelected: d, selectedRows: ee, metadata: te, busy: f, feedback: ne, onUnifySource: re, actions: h, queueView: g = "pending", queueCounts: _, onQueueChange: ie, locked: v, fields: y, fieldFilter: ae, onFieldFilter: b, search: x = "", onSearch: w } = e, T = c.length > 0 || !!w && !!x, k = c.filter((e) => u.has(e)), oe = k.length > 0 && k.length === c.length, j = l.length > c.length && l.every((e) => u.has(e)), se = me(ee), ce = te && ee.some((e) => (e.candidates?.length || 0) > 1), M = se.length ? W("manage:reviewToolbar.sourceForAll") : W("manage:reviewToolbar.noCommonSource"), le = (0, K.useRef)(null), N = (0, K.useRef)(null), P = (0, K.useRef)(null), [F, ue] = (0, K.useState)(!1), I = rt(le, N, "[data-entity-state][aria-checked=\"true\"]", g);
	return (0, K.useLayoutEffect)(() => {
		let e = N.current, t = P.current, n = e?.parentElement, r = e?.closest("[data-review-filter]");
		if (!e || !t || !n || !r) return;
		let i = () => ue(t.offsetHeight > 0 && Math.abs(n.getBoundingClientRect().top - t.getBoundingClientRect().top) < 1), a = new ResizeObserver(i);
		for (let n of [
			r,
			e,
			t
		]) a.observe(n);
		return i(), () => a.disconnect();
	}, []), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(p, {
		label: W("manage:reviewToolbar.filters"),
		topLabel: W("manage:reviewToolbar.processingStatus"),
		attrs: { "data-review-filter": "" },
		className: "mb-0 flex-row flex-wrap",
		topClassName: "max-w-full flex-none",
		bottomClassName: T ? "min-h-12 max-w-full flex-none [&>*]:shrink-0" : "hidden",
		bottomRef: P,
		panes: /* @__PURE__ */ (0, $.jsx)("span", {
			ref: le,
			"data-view-glide": "",
			"aria-hidden": "true"
		}),
		top: /* @__PURE__ */ (0, $.jsxs)("div", {
			ref: N,
			role: "radiogroup",
			"aria-label": W("manage:reviewToolbar.reviewStatus"),
			"data-entity-states": "",
			onPointerLeave: I.leave,
			onKeyDown: je,
			children: [S.map((e) => /* @__PURE__ */ (0, $.jsxs)("button", {
				type: "button",
				"data-entity-state": e,
				"data-entity-press": "",
				disabled: f,
				...Me(g === e),
				onPointerEnter: I.hover,
				onClick: () => {
					e !== g && ie(e);
				},
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `review.queue.${e}`,
						children: C[e]
					}),
					" ",
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: "ms-1.5 tabular-nums text-caption-1-medium text-text-secondary",
						children: _ ? _[e].toLocaleString() : /* @__PURE__ */ (0, $.jsx)("span", {
							className: "skeleton-sheen inline-block h-3.5 w-4 rounded-md align-middle",
							"aria-hidden": !0
						})
					})
				]
			}, e)), /* @__PURE__ */ (0, $.jsx)("span", {
				"data-entity-sep": "",
				"aria-hidden": "true",
				className: F ? void 0 : "invisible"
			})]
		}),
		bottom: T ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [w ? /* @__PURE__ */ (0, $.jsx)(m, {
			compact: !0,
			label: W("manage:reviewPage.search"),
			value: x,
			onQuery: w
		}) : null, c.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			te && y.length ? /* @__PURE__ */ (0, $.jsxs)(E, {
				"aria-label": W("manage:reviewToolbar.filterField"),
				size: "sm",
				prefix: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "review.filter.field",
					className: "pointer-events-auto",
					children: W("manage:reviewToolbar.field")
				}),
				selectedKey: ae || "*",
				isDisabled: f,
				onSelectionChange: (e) => {
					e !== null && b(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(D, {
					id: "*",
					children: W("manage:shared.all")
				}), y.map((e) => /* @__PURE__ */ (0, $.jsx)(D, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(E, {
				"aria-label": W("manage:reviewToolbar.groupBy"),
				size: "sm",
				selectedKey: r,
				onSelectionChange: (e) => {
					e !== null && i(String(e));
				},
				children: t.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(D, {
					id: e,
					children: t
				}, e))
			}),
			a.length > 1 ? /* @__PURE__ */ (0, $.jsxs)(E, {
				"aria-label": W(r === "field" ? "manage:reviewToolbar.filterFieldGroup" : "manage:reviewToolbar.filterGroup"),
				size: "sm",
				prefix: W("manage:reviewToolbar.group"),
				selectedKey: o || "*",
				onSelectionChange: (e) => {
					e !== null && s(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(D, {
					id: "*",
					children: W("manage:shared.all")
				}), a.map((e) => /* @__PURE__ */ (0, $.jsx)(D, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			v ? null : /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				leadingIcon: O,
				disabled: f,
				onClick: () => {
					let e = new Set(u);
					for (let t of c) oe ? e.delete(t) : e.add(t);
					d(e);
				},
				children: W(oe ? "manage:reviewToolbar.clearSelection" : o ? "manage:reviewToolbar.selectGroup" : "manage:reviewToolbar.selectPage")
			}),
			v || l.length <= c.length || j ? null : /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				disabled: f,
				onClick: () => d(/* @__PURE__ */ new Set([...u, ...l])),
				children: W("manage:reviewToolbar.selectAll", { count: l.length })
			})
		] }) : null] }) : null
	}), /* @__PURE__ */ (0, $.jsxs)(A, {
		label: W("manage:reviewToolbar.selectedDock"),
		visible: !v && u.size > 0,
		count: W("manage:reviewToolbar.selectedCount", { count: u.size }),
		actions: h,
		leading: ce && g !== "ignored" ? /* @__PURE__ */ (0, $.jsxs)(E, {
			"aria-label": W("manage:reviewToolbar.sourceForAll"),
			size: "sm",
			selectedKey: "",
			isDisabled: f || !se.length,
			onSelectionChange: (e) => {
				e !== null && e !== "" && re(String(e));
			},
			children: [/* @__PURE__ */ (0, $.jsx)(D, {
				id: "",
				children: M
			}), se.map((e) => /* @__PURE__ */ (0, $.jsx)(D, {
				id: e,
				children: e
			}, e))]
		}) : null,
		children: [/* @__PURE__ */ (0, $.jsx)(n, {
			variant: "ghost",
			size: "small",
			disabled: f,
			onClick: xe,
			children: W("manage:reviewToolbar.deselect")
		}), ne ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "status",
			className: "w-full text-body-2-regular text-text-secondary",
			children: ne
		}) : null]
	})] });
}
// src/react/boardui/components/base/radio/radio-card.tsx
function xt({ className: e, title: n, description: r, ref: i, ...a }) {
	return /* @__PURE__ */ (0, $.jsx)(t, {
		ref: i,
		...a,
		className: (t) => L("group flex w-full items-center justify-between gap-3 rounded-2lg border border-border-button-default py-3 pe-5 ps-4 select-none", "transition-colors duration-150 ease", t.isHovered && !t.isDisabled ? "bg-background-primary-hover" : "bg-background-primary-default", t.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", typeof e == "function" ? e(t) : e),
		children: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: n
			}), r != null && /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-regular text-text-secondary",
				children: r
			})]
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "flex shrink-0 items-center py-1",
			children: /* @__PURE__ */ (0, $.jsx)(w, {
				size: "md",
				selected: e.isSelected,
				focusVisible: e.isFocusVisible
			})
		})] })
	});
}
// src/react/review/candidate-form.tsx
var St = {
	title: W("manage:shared.title"),
	original_title: W("manage:reviewCandidate.originalTitle"),
	runtime: W("manage:reviewCandidate.sourceRuntime"),
	director: W("manage:reviewCandidate.director"),
	label: "Label",
	poster_url: W("manage:reviewCandidate.poster"),
	cover_url: W("manage:shared.cover"),
	screenshot_urls: W("manage:reviewCandidate.screenshots"),
	trailer_url: W("manage:reviewCandidate.trailer")
}, Ct = "reviewgenretags";
function wt({ tags: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("datalist", {
		id: Ct,
		children: e.map((e) => /* @__PURE__ */ (0, $.jsx)("option", { value: e }, e))
	}) : null;
}
function Tt({ candidate: e, row: t }) {
	let [r, i] = (0, K.useState)(!1), a = (0, K.useId)(), o = Object.entries(e.catalog_evidence || {}).filter(([, e]) => e && e.display_value);
	return o.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, $.jsxs)(n, {
			variant: "secondary",
			size: "small",
			leadingIcon: s,
			"aria-expanded": r,
			"aria-controls": a,
			"aria-label": W(r ? "manage:reviewCandidate.collapseEvidence" : "manage:reviewCandidate.expandEvidence", { source: e.source || W("manage:reviewCandidate.thisSource") }),
			onClick: () => i(!r),
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "review.card.source_evidence",
				children: W("manage:reviewCandidate.sourceEvidence")
			}), ` · ${o.length}`]
		}), /* @__PURE__ */ (0, $.jsx)(c, {
			id: a,
			open: r,
			children: /* @__PURE__ */ (0, $.jsx)("dl", {
				className: "flex min-w-0 flex-col gap-2 px-3 pt-2 pb-1",
				children: o.map(([n, r]) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-wrap gap-x-2",
					children: [
						/* @__PURE__ */ (0, $.jsx)("dt", {
							className: "text-caption-1-regular text-text-tertiary",
							children: St[n] || n
						}),
						/* @__PURE__ */ (0, $.jsx)("dd", {
							className: "min-w-0 text-body-2-regular break-words text-text-primary",
							children: /* @__PURE__ */ (0, $.jsx)(G, {
								value: pe(r, "display_value"),
								reference: n === t.field && t.current_value ? t.current_value : pe(t.candidates?.find((t) => t.candidate_key !== e.candidate_key && t.catalog_evidence?.[n]?.display_value)?.catalog_evidence?.[n], "display_value")
							})
						}),
						Je(r.warnings, r.warning_codes, r.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("small", {
							className: "w-full text-caption-1-regular text-status-yellow-text",
							children: e
						}, e))
					]
				}, n))
			})
		})]
	}) : null;
}
function Et(e) {
	let t = e.content_id || e.provider_id;
	return `${e.source || W("manage:reviewQueue.unspecifiedSource")}${e.official ? ` · ${W("manage:reviewCandidate.officialFirst")}` : ""}${t ? ` · ID ${t}` : ""}`;
}
function Dt({ candidate: e, reference: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-2 whitespace-normal wrap-anywhere",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-regular text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)(G, {
				value: e.display_value || "",
				reference: t
			})
		}), Je(e.warnings, e.warning_codes, e.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-status-yellow-text",
			children: e
		}, e))]
	});
}
function Ot({ row: e, fieldName: t, value: n, onChange: r, locked: i }) {
	let a = e.candidates || [];
	return a.length ? a.length === 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-2 rounded-2lg bg-background-primary-default px-4 py-3",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-medium text-text-primary",
				children: Et(a[0])
			}), /* @__PURE__ */ (0, $.jsx)(Dt, {
				candidate: a[0],
				reference: e.current_value || void 0
			})]
		}), /* @__PURE__ */ (0, $.jsx)(Tt, {
			candidate: a[0],
			row: e
		})]
	}) : /* @__PURE__ */ (0, $.jsx)(T, {
		"aria-label": W("manage:reviewCandidate.sourceFor", { field: t || W("manage:scanFetch.slowWhatMetadata") }),
		value: n,
		isDisabled: i,
		onChange: r,
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: a.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(xt, {
					value: t.candidate_key,
					className: "relative items-start",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						title: Et(t),
						children: Et(t)
					}),
					description: /* @__PURE__ */ (0, $.jsx)(Dt, {
						candidate: t,
						reference: e.current_value || a.find((e) => e.candidate_key !== t.candidate_key)?.display_value
					})
				}), /* @__PURE__ */ (0, $.jsx)(Tt, {
					candidate: t,
					row: e
				})]
			}, t.candidate_key))
		})
	}) : null;
}
function kt({ genre: e, tags: t, locked: r, toast: i }) {
	let [a, o] = (0, K.useState)(""), [s, c] = (0, K.useState)(""), l = Ze({
		mutationFn: (t) => Ne(e, t),
		onSuccess: async (t, n) => {
			t.ok ? (i(n ? W("manage:reviewCandidate.mapped", {
				genre: e,
				tag: n
			}) : W("manage:reviewCandidate.markedNonContent", { genre: e })), await Pe()) : c(t.error || W("manage:reviewCandidate.mapRejected"));
		},
		onError: (e) => c(R(e))
	}), u = () => {
		let e = a.trim();
		e ? (c(""), l.mutate(e)) : c(W("manage:reviewCandidate.tagRequired"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("b", {
				lang: "ja",
				className: "text-body-medium text-text-primary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)(j, {
				"aria-label": W("manage:reviewCandidate.tagFor", { genre: e }),
				value: a,
				onChange: o,
				maxLength: 40,
				isDisabled: r || l.isPending,
				className: "min-w-40 flex-1",
				children: /* @__PURE__ */ (0, $.jsx)(h, {
					size: "small",
					list: t.length ? Ct : void 0,
					autoComplete: "off",
					placeholder: W("manage:reviewCandidate.tagPlaceholder"),
					onKeyDown: (e) => {
						e.key !== "Enter" || he(e.nativeEvent) || (e.preventDefault(), u());
					}
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				disabled: r || l.isPending,
				onClick: u,
				children: W("manage:reviewCandidate.map")
			}),
			/* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				disabled: r || l.isPending,
				onClick: () => {
					c(""), l.mutate("");
				},
				children: W("manage:reviewCandidate.notContent")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "status",
				className: "w-full text-body-2-regular text-text-error-primary",
				children: s
			}) : null
		]
	});
}
function At({ row: e, tags: t, locked: n, toast: r }) {
	let i = B(e);
	return i.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		role: "group",
		"aria-label": W("manage:reviewCandidate.unmappedGenres"),
		className: "flex flex-col gap-2 border-t border-separator-border pt-4",
		children: [/* @__PURE__ */ (0, $.jsx)("h5", {
			className: "text-body-2-medium text-text-secondary",
			children: W("manage:reviewCandidate.unmappedGenresCount", { count: i.length })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			role: "list",
			className: "flex flex-col",
			children: i.map((e, i) => /* @__PURE__ */ (0, $.jsx)("div", {
				role: "listitem",
				className: `py-3 first:pt-0 last:pb-0 ${i ? "border-t border-separator-border" : ""}`,
				children: /* @__PURE__ */ (0, $.jsx)(kt, {
					genre: e,
					tags: t,
					locked: n,
					toast: r
				})
			}, e))
		})]
	}) : null;
}
// src/react/review/review-evidence.tsx
var jt = (e = "") => /^https?:\/\//i.test(e) ? e : "", Mt = (e = "") => jt(e) || (e.startsWith("/") && !e.startsWith("//") ? e : "");
function Nt({ url: e }) {
	let t = Mt(e || "");
	return /* @__PURE__ */ (0, $.jsx)(Pt, { source: t }, t);
}
function Pt({ source: e }) {
	let [t, r] = (0, K.useState)("idle");
	return (0, K.useEffect)(() => {
		if (t !== "loading") return;
		let e = setTimeout(() => r("failed"), 3e4);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "relative flex h-review-image items-center justify-center overflow-hidden rounded-surface bg-background-secondary-default",
		children: [t === "loading" ? /* @__PURE__ */ (0, $.jsx)("span", {
			role: "status",
			"aria-busy": "true",
			"aria-label": W("manage:reviewEvidence.loadingImage"),
			"data-skeleton": "",
			className: "absolute inset-0 skeleton-sheen"
		}) : null, e && (t === "loading" || t === "ready") ? /* @__PURE__ */ (0, $.jsx)("img", {
			src: e,
			alt: W("manage:reviewEvidence.candidateImageAlt"),
			referrerPolicy: "no-referrer",
			decoding: "async",
			className: `size-full object-contain ${t === "loading" ? "invisible" : ""}`,
			onLoad: () => r("ready"),
			onError: () => r("failed")
		}) : e ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [t === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: W("manage:reviewEvidence.imageNotFound")
			}) : null, /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				"aria-label": t === "failed" ? W("manage:reviewEvidence.retryImage") : void 0,
				onClick: () => r("loading"),
				children: W(t === "failed" ? "manage:shared.retryNow" : "manage:reviewEvidence.viewImage")
			})]
		}) : /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-text-secondary",
			children: W("manage:reviewEvidence.imageNotFound")
		})]
	});
}
function Ft({ asset: t, openItem: r }) {
	let i = t.name || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => r(t.id),
			className: "flex aspect-card-cover w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: [t.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: t.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: W("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(e, { children: W("manage:reviewEvidence.openOriginalNamed", { name: i }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("b", {
				title: i,
				className: "w-full truncate text-body-medium text-text-primary",
				children: t.code || i || W("manage:reviewEvidence.originalVideo")
			}), /* @__PURE__ */ (0, $.jsx)(n, {
				variant: "secondary",
				size: "small",
				leadingIcon: v,
				onClick: () => r(t.id),
				children: W("manage:reviewEvidence.openOriginal")
			})]
		})]
	});
}
function It({ kind: e, name: t, works: n, avatar: r, openEntity: i }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			"aria-label": W("manage:reviewEvidence.openCreator", { name: t }),
			onClick: () => i(e, t),
			className: `relative inline-grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring ${g}`,
			dangerouslySetInnerHTML: { __html: r }
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start",
			children: [/* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				onClick: () => i(e, t),
				"data-inline-action": "",
				className: "max-w-full cursor-pointer truncate text-body-medium text-text-primary",
				children: t
			}), n ? /* @__PURE__ */ (0, $.jsx)("small", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: W("manage:reviewEvidence.videoCount", { count: n })
			}) : null]
		})]
	});
}
function Lt({ row: e, openItem: t, openEntity: i, onReveal: a, revealing: o, note: s }) {
	let c = jt(e.profile_url || ""), l = (e.preview_assets || []).slice(0, 6), u = Math.max(0, Number(e.video_count || e.videos || 0));
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: W("manage:reviewEvidence.pendingPerson", { name: e.babepedia_name || W("manage:reviewEvidence.unlabeled") })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(r, {
					"data-button-link": "",
					variant: "secondary",
					size: "small",
					trailingIcon: se,
					href: c,
					target: "_blank",
					rel: "noopener noreferrer",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: W("manage:reviewEvidence.sourceProfile")
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(n, {
					variant: "secondary",
					size: "small",
					onClick: () => i("creator", e.creator || ""),
					children: W("manage:reviewEvidence.viewAllVideos", { count: u })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(Nt, { url: e.preview_url }),
			l.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: W("manage:reviewEvidence.localSamples")
			}), /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: l.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(n, {
						variant: "ghost",
						size: "small",
						className: "min-w-0",
						onClick: () => t(e.id),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							title: e.name,
							className: "block max-w-full truncate",
							children: e.name
						})
					}), /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "ghost",
						size: "small",
						"aria-label": W("manage:reviewEvidence.revealNamed", { name: e.name }),
						...I(o === e.id),
						onClick: () => a(e.id),
						children: W("manage:reviewEvidence.fileLocation")
					})]
				}, e.id))
			})] }) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: W("manage:reviewEvidence.noLocalSamples")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "status",
				className: "text-body-2-regular text-text-error-primary",
				children: s
			}) : null
		]
	});
}
function Rt({ assets: t, picked: n, onPicked: r, locked: i }) {
	let [o, s] = (0, K.useState)(null), c = new Set(n), l = (e, n) => {
		if (i) return;
		let a = new Set(c);
		if (n && o !== null) {
			let [n, r] = [Math.min(o, e), Math.max(o, e)];
			for (let e = n; e <= r; e++) a.add(t[e].id);
		} else {
			let n = t[e].id;
			a.has(n) ? a.delete(n) : a.add(n);
		}
		s(e), r(t.filter((e) => a.has(e.id)).map((e) => e.id));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(k, {
			prefix: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: W("manage:reviewEvidence.selectedOfTotal", {
					count: c.size,
					total: t.length
				})
			}),
			actions: [{
				label: W("manage:shared.selectAll"),
				disabled: i,
				onPress: () => r(t.map((e) => e.id))
			}, {
				label: W("manage:reviewEvidence.clearSelection"),
				disabled: i,
				onPress: () => r([])
			}]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "review-asset-grid gap-1.5",
			children: t.map((t, n) => {
				let r = c.has(t.id);
				return /* @__PURE__ */ (0, $.jsxs)("button", {
					type: "button",
					"aria-pressed": r,
					title: t.name,
					onClick: (e) => l(n, e.shiftKey),
					className: `relative aspect-card-cover cursor-pointer overflow-hidden rounded-surface bg-media-placeholder outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-border-focus-ring ${r ? "opacity-100 ring-2 ring-border-button-active ring-inset" : "opacity-50"}`,
					children: [
						/* @__PURE__ */ (0, $.jsx)("img", {
							src: `/poster?id=${t.id}&c=4`,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						}),
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "absolute top-1 right-1",
							children: /* @__PURE__ */ (0, $.jsx)(a, {
								size: "sm",
								state: {
									isSelected: r,
									isIndeterminate: !1,
									isFocusVisible: !1,
									isDisabled: i,
									isHovered: !1
								}
							})
						}),
						/* @__PURE__ */ (0, $.jsx)(e, { children: W(r ? "manage:reviewEvidence.assetSelected" : "manage:reviewEvidence.assetUnselected", { name: t.name || t.id }) })
					]
				}, t.id);
			})
		})]
	});
}
// src/react/review/review-card.tsx
var zt = fe({
	variant: "filled",
	padding: "none",
	className: "flex flex-col overflow-hidden"
}), Bt = "flex min-h-6 min-w-0 items-center", Vt = 2, Ht = (e) => e === "western_identity" ? "sm:h-review-card-tall" : "sm:h-review-card";
function Ut(e) {
	let { category: t, row: r, choice: a, onChoice: s, selected: c, onSelect: l, locked: u, busy: d, problem: ne, genreTags: p, onDecide: m, handlers: h, queueView: g = "pending" } = e, _ = (0, K.useRef)(!1), ie = $e(), y = t === "metadata_fields", b = ee[t] || "", x = String(r.creator || "").trim(), S = !!b && !!x, C = We(t, r), w = U(t, r), T = He(t, r), E = Be(r), D = Ue(r), O = de(t, r), k = r.comparison_assets || [], A = r.preview_assets || [], oe = ae[r.decision || ""], j = k.length > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [k.slice(0, Vt).map((e) => /* @__PURE__ */ (0, $.jsx)(Ft, {
			asset: e,
			openItem: h.openItem
		}, e.id)), k.length > Vt ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: W("manage:reviewCard.moreComparison", { count: k.length - Vt })
		}) : null]
	}) : S ? /* @__PURE__ */ (0, $.jsx)(It, {
		kind: b,
		name: x,
		works: Number(r.video_count || r.videos || 0),
		openEntity: h.openEntity,
		avatar: F(x, r.entity_id ? {
			id: r.entity_id,
			has_image: !!r.has_image,
			image_version: r.image_version,
			avatar_focus: r.avatar_focus
		} : null, null, b)
	}) : r.asset_id ? /* @__PURE__ */ (0, $.jsx)(Ft, {
		openItem: h.openItem,
		asset: {
			id: r.asset_id,
			name: r.asset_name,
			code: r.code,
			preview_url: r.asset_preview_url
		}
	}) : null, se = y ? /* @__PURE__ */ (0, $.jsx)(Ot, {
		row: r,
		fieldName: w,
		value: a.candidateKey,
		onChange: (e) => s({
			...a,
			candidateKey: e
		}),
		locked: u
	}) : t === "creator_tags" ? A.length ? /* @__PURE__ */ (0, $.jsx)(Rt, {
		assets: A,
		picked: a.assets,
		locked: u,
		onPicked: (e) => s({
			...a,
			assets: e
		})
	}) : /* @__PURE__ */ (0, $.jsx)(f, {
		size: "compact",
		icon: te,
		title: W("manage:reviewCard.noFramesTitle"),
		children: r.video_count ? W("manage:reviewCard.noFramesBody", { count: r.video_count }) : W("manage:reviewCard.noFramesBodyUncounted")
	}) : t === "fc2_similarity" ? null : t === "western_identity" ? /* @__PURE__ */ (0, $.jsx)(Lt, {
		row: r,
		openItem: h.openItem,
		openEntity: h.openEntity,
		onReveal: h.onReveal,
		revealing: h.revealing,
		note: h.revealNote
	}) : /* @__PURE__ */ (0, $.jsx)(Nt, { url: r.preview_url }), le = S ? j : w ? /* @__PURE__ */ (0, $.jsxs)("h4", {
		className: L(Bt, "flex-wrap gap-2"),
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			title: w,
			className: "flex max-w-full min-w-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, $.jsx)(o, {
				variant: "caption",
				color: "neutral",
				children: w
			})
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			title: T,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: T
		})]
	}) : /* @__PURE__ */ (0, $.jsx)("h4", {
		className: Bt,
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			title: C,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: C
		})
	}), N = it(), P = [];
	if (k.length <= 1) {
		if (S) P.push({
			id: "entity",
			label: x,
			icon: ce,
			run: () => h.openEntity(b, x)
		});
		else if (r.asset_id) {
			let e = r.asset_id;
			P.push({
				id: "open",
				label: W("catalog:mediaActions.open"),
				icon: v,
				run: () => h.openItem(e)
			});
		}
	}
	u || (P.push(Ve(c, () => l(!1, !c))), g !== "ignored" && P.push({
		id: "approve",
		label: W("manage:reviewDecision.approve"),
		icon: Ge,
		disabled: d || !O,
		run: () => m("approved")
	}), P.push(g === "pending" ? {
		id: "later",
		label: W("manage:reviewDecision.later"),
		icon: we,
		disabled: d,
		run: () => m("skipped")
	} : {
		id: "restore",
		label: W("manage:reviewDecision.moveToPending"),
		icon: ue,
		disabled: d,
		run: () => m("restore")
	}), g !== "ignored" && P.push({
		id: "ignore",
		label: W("manage:shared.ignore"),
		icon: M,
		disabled: d,
		run: () => m("rejected")
	}));
	let fe = {
		key: r.item_key,
		operations: P
	};
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": C,
		"data-review-key": r.item_key,
		"data-rectangle-key": r.item_key,
		tabIndex: -1,
		className: L(zt, Ht(t)),
		onContextMenu: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || N.onContextMenu(e, fe);
		},
		onKeyDown: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || N.onKeyDown(e, fe);
		},
		children: [
			N.menu,
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex min-w-0 shrink-0 items-center gap-2 border-b border-separator-border px-5 py-4",
				children: [
					u ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: L(Bt, "shrink-0"),
						onPointerDownCapture: (e) => {
							_.current = e.shiftKey;
						},
						onKeyDownCapture: (e) => {
							_.current = e.shiftKey;
						},
						children: /* @__PURE__ */ (0, $.jsx)(i, {
							isSelected: c,
							"aria-label": W("manage:reviewCard.selectItem", { title: C }),
							onChange: (e) => l(_.current, e)
						})
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 flex-1",
						children: le
					}),
					oe ? /* @__PURE__ */ (0, $.jsx)(o, {
						variant: "caption",
						color: "neutral",
						children: oe
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "relative mx-5 flex min-w-0 min-h-0 flex-1 flex-col",
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: ie,
					className: "flex min-w-0 min-h-0 flex-1 flex-col gap-4 py-4 sm:overflow-y-auto",
					children: [
						r.source_name ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: W("manage:reviewCard.sourceSpelling", { name: r.source_name })
						}) : null,
						!S && (r.board || r.assets) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: W("manage:reviewCard.comparisonFiles", { count: Number(r.video_count || r.assets || 0) })
						}) : null,
						!S && j ? j : null,
						y && (E || r.current_value !== void 0) ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "region",
							"aria-label": W("manage:reviewCard.currentInfo"),
							className: "flex min-w-0 flex-col gap-1 border-b border-separator-border pb-4",
							children: [
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h5", {
										"data-copy-key": "review.card.current_value",
										className: "text-caption-1-medium text-text-secondary",
										children: W("manage:reviewCard.currentValue")
									}), r.current_owner?.startsWith("user:") || r.current_owner?.startsWith("review:") ? /* @__PURE__ */ (0, $.jsx)(o, {
										variant: "caption",
										color: "neutral",
										children: W("manage:reviewCard.manuallyConfirmed")
									}) : null]
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-primary wrap-anywhere",
									children: r.current_value === void 0 ? E : r.current_value ? /* @__PURE__ */ (0, $.jsx)(G, {
										value: r.current_value,
										reference: (r.candidates?.find((e) => e.candidate_key === a.candidateKey) || r.candidates?.[0])?.display_value
									}) : W("manage:reviewCard.noMetadata")
								}),
								r.videos === void 0 ? null : /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-caption-1-regular text-text-secondary",
									children: W(r.asset_path ? "manage:reviewCard.matchingFiles" : "manage:reviewCard.sameCodeFiles", { count: Number(r.videos) })
								})
							]
						}) : null,
						D.length || t === "creator_tags" ? /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: D.length ? D.map((e) => /* @__PURE__ */ (0, $.jsx)(o, {
								variant: "caption",
								color: "soft",
								children: e
							}, e)) : /* @__PURE__ */ (0, $.jsx)("small", {
								className: "text-body-2-regular text-text-secondary",
								children: W("manage:reviewCard.noPendingTags")
							})
						}) : null,
						y ? /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, $.jsxs)("h5", {
								className: "text-caption-1-medium text-text-secondary",
								children: [/* @__PURE__ */ (0, $.jsx)("span", {
									"data-copy-key": "review.card.candidate_sources",
									children: W("manage:reviewCard.candidateSources")
								}), ` · ${r.candidates?.length || 0}`]
							}), r.current_value || (r.candidates?.length || 0) > 1 ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-copy-key": r.current_value ? "review.card.compare_current" : "review.card.compare_sources",
								className: "text-caption-1-regular text-text-tertiary",
								children: r.current_value ? W("manage:reviewCard.comparedToCurrent") : W("manage:reviewCard.sourceDifferences")
							}) : null]
						}) : null,
						se,
						/* @__PURE__ */ (0, $.jsx)(At, {
							row: r,
							tags: p,
							locked: u,
							toast: h.toast
						}),
						!y && E ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary wrap-anywhere",
							children: E
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("footer", {
				className: L(re.stack, "shrink-0"),
				children: [
					g === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "ghost",
						size: "small",
						className: "me-auto",
						disabled: u,
						...I(d),
						onClick: () => m("rejected"),
						children: W("manage:shared.ignore")
					}),
					g === "pending" ? /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "secondary",
						size: "small",
						disabled: u,
						...I(d),
						onClick: () => m("skipped"),
						children: W("manage:reviewDecision.later")
					}) : /* @__PURE__ */ (0, $.jsx)(n, {
						variant: g === "ignored" ? "primary" : "secondary",
						size: "small",
						disabled: u,
						...I(d),
						onClick: () => m("restore"),
						children: W("manage:reviewDecision.moveToPending")
					}),
					g === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(n, {
						variant: "primary",
						size: "small",
						disabled: u || !O,
						...I(d),
						title: O ? void 0 : W("manage:reviewCard.cannotApproveHint"),
						onClick: () => m("approved"),
						children: W(O ? "manage:reviewDecision.approve" : "manage:reviewCard.cannotApprove")
					}),
					ne ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "status",
						className: "w-full text-body-2-regular text-text-error-primary",
						children: ne
					}) : null
				]
			})
		]
	});
}
// src/react/review/review-page.tsx
var Wt = "flex cursor-pointer items-center justify-between gap-2";
function Gt(e) {
	let t = Qe("review").keys.filter(Ee), [r, i] = (0, K.useState)(() => matchMedia("(max-width:900px)").matches);
	(0, K.useEffect)(() => {
		let e = matchMedia("(max-width:900px)"), t = () => i(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let { route: a, openItem: o, openEntity: s, revealSource: c, toast: u, readOnly: ee, readOnlyMessage: te, writerUrl: re } = e, [p, m] = (0, K.useState)(Ee(e.category) ? e.category : l), [h, g] = (0, K.useState)(() => Re(e.queue)), [_, v] = (0, K.useState)("candidates"), [ae, C] = (0, K.useState)(""), [w, T] = (0, K.useState)(""), [E, D] = (0, K.useState)(1), [O, k] = (0, K.useState)(20), [A, j] = (0, K.useState)(/* @__PURE__ */ new Set()), se = et(() => j(/* @__PURE__ */ new Set()));
	(0, K.useEffect)(() => {
		A.size && be();
	}, [A]);
	let [ce, M] = (0, K.useState)(/* @__PURE__ */ new Map()), [le, N] = (0, K.useState)(/* @__PURE__ */ new Map()), [P, F] = (0, K.useState)(""), ue = (0, K.useRef)(null), [I, fe] = (0, K.useState)(0), [pe, me] = (0, K.useState)(""), he = (0, K.useRef)(!0);
	(0, K.useEffect)(() => () => {
		he.current = !1;
	}, []);
	let L = tt({
		queryKey: b,
		queryFn: ({ signal: e }) => Se(e)
	}), xe = L.data || {
		sections: {},
		counts: {},
		queues: {
			later: {
				sections: {},
				counts: {}
			},
			ignored: {
				sections: {},
				counts: {}
			}
		}
	}, we = Le(xe, h), De = L.data ? Object.fromEntries(S.map((e) => [e, y.reduce((t, n) => t + Number(Le(xe, e).counts[n] || 0), 0)])) : void 0, z = we.sections[p] || [], B = p === "metadata_fields", V = ee;
	(0, K.useEffect)(() => {
		let e = new Set(z.map((e) => e.item_key));
		j((t) => {
			let n = [...t].filter((t) => e.has(t));
			return n.length === t.size ? t : new Set(n);
		}), M((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		}), N((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		});
	}, [z]);
	let [je, Me] = (0, K.useState)(""), Ne = (0, K.useMemo)(() => {
		let e = je.toLocaleLowerCase();
		return e ? z.filter((t) => Object.values(t).some((t) => typeof t == "string" && t.toLocaleLowerCase().includes(e))) : z;
	}, [z, je]), Pe = (0, K.useMemo)(() => B ? Te(Ne, "field") : [], [Ne, B]), Fe = Pe.some((e) => e.key === w) ? w : "", H = (0, K.useMemo)(() => B ? Ce(Ne, "field", Fe) : Ne, [
		Ne,
		B,
		Fe
	]), Be = (0, K.useMemo)(() => Ie(H, B), [H, B]), U = Be.some(([e]) => e === _) ? _ : "candidates", Ve = (0, K.useMemo)(() => Te(H, U), [H, U]), He = Ve.some((e) => e.key === ae) ? ae : "", Ue = (0, K.useMemo)(() => Ce(H, U, He), [
		H,
		U,
		He
	]), We = (0, K.useMemo)(() => ze(Ue, E, O), [
		Ue,
		E,
		O
	]), Ge = We.rows.map((e) => e.item_key), qe = new Set(Ge), Je = Ve.map((e) => ({
		...e,
		rows: e.rows.filter((e) => qe.has(e.item_key))
	})).filter((e) => e.rows.length), $e = (0, K.useRef)(null), rt = (0, K.useRef)(null), it = nt(V ? void 0 : (e, t) => j((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: se,
		items: "[data-review-key]",
		start: ".review-grid"
	});
	(0, K.useLayoutEffect)(() => {
		let e = rt.current;
		if (!e || e.card.isConnected || (rt.current = null, document.activeElement !== document.body)) return;
		let t = [...$e.current?.querySelectorAll("[data-review-key]") ?? []];
		(e.following.map((e) => t.find((t) => t.dataset.reviewKey === e)).find(Boolean) ?? t[0] ?? $e.current)?.focus();
	});
	let G = (e) => ce.get(e.item_key) || ye(e), ot = (0, K.useMemo)(() => z.filter((e) => A.has(e.item_key)), [z, A]), st = (e) => {
		let t = new Set(e);
		j((e) => new Set([...e].filter((e) => !t.has(e)))), M((e) => new Map([...e].filter(([e]) => !t.has(e)))), N((e) => new Map([...e].filter(([e]) => !t.has(e))));
	}, ct = (e, t) => N((n) => new Map(n).set(e, t)), q = () => {
		rt.current = null, v("candidates"), C(""), T(""), D(1), j(/* @__PURE__ */ new Set()), M(/* @__PURE__ */ new Map()), N(/* @__PURE__ */ new Map()), F(""), ue.current = null;
	}, J = (e) => {
		m(e), q(), a({
			category: e === "metadata_fields" ? "" : e,
			queue: h === "pending" ? "" : h
		});
	}, lt = (e) => {
		g(e), q(), a({
			category: p === "metadata_fields" ? "" : p,
			queue: e === "pending" ? "" : e
		});
	}, Y = Ze({
		mutationFn: ({ row: e, status: t, category: n }) => Xe(_e(n, ge(n, e), t, G(e))),
		onSuccess: (e, { row: t, status: n, category: r }) => {
			if (!e.ok) {
				ct(t.item_key, e.error || W("manage:reviewPage.decisionRejected"));
				return;
			}
			let i = document.activeElement?.closest("[data-review-key]");
			if (i?.dataset.reviewKey === t.item_key && $e.current?.contains(i)) {
				let e = [...$e.current.querySelectorAll("[data-review-key]")], t = e.indexOf(i), n = [...e.slice(t + 1), ...e.slice(0, t).reverse()].map((e) => e.dataset.reviewKey);
				rt.current = {
					card: i,
					following: n
				};
			}
			Ye(r, [t.item_key], n), st([t.item_key]), u(ve(n));
		},
		onError: (e, { row: t }) => ct(t.item_key, R(e))
	}), X = Ze({
		mutationFn: async ({ status: e, category: t, rows: n }) => {
			let r = [], i = [];
			for (let [a, o] of n.entries()) {
				if (!he.current) break;
				F(W("manage:reviewPage.processingProgress", {
					current: a,
					total: n.length
				}));
				try {
					let n = await Xe(_e(t, ge(t, o), e, G(o)));
					if (!n.ok) throw Error(n.error || W("manage:reviewPage.itemNotAccepted"));
					r.push(o.item_key);
				} catch (e) {
					i.push([o.item_key, R(e)]);
				}
			}
			return {
				status: e,
				category: t,
				done: r,
				failures: i
			};
		},
		onSuccess: ({ status: e, category: t, done: n, failures: r }) => {
			Ye(t, n, e), st(n), r.forEach(([e, t]) => ct(e, t)), F("");
		},
		onError: (e) => {
			F(R(e));
		}
	}), ut = {
		receipt: u,
		failure: (e) => F(R(e))
	}, Z = {
		ignored: "rejected",
		later: "skipped"
	}, Q = (e, t) => {
		let n = {
			done: [],
			failures: []
		};
		return {
			key: e,
			label: t,
			reversal: e === "approved" ? "irreversible" : "undo",
			danger: !1,
			confirm: (n) => {
				if (e === "approved" && B && n.some((e) => !G(e).candidateKey)) throw Error(W("manage:reviewPage.chooseSourceFirst"));
				return F(""), {
					title: t,
					body: W(`manage:reviewPage.confirm.${e}`, { count: n.length })
				};
			},
			run: async (t) => {
				n = await X.mutateAsync({
					status: e,
					category: p,
					rows: [...t]
				});
				let { done: r } = n;
				if (e === "approved") return;
				let i = p, a = t.filter((e) => r.includes(e.item_key)), o = e === "restore" ? Z[h] : "restore";
				return async () => {
					for (let e of a) await Xe(_e(i, ge(i, e), o, G(e)));
					await Ae.invalidateQueries({ queryKey: b });
				};
			},
			receipt: () => W({
				approved: "manage:reviewPage.approvedCount",
				rejected: "manage:reviewPage.ignoredCount",
				skipped: "manage:reviewPage.laterCount",
				restore: "manage:reviewPage.pendingCount"
			}[e], { count: n.done.length }) + (n.failures.length ? W("manage:reviewPage.notCompletedSuffix", { count: n.failures.length }) : "")
		};
	}, dt = ot.every((e) => de(p, e)), ft = [
		...h === "ignored" ? [] : [Q("rejected", W("manage:reviewToolbar.ignoreSelected"))],
		h === "pending" ? Q("skipped", W("manage:reviewToolbar.laterSelected")) : Q("restore", W("manage:reviewToolbar.restoreSelected")),
		...h === "ignored" ? [] : [Q("approved", W("manage:reviewToolbar.approveSelected"))]
	].map((e) => ({
		action: e,
		items: ot,
		host: ut,
		variant: e.key === "approved" || h === "ignored" && e.key === "restore" ? "primary" : void 0,
		disabled: X.isPending || Y.isPending || e.key === "approved" && !dt
	})), pt = (e) => {
		M((t) => {
			let n = new Map(t);
			for (let t of ot) {
				let r = t.candidates?.find((t) => t.source === e);
				r && n.set(t.item_key, {
					...G(t),
					candidateKey: r.candidate_key
				});
			}
			return n;
		}), F(W("manage:reviewPage.sourceChosen", { source: e }));
	}, mt = async (e) => {
		if (I) return;
		fe(e), me("");
		let t = await c(e);
		he.current && (fe(0), me(t));
	}, ht = ke(xe.mirror, te), gt = xe.genre_tags || [], _t = {
		openItem: o,
		openEntity: s,
		onReveal: mt,
		revealing: I,
		revealNote: pe,
		toast: u
	};
	return /* @__PURE__ */ (0, $.jsx)(at, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 pb-10",
		children: [
			V ? /* @__PURE__ */ (0, $.jsx)(ie, {
				tone: "warning",
				title: W("manage:reviewPage.readOnly"),
				extra: re ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular",
					children: /* @__PURE__ */ (0, $.jsx)(ne, {
						href: re,
						children: W("manage:reviewPage.goToPrimary")
					})
				}) : void 0,
				children: ht
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(wt, { tags: gt }),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-5 review-split:flex-row review-split:items-start review-split:gap-6",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-section-nav": !0,
					className: "w-full min-w-0 review-split:sticky review-split:top-topbar review-split:w-review-tabs review-split:shrink-0",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						id: "reviewcategories",
						"data-copy-key": "manage.reviewPage.categories",
						children: W("manage:reviewPage.categories")
					}), /* @__PURE__ */ (0, $.jsx)(oe, {
						group: "review",
						label: W("manage:reviewPage.categories"),
						value: p,
						onChange: J,
						orientation: r ? "horizontal" : "vertical",
						panelPrefix: "review",
						sectionItems: !0,
						className: "",
						itemClassName: Wt,
						disabled: Y.isPending || X.isPending,
						tabs: y.map((e) => {
							let t = Number(we.counts[e] || 0);
							return {
								value: e,
								label: x[e],
								badge: t ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums text-caption-1-medium text-text-secondary",
									children: t.toLocaleString()
								}) : null
							};
						})
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: $e,
					role: "tabpanel",
					id: `review-panel-${p}`,
					"aria-labelledby": `review-tab-${p}`,
					tabIndex: -1,
					className: "flex min-w-0 flex-1 flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, $.jsx)(bt, {
							search: je,
							onSearch: (e) => {
								Me(e), C(""), D(1);
							},
							queueView: h,
							queueCounts: De,
							onQueueChange: lt,
							locked: V,
							fields: Pe,
							fieldFilter: Fe,
							onFieldFilter: (e) => {
								T(e), C(""), D(1);
							},
							groupOptions: Be,
							groupBy: U,
							onGroupBy: (e) => {
								v(e), C(""), D(1);
							},
							groups: Ve,
							filter: He,
							onFilter: (e) => {
								C(e), D(1);
							},
							pageKeys: Ge,
							allKeys: Ue.map((e) => e.item_key),
							selected: A,
							onSelected: j,
							selectedRows: ot,
							metadata: B,
							busy: X.isPending || Y.isPending,
							feedback: P,
							onUnifySource: pt,
							actions: ft
						}),
						We.rows.length ? /* @__PURE__ */ (0, $.jsx)("div", {
							"data-rectangle-gutter": "",
							...it,
							className: "flex flex-col gap-5",
							children: Je.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
								"data-rectangle-gap": "",
								className: "flex flex-col gap-3",
								children: [Je.length > 1 || U !== "candidates" ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h3", {
										className: "text-body-medium text-text-primary",
										children: `${e.title} · ${e.rows.length}`
									}), V ? null : /* @__PURE__ */ (0, $.jsx)(n, {
										variant: "ghost",
										size: "small",
										onClick: () => {
											let t = e.rows.map((e) => e.item_key), n = t.every((e) => A.has(e)), r = new Set(A);
											for (let e of t) n ? r.delete(e) : r.add(e);
											j(r);
										},
										children: e.rows.every((e) => A.has(e.item_key)) ? W("manage:reviewPage.clearGroup") : W("manage:reviewPage.selectGroup")
									})]
								}) : null, /* @__PURE__ */ (0, $.jsx)("div", {
									className: "review-grid gap-5",
									children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Ut, {
										category: p,
										row: e,
										queueView: h,
										choice: G(e),
										onChoice: (t) => M((n) => new Map(n).set(e.item_key, t)),
										selected: A.has(e.item_key),
										onSelect: (t, n) => j((r) => {
											let i = new Set(r);
											return ue.current = Ke(i, Ge, ue.current, e.item_key, t, n), i;
										}),
										locked: V,
										busy: X.isPending || Y.isPending && Y.variables?.row.item_key === e.item_key,
										problem: le.get(e.item_key) || "",
										genreTags: gt,
										onDecide: (t) => {
											Y.isPending || X.isPending || (N((t) => new Map([...t].filter(([t]) => t !== e.item_key))), Y.mutate({
												row: e,
												status: t,
												category: p
											}));
										},
										handlers: _t
									}, e.item_key))
								})]
							}, e.key))
						}) : L.isError && !L.data ? /* @__PURE__ */ (0, $.jsx)(ie, {
							tone: "error",
							title: W("manage:reviewPage.queueLoadFailed"),
							action: /* @__PURE__ */ (0, $.jsx)(n, {
								variant: "secondary",
								size: "small",
								disabled: L.isFetching,
								onClick: () => void L.refetch(),
								children: W("manage:shared.retryNow")
							}),
							children: R(L.error)
						}) : /* @__PURE__ */ (0, $.jsx)(f, {
							icon: Oe,
							title: W({
								pending: "manage:reviewPage.emptyPending",
								later: "manage:reviewPage.emptyLater",
								ignored: "manage:reviewPage.emptyIgnored"
							}[h]),
							actions: y.some((e) => e !== p && Number(we.counts[e] || 0) > 0) ? /* @__PURE__ */ (0, $.jsx)(n, {
								size: "small",
								onClick: () => {
									let e = t.find((e) => e !== p && Number(we.counts[e] || 0) > 0);
									e && J(e);
								},
								children: W("manage:reviewPage.viewOtherCategories")
							}) : void 0,
							children: W(h === "pending" ? "manage:reviewPage.switchCategoryHint" : h === "later" ? "manage:reviewPage.laterKeptHint" : "manage:reviewPage.ignoredKeptHint")
						}),
						Ue.length ? /* @__PURE__ */ (0, $.jsx)(d, {
							label: W("manage:reviewPage.footerLabel"),
							total: Ue.length,
							pagination: {
								pageIndex: We.page - 1,
								pageSize: O
							},
							onChange: (e) => {
								D(e.pageIndex + 1), k(e.pageSize);
							}
						}) : null,
						B && h === "pending" ? /* @__PURE__ */ (0, $.jsx)(yt, {
							locked: V,
							openItem: o,
							toast: u
						}) : null
					]
				})]
			})
		]
	}) });
}
export { Gt as ReviewPage };

//# debugId=6c5096a2-9b42-4019-94a6-ffcdec1e1288