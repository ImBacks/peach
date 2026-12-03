(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "05a9c858-deb2-4a78-84b9-539f82dbfc09", e._sentryDebugIdIdentifier = "sentry-dbid-05a9c858-deb2-4a78-84b9-539f82dbfc09");
	} catch {}
})();
import { $d1116acdf220c2da$export$35a3bebf7ef2d934 as e, $ea3928288112382f$export$439d29a4e110a164 as t, $fe21c36db05242bb$export$d7b12c4107be0d61 as n, Button as r, ButtonLink as i, Checkbox as a, CheckboxGlyph as o, Chip as s, CollapseChevron as c, CollapseRegion as l, DEFAULT_CATEGORY as u, DataTable as d, DataTableFooter as f, ENTITY_REVIEW_KINDS as ee, Ea as p, EmptyState as te, ExternalLink as ne, FIELDSET_FOOT as m, FilterGlassRows as re, FilterSearch as h, InputBase as g, LEGACY_AVATAR_IMG as _, LinkButton as v, Note as y, OpenDetailsIcon as ie, REVIEW_CATEGORIES as ae, REVIEW_DECISION_LABELS as b, REVIEW_KEY as x, REVIEW_LABELS as S, REVIEW_QUEUES as C, REVIEW_QUEUE_LABELS as w, RadioDot as T, RadioGroup as E, Select as D, SelectItem as O, SelectItemsIcon as oe, SelectionActions as k, SelectionDock as A, SortableBoardTabs as se, TextField as j, Tooltip as ce, TooltipTrigger as le, Wt as ue, Xf as M, Yt as de, __toESM as N, apiGet as P, apiSend as F, avatarInner as fe, b1 as pe, busyProps as I, canApprove as me, cardClass as L, codedText as R, commonReviewSources as he, composingKey as ge, currentReviewRow as _e, cx as ve, decisionPayload as ye, decisionReceipt as be, defaultChoice as xe, enterPageSelection as Se, errorMessage as z, exitPageSelection as B, fetchReview as Ce, filterReviewRows as we, gB as V, groupReviewRows as Te, isReviewCategory as Ee, joinList as H, localTime as De, m7 as Oe, mirrorText as ke, pendingGenres as Ae, queryClient as je, quoted as Me, recordGenre as Ne, reloadReview as Pe, require_jsx_runtime as U, require_react as Fe, reviewGroupingOptions as Ie, reviewQueueData as Le, reviewQueueOf as Re, reviewWindow as ze, rowEvidence as W, rowFieldName as Be, rowSelectionOperation as Ve, rowSubject as He, rowTags as Ue, rowTitle as We, s7 as Ge, selectReviewRange as Ke, serverLabel as qe, serverLabelList as G, settleReviewRows as Je, submitDecision as Ye, t as K, useMutation as Xe, useNavigationOrder as Ze, useOverlayScrollbar as Qe, usePageSelection as $e, useQuery as et, useRectangleSelection as tt, useViewGlide as nt, useWorkContextMenu as q } from "./peach-app.js";
import { Page as rt } from "./peach-app.page-QAncjzM1.js";
import { ComparisonText as J } from "./peach-app.comparison-text-CyF--PA8.js";
// src/react/review/auto-landings.ts
var Y = /* @__PURE__ */ N(Fe(), 1), it = "/api/review/auto-landings", at = "/api/review/auto-landings/revert", ot = ["review", "auto-landings"], X = (e) => qe(e.field_code ?? "", e.field), st = (e) => qe(e.label_code ?? "", e.label), Z = (e) => P(it, e), ct = (e) => P(`${it}?items=${encodeURIComponent(e.join("\n"))}`), lt = (e, t) => F(at, {
	items: e,
	token: t
}), ut = (e) => e.at === null ? "" : De((/* @__PURE__ */ new Date(e.at * 1e3)).toISOString()), Q = (e) => e.code || e.name || (e.asset_id ? `#${e.asset_id}` : K("manage:autoLandings.unknownVideo")), dt = (e) => e ? Me(e) : K("manage:autoLandings.emptyValue"), ft = (e) => e.tags.length ? H(e.tags) : e.value, pt = (e) => e.tags.length ? K("manage:autoLandings.existingTagsKept") : K("manage:autoLandings.previousValue", { value: e.previous.length ? H(e.previous.map(dt)) : K("manage:autoLandings.emptyValue") });
function mt(e) {
	return [
		...e.restores.map((e) => K("manage:autoLandings.previewRestore", {
			video: Q(e),
			field: X(e),
			current: dt(e.current),
			previous: dt(e.previous)
		})),
		...e.tags.map((e) => K("manage:autoLandings.previewRemoveTag", {
			video: Q(e),
			tag: e.tag
		})),
		...e.changed.map((e) => e.gone ? K("manage:autoLandings.previewGone", {
			video: Q(e),
			field: X(e)
		}) : K("manage:autoLandings.previewEdited", {
			video: Q(e),
			field: X(e)
		}))
	];
}
function ht(e) {
	let t = [e.restores.length ? K("manage:autoLandings.previewRestoreCount", { count: e.restores.length }) : "", e.tags.length ? K("manage:autoLandings.previewRemoveTags", { count: e.tags.length }) : ""].filter(Boolean);
	return [
		t.length ? K("manage:autoLandings.previewRevert", {
			count: e.decisions,
			details: t.join(K("shell:format.clauseSeparator"))
		}) : K("manage:autoLandings.previewRevertNothing", { count: e.decisions }),
		e.changed.length ? K("manage:autoLandings.previewUnchanged", { count: e.changed.length }) : "",
		K("manage:autoLandings.revertBackupNote")
	].filter(Boolean).join(K("shell:format.sentenceGap"));
}
function gt(e) {
	let t = [e.restored ? K("manage:autoLandings.resultRestoreCount", { count: e.restored }) : "", e.removed_tags ? K("manage:autoLandings.resultRemovedTags", { count: e.removed_tags }) : ""].filter(Boolean);
	return t.length ? K("manage:autoLandings.resultSummaryDetails", {
		count: e.decisions,
		details: t.join(K("shell:format.clauseSeparator"))
	}) : K("manage:autoLandings.resultSummary", { count: e.decisions });
}
// src/react/review/auto-landings-card.tsx
var $ = U(), _t = K("manage:autoLandings.description");
function vt({ item: e, openItem: n }) {
	let r = e.asset_id && !e.gone ? () => n(e.asset_id) : void 0;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			disabled: !r,
			onClick: r,
			className: "flex aspect-card-cover w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-default",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: K("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: K("manage:autoLandings.openVideo", { name: Q(e) }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: [Q(e), e.assets > 1 ? /* @__PURE__ */ (0, $.jsx)("small", {
					className: "ml-1 text-caption-1-regular text-text-secondary",
					children: K("manage:autoLandings.fileCount", { count: e.assets })
				}) : null]
			}), /* @__PURE__ */ (0, $.jsx)("small", {
				title: e.name,
				className: "truncate text-caption-1-regular text-text-secondary",
				children: e.gone ? K("manage:autoLandings.videoGone") : e.name
			})]
		})]
	});
}
function yt({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			title: ft(e),
			className: "truncate text-body-regular text-text-primary",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-text-secondary",
				children: K("shell:format.labelPrefix", { label: X(e) })
			}), ft(e)]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			title: pt(e),
			className: "truncate text-caption-1-regular text-text-secondary",
			children: pt(e)
		})]
	});
}
function bt({ locked: e, openItem: t, toast: n }) {
	let [r, i] = (0, Y.useState)([]), [a, o] = (0, Y.useState)(null), s = et({
		queryKey: ot,
		queryFn: ({ signal: e }) => Z(e)
	}), c = s.data?.items ?? [], l = (e) => {
		let t = null, n = null;
		return {
			key: "revert",
			label: K("manage:autoLandings.revertSelected", { count: e }),
			reversal: "irreversible",
			confirm: async (e) => (t = await ct(e.map((e) => e.item_key)), {
				title: K("manage:autoLandings.revertTitle"),
				body: ht(t),
				items: mt(t),
				confirmLabel: K("manage:shared.revert")
			}),
			run: async () => {
				n = await lt(t.items, t.token), o(n), je.invalidateQueries({ queryKey: x });
			},
			receipt: () => n ? gt(n) : ""
		};
	}, u = {
		receipt: n,
		failure: (e) => n(z(e))
	};
	if (!c.length && !a && !s.isError) return null;
	let f = [
		{
			id: "work",
			label: K("manage:shared.video"),
			width: 300,
			min: 240,
			value: (e) => Q(e),
			render: (e) => /* @__PURE__ */ (0, $.jsx)(vt, {
				item: e,
				openItem: t
			})
		},
		{
			id: "written",
			label: K("manage:autoLandings.columnWritten"),
			width: 320,
			min: 220,
			value: (e) => `${X(e)}${ft(e)}`,
			filter: { values: X },
			render: (e) => /* @__PURE__ */ (0, $.jsx)(yt, { item: e })
		},
		{
			id: "rule",
			label: K("manage:autoLandings.columnRule"),
			width: 142,
			min: 100,
			value: st,
			filter: { values: st },
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: st(e),
				className: "block truncate text-body-2-regular text-text-secondary",
				children: st(e)
			})
		},
		{
			id: "at",
			label: K("manage:autoLandings.columnTime"),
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
				children: ut(e) || K("manage:autoLandings.timeUnknown")
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-labelledby": "auto-landings-title",
		className: "flex flex-col gap-4",
		children: [a ? /* @__PURE__ */ (0, $.jsxs)(y, {
			tone: "success",
			title: gt(a),
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular",
				children: K("manage:autoLandings.backupDone", { path: a.backup })
			}), a.changed.length ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-2-regular",
				children: [K("manage:autoLandings.leftUnchanged", { count: a.changed.length }), a.changed.map((e) => e.gone ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-text-secondary",
					children: K("manage:autoLandings.deletedAsset", { id: e.asset_id })
				}, `${e.asset_id}:${e.field}`) : /* @__PURE__ */ (0, $.jsx)(v, {
					size: "small",
					onClick: () => t(e.asset_id),
					children: Q(e)
				}, `${e.asset_id}:${e.field}`))]
			}) : null]
		}) : null, s.isError ? /* @__PURE__ */ (0, $.jsx)(y, {
			tone: "error",
			title: K("manage:autoLandings.loadFailed"),
			children: z(s.error)
		}) : c.length ? /* @__PURE__ */ (0, $.jsx)(d, {
			preferenceId: "auto-landings",
			label: K("manage:autoLandings.title"),
			items: c,
			columns: f,
			title: K("manage:autoLandings.title"),
			titleId: "auto-landings-title",
			unit: K("manage:autoLandings.unit"),
			description: _t,
			searchText: (e) => [
				Q(e),
				X(e),
				ft(e),
				st(e)
			].join(" "),
			rowId: (e) => e.item_key,
			rowLabel: (e) => `${Q(e)} ${X(e)}`,
			selected: r,
			onSelected: i,
			contextOperations: ({ asset_id: e, gone: n }) => e && !n ? [{
				id: "open",
				label: K("catalog:mediaActions.open"),
				icon: ie,
				run: () => t(e)
			}] : [],
			actions: (t, n) => [{
				action: l(t.length),
				items: t,
				host: u,
				disabled: e,
				done: n,
				rowAction: {
					label: K("manage:shared.revert"),
					icon: pe
				}
			}]
		}) : null]
	});
}
// src/react/review/bulk-toolbar.tsx
function xt(e) {
	let { groupOptions: t, groupBy: n, onGroupBy: i, groups: a, filter: o, onFilter: s, pageKeys: c, allKeys: l = c, selected: u, onSelected: d, selectedRows: f, metadata: ee, busy: p, feedback: te, onUnifySource: ne, actions: m, queueView: g = "pending", queueCounts: _, onQueueChange: v, locked: y, fields: ie, fieldFilter: ae, onFieldFilter: b, search: x = "", onSearch: S } = e, T = c.length > 0 || !!S && !!x, E = c.filter((e) => u.has(e)), k = E.length > 0 && E.length === c.length, se = l.length > c.length && l.every((e) => u.has(e)), j = he(f), ce = ee && f.some((e) => (e.candidates?.length || 0) > 1), le = j.length ? K("manage:reviewToolbar.sourceForAll") : K("manage:reviewToolbar.noCommonSource"), ue = (0, Y.useRef)(null), M = (0, Y.useRef)(null), de = (0, Y.useRef)(null), [N, P] = (0, Y.useState)(!1), F = nt(ue, M, "[data-entity-state][aria-pressed=\"true\"]", g);
	return (0, Y.useLayoutEffect)(() => {
		let e = M.current, t = de.current, n = e?.parentElement, r = e?.closest("[data-review-filter]");
		if (!e || !t || !n || !r) return;
		let i = () => P(t.offsetHeight > 0 && Math.abs(n.getBoundingClientRect().top - t.getBoundingClientRect().top) < 1), a = new ResizeObserver(i);
		for (let n of [
			r,
			e,
			t
		]) a.observe(n);
		return i(), () => a.disconnect();
	}, []), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(re, {
		label: K("manage:reviewToolbar.filters"),
		topLabel: K("manage:reviewToolbar.processingStatus"),
		attrs: { "data-review-filter": "" },
		className: "mb-0 flex-row flex-wrap",
		topClassName: "max-w-full flex-none",
		bottomClassName: T ? "min-h-12 max-w-full flex-none [&>*]:shrink-0" : "hidden",
		bottomRef: de,
		panes: /* @__PURE__ */ (0, $.jsx)("span", {
			ref: ue,
			"data-view-glide": "",
			"aria-hidden": "true"
		}),
		top: /* @__PURE__ */ (0, $.jsxs)("div", {
			ref: M,
			role: "group",
			"aria-label": K("manage:reviewToolbar.reviewStatus"),
			"data-entity-states": "",
			onPointerLeave: F.leave,
			children: [C.map((e) => /* @__PURE__ */ (0, $.jsxs)("button", {
				type: "button",
				"data-entity-state": e,
				"data-entity-press": "",
				disabled: p,
				"aria-pressed": g === e,
				onPointerEnter: F.hover,
				onClick: () => {
					e !== g && v(e);
				},
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `review.queue.${e}`,
						children: w[e]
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
				className: N ? void 0 : "invisible"
			})]
		}),
		bottom: T ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [S ? /* @__PURE__ */ (0, $.jsx)(h, {
			compact: !0,
			label: K("manage:reviewPage.search"),
			value: x,
			onQuery: S
		}) : null, c.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			ee && ie.length ? /* @__PURE__ */ (0, $.jsxs)(D, {
				"aria-label": K("manage:reviewToolbar.filterField"),
				size: "sm",
				prefix: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "review.filter.field",
					className: "pointer-events-auto",
					children: K("manage:reviewToolbar.field")
				}),
				selectedKey: ae || "*",
				isDisabled: p,
				onSelectionChange: (e) => {
					e !== null && b(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(O, {
					id: "*",
					children: K("manage:shared.all")
				}), ie.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(D, {
				"aria-label": K("manage:reviewToolbar.groupBy"),
				size: "sm",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(String(e));
				},
				children: t.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e,
					children: t
				}, e))
			}),
			a.length > 1 ? /* @__PURE__ */ (0, $.jsxs)(D, {
				"aria-label": K(n === "field" ? "manage:reviewToolbar.filterFieldGroup" : "manage:reviewToolbar.filterGroup"),
				size: "sm",
				prefix: K("manage:reviewToolbar.group"),
				selectedKey: o || "*",
				onSelectionChange: (e) => {
					e !== null && s(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(O, {
					id: "*",
					children: K("manage:shared.all")
				}), a.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			y ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: oe,
				"aria-pressed": k,
				disabled: p,
				onClick: () => {
					let e = new Set(u);
					for (let t of c) k ? e.delete(t) : e.add(t);
					d(e);
				},
				children: K(k ? "manage:reviewToolbar.clearSelection" : o ? "manage:reviewToolbar.selectGroup" : "manage:reviewToolbar.selectPage")
			}),
			y || l.length <= c.length || se ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: p,
				onClick: () => d(/* @__PURE__ */ new Set([...u, ...l])),
				children: K("manage:reviewToolbar.selectAll", { count: l.length })
			})
		] }) : null] }) : null
	}), /* @__PURE__ */ (0, $.jsxs)(A, {
		label: K("manage:reviewToolbar.selectedDock"),
		visible: !y && u.size > 0,
		count: K("manage:reviewToolbar.selectedCount", { count: u.size }),
		actions: m,
		leading: ce && g !== "ignored" ? /* @__PURE__ */ (0, $.jsxs)(D, {
			"aria-label": K("manage:reviewToolbar.sourceForAll"),
			size: "sm",
			selectedKey: "",
			isDisabled: p || !j.length,
			onSelectionChange: (e) => {
				e !== null && e !== "" && ne(String(e));
			},
			children: [/* @__PURE__ */ (0, $.jsx)(O, {
				id: "",
				children: le
			}), j.map((e) => /* @__PURE__ */ (0, $.jsx)(O, {
				id: e,
				children: e
			}, e))]
		}) : null,
		children: [/* @__PURE__ */ (0, $.jsx)(r, {
			variant: "ghost",
			size: "small",
			disabled: p,
			onClick: B,
			children: K("manage:reviewToolbar.deselect")
		}), te ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "status",
			className: "w-full text-body-2-regular text-text-secondary",
			children: te
		}) : null]
	})] });
}
// src/react/boardui/components/base/radio/radio-card.tsx
function St({ className: e, title: t, description: r, ref: i, ...a }) {
	return /* @__PURE__ */ (0, $.jsx)(n, {
		ref: i,
		...a,
		className: (t) => ve("group flex w-full items-center justify-between gap-3 rounded-2lg border border-border-button-default py-3 pe-5 ps-4 select-none", "transition-colors duration-150 ease", t.isHovered && !t.isDisabled ? "bg-background-primary-hover" : "bg-background-primary-default", t.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", typeof e == "function" ? e(t) : e),
		children: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: t
			}), r != null && /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-regular text-text-secondary",
				children: r
			})]
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "flex shrink-0 items-center py-1",
			children: /* @__PURE__ */ (0, $.jsx)(T, {
				size: "md",
				selected: e.isSelected,
				focusVisible: e.isFocusVisible
			})
		})] })
	});
}
// src/react/review/candidate-form.tsx
var Ct = {
	title: K("manage:shared.title"),
	original_title: K("manage:reviewCandidate.originalTitle"),
	runtime: K("manage:reviewCandidate.sourceRuntime"),
	director: K("manage:reviewCandidate.director"),
	label: "Label",
	poster_url: K("manage:reviewCandidate.poster"),
	cover_url: K("manage:shared.cover"),
	screenshot_urls: K("manage:reviewCandidate.screenshots"),
	trailer_url: K("manage:reviewCandidate.trailer")
}, wt = "reviewgenretags";
function Tt({ tags: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("datalist", {
		id: wt,
		children: e.map((e) => /* @__PURE__ */ (0, $.jsx)("option", { value: e }, e))
	}) : null;
}
function Et({ candidate: e, row: t }) {
	let [n, i] = (0, Y.useState)(!1), a = (0, Y.useId)(), o = Object.entries(e.catalog_evidence || {}).filter(([, e]) => e && e.display_value);
	return o.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, $.jsxs)(r, {
			variant: "secondary",
			size: "small",
			leadingIcon: c,
			"aria-expanded": n,
			"aria-controls": a,
			"aria-label": K(n ? "manage:reviewCandidate.collapseEvidence" : "manage:reviewCandidate.expandEvidence", { source: e.source || K("manage:reviewCandidate.thisSource") }),
			onClick: () => i(!n),
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "review.card.source_evidence",
				children: K("manage:reviewCandidate.sourceEvidence")
			}), ` · ${o.length}`]
		}), /* @__PURE__ */ (0, $.jsx)(l, {
			id: a,
			open: n,
			children: /* @__PURE__ */ (0, $.jsx)("dl", {
				className: "flex min-w-0 flex-col gap-2 px-3 pt-2 pb-1",
				children: o.map(([n, r]) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-wrap gap-x-2",
					children: [
						/* @__PURE__ */ (0, $.jsx)("dt", {
							className: "text-caption-1-regular text-text-tertiary",
							children: Ct[n] || n
						}),
						/* @__PURE__ */ (0, $.jsx)("dd", {
							className: "min-w-0 text-body-2-regular break-words text-text-primary",
							children: /* @__PURE__ */ (0, $.jsx)(J, {
								value: R(r, "display_value"),
								reference: n === t.field && t.current_value ? t.current_value : R(t.candidates?.find((t) => t.candidate_key !== e.candidate_key && t.catalog_evidence?.[n]?.display_value)?.catalog_evidence?.[n], "display_value")
							})
						}),
						G(r.warnings, r.warning_codes, r.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("small", {
							className: "w-full text-caption-1-regular text-status-yellow-text",
							children: e
						}, e))
					]
				}, n))
			})
		})]
	}) : null;
}
function Dt(e) {
	let t = e.content_id || e.provider_id;
	return `${e.source || K("manage:reviewQueue.unspecifiedSource")}${e.official ? ` · ${K("manage:reviewCandidate.officialFirst")}` : ""}${t ? ` · ID ${t}` : ""}`;
}
function Ot({ candidate: e, reference: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-2 whitespace-normal wrap-anywhere",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-regular text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)(J, {
				value: e.display_value || "",
				reference: t
			})
		}), G(e.warnings, e.warning_codes, e.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-status-yellow-text",
			children: e
		}, e))]
	});
}
function kt({ row: e, fieldName: t, value: n, onChange: r, locked: i }) {
	let a = e.candidates || [];
	return a.length ? a.length === 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-2 rounded-2lg bg-background-primary-default px-4 py-3",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-medium text-text-primary",
				children: Dt(a[0])
			}), /* @__PURE__ */ (0, $.jsx)(Ot, {
				candidate: a[0],
				reference: e.current_value || void 0
			})]
		}), /* @__PURE__ */ (0, $.jsx)(Et, {
			candidate: a[0],
			row: e
		})]
	}) : /* @__PURE__ */ (0, $.jsx)(E, {
		"aria-label": K("manage:reviewCandidate.sourceFor", { field: t || K("manage:scanFetch.slowWhatMetadata") }),
		value: n,
		isDisabled: i,
		onChange: r,
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: a.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(St, {
					value: t.candidate_key,
					className: "relative items-start",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						title: Dt(t),
						children: Dt(t)
					}),
					description: /* @__PURE__ */ (0, $.jsx)(Ot, {
						candidate: t,
						reference: e.current_value || a.find((e) => e.candidate_key !== t.candidate_key)?.display_value
					})
				}), /* @__PURE__ */ (0, $.jsx)(Et, {
					candidate: t,
					row: e
				})]
			}, t.candidate_key))
		})
	}) : null;
}
function At({ genre: e, tags: t, locked: n, toast: i }) {
	let [a, o] = (0, Y.useState)(""), [s, c] = (0, Y.useState)(""), l = Xe({
		mutationFn: (t) => Ne(e, t),
		onSuccess: async (t, n) => {
			t.ok ? (i(n ? K("manage:reviewCandidate.mapped", {
				genre: e,
				tag: n
			}) : K("manage:reviewCandidate.markedNonContent", { genre: e })), await Pe()) : c(t.error || K("manage:reviewCandidate.mapRejected"));
		},
		onError: (e) => c(z(e))
	}), u = () => {
		let e = a.trim();
		e ? (c(""), l.mutate(e)) : c(K("manage:reviewCandidate.tagRequired"));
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
				"aria-label": K("manage:reviewCandidate.tagFor", { genre: e }),
				value: a,
				onChange: o,
				maxLength: 40,
				isDisabled: n || l.isPending,
				className: "min-w-40 flex-1",
				children: /* @__PURE__ */ (0, $.jsx)(g, {
					size: "small",
					list: t.length ? wt : void 0,
					autoComplete: "off",
					placeholder: K("manage:reviewCandidate.tagPlaceholder"),
					onKeyDown: (e) => {
						e.key !== "Enter" || ge(e.nativeEvent) || (e.preventDefault(), u());
					}
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: u,
				children: K("manage:reviewCandidate.map")
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: () => {
					c(""), l.mutate("");
				},
				children: K("manage:reviewCandidate.notContent")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				className: "w-full",
				children: s
			}) : null
		]
	});
}
function jt({ row: e, tags: t, locked: n, toast: r }) {
	let i = Ae(e);
	return i.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		role: "group",
		"aria-label": K("manage:reviewCandidate.unmappedGenres"),
		className: "flex flex-col gap-2 border-t border-separator-border pt-4",
		children: [/* @__PURE__ */ (0, $.jsx)("h5", {
			className: "text-body-2-medium text-text-secondary",
			children: K("manage:reviewCandidate.unmappedGenresCount", { count: i.length })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			role: "list",
			className: "flex flex-col",
			children: i.map((e, i) => /* @__PURE__ */ (0, $.jsx)("div", {
				role: "listitem",
				className: `py-3 first:pt-0 last:pb-0 ${i ? "border-t border-separator-border" : ""}`,
				children: /* @__PURE__ */ (0, $.jsx)(At, {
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
var Mt = (e = "") => /^https?:\/\//i.test(e) ? e : "", Nt = (e = "") => Mt(e) || (e.startsWith("/") && !e.startsWith("//") ? e : "");
function Pt({ url: e }) {
	let t = Nt(e || "");
	return /* @__PURE__ */ (0, $.jsx)(Ft, { source: t }, t);
}
function Ft({ source: e }) {
	let [t, n] = (0, Y.useState)("idle");
	return (0, Y.useEffect)(() => {
		if (t !== "loading") return;
		let e = setTimeout(() => n("failed"), 3e4);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "relative flex h-review-image items-center justify-center overflow-hidden rounded-surface bg-background-secondary-default",
		children: [t === "loading" ? /* @__PURE__ */ (0, $.jsx)("span", {
			role: "status",
			"aria-busy": "true",
			"aria-label": K("manage:reviewEvidence.loadingImage"),
			"data-skeleton": "",
			className: "absolute inset-0 skeleton-sheen"
		}) : null, e && (t === "loading" || t === "ready") ? /* @__PURE__ */ (0, $.jsx)("img", {
			src: e,
			alt: K("manage:reviewEvidence.candidateImageAlt"),
			referrerPolicy: "no-referrer",
			decoding: "async",
			className: `size-full object-contain ${t === "loading" ? "invisible" : ""}`,
			onLoad: () => n("ready"),
			onError: () => n("failed")
		}) : e ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [t === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: K("manage:reviewEvidence.imageNotFound")
			}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				"aria-label": t === "failed" ? K("manage:reviewEvidence.retryImage") : void 0,
				onClick: () => n("loading"),
				children: K(t === "failed" ? "manage:shared.retryNow" : "manage:reviewEvidence.viewImage")
			})]
		}) : /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-text-secondary",
			children: K("manage:reviewEvidence.imageNotFound")
		})]
	});
}
function It({ asset: e, openItem: n }) {
	let i = e.name || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => n(e.id),
			className: "flex aspect-card-cover w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: K("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: K("manage:reviewEvidence.openOriginalNamed", { name: i }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("b", {
				title: i,
				className: "w-full truncate text-body-medium text-text-primary",
				children: e.code || i || K("manage:reviewEvidence.originalVideo")
			}), /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: ie,
				onClick: () => n(e.id),
				children: K("manage:reviewEvidence.openOriginal")
			})]
		})]
	});
}
function Lt({ kind: e, name: t, works: n, avatar: r, openEntity: i }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			"aria-label": K("manage:reviewEvidence.openCreator", { name: t }),
			onClick: () => i(e, t),
			className: `relative inline-grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring ${_}`,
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
				children: K("manage:reviewEvidence.videoCount", { count: n })
			}) : null]
		})]
	});
}
function Rt({ row: e, openItem: t, openEntity: n, onReveal: a, revealing: o, note: s }) {
	let c = Mt(e.profile_url || ""), l = (e.preview_assets || []).slice(0, 6), u = Math.max(0, Number(e.video_count || e.videos || 0));
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: K("manage:reviewEvidence.pendingPerson", { name: e.babepedia_name || K("manage:reviewEvidence.unlabeled") })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(i, {
					"data-button-link": "",
					variant: "secondary",
					size: "small",
					trailingIcon: ue,
					href: c,
					target: "_blank",
					rel: "noopener noreferrer",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: K("manage:reviewEvidence.sourceProfile")
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
					variant: "secondary",
					size: "small",
					onClick: () => n("creator", e.creator || ""),
					children: K("manage:reviewEvidence.viewAllVideos", { count: u })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(Pt, { url: e.preview_url }),
			l.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: K("manage:reviewEvidence.localSamples")
			}), /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: l.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "min-w-0",
						onClick: () => t(e.id),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							title: e.name,
							className: "block max-w-full truncate",
							children: e.name
						})
					}), /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						"aria-label": K("manage:reviewEvidence.revealNamed", { name: e.name }),
						...I(o === e.id),
						onClick: () => a(e.id),
						children: K("manage:reviewEvidence.fileLocation")
					})]
				}, e.id))
			})] }) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: K("manage:reviewEvidence.noLocalSamples")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				children: s
			}) : null
		]
	});
}
function zt({ assets: e, picked: n, onPicked: r, locked: i }) {
	let [a, s] = (0, Y.useState)(null), c = new Set(n), l = (t, n) => {
		if (i) return;
		let o = new Set(c);
		if (n && a !== null) {
			let [n, r] = [Math.min(a, t), Math.max(a, t)];
			for (let t = n; t <= r; t++) o.add(e[t].id);
		} else {
			let n = e[t].id;
			o.has(n) ? o.delete(n) : o.add(n);
		}
		s(t), r(e.filter((e) => o.has(e.id)).map((e) => e.id));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(k, {
			prefix: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: K("manage:reviewEvidence.selectedOfTotal", {
					count: c.size,
					total: e.length
				})
			}),
			actions: [{
				label: K("manage:shared.selectAll"),
				disabled: i,
				onPress: () => r(e.map((e) => e.id))
			}, {
				label: K("manage:reviewEvidence.clearSelection"),
				disabled: i,
				onPress: () => r([])
			}]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "review-asset-grid gap-1.5",
			children: e.map((e, n) => {
				let r = c.has(e.id);
				return /* @__PURE__ */ (0, $.jsxs)("button", {
					type: "button",
					"aria-pressed": r,
					title: e.name,
					onClick: (e) => l(n, e.shiftKey),
					className: `relative aspect-card-cover cursor-pointer overflow-hidden rounded-surface bg-media-placeholder outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-border-focus-ring ${r ? "opacity-100 ring-2 ring-border-button-active ring-inset" : "opacity-50"}`,
					children: [
						/* @__PURE__ */ (0, $.jsx)("img", {
							src: `/poster?id=${e.id}&c=4`,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						}),
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "absolute top-1 right-1",
							children: /* @__PURE__ */ (0, $.jsx)(o, {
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
						/* @__PURE__ */ (0, $.jsx)(t, { children: K(r ? "manage:reviewEvidence.assetSelected" : "manage:reviewEvidence.assetUnselected", { name: e.name || e.id }) })
					]
				}, e.id);
			})
		})]
	});
}
// src/react/review/review-card.tsx
var Bt = L({
	variant: "filled",
	padding: "none",
	className: "flex flex-col overflow-hidden"
}), Vt = "flex min-h-6 min-w-0 items-center", Ht = 2, Ut = (e) => e === "western_identity" ? "sm:h-review-card-tall" : "sm:h-review-card";
function Wt(t) {
	let { category: n, row: i, choice: o, onChoice: c, selected: l, onSelect: u, locked: d, busy: f, problem: ne, genreTags: re, onDecide: h, handlers: g, queueView: _ = "pending" } = t, v = (0, Y.useRef)(!1), ae = Qe(), x = n === "metadata_fields", S = ee[n] || "", C = String(i.creator || "").trim(), w = !!S && !!C, T = We(n, i), E = Be(n, i), D = He(n, i), O = W(i), oe = Ue(i), k = me(n, i), A = i.comparison_assets || [], se = i.preview_assets || [], j = b[i.decision || ""], ue = A.length > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [A.slice(0, Ht).map((e) => /* @__PURE__ */ (0, $.jsx)(It, {
			asset: e,
			openItem: g.openItem
		}, e.id)), A.length > Ht ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: K("manage:reviewCard.moreComparison", { count: A.length - Ht })
		}) : null]
	}) : w ? /* @__PURE__ */ (0, $.jsx)(Lt, {
		kind: S,
		name: C,
		works: Number(i.video_count || i.videos || 0),
		openEntity: g.openEntity,
		avatar: fe(C, i.entity_id ? {
			id: i.entity_id,
			has_image: !!i.has_image,
			image_version: i.image_version,
			avatar_focus: i.avatar_focus
		} : null, null, S)
	}) : i.asset_id ? /* @__PURE__ */ (0, $.jsx)(It, {
		openItem: g.openItem,
		asset: {
			id: i.asset_id,
			name: i.asset_name,
			code: i.code,
			preview_url: i.asset_preview_url
		}
	}) : null, N = x ? /* @__PURE__ */ (0, $.jsx)(kt, {
		row: i,
		fieldName: E,
		value: o.candidateKey,
		onChange: (e) => c({
			...o,
			candidateKey: e
		}),
		locked: d
	}) : n === "creator_tags" ? se.length ? /* @__PURE__ */ (0, $.jsx)(zt, {
		assets: se,
		picked: o.assets,
		locked: d,
		onPicked: (e) => c({
			...o,
			assets: e
		})
	}) : /* @__PURE__ */ (0, $.jsx)(te, {
		size: "compact",
		icon: p,
		title: K("manage:reviewCard.noFramesTitle"),
		children: i.video_count ? K("manage:reviewCard.noFramesBody", { count: i.video_count }) : K("manage:reviewCard.noFramesBodyUncounted")
	}) : n === "fc2_similarity" ? null : n === "western_identity" ? /* @__PURE__ */ (0, $.jsx)(Rt, {
		row: i,
		openItem: g.openItem,
		openEntity: g.openEntity,
		onReveal: g.onReveal,
		revealing: g.revealing,
		note: g.revealNote
	}) : /* @__PURE__ */ (0, $.jsx)(Pt, { url: i.preview_url }), P = w ? ue : E ? /* @__PURE__ */ (0, $.jsxs)("h4", {
		className: ve(Vt, "flex-wrap gap-2"),
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			title: E,
			className: "flex max-w-full min-w-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, $.jsx)(s, {
				variant: "caption",
				color: "neutral",
				children: E
			})
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			title: D,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: D
		})]
	}) : /* @__PURE__ */ (0, $.jsx)("h4", {
		className: Vt,
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			title: T,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: T
		})
	}), F = q(), L = [];
	if (A.length <= 1) {
		if (w) L.push({
			id: "entity",
			label: C,
			icon: M,
			run: () => g.openEntity(S, C)
		});
		else if (i.asset_id) {
			let e = i.asset_id;
			L.push({
				id: "open",
				label: K("catalog:mediaActions.open"),
				icon: ie,
				run: () => g.openItem(e)
			});
		}
	}
	d || (L.push(Ve(l, () => u(!1, !l))), _ !== "ignored" && L.push({
		id: "approve",
		label: K("manage:reviewDecision.approve"),
		icon: Ge,
		disabled: f || !k,
		run: () => h("approved")
	}), L.push(_ === "pending" ? {
		id: "later",
		label: K("manage:reviewDecision.later"),
		icon: V,
		disabled: f,
		run: () => h("skipped")
	} : {
		id: "restore",
		label: K("manage:reviewDecision.moveToPending"),
		icon: pe,
		disabled: f,
		run: () => h("restore")
	}), _ !== "ignored" && L.push({
		id: "ignore",
		label: K("manage:shared.ignore"),
		icon: de,
		disabled: f,
		run: () => h("rejected")
	}));
	let R = {
		key: i.item_key,
		operations: L
	};
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": T,
		"data-review-key": i.item_key,
		"data-rectangle-key": i.item_key,
		tabIndex: -1,
		className: ve(Bt, Ut(n)),
		onContextMenu: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || F.onContextMenu(e, R);
		},
		onKeyDown: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || F.onKeyDown(e, R);
		},
		children: [
			F.menu,
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex min-w-0 shrink-0 items-center gap-2 border-b border-separator-border px-5 py-4",
				children: [
					d ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: ve(Vt, "shrink-0"),
						onPointerDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						onKeyDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						children: /* @__PURE__ */ (0, $.jsx)(a, {
							isSelected: l,
							"aria-label": K("manage:reviewCard.selectItem", { title: T }),
							onChange: (e) => u(v.current, e)
						})
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 flex-1",
						children: P
					}),
					j ? /* @__PURE__ */ (0, $.jsx)(s, {
						variant: "caption",
						color: "neutral",
						children: j
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "relative mx-5 flex min-w-0 min-h-0 flex-1 flex-col",
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: ae,
					className: "flex min-w-0 min-h-0 flex-1 flex-col gap-4 py-4 sm:overflow-y-auto",
					children: [
						i.source_name ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: K("manage:reviewCard.sourceSpelling", { name: i.source_name })
						}) : null,
						!w && (i.board || i.assets) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: K("manage:reviewCard.comparisonFiles", { count: Number(i.video_count || i.assets || 0) })
						}) : null,
						!w && ue ? ue : null,
						x && (O || i.current_value !== void 0) ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "region",
							"aria-label": K("manage:reviewCard.currentInfo"),
							className: "flex min-w-0 flex-col gap-1 border-b border-separator-border pb-4",
							children: [
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h5", {
										"data-copy-key": "review.card.current_value",
										className: "text-caption-1-medium text-text-secondary",
										children: K("manage:reviewCard.currentValue")
									}), i.current_owner?.startsWith("user:") || i.current_owner?.startsWith("review:") ? /* @__PURE__ */ (0, $.jsx)(s, {
										variant: "caption",
										color: "neutral",
										children: K("manage:reviewCard.manuallyConfirmed")
									}) : null]
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-primary wrap-anywhere",
									children: i.current_value === void 0 ? O : i.current_value ? /* @__PURE__ */ (0, $.jsx)(J, {
										value: i.current_value,
										reference: (i.candidates?.find((e) => e.candidate_key === o.candidateKey) || i.candidates?.[0])?.display_value
									}) : K("manage:reviewCard.noMetadata")
								}),
								i.videos === void 0 ? null : /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-caption-1-regular text-text-secondary",
									children: K(i.asset_path ? "manage:reviewCard.matchingFiles" : "manage:reviewCard.sameCodeFiles", { count: Number(i.videos) })
								})
							]
						}) : null,
						oe.length || n === "creator_tags" ? /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: oe.length ? oe.map((e) => /* @__PURE__ */ (0, $.jsx)(s, {
								variant: "caption",
								color: "soft",
								children: e
							}, e)) : /* @__PURE__ */ (0, $.jsx)("small", {
								className: "text-body-2-regular text-text-secondary",
								children: K("manage:reviewCard.noPendingTags")
							})
						}) : null,
						x ? /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, $.jsxs)("h5", {
								className: "text-caption-1-medium text-text-secondary",
								children: [/* @__PURE__ */ (0, $.jsx)("span", {
									"data-copy-key": "review.card.candidate_sources",
									children: K("manage:reviewCard.candidateSources")
								}), ` · ${i.candidates?.length || 0}`]
							}), i.current_value || (i.candidates?.length || 0) > 1 ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-copy-key": i.current_value ? "review.card.compare_current" : "review.card.compare_sources",
								className: "text-caption-1-regular text-text-tertiary",
								children: i.current_value ? K("manage:reviewCard.comparedToCurrent") : K("manage:reviewCard.sourceDifferences")
							}) : null]
						}) : null,
						N,
						/* @__PURE__ */ (0, $.jsx)(jt, {
							row: i,
							tags: re,
							locked: d,
							toast: g.toast
						}),
						!x && O ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary wrap-anywhere",
							children: O
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("footer", {
				className: ve(m.stack, "shrink-0"),
				children: [
					_ === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "me-auto",
						disabled: d,
						...I(f),
						onClick: () => h("rejected"),
						children: K("manage:shared.ignore")
					}),
					_ === "pending" ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						size: "small",
						disabled: d,
						...I(f),
						onClick: () => h("skipped"),
						children: K("manage:reviewDecision.later")
					}) : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: _ === "ignored" ? "primary" : "secondary",
						size: "small",
						disabled: d,
						...I(f),
						onClick: () => h("restore"),
						children: K("manage:reviewDecision.moveToPending")
					}),
					_ === "ignored" ? null : k ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						disabled: d,
						...I(f),
						onClick: () => h("approved"),
						children: K("manage:reviewDecision.approve")
					}) : /* @__PURE__ */ (0, $.jsxs)(le, { children: [/* @__PURE__ */ (0, $.jsx)(e, { children: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						"aria-disabled": !0,
						disabled: d,
						children: K("manage:reviewCard.cannotApprove")
					}) }), /* @__PURE__ */ (0, $.jsx)(ce, {
						size: "md",
						children: K("manage:reviewCard.cannotApproveHint")
					})] }),
					ne ? /* @__PURE__ */ (0, $.jsx)(y, {
						tone: "error",
						className: "w-full",
						children: ne
					}) : null
				]
			})
		]
	});
}
// src/react/review/review-page.tsx
var Gt = "flex cursor-pointer items-center justify-between gap-2";
function Kt(e) {
	let t = Ze("review").keys.filter(Ee), [n, i] = (0, Y.useState)(() => matchMedia("(max-width:900px)").matches);
	(0, Y.useEffect)(() => {
		let e = matchMedia("(max-width:900px)"), t = () => i(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let { route: a, openItem: o, openEntity: s, revealSource: c, toast: l, readOnly: d, readOnlyMessage: ee, writerUrl: p } = e, [m, re] = (0, Y.useState)(Ee(e.category) ? e.category : u), [h, g] = (0, Y.useState)(() => Re(e.queue)), [_, v] = (0, Y.useState)("candidates"), [ie, b] = (0, Y.useState)(""), [w, T] = (0, Y.useState)(""), [E, D] = (0, Y.useState)(1), [O, oe] = (0, Y.useState)(20), [k, A] = (0, Y.useState)(/* @__PURE__ */ new Set()), j = $e(() => A(/* @__PURE__ */ new Set()));
	(0, Y.useEffect)(() => {
		k.size && Se();
	}, [k]);
	let [ce, le] = (0, Y.useState)(/* @__PURE__ */ new Map()), [ue, M] = (0, Y.useState)(/* @__PURE__ */ new Map()), [de, N] = (0, Y.useState)(""), P = (0, Y.useRef)(null), [F, fe] = (0, Y.useState)(0), [pe, I] = (0, Y.useState)(""), L = (0, Y.useRef)(!0);
	(0, Y.useEffect)(() => () => {
		L.current = !1;
	}, []);
	let R = et({
		queryKey: x,
		queryFn: ({ signal: e }) => Ce(e)
	}), he = R.data || {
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
	}, ge = Le(he, h), ve = R.data ? Object.fromEntries(C.map((e) => [e, ae.reduce((t, n) => t + Number(Le(he, e).counts[n] || 0), 0)])) : void 0, B = ge.sections[m] || [], V = m === "metadata_fields", H = d;
	(0, Y.useEffect)(() => {
		let e = new Set(B.map((e) => e.item_key));
		A((t) => {
			let n = [...t].filter((t) => e.has(t));
			return n.length === t.size ? t : new Set(n);
		}), le((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		}), M((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		});
	}, [B]);
	let [De, Ae] = (0, Y.useState)(""), Me = (0, Y.useMemo)(() => {
		let e = De.toLocaleLowerCase();
		return e ? B.filter((t) => Object.values(t).some((t) => typeof t == "string" && t.toLocaleLowerCase().includes(e))) : B;
	}, [B, De]), Ne = (0, Y.useMemo)(() => V ? Te(Me, "field") : [], [Me, V]), Pe = Ne.some((e) => e.key === w) ? w : "", U = (0, Y.useMemo)(() => V ? we(Me, "field", Pe) : Me, [
		Me,
		V,
		Pe
	]), Fe = (0, Y.useMemo)(() => Ie(U, V), [U, V]), W = Fe.some(([e]) => e === _) ? _ : "candidates", Be = (0, Y.useMemo)(() => Te(U, W), [U, W]), Ve = Be.some((e) => e.key === ie) ? ie : "", He = (0, Y.useMemo)(() => we(U, W, Ve), [
		U,
		W,
		Ve
	]), Ue = (0, Y.useMemo)(() => ze(He, E, O), [
		He,
		E,
		O
	]), We = Ue.rows.map((e) => e.item_key), Ge = new Set(We), qe = Be.map((e) => ({
		...e,
		rows: e.rows.filter((e) => Ge.has(e.item_key))
	})).filter((e) => e.rows.length), G = (0, Y.useRef)(null), Qe = (0, Y.useRef)(null), nt = tt(H ? void 0 : (e, t) => A((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: j,
		items: "[data-review-key]",
		start: ".review-grid"
	});
	(0, Y.useLayoutEffect)(() => {
		let e = Qe.current;
		if (!e || e.card.isConnected || (Qe.current = null, document.activeElement !== document.body)) return;
		let t = [...G.current?.querySelectorAll("[data-review-key]") ?? []];
		(e.following.map((e) => t.find((t) => t.dataset.reviewKey === e)).find(Boolean) ?? t[0] ?? G.current)?.focus();
	});
	let q = (e) => ce.get(e.item_key) || xe(e), J = (0, Y.useMemo)(() => B.filter((e) => k.has(e.item_key)), [B, k]), it = (e) => {
		let t = new Set(e);
		A((e) => new Set([...e].filter((e) => !t.has(e)))), le((e) => new Map([...e].filter(([e]) => !t.has(e)))), M((e) => new Map([...e].filter(([e]) => !t.has(e))));
	}, at = (e, t) => M((n) => new Map(n).set(e, t)), ot = () => {
		Qe.current = null, v("candidates"), b(""), T(""), D(1), A(/* @__PURE__ */ new Set()), le(/* @__PURE__ */ new Map()), M(/* @__PURE__ */ new Map()), N(""), P.current = null;
	}, X = (e) => {
		re(e), ot(), a({
			category: e === "metadata_fields" ? "" : e,
			queue: h === "pending" ? "" : h
		});
	}, st = (e) => {
		g(e), ot(), a({
			category: m === "metadata_fields" ? "" : m,
			queue: e === "pending" ? "" : e
		});
	}, Z = Xe({
		mutationFn: ({ row: e, status: t, category: n }) => Ye(ye(n, _e(n, e), t, q(e))),
		onSuccess: (e, { row: t, status: n, category: r }) => {
			if (!e.ok) {
				at(t.item_key, e.error || K("manage:reviewPage.decisionRejected"));
				return;
			}
			let i = document.activeElement?.closest("[data-review-key]");
			if (i?.dataset.reviewKey === t.item_key && G.current?.contains(i)) {
				let e = [...G.current.querySelectorAll("[data-review-key]")], t = e.indexOf(i), n = [...e.slice(t + 1), ...e.slice(0, t).reverse()].map((e) => e.dataset.reviewKey);
				Qe.current = {
					card: i,
					following: n
				};
			}
			Je(r, [t.item_key], n), it([t.item_key]), l(be(n));
		},
		onError: (e, { row: t }) => at(t.item_key, z(e))
	}), ct = Xe({
		mutationFn: async ({ status: e, category: t, rows: n }) => {
			let r = [], i = [];
			for (let [a, o] of n.entries()) {
				if (!L.current) break;
				N(K("manage:reviewPage.processingProgress", {
					current: a,
					total: n.length
				}));
				try {
					let n = await Ye(ye(t, _e(t, o), e, q(o)));
					if (!n.ok) throw Error(n.error || K("manage:reviewPage.itemNotAccepted"));
					r.push(o.item_key);
				} catch (e) {
					i.push([o.item_key, z(e)]);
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
			Je(t, n, e), it(n), r.forEach(([e, t]) => at(e, t)), N("");
		},
		onError: (e) => {
			N(z(e));
		}
	}), lt = {
		receipt: l,
		failure: (e) => N(z(e))
	}, ut = {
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
				if (e === "approved" && V && n.some((e) => !q(e).candidateKey)) throw Error(K("manage:reviewPage.chooseSourceFirst"));
				return N(""), {
					title: t,
					body: K(`manage:reviewPage.confirm.${e}`, { count: n.length })
				};
			},
			run: async (t) => {
				n = await ct.mutateAsync({
					status: e,
					category: m,
					rows: [...t]
				});
				let { done: r } = n;
				if (e === "approved") return;
				let i = m, a = t.filter((e) => r.includes(e.item_key)), o = e === "restore" ? ut[h] : "restore";
				return async () => {
					for (let e of a) await Ye(ye(i, _e(i, e), o, q(e)));
					await je.invalidateQueries({ queryKey: x });
				};
			},
			receipt: () => K({
				approved: "manage:reviewPage.approvedCount",
				rejected: "manage:reviewPage.ignoredCount",
				skipped: "manage:reviewPage.laterCount",
				restore: "manage:reviewPage.pendingCount"
			}[e], { count: n.done.length }) + (n.failures.length ? K("manage:reviewPage.notCompletedSuffix", { count: n.failures.length }) : "")
		};
	}, dt = J.every((e) => me(m, e)), ft = [
		...h === "ignored" ? [] : [Q("rejected", K("manage:reviewToolbar.ignoreSelected"))],
		h === "pending" ? Q("skipped", K("manage:reviewToolbar.laterSelected")) : Q("restore", K("manage:reviewToolbar.restoreSelected")),
		...h === "ignored" ? [] : [Q("approved", K("manage:reviewToolbar.approveSelected"))]
	].map((e) => ({
		action: e,
		items: J,
		host: lt,
		variant: e.key === "approved" || h === "ignored" && e.key === "restore" ? "primary" : void 0,
		disabled: ct.isPending || Z.isPending || e.key === "approved" && !dt
	})), pt = (e) => {
		le((t) => {
			let n = new Map(t);
			for (let t of J) {
				let r = t.candidates?.find((t) => t.source === e);
				r && n.set(t.item_key, {
					...q(t),
					candidateKey: r.candidate_key
				});
			}
			return n;
		}), N(K("manage:reviewPage.sourceChosen", { source: e }));
	}, mt = async (e) => {
		if (F) return;
		fe(e), I("");
		let t = await c(e);
		L.current && (fe(0), I(t));
	}, ht = ke(he.mirror, ee), gt = he.genre_tags || [], _t = {
		openItem: o,
		openEntity: s,
		onReveal: mt,
		revealing: F,
		revealNote: pe,
		toast: l
	};
	return /* @__PURE__ */ (0, $.jsx)(rt, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 pb-10",
		children: [
			H ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "warning",
				title: K("manage:reviewPage.readOnly"),
				extra: p ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular",
					children: /* @__PURE__ */ (0, $.jsx)(ne, {
						href: p,
						children: K("manage:reviewPage.goToPrimary")
					})
				}) : void 0,
				children: ht
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(Tt, { tags: gt }),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-5 review-split:flex-row review-split:items-start review-split:gap-6",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-section-nav": !0,
					className: "w-full min-w-0 review-split:sticky review-split:top-topbar review-split:w-review-tabs review-split:shrink-0",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						id: "reviewcategories",
						"data-copy-key": "manage.reviewPage.categories",
						children: K("manage:reviewPage.categories")
					}), /* @__PURE__ */ (0, $.jsx)(se, {
						group: "review",
						label: K("manage:reviewPage.categories"),
						value: m,
						onChange: X,
						orientation: n ? "horizontal" : "vertical",
						panelPrefix: "review",
						sectionItems: !0,
						className: "",
						itemClassName: Gt,
						disabled: Z.isPending || ct.isPending,
						tabs: ae.map((e) => {
							let t = Number(ge.counts[e] || 0);
							return {
								value: e,
								label: S[e],
								badge: t ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums text-caption-1-medium text-text-secondary",
									children: t.toLocaleString()
								}) : null
							};
						})
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: G,
					role: "tabpanel",
					id: `review-panel-${m}`,
					"aria-labelledby": `review-tab-${m}`,
					tabIndex: -1,
					className: "flex min-w-0 flex-1 flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, $.jsx)(xt, {
							search: De,
							onSearch: (e) => {
								Ae(e), b(""), D(1);
							},
							queueView: h,
							queueCounts: ve,
							onQueueChange: st,
							locked: H,
							fields: Ne,
							fieldFilter: Pe,
							onFieldFilter: (e) => {
								T(e), b(""), D(1);
							},
							groupOptions: Fe,
							groupBy: W,
							onGroupBy: (e) => {
								v(e), b(""), D(1);
							},
							groups: Be,
							filter: Ve,
							onFilter: (e) => {
								b(e), D(1);
							},
							pageKeys: We,
							allKeys: He.map((e) => e.item_key),
							selected: k,
							onSelected: A,
							selectedRows: J,
							metadata: V,
							busy: ct.isPending || Z.isPending,
							feedback: de,
							onUnifySource: pt,
							actions: ft
						}),
						Ue.rows.length ? /* @__PURE__ */ (0, $.jsx)("div", {
							"data-rectangle-gutter": "",
							...nt,
							className: "flex flex-col gap-5",
							children: qe.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
								"data-rectangle-gap": "",
								className: "flex flex-col gap-3",
								children: [qe.length > 1 || W !== "candidates" ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h3", {
										className: "text-body-medium text-text-primary",
										children: `${e.title} · ${e.rows.length}`
									}), H ? null : /* @__PURE__ */ (0, $.jsx)(r, {
										variant: "ghost",
										size: "small",
										onClick: () => {
											let t = e.rows.map((e) => e.item_key), n = t.every((e) => k.has(e)), r = new Set(k);
											for (let e of t) n ? r.delete(e) : r.add(e);
											A(r);
										},
										children: e.rows.every((e) => k.has(e.item_key)) ? K("manage:reviewPage.clearGroup") : K("manage:reviewPage.selectGroup")
									})]
								}) : null, /* @__PURE__ */ (0, $.jsx)("div", {
									className: "review-grid gap-5",
									children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Wt, {
										category: m,
										row: e,
										queueView: h,
										choice: q(e),
										onChoice: (t) => le((n) => new Map(n).set(e.item_key, t)),
										selected: k.has(e.item_key),
										onSelect: (t, n) => A((r) => {
											let i = new Set(r);
											return P.current = Ke(i, We, P.current, e.item_key, t, n), i;
										}),
										locked: H,
										busy: ct.isPending || Z.isPending && Z.variables?.row.item_key === e.item_key,
										problem: ue.get(e.item_key) || "",
										genreTags: gt,
										onDecide: (t) => {
											Z.isPending || ct.isPending || (M((t) => new Map([...t].filter(([t]) => t !== e.item_key))), Z.mutate({
												row: e,
												status: t,
												category: m
											}));
										},
										handlers: _t
									}, e.item_key))
								})]
							}, e.key))
						}) : R.isError && !R.data ? /* @__PURE__ */ (0, $.jsx)(y, {
							tone: "error",
							title: K("manage:reviewPage.queueLoadFailed"),
							action: /* @__PURE__ */ (0, $.jsx)(r, {
								variant: "secondary",
								size: "small",
								disabled: R.isFetching,
								onClick: () => void R.refetch(),
								children: K("manage:shared.retryNow")
							}),
							children: z(R.error)
						}) : /* @__PURE__ */ (0, $.jsx)(te, {
							icon: Oe,
							title: K({
								pending: "manage:reviewPage.emptyPending",
								later: "manage:reviewPage.emptyLater",
								ignored: "manage:reviewPage.emptyIgnored"
							}[h]),
							actions: ae.some((e) => e !== m && Number(ge.counts[e] || 0) > 0) ? /* @__PURE__ */ (0, $.jsx)(r, {
								size: "small",
								onClick: () => {
									let e = t.find((e) => e !== m && Number(ge.counts[e] || 0) > 0);
									e && X(e);
								},
								children: K("manage:reviewPage.viewOtherCategories")
							}) : void 0,
							children: K(h === "pending" ? "manage:reviewPage.switchCategoryHint" : h === "later" ? "manage:reviewPage.laterKeptHint" : "manage:reviewPage.ignoredKeptHint")
						}),
						He.length ? /* @__PURE__ */ (0, $.jsx)(f, {
							label: K("manage:reviewPage.footerLabel"),
							total: He.length,
							pagination: {
								pageIndex: Ue.page - 1,
								pageSize: O
							},
							onChange: (e) => {
								D(e.pageIndex + 1), oe(e.pageSize);
							}
						}) : null,
						V && h === "pending" ? /* @__PURE__ */ (0, $.jsx)(bt, {
							locked: H,
							openItem: o,
							toast: l
						}) : null
					]
				})]
			})
		]
	}) });
}
export { Kt as ReviewPage };

//# debugId=05a9c858-deb2-4a78-84b9-539f82dbfc09