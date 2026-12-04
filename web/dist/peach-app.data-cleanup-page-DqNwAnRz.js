(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "9f3c5afc-94e1-4da5-a4b0-676643f52b96", e._sentryDebugIdIdentifier = "sentry-dbid-9f3c5afc-94e1-4da5-a4b0-676643f52b96");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, BoardTabs as r, Button as i, ButtonLink as a, CLEANUP_ENTRY as o, CLEANUP_ENTRY_GRID as s, CLEANUP_HASH_REDIRECTS as c, CLEANUP_TOOLS as l, Chip as u, ColumnFilterAvatar as d, CountBadge as f, DIRECTORY_TEMPLATE_ERROR as p, DUPLICATES_KEY as m, DataTable as h, DeleteIcon as g, EmptyState as _, Fieldset as v, FieldsetTitle as y, IDLE_REPAIR as b, IconButton as ee, ImageWithFallback as x, IndexSearch as S, Input as C, JUNK_KEY as w, LEGACY_AVATAR_IMG as T, LINKS_KEY as E, LINK_CHECK_KEY as D, LINK_KINDS as te, LINK_PRUNE_KEY as O, LOC as k, LibraryLabel as A, LibraryProcessingCard as j, M6 as M, MEDIA_REPAIR_KEY as N, MEDIA_REPAIR_URL as P, MEDIA_SOURCES_KEY as F, MEDIA_SOURCE_ICONS as ne, Note as I, ORGANIZE_KEY as L, ORGANIZE_PARAMETER_HINT as re, ORGANIZE_SCOPE_HINT as ie, ORGANIZE_TEXT as R, ORPHAN_RECORDS_KEY as z, ORPHAN_RECORDS_TEXT as ae, PERFORMER_DELETE_KEY as B, PLAIN_STAT_STRIP as oe, PlainStat as se, Progress as ce, QUALITY_GOALS_KEY as le, QueryErrorNote as V, RECORD_LABELS as ue, REPAIR_CARD_TEXT as de, REPAIR_LIBRARIES_KEY as H, RESOURCE_APPLY_KEY as fe, RESOURCE_SCAN_KEY as U, RESOURCE_SYNC_TEXT as pe, REVIEW_COUNTS_KEY as me, SOURCE_LABELS as he, SectionHeading as ge, Select as _e, SelectItem as ve, SiteMark as ye, SourceLabel as be, SourceMark as xe, StatusLabel as Se, TRASH_KEY as Ce, TaskProgress as we, Wt as Te, Yt as Ee, _8 as De, __toESM as Oe, activityKind as ke, apiSend as Ae, applyConfirmText as je, applyLeftovers as Me, applyPlanText as Ne, applyText as Pe, attachOrphan as Fe, baseName as Ie, busyProps as W, candidateText as Le, cardClass as Re, checkLine as ze, cleanupToolSkeletonHtml as Be, codedText as Ve, confirmModal as He, cx as Ue, dZ as We, deletePerformerVideos as Ge, entityDisplayName as Ke, entityFaceImg as qe, entityPath as Je, errorMessage as G, esc as Ye, fetchDeletePerformers as Xe, fetchDeletePlan as Ze, fetchDuplicates as Qe, fetchJunkSummary as $e, fetchLinkCheck as et, fetchLinkPrune as tt, fetchLinkStats as nt, fetchMediaRepair as rt, fetchMediaSources as it, fetchOrganize as at, fetchOrganizeExample as ot, fetchOrphanRecords as st, fetchQualityGoals as ct, fetchRepairLibraries as lt, fetchResourceApply as ut, fetchResourceScan as dt, fetchReviewCounts as ft, fetchTrashSummary as pt, firstGrapheme as mt, fmtSize as ht, hasChanges as gt, hasResourceRoots as _t, hs as vt, jobText as K, junkBreakdown as yt, ks as bt, linkLabel as xt, m7 as St, missingToolText as Ct, organizeOutcome as wt, peachHistory$1 as Tt, pickOrganizeFolder as Et, plainStatClass as Dt, planSummary as Ot, previewOrganize as kt, pruneText as At, purgeCount as jt, purgeOrphan as Mt, queryClient as q, recordsText as Nt, rememberTemplates as Pt, require_jsx_runtime as Ft, require_react as It, reviewSummary as Lt, runBulkAction as Rt, scanLine as zt, serverLabel as Bt, sourceMeta as Vt, spriteGlyph as J, stageText as Ht, startLinkCheck as Ut, startLinkPrune as Wt, startOrganize as Gt, startResourceApply as Kt, startResourceScan as qt, statusLine as Jt, t as Y, useAction as Yt, useBackgroundJob as X, useEntityNames as Xt, useMutation as Zt, useOrderedLibraries as Qt, useQuery as Z, withOrganizeJob as $t, writeClipboardText as en, xm as tn } from "./peach-app.js";
========
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "3b831145-cfd5-48e2-9f71-f2f70c397b55", e._sentryDebugIdIdentifier = "sentry-dbid-3b831145-cfd5-48e2-9f71-f2f70c397b55");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, BoardTabs as r, Button as i, ButtonLink as a, CLEANUP_ENTRY as o, CLEANUP_ENTRY_GRID as s, CLEANUP_HASH_REDIRECTS as c, CLEANUP_TOOLS as l, Chip as u, ColumnFilterAvatar as d, DIRECTORY_TEMPLATE_ERROR as f, DUPLICATES_KEY as p, DataTable as m, DeleteIcon as h, EmptyState as g, Fieldset as _, FieldsetTitle as v, IDLE_REPAIR as y, IconButton as b, ImageWithFallback as x, IndexSearch as S, Input as C, JUNK_KEY as w, LEGACY_AVATAR_IMG as T, LINKS_KEY as ee, LINK_CHECK_KEY as E, LINK_KINDS as D, LINK_PRUNE_KEY as te, LOC as O, LibraryLabel as k, LibraryProcessingCard as A, M6 as ne, MEDIA_REPAIR_KEY as j, MEDIA_REPAIR_URL as M, MEDIA_SOURCES_KEY as N, MEDIA_SOURCE_ICONS as re, Note as P, ORGANIZE_KEY as F, ORGANIZE_PARAMETER_HINT as ie, ORGANIZE_SCOPE_HINT as ae, ORGANIZE_TEXT as I, ORPHAN_RECORDS_KEY as oe, ORPHAN_RECORDS_TEXT as L, PERFORMER_DELETE_KEY as se, Progress as R, QUALITY_GOALS_KEY as ce, QueryErrorNote as z, RECORD_LABELS as le, REPAIR_CARD_TEXT as ue, REPAIR_LIBRARIES_KEY as de, RESOURCE_APPLY_KEY as fe, RESOURCE_SCAN_KEY as pe, RESOURCE_SYNC_TEXT as B, REVIEW_COUNTS_KEY as me, SOURCE_LABELS as V, STAT_STRIP_FIVE as he, SectionHeading as ge, Select as _e, SelectItem as ve, SiteMark as ye, SourceLabel as be, SourceMark as xe, StatButton as Se, StatusLabel as Ce, TRASH_KEY as we, TabCount as Te, TaskProgress as H, Wt as Ee, Yt as De, _8 as Oe, __toESM as ke, activityKind as U, apiSend as Ae, applyConfirmText as je, applyLeftovers as Me, applyPlanText as Ne, applyText as Pe, attachOrphan as Fe, baseName as Ie, busyProps as W, candidateText as Le, cardClass as Re, checkLine as ze, cleanupToolSkeletonHtml as Be, codedText as Ve, confirmModal as He, cx as Ue, dZ as We, deletePerformerVideos as Ge, entityDisplayName as Ke, entityFaceImg as qe, entityPath as Je, errorMessage as G, esc as Ye, fetchDeletePerformers as Xe, fetchDeletePlan as Ze, fetchDuplicates as Qe, fetchJunkSummary as $e, fetchLinkCheck as et, fetchLinkPrune as tt, fetchLinkStats as nt, fetchMediaRepair as rt, fetchMediaSources as it, fetchOrganize as at, fetchOrganizeExample as ot, fetchOrphanRecords as st, fetchQualityGoals as ct, fetchRepairLibraries as lt, fetchResourceApply as ut, fetchResourceScan as dt, fetchReviewCounts as ft, fetchTrashSummary as pt, firstGrapheme as mt, fmtSize as ht, hasChanges as gt, hasResourceRoots as _t, hs as vt, jobText as K, junkBreakdown as yt, ks as bt, linkLabel as xt, m7 as St, missingToolText as Ct, organizeOutcome as wt, peachHistory$1 as Tt, pickOrganizeFolder as Et, planSummary as Dt, previewOrganize as Ot, pruneText as kt, purgeCount as At, purgeOrphan as jt, queryClient as q, recordsText as Mt, rememberTemplates as Nt, require_jsx_runtime as Pt, require_react as Ft, reviewSummary as It, runBulkAction as Lt, scanLine as Rt, serverLabel as zt, sourceMeta as Bt, spriteGlyph as J, stageText as Vt, startLinkCheck as Ht, startLinkPrune as Ut, startOrganize as Wt, startResourceApply as Gt, startResourceScan as Kt, statusLine as qt, t as Y, useAction as Jt, useBackgroundJob as Yt, useEntityNames as Xt, useMutation as Zt, useOrderedLibraries as Qt, useQuery as X, withOrganizeJob as $t, writeClipboardText as en, xm as tn } from "./peach-app.js";
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
import { Page as nn } from "./peach-app.page-QAncjzM1.js";
import { SnapshotStat as Z } from "./peach-app.snapshot-stat-B-zhK0df.js";
import { ErrorExcerpt as rn } from "./peach-app.error-excerpt-Ugft6I5o.js";
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
import { SnapshotStat as an } from "./peach-app.snapshot-stat-BHEm2-Z_.js";
import { FolderSearchIcon as on } from "./peach-app.folder-rows-DnYZvEtf.js";
import { ConnectionStatus as sn } from "./peach-app.connection-status-C8hVIgjG.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Q = /* @__PURE__ */ Oe(It(), 1), $ = Ft(), cn = J("chevron-right");
function ln({ label: e, icon: t, summary: n, detail: r, state: i, attributes: a, onOpen: s }) {
========
import { FolderSearchIcon as an } from "./peach-app.folder-rows-DnYZvEtf.js";
import { ConnectionStatus as on } from "./peach-app.connection-status-C8hVIgjG.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Q = /* @__PURE__ */ ke(Ft(), 1), $ = Pt(), sn = J("chevron-right");
function cn({ label: e, icon: t, summary: n, detail: r, state: i, attributes: a, onOpen: s }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	return /* @__PURE__ */ (0, $.jsxs)("button", {
		type: "button",
		...a,
		className: o.face,
		onClick: s,
		"data-entry-state": i,
		"aria-busy": i === "loading" || void 0,
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: o.icon,
				children: /* @__PURE__ */ (0, $.jsx)(t, {
					"aria-hidden": !0,
					className: "size-5"
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("span", {
				className: o.body,
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: o.title,
						children: e
					}),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					i === "error" ? /* @__PURE__ */ (0, $.jsx)(Se, {
						tone: "error",
						className: "self-start",
						children: n
					}) : /* @__PURE__ */ (0, $.jsx)("span", {
						className: o.summary,
========
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: Ue(o.summary, i === "error" && "text-text-error-primary"),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						children: n
					}),
					r ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: o.detail,
						children: r
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)(sn, {
				"aria-hidden": !0,
				className: o.arrow
			})
		]
	});
}
// src/react/media-repair/media-repair-card.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
var un = (e) => ne[e] || e, dn = (e) => q.setQueryData(N, e);
function fn({ toast: e = () => {} }) {
	let t = X({
		queryKey: N,
		queryFn: ({ signal: e }) => rt(e),
		start: (e) => Ae(P, {
========
var ln = (e) => re[e] || e, un = (e) => q.setQueryData(j, e);
function dn({ toast: e = () => {} }) {
	let t = Yt({
		queryKey: j,
		queryFn: ({ signal: e }) => rt(e),
		start: (e) => Ae(M, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			library: e,
			restart: !0
		}),
		onFinish: (t) => {
			t.status === "complete" && !t.failed && !t.missing_tool && e(t.repaired ? Y("cleanup:mediaRepair.repaired", { count: t.repaired }) : Y("cleanup:mediaRepair.nothingToRepair"));
		}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}), n = Z({
		queryKey: H,
		queryFn: ({ signal: e }) => lt(e)
	}), [r, a] = (0, Q.useState)(""), o = Yt(), s = t.job ?? b, c = Qt(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : r)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
========
	}), n = X({
		queryKey: de,
		queryFn: ({ signal: e }) => lt(e)
	}), [r, a] = (0, Q.useState)(""), o = Jt(), s = t.job ?? y, c = Qt(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : r)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		u && He({
			title: Y("cleanup:mediaRepair.confirmTitle", { name: u.name }),
			body: [Y("cleanup:mediaRepair.body"), ...u.metered ? [Y("cleanup:mediaRepair.meteredWarning")] : []].join(Y("cleanup:shared.sentenceGap")),
			confirmLabel: Y("cleanup:mediaRepair.confirm"),
			onConfirm: async () => {
				await t.start.mutateAsync(u.id);
			}
		});
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}, f = () => void o.run("stop", (e) => Ae(P, { stop: !0 }, "POST", e), dn), p = t.outcome, m = Jt(l ? s : p ?? b), h = o.error || K(p, "error") || (t.query.error ? Y("cleanup:mediaRepair.statusUnavailable") : "");
========
	}, f = () => void o.run("stop", (e) => Ae(M, { stop: !0 }, "POST", e), un), p = t.outcome, m = qt(l ? s : p ?? y), h = o.error || K(p, "error") || (t.query.error ? Y("cleanup:mediaRepair.statusUnavailable") : "");
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsx)(v, {
			layout: "split",
			label: Y("cleanup:tools.mediaRepair"),
			footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(_e, {
				"aria-label": Y("cleanup:mediaRepair.library"),
				prefix: Y("cleanup:mediaRepair.library"),
				className: "w-48",
				selectedKey: u?.id ?? null,
				isDisabled: l || !c.length,
				"aria-busy": n.isPending || void 0,
				onSelectionChange: (e) => {
					e !== null && a(String(e));
				},
				children: c.map((e) => /* @__PURE__ */ (0, $.jsx)(ve, {
					id: e.id,
					textValue: e.name,
					children: /* @__PURE__ */ (0, $.jsx)(A, { library: {
						id: e.id,
						name: e.name,
						icon: ln(e.icon)
					} })
				}, e.id))
			}), l ? /* @__PURE__ */ (0, $.jsx)(i, {
				onClick: f,
				...W(o.busy === "stop"),
				children: Y("cleanup:shared.stop")
			}) : /* @__PURE__ */ (0, $.jsx)(i, {
				onClick: d,
				disabled: !u,
				children: Y("cleanup:mediaRepair.start")
			})] }),
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					/* @__PURE__ */ (0, $.jsx)(y, { children: Y("cleanup:tools.mediaRepair") }),
========
					/* @__PURE__ */ (0, $.jsx)(v, { children: Y("cleanup:tools.mediaRepair") }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: de
					}),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					l && s.total ? /* @__PURE__ */ (0, $.jsx)(ce, {
========
					l && s.total ? /* @__PURE__ */ (0, $.jsx)(R, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						label: Y("cleanup:mediaRepair.progress"),
						value: s.checked,
						max: s.total
					}) : null,
					m ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "status",
						className: "text-caption-1-regular text-text-secondary",
						children: m
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			"aria-live": "polite",
			className: "flex flex-col gap-4 empty:hidden",
			children: [
				p?.status === "complete" && p.missing_tool ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "warning",
					title: Y("cleanup:mediaRepair.missingTool"),
					action: /* @__PURE__ */ (0, $.jsx)(i, {
						variant: "ghost",
						size: "small",
						onClick: t.dismiss,
						children: Y("cleanup:mediaRepair.dismiss")
					}),
					children: Ct(p)
				}) : null,
				n.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
					titleKey: "cleanup:mediaRepair.librariesUnavailable",
					query: n
				}) : null,
				h ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "error",
					children: h
				}) : null
			]
		})]
	});
}
// src/react/data-cleanup/link-check-icon.tsx
function fn({ className: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("svg", {
		"aria-hidden": !0,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: e,
		"data-link-check-icon": "",
		children: [
			/* @__PURE__ */ (0, $.jsx)("path", { d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" }),
			/* @__PURE__ */ (0, $.jsx)("path", { d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" }),
			/* @__PURE__ */ (0, $.jsxs)("g", {
				"data-link-check-rays": "",
				children: [
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M8 2v3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M2 8h3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M16 19v3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M19 16h3" })
				]
			})
		]
	});
}
// src/react/data-cleanup/link-manager.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
var mn = J("rotate-cw"), hn = Y("cleanup:links.goneHint"), gn = Y("cleanup:links.unclearHint"), _n = Y("cleanup:links.pruneHint"), vn = (e) => Number(e || 0).toLocaleString();
function yn({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: u, confirmed: f = !1 }) {
========
var pn = J("rotate-cw"), mn = Y("cleanup:links.goneHint"), hn = Y("cleanup:links.unclearHint"), gn = Y("cleanup:links.pruneHint"), _n = (e) => Number(e || 0).toLocaleString();
function vn({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: u, confirmed: f = !1 }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	if (!t.length) return null;
	let p = [
		{
			id: "entity",
			label: Y("cleanup:links.columnEntry"),
			width: 180,
			min: 128,
			value: (e) => e.entity,
			filter: {
				values: (e) => e.entity,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(d, {
					person: {
						...t.face,
						id: t.entity_id,
						name: e
					},
					kind: t.entity_kind,
					markId: t.entity_kind === "studio" || t.entity_kind === "agency" ? t.id : null
				}) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				className: "flex min-w-24 items-center gap-2 text-text-secondary hover:text-text-primary",
				"data-inline-action": e.entity_id && e.entity_kind ? "" : void 0,
				href: e.entity_id && e.entity_kind ? Je(e.entity_kind, e.entity, e.entity_id) : void 0,
				"data-link-identity": "",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-avatar": "",
					className: `relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-primary ${T}`,
					"aria-hidden": !0,
					dangerouslySetInnerHTML: { __html: `<span>${Ye(mt(e.entity))}</span>` + qe({
						kind: e.entity_kind,
						id: e.entity_id,
						hasImage: e.face?.has_image,
						version: e.face?.image_version,
						focus: e.face?.avatar_focus,
						thumb: !0,
						mark: e.entity_kind === "studio" || e.entity_kind === "agency" ? e.id : null
					}) }
				}), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: e.entity
				})]
			})
		},
		{
			id: "kind",
			label: Y("cleanup:shared.type"),
			width: 128,
			value: (e) => te[e.link_kind] || e.link_kind,
			filter: {
				values: (e) => e.link_kind,
				option: (e) => ({ label: te[e] || e })
			},
			render: (e) => te[e.link_kind] || e.link_kind
		},
		{
			id: "label",
			label: Y("cleanup:links.columnName"),
			min: 128,
			value: (e) => xt(e.label),
			filter: {
				values: (e) => xt(e.label) || new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(ye, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "flex min-w-24 items-center gap-2",
				"data-link-name": "",
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: xt(e.label) || new URL(e.url).hostname
				})
			})
		},
		{
			id: "note",
			label: Y("cleanup:links.columnResult"),
			width: 320,
			min: 192,
			value: (e) => e.note,
			filter: { values: (e) => Bt(e.note_code ?? "", e.note, e.note_params) },
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "min-w-0 w-full",
				"data-link-result": f ? "gone" : "unclear",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, $.jsx)(Se, {
========
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, $.jsx)(Ce, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					tone: f || /^(?:HTTP\s+)?5\d{2}$/.test(e.note.trim()) ? "error" : "warning",
					"data-link-code": "",
					children: e.note.trim()
				}) : /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col items-start gap-1",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					children: [/* @__PURE__ */ (0, $.jsx)(Se, {
========
					children: [/* @__PURE__ */ (0, $.jsx)(Ce, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						tone: f ? "error" : "warning",
						children: Y(f ? "cleanup:links.dead" : "cleanup:links.inconclusive")
					}), /* @__PURE__ */ (0, $.jsx)(rn, {
						text: Bt(e.note_code ?? "", e.note, e.note_params),
						className: "tabular-nums text-text-secondary"
					})]
				}), !f && e.temporary && e.attempts ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-rechecked": "",
					className: "mt-1 block text-body-2-regular text-text-secondary",
					children: Y("cleanup:links.rechecked", { count: e.attempts })
				}) : null]
			})
		},
		{
			id: "url",
			label: Y("cleanup:links.columnUrl"),
			width: 360,
			min: 180,
			value: (e) => e.url,
			filter: {
				values: (e) => new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(ye, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				href: e.url,
				target: "_blank",
				rel: "noopener noreferrer",
				title: e.url,
				"data-link-address": "",
				className: "flex min-w-0 items-center gap-1 text-text-secondary hover:text-text-primary",
				children: [
					/* @__PURE__ */ (0, $.jsx)(ye, { linkId: e.id }),
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-middle-truncate": !0,
						"data-external-link-label": "",
						className: "min-w-0 truncate",
						children: e.url
					}),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					/* @__PURE__ */ (0, $.jsx)(Te, {
========
					/* @__PURE__ */ (0, $.jsx)(Ee, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "min-w-0",
		"data-link-results": f ? "gone" : "unclear",
		children: /* @__PURE__ */ (0, $.jsx)(h, {
			preferenceId: f ? "links-dead" : "links-unreached",
			label: e,
			items: t,
			columns: p,
			rowId: (e) => String(e.id),
			searchText: (e) => [
				e.entity,
				xt(e.label),
				e.url
			].join(" "),
			description: r,
			unit: Y("cleanup:links.unit"),
			footerActions: u,
			rowLabel: (e) => Y("cleanup:links.rowLabel", {
				entity: e.entity,
				link: xt(e.label) || e.url
			}),
			selected: i.map(String),
			onSelected: (e) => a(e.map(Number)),
			contextOperations: (e) => [{
				id: "copy",
				label: Y("cleanup:links.copyLink"),
				icon: n,
				run: () => en(e.url)
			}, ...c ? [{
				id: "retry",
				label: Y("manage:shared.retryNow"),
				icon: We,
				disabled: l,
				run: () => c(e.id)
			}] : []],
			actions: (e) => o?.(e) ?? [],
			controls: () => s
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function bn() {
	let t = Z({
		queryKey: E,
		queryFn: ({ signal: e }) => nt(e)
	}), [n, o] = (0, Q.useState)(null), [s, c] = (0, Q.useState)([]), [l, d] = (0, Q.useState)([]), p = X({
		queryKey: O,
		queryFn: ({ signal: e }) => tt(e),
		start: Wt,
		onFinish: () => {
			q.invalidateQueries({
========
function yn() {
	let t = X({
		queryKey: ee,
		queryFn: ({ signal: e }) => nt(e)
	}), [n, o] = (0, Q.useState)(null), [s, c] = (0, Q.useState)([]), [l, d] = (0, Q.useState)([]), f = Yt({
		queryKey: te,
		queryFn: ({ signal: e }) => tt(e),
		start: Ut,
		onFinish: () => {
			q.invalidateQueries({
				queryKey: ee,
				exact: !0
			}), q.invalidateQueries({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				queryKey: E,
				exact: !0
			}), q.invalidateQueries({
				queryKey: D,
				exact: !0
			});
		}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}), m = X({
		queryKey: D,
		queryFn: ({ signal: e }) => et(e),
		start: Ut,
========
	}), p = Yt({
		queryKey: E,
		queryFn: ({ signal: e }) => et(e),
		start: Ht,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		onStarted: () => {
			p.dismiss(), c([]), d([]);
		}
	}), h = m.job, v = h?.check_id ?? "";
	(0, Q.useEffect)(() => {
		c([]), d([]), o(null);
	}, [v]);
	let y = m.running || m.start.isPending, b = p.running || p.start.isPending, ee = p.running ? p.job : void 0, x = !!m.job && !!p.job, S = h?.status === "complete", C = h?.gone ?? [], w = h?.unclear ?? [], T = n ?? (C.length ? "gone" : "unclear"), k = S ? w : [], A = k.filter((e) => s.includes(e.id)).map((e) => e.id), j = t.data, M = (j?.top_hosts ?? []).slice(0, 3), N = (e) => {
		!x || y || b || e && !e.length || m.start.mutate(e ? {
			retry: e,
			checkId: v
		} : {});
	}, P = (e, t = !1) => ({
		key: t ? "prune-all" : "prune",
		label: e,
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: Y("cleanup:links.deleteDead"),
			danger: !0,
			body: Y("cleanup:links.deleteDeadBody", { count: e.length })
		}),
		run: async (e) => {
			await p.start.mutateAsync({
				checkId: v,
				ids: t ? void 0 : e.map((e) => e.id)
			});
		},
		receipt: () => ""
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}), F = { receipt: () => {} }, ne = () => {
		x && !y && !b && C.length && Rt(P(Y("cleanup:links.deleteDead"), !0), C, F);
	}, L = b || p.start.isError ? null : p.outcome, re = m.start.error ?? p.start.error, ie = null, R = null;
	if (L?.status === "failed") R = /* @__PURE__ */ (0, $.jsx)(I, {
========
	}), N = { receipt: () => {} }, re = () => {
		x && !v && !y && C.length && Lt(M(Y("cleanup:links.deleteDead"), !0), C, N);
	}, F = y || f.start.isError ? null : f.outcome, ie = p.start.error ?? f.start.error, ae = null, I = null;
	if (F?.status === "failed") I = /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		tone: "error",
		title: Y("cleanup:links.pruneIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		children: K(L, "error") || Y("cleanup:links.checkTaskLog")
========
		children: K(F, "error") || Y("cleanup:links.checkTaskLog")
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	});
	else if (L && !C.length && !w.length) R = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "success",
		title: Y("cleanup:links.pruneDone"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		children: At(L)
========
		children: kt(F)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	});
	else if (re) R = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		children: G(re)
	});
	else if (m.query.isError) R = /* @__PURE__ */ (0, $.jsx)(V, {
========
		children: G(ie)
	});
	else if (p.query.isError) I = /* @__PURE__ */ (0, $.jsx)(z, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		titleKey: "cleanup:links.checkStatusFailed",
		query: m.query
	});
	else if (h?.status === "failed") R = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:links.checkFailed"),
		action: /* @__PURE__ */ (0, $.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		children: K(h, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (h && h.status !== "idle") {
		let t = ze(h);
		ie = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [h.status === "running" ? /* @__PURE__ */ (0, $.jsx)(we, {
			embedded: !0,
			kind: ke("link-check"),
			label: t,
			labelContent: h.total ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: Math.min(h.checked || 0, h.total || 0),
			total: h.total
		}) : null, b ? /* @__PURE__ */ (0, $.jsx)(we, {
			embedded: !0,
			kind: ke("link-prune"),
			label: K(ee) || Y("cleanup:links.pruning"),
			value: ee?.checked,
			total: ee?.total
		}) : null] });
		let n = Y("cleanup:links.retrySelected", { count: A.length });
		R = S || C.length || w.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
========
		children: K(m, "error") || Y("cleanup:links.checkTaskLog")
	});
	else if (m && m.status !== "idle") {
		let t = ze(m);
		ae = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [m.status === "running" ? /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("link-check"),
			label: t,
			labelContent: m.total ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: Math.min(m.checked || 0, m.total || 0),
			total: m.total
		}) : null, y ? /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("link-prune"),
			label: K(b) || Y("cleanup:links.pruning"),
			value: b?.checked,
			total: b?.total
		}) : null] });
		let n = Y("cleanup:links.retrySelected", { count: k.length });
		I = S || C.length || w.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			className: "flex min-w-0 flex-col gap-3",
			children: [L?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "success",
				title: Y("cleanup:links.pruneDone"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				children: At(L)
========
				children: kt(F)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			}) : null, C.length || w.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
				/* @__PURE__ */ (0, $.jsx)(r, {
					label: Y("cleanup:links.columnResult"),
					panelPrefix: "link-results",
					className: "self-start max-w-full",
					value: T,
					onChange: o,
					tabs: [{
						value: "gone",
						label: Y("cleanup:links.dead"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						badge: /* @__PURE__ */ (0, $.jsx)(f, {
							className: "ml-1.5",
							value: C.length
						})
					}, {
						value: "unclear",
						label: Y("cleanup:links.unreached"),
						badge: /* @__PURE__ */ (0, $.jsx)(f, {
							className: "ml-1.5",
							value: w.length
						})
========
						badge: /* @__PURE__ */ (0, $.jsx)(Te, { value: C.length })
					}, {
						value: "unclear",
						label: Y("cleanup:links.unreached"),
						badge: /* @__PURE__ */ (0, $.jsx)(Te, { value: w.length })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}]
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					role: "tabpanel",
					id: "link-results-panel-gone",
					"aria-labelledby": "link-results-tab-gone",
					hidden: T !== "gone",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					children: T === "gone" && (C.length ? /* @__PURE__ */ (0, $.jsx)(yn, {
========
					children: T === "gone" && (C.length ? /* @__PURE__ */ (0, $.jsx)(vn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						title: Y("cleanup:links.dead"),
						items: C,
						hint: mn,
						picked: l,
						onPick: d,
						confirmed: !0,
						footer: S && /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "mr-auto min-w-0 text-caption-1-regular text-text-secondary",
							children: gn
						}), /* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
							disabled: !x || y,
							...W(b),
							onClick: ne,
							children: Y("cleanup:links.deleteDeadCount", { count: C.length })
						})] }),
						actions: (e) => [{
							action: P(Y("cleanup:links.deleteSelected", { count: e.length })),
========
							disabled: !x || v,
							...W(y),
							onClick: re,
							children: Y("cleanup:links.deleteDeadCount", { count: C.length })
						})] }),
						actions: (e) => [{
							action: M(Y("cleanup:links.deleteSelected", { count: e.length })),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
							items: e,
							host: F,
							disabled: !x || !S || y || b,
							rowAction: {
								label: Y("cleanup:links.deleteDead"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
								icon: g
========
								icon: h
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
							}
						}]
					}) : /* @__PURE__ */ (0, $.jsx)(_, {
						size: "compact",
						icon: St,
						title: Y("cleanup:links.noDead"),
						children: null
					}))
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					role: "tabpanel",
					id: "link-results-panel-unclear",
					"aria-labelledby": "link-results-tab-unclear",
					hidden: T !== "unclear",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					children: T === "unclear" && (w.length ? /* @__PURE__ */ (0, $.jsx)(yn, {
========
					children: T === "unclear" && (w.length ? /* @__PURE__ */ (0, $.jsx)(vn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						title: Y("cleanup:links.unreached"),
						items: w,
						hint: hn,
						picked: s,
						onPick: c,
						retry: S ? (e) => N([e]) : void 0,
						retrying: !x || y || b,
						footer: k.length > 0 && /* @__PURE__ */ (0, $.jsx)(i, {
							variant: "primary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
							leadingIcon: mn,
							disabled: !x || b,
							...W(y),
							onClick: () => N(k.map((e) => e.id)),
							children: Y("cleanup:links.retryAll", { count: k.length })
========
							leadingIcon: pn,
							disabled: !x || y,
							...W(v),
							onClick: () => j(O.map((e) => e.id)),
							children: Y("cleanup:links.retryAll", { count: O.length })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						}),
						controls: k.length > 0 && /* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
							leadingIcon: mn,
							disabled: !x || b || !A.length,
							...W(y),
							onClick: () => N(A),
========
							leadingIcon: pn,
							disabled: !x || y || !k.length,
							...W(v),
							onClick: () => j(k),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
							children: n
						})
					}) : /* @__PURE__ */ (0, $.jsx)(_, {
						size: "compact",
						icon: St,
						title: Y("cleanup:links.noRetry"),
						children: null
					}))
				})
			] }) : S && !L ? /* @__PURE__ */ (0, $.jsx)(_, {
				size: "compact",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				icon: h.total ? St : tn,
				title: h.total ? Y("cleanup:links.checkClear") : Y("cleanup:links.nothingChecked"),
				children: h.total ? ze(h) : null
========
				icon: m.total ? St : tn,
				title: m.total ? Y("cleanup:links.checkClear") : Y("cleanup:links.nothingChecked"),
				children: m.total ? ze(m) : null
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			}) : null]
		}) : null;
	}
	return !R && h?.status === "idle" && j && (R = /* @__PURE__ */ (0, $.jsx)(_, {
		size: "compact",
		icon: tn,
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		title: j.total ? Y("cleanup:links.notChecked") : Y("cleanup:links.noLinks"),
		children: j.total ? Y("cleanup:links.notCheckedHint") : null
========
		title: A.total ? Y("cleanup:links.notChecked") : Y("cleanup:links.noLinks"),
		children: A.total ? Y("cleanup:links.notCheckedHint") : null
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	})), /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "link-manager",
		"aria-labelledby": "link-manager-title",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("h2", {
					id: "link-manager-title",
					"data-copy-key": "cleanup.tools.links",
					"data-link-page-heading": "",
					children: Y("cleanup:tools.links")
				}), /* @__PURE__ */ (0, $.jsx)(i, {
					"data-link-check": "",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					leadingIcon: pn,
					disabled: !x || b || j?.total === 0,
					...W(y),
					onClick: () => N(),
					children: Y(y ? "cleanup:links.checking" : S ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
				})]
			}),
			p.query.isError && /* @__PURE__ */ (0, $.jsx)(V, {
========
					leadingIcon: fn,
					disabled: !x || y || A?.total === 0,
					...W(v),
					onClick: () => j(),
					children: Y(v ? "cleanup:links.checking" : S ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
				})]
			}),
			f.query.isError && /* @__PURE__ */ (0, $.jsx)(z, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				titleKey: "cleanup:links.pruneStatusFailed",
				query: p.query
			}),
			t.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
				titleKey: "cleanup:links.statsLoadFailed",
				query: t
			}) : j && /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-3 md:flex-row",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 md:w-1/4 md:min-w-46 md:shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(Z, {
						icon: tn,
						label: Y("cleanup:links.totalLinks"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						figure: vn(j.total),
						meta: Y("cleanup:links.entitySpread", { count: j.entities })
					})
				}), (Object.keys(j.by_kind).length > 0 || M.length > 0) && /* @__PURE__ */ (0, $.jsxs)("div", {
					className: Re({ className: "flex min-w-0 flex-1 flex-col justify-center gap-3" }),
					children: [Object.keys(j.by_kind).length > 0 && /* @__PURE__ */ (0, $.jsxs)("section", { children: [/* @__PURE__ */ (0, $.jsx)("h3", {
========
						figure: _n(A.total),
						meta: Y("cleanup:links.entitySpread", { count: A.entities })
					})
				}), (Object.keys(A.by_kind).length > 0 || ne.length > 0) && /* @__PURE__ */ (0, $.jsxs)("div", {
					className: Re({ className: "flex min-w-0 flex-1 flex-col justify-center gap-3" }),
					children: [Object.keys(A.by_kind).length > 0 && /* @__PURE__ */ (0, $.jsxs)("section", { children: [/* @__PURE__ */ (0, $.jsx)("h3", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						"data-copy-key": "cleanup.links.types",
						className: "mb-2 text-body-2-medium text-text-secondary",
						children: Y("cleanup:links.types")
					}), /* @__PURE__ */ (0, $.jsx)("ul", {
						"aria-label": Y("cleanup:links.types"),
						className: "flex flex-wrap gap-x-5 gap-y-2",
						children: Object.entries(j.by_kind).map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("li", {
							className: "inline-flex items-center gap-1.5 text-body-2-medium",
							children: [te[e] || e, /* @__PURE__ */ (0, $.jsx)(u, {
								variant: "caption",
								color: "neutral",
								children: _n(t)
							})]
						}, e))
					})] }), M.length > 0 && /* @__PURE__ */ (0, $.jsxs)("section", { children: [/* @__PURE__ */ (0, $.jsx)("h3", {
						"data-copy-key": "cleanup.links.topSites",
						className: "mb-2 text-body-2-medium text-text-secondary",
						children: Y("cleanup:links.topSites")
					}), /* @__PURE__ */ (0, $.jsx)("ul", {
						className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2",
						children: M.map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("li", {
							"data-top-host": "",
							className: "inline-flex min-w-0 max-w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsxs)("a", {
								href: `https://${e}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-w-0 items-center gap-1.5 text-body-2-medium text-text-primary",
								children: [
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
									/* @__PURE__ */ (0, $.jsx)(ye, { linkId: j.top_host_link_ids?.[e] }),
========
									/* @__PURE__ */ (0, $.jsx)(ye, { linkId: A.top_host_link_ids?.[e] }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
									/* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 wrap-anywhere",
										children: e
									}),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
									/* @__PURE__ */ (0, $.jsx)(Te, {
========
									/* @__PURE__ */ (0, $.jsx)(Ee, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
										"aria-hidden": !0,
										className: "size-(--icon-inline) shrink-0"
									})
								]
							}), /* @__PURE__ */ (0, $.jsx)(u, {
								variant: "caption",
								color: "neutral",
								children: /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums",
									children: _n(t)
								})
							})]
						}, e))
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: ie
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-w-0 empty:hidden",
				children: R
			})
		]
	});
}
// src/react/data-cleanup/organize-card.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
var xn = (e, t) => t ? Y("cleanup:organize.applyBodyPath", {
	name: e,
	path: t
}) : Y("cleanup:organize.applyBodyAll", { name: e }), Sn = Y("cleanup:organize.rollbackBody"), Cn = 8;
function wn({ plan: e }) {
========
var bn = (e, t) => t ? Y("cleanup:organize.applyBodyPath", {
	name: e,
	path: t
}) : Y("cleanup:organize.applyBodyAll", { name: e }), xn = Y("cleanup:organize.rollbackBody"), Sn = 8;
function Cn({ plan: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("ol", {
		className: "mt-2 flex min-w-0 flex-col gap-1",
		children: e.rows.slice(0, Sn).map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
			className: "flex min-w-0 items-center gap-2 text-caption-1-regular text-text-secondary",
			children: [
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.current_path,
					className: "min-w-0 truncate",
					children: Ie(e.current_path)
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"aria-hidden": !0,
					children: "→"
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.target_path,
					className: "min-w-0 truncate text-text-primary",
					children: Ie(e.target_path)
				})
			]
		}, e.current_path))
	}), e.truncated || e.rows.length > Sn ? /* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-caption-1-regular text-text-secondary",
		children: Y("cleanup:organize.planTruncated")
	}) : null] });
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Tn({ toast: e, failure: t }) {
	let n = Z({
		queryKey: L,
========
function wn({ toast: e, failure: t }) {
	let n = X({
		queryKey: F,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryFn: ({ signal: e }) => at(e)
	}).data, r = n?.locations ?? [], [a, o] = (0, Q.useState)(""), s = r.some((e) => e.location === a) ? a : r[0]?.location ?? "", c = n?.templates?.[s], [l, u] = (0, Q.useState)(null), d = l?.location === s ? l : {
		location: s,
		file: c?.file ?? "",
		dir: c?.dir ?? ""
	}, f = (e) => {
		u({
			...d,
			...e
		}), M.reset();
	}, [m, h] = (0, Q.useState)({
		location: "",
		path: ""
	}), g = m.location === s ? m.path : "", _ = (0, Q.useRef)({
		location: s,
		path: g
	});
	_.current = {
		location: s,
		path: g
	};
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	let [b, x] = (0, Q.useState)(null), S = (0, Q.useRef)(null), w = (0, Q.useRef)(null), T = (0, Q.useRef)(null), E = Z({
========
	let [x, S] = (0, Q.useState)(null), w = (0, Q.useRef)(null), T = (0, Q.useRef)(null), ee = (0, Q.useRef)(null), E = X({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryKey: [
			"organize-example",
			d.file,
			d.dir
		],
		queryFn: ({ signal: e }) => ot(d.file, d.dir, e),
		enabled: !!n
	}), [D, te] = (0, Q.useState)("file"), O = (0, Q.useRef)(!1), A = (0, Q.useRef)(null);
	(0, Q.useLayoutEffect)(() => {
		let e = A.current;
		if (!e) return;
		A.current = null;
		let t = (e.field === "file" ? S : w).current;
		t?.focus(), t?.setSelectionRange(e.caret, e.caret);
	});
	let j = () => ({
		location: s,
		path: g.trim(),
		file_template: d.file.trim(),
		dir_template: d.dir.trim()
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}), M = Zt({
		mutationFn: kt,
		onError: (e) => {
			let t = /整理路径/.test(G(e)) ? "path" : p.test(G(e)) ? "dir" : "file";
			x(t), (t === "path" ? T : t === "dir" ? w : S).current?.focus();
		}
	}), N = Zt({
========
	}), j = Zt({
		mutationFn: Ot,
		onError: (e) => {
			let t = /整理路径/.test(G(e)) ? "path" : f.test(G(e)) ? "dir" : "file";
			S(t), (t === "path" ? ee : t === "dir" ? T : w).current?.focus();
		}
	}), M = Zt({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		mutationFn: ({ initial: e }) => Et(e),
		onSuccess: (e, t) => {
			e.path && t.location === _.current.location && t.path === _.current.path && (h({
				location: t.location,
				path: e.path
			}), x(null), M.reset(), T.current?.focus());
		}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}), P = X({
		queryKey: L,
		queryFn: ({ signal: e }) => at(e),
		start: Gt,
========
	}), N = Yt({
		queryKey: F,
		queryFn: ({ signal: e }) => at(e),
		start: Wt,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		jobOf: (e) => e,
		withJob: $t,
		onStarted: () => M.reset(),
		onFinish: (n) => {
			if (q.invalidateQueries({
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				queryKey: L,
========
				queryKey: F,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				exact: !0
			}), n.status !== "complete") return;
			let { text: r, failed: i } = wt(n);
			i ? t(Y("cleanup:tools.organize"), Error(Y("cleanup:organize.rowsFailed", { count: i }))) : e(r.replace(/。$/, ""));
		}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}), F = P.running || P.start.isPending, z = P.query.error, ae = JSON.stringify(M.variables) === JSON.stringify(j()), B = ae ? M.data : void 0, oe = Number(B?.counts?.change || 0), se = k[s] || s, ce = (e) => {
		f(e), x(null), M.reset();
	}, le = (e) => {
		let t = (D === "file" ? S : w).current, n = d[D], r = O.current ? t?.selectionStart ?? n.length : n.length, i = O.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		A.current = {
			field: D,
			caret: r + a.length
		}, ce({ [D]: n.slice(0, r) + a + n.slice(i) });
	}, V = () => {
		M.isPending || F || !s || (P.dismiss(), P.start.reset(), x(null), M.mutate(j()));
	}, ue = () => {
		let e = M.variables;
		e && B && oe && He({
			title: Y("cleanup:tools.organize"),
			body: xn(se, e.path),
========
	}), oe = N.running || N.start.isPending, L = N.query.error, se = JSON.stringify(j.variables) === JSON.stringify(ne()), R = se ? j.data : void 0, ce = Number(R?.counts?.change || 0), z = O[s] || s, le = (e) => {
		p(e), S(null), j.reset();
	}, ue = (e) => {
		let t = (D === "file" ? w : T).current, n = d[D], r = k.current ? t?.selectionStart ?? n.length : n.length, i = k.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		A.current = {
			field: D,
			caret: r + a.length
		}, le({ [D]: n.slice(0, r) + a + n.slice(i) });
	}, de = () => {
		j.isPending || oe || !s || (N.dismiss(), N.start.reset(), S(null), j.mutate(ne()));
	}, fe = () => {
		let e = j.variables;
		e && R && ce && He({
			title: Y("cleanup:tools.organize"),
			body: bn(z, e.path),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			confirmLabel: Y("cleanup:tools.organize"),
			onConfirm: async () => {
				await P.start.mutateAsync({
					kind: "apply",
					request: e
				}), Pt({
					...n?.templates ?? {},
					[e.location]: {
						file: e.file_template,
						dir: e.dir_template
					}
				});
			}
		});
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}, de = () => void He({
		title: Y("cleanup:organize.rollbackTitle"),
		body: Sn,
		confirmLabel: Y("cleanup:organize.rollbackConfirm"),
		onConfirm: () => P.start.mutateAsync({ kind: "rollback" })
	}), H = null, fe = !!oe && !F && !P.outcome && !z, U = P.job, pe = P.outcome;
	if (z) H = /* @__PURE__ */ (0, $.jsx)(I, {
========
	}, pe = () => void He({
		title: Y("cleanup:organize.rollbackTitle"),
		body: xn,
		confirmLabel: Y("cleanup:organize.rollbackConfirm"),
		onConfirm: () => N.start.mutateAsync({ kind: "rollback" })
	}), B = null, me = !!ce && !oe && !N.outcome && !L, V = N.job, he = N.outcome;
	if (L) B = /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		tone: "error",
		title: /* @__PURE__ */ (0, $.jsx)("span", {
			"data-copy-key": "cleanup.organize.statusUnavailable",
			children: Y("cleanup:organize.statusUnavailable")
		}),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			size: "small",
			variant: "secondary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			disabled: P.query.isFetching,
			onClick: () => void P.query.refetch(),
			children: Y("cleanup:shared.retry")
		}),
		children: G(z)
	});
	else if (U?.status === "running") {
		let e = K(U) || Ht(U) || Y("cleanup:organize.running");
		H = /* @__PURE__ */ (0, $.jsx)(we, {
			embedded: !0,
			kind: ke("organize", U.stage_code),
========
			disabled: N.query.isFetching,
			onClick: () => void N.query.refetch(),
			children: Y("cleanup:shared.retry")
		}),
		children: G(L)
	});
	else if (V?.status === "running") {
		let e = K(V) || Vt(V) || Y("cleanup:organize.running");
		B = /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("organize", V.stage_code),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			label: e,
			value: Math.min(V.checked || 0, V.total || 0),
			total: V.total
		});
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	} else if (pe?.status === "failed") H = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:organize.incomplete"),
		children: K(pe, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (pe) {
		let { text: e, failed: t } = wt(pe);
		H = /* @__PURE__ */ (0, $.jsx)(I, {
========
	} else if (he?.status === "failed") B = /* @__PURE__ */ (0, $.jsx)(P, {
		tone: "error",
		title: Y("cleanup:organize.incomplete"),
		children: K(he, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (he) {
		let { text: e, failed: t } = wt(he);
		B = /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:organize.result"),
			children: e
		});
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	} else P.start.isError ? H = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:organize.failed"),
		children: G(P.start.error)
	}) : M.isPending ? H = /* @__PURE__ */ (0, $.jsx)(we, {
		embedded: !0,
		kind: ke("organize", "organize.checkingPlan"),
		label: Y("cleanup:organize.checkingPlan")
	}) : M.isError && ae ? H = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:organize.previewFailed"),
		children: G(M.error)
	}) : B && (H = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(I, {
		tone: "neutral",
		title: Y("cleanup:organize.previewResult"),
		children: Ot(B)
	}), oe ? /* @__PURE__ */ (0, $.jsx)(wn, { plan: B }) : null] }));
	return /* @__PURE__ */ (0, $.jsxs)(v, {
========
	} else N.start.isError ? B = /* @__PURE__ */ (0, $.jsx)(P, {
		tone: "error",
		title: Y("cleanup:organize.failed"),
		children: G(N.start.error)
	}) : j.isPending ? B = /* @__PURE__ */ (0, $.jsx)(H, {
		embedded: !0,
		kind: U("organize", "organize.checkingPlan"),
		label: Y("cleanup:organize.checkingPlan")
	}) : j.isError && se ? B = /* @__PURE__ */ (0, $.jsx)(P, {
		tone: "error",
		title: Y("cleanup:organize.previewFailed"),
		children: G(j.error)
	}) : R && (B = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(P, {
		tone: "neutral",
		title: Y("cleanup:organize.previewResult"),
		children: Dt(R)
	}), ce ? /* @__PURE__ */ (0, $.jsx)(Cn, { plan: R }) : null] }));
	return /* @__PURE__ */ (0, $.jsxs)(_, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		layout: "stack",
		id: "organize",
		labelledBy: "cleanup-organize-title",
		attributes: { "data-cleanup-organize": "" },
		footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			n?.last_batch ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				disabled: !!z,
				...W(F),
				onClick: de,
				children: Y("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(i, {
				variant: fe ? "secondary" : "primary",
				disabled: !r.length || F || !!z,
				...W(M.isPending),
				onClick: V,
========
				disabled: !!L,
				...W(oe),
				onClick: pe,
				children: Y("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(i, {
				variant: me ? "secondary" : "primary",
				disabled: !r.length || oe || !!L,
				...W(j.isPending),
				onClick: de,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				children: Y("cleanup:organize.preview")
			}),
			me ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "primary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				onClick: ue,
========
				onClick: fe,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				children: Y("cleanup:organize.apply")
			}) : null
		] }),
		children: [
			/* @__PURE__ */ (0, $.jsx)(y, {
				id: "cleanup-organize-title",
				gap: "medium",
				children: Y("cleanup:organize.title")
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: R
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "mt-3 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"data-organize-scope": !0,
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [r.length ? /* @__PURE__ */ (0, $.jsx)(_e, {
							"aria-label": Y("cleanup:organize.storageLabel"),
							prefix: Y("cleanup:organize.storagePrefix"),
							className: "w-fit min-w-25",
							selectedKey: s || null,
							onSelectionChange: (e) => {
								e !== null && (o(String(e)), h({
									location: String(e),
									path: ""
								}), x(null), M.reset(), N.reset(), O.current = !1);
							},
							children: r.map((e) => /* @__PURE__ */ (0, $.jsxs)(ve, {
								id: e.location,
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
								textValue: k[e.location] || e.location,
								children: [/* @__PURE__ */ (0, $.jsx)(xe, { mark: ne[e.location] || "database" }), k[e.location] || e.location]
========
								textValue: O[e.location] || e.location,
								children: [/* @__PURE__ */ (0, $.jsx)(xe, { mark: re[e.location] || "database" }), O[e.location] || e.location]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
							}, e.location))
						}) : null, /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex min-w-0 basis-64 flex-1 items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(C, {
								"aria-label": Y("cleanup:organize.pathLabel"),
								className: "min-w-0 flex-1",
								placeholder: Y("cleanup:organize.pathPlaceholder"),
								name: "organize-path",
								autoComplete: "off",
								spellCheck: "false",
								value: g,
								ref: T,
								isInvalid: b === "path",
								onChange: (e) => {
									h({
										location: s,
										path: e
									}), x(null), M.reset(), N.reset();
								}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
							}), /* @__PURE__ */ (0, $.jsx)(ee, {
								icon: on,
								"aria-label": Y("cleanup:organize.choosePath"),
								...W(N.isPending),
								onClick: () => N.mutate({
========
							}), /* @__PURE__ */ (0, $.jsx)(b, {
								icon: an,
								"aria-label": Y("cleanup:organize.choosePath"),
								...W(M.isPending),
								onClick: () => M.mutate({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
									initial: g || r.find((e) => e.location === s)?.roots[0] || "",
									location: s,
									path: g
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: ie
					}),
					N.isError ? /* @__PURE__ */ (0, $.jsxs)(I, {
						tone: "error",
						title: Y("cleanup:organize.pickerFailed"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						children: [G(N.error), Y("cleanup:organize.pickerFallback")]
========
						children: [G(M.error), Y("cleanup:organize.pickerFallback")]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.fileTemplate"),
						placeholder: "{code}[ {title}]",
						value: d.file,
						ref: S,
						spellCheck: "false",
						isInvalid: b === "file",
						onFocus: () => {
							te("file"), O.current = !0;
						},
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						onChange: (e) => ce({ file: e })
========
						onChange: (e) => le({ file: e })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}),
					/* @__PURE__ */ (0, $.jsx)(C, {
						label: Y("cleanup:organize.dirTemplate"),
						placeholder: Y("cleanup:organize.dirTemplatePlaceholder"),
						value: d.dir,
						ref: w,
						spellCheck: "false",
						isInvalid: b === "dir",
						onFocus: () => {
							te("dir"), O.current = !0;
						},
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						onChange: (e) => ce({ dir: e })
========
						onChange: (e) => le({ dir: e })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}),
					n?.presets?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": Y("cleanup:organize.applyPreset"),
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-caption-1-medium text-text-secondary",
							children: Y("cleanup:organize.applyPreset")
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: n.presets.map((e) => {
								let t = Ve(e, "label");
								return /* @__PURE__ */ (0, $.jsx)(i, {
									variant: "secondary",
									size: "small",
									title: e.example || t,
									className: "max-w-full [&>span]:min-w-0 [&>span]:shrink",
									onClick: () => {
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
										ce({
========
										le({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
											file: e.file,
											dir: e.dir
										}), O.current = !1;
									},
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "truncate",
										children: t
									})
								}, e.id || e.label);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)("p", {
						"aria-live": "polite",
						"aria-busy": E.isFetching,
						"data-organize-example": "",
						className: "text-caption-1-regular text-text-secondary",
						children: [Y("cleanup:organize.examplePath"), /* @__PURE__ */ (0, $.jsx)("code", {
							className: "wrap-anywhere",
							children: E.data?.example || E.data?.error || (E.isError ? G(E.error) : Y("cleanup:organize.previewLoading"))
						})]
					}),
					n?.placeholders?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": Y("cleanup:organize.insertParameter"),
						children: [/* @__PURE__ */ (0, $.jsxs)("p", {
							className: "text-caption-1-regular text-text-secondary",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, $.jsx)("strong", {
								className: "text-caption-1-semibold text-text-primary",
								children: Y("cleanup:organize.insertParameter")
							}), Y("cleanup:organize.insertTarget", { target: Y(D === "file" ? "cleanup:organize.fileTemplate" : "cleanup:organize.dirTemplate") })]
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: n.placeholders.map((e) => {
								let t = Bt(`labels.organizeTemplates.placeholder.${e.key}`, e.label);
								return /* @__PURE__ */ (0, $.jsx)(i, {
									variant: "ghost",
									size: "small",
									"aria-label": `${t} {${e.key}}`,
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
									onClick: () => le(e.key),
========
									onClick: () => ue(e.key),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
									children: /* @__PURE__ */ (0, $.jsxs)("span", {
										className: "inline-flex flex-wrap items-center gap-x-1.5",
										children: [/* @__PURE__ */ (0, $.jsx)("code", { children: `{${e.key}}` }), /* @__PURE__ */ (0, $.jsx)("span", {
											className: "text-text-secondary",
											children: t
										})]
									})
								}, e.key);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular leading-4.5 text-text-secondary",
						children: re
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"aria-live": "polite",
				className: "mt-3 flex flex-col gap-2 empty:hidden",
				children: B
			})
		]
	});
}
// src/react/data-cleanup/orphan-records-card.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
var En = J("play"), Dn = Object.fromEntries([
	...ue,
========
var Tn = J("play"), En = Object.fromEntries([
	...le,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	["rating", Y("catalog:shared.rating")],
	["play_count", Y("catalog:catalogList.plays")],
	["last_played", Y("catalog:catalogList.lastWatched")],
	["o_count", Y("catalog:catalogList.climaxCount")]
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
]), On = () => q.invalidateQueries({
	queryKey: z,
	exact: !0
});
function kn(e, t) {
	return He({
		title: Y("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: Nt(e.records) ? Y("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: Nt(e.records)
========
]), Dn = () => q.invalidateQueries({
	queryKey: oe,
	exact: !0
});
function On(e, t) {
	return He({
		title: Y("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: Mt(e.records) ? Y("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: Mt(e.records)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		}) : Y("cleanup:orphans.deleteBody", { name: e.name }),
		confirmLabel: Y("cleanup:orphans.deleteRecord"),
		danger: !0,
		onConfirm: t
	});
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
async function An(e, t) {
	t((await Mt(e.id)).blocked.length ? Y("cleanup:orphans.fileRestored", { name: e.name }) : Y("cleanup:orphans.recordDeleted", { name: e.name })), On();
========
async function kn(e, t) {
	t((await jt(e.id)).blocked.length ? Y("cleanup:orphans.fileRestored", { name: e.name }) : Y("cleanup:orphans.recordDeleted", { name: e.name })), Dn();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
}
function An({ item: e, toast: t }) {
	let [n, r] = (0, Q.useState)(e.candidates[0]?.id ?? null), a = Zt({
		mutationFn: () => Fe(e.id, Number(n)),
		onSuccess: () => {
			let r = e.candidates.find((e) => e.id === n);
			t(Y("cleanup:orphans.attached", {
				name: e.name,
				target: r?.name ?? Y("cleanup:orphans.selectedFile")
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			})), On();
		},
		onError: (e) => t(G(e))
	}), o = Zt({ mutationFn: () => An(e, t) }), s = () => {
		kn(e, () => o.mutateAsync());
========
			})), Dn();
		},
		onError: (e) => t(G(e))
	}), o = Zt({ mutationFn: () => kn(e, t) }), s = () => {
		On(e, () => o.mutateAsync());
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	}, c = a.isPending || o.isPending;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				size: "small",
				...W(c),
				onClick: s,
				children: Y("cleanup:orphans.deleteRecord")
			}),
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(_e, {
				"data-orphan-target": "",
				"aria-label": Y("cleanup:orphans.targetLabel", { name: e.name }),
				prefix: Y("cleanup:orphans.targetPrefix"),
				className: "w-52",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && r(Number(e));
				},
				children: e.candidates.map((e) => /* @__PURE__ */ (0, $.jsx)(ve, {
					id: e.id,
					textValue: Le(e),
					children: Le(e)
				}, e.id))
			}) : null,
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "primary",
				size: "small",
				disabled: n === null,
				...W(c),
				onClick: () => a.mutate(),
				children: Y("cleanup:orphans.moveActivity")
			}) : null
		]
	});
}
function jn({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "relative inline-grid aspect-16/10 w-24 flex-none place-items-center max-cleanup-tight:hidden overflow-hidden rounded-lg border border-separator-border bg-media-placeholder text-text-tertiary",
			children: [/* @__PURE__ */ (0, $.jsx)(Tn, {
				"aria-hidden": !0,
				className: "size-5"
			}), e.has_thumb ? /* @__PURE__ */ (0, $.jsx)(x, {
				src: `/thumb?id=${e.id}&c=4`,
				alt: "",
				loading: "lazy",
				className: "absolute inset-0 size-full object-contain"
			}) : null]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				title: e.name,
				className: "truncate text-body-regular text-text-primary",
				children: e.name
			}), /* @__PURE__ */ (0, $.jsxs)("small", {
				className: "flex min-w-0 items-center gap-1.5 text-caption-1-regular text-text-secondary",
				children: [
					e.code ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "shrink-0",
						children: e.code
					}) : null,
					e.code && e.location ? /* @__PURE__ */ (0, $.jsx)("span", {
						"aria-hidden": "true",
						children: "·"
					}) : null,
					e.location ? /* @__PURE__ */ (0, $.jsx)(be, {
						source: e.location,
						label: k[e.location] || e.location
					}) : null
				]
			})]
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Nn({ toast: e }) {
	let [t, n] = (0, Q.useState)([]), r = Z({
		queryKey: z,
========
function Mn({ toast: e }) {
	let [t, n] = (0, Q.useState)([]), r = X({
		queryKey: oe,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryFn: ({ signal: e }) => st(e)
	}), i = r.data?.items ?? [], a = { receipt: e }, o = (t) => {
		let n = [{
			id: "delete",
			label: Y("cleanup:orphans.deleteRecord"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			icon: g,
========
			icon: h,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			danger: !0,
			run: () => {
				On(t, () => kn(t, e));
			}
		}];
		return t.candidates.length && n.unshift({
			id: "target",
			label: Y("cleanup:orphans.targetLabel", { name: t.name }),
			icon: bt,
			run: (e) => {
				e.querySelector("[data-orphan-target] button")?.click();
			}
		}), n;
	}, s = (e) => {
		let t = null;
		return {
			key: "purge",
			label: Y("cleanup:orphans.deleteSelectedCount", { count: e }),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: (e) => ({
				title: Y("cleanup:orphans.deleteSelectedTitle"),
				danger: !0,
				body: Y("cleanup:orphans.deleteSelectedBody", { count: e.length }),
				items: e.map((e) => e.name)
			}),
			run: async (e) => {
				t = await Mt(e.map((e) => e.id));
			},
			receipt: () => t ? Y("cleanup:orphans.purged", { count: t.purged }) + (t.blocked.length ? Y("cleanup:orphans.purgedBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, c = [
		{
			id: "item",
			label: Y("cleanup:shared.video"),
			width: 480,
			min: 320,
			value: (e) => e.name,
			render: (e) => /* @__PURE__ */ (0, $.jsx)(jn, { item: e })
		},
		{
			id: "records",
			label: Y("cleanup:orphans.columnActivity"),
			width: 176,
			min: 144,
			value: (e) => Nt(e.records),
			filter: {
				values: (e) => Object.keys(e.records).filter((t) => e.records[t]),
				option: (e) => ({ label: En[e] || e })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "block min-w-0 whitespace-normal wrap-anywhere",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				children: Nt(e.records) || Y("cleanup:shared.none")
========
				children: Mt(e.records) || Y("cleanup:shared.none")
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			})
		},
		{
			id: "target",
			label: Y("cleanup:shared.actions"),
			width: i.some((e) => e.candidates.length) ? 360 : 128,
			min: 128,
			value: (e) => e.candidates.length,
			render: (t) => /* @__PURE__ */ (0, $.jsx)(An, {
				item: t,
				toast: e
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("section", {
		id: "orphan-records",
		"aria-labelledby": "orphan-records-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: r.isError ? /* @__PURE__ */ (0, $.jsxs)(v, {
			layout: "stack",
			labelledBy: "orphan-records-title",
			children: [/* @__PURE__ */ (0, $.jsx)(y, {
				id: "orphan-records-title",
				children: Y("cleanup:tools.orphanRecords")
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			}), /* @__PURE__ */ (0, $.jsx)(V, {
========
			}), /* @__PURE__ */ (0, $.jsx)(z, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				titleKey: "cleanup:orphans.loadFailed",
				query: r
			})]
		}) : /* @__PURE__ */ (0, $.jsx)(h, {
			preferenceId: "orphan-records",
			label: Y("cleanup:orphans.tableLabel"),
			items: i,
			columns: c,
			contextOperations: o,
			title: Y("cleanup:tools.orphanRecords"),
			titleId: "orphan-records-title",
			unit: Y("cleanup:orphans.unit"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			description: ae,
========
			description: L,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			rowId: (e) => String(e.id),
			rowLabel: (e) => e.name,
			searchText: (e) => [
				e.name,
				e.code,
				...e.candidates.map((e) => e.name)
			].join(" "),
			selected: t,
			onSelected: n,
			actions: (e) => [{
				items: e,
				host: a,
				action: s(e.length),
				done: () => {
					n([]), Dn();
				}
			}]
		})
	});
}
// src/react/data-cleanup/performer-delete-card.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Pn({ person: e }) {
========
function Nn({ person: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	let t = Ke("performer", e.k, e.entity_id);
	return /* @__PURE__ */ (0, $.jsxs)("a", {
		href: Je("performer", e.k, e.entity_id),
		title: t,
		className: "flex min-w-0 items-center gap-3 text-text-primary",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			"aria-hidden": !0,
			className: Ue("relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium", T),
			dangerouslySetInnerHTML: { __html: `<span>${Ye(mt(t))}</span>` + qe({
				kind: "performer",
				id: e.entity_id,
				hasImage: e.has_image,
				version: e.image_version,
				focus: e.avatar_focus,
				thumb: !0
			}) }
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "min-w-0 wrap-anywhere",
			children: t
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Fn(e, t, n) {
========
function Pn(e, t, n) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	let r = (e) => e.slice(0, 5).join(Y("cleanup:shared.listSeparator")), i = e.length > 5 ? Y("cleanup:performerDelete.moreNames", {
		names: r(e),
		total: e.length
	}) : r(e), a = t.length > 5 ? Y("cleanup:performerDelete.moreExamples", {
		examples: r(t),
		total: t.length
	}) : r(t);
	return [
		Y("cleanup:performerDelete.bodyScope", {
			names: i,
			count: n.total,
			size: ht(n.bytes)
		}),
		Y("cleanup:performerDelete.bodyWarning"),
		...n.shared ? [Y("cleanup:performerDelete.sharedFiles", { count: n.shared })] : [],
		Y("cleanup:performerDelete.bodyExamples", { examples: a })
	].join(Y("cleanup:shared.sentenceGap"));
}
function Fn({ toast: e }) {
	Xt();
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	let n = Z({
		queryKey: B,
========
	let n = X({
		queryKey: se,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryFn: ({ signal: e }) => Xe(e)
	}), [r, a] = (0, Q.useState)([]), [o, s] = (0, Q.useState)(""), [c, l] = (0, Q.useState)(null), [u, f] = (0, Q.useState)(""), p = {
		receipt: e,
		failure: (e) => f(G(e))
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}, m = (0, Q.useMemo)(() => [
========
	}, g = (0, Q.useMemo)(() => [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		{
			id: "name",
			label: Y("cleanup:shared.actress"),
			width: 280,
			min: 160,
			value: (e) => e.k,
			filter: {
				values: (e) => e.k,
				option: (e, t) => ({
					label: Ke("performer", e, t?.entity_id),
					searchTerms: t?.aliases,
					leading: t && /* @__PURE__ */ (0, $.jsx)(d, { person: {
						...t,
						id: t.entity_id,
						name: e
					} })
				})
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Nn, { person: e })
		},
		{
			id: "works",
			label: Y("cleanup:shared.videos"),
			width: 104,
			min: 80,
			value: (e) => e.n,
			filter: {
				range: "count",
				value: (e) => e.n
			},
			render: (e) => Y("cleanup:performerDelete.videoCount", { count: e.n })
		},
		{
			id: "files",
			label: Y("cleanup:shared.files"),
			width: 104,
			min: 80,
			value: (e) => e.file_count,
			filter: {
				range: "count",
				value: (e) => e.file_count
			},
			render: (e) => Y("cleanup:performerDelete.fileCount", { count: e.file_count })
		},
		{
			id: "bytes",
			label: Y("cleanup:performerDelete.columnSize"),
			width: 136,
			min: 104,
			value: (e) => e.bytes,
			filter: {
				range: "size",
				value: (e) => e.bytes
			},
			render: (e) => ht(e.bytes)
		}
	], []), _ = o.toLocaleLowerCase(), b = (n.data?.items || []).filter((e) => !_ || [
		e.k,
		Ke("performer", e.k, e.entity_id),
		...e.aliases
	].some((e) => e.toLocaleLowerCase().includes(_))), ee = () => {
		let e = null, t = null;
		return {
			key: "performer-delete",
			label: Y("cleanup:performerDelete.deleteSelected"),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: async (t) => {
				f("");
				let n = await Ze(t.map((e) => e.entity_id));
				if (!n.total) throw Error(Y("cleanup:performerDelete.nothingToDelete"));
				e = n;
				let r = n.performers.map((e) => Ke("performer", e.name, e.id)), i = [...new Set(n.items.map((e) => e.code || e.name || `#${e.id}`))];
				return {
					title: Y("cleanup:performerDelete.confirmTitle"),
					confirmLabel: Y("cleanup:performerDelete.confirm"),
					danger: !0,
					body: Pn(r, i, n)
				};
			},
			run: async () => {
				t = await Ge(e), l(t), await Promise.all([q.invalidateQueries({
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					queryKey: B,
					exact: !0
				}), q.invalidateQueries({
					queryKey: Ce,
========
					queryKey: se,
					exact: !0
				}), q.invalidateQueries({
					queryKey: we,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					exact: !0
				})]);
			},
			receipt: () => t ? Y("cleanup:performerDelete.purged", { count: t.purged }) + (t.blocked.length ? Y("cleanup:performerDelete.doneBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, x = c ? [
		...c.blocked.map((e) => ({
			path: e.path,
			reason: Bt(e.reason_code ?? "", e.reason, e.reason_params)
		})),
		...c.cleanup_pending,
		...c.cache_blocked.map((e) => ({
			path: e.name,
			reason: e.reason
		}))
	] : [];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "batch-delete",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-3",
		"aria-label": Y("cleanup:tools.bulkDelete"),
		children: [
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			n.isPending ? /* @__PURE__ */ (0, $.jsx)("div", { dangerouslySetInnerHTML: { __html: Be("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, $.jsxs)(v, {
========
			n.isPending ? /* @__PURE__ */ (0, $.jsx)("div", { dangerouslySetInnerHTML: { __html: Be("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, $.jsxs)(_, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				layout: "stack",
				labelledBy: "batch-delete-title",
				children: [/* @__PURE__ */ (0, $.jsx)(y, {
					id: "batch-delete-title",
					children: Y("cleanup:tools.bulkDelete")
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				}), /* @__PURE__ */ (0, $.jsx)(I, {
========
				}), /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					tone: "error",
					title: Y("cleanup:performerDelete.loadFailed"),
					action: /* @__PURE__ */ (0, $.jsx)(i, {
						variant: "secondary",
						size: "small",
						onClick: () => void n.refetch(),
						children: Y("cleanup:shared.retry")
					}),
					children: G(n.error)
				})]
			}) : /* @__PURE__ */ (0, $.jsx)(h, {
				preferenceId: "performer-delete",
				label: Y("cleanup:performerDelete.tableLabel"),
				title: Y("cleanup:tools.bulkDelete"),
				titleId: "batch-delete-title",
				unit: Y("cleanup:performerDelete.unit"),
				description: t,
				items: b,
				columns: m,
				rowId: (e) => String(e.entity_id),
				rowLabel: (e) => Ke("performer", e.k, e.entity_id),
				selected: r,
				onSelected: a,
				toolbarActions: /* @__PURE__ */ (0, $.jsx)(S, {
					label: Y("cleanup:performerDelete.search"),
					value: o,
					onQuery: (e) => {
						s(e), a([]);
					}
				}),
				actions: (e, t) => [{
					action: ee(),
					items: e,
					host: p,
					done: t,
					rowAction: {
						label: Y("cleanup:performerDelete.deleteVideosForRow"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						icon: g
========
						icon: h
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}
				}]
			}),
			u ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: Y("cleanup:performerDelete.planFailed"),
				children: u
			}) : null,
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			c ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: x.length ? "warning" : "info",
				title: Y("cleanup:performerDelete.purged", { count: c.purged }),
				extra: x.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex flex-col gap-2 text-body-2-regular wrap-anywhere",
					children: x.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, $.jsx)("p", { children: Y("shell:format.withNote", {
========
			c ? /* @__PURE__ */ (0, $.jsx)(P, {
				tone: C.length ? "warning" : "info",
				title: Y("cleanup:performerDelete.purged", { count: c.purged }),
				extra: C.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex flex-col gap-2 text-body-2-regular wrap-anywhere",
					children: C.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, $.jsx)("p", { children: Y("shell:format.withNote", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						text: e.path,
						note: e.reason
					}) }, t))
				}) : null,
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				children: x.length ? Y("cleanup:performerDelete.partialFailure", {
========
				children: C.length ? Y("cleanup:performerDelete.partialFailure", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					count: c.blocked.length,
					quarantined: c.cleanup_pending.length,
					cacheFiles: c.cache_blocked.length
				}) : Y("cleanup:performerDelete.done")
			}) : null
		]
	});
}
// src/react/data-cleanup/resource-sync-card.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
var Ln = J("git-compare"), Rn = J("rotate-cw"), zn = Y("cleanup:resourceSync.cleanUpDead"), Bn = "px-6 py-3", Vn = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Hn = (e) => Number(e || 0).toLocaleString();
function Un({ scan: e, partial: t = !1 }) {
========
var In = J("git-compare"), Ln = J("rotate-cw"), Rn = Y("cleanup:resourceSync.cleanUpDead"), zn = "px-6 py-3", Bn = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Vn = (e) => Number(e || 0).toLocaleString();
function Hn({ scan: e, partial: t = !1 }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
	let n = e.cache ?? {
		files: 0,
		bytes: 0
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
		className: Bn,
		children: (e.sources ?? []).map((e) => {
			let t = e.online ? "cleanup:resourceSync.online" : "cleanup:resourceSync.offline";
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			return /* @__PURE__ */ (0, $.jsxs)(an, {
				label: he[e.location] || Y("cleanup:resourceSync.storageFallback"),
				icon: () => /* @__PURE__ */ (0, $.jsx)(xe, { mark: ne[e.location] ?? "database" }),
				figure: e.online ? Y("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? Vt(e) : Y("cleanup:resourceSync.skipped", { summary: Vt(e) }),
========
			return /* @__PURE__ */ (0, $.jsxs)(Z, {
				label: V[e.location] || Y("cleanup:resourceSync.storageFallback"),
				icon: () => /* @__PURE__ */ (0, $.jsx)(xe, { mark: re[e.location] ?? "database" }),
				figure: e.online ? Y("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? Bt(e) : Y("cleanup:resourceSync.skipped", { summary: Bt(e) }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "absolute end-4 top-4",
					children: /* @__PURE__ */ (0, $.jsx)(on, {
						online: e.online,
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": t.replace(":", "."),
							children: Y(t)
						})
					})
				}), e.online && e.unreadable > 0 && /* @__PURE__ */ (0, $.jsx)("div", {
					"data-snapshot-status": "",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
					children: /* @__PURE__ */ (0, $.jsxs)(Se, {
========
					children: /* @__PURE__ */ (0, $.jsxs)(Ce, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
						tone: "warning",
						children: [
							Vn(e.unreadable),
							" ",
							Y("cleanup:resourceSync.unreadableDirs")
						]
					})
				})]
			}, e.location);
		})
	}), !t && /* @__PURE__ */ (0, $.jsxs)("div", {
		className: Bn,
		children: [
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			/* @__PURE__ */ (0, $.jsx)(an, {
				icon: M,
				accent: 0,
				label: Y("cleanup:resourceSync.toPurge"),
				figure: Y("cleanup:resourceSync.purgeCount", { count: Number(jt(e) || 0) }),
				meta: Y("cleanup:resourceSync.purgeHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(an, {
				icon: Ee,
				accent: 1,
				label: Y("cleanup:resourceSync.toVanish"),
				figure: Y("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
				meta: Y("cleanup:resourceSync.vanishHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(an, {
				icon: vt,
				accent: 2,
				label: Y("cleanup:resourceSync.emptyDirs"),
				figure: Y("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
				meta: Y("cleanup:resourceSync.emptyDirsHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(an, {
				icon: De,
========
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: ne,
				accent: 0,
				label: Y("cleanup:resourceSync.toPurge"),
				figure: Y("cleanup:resourceSync.purgeCount", { count: Number(At(e) || 0) }),
				meta: Y("cleanup:resourceSync.purgeHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: De,
				accent: 1,
				label: Y("cleanup:resourceSync.toVanish"),
				figure: Y("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
				meta: Y("cleanup:resourceSync.vanishHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: vt,
				accent: 2,
				label: Y("cleanup:resourceSync.emptyDirs"),
				figure: Y("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
				meta: Y("cleanup:resourceSync.emptyDirsHint")
			}),
			/* @__PURE__ */ (0, $.jsx)(Z, {
				icon: Oe,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				accent: 3,
				label: Y("cleanup:resourceSync.cache"),
				figure: Y("cleanup:resourceSync.cacheCount", { count: Number(n.files || 0) }),
				meta: n.files ? ht(n.bytes) : ""
			})
		]
	})] });
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Wn({ toast: t, writeAccess: n }) {
	let r = X({
========
function Un({ toast: t, writeAccess: n }) {
	let r = Yt({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryKey: fe,
		queryFn: ({ signal: e }) => ut(e),
		start: Gt,
		onFinish: (e) => {
			if (q.invalidateQueries({
				queryKey: we,
				exact: !0
			}), q.invalidateQueries({
				queryKey: pe,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Me(e);
			r ? t(Y("cleanup:resourceSync.applyLeftovers", {
				done: Vn(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(Y("cleanup:resourceSync.cleaned"));
		}
	}), o = Yt({
		queryKey: pe,
		queryFn: ({ signal: e }) => dt(e),
		start: Kt,
		onFinish: (e) => {
			if (q.invalidateQueries({
				queryKey: Ce,
				exact: !0
			}), q.invalidateQueries({
				queryKey: U,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Me(e);
			r ? t(Y("cleanup:resourceSync.applyLeftovers", {
				done: Hn(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(Y("cleanup:resourceSync.cleaned"));
		}
	}), o = X({
		queryKey: U,
		queryFn: ({ signal: e }) => dt(e),
		start: qt,
		onStarted: () => r.dismiss()
	}), s = o.start.isPending ? void 0 : o.job, c = o.running || o.start.isPending, l = r.running || r.start.isPending, u = !!o.job && !!r.job, d = u && n?.readOnly === !1, f = s?.status === "complete" || s?.status === "failed", p = Y(c ? "cleanup:resourceSync.scanning" : f ? "cleanup:resourceSync.scanAgain" : "cleanup:resourceSync.checkFiles"), m = (e) => void He({
		holdToConfirm: !0,
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		title: zn,
		body: je(e),
		confirmLabel: zn,
========
		title: Rn,
		body: je(e),
		confirmLabel: Rn,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		danger: !0,
		onConfirm: () => r.start.mutateAsync(e.scan_id || "")
	}), h = o.start.isPending || o.start.isError ? null : r.outcome, g = (e) => {
		let t = Me(e).left > 0;
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		return /* @__PURE__ */ (0, $.jsx)(I, {
========
		return /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			tone: t ? "warning" : "success",
			title: Y(t ? "cleanup:shared.partiallyCompleted" : "cleanup:resourceSync.cleanupResult"),
			children: Pe(e, ht)
		});
	}, _ = null, b = null;
	if (h?.status === "failed") b = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(a, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: Y("shell:routeTitle.tasks")
			})
		}),
		children: K(h, "error") || Y("cleanup:shared.checkTaskLogFiles")
	});
	else if (h) b = g(h);
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	else if (r.running) _ = /* @__PURE__ */ (0, $.jsx)(we, {
		embedded: !0,
		kind: ke("resource-apply"),
========
	else if (r.running) y = /* @__PURE__ */ (0, $.jsx)(H, {
		embedded: !0,
		kind: U("resource-apply"),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		label: K(r.job) || Y("cleanup:resourceSync.applying")
	});
	else if (o.start.isError) b = /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: G(o.start.error)
	});
	else if (o.query.isError && s) b = /* @__PURE__ */ (0, $.jsx)(z, {
		titleKey: "cleanup:resourceSync.scanStatusUnavailable",
		query: o.query,
		className: zn
	});
	else if (s?.status === "running") {
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		let t = zt(s);
		_ = /* @__PURE__ */ (0, $.jsx)(we, {
			embedded: !0,
			kind: ke("resource-scan"),
========
		let t = Rt(s);
		y = /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("resource-scan"),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			label: t,
			labelContent: s.total_sources ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: s.completed_sources,
			total: s.total_sources
		}), s.sources?.length && (b = /* @__PURE__ */ (0, $.jsx)(Hn, {
			scan: s,
			partial: !0
		}));
	} else if (s?.status === "failed") b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [s.sources?.length ? /* @__PURE__ */ (0, $.jsx)(Hn, {
		scan: s,
		partial: !0
	}) : null, /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:resourceSync.scanFailed"),
		children: K(s, "error") || Y("cleanup:resourceSync.backgroundScanFailed")
	})] });
	else if (s?.status === "complete" && s.applied) b = r.job?.status === "complete" ? g(r.job) : /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "neutral",
		title: Y("cleanup:resourceSync.cleanupResult"),
		children: Y("cleanup:resourceSync.alreadyCleaned")
	});
	else if (s?.status === "complete") {
		let e = gt(s);
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
		b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Un, { scan: s }), e ? /* @__PURE__ */ (0, $.jsx)(I, {
========
		b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Hn, { scan: s }), e ? /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			tone: "neutral",
			title: Y("cleanup:resourceSync.toClean"),
			action: /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				disabled: !d,
				...W(l),
				onClick: () => {
					d && m(s);
				},
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				children: l ? Y("cleanup:resourceSync.applyingButton") : zn
========
				children: l ? Y("cleanup:resourceSync.applyingButton") : Rn
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			}),
			children: Ne(s)
		}) : /* @__PURE__ */ (0, $.jsx)("p", {
			className: "mr-auto text-body-regular text-notification-success-foreground",
			children: Y("cleanup:resourceSync.nothingToClean")
		})] });
	}
	return r.start.isError && !h && (b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [b, /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: Y("cleanup:resourceSync.cleanupFailed"),
		children: G(r.start.error)
	})] })), /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "resource-sync",
		"aria-labelledby": "resource-sync-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [
			n?.readOnly ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "warning",
				action: n.writerUrl ? /* @__PURE__ */ (0, $.jsx)(a, {
					variant: "secondary",
					size: "small",
					href: n.writerUrl,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "cleanup.resourceSync.goToPrimary",
						children: Y("cleanup:resourceSync.goToPrimary")
					})
				}) : void 0,
				children: n.readOnlyMessage
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(v, {
				layout: "split",
				labelledBy: "resource-sync-title",
				footer: /* @__PURE__ */ (0, $.jsx)(i, {
					"data-resource-scan": !0,
					leadingIcon: f && !c ? Ln : In,
					disabled: !u,
					...W(c),
					onClick: () => {
						u && !c && o.start.mutate();
					},
					children: p
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)(y, {
						id: "resource-sync-title",
						gap: "small",
						children: Y("cleanup:tools.resourceSync")
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "max-w-190 text-body-2-regular leading-5 text-text-secondary",
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						children: pe
========
						children: B
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"aria-live": "polite",
						className: "mt-4 flex flex-col gap-2 empty:hidden",
						children: [o.query.isPending || r.query.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
							role: "status",
							"aria-label": Y("cleanup:resourceSync.statusLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-6 rounded-md"
						}) : null, _]
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-4 empty:hidden",
				children: [
					!o.job && o.query.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
						titleKey: "cleanup:resourceSync.scanStatusUnavailable",
						query: o.query,
						className: zn
					}) : null,
					r.query.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
						titleKey: "cleanup:resourceSync.applyStatusUnavailable",
						query: r.query,
						className: zn
					}) : null,
					b
				]
			})
		]
	});
}
// src/react/data-cleanup/data-cleanup-tool-page.tsx
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Gn({ toast: e, writeAccess: t }) {
	let n = Z({
		queryKey: F,
========
function Wn({ toast: e, writeAccess: t }) {
	let n = X({
		queryKey: N,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryFn: ({ signal: e }) => it(e)
	});
	return n.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
		titleKey: "cleanup:resourceSync.storageLoadFailed",
		query: n
	}) : n.isPending ? /* @__PURE__ */ (0, $.jsx)("p", {
		role: "status",
		children: Y("cleanup:resourceSync.storageLoading")
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
	}) : _t(n.data) ? /* @__PURE__ */ (0, $.jsx)(Wn, {
========
	}) : _t(n.data) ? /* @__PURE__ */ (0, $.jsx)(Un, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		toast: e,
		writeAccess: t
	}) : /* @__PURE__ */ (0, $.jsxs)(v, {
		layout: "stack",
		label: Y("cleanup:tools.resourceSync"),
		children: [
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
			/* @__PURE__ */ (0, $.jsx)(y, { children: Y("cleanup:tools.resourceSync") }),
========
			/* @__PURE__ */ (0, $.jsx)(v, { children: Y("cleanup:tools.resourceSync") }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: Y("cleanup:resourceSync.noDirectories")
			}),
			/* @__PURE__ */ (0, $.jsx)("a", {
				href: "/settings/library",
				className: "text-body-medium text-accent-600 underline",
				children: Y("cleanup:resourceSync.setUpLibrary")
			})
		]
	});
}
function Gn({ tool: e, toast: t, failure: n, writeAccess: r }) {
	let i = (e) => t(e), a;
	switch (e) {
		case "organize":
			a = /* @__PURE__ */ (0, $.jsx)(wn, {
				toast: i,
				failure: n
			});
			break;
		case "resource-sync":
			a = /* @__PURE__ */ (0, $.jsx)(Wn, {
				toast: t,
				writeAccess: r
			});
			break;
		case "orphan-records":
			a = /* @__PURE__ */ (0, $.jsx)(Mn, { toast: i });
			break;
		case "media-repair":
			a = /* @__PURE__ */ (0, $.jsx)(dn, { toast: i });
			break;
		case "links":
			a = /* @__PURE__ */ (0, $.jsx)(yn, {});
			break;
		case "batch-delete": a = /* @__PURE__ */ (0, $.jsx)(Fn, { toast: i });
	}
	return /* @__PURE__ */ (0, $.jsx)(nn, { children: a });
}
// src/react/data-cleanup/data-cleanup-page.tsx
function Kn(e, t) {
	return e.data === void 0 ? e.isError ? {
		figure: Y("cleanup:overview.loadFailed"),
		state: "error"
	} : {
		figure: Y("cleanup:overview.loading"),
		state: "loading"
	} : t(e.data);
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Jn({ section: e, label: t, icon: n, value: r, open: i }) {
	return /* @__PURE__ */ (0, $.jsx)("button", {
		type: "button",
		className: Dt({ interactive: !0 }),
		"data-cleanup-go": e,
		"data-entry-state": r.state,
		"aria-busy": r.state === "loading" || void 0,
		onClick: () => i(e),
		children: /* @__PURE__ */ (0, $.jsx)(se, {
========
function qn({ section: e, label: t, icon: n, accent: r, value: i, open: a }) {
	return /* @__PURE__ */ (0, $.jsx)(Se, {
		onPress: () => a(e),
		busy: i.state === "loading",
		attrs: {
			"data-cleanup-go": e,
			"data-entry-state": i.state
		},
		children: /* @__PURE__ */ (0, $.jsx)(Z, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
			label: t,
			icon: n,
			accent: r,
			figure: i.figure,
			meta: i.meta
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function Yn({ tool: e, navigate: t }) {
	let n = J(e.icon);
	return /* @__PURE__ */ (0, $.jsx)(ln, {
========
function Jn({ tool: e, navigate: t }) {
	let n = J(e.icon);
	return /* @__PURE__ */ (0, $.jsx)(cn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		label: e.title,
		icon: n,
		summary: e.description,
		attributes: { "data-cleanup-tool": e.key },
		onOpen: () => t(e.path + location.search)
	});
}
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
var Xn = J("square-check-big"), Zn = J("sparkles"), Qn = J("file-stack"), $n = J("file-archive"), er = J("trash"), tr = () => {
	for (let e of [
		me,
		le,
		m,
========
var Yn = J("square-check-big"), Xn = J("sparkles"), Zn = J("file-stack"), Qn = J("file-archive"), $n = J("trash"), er = () => {
	for (let e of [
		me,
		ce,
		p,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		w
	]) q.invalidateQueries({
		queryKey: e,
		exact: !0
	});
};
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
function nr({ toast: e, open: t, navigate: n }) {
	let r = Z({
		queryKey: me,
		queryFn: ({ signal: e }) => ft(e)
	}), i = Z({
		queryKey: le,
		queryFn: ({ signal: e }) => ct(e)
	}), a = Z({
		queryKey: m,
		queryFn: ({ signal: e }) => Qe(e)
	}), o = Z({
		queryKey: w,
		queryFn: ({ signal: e }) => $e(e)
	}), u = Z({
		queryKey: Ce,
========
function tr({ toast: e, open: t, navigate: n }) {
	let r = X({
		queryKey: me,
		queryFn: ({ signal: e }) => ft(e)
	}), i = X({
		queryKey: ce,
		queryFn: ({ signal: e }) => ct(e)
	}), a = X({
		queryKey: p,
		queryFn: ({ signal: e }) => Qe(e)
	}), o = X({
		queryKey: w,
		queryFn: ({ signal: e }) => $e(e)
	}), u = X({
		queryKey: we,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
		queryFn: ({ signal: e }) => pt(e)
	});
	return (0, Q.useEffect)(() => {
		let e = c[location.hash];
		e && Tt.replace(e + location.search);
	}, []), /* @__PURE__ */ (0, $.jsxs)(nn, { children: [
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-pending",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(ge, {
				id: "cleanup-pending",
				children: Y("cleanup:overview.needsAttention")
			}), /* @__PURE__ */ (0, $.jsxs)("div", {
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
				className: oe,
========
				className: he,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
				children: [
					/* @__PURE__ */ (0, $.jsx)(qn, {
						section: "review",
						label: Y("cleanup:overview.review"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						icon: Xn,
						open: t,
						value: qn(r, Lt)
========
						icon: Yn,
						accent: 0,
						open: t,
						value: Kn(r, It)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}),
					/* @__PURE__ */ (0, $.jsx)(qn, {
						section: "duplicates",
						label: Y("cleanup:overview.duplicates"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						icon: Qn,
						open: t,
						value: qn(a, (e) => Number(e.total || 0) ? {
							figure: Y("cleanup:overview.duplicateGroups", {
								count: Number(e.total),
								files: Number(e.files || 0).toLocaleString()
							}),
							meta: Y("cleanup:overview.reclaimable", { size: ht(e.reclaimable || 0) })
						} : { figure: Y("cleanup:overview.noDuplicates") })
========
						icon: Zn,
						accent: 1,
						open: t,
						value: Kn(a, (e) => Number(e.total || 0) ? {
							figure: Y("cleanup:overview.duplicateGroups", { count: Number(e.total) }),
							meta: [Y("cleanup:overview.duplicateFiles", { files: Number(e.files || 0).toLocaleString() }), Y("cleanup:overview.reclaimable", { size: ht(e.reclaimable || 0) })].join(" · ")
						} : {
							figure: Y("cleanup:overview.duplicateGroups", { count: 0 }),
							meta: Y("cleanup:overview.noDuplicates")
						})
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}),
					/* @__PURE__ */ (0, $.jsx)(qn, {
						section: "ads",
						label: Y("cleanup:overview.junkFiles"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						icon: $n,
						open: t,
						value: qn(o, (e) => ({
========
						icon: Qn,
						accent: 2,
						open: t,
						value: Kn(o, (e) => ({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
							figure: Y("cleanup:overview.junkUndecided", { count: Number(e.pending_total || 0) }),
							meta: yt(e)
						}))
					}),
					/* @__PURE__ */ (0, $.jsx)(qn, {
						section: "quality",
						label: Y("cleanup:overview.hdUpgrades"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						icon: Zn,
						open: t,
						value: qn(i, (e) => ({ figure: Y("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
========
						icon: Xn,
						accent: 3,
						open: t,
						value: Kn(i, (e) => ({ figure: Y("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
					}),
					/* @__PURE__ */ (0, $.jsx)(qn, {
						section: "trash",
						label: Y("cleanup:overview.trash"),
<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
						icon: er,
						open: t,
						value: qn(u, (e) => ({
========
						icon: $n,
						accent: 4,
						open: t,
						value: Kn(u, (e) => ({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
							figure: Y("cleanup:overview.trashCount", { count: Number(e.total || 0) }),
							meta: e.total ? Y("cleanup:overview.trashSize", { size: ht(e.bytes || 0) }) : Y("cleanup:overview.trashEmptyHint")
						}))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, $.jsx)("div", {
			id: "libraryProcessing",
			className: "scroll-mt-20",
			children: /* @__PURE__ */ (0, $.jsx)(j, {
				toast: (t) => e(t),
				onComplete: er
			})
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-maintenance",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(ge, {
				id: "cleanup-maintenance",
				children: Y("cleanup:overview.maintenanceSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: s,
				children: l.filter((e) => e.key !== "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Jn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-deletion",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(ge, {
				id: "cleanup-deletion",
				children: Y("cleanup:overview.deletionSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: s,
				children: l.filter((e) => e.key === "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Jn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		})
	] });
}
export { tr as DataCleanupPage, Gn as DataCleanupToolPage };

<<<<<<<< HEAD:web/dist/peach-app.data-cleanup-page-BhzQz8zf.js
//# debugId=9f3c5afc-94e1-4da5-a4b0-676643f52b96
========
//# debugId=3b831145-cfd5-48e2-9f71-f2f70c397b55
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.data-cleanup-page-DqNwAnRz.js
