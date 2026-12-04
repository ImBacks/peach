(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "8ee767ea-890b-4509-8657-4d4cb08bdd17", e._sentryDebugIdIdentifier = "sentry-dbid-8ee767ea-890b-4509-8657-4d4cb08bdd17");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, $l as o, ActionSpinner as s, Button as c, ButtonLink as l, Bx as u, COLUMN_SORT as d, Checkbox as f, ChevronSortDown as p, Chip as m, CollapseChevron as h, CollapseRegion as g, ColumnFilterAvatar as _, ColumnFilterChips as v, Ct as y, DataTableFooter as b, DataTableFrame as x, DataTableSort as S, DeleteIcon as C, EmptyFocusButton as w, EmptyState as ee, ErrorText as te, ExternalLink as T, FEEDS_KEY as ne, FEED_SOURCE_CARD as E, FEED_SOURCE_COLUMNS as re, FEED_SOURCE_COLUMN_LABELS as D, FEED_SOURCE_FOOTER as O, FEED_SOURCE_TABLE as k, FOLLOW_CHECK_KEY as A, FOLLOW_CHECK_TASK as ie, FOLLOW_CREDENTIALS_KEY$1 as j, FOLLOW_MANAGE_KEY as M, FOLLOW_MANAGE_NAV as N, FOLLOW_RESOLVE_KEY as P, FieldLabel as F, FollowSearch as ae, Gg as oe, Help as I, IndexSearch as se, Input as ce, LAYOUTS as le, LEGACY_AVATAR_IMG as L, LinkButton as ue, ModalFrame as de, ModalHeader as fe, Note as R, OV as pe, P7 as z, QueryErrorNote as me, SORT_DEFAULT_DIR as he, SORT_OPTIONS as ge, STAT_STRIP_SIX as B, Select as _e, SelectItem as ve, SelectItemsIcon as V, SelectionDock as ye, SelectionPopover as be, SiteIcon as H, SiteLabel as xe, SortDirectionIcon as U, SortableBoardTabs as W, StatusLabel as Se, Switch as Ce, Table as we, TableColumnControls as Te, TableColumnResizer as Ee, TableSelectionHeader as De, TableToolbar as Oe, TaskProgress as ke, Un as G, Wt as Ae, Xf as je, __toESM as Me, activityKind as Ne, addAlias as Pe, addSource as Fe, apiGet as Ie, authorGroups as Le, authorName as Re, avatarInner as ze, busyProps as K, cardClass as Be, checkEvidenceGap as Ve, checkFailures as He, checkFeeds as Ue, checkReceipt as We, checkSummary as Ge, checkedText as Ke, clickedBlank as qe, codedText as Je, columnOrderingFeature as Ye, columnVisibilityFeature as Xe, confirmModal as Ze, createColumnHelper as Qe, createPaginatedRowModel as q, createSortedRowModel as $e, credentialDone as et, dZ as tt, dropSources as nt, du as rt, enterPageSelection as it, errorHeadline as at, errorMessage as J, exitPageSelection as ot, feedIntervalText as st, feedSourcesSkeleton as ct, fetchCheckJob as lt, fetchCredentials as ut, fetchFeeds as dt, fetchFollow as ft, fetchResolveJob as pt, fetchSuggestions as mt, flexRender as ht, followFeedPages as gt, followListSurfaceSkeleton as _t, groupByAuthor as vt, isBroken as yt, isLayout as bt, jobText as xt, joinList as St, keepSelected as Ct, localTime as wt, lookupFeedActor as Tt, mapLimit as Et, markAllPending as Dt, pageSizeOf as Ot, pageWindow as kt, patchSource as At, queryClient as jt, quoted as Mt, reloadFollowManage as Nt, removeAlias as Pt, removeFeed as Ft, removeSource as It, renameAliasGroup as Lt, require_jsx_runtime as Rt, require_react as zt, resolveFollowSort as Bt, rowPaginationFeature as Vt, rowSelectionFeature as Ht, rowSelectionOperation as Ut, rowSortingFeature as Wt, runBulkAction as Gt, selectionState as Kt, serverLabel as qt, setFeedEnabled as Jt, setSourceEnabled as Yt, sortLabel as Xt, startCheck as Zt, startResolve as Qt, statusText as $t, suggestFeedActors as en, t as Y, tableFeatures as tn, tableRows as nn, th as rn, toggleGroup as an, unmarkItems as on, useAction as sn, useBackgroundJob as cn, useMutation as ln, usePageSelection as un, useQuery as dn, useRectangleSelection as fn, useRememberedPageSize as pn, useRememberedPagination as mn, useRowWorkContext as hn, useTable as gn, useTableFilters as _n, useTablePreferences as vn, useTableSelection as yn, useWorkContextMenu as bn, utcDate as xn } from "./peach-app.js";
import { Page as Sn } from "./peach-app.page-QAncjzM1.js";
import { AuthorAvatar as Cn, ErrorLine as wn, FeedPageAlias as Tn, SourceIcon as En, SourceLink as Dn, StatusBadge as On } from "./peach-app.source-view-hXysL1lV.js";
// src/react/follow-manage/search-results.tsx
var X = /* @__PURE__ */ Me(zt(), 1), Z = Rt(), kn = tn({ rowSelectionFeature: Ht }), An = Qe(), jn = An.columns([
========
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "8ad7874d-daa1-4d24-9cb0-685f458ebea8", e._sentryDebugIdIdentifier = "sentry-dbid-8ad7874d-daa1-4d24-9cb0-685f458ebea8");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, $l as o, ActionSpinner as s, Button as c, ButtonLink as l, Bx as u, COLUMN_SORT as d, Checkbox as f, ChevronSortDown as p, Chip as m, CollapseChevron as h, CollapseRegion as g, ColumnFilterAvatar as _, ColumnFilterChips as v, Ct as y, DataTableFooter as b, DataTableFrame as x, DataTableSort as S, DeleteIcon as C, EmptyFocusButton as w, EmptyState as ee, ErrorText as te, ExternalLink as T, FEEDS_KEY as ne, FEED_SOURCE_CARD as E, FEED_SOURCE_COLUMNS as re, FEED_SOURCE_COLUMN_LABELS as D, FEED_SOURCE_FOOTER as O, FEED_SOURCE_TABLE as k, FOLLOW_CHECK_KEY as A, FOLLOW_CHECK_TASK as ie, FOLLOW_CREDENTIALS_KEY$1 as j, FOLLOW_MANAGE_KEY as M, FOLLOW_MANAGE_NAV as N, FOLLOW_RESOLVE_KEY as P, FieldLabel as F, FollowSearch as ae, Gg as oe, Help as I, IndexSearch as se, Input as ce, LAYOUTS as le, LEGACY_AVATAR_IMG as L, LinkButton as ue, ModalFrame as de, ModalHeader as fe, Note as R, OV as pe, P7 as z, QueryErrorNote as me, SORT_DEFAULT_DIR as he, SORT_OPTIONS as ge, STAT_STRIP_SIX as B, Select as _e, SelectItem as ve, SelectItemsIcon as V, SelectionDock as ye, SelectionPopover as be, SiteIcon as H, SiteLabel as xe, SortDirectionIcon as U, SortableBoardTabs as W, Switch as Se, Table as Ce, TableColumnControls as we, TableColumnResizer as Te, TableSelectionHeader as Ee, TableToolbar as De, TaskProgress as Oe, Un as ke, Wt as G, Xf as Ae, __toESM as je, activityKind as Me, addAlias as Ne, addSource as Pe, apiGet as Fe, authorGroups as Ie, authorName as Le, avatarInner as Re, busyProps as K, cardClass as ze, checkEvidenceGap as Be, checkFailures as Ve, checkFeeds as He, checkReceipt as Ue, checkSummary as We, checkedText as Ge, clickedBlank as Ke, codedText as qe, columnOrderingFeature as Je, columnVisibilityFeature as Ye, confirmModal as Xe, createColumnHelper as Ze, createPaginatedRowModel as Qe, createSortedRowModel as q, credentialDone as $e, dZ as et, dropSources as tt, du as nt, enterPageSelection as rt, errorHeadline as it, errorMessage as J, exitPageSelection as at, feedIntervalText as ot, feedSourcesSkeleton as st, fetchCheckJob as ct, fetchCredentials as Y, fetchFeeds as lt, fetchFollow as ut, fetchResolveJob as dt, fetchSuggestions as ft, flexRender as pt, followFeedPages as mt, followListSurfaceSkeleton as ht, groupByAuthor as gt, isBroken as _t, isLayout as vt, jobText as yt, joinList as bt, keepSelected as xt, localTime as St, lookupFeedActor as Ct, mapLimit as wt, markAllPending as Tt, pageSizeOf as Et, pageWindow as Dt, patchSource as Ot, queryClient as kt, quoted as At, radioGroupKeys as jt, radioKey as Mt, reloadFollowManage as Nt, removeAlias as Pt, removeFeed as Ft, removeSource as It, renameAliasGroup as Lt, require_jsx_runtime as Rt, require_react as zt, resolveFollowSort as Bt, rowPaginationFeature as Vt, rowSelectionFeature as Ht, rowSelectionOperation as Ut, rowSortingFeature as Wt, runBulkAction as Gt, selectionState as Kt, serverLabel as qt, setFeedEnabled as Jt, setSourceEnabled as Yt, sortLabel as Xt, startCheck as Zt, startResolve as Qt, statusText as $t, suggestFeedActors as en, t as X, tableFeatures as tn, tableRows as nn, th as rn, toggleGroup as an, unmarkItems as on, useAction as sn, useBackgroundJob as cn, useMutation as ln, usePageSelection as un, useQuery as dn, useRectangleSelection as fn, useRememberedPageSize as pn, useRememberedPagination as mn, useRowWorkContext as hn, useTable as gn, useTableFilters as _n, useTablePreferences as vn, useTableSelection as yn, useWorkContextMenu as bn, utcDate as xn } from "./peach-app.js";
import { Page as Sn } from "./peach-app.page-QAncjzM1.js";
import { AuthorAvatar as Cn, ErrorLine as wn, FeedPageAlias as Tn, SourceIcon as En, SourceLink as Dn, StatusBadge as On } from "./peach-app.source-view-CqeSCcU2.js";
// src/react/follow-manage/search-results.tsx
var Z = /* @__PURE__ */ je(zt(), 1), Q = Rt(), kn = tn({ rowSelectionFeature: Ht }), An = Ze(), jn = An.columns([
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	An.display({
		id: "select",
		cell: ({ row: e }) => /* @__PURE__ */ (0, Z.jsx)(f, {
			"data-table-selection": "",
			slot: null,
			"aria-label": Y("follow:shared.selectNamed", { name: `${e.original.providerLabel} · ${e.original.selectionName ?? e.original.name}` }),
			isSelected: e.getIsSelected(),
			isDisabled: !e.getCanSelect(),
			onChange: (t) => e.toggleSelected(t)
		})
	}),
	An.display({
		id: "name",
		header: () => Y("follow:searchResults.name"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [/* @__PURE__ */ (0, Z.jsx)(_, {
				size: "medium",
				person: {
					...e.portrait,
					name: e.name,
					source_avatar_url: e.avatar ?? void 0
				}
			}), /* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-0.5",
				children: [/* @__PURE__ */ (0, Z.jsx)("span", {
					className: "text-body-medium wrap-anywhere text-text-primary",
					children: e.name
				}), e.details ? /* @__PURE__ */ (0, Z.jsx)("div", {
					className: "text-caption-1-regular wrap-anywhere text-text-secondary",
					children: e.details
				}) : null]
			})]
		})
	}),
	An.display({
		id: "provider",
		header: () => Y("follow:searchResults.source"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Z.jsxs)("span", {
			className: "inline-flex items-center gap-1.5 whitespace-nowrap",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			children: [e.provider === "javdb" || e.provider === "dmm" ? /* @__PURE__ */ (0, Z.jsx)(H, { site: e.provider }) : /* @__PURE__ */ (0, Z.jsx)(En, { provider: e.provider }), e.providerLabel]
========
			children: [e.provider === "javdb" || e.provider === "dmm" ? /* @__PURE__ */ (0, Q.jsx)(H, { site: e.provider }) : /* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider }), e.providerLabel]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		})
	}),
	An.display({
		id: "address",
		header: () => Y("follow:searchResults.address"),
		cell: ({ row: { original: { url: e } } }) => /* @__PURE__ */ (0, Z.jsx)(ue, {
			href: e,
			target: "_blank",
			rel: "noopener noreferrer",
			size: "small",
			trailingIcon: Ae,
			title: e,
			"aria-label": e,
			className: "min-w-0 justify-start [&>span]:min-w-0",
			children: /* @__PURE__ */ (0, Z.jsx)("span", {
				"data-middle-truncate": "",
				"data-external-link-label": "",
				className: "block truncate",
				children: e.replace(/^https?:\/\//, "")
			})
		})
	})
]);
function Mn({ label: a, items: o, onPick: s }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let [c, l] = (0, X.useState)(""), u = c.trim().normalize("NFKC").toLocaleLowerCase(), d = u ? o.filter((e) => [
========
	let [c, l] = (0, Z.useState)(""), u = c.trim().normalize("NFKC").toLocaleLowerCase(), d = u ? o.filter((e) => [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		e.name,
		e.selectionName,
		e.providerLabel,
		e.url
	].join(" ").normalize("NFKC").toLocaleLowerCase().includes(u)) : o, f = Object.fromEntries(o.filter((e) => e.picked).map((e) => [e.id, !0])), p = gn({
		features: kn,
		data: d,
		columns: jn,
		getRowId: (e) => e.id,
		state: { rowSelection: f },
		enableRowSelection: (e) => e.original.selectable !== !1,
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(f) : e;
			for (let e of d) {
				let n = !!t[e.id];
				e.selectable !== !1 && n !== !!f[e.id] && s?.(e.id, n);
			}
		}
	}), m = d.some((e) => e.selectable !== !1);
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		"data-table-surface": "",
		children: [/* @__PURE__ */ (0, Z.jsx)(Oe, {
			responsive: !0,
			label: Y("shell:dataTable.toolbar", { label: a }),
			heading: a,
			search: /* @__PURE__ */ (0, Z.jsx)(se, {
				fullWidth: !0,
				label: Y("shell:dataTable.searchIn", { label: a }),
				value: c,
				onQuery: l
			}),
			children: null
		}), /* @__PURE__ */ (0, Z.jsx)(x, {
			follow: !0,
			onRowClick: s ? (e) => p.getRow(e).toggleSelected() : void 0,
			onRectangle: s && m ? (e, t) => p.setRowSelection({
				...t ? f : {},
				...Object.fromEntries(e.map((e) => [e, !0]))
			}) : void 0,
			children: /* @__PURE__ */ (0, Z.jsxs)(we, {
				"aria-label": a,
				className: "min-w-144 table-fixed",
				children: [/* @__PURE__ */ (0, Z.jsx)(i, { children: p.getHeaderGroups()[0].headers.filter((e) => s || e.id !== "select").map((e) => /* @__PURE__ */ (0, Z.jsx)(t, {
					id: e.id,
					isRowHeader: e.id === "name",
					className: e.id === "select" ? "w-12" : e.id === "provider" ? "w-36" : e.id === "address" ? "w-52" : void 0,
					children: e.id === "select" ? /* @__PURE__ */ (0, Z.jsx)(De, {
						table: p,
						label: Y("shell:dataTable.selectAll", { label: a }),
						disabled: !m
					}) : /* @__PURE__ */ (0, Z.jsx)("span", {
						className: "text-body-2-medium",
						children: ht(e.column.columnDef.header, e.getContext())
					})
				}, e.id)) }), /* @__PURE__ */ (0, Z.jsx)(e, {
					renderEmptyState: () => Y("shell:dataTable.noMatch"),
					children: p.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Z.jsx)(n, {
						id: e.id,
						"data-board-selected": e.getIsSelected() || void 0,
						"data-rectangle-disabled": !e.getCanSelect() || void 0,
						children: e.getAllCells().filter((e) => s || e.column.id !== "select").map((e) => /* @__PURE__ */ (0, Z.jsx)(r, { children: ht(e.column.columnDef.cell, e.getContext()) }, e.id))
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/follow-manage/add-source.tsx
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Nn = Y("follow:addCreatorSource.placeholder"), Pn = Y("follow:addCreatorSource.title"), Fn = Y("follow:addCreatorSource.searchingByName"), In = Y("follow:addCreatorSource.recognizing"), Ln = Y("follow:addCreatorSource.noSourceFound"), Rn = "/settings/subscriptions", zn = (e, t) => `${e}:${t.url}`;
async function Bn(e, t) {
	let { groups: n } = await mt(e, t);
========
var Nn = X("follow:addCreatorSource.placeholder"), Pn = X("follow:addCreatorSource.title"), Fn = X("follow:addCreatorSource.searchingByName"), In = X("follow:addCreatorSource.recognizing"), Ln = X("follow:addCreatorSource.noSourceFound"), Rn = "/settings/subscriptions", zn = (e, t) => `${e}:${t.url}`;
async function Bn(e, t) {
	let { groups: n } = await ft(e, t);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	return n.flatMap((e) => e.items.map((t) => ({
		value: t.value,
		matched: qt(t.matched_code ?? "", t.matched || ""),
		n: t.n,
		group: qt(e.label_code ?? "", e.label),
		portrait: e.kind === "tag" ? void 0 : { source_avatar_url: t.avatar_url ?? void 0 }
	})));
}
function Vn({ credentials: e, hidden: t, onHidden: n }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let r = (e.providers || []).filter((e) => e.followable), i = r.filter((e) => !t.has(e.provider)).length, a = i === r.length ? Y("follow:addCreatorSource.allSources") : Y("follow:addCreatorSource.shownSources", {
========
	let r = (e.providers || []).filter((e) => e.followable), i = r.filter((e) => !t.has(e.provider)).length, a = i === r.length ? X("follow:addCreatorSource.allSources") : X("follow:addCreatorSource.shownSources", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		shown: i,
		count: r.length
	});
	return /* @__PURE__ */ (0, Z.jsx)(be, {
		label: Y("follow:addCreatorSource.sourceFilter"),
		triggerLabel: a,
		leadingIcon: o,
		empty: Y("follow:addCreatorSource.noSources"),
		items: r.map((e) => ({
			id: e.provider,
			selected: !t.has(e.provider),
			label: /* @__PURE__ */ (0, Z.jsxs)("span", {
				className: "flex min-w-0 items-center gap-1.5",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				children: [/* @__PURE__ */ (0, Z.jsx)(En, { provider: e.provider }), e.provider_label]
========
				children: [/* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider }), e.provider_label]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			})
		})),
		onChange: (e, r) => {
			let i = new Set(t);
			r ? i.delete(e) : i.add(e), n(i);
		},
		actions: [
			{
				label: Y("follow:shared.selectAll"),
				disabled: !r.length,
				onPress: () => n(/* @__PURE__ */ new Set())
			},
			{
				label: Y("follow:shared.selectNone"),
				disabled: !r.length,
				onPress: () => n(new Set(r.map((e) => e.provider)))
			},
			{
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				label: Y("follow:addCreatorSource.credentialSettings"),
========
				label: X("follow:addCreatorSource.credentialSettings"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				href: Rn
			}
		]
	});
}
function Hn({ row: e, at: t, hidden: n, unpicked: r, onPick: i }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	if (e.kind === "error") return /* @__PURE__ */ (0, Z.jsx)(R, {
========
	if (e.kind === "error") return /* @__PURE__ */ (0, Q.jsx)(R, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		tone: "error",
		title: e.line,
		children: xt(e, "error") || Y("follow:addCreatorSource.searchFailed")
	});
	let a = (e.candidates || []).filter((e) => !n.has(e.provider)), o = (e.external_searches || []).filter((e) => !n.has(e.provider)), s = Object.entries(e.failures || {}), c = s.filter(([e]) => !n.has(e) && !o.some((t) => t.provider === e)), l = e.candidates?.length || e.external_searches?.length || s.length, u = (t, n) => qt(e.failure_codes?.[t]?.code ?? "", n, e.failure_codes?.[t]?.params);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
========
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		className: "flex min-w-0 flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, Z.jsx)("b", {
				hidden: a.length > 0,
				className: "text-body-medium text-text-primary",
				children: e.line
			}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			a.length ? /* @__PURE__ */ (0, Z.jsx)(Mn, {
========
			a.length ? /* @__PURE__ */ (0, Q.jsx)(Mn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				label: e.line,
				items: a.map((e) => {
					let n = zn(t, e);
					return {
						id: n,
						name: Je(e, "label"),
						provider: e.provider,
						providerLabel: e.provider_label,
						url: e.url,
						avatar: e.avatar_url,
						selectable: !e.known,
						picked: !e.known && !r.has(n),
						details: e.known ? Y("follow:addCreatorSource.alreadyFollowing") : Je(e, "evidence")
					};
				}),
				onPick: i
			}) : null,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			!a.length && !o.length && !c.length ? /* @__PURE__ */ (0, Z.jsx)(I, { children: l ? Y("follow:searchResults.hiddenByFilter") : Ln }) : null,
========
			!a.length && !o.length && !c.length ? /* @__PURE__ */ (0, Q.jsx)(I, { children: l ? X("follow:searchResults.hiddenByFilter") : Ln }) : null,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			o.map((t) => {
				let n = e.failures?.[t.provider];
				return /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, Z.jsx)(I, { children: n ? u(t.provider, n) : Je(t, "evidence") }), /* @__PURE__ */ (0, Z.jsx)(T, {
						href: t.url,
						children: Y("follow:shared.labeled", {
							label: Je(t, "label"),
							value: t.query
						})
					})]
				}, t.url);
			}),
			c.map(([e, t]) => /* @__PURE__ */ (0, Z.jsx)(I, { children: Y("follow:shared.labeled", {
				label: e,
				value: u(e, t)
			}) }, e))
		]
	});
}
function Un({ data: e, credentials: t, readOnly: n, toast: r }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let [i, a] = (0, X.useState)(""), [o, s] = (0, X.useState)(""), [l, u] = (0, X.useState)(/* @__PURE__ */ new Set()), [d, f] = (0, X.useState)(/* @__PURE__ */ new Set()), [p, m] = (0, X.useState)(""), [h, g] = (0, X.useState)(0), { job: _, running: v, outcome: y, start: b, dismiss: x } = cn({
		queryKey: P,
		queryFn: ({ signal: e }) => pt(e),
========
	let [i, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(/* @__PURE__ */ new Set()), [d, f] = (0, Z.useState)(/* @__PURE__ */ new Set()), [p, m] = (0, Z.useState)(""), [h, g] = (0, Z.useState)(0), { job: _, running: v, outcome: y, start: b, dismiss: x } = cn({
		queryKey: P,
		queryFn: ({ signal: e }) => dt(e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		start: (e) => Qt([e]),
		onStarted: () => f(/* @__PURE__ */ new Set()),
		onError: (e) => m(J(e)),
		onFinish: (e) => {
			e.status === "failed" && m(xt(e, "error") || Y("follow:addCreatorSource.searchFailed"));
		}
	}), S = (e) => {
		n || v || b.isPending || (m(""), s(e), a(e), b.mutate(e));
	}, C = y?.results || [], w = C.flatMap((e, t) => (e.candidates || []).filter((e) => !e.known && !l.has(e.provider)).map((e) => ({
		candidate: e,
		key: zn(t, e)
	})).filter((e) => !d.has(e.key))), ee = ln({
		mutationFn: async (e) => {
			let t = [], n = [];
			g(0);
			for (let r of e) {
				try {
					let e = await Fe(r.candidate);
					n.push(e.source);
				} catch (e) {
					t.push(Y("follow:shared.labeled", {
						label: r.candidate.label,
						value: J(e)
					}));
				}
				g((e) => e + 1);
			}
			if (n.length) try {
				await Zt(n);
			} catch (e) {
				t.push(J(e));
			}
			return {
				failures: t,
				sources: n
			};
		},
		onSuccess: (e) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			Nt(), e.failures.length ? m(St(e.failures)) : (m(""), x(), r(Y("follow:addCreatorSource.sourcesAdded", { count: e.sources.length })));
		},
		onError: (e) => m(J(e))
	}), te = e.suggestions || [], T = !o.includes("/");
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		"aria-label": Pn,
		className: Be({
========
			Nt(), e.failures.length ? m(bt(e.failures)) : (m(""), x(), r(X("follow:addCreatorSource.sourcesAdded", { count: e.sources.length })));
		},
		onError: (e) => m(J(e))
	}), te = e.suggestions || [], T = !o.includes("/");
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": Pn,
		className: ze({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Z.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: Pn
			}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			/* @__PURE__ */ (0, Z.jsx)(ae, {
				label: Y("follow:addCreatorSource.inputLabel"),
				placeholder: Nn,
				suggestionsLabel: Y("follow:addCreatorSource.suggestions"),
========
			/* @__PURE__ */ (0, Q.jsx)(ae, {
				label: X("follow:addCreatorSource.inputLabel"),
				placeholder: Nn,
				suggestionsLabel: X("follow:addCreatorSource.suggestions"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				value: i,
				setValue: a,
				search: S,
				kind: "creator",
				suggest: Bn,
				readOnly: n,
				busy: v || b.isPending,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				actions: /* @__PURE__ */ (0, Z.jsx)(Vn, {
========
				actions: /* @__PURE__ */ (0, Q.jsx)(Vn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					credentials: t,
					hidden: l,
					onHidden: u
				})
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [v || b.isPending ? /* @__PURE__ */ (0, Z.jsx)(ke, {
					embedded: !0,
					kind: Ne("follow-resolve"),
					label: xt(_) || (_?.total ? Y("follow:addCreatorSource.searchProgress", {
						checked: _.checked || 0,
						count: _.total
					}) : T ? Fn : In),
					value: _?.checked,
					total: _?.total
				}) : null, p ? /* @__PURE__ */ (0, Z.jsx)(R, {
					tone: "error",
					title: Y("follow:addJavFeed.notCompleted"),
					children: p
				}) : null]
			}),
			C.length ? /* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					/* @__PURE__ */ (0, Z.jsx)(F, { children: Y("follow:addCreatorSource.results") }),
					C.map((e, t) => /* @__PURE__ */ (0, Z.jsx)(Hn, {
========
					/* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:addCreatorSource.results") }),
					C.map((e, t) => /* @__PURE__ */ (0, Q.jsx)(Hn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						row: e,
						at: t,
						hidden: l,
						unpicked: d,
						onPick: (e, t) => f((n) => {
							let r = new Set(n);
							return t ? r.delete(e) : r.add(e), r;
						})
					}, `${e.line}-${t}`)),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => x(),
								children: Y("follow:shared.close")
							}),
							/* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "primary",
								size: "small",
								disabled: n || !w.length,
								...K(ee.isPending),
								onClick: () => ee.mutate(w),
								children: Y("follow:addCreatorSource.addSelected", { count: w.length })
							}),
							ee.isPending ? /* @__PURE__ */ (0, Z.jsx)("span", {
								role: "status",
								className: "text-body-2-regular text-text-secondary",
								children: Y("follow:addCreatorSource.addingProgress", {
									added: h,
									count: w.length
								})
							}) : null
						]
					})
				]
			}) : null,
			te.length ? /* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, Z.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: Y("follow:addCreatorSource.suggested")
				}), te.map((e) => /* @__PURE__ */ (0, Z.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: n,
					title: e.origin ? Y("follow:addCreatorSource.historyVisitsFrom", {
						count: e.visits,
						origin: e.origin
					}) : Y("follow:addCreatorSource.historyVisits", { count: e.visits }),
					onClick: () => S(e.name),
					children: e.name
				}, e.name))]
			}) : null
		]
	});
}
// src/react/follow-manage/add-feed.tsx
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Wn = Y("follow:addJavFeed.placeholder"), Gn = Y("follow:addJavFeed.title");
========
var Wn = X("follow:addJavFeed.placeholder"), Gn = X("follow:addJavFeed.title");
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
function Kn(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let { owner: e } of t) e && n.set(e.id, e.name);
	if (n.size > 1) return {
		text: Y("follow:addJavFeed.cardsSplitAcrossPeople", { names: St([...n.values()]) }),
		blocked: !0
	};
	let [r] = n.values();
	return r ? {
		text: Y("follow:addJavFeed.willAddUnder", { name: r }),
		blocked: !1
	} : e.known ? {
		text: Y("follow:addJavFeed.willAddUnderKnown", { name: e.known.name }),
		blocked: !1
	} : {
		text: Y("follow:addJavFeed.willCreate", { name: e.q }),
		blocked: !1
	};
}
async function qn(e, t) {
	let n = new URLSearchParams({
		q: e,
		kind: "performer",
		limit: "8"
	}), { groups: r } = await Ie(`/api/suggest?${n}`, t);
	return r.flatMap((e) => e.items.map((e) => ({
		group: Y("follow:addJavFeed.librarySuggestions"),
		value: e.value,
		matched: e.matched,
		portrait: {
			...e,
			id: e.entity_id
		}
	})));
}
async function Jn(e, t) {
	let { items: n } = await en(e, t);
	return n.map((e) => ({
		group: Y("follow:addJavFeed.onlineSuggestions"),
		value: e.name,
		matched: e.provider,
		portrait: {
			source_avatar_url: e.avatar_url,
			name: e.name
		}
	}));
}
function Yn({ name: e, names: t, record: n, subscription: r }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let i = t.filter((t) => t !== e), a = Y(r === "enabled" ? "follow:addJavFeed.sourceSubscribed" : r === "paused" ? "follow:shared.paused" : "follow:addJavFeed.sourceNotSubscribed");
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: "flex flex-wrap items-center gap-x-2 gap-y-1",
		children: [
			i.length ? /* @__PURE__ */ (0, Z.jsx)(Tn, { name: St(i) }) : null,
			n ? /* @__PURE__ */ (0, Z.jsx)(m, {
========
	let i = t.filter((t) => t !== e), a = X(r === "enabled" ? "follow:addJavFeed.sourceSubscribed" : r === "paused" ? "follow:shared.paused" : "follow:addJavFeed.sourceNotSubscribed");
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-wrap items-center gap-x-2 gap-y-1",
		children: [
			i.length ? /* @__PURE__ */ (0, Q.jsx)(Tn, { name: bt(i) }) : null,
			n ? /* @__PURE__ */ (0, Q.jsx)(m, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				variant: "caption",
				color: "neutral",
				children: n
			}) : null,
			/* @__PURE__ */ (0, Z.jsx)(m, {
				variant: "caption",
				color: r === "enabled" ? "lime" : "neutral",
				children: a
			})
		]
	});
}
function Xn(e, t) {
	let n = e.known, r = new Map((n?.sources || []).map((e) => [e.url, e])), i = [], a = [], o = [...e.candidates.map((e) => ({
		...e,
		provider: "javdb",
		providerLabel: "JavDB"
	})), ...(e.dmm_candidates ?? []).map((e) => ({
		...e,
		provider: "dmm",
		providerLabel: "DMM",
		record: ""
	}))];
	for (let e of o) {
		let o = `${e.provider}:${e.id}`, s = e.held_by?.name || e.names[0] || e.id, c = e.names.length ? e.names : r.get(e.url)?.names || [];
		(r.delete(e.url) || n && e.held_by?.id === n.id ? i : a).push({
			id: o,
			sourceId: e.id,
			owner: e.held_by ?? void 0,
			name: s,
			selectionName: [c[0] || s, e.record].filter(Boolean).join(" · "),
			provider: e.provider,
			providerLabel: e.providerLabel,
			url: e.url,
			avatar: e.avatar_url,
			portrait: e.portrait ?? void 0,
			selectable: e.subscription !== "enabled",
			picked: e.subscription === "enabled" || t.has(o),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			details: /* @__PURE__ */ (0, Z.jsx)(Yn, {
========
			details: /* @__PURE__ */ (0, Q.jsx)(Yn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				name: s,
				names: c,
				record: e.record,
				subscription: e.subscription
			})
		});
	}
	if (n) for (let e of r.values()) {
		let r = `${e.provider}:${e.id}`;
		i.push({
			...e,
			id: r,
			sourceId: e.id,
			owner: n,
			name: n.name,
			selectionName: e.names[0] || e.id,
			portrait: n.portrait,
			providerLabel: e.provider === "dmm" ? "DMM" : "JavDB",
			selectable: e.subscription !== "enabled",
			picked: e.subscription === "enabled" || t.has(r),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			details: /* @__PURE__ */ (0, Z.jsx)(Yn, {
========
			details: /* @__PURE__ */ (0, Q.jsx)(Yn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				name: n.name,
				names: e.names,
				subscription: e.subscription
			})
		});
	}
	return [...i, ...a];
}
function Zn({ readOnly: e, toast: t, onAdded: n, initialName: r = "" }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let [i, a] = (0, X.useState)(r), [o, l] = (0, X.useState)(null), [u, d] = (0, X.useState)(/* @__PURE__ */ new Set()), f = sn(), p = (0, X.useRef)(null), m = (0, X.useRef)(""), h = (e) => {
		l(null), d(/* @__PURE__ */ new Set()), f.run("lookup", (t) => Tt(e, t), (e) => {
========
	let [i, a] = (0, Z.useState)(r), [o, l] = (0, Z.useState)(null), [u, d] = (0, Z.useState)(/* @__PURE__ */ new Set()), f = sn(), p = (0, Z.useRef)(null), m = (0, Z.useRef)(""), h = (e) => {
		l(null), d(/* @__PURE__ */ new Set()), f.run("lookup", (t) => Ct(e, t), (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			l(e);
			let t = new Set(e.suggested), n = e.known?.sources.filter((e) => e.provider === "javdb") ?? [];
			d(new Set(e.candidates.filter((r) => r.subscription !== "enabled" && t.has(r.id) && (!n.length || r.held_by?.id === e.known?.id || n.some((e) => e.url === r.url))).map((e) => `javdb:${e.id}`)));
		});
	}, g = () => {
		l(null), d(/* @__PURE__ */ new Set()), f.setError("");
	};
	(0, X.useEffect)(() => {
		r && m.current !== r && (m.current = r, p.current?.scrollIntoView({ block: "start" }), a(r), h(r));
	}, [r]);
	let _ = () => {
		if (!o || !b || b.blocked) return;
		let e = y.filter((e) => e.provider === "javdb").map((e) => e.sourceId), r = y.filter((e) => e.provider === "dmm").map((e) => e.sourceId);
		f.run("follow", (t) => gt(o.q, e, r, o.dmm_selection, t), (e) => {
			t(e.created ? Y("follow:addJavFeed.createdAndSubscribed", { name: e.entity_name }) : Y("follow:addJavFeed.subscribed", { name: e.entity_name })), a(""), g(), n();
		});
	}, v = o ? Xn(o, u) : [], y = v.filter((e) => e.selectable && e.picked), b = o && y.length ? Kn(o, y) : null, x = v.some((e) => e.selectable), S = f.busy === "follow";
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		id: "add-jav-subscription",
		ref: p,
		"aria-label": Gn,
		className: Be({
========
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "add-jav-subscription",
		ref: p,
		"aria-label": Gn,
		className: ze({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			padding: "none",
			className: "flex scroll-mt-24 flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Z.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: /* @__PURE__ */ (0, Z.jsx)("span", {
					"data-copy-key": "follow.addJavFeed.title",
					children: Gn
				})
			}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			/* @__PURE__ */ (0, Z.jsx)(ae, {
				label: Y("follow:addJavFeed.actressName"),
				placeholder: Wn,
				suggestionsLabel: Y("follow:addJavFeed.suggestions"),
========
			/* @__PURE__ */ (0, Q.jsx)(ae, {
				label: X("follow:addJavFeed.actressName"),
				placeholder: Wn,
				suggestionsLabel: X("follow:addJavFeed.suggestions"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				value: i,
				setValue: a,
				search: h,
				kind: "performer",
				suggest: qn,
				suggestOnline: Jn,
				readOnly: e,
				busy: !!f.busy,
				lookup: { pending: f.busy === "lookup" }
			}),
			f.busy === "lookup" ? /* @__PURE__ */ (0, Z.jsx)(I, {
				role: "status",
				children: Y("follow:addJavFeed.searching")
			}) : null,
			f.error ? /* @__PURE__ */ (0, Z.jsx)(R, {
				tone: "error",
				title: Y("follow:addJavFeed.notCompleted"),
				children: f.error
			}) : null,
			o ? /* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					o.unavailable ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "warning",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						title: Y("follow:addJavFeed.javdbSearchFailed"),
========
						title: X("follow:addJavFeed.javdbSearchFailed"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						children: qt(o.unavailable_code ?? "", o.unavailable, o.unavailable_params)
					}) : null,
					o.dmm_unavailable ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "warning",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						title: Y("follow:addJavFeed.dmmSearchFailed"),
						children: qt(o.dmm_unavailable.error_code ?? "", o.dmm_unavailable.error, o.dmm_unavailable.error_params)
					}) : null,
					v.length ? /* @__PURE__ */ (0, Z.jsx)(Z.Fragment, { children: /* @__PURE__ */ (0, Z.jsx)(Mn, {
						label: Y("follow:addJavFeed.searchResults"),
========
						title: X("follow:addJavFeed.dmmSearchFailed"),
						children: qt(o.dmm_unavailable.error_code ?? "", o.dmm_unavailable.error, o.dmm_unavailable.error_params)
					}) : null,
					v.length ? /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: /* @__PURE__ */ (0, Q.jsx)(Mn, {
						label: X("follow:addJavFeed.searchResults"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						items: S ? v.map((e) => ({
							...e,
							selectable: !1
						})) : v,
						onPick: (e, t) => d((n) => {
							let r = new Set(n);
							return t ? r.add(e) : r.delete(e), r;
						})
					}) }) : !o.unavailable && !o.dmm_unavailable ? /* @__PURE__ */ (0, Z.jsx)(I, { children: Y("follow:addJavFeed.noMatch") }) : null,
					x ? /* @__PURE__ */ (0, Z.jsx)(I, {
						role: "status",
						children: b?.text ?? Y("follow:addJavFeed.pickCardsHint")
					}) : null,
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: S,
							onClick: g,
							children: Y("follow:shared.close")
						}), x ? /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "primary",
							size: "small",
							disabled: e || !b || b.blocked,
							leadingIcon: S ? s : void 0,
							...K(S),
							onClick: _,
							children: Y("follow:addJavFeed.subscribePicked", { count: y.length })
						}) : null]
					})
				]
			}) : null
		]
	});
}
// src/react/follow-manage/alias-rename-dialog.tsx
function Qn({ group: e, close: t, receipt: n }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	return /* @__PURE__ */ (0, Z.jsx)(de, {
========
	return /* @__PURE__ */ (0, Q.jsx)(de, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		isOpen: !!e,
		onOpenChange: (e) => {
			e || t();
		},
		width: "form",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		label: Y("follow:creatorAliases.rename"),
		children: e ? /* @__PURE__ */ (0, Z.jsx)($n, {
========
		label: X("follow:creatorAliases.rename"),
		children: e ? /* @__PURE__ */ (0, Q.jsx)($n, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			group: e,
			close: t,
			receipt: n
		}, e.canonical_key) : null
	});
}
function $n({ group: e, close: t, receipt: n }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let [r, i] = (0, X.useState)(e.canonical_name), a = sn();
	return /* @__PURE__ */ (0, Z.jsxs)("form", {
		onSubmit: (i) => {
			i.preventDefault(), r.trim() && r.trim() !== e.canonical_name && a.run("rename", (t) => Lt(e.canonical_key, r.trim(), t), () => {
				Nt(), n(Y("follow:creatorAliases.renamed", { name: r.trim() })), t();
========
	let [r, i] = (0, Z.useState)(e.canonical_name), a = sn();
	return /* @__PURE__ */ (0, Q.jsxs)("form", {
		onSubmit: (i) => {
			i.preventDefault(), r.trim() && r.trim() !== e.canonical_name && a.run("rename", (t) => Lt(e.canonical_key, r.trim(), t), () => {
				Nt(), n(X("follow:creatorAliases.renamed", { name: r.trim() })), t();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			});
		},
		className: "flex min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, Z.jsx)(fe, {
				title: Y("follow:creatorAliases.rename"),
				onClose: t
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				"data-modal-body": "footer",
				"data-modal-content": "",
				className: "flex flex-col gap-4 overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("p", {
						className: "text-body-2-regular wrap-anywhere text-text-secondary",
						children: [Y("follow:creatorAliases.currentName"), e.canonical_name]
					}),
					/* @__PURE__ */ (0, Z.jsx)(ce, {
						"aria-label": Y("follow:creatorAliases.displayName"),
						autoFocus: !0,
						value: r,
						onChange: i
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, Z.jsx)(F, { children: Y("follow:creatorAliases.chooseExisting") }), /* @__PURE__ */ (0, Z.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: e.aliases.map((e) => /* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => i(e.name),
								children: e.name
							}, e.key))
						})]
					}),
					/* @__PURE__ */ (0, Z.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: Y("follow:creatorAliases.renameHint")
					}),
					a.error ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "error",
						children: a.error
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("footer", {
				"data-modal-footer": "actions",
				children: [/* @__PURE__ */ (0, Z.jsx)(c, {
					variant: "secondary",
					onClick: t,
					children: Y("follow:shared.cancel")
				}), /* @__PURE__ */ (0, Z.jsx)(c, {
					type: "submit",
					variant: "primary",
					disabled: !r.trim() || r.trim() === e.canonical_name,
					...K(!!a.busy),
					children: Y("follow:creatorAliases.rename")
				})]
			})
		]
	});
}
// src/react/follow-manage/alias-manager.tsx
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var er = (e) => Y("follow:creatorAliases.removeBody", { alias: e }), tr = tn({
	rowSelectionFeature: Ht,
	rowSortingFeature: Wt,
	rowPaginationFeature: Vt,
	columnVisibilityFeature: Xe,
	columnOrderingFeature: Ye,
	sortedRowModel: $e(),
	paginatedRowModel: q()
========
var er = (e) => X("follow:creatorAliases.removeBody", { alias: e }), tr = tn({
	rowSelectionFeature: Ht,
	rowSortingFeature: Wt,
	rowPaginationFeature: Vt,
	columnVisibilityFeature: Ye,
	columnOrderingFeature: Je,
	sortedRowModel: q(),
	paginatedRowModel: Qe()
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
}), nr = tr, rr = {
	id: "select",
	label: Y("follow:shared.select"),
	width: 48,
	min: 48,
	max: 48,
	required: !0
}, ir = {
	id: "canonical",
	label: Y("follow:creatorAliases.displayName"),
	width: 280,
	min: 240,
	required: !0,
	flex: !0
}, ar = [
	rr,
	ir,
	{
		id: "alias",
		label: Y("follow:creatorAliases.platformAlias"),
		width: 240
	},
	{
		id: "evidence",
		label: Y("follow:creatorAliases.evidence"),
		width: 320
	},
	{
		id: "actions",
		label: Y("follow:shared.actions"),
		width: 112
	}
], or = [
	rr,
	ir,
	{
		id: "aliases",
		label: Y("follow:creatorAliases.platformAlias"),
		width: 400
	},
	{
		id: "actions",
		label: Y("follow:shared.actions"),
		width: 184,
		min: 168
	}
], sr = (e) => e.alias;
function cr(e, t, n) {
	let r = n ? `name:${n}` : "", i = r && e.find((e) => e.author_key === r) || e.find((e) => e.author_name === t || e.entity_name === t);
	return i ? e.filter((e) => e.author_key === i.author_key) : [];
}
function lr({ sources: e, name: t, canonicalKey: n }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	return /* @__PURE__ */ (0, Z.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, Z.jsx)(Cn, {
========
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			group: cr(e, t, n),
			name: t
		}), /* @__PURE__ */ (0, Z.jsx)("b", {
			className: "text-body-medium",
			children: t
		})]
	});
}
function ur({ groups: a, suggestions: o, sources: s = [], readOnly: l, toast: u }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let d = vn("alias-suggestions", ar), m = vn("alias-saved", or), [h, g] = (0, X.useState)(null), [_, v] = (0, X.useState)({}), [T, ne] = (0, X.useState)({}), E = un(() => {
========
	let d = vn("alias-suggestions", ar), m = vn("alias-saved", or), [h, g] = (0, Z.useState)(null), [_, v] = (0, Z.useState)({}), [T, ne] = (0, Z.useState)({}), E = un(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		v({}), ne({});
	});
	(0, X.useEffect)(() => {
		(Object.values(_).some(Boolean) || Object.values(T).some(Boolean)) && it();
	}, [_, T]);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let re = yn(() => v({})), D = yn(() => ne({})), [O, k] = (0, X.useState)([]), [A, ie] = (0, X.useState)([]), [j, M] = mn("alias-suggestions"), [N, P] = mn("alias-saved"), ae = (0, X.useRef)(null), oe = (0, X.useRef)(null), [I, le] = (0, X.useState)(""), [L, ue] = (0, X.useState)(""), de = I.trim().toLocaleLowerCase(), fe = L.trim().toLocaleLowerCase(), R = _n(de ? o.filter((e) => [e.canonical, e.alias].some((e) => e.toLocaleLowerCase().includes(de))) : o, {
		canonical: {
			values: (e) => e.canonical,
			option: (e) => ({ leading: () => /* @__PURE__ */ (0, Z.jsx)(Cn, {
========
	let re = yn(() => v({})), D = yn(() => ne({})), [O, k] = (0, Z.useState)([]), [A, ie] = (0, Z.useState)([]), [j, M] = mn("alias-suggestions"), [N, P] = mn("alias-saved"), ae = (0, Z.useRef)(null), oe = (0, Z.useRef)(null), [I, le] = (0, Z.useState)(""), [L, ue] = (0, Z.useState)(""), de = I.trim().toLocaleLowerCase(), fe = L.trim().toLocaleLowerCase(), R = _n(de ? o.filter((e) => [e.canonical, e.alias].some((e) => e.toLocaleLowerCase().includes(de))) : o, {
		canonical: {
			values: (e) => e.canonical,
			option: (e) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				group: cr(s, e),
				name: e,
				small: !0
			}) })
		},
		alias: {
			values: (e) => e.alias,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Z.jsx)(Cn, {
========
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				group: cr(s, t?.canonical ?? e),
				name: e,
				small: !0
			}) })
		},
		evidence: { values: (e) => qt(e.evidence_code ?? "", e.evidence, e.evidence_params) }
	}, () => M((e) => ({
		...e,
		pageIndex: 0
	}))), pe = _n(fe ? a.filter((e) => [e.canonical_name, ...e.aliases.map((e) => e.name)].some((e) => e.toLocaleLowerCase().includes(fe))) : a, {
		canonical: {
			values: (e) => e.canonical_name,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Z.jsx)(Cn, {
========
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				group: cr(s, e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		},
		aliases: {
			values: (e) => e.aliases.map((e) => e.name),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Z.jsx)(Cn, {
========
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				group: cr(s, t?.canonical_name ?? e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		}
	}, () => P((e) => ({
		...e,
		pageIndex: 0
	}))), me = {
		...j,
		pageIndex: Math.min(j.pageIndex, Math.max(0, Math.ceil(R.items.length / j.pageSize) - 1))
	}, he = {
		...N,
		pageIndex: Math.min(N.pageIndex, Math.max(0, Math.ceil(pe.items.length / N.pageSize) - 1))
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, [ge, B] = (0, X.useState)(""), [_e, ve] = (0, X.useState)(""), [V, be] = (0, X.useState)(""), H = ln({
========
	}, [ge, B] = (0, Z.useState)(""), [_e, ve] = (0, Z.useState)(""), [V, be] = (0, Z.useState)(""), H = ln({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		mutationFn: async (e) => {
			let t = 0;
			for (let n of e) {
				try {
					await Pe(n.canonical, n.alias);
				} catch (n) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					throw t && Nt(), Error(Y("follow:creatorAliases.mergePartialError", {
========
					throw t && Nt(), Error(X("follow:creatorAliases.mergePartialError", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						error: J(n),
						count: e.length - t
					}));
				}
				t += 1;
			}
			return {
				done: t,
				items: e
			};
		},
		onSuccess: () => {
			B(""), v({}), Nt();
		},
		onError: (e) => B(J(e))
	}), xe = ln({
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		mutationFn: (e) => Pe(e.canonical, e.alias),
		onSuccess: () => {
			B(""), ve(""), be(""), Nt(), u(Y("follow:creatorAliases.saved"));
========
		mutationFn: (e) => Ne(e.canonical, e.alias),
		onSuccess: () => {
			B(""), ve(""), be(""), Nt(), u(X("follow:creatorAliases.saved"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		},
		onError: (e) => B(J(e))
	}), U = ln({
		mutationFn: async (e) => {
			let t = typeof e == "string" ? [e] : e, n = 0;
			try {
				for (let e of t) await Pt(e), n += 1;
			} catch (e) {
				throw Error(Y("follow:creatorAliases.removePartialError", {
					error: J(e),
					removed: n,
					count: t.length - n
				}));
			} finally {
				Nt();
			}
		},
		onSuccess: (e, t) => {
			B(""), ne({}), typeof t == "string" && u(Y("follow:creatorAliases.removed"));
		},
		onError: (e) => B(J(e))
	}), W = {
		receipt: u,
		failure: (e) => B(J(e))
	}, Se = (e, t) => ({
		key: e ? "merge-all" : "merge",
		reversal: "undo",
		label: Y(e ? "follow:creatorAliases.mergeAllCount" : "follow:creatorAliases.mergeSelectedCount", { count: t }),
		confirm: (t) => ({
			title: Y(e ? "follow:creatorAliases.mergeAllTitle" : "follow:creatorAliases.mergeSelectedTitle"),
			body: Y("follow:creatorAliases.mergeBody", {
				count: t.length,
				pairs: St(t.map((e) => Y("follow:creatorAliases.mergePair", {
					alias: Mt(e.alias),
					canonical: Mt(e.canonical)
				})))
			}),
			confirmLabel: Y(e ? "follow:creatorAliases.mergeAllConfirm" : "follow:creatorAliases.mergeSelectedConfirm")
		}),
		run: async (e) => {
			let { done: t } = await H.mutateAsync([...e]);
			return async () => {
				for (let n of e.slice(0, t)) await Pt(n.alias);
				await Nt();
			};
		},
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		receipt: (e) => Y("follow:creatorAliases.merged", { count: e.length })
	}), Ce = (e, t) => {
========
		receipt: (e) => X("follow:creatorAliases.merged", { count: e.length })
	}), De = (e, t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		e.length && Gt(Se(t, e.length), e, W).catch(W.failure);
	}, Oe = {
		key: "remove",
		reversal: "undo",
		label: Y("follow:creatorAliases.removeSelectedCount", { count: 0 }),
		confirm: (e) => ({
			title: Y("follow:creatorAliases.removeSelectedTitle"),
			body: Y("follow:creatorAliases.removeSelectedBody", { count: e.length }),
			items: e.map((e) => e.name),
			confirmLabel: Y("follow:creatorAliases.removeSelectedConfirm")
		}),
		run: async (e) => (await U.mutateAsync(e.map((e) => e.name)), async () => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			for (let t of e) await Pe(t.canonical, t.name);
			await Nt();
		}),
		receipt: () => Y("follow:creatorAliases.removed")
	}, ke = (e) => void Ze({
		title: Y("follow:creatorAliases.removeTitle"),
		body: er(e),
		confirmLabel: Y("follow:creatorAliases.removeTitle"),
========
			for (let t of e) await Ne(t.canonical, t.name);
			await Nt();
		}),
		receipt: () => X("follow:creatorAliases.removed")
	}, ke = (e) => void Xe({
		title: X("follow:creatorAliases.removeTitle"),
		body: er(e),
		confirmLabel: X("follow:creatorAliases.removeTitle"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		onConfirm: () => U.mutateAsync(e)
	}), G = (0, X.useRef)({
		sources: s,
		readOnly: l,
		merging: H.isPending,
		removing: U.isPending,
		merge: Ce,
		remove: ke,
		rename: g
	});
	G.current = {
		sources: s,
		readOnly: l,
		merging: H.isPending,
		removing: U.isPending,
		merge: Ce,
		remove: ke,
		rename: g
	};
	let Ae = (0, X.useMemo)(() => {
		let e = Qe();
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Z.jsx)(De, {
					table: e.table,
					label: Y("follow:creatorAliases.selectAllPending")
				}),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					"aria-label": Y("follow:creatorAliases.selectPendingRow", {
						alias: e.row.original.alias,
						name: e.row.original.canonical
					}),
					onChange: (t) => e.row.toggleSelected(t)
				})
			}),
			e.accessor("canonical", {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				header: Y("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(lr, {
========
				header: X("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(lr, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					sources: G.current.sources,
					name: e.getValue()
				})
			}),
			e.accessor("alias", {
				header: Y("follow:creatorAliases.platformAlias"),
				cell: (e) => e.getValue()
			}),
			e.accessor((e) => qt(e.evidence_code ?? "", e.evidence, e.evidence_params), {
				id: "evidence",
				header: Y("follow:creatorAliases.evidence"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: e.getValue()
				})
			}),
			e.display({
				id: "actions",
				header: Y("follow:shared.actions"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: G.current.readOnly,
					...K(G.current.merging),
					onClick: () => G.current.merge([e.row.original], !1),
					children: Y("follow:shared.merge")
				})
			})
		]);
	}, []), Me = (0, X.useMemo)(() => {
		let e = Qe();
		return e.columns([
			e.display({
				id: "select",
				header: ({ table: e }) => /* @__PURE__ */ (0, Z.jsx)(De, {
					table: e,
					label: Y("follow:creatorAliases.selectAllSaved")
				}),
				cell: ({ row: e }) => /* @__PURE__ */ (0, Z.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					"aria-label": Y("follow:creatorAliases.selectSavedRow", { name: e.original.canonical_name }),
					isSelected: e.getIsSelected(),
					onChange: (t) => e.toggleSelected(t)
				})
			}),
			e.accessor("canonical_name", {
				id: "canonical",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				header: Y("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(lr, {
========
				header: X("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(lr, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					sources: G.current.sources,
					name: e.getValue(),
					canonicalKey: e.row.original.canonical_key
				})
			}),
			e.accessor("aliases", {
				header: Y("follow:creatorAliases.platformAlias"),
				sortFn: (e, t) => e.original.aliases.map((e) => e.name).join(" ").localeCompare(t.original.aliases.map((e) => e.name).join(" "), "zh-CN"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "flex flex-wrap items-center gap-1.5",
					children: e.getValue().map((e) => /* @__PURE__ */ (0, Z.jsxs)("span", {
						className: "inline-flex items-center gap-1 rounded-md bg-background-secondary-default px-1.5 py-1 text-caption-1-medium text-text-secondary",
						children: [e.name, /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "ghost",
							size: "xs",
							iconOnly: !0,
							leadingIcon: z,
							"aria-label": Y("follow:creatorAliases.removeAliasNamed", { name: e.name }),
							disabled: G.current.readOnly,
							...K(G.current.removing),
							onClick: () => G.current.remove(e.name)
						})]
					}, e.key))
				})
			}),
			e.display({
				id: "actions",
				header: Y("follow:shared.actions"),
				cell: ({ row: e }) => /* @__PURE__ */ (0, Z.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: G.current.readOnly,
					"aria-label": Y("follow:creatorAliases.renameRowLabel", { name: e.original.canonical_name }),
					onClick: () => G.current.rename(e.original),
					children: Y("follow:creatorAliases.rename")
				})
			})
		]);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, []), Ne = gn({
		features: tr,
		data: R.items,
		columns: Ae,
========
	}, []), Pe = gn({
		features: tr,
		data: R.items,
		columns: je,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		getRowId: sr,
		state: {
			rowSelection: _,
			sorting: O,
			pagination: me,
			columnOrder: d.columnOrder,
			columnVisibility: d.visibility
		},
		onColumnVisibilityChange: d.change,
		onRowSelectionChange: (e) => {
			re(), v(e);
		},
		onSortingChange: (e) => {
			k(e), M((e) => ({
				...e,
				pageIndex: 0
			}));
		},
		onPaginationChange: M,
		enableRowSelection: !0
	}), Fe = gn({
		features: nr,
		data: pe.items,
		columns: Me,
		getRowId: (e) => e.canonical_key,
		state: {
			rowSelection: T,
			sorting: A,
			pagination: he,
			columnOrder: m.columnOrder,
			columnVisibility: m.visibility
		},
		onColumnVisibilityChange: m.change,
		onRowSelectionChange: (e) => {
			D(), ne(e);
		},
		enableRowSelection: !0,
		onSortingChange: (e) => {
			ie(e), P((e) => ({
				...e,
				pageIndex: 0
			}));
		},
		onPaginationChange: P
	}), Ie = o.filter((e) => _[sr(e)]), Le = a.filter((e) => T[e.canonical_key]).flatMap((e) => e.aliases.map((t) => ({
		name: t.name,
		canonical: e.canonical_name
	}))), Re = hn((e) => o.find((t) => sr(t) === e), (e) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		let t = Ne.getRow(sr(e));
		return [Ut(t.getIsSelected(), () => t.toggleSelected()), {
			id: "merge",
			label: Y("follow:shared.merge"),
========
		let t = Pe.getRow(sr(e));
		return [Ut(t.getIsSelected(), () => t.toggleSelected()), {
			id: "merge",
			label: X("follow:shared.merge"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			icon: rn,
			disabled: l || H.isPending,
			run: () => Ce([e], !1)
		}];
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}), ze = hn((e) => a.find((t) => t.canonical_key === e), (e) => {
========
	}), Be = hn((e) => a.find((t) => t.canonical_key === e), (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		let t = Fe.getRow(e.canonical_key), n = e.aliases.map((t) => ({
			name: t.name,
			canonical: e.canonical_name
		}));
		return [
			{
				id: "rename",
				label: Y("follow:creatorAliases.rename"),
				icon: y,
				disabled: l,
				run: () => g(e)
			},
			Ut(t.getIsSelected(), () => t.toggleSelected()),
			{
				id: "remove",
				label: Y("follow:creatorAliases.removeRowAliases", { count: n.length }),
				icon: C,
				danger: !0,
				disabled: l || U.isPending || !n.length,
				run: async () => {
					await Gt(Oe, n, W);
				}
			}
		];
	}), Ve = K(H.isPending);
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		className: Be({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Z.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: Y("follow:creatorAliases.title")
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, Z.jsx)(F, { children: Y("follow:creatorAliases.addManually") }), /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ (0, Z.jsx)(ce, {
							"aria-label": Y("follow:creatorAliases.displayName"),
							placeholder: Y("follow:creatorAliases.displayNamePlaceholder"),
							value: _e,
							onChange: ve,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Z.jsx)(ce, {
							"aria-label": Y("follow:creatorAliases.platformAlias"),
							placeholder: Y("follow:creatorAliases.platformAlias"),
							value: V,
							onChange: be,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "primary",
							disabled: l || !_e.trim() || !V.trim(),
							...K(xe.isPending),
							onClick: () => xe.mutate({
								canonical: _e.trim(),
								alias: V.trim()
							}),
							children: Y("follow:creatorAliases.saveAlias")
						})
					]
				})]
			}),
			ge ? /* @__PURE__ */ (0, Z.jsx)(te, { children: ge }) : null,
			o.length ? /* @__PURE__ */ (0, Z.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: Re.onKeyDown,
				children: [
					Re.menu,
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Z.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Z.jsx)(F, { children: Y("follow:creatorAliases.pending") }), /* @__PURE__ */ (0, Z.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: Y("follow:creatorAliases.groupCount", { count: R.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Z.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Z.jsx)(se, {
									fullWidth: !0,
									label: Y("shell:dataTable.searchIn", { label: Y("follow:creatorAliases.pendingTable") }),
									value: I,
									onQuery: (e) => {
										le(e), M((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Z.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [
									/* @__PURE__ */ (0, Z.jsx)(c, {
										variant: "primary",
										size: "small",
										disabled: l || !R.items.length,
										...Ve,
										onClick: () => Ce(R.items, !0),
										children: Y("follow:creatorAliases.mergeAllCount", { count: R.items.length })
									}),
									/* @__PURE__ */ (0, Z.jsx)(S, {
										label: Y("follow:creatorAliases.pendingTable"),
										sorting: O,
										options: [
											{
												id: "canonical",
												label: Y("follow:creatorAliases.displayName")
											},
											{
												id: "alias",
												label: Y("follow:creatorAliases.platformAlias")
											},
											{
												id: "evidence",
												label: Y("follow:creatorAliases.evidence")
											}
										],
										onChange: (e) => {
											k(e), M((e) => ({
												...e,
												pageIndex: 0
											}));
										}
									}),
									/* @__PURE__ */ (0, Z.jsx)(Te, {
										preferences: d,
										label: Y("follow:creatorAliases.pendingTable")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, Z.jsx)(ye, {
						label: Y("follow:creatorAliases.pendingBulkActions"),
						visible: Ie.length > 0,
						count: Y("follow:creatorAliases.groupsSelected", { count: Ie.length }),
						actions: [{
							action: Se(!1, Ie.length),
							items: Ie,
							host: W,
							disabled: l || H.isPending
						}],
						children: /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: ot,
							children: Y("follow:shared.clearSelection")
						})
					}),
					/* @__PURE__ */ (0, Z.jsx)(x, {
						ref: ae,
						follow: !0,
						preferences: d,
						onRowClick: (e) => Ne.getRow(e)?.toggleSelected(),
						rectangleSelecting: E,
						onRectangle: H.isPending ? void 0 : (e, t) => Ne.setRowSelection({
							...t ? _ : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Z.jsxs)(we, {
							"aria-label": Y("follow:creatorAliases.pendingTable"),
							sortDescriptor: O[0] ? {
								column: O[0].id,
								direction: O[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => Ne.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Z.jsxs)(i, { children: [Ne.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Z.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [R.header(e.id, String(e.column.columnDef.header)) ?? ht(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Z.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Z.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Z.jsx)(Ee, {
									preferences: d,
									id: e.id
								})] })
							}, e.id)), /* @__PURE__ */ (0, Z.jsx)(t, {
								id: "remaining-space",
								"aria-label": Y("follow:shared.rowSpacer"),
								"data-table-space": "",
								width: d.spaceWidth,
								minWidth: 0
							})] }), /* @__PURE__ */ (0, Z.jsx)(e, {
								renderEmptyState: () => Y("shell:dataTable.empty"),
								children: Ne.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Z.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => Re.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Z.jsx)(r, { children: ht(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Z.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}),
					/* @__PURE__ */ (0, Z.jsx)(b, {
						label: Y("follow:creatorAliases.pendingTable"),
						unit: Y("follow:creatorAliases.groupUnit"),
						total: R.items.length,
						pagination: me,
						onChange: M,
						scrollTarget: ae
					})
				]
			}) : null,
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: ze.onKeyDown,
				children: [
					ze.menu,
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Z.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Z.jsx)(F, { children: Y("follow:creatorAliases.savedAliases") }), /* @__PURE__ */ (0, Z.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: Y("follow:creatorAliases.groupCount", { count: pe.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Z.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Z.jsx)(se, {
									fullWidth: !0,
									label: Y("shell:dataTable.searchIn", { label: Y("follow:creatorAliases.saved") }),
									value: L,
									onQuery: (e) => {
										ue(e), P((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Z.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [/* @__PURE__ */ (0, Z.jsx)(S, {
									label: Y("follow:creatorAliases.saved"),
									sorting: A,
									options: [{
										id: "canonical",
										label: Y("follow:creatorAliases.displayName")
									}, {
										id: "aliases",
										label: Y("follow:creatorAliases.platformAlias")
									}],
									onChange: (e) => {
										ie(e), P((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								}), /* @__PURE__ */ (0, Z.jsx)(Te, {
									preferences: m,
									label: Y("follow:creatorAliases.saved")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, Z.jsx)(ye, {
						label: Y("follow:creatorAliases.savedBulkActions"),
						visible: Le.length > 0,
						count: Y("follow:creatorAliases.aliasesSelected", { count: Le.length }),
						actions: [{
							action: {
								...Oe,
								label: Y("follow:creatorAliases.removeSelectedCount", { count: Le.length })
							},
							items: Le,
							host: W,
							disabled: l || U.isPending
						}],
						children: /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: ot,
							children: Y("follow:shared.clearSelection")
						})
					}),
					a.length ? /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsx)(x, {
						ref: oe,
						follow: !0,
						preferences: m,
						onRowClick: (e) => Fe.getRow(e)?.toggleSelected(),
						rectangleSelecting: E,
						onRectangle: U.isPending ? void 0 : (e, t) => Fe.setRowSelection({
							...t ? T : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Z.jsxs)(we, {
							"aria-label": Y("follow:creatorAliases.saved"),
							sortDescriptor: A[0] ? {
								column: A[0].id,
								direction: A[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => Fe.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Z.jsxs)(i, { children: [Fe.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Z.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...m.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [pe.header(e.id, String(e.column.columnDef.header)) ?? ht(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Z.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Z.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Z.jsx)(Ee, {
									preferences: m,
									id: e.id
								})] })
							}, e.id)), /* @__PURE__ */ (0, Z.jsx)(t, {
								id: "remaining-space",
								"aria-label": Y("follow:shared.rowSpacer"),
								"data-table-space": "",
								width: m.spaceWidth,
								minWidth: 0
							})] }), /* @__PURE__ */ (0, Z.jsx)(e, {
								renderEmptyState: () => Y("shell:dataTable.empty"),
								children: Fe.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Z.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => ze.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Z.jsx)(r, { children: ht(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Z.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}), /* @__PURE__ */ (0, Z.jsx)(b, {
						label: Y("follow:creatorAliases.saved"),
						unit: Y("follow:creatorAliases.groupUnit"),
						total: pe.items.length,
						pagination: he,
						onChange: P,
						scrollTarget: oe
					})] }) : /* @__PURE__ */ (0, Z.jsx)(ee, {
						size: "compact",
						icon: je,
						title: Y("follow:creatorAliases.emptyTitle"),
						actions: l ? void 0 : /* @__PURE__ */ (0, Z.jsx)(w, {
							target: `input[aria-label="${Y("follow:creatorAliases.displayName")}"]`,
							children: Y("follow:creatorAliases.addAlias")
						}),
						children: Y("follow:creatorAliases.emptyBody")
					})
				]
			}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			/* @__PURE__ */ (0, Z.jsx)(Qn, {
========
			/* @__PURE__ */ (0, Q.jsx)(Qn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				group: h,
				close: () => g(null),
				receipt: u
			})
		]
	});
}
// src/react/follow-manage/feed-sources.tsx
var dr = tn({
	rowPaginationFeature: Vt,
	rowSelectionFeature: Ht,
	rowSortingFeature: Wt,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	columnVisibilityFeature: Xe,
	columnOrderingFeature: Ye,
	sortedRowModel: $e(),
	paginatedRowModel: q()
}), fr = () => jt.invalidateQueries({
	queryKey: ne,
	exact: !0
}), Q = (e) => e.name || e.url, pr = (e) => e.kind.startsWith("javdb") ? "javdb" : e.kind.startsWith("dmm") ? "dmm" : mr(e.url);
========
	columnVisibilityFeature: Ye,
	columnOrderingFeature: Je,
	sortedRowModel: q(),
	paginatedRowModel: Qe()
}), fr = () => kt.invalidateQueries({
	queryKey: ne,
	exact: !0
}), $ = (e) => e.name || e.url, pr = (e) => e.kind.startsWith("javdb") ? "javdb" : e.kind.startsWith("dmm") ? "dmm" : mr(e.url);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
function mr(e) {
	try {
		return new URL(e).hostname.replace(/^www\./, "");
	} catch {
		return e;
	}
}
function hr({ source: e }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	return e.enabled ? e.last_error ? /* @__PURE__ */ (0, Z.jsx)(m, {
========
	return e.enabled ? e.last_error ? /* @__PURE__ */ (0, Q.jsx)(m, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		variant: "caption",
		color: "rose",
		children: Y("follow:feedSources.fetchFailed")
	}) : e.last_fetched_at ? /* @__PURE__ */ (0, Z.jsx)(m, {
		variant: "caption",
		color: "lime",
		children: Y("follow:shared.ok")
	}) : /* @__PURE__ */ (0, Z.jsx)(m, {
		variant: "caption",
		color: "gray",
		children: Y("follow:feedSources.notChecked")
	}) : /* @__PURE__ */ (0, Z.jsx)(m, {
		variant: "caption",
		color: "gray",
		children: Y("follow:shared.paused")
	});
}
function gr({ source: e }) {
	let t = e.entity_id ? {
		id: e.entity_id,
		has_image: !!e.has_image,
		image_version: e.image_version,
		avatar_focus: e.avatar_focus
	} : null;
	return /* @__PURE__ */ (0, Z.jsx)("span", {
		"aria-hidden": !0,
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-semibold text-text-secondary ${L}`,
		dangerouslySetInnerHTML: { __html: ze(Q(e), t, null, "performer") }
	});
}
var _r = (e, t) => e.entity_id !== null && t.has(e.entity_id) && e.page_name && e.page_name !== e.name ? e.page_name : "";
function vr(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let { entity_id: r } of e) r !== null && (t.has(r) ? n.add(r) : t.add(r));
	return n;
}
function yr(e, t) {
	let n = e.length === 1 ? e[0] : null;
	return Ze({
		title: n ? Y("follow:feedSources.removeOne") : Y("follow:feedSources.removeMany", { count: e.length }),
		body: n ? Y("follow:feedSources.removeOneBody", { name: Q(n) }) : Y("follow:feedSources.removeManyBody"),
		confirmLabel: Y(n ? "follow:feedSources.removeOne" : "follow:feedSources.removeSelected"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: t
	});
}
function br({ readOnly: a, toast: o, selection: s }) {
	let l = dn({
		queryKey: ne,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		queryFn: ({ signal: e }) => dt(e)
	}), u = sn(), d = vn(k, re), m = l.data, h = (0, X.useMemo)(() => m?.sources ?? [], [m]), [g, v] = (0, X.useState)(/* @__PURE__ */ new Set()), y = s?.ids ?? g, w = s?.onChange ?? v, [ee, T] = (0, X.useState)(1), [A, ie] = pn(k), [j, M] = (0, X.useState)([]), [N, P] = (0, X.useState)(""), F = (0, X.useMemo)(() => {
========
		queryFn: ({ signal: e }) => lt(e)
	}), u = sn(), d = vn(k, re), m = l.data, h = (0, Z.useMemo)(() => m?.sources ?? [], [m]), [g, v] = (0, Z.useState)(/* @__PURE__ */ new Set()), y = s?.ids ?? g, w = s?.onChange ?? v, [ee, T] = (0, Z.useState)(1), [A, ie] = pn(k), [j, M] = (0, Z.useState)([]), [N, P] = (0, Z.useState)(""), F = (0, Z.useMemo)(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		let e = N.toLocaleLowerCase();
		return e ? h.filter((t) => [
			Q(t),
			t.name,
			t.page_name || "",
			t.entity_name || "",
			t.url
		].join(" ").toLocaleLowerCase().includes(e)) : h;
	}, [h, N]), ae = _n(F, {
		name: {
			values: Q,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Z.jsx)(_, { person: {
				...t,
				id: t.entity_id,
				name: e
			} }) })
		},
		kind: {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			values: (e) => Je(e, "kind_label"),
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Z.jsx)(H, { site: pr(t) }) })
		},
		origin: {
			values: (e) => mr(e.url),
			option: (e, t) => ({ leading: /* @__PURE__ */ (0, Z.jsx)(H, { site: t ? pr(t) : e }) })
========
			values: (e) => qe(e, "kind_label"),
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(H, { site: pr(t) }) })
		},
		origin: {
			values: (e) => mr(e.url),
			option: (e, t) => ({ leading: /* @__PURE__ */ (0, Q.jsx)(H, { site: t ? pr(t) : e }) })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		},
		status: { values: (e) => e.enabled ? e.last_error ? Y("follow:feedSources.fetchFailed") : e.last_fetched_at ? Y("follow:shared.ok") : Y("follow:feedSources.notChecked") : Y("follow:shared.paused") },
		interval: { values: (e) => st(e.interval_minutes) },
		fetched: {
			range: "timestamp",
			value: (e) => e.last_fetched_at ? xn(e.last_fetched_at).getTime() / 1e3 : null
		},
		fresh: {
			range: "count",
			value: (e) => e.last_new_count
		}
	}, () => T(1)), I = kt(ae.items.length, A, ee);
	(0, X.useEffect)(() => {
		T((e) => Math.min(e, I.pages));
	}, [I.pages]), (0, X.useEffect)(() => {
		w((e) => {
			let t = new Set(h.map((e) => e.id)), n = new Set([...e].filter((e) => t.has(e)));
			return n.size === e.size ? e : n;
		});
	}, [h, w]);
	let ce = ln({
		mutationFn: async (e) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			let t = await Et(e.ids, 4, async (t) => {
========
			let t = await wt(e.ids, 4, async (t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				e.action === "remove" ? await Ft(t) : await Jt(t, e.action === "enabled");
			});
			return {
				...e,
				results: t
			};
		},
		onSuccess: (e) => {
			let t = e.results.filter((e) => !e.ok);
			if (w(/* @__PURE__ */ new Set()), fr(), t.length) {
				let e = t[0];
				u.setError(Y("follow:feedSources.writeFailed", {
					count: t.length,
					error: e.ok ? "" : J(e.error)
				}));
			}
		},
		onError: (e) => u.setError(J(e))
	}), le = {
		receipt: o,
		failure: (e) => u.setError(J(e))
	}, L = (e) => ({
		key: e ? "enable" : "pause",
		label: Y(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: Y(e ? "follow:feedSources.enableMany" : "follow:feedSources.pauseMany"),
			body: Y(e ? "follow:feedSources.enableManyBody" : "follow:feedSources.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => t.enabled !== e), { results: r } = await ce.mutateAsync({
				ids: n.map((e) => e.id),
				action: e ? "enabled" : "paused"
			}), i = n.filter((e, t) => r[t]?.ok);
			return async () => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				await Et(i.map((e) => e.id), 4, (t) => Jt(t, !e)), await fr();
========
				await wt(i.map((e) => e.id), 4, (t) => Jt(t, !e)), await fr();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			};
		},
		receipt: (t) => Y(e ? "follow:feedSources.enabledMany" : "follow:feedSources.pausedMany", { count: t.length })
	}), ue = {
		key: "remove",
		label: Y("follow:shared.remove"),
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: Y("follow:feedSources.removeMany", { count: e.length }),
			danger: !0,
			body: Y("follow:feedSources.removeManyBody"),
			confirmLabel: Y("follow:feedSources.removeSelected")
		}),
		run: async (e) => {
			await ce.mutateAsync({
				ids: e.map((e) => e.id),
				action: "remove"
			});
		},
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		receipt: (e) => Y("follow:feedSources.removedMany", { count: e.length })
	}, de = (0, X.useMemo)(() => vr(h), [h]), fe = (0, X.useRef)(null), z = (0, X.useRef)({
========
		receipt: (e) => X("follow:feedSources.removedMany", { count: e.length })
	}, de = (0, Z.useMemo)(() => vr(h), [h]), fe = (0, Z.useRef)(null), z = (0, Z.useRef)({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		readOnly: a,
		shared: de,
		busy: null,
		toggle: () => {},
		fetch: () => {},
		remove: () => {}
	});
	z.current = {
		readOnly: a,
		shared: de,
		busy: u.busy,
		toggle: (e, t) => void u.run(`enabled-${e.id}`, (n) => Jt(e.id, t, n), () => void fr()),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		fetch: (e) => void u.run(`check-${e.id}`, (t) => Ue(t, [e.id]), () => void fr()),
		remove: (e) => void yr([e], async () => {
			await Ft(e.id), o(Y("follow:feedSources.removedOne", { name: Q(e) })), fr();
========
		fetch: (e) => void u.run(`check-${e.id}`, (t) => He(t, [e.id]), () => void fr()),
		remove: (e) => void yr([e], async () => {
			await Ft(e.id), o(X("follow:feedSources.removedOne", { name: $(e) })), fr();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		})
	};
	let he = (0, X.useMemo)(() => {
		let e = Qe(), t = (e) => () => D[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Z.jsx)(De, {
					table: e.table,
					label: Y("follow:feedSources.selectPage"),
					page: !0
				}),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					onChange: (t) => e.row.toggleSelected(t),
					"aria-label": Y("follow:shared.selectNamed", { name: Q(e.row.original) })
				})
			}),
			e.accessor(Q, {
				id: "name",
				header: t("name"),
				cell: (e) => {
					let t = _r(e.row.original, z.current.shared);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					return /* @__PURE__ */ (0, Z.jsxs)("span", {
						className: "flex items-center gap-2 whitespace-nowrap text-body-medium text-text-primary",
						children: [
							/* @__PURE__ */ (0, Z.jsx)(gr, { source: e.row.original }),
							e.getValue(),
							t ? /* @__PURE__ */ (0, Z.jsx)(Tn, { name: t }) : null
========
					return /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex items-center gap-2 whitespace-nowrap text-body-medium text-text-primary",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(gr, { source: e.row.original }),
							e.getValue(),
							t ? /* @__PURE__ */ (0, Q.jsx)(Tn, { name: t }) : null
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						]
					});
				}
			}),
			e.accessor((e) => Je(e, "kind_label"), {
				id: "kind",
				header: t("kind"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "whitespace-nowrap",
					children: e.getValue()
				})
			}),
			e.accessor((e) => e.url, {
				id: "origin",
				header: t("origin"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsxs)("a", {
					href: e.getValue(),
					target: "_blank",
					rel: "noopener noreferrer",
					title: Y("follow:followDetail.viewOnSite"),
					className: "max-w-full text-text-primary underline-offset-2 hover:underline",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					children: [/* @__PURE__ */ (0, Z.jsx)(xe, {
						site: pr(e.row.original),
						label: mr(e.getValue())
					}), /* @__PURE__ */ (0, Z.jsx)(Ae, {
========
					children: [/* @__PURE__ */ (0, Q.jsx)(xe, {
						site: pr(e.row.original),
						label: mr(e.getValue())
					}), /* @__PURE__ */ (0, Q.jsx)(G, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})]
				})
			}),
			e.accessor((e) => e.last_error ? Y("follow:feedSources.fetchFailed") : e.enabled ? Y("follow:shared.enabled") : Y("follow:shared.paused"), {
				id: "status",
				header: t("status"),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(hr, { source: e.row.original })
========
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(hr, { source: e.row.original })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			}),
			e.accessor((e) => e.interval_minutes, {
				id: "interval",
				header: t("interval"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "whitespace-nowrap",
					children: st(e.getValue())
				})
			}),
			e.accessor((e) => e.last_fetched_at && Date.parse(e.last_fetched_at) || 0, {
				id: "fetched",
				header: t("fetched"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: e.row.original.last_fetched_at ? wt(e.row.original.last_fetched_at) : Y("follow:feedSources.neverFetched")
				})
			}),
			e.accessor((e) => e.last_new_count, {
				id: "fresh",
				header: t("fresh"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: Y("follow:feedSources.itemCount", { count: e.getValue() })
				})
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Z.jsx)(Ce, {
							"aria-label": Y("follow:shared.enableNamed", { name: Q(e.row.original) }),
							isSelected: e.row.original.enabled,
							isDisabled: z.current.readOnly,
							onChange: (t) => z.current.toggle(e.row.original, t)
						}),
						/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: tt,
							"aria-label": Y("follow:feedSources.fetchNamed", { name: Q(e.row.original) }),
							disabled: z.current.readOnly,
							...K(z.current.busy === `check-${e.row.original.id}`),
							onClick: () => z.current.fetch(e.row.original)
						}),
						/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: C,
							"aria-label": Y("follow:shared.removeNamed", { name: Q(e.row.original) }),
							disabled: z.current.readOnly,
							onClick: () => z.current.remove(e.row.original)
						})
					]
				})
			})
		]);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, []), ge = (0, X.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), B = gn({
========
	}, []), ge = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), B = gn({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		features: dr,
		data: ae.items,
		columns: he,
		getRowId: (e) => String(e.id),
		state: {
			rowSelection: ge,
			sorting: j,
			pagination: {
				pageIndex: I.page - 1,
				pageSize: A
			},
			columnOrder: d.columnOrder,
			columnVisibility: d.visibility
		},
		onColumnVisibilityChange: d.change,
		onSortingChange: (e) => {
			M(e), T(1);
		},
		enableRowSelection: !0,
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(ge) : e, n = new Set(Object.entries(t).filter(([, e]) => e).map(([e]) => Number(e)));
			n.size && s?.onActivate(), w(n);
		}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}), _e = () => void u.run("check", (e) => Ue(e), () => void fr()), ve = (e) => {
========
	}), _e = () => void u.run("check", (e) => He(e), () => void fr()), ve = (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		s?.onActivate(), w((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, be = h.filter((e) => y.has(e.id)), U = h.filter((e) => e.last_error), W = hn((e) => h.find((t) => String(t.id) === e), (e) => {
		let t = [{
			id: "select",
			label: Y(y.has(e.id) ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: Q(e) }),
			icon: V,
			run: () => ve(e.id)
		}];
		return e.url && t.unshift({
			id: "open",
			label: Y("follow:sourceView.openSource"),
			icon: Ae,
			run: () => {
				window.open(e.url, "_blank", "noopener,noreferrer");
			}
		}), a || t.push({
			id: "fetch",
			label: Y("follow:feedSources.fetchNamed", { name: Q(e) }),
			icon: tt,
			disabled: !!u.busy,
			run: () => z.current.fetch(e)
		}, {
			id: "enabled",
			label: Y(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
			icon: e.enabled ? pe : oe,
			disabled: !!u.busy,
			run: () => z.current.toggle(e, !e.enabled)
		}, {
			id: "remove",
			label: Y("follow:shared.removeNamed", { name: Q(e) }),
			icon: C,
			danger: !0,
			run: () => z.current.remove(e)
		}), t;
	});
	return m ? /* @__PURE__ */ (0, Z.jsx)("div", {
		className: "flex flex-col gap-3",
		children: /* @__PURE__ */ (0, Z.jsxs)("section", {
			"data-table-surface": "",
			"aria-label": Y("follow:feedSources.listLabel"),
			className: Be({
				padding: "none",
				className: E
			}),
			onKeyDown: W.onKeyDown,
			children: [
				W.menu,
				/* @__PURE__ */ (0, Z.jsxs)("div", {
					"data-responsive-toolbar": "",
					children: [
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							"data-toolbar-heading": "",
							children: [/* @__PURE__ */ (0, Z.jsx)("h3", {
								className: "text-title-2-medium text-text-primary",
								children: Y("follow:feedSources.title")
							}), /* @__PURE__ */ (0, Z.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: Y("follow:feedSources.summary", {
									count: h.length,
									unread: Number(m.unread) || 0
								})
							})]
						}),
						/* @__PURE__ */ (0, Z.jsx)("div", {
							"data-toolbar-search": "",
							children: /* @__PURE__ */ (0, Z.jsx)(se, {
								fullWidth: !0,
								label: Y("follow:feedSources.search"),
								value: N,
								onQuery: (e) => {
									P(e), T(1);
								}
							})
						}),
						/* @__PURE__ */ (0, Z.jsxs)("div", {
							"data-toolbar-actions": "",
							children: [
								/* @__PURE__ */ (0, Z.jsx)(c, {
									onClick: _e,
									disabled: a,
									...K(u.busy === "check"),
									children: Y("follow:feedSources.fetchNow")
								}),
								/* @__PURE__ */ (0, Z.jsx)(Te, {
									preferences: d,
									label: Y("follow:feedSources.title")
								}),
								/* @__PURE__ */ (0, Z.jsx)(S, {
									label: Y("follow:feedSources.title"),
									sorting: j,
									onChange: (e) => {
										M(e), T(1);
									},
									options: [
										"name",
										"kind",
										"origin",
										"status",
										"interval",
										"fetched",
										"fresh"
									].map((e) => ({
										id: e,
										label: D[e]
									}))
								})
							]
						})
					]
				}),
				U.length || u.error ? /* @__PURE__ */ (0, Z.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [U.length ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "error",
						title: Y("follow:feedSources.failedTitle", { count: U.length }),
						extra: /* @__PURE__ */ (0, Z.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: U.map((e) => /* @__PURE__ */ (0, Z.jsx)("li", {
								className: "min-w-0 truncate",
								title: Je(e, "last_error"),
								children: Y("follow:shared.labeled", {
									label: Q(e),
									value: at(Je(e, "last_error")) || Y("follow:shared.noReason")
								})
							}, e.id))
						}),
						children: Y("follow:feedSources.failedBody")
					}) : null, u.error ? /* @__PURE__ */ (0, Z.jsx)(te, { children: u.error }) : null]
				}) : null,
				/* @__PURE__ */ (0, Z.jsx)(ye, {
					visible: be.length > 0,
					label: Y("follow:feedSources.bulkActions"),
					count: Y("follow:feedSources.selectedCount", { count: be.length }),
					actions: [
						L(!0),
						L(!1),
						ue
					].map((e) => ({
						action: e,
						items: be,
						host: le,
						disabled: a || ce.isPending
					})),
					children: /* @__PURE__ */ (0, Z.jsx)(c, {
						variant: "ghost",
						size: "small",
						onClick: ot,
						children: Y("follow:shared.clearSelection")
					})
				}),
				h.length ? /* @__PURE__ */ (0, Z.jsx)(x, {
					ref: fe,
					follow: !0,
					preferences: d,
					onRowClick: (e) => ve(Number(e)),
					rectangleSelecting: y.size > 0,
					onRectangle: ce.isPending ? void 0 : (e, t) => B.setRowSelection({
						...t ? ge : {},
						...Object.fromEntries(e.map((e) => [e, !0]))
					}),
					children: /* @__PURE__ */ (0, Z.jsxs)(we, {
						"aria-label": Y("follow:feedSources.title"),
						sortDescriptor: j[0] ? {
							column: j[0].id,
							direction: j[0].desc ? "descending" : "ascending"
						} : void 0,
						onSortChange: (e) => B.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
						children: [/* @__PURE__ */ (0, Z.jsxs)(i, { children: [B.getHeaderGroups()[0].headers.map((e) => {
							let n = ht(e.column.columnDef.header, e.getContext());
							return /* @__PURE__ */ (0, Z.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "name",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [/* @__PURE__ */ (0, Z.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [ae.header(e.id, D[e.id] || e.id) ?? n, e.column.getCanSort() ? /* @__PURE__ */ (0, Z.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Z.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Z.jsx)(Ee, {
									preferences: d,
									id: e.id
								})] })
							}, e.id);
						}), /* @__PURE__ */ (0, Z.jsx)(t, {
							id: "remaining-space",
							"aria-label": Y("follow:shared.rowSpacer"),
							"data-table-space": "",
							width: d.spaceWidth,
							minWidth: 0
						})] }), /* @__PURE__ */ (0, Z.jsx)(e, {
							renderEmptyState: () => Y("shell:dataTable.empty"),
							children: B.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Z.jsxs)(n, {
								id: e.id,
								"data-follow-selected": e.getIsSelected() || void 0,
								"data-work-context-row": e.id,
								onContextMenu: (t) => W.onContextMenu?.(t, e.original, e.id),
								children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Z.jsx)(r, { children: ht(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Z.jsx)(r, { "data-table-space": "" })]
							}, e.id))
						})]
					})
				}) : null,
				h.length ? /* @__PURE__ */ (0, Z.jsx)(b, {
					label: Y("follow:feedSources.footerLabel"),
					total: I.total,
					unit: Y("follow:feedSources.unit"),
					pagination: {
						pageIndex: I.page - 1,
						pageSize: A
					},
					scrollTarget: fe,
					onChange: (e) => {
						ie(e.pageSize), T(e.pageIndex + 1);
					}
				}) : null,
				/* @__PURE__ */ (0, Z.jsx)("footer", {
					className: O,
					children: /* @__PURE__ */ (0, Z.jsx)("span", {
						role: "status",
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: Y("follow:feedSources.footerSummary", {
							unread: Number(m.unread) || 0,
							enabled: h.filter((e) => e.enabled).length,
							total: h.length
						})
					})
				})
			]
		})
	}) : l.error ? /* @__PURE__ */ (0, Z.jsx)(me, {
		titleKey: "follow:feedSources.loadFailed",
		query: l
	}) : /* @__PURE__ */ (0, Z.jsx)("div", {
		role: "status",
		"aria-label": Y("follow:feedSources.loading"),
		"data-skeleton": "",
		children: /* @__PURE__ */ (0, Z.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: ct() }
		})
	});
}
// src/react/follow-manage/source-list.tsx
var xr = tn({
	rowPaginationFeature: Vt,
	rowSelectionFeature: Ht,
	rowSortingFeature: Wt,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	columnVisibilityFeature: Xe,
	columnOrderingFeature: Ye,
	paginatedRowModel: q()
}), Sr = Object.fromEntries(Object.entries(d).map(([e, t]) => [t, e])), Cr = 740;
function wr() {
	let [e, t] = (0, X.useState)(!1), n = (0, X.useRef)(null), r = (0, X.useCallback)((e) => {
========
	columnVisibilityFeature: Ye,
	columnOrderingFeature: Je,
	paginatedRowModel: Qe()
}), Sr = Object.fromEntries(Object.entries(d).map(([e, t]) => [t, e])), Cr = 740;
function wr() {
	let [e, t] = (0, Z.useState)(!1), n = (0, Z.useRef)(null), r = (0, Z.useCallback)((e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		if (n.current?.disconnect(), !e) {
			n.current = null;
			return;
		}
		let r = new ResizeObserver(() => t(e.clientWidth < Cr));
		r.observe(e), n.current = r, t(e.clientWidth < Cr);
	}, []);
	return (0, X.useEffect)(() => () => n.current?.disconnect(), []), [r, e];
}
var Tr = {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	select: Y("follow:shared.select"),
	author: Y("follow:shared.creator"),
	source: Y("follow:followFeed.filterKindSource"),
	provider: Y("follow:shared.site"),
	status: Y("follow:shared.status"),
	checked: Y("follow:sourceList.colLastChecked"),
	actions: Y("follow:shared.actions")
========
	select: X("follow:shared.select"),
	author: X("follow:shared.creator"),
	source: X("follow:followFeed.filterKindSource"),
	provider: X("follow:shared.site"),
	status: X("follow:shared.status"),
	checked: X("follow:sourceList.colLastChecked"),
	actions: X("follow:shared.actions")
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
}, Er = Object.entries(Tr).map(([e, t]) => ({
	id: e,
	label: t,
	width: e === "select" ? 48 : e === "source" ? 320 : e === "author" ? 240 : e === "actions" ? 208 : 184,
	min: e === "select" ? 48 : e === "actions" ? 200 : e === "source" ? 320 : 112,
	max: e === "select" ? 48 : e === "source" ? 2e3 : 800,
	flex: e === "source",
	required: e === "select" || e === "source"
})), Dr = "timestamp", Or = Object.entries(Tr).map(([e, t]) => ({
	id: e,
	label: t,
	range: e === "checked" ? Dr : void 0
}));
function kr(e, t, n, r) {
	let i = [{
		id: "select",
		label: Y(t ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: e.label }),
		icon: V,
		run: () => n(!t)
	}];
	return e.url && i.unshift({
		id: "open",
		label: Y("follow:sourceView.openSource"),
		icon: Ae,
		run: () => {
			window.open(e.url, "_blank", "noopener,noreferrer");
		}
	}), r.readOnly || i.push({
		id: "check",
		label: Y("follow:sourceList.checkNamed", { name: e.label }),
		icon: tt,
		disabled: !e.enabled || r.busy,
		run: () => r.check([e.id])
	}, {
		id: "enabled",
		label: Y(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
		icon: e.enabled ? pe : oe,
		run: () => r.toggle(e, !e.enabled)
	}, {
		id: "remove",
		label: Y("follow:sourceList.unfollow"),
		icon: C,
		danger: !0,
		run: () => r.remove(e)
	}), i;
}
function Ar({ source: e, selected: t, onToggle: n, handlers: r }) {
	let i = bn(), o = () => ({
		key: e.id,
		operations: kr(e, t, n, r)
	});
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		"data-selected": t || void 0,
		"data-follow-source-row": "",
		"data-rectangle-key": e.id,
		className: "flex min-h-16 flex-wrap items-center gap-3 px-2 py-3 last:rounded-b-lg max-sm:gap-x-2",
		onContextMenu: (e) => i.onContextMenu(e, o()),
		onKeyDown: (e) => {
			(e.key === "ContextMenu" || e.shiftKey && e.key === "F10") && i.onKeyDown(e, o());
		},
		onClick: (e) => {
			qe(e, e.currentTarget) && n(!t);
		},
		children: [
			i.menu,
			/* @__PURE__ */ (0, Z.jsx)(f, {
				isSelected: t,
				onChange: n,
				"aria-label": Y("follow:shared.selectNamed", { name: e.label })
			}),
			/* @__PURE__ */ (0, Z.jsxs)("span", {
				className: "flex min-w-0 grow basis-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, Z.jsx)("span", {
					"data-follow-source-site": "",
					className: "flex shrink-0 items-center text-body-medium",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					children: /* @__PURE__ */ (0, Z.jsx)(En, { provider: e.provider })
				}), /* @__PURE__ */ (0, Z.jsx)(Dn, { source: e })]
			}),
			/* @__PURE__ */ (0, Z.jsx)(a, { children: e.provider_label }),
			/* @__PURE__ */ (0, Z.jsx)(On, { source: e }),
			e.last_error ? /* @__PURE__ */ (0, Z.jsxs)("span", {
========
					children: /* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider })
				}), /* @__PURE__ */ (0, Q.jsx)(Dn, { source: e })]
			}),
			/* @__PURE__ */ (0, Q.jsx)(a, { children: e.provider_label }),
			/* @__PURE__ */ (0, Q.jsx)(On, { source: e }),
			e.last_error ? /* @__PURE__ */ (0, Q.jsxs)("span", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				"data-follow-source-error": "",
				className: "flex min-w-0 basis-full gap-3 max-sm:gap-x-2 sm:order-last",
				children: [/* @__PURE__ */ (0, Z.jsx)("span", {
					"aria-hidden": !0,
					className: "w-4 shrink-0"
				}), /* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex min-w-0 grow gap-1.5",
					children: [/* @__PURE__ */ (0, Z.jsx)("span", {
						"aria-hidden": !0,
						className: "w-(--icon-inline) shrink-0 text-body-medium"
					}), /* @__PURE__ */ (0, Z.jsx)("span", {
						className: "min-w-0 grow",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						children: /* @__PURE__ */ (0, Z.jsx)(wn, { text: Je(e, "last_error") })
========
						children: /* @__PURE__ */ (0, Q.jsx)(wn, { text: qe(e, "last_error") })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, Z.jsxs)("span", {
				"data-follow-source-controls": "",
				className: "flex w-max max-w-full flex-none flex-wrap items-center gap-1.5 max-sm:w-full",
				children: [
					/* @__PURE__ */ (0, Z.jsx)("span", {
						className: "shrink-0 text-body-2-regular whitespace-nowrap text-text-secondary max-sm:mr-auto max-sm:text-caption-1-regular",
						children: Ke(e)
					}),
					/* @__PURE__ */ (0, Z.jsx)(Ce, {
						"aria-label": Y("follow:shared.enableNamed", { name: e.label }),
						isSelected: e.enabled,
						isDisabled: r.readOnly,
						onChange: (t) => r.toggle(e, t)
					}),
					/* @__PURE__ */ (0, Z.jsxs)("span", {
						className: "flex shrink-0 items-center gap-1",
						children: [/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: tt,
							"aria-label": Y("follow:sourceList.checkNamed", { name: e.label }),
							disabled: !e.enabled || r.readOnly,
							...K(r.busy),
							onClick: () => r.check([e.id])
						}), /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: C,
							"aria-label": Y("follow:shared.removeNamed", { name: e.label }),
							disabled: r.readOnly,
							onClick: () => r.remove(e)
						})]
					})
				]
			})
		]
	});
}
function jr({ group: e, name: t, open: n, selected: r, handlers: i, onOpen: o, onToggleGroup: s, onToggle: l }) {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let u = e.map((e) => e.id), d = e.filter((e) => e.enabled).map((e) => e.id), f = e.filter(yt).length, p = St([...new Set(e.map((e) => e.provider_label || e.provider))]), m = `follow-author-${e[0].id}`, _ = Kt(r, u);
	return /* @__PURE__ */ (0, Z.jsxs)("section", {
		"aria-label": Y("follow:sourceList.groupLabel", { name: t }),
		className: Be({
========
	let u = e.map((e) => e.id), d = e.filter((e) => e.enabled).map((e) => e.id), f = e.filter(_t).length, p = bt([...new Set(e.map((e) => e.provider_label || e.provider))]), m = `follow-author-${e[0].id}`, _ = Kt(r, u);
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": X("follow:sourceList.groupLabel", { name: t }),
		className: ze({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			variant: "raised",
			padding: "none",
			className: "flex flex-col overflow-hidden p-2"
		}),
		children: [/* @__PURE__ */ (0, Z.jsxs)("div", {
			"data-follow-author-header": !0,
			"data-open": n || void 0,
			className: "flex flex-wrap items-center gap-3 px-2 py-2.5",
			children: [
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Cn, {
========
				/* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					group: e,
					name: t
				}),
				/* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex min-w-0 grow basis-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, Z.jsx)("b", {
						className: "min-w-0 text-body-medium wrap-anywhere text-text-primary",
						children: t
					}), /* @__PURE__ */ (0, Z.jsxs)("span", {
						"data-follow-author-sites": "",
						className: "flex min-w-0 flex-wrap items-center gap-1 text-body-2-regular",
						title: p,
						children: [
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
							e.map((e) => /* @__PURE__ */ (0, Z.jsx)(En, { provider: e.provider }, e.id)),
							/* @__PURE__ */ (0, Z.jsx)(a, { children: Y("follow:sourceList.providers", { providers: p }) }),
							f ? /* @__PURE__ */ (0, Z.jsx)(Se, {
								tone: "error",
								className: "ml-1 shrink-0",
								children: Y("follow:shared.failedCount", { count: f })
========
							e.map((e) => /* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider }, e.id)),
							/* @__PURE__ */ (0, Q.jsx)(a, { children: X("follow:sourceList.providers", { providers: p }) }),
							f ? /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "ml-1 shrink-0 text-text-error-primary",
								children: X("follow:shared.failedCount", { count: f })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							}) : null
						]
					})]
				}),
				/* @__PURE__ */ (0, Z.jsxs)("span", {
					"data-follow-author-controls": "",
					className: "flex flex-none items-center gap-2 max-sm:w-full max-sm:justify-end",
					children: [/* @__PURE__ */ (0, Z.jsx)(c, {
						variant: "secondary",
						size: "small",
						iconOnly: !0,
						leadingIcon: tt,
						"aria-label": Y("follow:sourceList.checkGroup", { name: t }),
						disabled: !d.length || i.readOnly,
						...K(i.busy),
						onClick: () => i.check(d)
					}), /* @__PURE__ */ (0, Z.jsxs)("span", {
						className: "flex flex-none items-center gap-2",
						children: [/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							leadingIcon: V,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
							"aria-pressed": _.all ? "true" : _.some ? "mixed" : "false",
							"aria-label": Y(_.all ? "follow:sourceList.deselectGroup" : "follow:sourceList.selectGroup", { name: t }),
========
							"aria-label": X(_.all ? "follow:sourceList.deselectGroup" : "follow:sourceList.selectGroup", { name: t }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							onClick: () => s(!_.all),
							children: _.all ? Y("follow:shared.deselectAll") : Y("follow:shared.selectAll")
						}), /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							"aria-expanded": n,
							"aria-controls": m,
							leadingIcon: h,
							"aria-label": Y(n ? "follow:sourceList.collapseGroup" : "follow:sourceList.expandGroup", { name: t }),
							onClick: () => o(!n),
							children: Y(n ? "follow:shared.collapse" : "follow:shared.expand")
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, Z.jsx)(g, {
			id: m,
			open: n,
			"data-source-divider": !0,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			children: e.map((e) => /* @__PURE__ */ (0, Z.jsx)(Ar, {
========
			children: e.map((e) => /* @__PURE__ */ (0, Q.jsx)(Ar, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				source: e,
				handlers: i,
				selected: r.has(e.id),
				onToggle: (t) => l(e.id, t)
			}, e.id))
		})]
	});
}
function Mr(a) {
	let { data: o, sort: s, dir: l, page: m, layout: g, pageSize: _, selected: y, readOnly: S, onSort: w, onPage: te, onLayout: T, onPageSize: ne, onSelected: E, toast: re, openFollow: D } = a, O = (e, t) => E(/* @__PURE__ */ new Set([...t ? y : [], ...e.map(Number)])), k = fn(O, {
		selecting: a.selecting,
		start: "[data-source-divider]"
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}), j = o.sources, M = (0, X.useMemo)(() => o.author_aliases || [], [o.author_aliases]), N = o.counts || {}, [P, F] = (0, X.useState)(/* @__PURE__ */ new Set()), ae = (0, X.useRef)(null), [oe, I] = wr(), [ce, L] = (0, X.useState)(""), ue = (0, X.useMemo)(() => Le(j, s, l, M), [
========
	}), j = o.sources, M = (0, Z.useMemo)(() => o.author_aliases || [], [o.author_aliases]), N = o.counts || {}, [P, F] = (0, Z.useState)(/* @__PURE__ */ new Set()), ae = (0, Z.useRef)(null), [oe, I] = wr(), [ce, L] = (0, Z.useState)(""), ue = (0, Z.useMemo)(() => Ie(j, s, l, M), [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		j,
		s,
		l,
		M
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	]), de = (0, X.useMemo)(() => nn(ue, s, l, M), [
========
	]), de = (0, Z.useMemo)(() => nn(ue, s, l, M), [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		ue,
		s,
		l,
		M
	]), [fe, pe] = (0, X.useState)(""), z = (0, X.useMemo)(() => {
		let e = fe.toLocaleLowerCase();
		return e ? de.filter((t) => [
			t.author,
			t.source.label,
			t.source.provider_label,
			t.source.url || ""
		].join(" ").toLocaleLowerCase().includes(e)) : de;
	}, [de, fe]), me = _n(z, {
		author: {
			values: (e) => e.author,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Z.jsx)(Cn, {
========
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				group: t.group,
				name: e,
				small: !0
			}) })
		},
		source: {
			values: (e) => e.source.label,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Z.jsx)(En, { provider: t.source.provider }) })
		},
		provider: {
			values: (e) => e.source.provider_label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Z.jsx)(En, { provider: t.source.provider }) })
========
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(En, { provider: t.source.provider }) })
		},
		provider: {
			values: (e) => e.source.provider_label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(En, { provider: t.source.provider }) })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		},
		status: { values: (e) => $t(e.source) },
		checked: {
			range: Dr,
			value: (e) => e.source.last_checked_at ? xn(e.source.last_checked_at).getTime() / 1e3 : null
		}
	}, () => te(1)), B = (0, X.useMemo)(() => {
		let e = new Set(me.items.map((e) => e.source.id));
		return ue.flatMap((t) => {
			let n = t.filter((t) => e.has(t.id));
			return n.length ? [{
				key: String(t[0].author_key || t[0].id),
				name: Re(t, M),
				sources: n
			}] : [];
		});
	}, [
		M,
		me.items,
		ue
	]), { job: V, running: be, outcome: H, start: xe } = cn({
		queryKey: A,
		taskKey: ie,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		queryFn: ({ signal: e }) => lt(e),
		start: (e) => Zt(e),
		onError: (e) => L(J(e)),
		onFinish: (e) => {
			Nt(), re(e.status === "failed" ? xt(e, "error") || Y("follow:followCheck.checkFailed") : We(e));
		}
	}), W = (e) => {
		be || xe.isPending || (L(""), xe.mutate(e));
	}, Se = (e, t) => E(an(y, [e], t)), Oe = (e, t) => E(an(y, e, t)), Ae = ln({
		mutationFn: (e) => It(e),
		onSuccess: (e, t) => {
			nt([t]), E(an(y, [t], !1)), re(Y("follow:sourceList.unfollowed"));
========
		queryFn: ({ signal: e }) => ct(e),
		start: (e) => Zt(e),
		onError: (e) => L(J(e)),
		onFinish: (e) => {
			Nt(), re(e.status === "failed" ? yt(e, "error") || X("follow:followCheck.checkFailed") : Ue(e));
		}
	}), W = (e) => {
		be || xe.isPending || (L(""), xe.mutate(e));
	}, De = (e, t) => E(an(y, [e], t)), G = (e, t) => E(an(y, e, t)), Ae = ln({
		mutationFn: (e) => It(e),
		onSuccess: (e, t) => {
			tt([t]), E(an(y, [t], !1)), re(X("follow:sourceList.unfollowed"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		},
		onError: (e) => L(J(e))
	}), je = ln({
		mutationFn: (e) => Yt(e.id, e.enabled),
		onSuccess: (e, t) => {
			At(t.id, { enabled: t.enabled }), L("");
		},
		onError: (e) => L(J(e))
	}), Me = (e) => void Ze({
		title: Y("follow:sourceList.unfollow"),
		body: Y("follow:sourceList.unfollowBody"),
		confirmLabel: Y("follow:sourceList.unfollow"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: () => Ae.mutateAsync(e.id)
	}), Pe = ln({
		mutationFn: async (e) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			let t = await Et(e.ids, 4, async (t) => {
========
			let t = await wt(e.ids, 4, async (t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				e.action === "remove" ? await It(t) : await Yt(t, e.action === "enabled");
			});
			return {
				...e,
				done: e.ids.filter((e, n) => t[n]?.ok),
				results: t
			};
		},
		onSuccess: (e) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			if (e.action === "remove") nt(e.done);
			else for (let t of e.done) At(t, { enabled: e.action === "enabled" });
========
			if (e.action === "remove") tt(e.done);
			else for (let t of e.done) Ot(t, { enabled: e.action === "enabled" });
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			E(an(y, e.done, !1));
			let t = e.results.filter((e) => !e.ok);
			t.length ? L(Y("follow:sourceList.bulkPartialFail", {
				failed: t.length,
				total: e.ids.length,
				error: J(t[0]?.error)
			})) : L("");
		},
		onError: (e) => L(J(e))
	}), Fe = ln({
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		mutationFn: Dt,
		onSuccess: (e) => {
			Nt(), e.failed ? L(Y("follow:sourceList.bulkMarkFailed", {
========
		mutationFn: Tt,
		onSuccess: (e) => {
			Nt(), e.failed ? L(X("follow:sourceList.bulkMarkFailed", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				failed: e.failed,
				total: e.total,
				error: J(e.error)
			})) : L("");
		},
		onError: (e) => L(J(e))
	}), Ie = {
		receipt: re,
		failure: (e) => L(J(e))
	}, ze = (e) => ({
		key: e ? "enable" : "pause",
		label: Y(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: Y(e ? "follow:sourceList.enableMany" : "follow:sourceList.pauseMany"),
			body: Y(e ? "follow:sourceList.enableManyBody" : "follow:sourceList.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => j.find((e) => e.id === t)?.enabled !== e), { done: r } = await Pe.mutateAsync({
				ids: n,
				action: e ? "enabled" : "paused"
			});
			return async () => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				await Et(r, 4, (t) => Yt(t, !e));
				for (let t of r) At(t, { enabled: !e });
========
				await wt(r, 4, (t) => Yt(t, !e));
				for (let t of r) Ot(t, { enabled: !e });
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			};
		},
		receipt: (t) => Y(e ? "follow:sourceList.bulkEnabled" : "follow:sourceList.bulkPaused", { count: t.length })
	}), Ue = {
		key: "delete",
		label: Y("follow:shared.delete"),
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: Y("follow:sourceList.deleteManyTitle", { count: e.length }),
			danger: !0,
			body: Y("follow:sourceList.deleteManyBody"),
			confirmLabel: Y("follow:sourceList.deleteSelected")
		}),
		run: async (e) => {
			await Pe.mutateAsync({
				ids: [...e],
				action: "remove"
			});
		},
		receipt: (e) => Y("follow:sourceList.bulkDeleted", { count: e.length })
	}, qe = (e) => {
		let t = [];
		return {
			key: `mark-${e}`,
			label: Y(e === "seen" ? "follow:sourceList.markAllWatched" : "follow:sourceList.ignoreAll"),
			reversal: "undo",
			confirm: ([t]) => e === "seen" ? {
				title: Y("follow:followDetail.markSeen"),
				body: Y("follow:sourceList.markWatchedBody", { count: t })
			} : {
				title: Y("follow:sourceList.markIgnored"),
				body: Y("follow:sourceList.markIgnoredBody", { count: t }),
				recovery: Y("shell:batchFollow.ignoreRecovery")
			},
			run: async () => (t = (await Fe.mutateAsync(e)).marked, async () => {
				await on(t), await Nt();
			}),
			receipt: () => Y("follow:sourceList.bulkMarked", { count: t.length })
		};
	}, Ye = (e, t) => je.mutate({
		id: e.id,
		enabled: t
	}), Xe = (0, X.useRef)({
		check: W,
		toggle: Ye,
		remove: Me,
		busy: !1,
		readOnly: S
	});
	Xe.current = {
		check: W,
		toggle: Ye,
		remove: Me,
		busy: be || xe.isPending,
		readOnly: S
	};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let q = Xe.current, $e = hn((e) => j.find((t) => String(t.id) === e), (e) => kr(e, y.has(e.id), (t) => Se(e.id, t), q)), et = (0, X.useMemo)(() => {
		let e = Qe(), t = (e) => () => Tr[e] || e;
========
	let q = Qe.current, $e = hn((e) => j.find((t) => String(t.id) === e), (e) => kr(e, y.has(e.id), (t) => De(e.id, t), q)), rt = (0, Z.useMemo)(() => {
		let e = Ze(), t = (e) => () => Tr[e] || e;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Z.jsx)(De, {
					table: e.table,
					label: Y("follow:sourceList.selectPage"),
					page: !0
				}),
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					onChange: (t) => e.row.toggleSelected(t),
					"aria-label": Y("follow:shared.selectNamed", { name: e.row.original.source.label })
				})
			}),
			e.accessor((e) => e.author, {
				id: "author",
				header: t("author"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex min-w-0 items-center gap-2",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					children: [/* @__PURE__ */ (0, Z.jsx)(Cn, {
========
					children: [/* @__PURE__ */ (0, Q.jsx)(Cn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						group: e.row.original.group,
						name: e.row.original.author
					}), /* @__PURE__ */ (0, Z.jsx)("span", {
						className: "min-w-0 break-words",
						children: e.row.original.author
					})]
				})
			}),
			e.accessor((e) => e.source.label, {
				id: "source",
				header: t("source"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex min-w-0 flex-col gap-0.5",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					children: [/* @__PURE__ */ (0, Z.jsx)(Dn, { source: e.row.original.source }), e.row.original.source.last_error ? /* @__PURE__ */ (0, Z.jsx)(wn, { text: Je(e.row.original.source, "last_error") }) : null]
========
					children: [/* @__PURE__ */ (0, Q.jsx)(Dn, { source: e.row.original.source }), e.row.original.source.last_error ? /* @__PURE__ */ (0, Q.jsx)(wn, { text: qe(e.row.original.source, "last_error") }) : null]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				})
			}),
			e.accessor((e) => e.source.provider_label, {
				id: "provider",
				header: t("provider"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex items-center gap-1.5",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					children: [/* @__PURE__ */ (0, Z.jsx)(En, { provider: e.row.original.source.provider }), e.row.original.source.provider_label]
========
					children: [/* @__PURE__ */ (0, Q.jsx)(En, { provider: e.row.original.source.provider }), e.row.original.source.provider_label]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				})
			}),
			e.display({
				id: "status",
				header: t("status"),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				cell: (e) => /* @__PURE__ */ (0, Z.jsx)(On, { source: e.row.original.source })
========
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(On, { source: e.row.original.source })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			}),
			e.accessor((e) => e.source.last_checked_at || "", {
				id: "checked",
				header: t("checked"),
				cell: (e) => Ke(e.row.original.source)
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Z.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Z.jsx)(Ce, {
							"aria-label": Y("follow:shared.enableNamed", { name: e.row.original.source.label }),
							isSelected: e.row.original.source.enabled,
							isDisabled: q.readOnly,
							onChange: (t) => Xe.current.toggle(e.row.original.source, t)
						}),
						/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: tt,
							"aria-label": Y("follow:sourceList.checkNamed", { name: e.row.original.source.label }),
							disabled: !e.row.original.source.enabled || q.readOnly,
							...K(q.busy),
							onClick: () => Xe.current.check([e.row.original.source.id])
						}),
						/* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: C,
							"aria-label": Y("follow:shared.removeNamed", { name: e.row.original.source.label }),
							disabled: q.readOnly,
							onClick: () => Xe.current.remove(e.row.original.source)
						})
					]
				})
			})
		]);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, [q]), it = (0, X.useMemo)(() => {
========
	}, [q]), ot = (0, Z.useMemo)(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		let e = Sr[s];
		return e ? [{
			id: e,
			desc: l === "desc"
		}] : [];
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, [s, l]), st = (0, X.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), ct = g === "table", ut = vn("follow-sources", Er), dt = kt(ct ? me.items.length : B.length, _, m), ft = gn({
========
	}, [s, l]), st = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), Y = g === "table", lt = vn("follow-sources", Er), ut = Dt(Y ? me.items.length : B.length, _, m), dt = gn({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		features: xr,
		data: me.items,
		columns: et,
		getRowId: (e) => String(e.source.id),
		state: {
			sorting: it,
			rowSelection: st,
			pagination: {
				pageIndex: dt.page - 1,
				pageSize: _
			},
			columnOrder: ut.columnOrder,
			columnVisibility: ut.visibility
		},
		onColumnVisibilityChange: ut.change,
		manualSorting: !0,
		enableRowSelection: !0,
		onSortingChange: (e) => {
			let t = (typeof e == "function" ? e(it) : e)[0];
			if (!t) return;
			let n = d[t.id];
			n && w(n, t.desc ? "desc" : "asc");
		},
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(st) : e;
			E(new Set(Object.entries(t).filter(([, e]) => e).map(([e]) => Number(e))));
		},
		onPaginationChange: (e) => {
			let t = {
				pageIndex: dt.page - 1,
				pageSize: _
			}, n = typeof e == "function" ? e(t) : e;
			n.pageSize === _ ? n.pageIndex !== t.pageIndex && te(n.pageIndex + 1) : ne(n.pageSize);
		}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}), pt = ft.getRowModel().rows, mt = ct ? pt.map((e) => e.original.source.id) : B.slice(dt.start, dt.end).flatMap(({ sources: e }) => e.map((e) => e.id)), gt = Kt(y, mt), _t = [...y], vt = He(H), yt = j.filter((e) => e.enabled && (e.last_status === "error" || e.last_status === "unauthorized")).map((e) => e.id), bt = Ve(H), St = B.length > 0 && B.every(({ key: e }) => P.has(e));
	return /* @__PURE__ */ (0, Z.jsxs)("div", {
		"data-table-surface": ct || void 0,
		className: Be({
========
	}), ft = dt.getRowModel().rows, mt = Y ? ft.map((e) => e.original.source.id) : B.slice(ut.start, ut.end).flatMap(({ sources: e }) => e.map((e) => e.id)), ht = Kt(y, mt), gt = [...y], _t = Ve(H), vt = j.filter((e) => e.enabled && (e.last_status === "error" || e.last_status === "unauthorized")).map((e) => e.id), bt = Be(H), xt = B.length > 0 && B.every(({ key: e }) => P.has(e));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": Y || void 0,
		className: ze({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		onKeyDown: $e.onKeyDown,
		children: [
			$e.menu,
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				ref: oe,
				"data-follow-toolbar": "",
				"data-responsive-toolbar": "",
				children: [
					/* @__PURE__ */ (0, Z.jsxs)("span", {
						"data-follow-toolbar-heading": "",
						"data-toolbar-heading": "",
						children: [/* @__PURE__ */ (0, Z.jsx)("h3", {
							className: "text-title-2-medium text-text-primary",
							children: Y("follow:followManageNav.list")
						}), /* @__PURE__ */ (0, Z.jsx)("span", {
							className: "text-body-2-regular text-text-secondary",
							children: N.new ? Y("follow:sourceList.sourceCountUnseen", {
								count: j.length,
								unseen: Number(N.new) || 0
							}) : Y("follow:sourceList.sourceCount", { count: j.length })
						})]
					}),
					/* @__PURE__ */ (0, Z.jsx)("div", {
						"data-toolbar-search": "",
						children: /* @__PURE__ */ (0, Z.jsx)(se, {
							fullWidth: !0,
							label: Y("follow:sourceList.search"),
							value: fe,
							onQuery: (e) => {
								pe(e), te(1);
							}
						})
					}),
					/* @__PURE__ */ (0, Z.jsxs)("div", {
						"data-follow-toolbar-actions": "",
						"data-toolbar-actions": "",
						children: [
							yt.length ? /* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "secondary",
								disabled: S,
								...K(q.busy),
								onClick: () => W(yt),
								children: Y("follow:sourceList.checkFailed")
							}) : null,
							/* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "primary",
								leadingIcon: tt,
								disabled: S,
								"aria-label": Y("follow:sourceList.checkAll"),
								iconOnly: I,
								...K(q.busy),
								onClick: () => W([]),
								children: Y("follow:sourceList.checkAll")
							}),
							/* @__PURE__ */ (0, Z.jsxs)("span", {
								"data-follow-toolbar-controls": "",
								className: "contents",
								children: [
									/* @__PURE__ */ (0, Z.jsxs)("span", {
										"data-button-group": !0,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
										role: "group",
										"aria-label": Y("follow:sourceList.layout"),
										children: [/* @__PURE__ */ (0, Z.jsx)(c, {
========
										role: "radiogroup",
										"aria-label": X("follow:sourceList.layout"),
										onKeyDown: jt,
										children: [/* @__PURE__ */ (0, Q.jsx)(c, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: G,
											"aria-label": le[0][1],
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
											"aria-pressed": !ct,
========
											...Mt(!Y),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
											onClick: () => T("default")
										}), /* @__PURE__ */ (0, Z.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: rt,
											"aria-label": le[1][1],
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
											"aria-pressed": ct,
========
											...Mt(Y),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
											onClick: () => T("table")
										})]
									}),
									ct ? /* @__PURE__ */ (0, Z.jsx)(Te, {
										preferences: ut,
										label: Y("follow:sourceList.tableLabel")
									}) : null,
									/* @__PURE__ */ (0, Z.jsxs)("span", {
										className: "flex flex-none items-center gap-2",
										children: [/* @__PURE__ */ (0, Z.jsx)(_e, {
											"aria-label": Y("follow:sourceList.sortLabel"),
											prefix: Y("follow:shared.sort"),
											selectedKey: s,
											onSelectionChange: (e) => {
												if (e === null) return;
												let t = String(e);
												w(t, he[t]);
											},
											children: ge.map(([e, t]) => /* @__PURE__ */ (0, Z.jsx)(ve, {
												id: e,
												children: t
											}, e))
										}), /* @__PURE__ */ (0, Z.jsx)(c, {
											variant: "secondary",
											iconOnly: !0,
											leadingIcon: U,
											"data-icon-state": l === "asc" ? "a" : "b",
											"aria-label": Xt(s, l),
											onClick: () => w(s, l === "asc" ? "desc" : "asc")
										})]
									}),
									ct ? null : /* @__PURE__ */ (0, Z.jsx)(c, {
										variant: "secondary",
										iconOnly: I,
										leadingIcon: h,
										"aria-expanded": !St,
										"aria-label": Y(St ? "follow:shared.expandAll" : "follow:shared.collapseAll"),
										onClick: () => F(St ? /* @__PURE__ */ new Set() : new Set(B.map(({ key: e }) => e))),
										children: Y(St ? "follow:shared.expandAll" : "follow:shared.collapseAll")
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, Z.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [
					be ? /* @__PURE__ */ (0, Z.jsx)(ke, {
						embedded: !0,
						kind: V?.older ? Ne("feed-scrape") : Ne("follow-check"),
						label: xt(V) || (V?.total ? Y(V.older ? "follow:sourceList.backfillProgress" : "follow:sourceList.checkProgress", {
							checked: V.checked || 0,
							count: V.total
						}) : Y("follow:sourceList.preparingCheck")),
						value: V?.checked,
						total: V?.total
					}) : null,
					ce ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "error",
						title: Y("follow:shared.actionFailed"),
						children: ce
					}) : null,
					!be && H?.results?.length ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "neutral",
						title: Y("follow:followFeed.checkResults"),
						children: Ge(H)
					}) : null,
					vt.length ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "error",
						title: Y("follow:sourceList.failedTitle", { count: vt.length }),
						extra: /* @__PURE__ */ (0, Z.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: vt.map((e, t) => /* @__PURE__ */ (0, Z.jsx)("li", { children: Y("follow:shared.labeled", {
								label: `${e.provider_label || e.provider || ""} ${e.author || e.label || e.ref || ""}`.trim(),
								value: at(e.error || "") || Y("follow:shared.noReason")
							}) }, `${e.provider || ""}-${e.ref || t}`))
						}),
						children: Y("follow:sourceList.failedBody")
					}) : null,
					bt ? /* @__PURE__ */ (0, Z.jsx)(R, {
						tone: "warning",
						children: Y("follow:sourceList.evidenceGap", { error: bt })
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Z.jsx)(ye, {
				label: Y("follow:sourceList.bulkActions"),
				visible: _t.length > 0,
				count: Y("follow:sourceList.selectedCount", { count: _t.length }),
				actions: [
					ze(!0),
					ze(!1),
					Ue
				].map((e) => ({
					action: e,
					items: _t,
					host: Ie,
					disabled: S || Pe.isPending
				})),
				leading: /* @__PURE__ */ (0, Z.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: S,
					...K(q.busy),
					onClick: () => W(_t),
					children: Y("follow:sourceList.checkSelected")
				}),
				children: /* @__PURE__ */ (0, Z.jsx)(c, {
					variant: "ghost",
					size: "small",
					onClick: ot,
					children: Y("follow:shared.clearSelection")
				})
			}),
			ct ? /* @__PURE__ */ (0, Z.jsx)(x, {
				ref: ae,
				follow: !0,
				preferences: ut,
				onRowClick: (e) => Se(Number(e), !y.has(Number(e))),
				rectangleSelecting: a.selecting,
				onRectangle: O,
				children: /* @__PURE__ */ (0, Z.jsxs)(we, {
					"aria-label": Y("follow:sourceList.tableLabel"),
					sortDescriptor: it[0] ? {
						column: it[0].id,
						direction: it[0].desc ? "descending" : "ascending"
					} : void 0,
					onSortChange: (e) => ft.setSorting([{
						id: String(e.column),
						desc: e.direction === "descending"
					}]),
					children: [/* @__PURE__ */ (0, Z.jsxs)(i, { children: [ft.getHeaderGroups()[0].headers.map((e) => {
						let n = e.column.id in d, r = ht(e.column.columnDef.header, e.getContext());
						return /* @__PURE__ */ (0, Z.jsx)(t, {
							id: e.id,
							allowsSorting: n,
							isRowHeader: e.column.id === "source",
							...ut.columnProps(e.id),
							children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [e.id === "select" ? r : n ? /* @__PURE__ */ (0, Z.jsxs)("span", {
								className: "flex items-center gap-0.5",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
								children: [me.header(e.id, Tr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Z.jsx)("span", {
========
								children: [me.header(e.id, Tr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)("span", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
									"data-sort-indicator": !0,
									"data-direction": t || void 0,
									children: /* @__PURE__ */ (0, Z.jsx)(p, {})
								})]
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
							}) : me.header(e.id, Tr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Z.jsx)(Ee, {
								preferences: ut,
========
							}) : me.header(e.id, Tr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)(Te, {
								preferences: lt,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
								id: e.id
							})] })
						}, e.id);
					}), /* @__PURE__ */ (0, Z.jsx)(t, {
						id: "remaining-space",
						"aria-label": Y("follow:shared.rowSpacer"),
						"data-table-space": "",
						width: ut.spaceWidth,
						minWidth: 0
					})] }), /* @__PURE__ */ (0, Z.jsx)(e, {
						renderEmptyState: () => Y("follow:sourceList.pageEmpty"),
						children: pt.map((e) => /* @__PURE__ */ (0, Z.jsxs)(n, {
							id: e.id,
							"data-follow-selected": e.getIsSelected() || void 0,
							"data-work-context-row": e.original.source.id,
							onContextMenu: (t) => $e.onContextMenu?.(t, e.original.source, String(e.original.source.id)),
							children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Z.jsx)(r, { children: ht(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Z.jsx)(r, { "data-table-space": "" })]
						}, e.id))
					})]
				})
			}) : /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [
				/* @__PURE__ */ (0, Z.jsx)(v, {
					filters: me.values,
					columns: Or,
					onRemove: me.clear,
					valueLabel: (e, t) => t || Y("cleanup:shared.none")
				}),
				mt.length ? /* @__PURE__ */ (0, Z.jsx)(f, {
					isSelected: gt.all,
					isIndeterminate: gt.some,
					onChange: (e) => Oe(mt, e),
					"aria-label": Y("follow:sourceList.selectPage"),
					children: Y("follow:sourceList.selectPageShort")
				}) : null,
				B.length ? null : /* @__PURE__ */ (0, Z.jsx)(ee, {
					icon: u,
					title: Y("follow:sourceList.pageEmpty"),
					children: null
				}),
				/* @__PURE__ */ (0, Z.jsx)("div", {
					"data-rectangle-gutter": B.length ? "" : void 0,
					className: "flex flex-col gap-3",
					...k,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
					children: B.slice(dt.start, dt.end).map(({ key: e, name: t, sources: n }) => /* @__PURE__ */ (0, Z.jsx)(jr, {
========
					children: B.slice(ut.start, ut.end).map(({ key: e, name: t, sources: n }) => /* @__PURE__ */ (0, Q.jsx)(jr, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
						group: n,
						name: t,
						handlers: q,
						selected: y,
						open: !P.has(e),
						onOpen: (t) => {
							let n = new Set(P);
							t ? n.delete(e) : n.add(e), F(n);
						},
						onToggleGroup: (e) => Oe(n.map((e) => e.id), e),
						onToggle: Se
					}, e))
				})
			] }),
			/* @__PURE__ */ (0, Z.jsx)(b, {
				label: Y("follow:followManageNav.list"),
				total: dt.total,
				pagination: {
					pageIndex: dt.page - 1,
					pageSize: _
				},
				scrollTarget: ct ? ae : void 0,
				unit: Y(ct ? "follow:followOverview.sourceUnit" : "follow:sourceList.creatorUnit"),
				pageUnit: Y(ct ? "follow:followOverview.itemUnit" : "follow:followOverview.creatorUnit"),
				onChange: (e) => {
					e.pageSize === _ ? ft.setPageIndex(e.pageIndex) : ft.setPageSize(e.pageSize);
				}
			}),
			N.new ? /* @__PURE__ */ (0, Z.jsxs)("div", {
				"data-follow-summary": "",
				className: "-mx-6 -mb-5 flex flex-wrap items-center gap-2 border-t border-separator-border rounded-b-2xl bg-card-footer px-6 py-4 max-sm:-mx-4 max-sm:px-4",
				children: [
					/* @__PURE__ */ (0, Z.jsx)("span", {
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: Y("follow:sourceList.markSummary", {
							unwatched: Number(N.new) || 0,
							watched: Number(N.seen) || 0,
							saved: Number(N.saved) || 0,
							ignored: Number(N.ignored) || 0
						})
					}),
					/* @__PURE__ */ (0, Z.jsx)(c, {
						variant: "secondary",
						size: "small",
						onClick: D,
						children: Y("follow:sourceList.seeUpdates")
					}),
					["seen", "ignored"].map((e) => {
						let t = qe(e);
						return /* @__PURE__ */ (0, Z.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: S,
							...K(Fe.isPending),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
							onClick: () => void Gt(t, [Number(N.new) || 0], Ie).catch(Ie.failure),
========
							onClick: () => void Gt(t, [Number(N.new) || 0], Re).catch(Re.failure),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							children: t.label
						}, e);
					})
				]
			}) : null
		]
	});
}
// node_modules/skullet/dist/index.mjs
var Nr = "skullet-reveal", Pr = "skullet-pane", Fr = "skullet-loading", Ir = "skullet-ghost", Lr = "skullet-snapshot", Rr = "skullet-layer", zr = "skullet-rect", Br = "skullet-bar", Vr = "skullet-inactive", Hr = "skullet-exiting", Ur = "skullet-covered", Wr = "skullet-own", Gr = "skullet-ignore", Kr = "skullet-block", qr = Symbol.for("skullet.ghost"), Jr = Symbol.for("skullet.uncover"), Yr = "skullet-status", Xr = "skullet-xray", Zr = "skullet-debug", Qr = "var(--skullet-base, rgb(128 128 128 / 0.2))", $r = "var(--skullet-highlight, rgb(255 255 255 / 0.12))", ei = 320, ti = 280, ni = 1e4, ri = {
	shimmer: {
		slow: 4e3,
		fast: 2e3
	},
	pulse: {
		slow: 2400,
		fast: 1200
	}
}, ii = [
	"a",
	"b",
	"code",
	"dd",
	"dt",
	"em",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"i",
	"label",
	"li",
	"p",
	"small",
	"span",
	"strong",
	"td",
	"th",
	"time"
], ai = [
	"audio",
	"canvas",
	"embed",
	"iframe",
	"img",
	"input",
	"object",
	"picture",
	"select",
	"svg",
	"textarea",
	"video"
], oi = ai.join(", "), si = `
[${Nr}] {
  position: relative;
}

skullet-reveal {
  display: block;
}

skullet-reveal[loading]:not(:defined) {
  visibility: hidden;
}

[${Pr}] {
  display: block;
}

[${Fr}] {
  position: relative;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: none;
}

[${Vr}] {
  display: none !important;
}

[${Rr}] {
  position: absolute;
  inset: 0;
  overflow: visible;
}

[${Br}] {
  display: block;
  background-color: ${Qr};
  background-repeat: no-repeat;
}

/* Containers keep their surface; what they hold is drawn by bones, measured before the first paint */
@scope ([${Fr}]) to ([${Wr}], [${Rr}]) {
  :scope,
  :scope * {
    color: transparent !important;
    -webkit-text-fill-color: transparent !important;
    text-shadow: none !important;
    text-decoration-color: transparent !important;
  }

  :scope ::placeholder {
    color: transparent !important;
  }

  /* A line to measure in empty text; content only, never a size, or a dot-sized span would grow round it */
  :scope :is(${ii.join(", ")}):empty:not(svg *)::before {
    content: "000000";
  }

  /* Leaves are drawn by bones, so their own paint never shows; visibility, as measuring reads it */
  :scope :is(:not(:has(*)), ${oi}, [${Ur}], [${Kr}]):not(svg *) {
    visibility: hidden !important;
  }

  /* No script to measure: a bar struck through each line of text instead */
  @media (scripting: none) {
    :scope :not(:has(*)):not(svg *) {
      visibility: visible !important;
    }

    :scope,
    :scope * {
      text-decoration: line-through ${Qr} !important;
      text-decoration-thickness: 0.72em !important;
      text-decoration-skip-ink: none !important;
    }

    :scope :is(${oi}, [${Kr}]):not(svg *) {
      visibility: visible !important;
      background: ${Qr} !important;
    }

    :scope svg * {
      fill: transparent !important;
      stroke: transparent !important;
    }

    :scope :is(img, video) {
      object-position: -100vw 0;
    }
  }
}

/* Read by screen readers in the skeleton's place, never seen */
[${Yr}] {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Debug x-ray: the ghost shown through its bones, to see what was measured */
[${Xr}] [${Fr}] [${Ir}],
[${Xr}] [${Fr}] [${Ir}] *:not(svg *) {
  visibility: visible !important;
  color: rgb(255 0 80 / 0.7) !important;
  -webkit-text-fill-color: rgb(255 0 80 / 0.7) !important;
}

/* Lets addStyles see a stylesheet already on the page, from styles.css or a server render */
:root {
  --skullet: 1;
}`, ci = null, li = 0, ui;
function di() {
	li++, !ci && (ui ??= !!getComputedStyle(document.documentElement).getPropertyValue("--skullet"), !ui && (ci = document.createElement("style"), ci.dataset.skullet = "true", ci.textContent = si, document.head.appendChild(ci)));
}
function fi() {
	li--, !(li > 0 || !ci) && (ci.remove(), ci = null);
}
var pi = "\"use strict\";(()=>{var B=\"skullet-ghost\";var D=\"skullet-layer\",L=\"skullet-rect\";var R=\"skullet-covered\",$=\"skullet-own\",v=\"skullet-ignore\",H=\"skullet-block\",I=Symbol.for(\"skullet.ghost\"),G=Symbol.for(\"skullet.uncover\"),P=\"skullet.boot\";var W=\"var(--skullet-base, rgb(128 128 128 / 0.2))\",z=\"var(--skullet-highlight, rgb(255 255 255 / 0.12))\";var F={shimmer:{slow:4e3,fast:2e3},pulse:{slow:2400,fast:1200}},X=[\"a\",\"b\",\"code\",\"dd\",\"dt\",\"em\",\"h1\",\"h2\",\"h3\",\"h4\",\"h5\",\"h6\",\"i\",\"label\",\"li\",\"p\",\"small\",\"span\",\"strong\",\"td\",\"th\",\"time\"],U=[\"audio\",\"canvas\",\"embed\",\"iframe\",\"img\",\"input\",\"object\",\"picture\",\"select\",\"svg\",\"textarea\",\"video\"];var gt,V=()=>gt??(gt=/jsdom/.test(navigator.userAgent)?null:document.createElement(\"canvas\").getContext(\"2d\"));var J=(t,n)=>t?{left:Math.max(t.left,n.left),right:Math.min(t.right,n.right),top:Math.max(t.top,n.top),bottom:Math.min(t.bottom,n.bottom)}:n,A=t=>[[t.left,t.top],[t.right,t.top],[t.right,t.bottom],[t.left,t.bottom]],k=(t,n)=>Math.abs(t[0]-n[0])<1&&Math.abs(t[1]-n[1])<1;function Q(t,n){let e=Math.min(n.right-n.left,n.bottom-n.top),o=r=>r.endsWith(\"%\")?parseFloat(r)/100*e:parseFloat(r)||0;return[o(t.borderTopLeftRadius),o(t.borderTopRightRadius),o(t.borderBottomRightRadius),o(t.borderBottomLeftRadius)]}function bt(t,n,e){let o=J(t,n),r=Q(e,n),c=t?A(t):[],a=A(n),l=A(o).map((f,T)=>k(f,a[T])?r[T]:t&&k(f,c[T])?t.corners[T]:0),{left:s,right:i,top:u,bottom:h}=o;return{left:s,right:i,top:u,bottom:h,corners:l}}function Tt(t,n,e,o){if(!t)return e;let r=A(t),c=A(n).map((l,s)=>t.corners[s]>0&&k(l,r[s]));if(!c.some(Boolean))return e;let a=Q(o,n);return c.map((l,s)=>l?Math.max(a[s],t.corners[s]):a[s]).map(l=>`${l}px`).join(\" \")}var j=(t,n)=>{let e=J(n,t);return e.right-e.left>=2&&e.bottom-e.top>=2?e:null},q={top:\"ascender\",bottom:\"descender\"},C=new Map,tt=t=>[...t.getClientRects?.()??[]];function St(t){let n=`${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`;if(C.has(n))return C.get(n);let e=V(),o=null;if(e){e.font=n;let r=e.measureText(\"H\"),c=a=>e.measureText(a).actualBoundingBoxAscent;o={ascent:r.fontBoundingBoxAscent,descent:r.fontBoundingBoxDescent,ascender:c(\"bdfhkl\"),capHeight:r.actualBoundingBoxAscent,xHeight:c(\"xz\"),descender:e.measureText(\"gjpqy\").actualBoundingBoxDescent}}return C.set(n,o),o}var Y={ascender:\"ascender\",\"cap-height\":\"capHeight\",\"x-height\":\"xHeight\"},K=(t,n,e,o)=>{let r=t.getPropertyValue(n).trim();return e.includes(r)?r:o};function xt(t,n,e){let o=St(n);if(!o){let s=Math.min(e*.72,t.bottom-t.top),i=(t.top+t.bottom)/2;return{barTop:i-s/2,barBottom:i+s/2}}let r=K(n,\"--skullet-text-top\",Object.keys(Y),q.top),c=K(n,\"--skullet-text-bottom\",[\"baseline\",\"descender\"],q.bottom),a=o.ascent+o.descent,l=t.top+(t.bottom-t.top-a)/2+o.ascent;return{barTop:l-o[Y[r]],barBottom:l+(c===\"descender\"?o.descender:0)}}var Et=new Set(U),Rt=new Set(X),et=.4,At=/[,/]\\s*0\\)$/,y=(t,n)=>t!==\"\"&&t!==n,yt=[\"Top\",\"Right\",\"Bottom\",\"Left\"],Mt=t=>yt.every(n=>y(t[`border${n}Style`],\"none\")&&y(t[`border${n}Width`],\"0px\")),Ct=t=>{let[n=0,e=0,o=0,r=0]=(t.replace(/rgba?\\([^)]*\\)|#\\w+/g,\"\").match(/-?[\\d.]+px/g)??[]).map(parseFloat);return t.includes(\"inset\")&&!o&&!r&&n===0!=(e===0)&&Math.abs(n+e)<=2},kt=t=>y(t,\"none\")&&!t.split(/,(?![^(]*\\))/).every(Ct),Ot=t=>y(t.backgroundColor,\"transparent\")&&!At.test(t.backgroundColor)||y(t.backgroundImage,\"none\")||kt(t.boxShadow)||Mt(t),ot=t=>Et.has(t.localName),nt=t=>Rt.has(t.localName)&&!t.firstElementChild&&!t.textContent?.trim(),wt=t=>{let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),e=document.createRange(),o=[],r=0;for(;n.nextNode();){let i=n.currentNode;if(i.nodeType===Node.TEXT_NODE){let u=i.parentElement;if(!i.textContent?.trim()||!u)continue;r++;let h=u.getBoundingClientRect();if(h.width<=1||h.height<=1)continue;e.selectNodeContents(i),o.push(tt(e).filter(f=>f.width||f.height))}else nt(i)&&(r++,o.push([...i.getClientRects()]))}if(!o.some(i=>i.length))return r;let c=(parseFloat(getComputedStyle(t).fontSize)||16)*et,a=(i,u)=>Math.min(i.bottom,u.bottom)-Math.max(i.top,u.top)>=Math.min(i.height,u.height)/2&&Math.max(i.left,u.left)-Math.min(i.right,u.right)<=c,l=o.map((i,u)=>u),s=i=>l[i]===i?i:l[i]=s(l[i]);for(let i=0;i<o.length;i++)for(let u=i+1;u<o.length;u++)o[i].some(h=>o[u].some(f=>a(h,f)))&&(l[s(u)]=s(i));return new Set(o.map((i,u)=>s(u))).size},Nt=(t,n)=>t.hasAttribute(H)||ot(t)||Ot(n)&&wt(t)<=1;function _t(t,n){if(parseFloat(n.borderRadius)||!t.parentElement)return n.borderRadius||\"0px\";let e=t.parentElement,o=getComputedStyle(e),r=t.getBoundingClientRect(),c=e.getBoundingClientRect();return Math.abs(r.width-c.width)<1&&Math.abs(r.height-c.height)<1&&o.overflow!==\"visible\"?o.borderRadius:n.borderRadius||\"0px\"}function Z(t){t.sort((e,o)=>e.left-o.left);let n=[];for(let e of t){let o=n.find(r=>{let c=Math.min(r.bottom,e.bottom)-Math.max(r.top,e.top),a=Math.min(r.bottom-r.top,e.bottom-e.top),l=e.left-r.right;return c>=a/2&&l<=Math.max(r.fontSize,e.fontSize)*et});o?(o.left=Math.min(o.left,e.left),o.right=Math.max(o.right,e.right),o.top=Math.min(o.top,e.top),o.bottom=Math.max(o.bottom,e.bottom),o.fontSize=Math.max(o.fontSize,e.fontSize),o.barTop=Math.min(o.barTop,e.barTop),o.barBottom=Math.max(o.barBottom,e.barBottom)):n.push({...e})}return n.map(e=>{let o=e.barBottom-e.barTop;return{x:e.left,y:e.barTop,width:e.right-e.left,height:o,radius:e.radius||`${Math.round(o/3)}px`}})}function rt(t,n,{mark:e=!0,onCovered:o}={}){let r=n.getBoundingClientRect(),c=n.offsetWidth?r.width/n.offsetWidth:1,a=n.offsetHeight?r.height/n.offsetHeight:1,l=m=>({left:(m.left-r.left)/c,right:(m.right-r.left)/c,top:(m.top-r.top)/a,bottom:(m.bottom-r.top)/a}),s=[],i=[],u=new Set,h=document.createRange(),f=(m,g,b)=>{let d=j(m,b);if(!d)return;let p=parseFloat(g.fontSize)||16,M=l(d);i.push({...M,fontSize:p,...xt(M,g,p),radius:g.getPropertyValue(\"--skullet-radius\").trim()})},T=(m,g)=>{let b=m.data.search(/\\S/);if(b<0||!m.parentElement)return;h.setStart(m,b),h.setEnd(m,m.data.trimEnd().length);let d=getComputedStyle(m.parentElement);for(let p of tt(h))f(p,d,g)},_=(m,g)=>{for(let b of m.childNodes){if(b.nodeType===Node.TEXT_NODE){T(b,g);continue}if(b.nodeType!==Node.ELEMENT_NODE)continue;let d=b;if(d.hasAttribute(v)||d.hasAttribute($))continue;let p=getComputedStyle(d);if(p.display===\"none\")continue;if(Nt(d,p)){let E=j(d.getBoundingClientRect(),g);if(E){let S=l(E);s.push({x:S.left,y:S.top,width:S.right-S.left,height:S.bottom-S.top,radius:Tt(g,E,_t(d,p),p)})}ot(d)||u.add(d);continue}if(nt(d)){for(let E of d.getClientRects())f(E,p,g);continue}let M=p.overflowX!==\"visible\"||p.overflowY!==\"visible\";_(d,M?bt(g,d.getBoundingClientRect(),p):g)}};if(_(t,null),o?.(u),!e)return[...s,...Z(i)];for(let m of t.querySelectorAll(`[${R}]`))u.has(m)||m.removeAttribute(R);for(let m of u)m.hasAttribute(R)||m.setAttribute(R,\"\");return[...s,...Z(i)]}var Bt=t=>typeof matchMedia<\"u\"&&matchMedia(t).matches,Dt=()=>typeof Element<\"u\"&&typeof Element.prototype.animate==\"function\",st=()=>!Dt()||Bt(\"(prefers-reduced-motion: reduce)\");var it=t=>t.getAnimations?.()??[];var Lt=.7,$t=1280,at=320,vt=2.5,Ht=.45,It=[\"shimmer\",\"group-shimmer\",\"pulse\",\"none\"];function lt(t){let n=getComputedStyle(t),e=(c,a,l)=>{let s=n.getPropertyValue(c).trim();return a.includes(s)?s:l},o=e(\"--skullet-animation\",It,\"shimmer\"),r=e(\"--skullet-speed\",[\"slow\",\"fast\"],\"slow\");return{animation:o,duration:F[o===\"pulse\"?\"pulse\":\"shimmer\"][r]}}var w=20,Gt=Math.sin(w*Math.PI/180),ut=Math.cos(w*Math.PI/180),Pt=Gt/ut;var Wt=`${90+w}deg`,O=.85,x=12,ct=t=>(1-Math.cos(Math.PI*t))/2;function zt(t){let n=t*vt,e=(r,c)=>`color-mix(in srgb, ${z} ${(c*100).toFixed(1)}%, transparent) ${(r*t).toFixed(2)}px`,o=[];for(let r=0;r<=x;r++)o.push(e(r/x*O,ct(r/x)));for(let r=1;r<=x;r++)o.push(e(O+r/x*(1-O),ct(1-r/x)));return{width:n/ut,image:`repeating-linear-gradient(${Wt}, ${o.join(\", \")}, transparent ${n.toFixed(2)}px)`}}function Ft(t,n,e=lt(t)){for(let f of it(t))f.cancel();if(t.style.backgroundImage=\"\",t.style.backgroundRepeat=\"\",st()||typeof t.animate!=\"function\"||e.animation===\"none\")return;let o={duration:e.duration,iterations:1/0};if(e.animation===\"pulse\"){t.animate([{opacity:1,easing:\"ease-in-out\"},{opacity:Ht,easing:\"ease-in-out\"},{opacity:1}],o).startTime=0;return}let r=t.getBoundingClientRect(),c=r.left+scrollX,a=e.animation===\"group-shimmer\"?n??{left:c,top:r.top,width:r.width,height:r.height}:{left:0,top:0,width:document.documentElement.clientWidth||innerWidth,height:innerHeight},l=Math.min(Math.max(a.width*.4,80),at),{width:s,image:i}=zt(l),u=c-a.left+(r.top-a.top)*Pt,h=e.duration*Lt/($t+at);t.style.backgroundImage=i,t.style.backgroundSize=`${s}px 100%`,t.style.backgroundRepeat=\"repeat-x\",t.animate([{backgroundPosition:`${-u}px 0`},{backgroundPosition:`${s-u}px 0`}],{duration:s*h,iterations:1/0}).startTime=0}var Xt=t=>t.shadowRoot??t.attachShadow({mode:\"open\"});function mt(t,n){let e=Xt(t),o=t.getBoundingClientRect(),r={left:o.left+scrollX,top:o.top,width:o.width,height:o.height},c=lt(t);for(n.forEach((a,l)=>{let s=e.children[l];s||(s=document.createElement(\"div\"),s.setAttribute(L,\"\"),s.style.cssText=`position:absolute;display:block;pointer-events:none;background-color:${W};background-repeat:no-repeat`,e.append(s)),Object.assign(s.style,{left:`${a.x}px`,top:`${a.y}px`,width:`${a.width}px`,height:`${a.height}px`,borderRadius:a.radius});let i=`${Math.round(r.left+a.x)}|${Math.round(a.y)}|${Math.round(a.height)}|${Math.round(r.left)}|${Math.round(r.width)}|${Math.round(r.height)}|${document.documentElement.clientWidth}|${c.animation}|${c.duration}`;s.dataset.motion!==i&&(s.dataset.motion=i,Ft(s,r,c))});e.children.length>n.length;)e.lastElementChild.remove()}var pt=t=>t.parentElement?`${pt(t.parentElement)} > :nth-child(${[...t.parentElement.children].indexOf(t)+1})`:\":root\";function N(t){let n=t?.previousElementSibling,e=n?.querySelector(`:scope > [${B}]`),o=n?.querySelector(`:scope > [${D}]`);if(!n||!e||!o)return;let r=typeof CSSStyleSheet==\"function\"&&\"replaceSync\"in CSSStyleSheet.prototype?new CSSStyleSheet:null;r&&(document.adoptedStyleSheets=[...document.adoptedStyleSheets,r],n[G]=()=>{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(s=>s!==r)});let c=s=>r?.replaceSync(s.size?`${[...s].map(pt).join(\", \")} { visibility: hidden !important; }`:\"\"),a=()=>{if(!o.isConnected||n[I])return l.disconnect();e.getClientRects().length&&mt(o,rt(e,o,{mark:!1,onCovered:c}))},l=new ResizeObserver(a);l.observe(n),document.fonts?.ready.then(a)}var ht=self,ft=Symbol.for(P),dt=ht[ft];ht[ft]=N;Array.isArray(dt)&&dt.forEach(N);N(document.currentScript);})();", mi = {
	light: {
		base: "rgb(0 0 0 / 0.07)",
		highlight: "rgb(255 255 255 / 0.6)"
	},
	dark: {
		base: "rgb(255 255 255 / 0.08)",
		highlight: "rgb(255 255 255 / 0.1)"
	}
};
({ ...mi });
function hi(e = {}, t = null) {
	let n = {}, r = t && (e[t] ?? mi[t]);
	return r && (n["--skullet-base"] = r.base, n["--skullet-highlight"] = r.highlight), e.radius && (n["--skullet-radius"] = e.radius), e.animation && (n["--skullet-animation"] = e.animation), e.speed && (n["--skullet-speed"] = e.speed), e.text?.top && (n["--skullet-text-top"] = e.text.top), e.text?.bottom && (n["--skullet-text-bottom"] = e.text.bottom), n;
}
var gi = (e) => Object.entries(e).map(([e, t]) => `${e}: ${t};`).join(" ");
function _i({ theme: e = {}, mode: t, text: n, selector: r = ":root" }) {
	let i = {
		...e,
		text: {
			...e.text,
			...n
		}
	}, a = t ?? (e.light || e.dark ? "system" : null), o = hi(i, a === "dark" ? "dark" : a ? "light" : null), s = [];
	if (Object.keys(o).length && s.push(`${r} { ${gi(o)} }`), a === "system") {
		let t = hi({ dark: e.dark }, "dark");
		s.push(`@media (prefers-color-scheme: dark) { ${r} { ${gi(t)} } }`);
	}
	return s.join("\n");
}
var vi = /* @__PURE__ */ new Map(), yi, bi = null, xi = 0;
function Si() {
	try {
		return new URLSearchParams(location.search).has("skullet-debug") || localStorage.getItem("skullet:debug") === "1";
	} catch {
		return !1;
	}
}
var Ci = () => yi ??= typeof window < "u" && Si(), wi = (e) => Ci() || !!e?.closest(`[${Zr}]`);
function Ti(e) {
	yi = e, e ? Ai() : ji();
}
function Ei(e, t) {
	!e || !wi(e) || (vi.set(e, {
		state: "loading",
		source: t
	}), Oi());
}
function Di(e, t) {
	!e || !wi(e) || (vi.set(e, {
		...vi.get(e),
		state: "shown",
		moved: t
	}), Oi());
}
function Oi() {
	Ai(), cancelAnimationFrame(xi), Ni();
}
var ki = "\n:host { all: initial; }\n.box { position: fixed; box-sizing: border-box; border: 1px dashed; border-radius: 4px; }\n.label {\n  position: absolute; left: -1px; bottom: 100%; margin-bottom: 2px;\n  padding: 1px 6px; border-radius: 4px; white-space: nowrap;\n  font: 500 11px/16px ui-monospace, SFMono-Regular, Menlo, monospace; color: #fff;\n}\n.loading { border-color: #3b82f6; } .loading .label { background: #3b82f6; }\n.still { border-color: #22c55e; } .still .label { background: #16a34a; }\n.moved { border-color: #ef4444; border-style: solid; } .moved .label { background: #dc2626; }\n.panel {\n  position: fixed; right: 12px; bottom: 12px; display: flex; gap: 8px; align-items: center;\n  padding: 6px 10px; border-radius: 8px; background: #111; color: #fff; pointer-events: auto;\n  font: 500 12px/16px ui-sans-serif, system-ui, sans-serif; box-shadow: 0 4px 16px rgb(0 0 0 / 0.3);\n}\n.panel label { display: flex; gap: 4px; align-items: center; cursor: pointer; }\n";
function Ai() {
	if (typeof document > "u") return;
	if (!bi?.isConnected) {
		bi = document.createElement("div"), bi.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647";
		let e = bi.attachShadow({ mode: "open" });
		e.innerHTML = `<style>${ki}</style><div class="boxes"></div>`, document.body.append(bi);
	}
	let e = bi.shadowRoot;
	if (yi && !e.querySelector(".panel")) {
		let t = document.createElement("div");
		t.className = "panel", t.innerHTML = "skullet debug <label><input type=\"checkbox\" class=\"xray\"> x-ray</label>", t.querySelector(".xray").addEventListener("change", (e) => {
			document.documentElement.toggleAttribute(Xr, e.target.checked);
		}), e.append(t);
	}
	xi ||= requestAnimationFrame(Ni);
}
function ji() {
	bi?.shadowRoot?.querySelector(".panel")?.remove(), document.documentElement.removeAttribute(Xr), ![...vi.keys()].some((e) => wi(e)) && (cancelAnimationFrame(xi), xi = 0, bi?.remove(), bi = null);
}
var Mi = ({ state: e, source: t, moved: n }) => {
	let r = t ? ` \xB7 ${t}` : "";
	return e === "loading" ? {
		kind: "loading",
		text: `skeleton${r}`
	} : !n || n.width === 0 && n.height === 0 ? {
		kind: "still",
		text: `\u2713 no movement${r}`
	} : {
		kind: "moved",
		text: `\u2717 moved ${n.width}\xD7${n.height}px${r}`
	};
};
function Ni() {
	if (xi = 0, !bi?.shadowRoot) return;
	let e = bi.shadowRoot.querySelector(".boxes");
	for (let e of vi.keys()) e.isConnected && wi(e) || vi.delete(e);
	let t = [...vi];
	for (; e.children.length > t.length;) e.lastElementChild.remove();
	t.forEach(([t, n], r) => {
		let i = e.children[r];
		i || (i = e.appendChild(document.createElement("div")), i.innerHTML = "<span class=\"label\"></span>");
		let a = t.getBoundingClientRect(), { kind: o, text: s } = Mi(n);
		i.className = `box ${o}`, Object.assign(i.style, {
			left: `${a.left - 2}px`,
			top: `${a.top - 2}px`,
			width: `${a.width + 4}px`,
			height: `${a.height + 4}px`
		}), i.firstElementChild.textContent = s;
	}), (yi || vi.size) && (xi = requestAnimationFrame(Ni));
}
var Pi, Fi = () => Pi ??= /jsdom/.test(navigator.userAgent) ? null : document.createElement("canvas").getContext("2d"), Ii = (e, t) => e ? {
	left: Math.max(e.left, t.left),
	right: Math.min(e.right, t.right),
	top: Math.max(e.top, t.top),
	bottom: Math.min(e.bottom, t.bottom)
} : t, Li = (e) => [
	[e.left, e.top],
	[e.right, e.top],
	[e.right, e.bottom],
	[e.left, e.bottom]
], Ri = (e, t) => Math.abs(e[0] - t[0]) < 1 && Math.abs(e[1] - t[1]) < 1;
function zi(e, t) {
	let n = Math.min(t.right - t.left, t.bottom - t.top), r = (e) => e.endsWith("%") ? parseFloat(e) / 100 * n : parseFloat(e) || 0;
	return [
		r(e.borderTopLeftRadius),
		r(e.borderTopRightRadius),
		r(e.borderBottomRightRadius),
		r(e.borderBottomLeftRadius)
	];
}
function Bi(e, t, n) {
	let r = Ii(e, t), i = zi(n, t), a = e ? Li(e) : [], o = Li(t), s = Li(r).map((t, n) => Ri(t, o[n]) ? i[n] : e && Ri(t, a[n]) ? e.corners[n] : 0), { left: c, right: l, top: u, bottom: d } = r;
	return {
		left: c,
		right: l,
		top: u,
		bottom: d,
		corners: s
	};
}
function Vi(e, t, n, r) {
	if (!e) return n;
	let i = Li(e), a = Li(t).map((t, n) => e.corners[n] > 0 && Ri(t, i[n]));
	if (!a.some(Boolean)) return n;
	let o = zi(r, t);
	return a.map((t, n) => t ? Math.max(o[n], e.corners[n]) : o[n]).map((e) => `${e}px`).join(" ");
}
var Hi = (e, t) => {
	let n = Ii(t, e);
	return n.right - n.left >= 2 && n.bottom - n.top >= 2 ? n : null;
}, Ui = {
	top: "ascender",
	bottom: "descender"
}, Wi = /* @__PURE__ */ new Map(), Gi = (e) => [...e.getClientRects?.() ?? []];
function Ki(e) {
	let t = `${e.fontStyle} ${e.fontWeight} ${e.fontSize} ${e.fontFamily}`;
	if (Wi.has(t)) return Wi.get(t);
	let n = Fi(), r = null;
	if (n) {
		n.font = t;
		let e = n.measureText("H"), i = (e) => n.measureText(e).actualBoundingBoxAscent;
		r = {
			ascent: e.fontBoundingBoxAscent,
			descent: e.fontBoundingBoxDescent,
			ascender: i("bdfhkl"),
			capHeight: e.actualBoundingBoxAscent,
			xHeight: i("xz"),
			descender: n.measureText("gjpqy").actualBoundingBoxDescent
		};
	}
	return Wi.set(t, r), r;
}
var qi = {
	ascender: "ascender",
	"cap-height": "capHeight",
	"x-height": "xHeight"
}, Ji = (e, t, n, r) => {
	let i = e.getPropertyValue(t).trim();
	return n.includes(i) ? i : r;
};
function Yi(e, t, n) {
	let r = Ki(t);
	if (!r) {
		let t = Math.min(n * .72, e.bottom - e.top), r = (e.top + e.bottom) / 2;
		return {
			barTop: r - t / 2,
			barBottom: r + t / 2
		};
	}
	let i = Ji(t, "--skullet-text-top", Object.keys(qi), Ui.top), a = Ji(t, "--skullet-text-bottom", ["baseline", "descender"], Ui.bottom), o = r.ascent + r.descent, s = e.top + (e.bottom - e.top - o) / 2 + r.ascent;
	return {
		barTop: s - r[qi[i]],
		barBottom: s + (a === "descender" ? r.descender : 0)
	};
}
var Xi = new Set(ai), Zi = new Set(ii), Qi = .4, $i = /[,/]\s*0\)$/, ea = (e, t) => e !== "" && e !== t, ta = [
	"Top",
	"Right",
	"Bottom",
	"Left"
], na = (e) => ta.every((t) => ea(e[`border${t}Style`], "none") && ea(e[`border${t}Width`], "0px")), ra = (e) => {
	let [t = 0, n = 0, r = 0, i = 0] = (e.replace(/rgba?\([^)]*\)|#\w+/g, "").match(/-?[\d.]+px/g) ?? []).map(parseFloat);
	return e.includes("inset") && !r && !i && t === 0 != (n === 0) && Math.abs(t + n) <= 2;
}, ia = (e) => ea(e, "none") && !e.split(/,(?![^(]*\))/).every(ra), aa = (e) => ea(e.backgroundColor, "transparent") && !$i.test(e.backgroundColor) || ea(e.backgroundImage, "none") || ia(e.boxShadow) || na(e), oa = (e) => Xi.has(e.localName), sa = (e) => Zi.has(e.localName) && !e.firstElementChild && !e.textContent?.trim(), ca = (e) => {
	let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n = document.createRange(), r = [], i = 0;
	for (; t.nextNode();) {
		let e = t.currentNode;
		if (e.nodeType === Node.TEXT_NODE) {
			let t = e.parentElement;
			if (!e.textContent?.trim() || !t) continue;
			i++;
			let a = t.getBoundingClientRect();
			if (a.width <= 1 || a.height <= 1) continue;
			n.selectNodeContents(e), r.push(Gi(n).filter((e) => e.width || e.height));
		} else sa(e) && (i++, r.push([...e.getClientRects()]));
	}
	if (!r.some((e) => e.length)) return i;
	let a = (parseFloat(getComputedStyle(e).fontSize) || 16) * Qi, o = (e, t) => Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top) >= Math.min(e.height, t.height) / 2 && Math.max(e.left, t.left) - Math.min(e.right, t.right) <= a, s = r.map((e, t) => t), c = (e) => s[e] === e ? e : s[e] = c(s[e]);
	for (let e = 0; e < r.length; e++) for (let t = e + 1; t < r.length; t++) r[e].some((e) => r[t].some((t) => o(e, t))) && (s[c(t)] = c(e));
	return new Set(r.map((e, t) => c(t))).size;
}, la = (e, t) => e.hasAttribute(Kr) || oa(e) || aa(t) && ca(e) <= 1;
function ua(e, t) {
	if (parseFloat(t.borderRadius) || !e.parentElement) return t.borderRadius || "0px";
	let n = e.parentElement, r = getComputedStyle(n), i = e.getBoundingClientRect(), a = n.getBoundingClientRect();
	return Math.abs(i.width - a.width) < 1 && Math.abs(i.height - a.height) < 1 && r.overflow !== "visible" ? r.borderRadius : t.borderRadius || "0px";
}
function da(e) {
	e.sort((e, t) => e.left - t.left);
	let t = [];
	for (let n of e) {
		let e = t.find((e) => {
			let t = Math.min(e.bottom, n.bottom) - Math.max(e.top, n.top), r = Math.min(e.bottom - e.top, n.bottom - n.top), i = n.left - e.right;
			return t >= r / 2 && i <= Math.max(e.fontSize, n.fontSize) * Qi;
		});
		e ? (e.left = Math.min(e.left, n.left), e.right = Math.max(e.right, n.right), e.top = Math.min(e.top, n.top), e.bottom = Math.max(e.bottom, n.bottom), e.fontSize = Math.max(e.fontSize, n.fontSize), e.barTop = Math.min(e.barTop, n.barTop), e.barBottom = Math.max(e.barBottom, n.barBottom)) : t.push({ ...n });
	}
	return t.map((e) => {
		let t = e.barBottom - e.barTop;
		return {
			x: e.left,
			y: e.barTop,
			width: e.right - e.left,
			height: t,
			radius: e.radius || `${Math.round(t / 3)}px`
		};
	});
}
function fa(e, t, { mark: n = !0, onCovered: r } = {}) {
	let i = t.getBoundingClientRect(), a = t.offsetWidth ? i.width / t.offsetWidth : 1, o = t.offsetHeight ? i.height / t.offsetHeight : 1, s = (e) => ({
		left: (e.left - i.left) / a,
		right: (e.right - i.left) / a,
		top: (e.top - i.top) / o,
		bottom: (e.bottom - i.top) / o
	}), c = [], l = [], u = /* @__PURE__ */ new Set(), d = document.createRange(), f = (e, t, n) => {
		let r = Hi(e, n);
		if (!r) return;
		let i = parseFloat(t.fontSize) || 16, a = s(r);
		l.push({
			...a,
			fontSize: i,
			...Yi(a, t, i),
			radius: t.getPropertyValue("--skullet-radius").trim()
		});
	}, p = (e, t) => {
		let n = e.data.search(/\S/);
		if (n < 0 || !e.parentElement) return;
		d.setStart(e, n), d.setEnd(e, e.data.trimEnd().length);
		let r = getComputedStyle(e.parentElement);
		for (let e of Gi(d)) f(e, r, t);
	}, m = (e, t) => {
		for (let n of e.childNodes) {
			if (n.nodeType === Node.TEXT_NODE) {
				p(n, t);
				continue;
			}
			if (n.nodeType !== Node.ELEMENT_NODE) continue;
			let e = n;
			if (e.hasAttribute(Gr) || e.hasAttribute(Wr)) continue;
			let r = getComputedStyle(e);
			if (r.display === "none") continue;
			if (la(e, r)) {
				let n = Hi(e.getBoundingClientRect(), t);
				if (n) {
					let i = s(n);
					c.push({
						x: i.left,
						y: i.top,
						width: i.right - i.left,
						height: i.bottom - i.top,
						radius: Vi(t, n, ua(e, r), r)
					});
				}
				oa(e) || u.add(e);
				continue;
			}
			if (sa(e)) {
				for (let n of e.getClientRects()) f(n, r, t);
				continue;
			}
			let i = r.overflowX !== "visible" || r.overflowY !== "visible";
			m(e, i ? Bi(t, e.getBoundingClientRect(), r) : t);
		}
	};
	if (m(e, null), r?.(u), !n) return [...c, ...da(l)];
	for (let t of e.querySelectorAll(`[${Ur}]`)) u.has(t) || t.removeAttribute(Ur);
	for (let e of u) e.hasAttribute(Ur) || e.setAttribute(Ur, "");
	return [...c, ...da(l)];
}
var pa = (e) => typeof matchMedia < "u" && matchMedia(e).matches, ma = () => typeof Element < "u" && typeof Element.prototype.animate == "function", ha = () => !ma() || pa("(prefers-reduced-motion: reduce)"), ga = () => pa("(prefers-reduced-transparency: reduce)"), _a = (e) => e.getAnimations?.() ?? [], va = .7, ya = 1280, ba = 320, xa = 2.5, Sa = .45, Ca = [
	"shimmer",
	"group-shimmer",
	"pulse",
	"none"
];
function wa(e) {
	let t = getComputedStyle(e), n = (e, n, r) => {
		let i = t.getPropertyValue(e).trim();
		return n.includes(i) ? i : r;
	}, r = n("--skullet-animation", Ca, "shimmer"), i = n("--skullet-speed", ["slow", "fast"], "slow");
	return {
		animation: r,
		duration: ri[r === "pulse" ? "pulse" : "shimmer"][i]
	};
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Ta = 20, Ea = Math.sin(Ta * Math.PI / 180), Da = Math.cos(Ta * Math.PI / 180), Oa = Ea / Da, ka = Da, Aa = `${90 + Ta}deg`, ja = .85, $ = 12, Ma = (e) => (1 - Math.cos(Math.PI * e)) / 2;
function Na(e) {
	let t = e * xa, n = (t, n) => `color-mix(in srgb, ${$r} ${(n * 100).toFixed(1)}%, transparent) ${(t * e).toFixed(2)}px`, r = [];
	for (let e = 0; e <= $; e++) r.push(n(e / $ * ja, Ma(e / $)));
	for (let e = 1; e <= $; e++) r.push(n(ja + e / $ * (1 - ja), Ma(1 - e / $)));
========
var Ta = 20, Ea = Math.sin(Ta * Math.PI / 180), Da = Math.cos(Ta * Math.PI / 180), Oa = Ea / Da, ka = Da, Aa = `${90 + Ta}deg`, ja = .85, Ma = 12, Na = (e) => (1 - Math.cos(Math.PI * e)) / 2;
function Pa(e) {
	let t = e * xa, n = (t, n) => `color-mix(in srgb, ${$r} ${(n * 100).toFixed(1)}%, transparent) ${(t * e).toFixed(2)}px`, r = [];
	for (let e = 0; e <= Ma; e++) r.push(n(e / Ma * ja, Na(e / Ma)));
	for (let e = 1; e <= Ma; e++) r.push(n(ja + e / Ma * (1 - ja), Na(1 - e / Ma)));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	return {
		width: t / Da,
		image: `repeating-linear-gradient(${Aa}, ${r.join(", ")}, transparent ${t.toFixed(2)}px)`
	};
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Pa(e, t, n = wa(e)) {
========
function Fa(e, t, n = wa(e)) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	for (let t of _a(e)) t.cancel();
	if (e.style.backgroundImage = "", e.style.backgroundRepeat = "", ha() || typeof e.animate != "function" || n.animation === "none") return;
	let r = {
		duration: n.duration,
		iterations: 1 / 0
	};
	if (n.animation === "pulse") {
		e.animate([
			{
				opacity: 1,
				easing: "ease-in-out"
			},
			{
				opacity: Sa,
				easing: "ease-in-out"
			},
			{ opacity: 1 }
		], r).startTime = 0;
		return;
	}
	let i = e.getBoundingClientRect(), a = i.left + scrollX, o = n.animation === "group-shimmer" ? t ?? {
		left: a,
		top: i.top,
		width: i.width,
		height: i.height
	} : {
		left: 0,
		top: 0,
		width: document.documentElement.clientWidth || innerWidth
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, { width: s, image: c } = Na(Math.min(Math.max(o.width * .4, 80), ba)), l = a - o.left + (i.top - o.top) * Oa, u = n.duration * va / (ya + ba);
========
	}, { width: s, image: c } = Pa(Math.min(Math.max(o.width * .4, 80), ba)), l = a - o.left + (i.top - o.top) * Oa, u = n.duration * va / (ya + ba);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	e.style.backgroundImage = c, e.style.backgroundSize = `${s}px 100%`, e.style.backgroundRepeat = "repeat-x", e.animate([{ backgroundPosition: `${-l}px 0` }, { backgroundPosition: `${s - l}px 0` }], {
		duration: s * u,
		iterations: 1 / 0
	}).startTime = 0;
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Fa(e) {
========
function Ia(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	if (ha()) return null;
	let t = wa(e);
	return t.animation !== "shimmer" && t.animation !== "group-shimmer" ? null : t.duration * va / (ya + ba);
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Ia = (e) => e.shadowRoot ?? e.attachShadow({ mode: "open" }), La = (e) => e.shadowRoot ? [...e.shadowRoot.children] : [];
function Ra(e, t) {
	let n = Ia(e), r = e.getBoundingClientRect(), i = {
========
var La = (e) => e.shadowRoot ?? e.attachShadow({ mode: "open" }), Ra = (e) => e.shadowRoot ? [...e.shadowRoot.children] : [];
function za(e, t) {
	let n = La(e), r = e.getBoundingClientRect(), i = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		left: r.left + scrollX,
		top: r.top,
		width: r.width,
		height: r.height
	}, a = wa(e);
	for (t.forEach((e, t) => {
		let r = n.children[t];
		r || (r = document.createElement("div"), r.setAttribute(zr, ""), r.style.cssText = `position:absolute;display:block;pointer-events:none;background-color:${Qr};background-repeat:no-repeat`, n.append(r)), Object.assign(r.style, {
			left: `${e.x}px`,
			top: `${e.y}px`,
			width: `${e.width}px`,
			height: `${e.height}px`,
			borderRadius: e.radius
		});
		let o = `${Math.round(i.left + e.x)}|${Math.round(e.y)}|${Math.round(e.height)}|${Math.round(i.left)}|${Math.round(i.width)}|${Math.round(i.height)}|${document.documentElement.clientWidth}|${a.animation}|${a.duration}`;
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		r.dataset.motion !== o && (r.dataset.motion = o, Pa(r, i, a));
	}); n.children.length > t.length;) n.lastElementChild.remove();
}
var za = 150, Ba = 120, Va = 72, Ha = 3, Ua = 60, Wa = 150, Ga = 400, Ka = 1.5, qa = 1e3, Ja = 1e3, Ya = /* @__PURE__ */ new Set([
========
		r.dataset.motion !== o && (r.dataset.motion = o, Fa(r, i, a));
	}); n.children.length > t.length;) n.lastElementChild.remove();
}
var Ba = 150, Va = 120, Ha = 72, Ua = 3, Wa = 60, Ga = 150, Ka = 400, qa = 1.5, Ja = 1e3, Ya = 1e3, Xa = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	"filter",
	"transform",
	"translate",
	"scale",
	"rotate",
	"clipPath",
	"easing",
	"composite"
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
]), Xa = -1 / 0, Za = !1;
function Qa() {
	if (!(Za || typeof addEventListener > "u")) {
		Za = !0;
========
]), Za = -1 / 0, Qa = !1;
function $a() {
	if (!(Qa || typeof addEventListener > "u")) {
		Qa = !0;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		for (let e of [
			"wheel",
			"touchmove",
			"keydown"
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		]) addEventListener(e, () => Xa = performance.now(), {
========
		]) addEventListener(e, () => Za = performance.now(), {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			passive: !0,
			capture: !0
		});
	}
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var $a = /* @__PURE__ */ new WeakMap();
function eo(e, { served: t, refetch: n }) {
	Qa();
	let r = $a.get(e)?.since ?? performance.now();
	$a.set(e, {
========
var eo = /* @__PURE__ */ new WeakMap();
function to(e, { served: t, refetch: n }) {
	$a();
	let r = eo.get(e)?.since ?? performance.now();
	eo.set(e, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		since: t ? -1 / 0 : r,
		refetch: n
	});
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function to(e) {
========
function no(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let t = [], n = (e) => {
		for (let r of e.children) {
			let e = [...r.childNodes].some((e) => e.nodeType === Node.TEXT_NODE && e.textContent?.trim());
			!r.firstElementChild || e || r.localName === "svg" ? t.push(r) : n(r);
		}
	};
	return n(e), t;
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function no(e, t) {
========
function ro(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	for (let n = e; n && n !== t; n = n.parentElement) {
		let e = n.parentElement;
		if (!e) break;
		if ([...e.children].filter((e) => e.localName === n.localName && e.className === n.className).length >= 3) return n;
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var ro = (e, t) => {
	let n = t.left + t.width / 2, r = t.top + t.height / 2;
	return n >= e.left && n <= e.right && r >= e.top && r <= e.bottom;
};
function io(e) {
========
var io = (e, t) => {
	let n = t.left + t.width / 2, r = t.top + t.height / 2;
	return n >= e.left && n <= e.right && r >= e.top && r <= e.bottom;
};
function ao(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let { left: t, top: n, right: r, bottom: i } = e.getBoundingClientRect();
	for (let a of e.querySelectorAll(`:scope > [${Hr}]`)) {
		let e = a.getBoundingClientRect();
		t = Math.min(t, e.left), n = Math.min(n, e.top), r = Math.max(r, e.right), i = Math.max(i, e.bottom);
	}
	return new DOMRect(t, n, r - t, i - n);
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var ao = (e, t) => Math.min(Math.max(e, 0), t), oo = -1 / 0;
function so(e, t, n, r, i) {
	let a = performance.now();
	a - oo > Wa && (oo = a);
	let o = a - oo, s = t.getBoundingClientRect(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = (e) => parseFloat(getComputedStyle(e).fontSize) || 16;
	for (let t of to(e)) {
		let n = no(t, e), r = c.get(n);
========
var oo = (e, t) => Math.min(Math.max(e, 0), t), so = -1 / 0;
function co(e, t, n, r, i) {
	let a = performance.now();
	a - so > Ga && (so = a);
	let o = a - so, s = t.getBoundingClientRect(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = (e) => parseFloat(getComputedStyle(e).fontSize) || 16;
	for (let t of no(e)) {
		let n = ro(t, e), r = c.get(n);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		r || (r = {
			rect: n.getBoundingClientRect(),
			size: 0
		}, c.set(n, r));
		let i = u(t);
		r.size = Math.max(r.size, i), l.set(t, {
			unit: r,
			size: i
		});
	}
	let d = (e) => {
		let t = n(e);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		return t === null ? null : ao(t, qa) + Math.max(r.delay ?? 0, 0);
========
		return t === null ? null : oo(t, Ja) + Math.max(r.delay ?? 0, 0);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	};
	return {
		kind: "sequence",
		duration: i,
		enter: r.enter,
		pieceDelay: (e) => {
			let t = l.get(e);
			return t ? d({
				rect: e.getBoundingClientRect(),
				unit: t.unit.rect,
				secondary: t.size < t.unit.size,
				reveal: s,
				late: o
			}) : null;
		},
		boneDelay: (e) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			let t = [...c.values()].find((t) => ro(t.rect, e));
========
			let t = [...c.values()].find((t) => io(t.rect, e));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			return d({
				rect: e,
				unit: t?.rect ?? null,
				secondary: !!t && e.height < t.size * .8,
				reveal: s,
				late: o
			});
		}
	};
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function co(e, t) {
	if (!e) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) Ya.has(r) ? n[r] = i : r !== "opacity" && t(r);
	return n;
}
function lo(e, t, n, r = () => {}) {
	let i = $a.get(t);
	$a.delete(t);
========
function lo(e, t) {
	if (!e) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) Xa.has(r) ? n[r] = i : r !== "opacity" && t(r);
	return n;
}
function uo(e, t, n, r = () => {}) {
	let i = eo.get(t);
	eo.delete(t);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let a = n;
	for (; a.choose;) {
		let { choose: n, ...r } = a;
		a = {
			...r,
			...n({
				content: e,
				reveal: t,
				waited: i ? performance.now() - i.since : 1 / 0,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				input: performance.now() - Xa < Ga,
				refetch: !!i?.refetch,
				height: e.getBoundingClientRect().height,
				pieces: to(e).length
			})
		};
	}
	let o = ao(a.duration ?? 200, Ja);
	if (a = {
		...a,
		delay: Math.min(a.delay ?? 0, qa)
	}, !o) return { kind: "instant" };
	let s = co(a.enter, r);
	if (a.wipe) {
		let e = io(t);
		if (e.width * e.height <= innerWidth * innerHeight * Ka) return {
========
				input: performance.now() - Za < Ka,
				refetch: !!i?.refetch,
				height: e.getBoundingClientRect().height,
				pieces: no(e).length
			})
		};
	}
	let o = oo(a.duration ?? 200, Ya);
	if (a = {
		...a,
		delay: Math.min(a.delay ?? 0, Ja)
	}, !o) return { kind: "instant" };
	let s = lo(a.enter, r);
	if (a.wipe) {
		let e = ao(t);
		if (e.width * e.height <= innerWidth * innerHeight * qa) return {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			kind: "wipe",
			wipe: a.wipe,
			start: performance.now() + (a.delay ?? 0),
			duration: o,
			reveal: e,
			enter: s
		};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	} else if (typeof a.order == "function") return so(e, t, a.order, {
========
	} else if (typeof a.order == "function") return co(e, t, a.order, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		...a,
		enter: s
	}, o);
	return {
		kind: "together",
		delay: Math.max(a.delay ?? 0, 0),
		duration: o,
		enter: s
	};
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var uo = ({ rect: e, reveal: t }) => {
	let n = (e.top - t.top) / Math.max(t.height, 1), r = (e.left - t.left) / Math.max(t.width, 1);
	return ao(n * .8 + r * .2, 1) * ei;
}, fo = (e) => e.bottom > 0 && e.top < innerHeight, po = ({ rect: e, unit: t, secondary: n, late: r }) => {
	if (!t) return fo(e) ? 0 : null;
	if (!fo(t)) return null;
	let i = ao(t.top / innerHeight, 1) * ei;
	return Math.max(i - r, 0) + (n ? Ua : 0);
}, mo = { duration: 0 }, ho = { order: "together" }, go = { order: uo }, _o = (e) => e.input || e.waited < za ? mo : e.refetch ? {
	order: "together",
	duration: Ba
} : null, vo = (e) => e.height < Va || e.pieces <= Ha ? ho : { order: po }, yo = {
	hold: za,
	choose: (e) => _o(e) ?? vo(e)
}, bo = new Set(ai), xo = "script, noscript, template, base, meta, link", So = /* @__PURE__ */ new Set([
	"iframe",
	"object",
	"embed"
]), Co = /* @__PURE__ */ new Set([
========
var fo = ({ rect: e, reveal: t }) => {
	let n = (e.top - t.top) / Math.max(t.height, 1), r = (e.left - t.left) / Math.max(t.width, 1);
	return oo(n * .8 + r * .2, 1) * ei;
}, po = (e) => e.bottom > 0 && e.top < innerHeight, mo = ({ rect: e, unit: t, secondary: n, late: r }) => {
	if (!t) return po(e) ? 0 : null;
	if (!po(t)) return null;
	let i = oo(t.top / innerHeight, 1) * ei;
	return Math.max(i - r, 0) + (n ? Wa : 0);
}, ho = { duration: 0 }, go = { order: "together" }, _o = { order: fo }, vo = (e) => e.input || e.waited < Ba ? ho : e.refetch ? {
	order: "together",
	duration: Va
} : null, yo = (e) => e.height < Ha || e.pieces <= Ua ? go : { order: mo }, bo = {
	hold: Ba,
	choose: (e) => vo(e) ?? yo(e)
}, xo = new Set(ai), So = "script, noscript, template, base, meta, link", Co = /* @__PURE__ */ new Set([
	"iframe",
	"object",
	"embed"
]), wo = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	"src",
	"srcset",
	"sizes",
	"poster",
	"data",
	"srcdoc",
	"action",
	"formaction",
	"value",
	"alt",
	Ur
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
]), wo = (e) => e.replace(/[A-Z]/g, "X").replace(/[a-z]/g, "x").replace(/\d/g, "0");
function To(e, t) {
	let n = wo(t.data);
========
]), To = (e) => e.replace(/[A-Z]/g, "X").replace(/[a-z]/g, "x").replace(/\d/g, "0");
function Eo(e, t) {
	let n = To(t.data);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	t.data = n;
	let r = e.parentElement, i = Fi();
	if (!r || !i || !n.trim()) return;
	let a = getComputedStyle(r);
	i.font = `${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`;
	let o = (e) => {
		let t = e.replace(/\s+/g, " ");
		return a.textTransform === "uppercase" ? t.toUpperCase() : a.textTransform === "lowercase" ? t.toLowerCase() : t;
	}, s = (i.measureText(o(e.data)).width - i.measureText(o(n)).width) / o(n).length;
	if (Math.abs(s) < .01) return;
	let c = document.createElement("span");
	c.style.letterSpacing = `${(parseFloat(a.letterSpacing) || 0) + s}px`, t.replaceWith(c), c.append(t);
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Eo(e) {
	for (let t of e.querySelectorAll(xo)) t.remove();
	for (let t of e.querySelectorAll("*")) if (So.has(t.localName)) {
========
function Do(e) {
	for (let t of e.querySelectorAll(So)) t.remove();
	for (let t of e.querySelectorAll("*")) if (Co.has(t.localName)) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		let e = document.createElement("span");
		e.style.cssText = t.getAttribute("style") ?? "", e.style.display ||= "inline-block", t.replaceWith(e);
	} else {
		for (let { name: e, value: n } of [...t.attributes]) {
			let r = e.toLowerCase();
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			(r.startsWith("on") || Co.has(r) || r.endsWith("href") && /^\s*javascript:/i.test(n)) && t.removeAttribute(e);
========
			(r.startsWith("on") || wo.has(r) || r.endsWith("href") && /^\s*javascript:/i.test(n)) && t.removeAttribute(e);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		}
		t.localName === "img" && t.setAttribute("alt", "");
	}
	for (let t of e.querySelectorAll("video source, picture source")) t.remove();
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Do(e, t) {
	let n = e.cloneNode(!0), r = NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, i = document.createTreeWalker(e, r), a = document.createTreeWalker(n, r), o = [], s = [];
	for (; i.nextNode() && a.nextNode();) {
		let e = i.currentNode, n = a.currentNode;
		e.nodeType === Node.TEXT_NODE ? t && o.push([e, n]) : (bo.has(e.localName) || So.has(e.localName)) && s.push([e, n]);
========
function Oo(e, t) {
	let n = e.cloneNode(!0), r = NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, i = document.createTreeWalker(e, r), a = document.createTreeWalker(n, r), o = [], s = [];
	for (; i.nextNode() && a.nextNode();) {
		let e = i.currentNode, n = a.currentNode;
		e.nodeType === Node.TEXT_NODE ? t && o.push([e, n]) : (xo.has(e.localName) || Co.has(e.localName)) && s.push([e, n]);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	}
	for (let [e, t] of s) {
		let n = e.getBoundingClientRect();
		t.style.boxSizing = "border-box", t.style.width = `${n.width}px`, n.width && n.height ? (t.style.maxWidth = "100%", t.style.height = "auto", t.style.aspectRatio = `${n.width} / ${n.height}`) : t.style.height = `${n.height}px`;
	}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	for (let [e, t] of o) To(e, t);
	return Eo(n), n.innerHTML;
}
function Oo(e) {
	let t = document.createElement("template");
	return t.innerHTML = e, Eo(t.content), t.content;
}
var ko = (e, t) => [...e.children].map((e) => {
	let n = [...e.classList].sort().join("."), r = t > 1 && e.firstElementChild ? `(${ko(e, t - 1)})` : "";
	return `${e.localName}${n ? `.${n}` : ""}${r}`;
}).join(","), Ao = (e) => {
========
	for (let [e, t] of o) Eo(e, t);
	return Do(n), n.innerHTML;
}
function ko(e) {
	let t = document.createElement("template");
	return t.innerHTML = e, Do(t.content), t.content;
}
var Ao = (e, t) => [...e.children].map((e) => {
	let n = [...e.classList].sort().join("."), r = t > 1 && e.firstElementChild ? `(${Ao(e, t - 1)})` : "";
	return `${e.localName}${n ? `.${n}` : ""}${r}`;
}).join(","), jo = (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let t = 5381;
	for (let n = 0; n < e.length; n++) t = t * 33 ^ e.charCodeAt(n);
	return (t >>> 0).toString(36);
};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function jo(e) {
	let t = ko(e, 2);
	return t ? `${location.pathname}|${Ao(t)}` : null;
}
var Mo = !1;
try {
	Mo = !1;
} catch {
	Mo = !1;
}
var No = Mo, Po = /* @__PURE__ */ new Set();
function Fo(e, t) {
	!No || Po.has(e) || (Po.add(e), console.warn(`[skullet] ${t}`));
}
var Io = /^(https?:|\/|data:|blob:)/;
function Lo(e) {
	return typeof e == "string" ? Io.test(e) ? "" : wo(e) : Array.isArray(e) ? e.map(Lo) : e instanceof Date ? e : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Lo(t)])) : e;
}
var Ro = "skullet:shapes", zo = 2, Bo = 50, Vo = 2e4, Ho = /* @__PURE__ */ new Map(), Uo = /* @__PURE__ */ new Map();
function Wo(e, t) {
	return Uo.has(e) || Uo.set(e, /* @__PURE__ */ new Set()), Uo.get(e).add(t), () => Uo.get(e)?.delete(t);
}
function Go(e) {
	for (let t of Uo.get(e) ?? []) t();
}
function Ko() {
	try {
		let e = JSON.parse(localStorage.getItem(Ro) ?? "null");
		return e?.v === zo ? e.shapes : {};
========
function Mo(e) {
	let t = Ao(e, 2);
	return t ? `${location.pathname}|${jo(t)}` : null;
}
var No = !1;
try {
	No = !1;
} catch {
	No = !1;
}
var Po = No, Fo = /* @__PURE__ */ new Set();
function Io(e, t) {
	!Po || Fo.has(e) || (Fo.add(e), console.warn(`[skullet] ${t}`));
}
var Lo = /^(https?:|\/|data:|blob:)/;
function Ro(e) {
	return typeof e == "string" ? Lo.test(e) ? "" : To(e) : Array.isArray(e) ? e.map(Ro) : e instanceof Date ? e : e && typeof e == "object" ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Ro(t)])) : e;
}
var zo = "skullet:shapes", Bo = 2, Vo = 50, Ho = 2e4, Uo = /* @__PURE__ */ new Map(), Wo = /* @__PURE__ */ new Map();
function Go(e, t) {
	return Wo.has(e) || Wo.set(e, /* @__PURE__ */ new Set()), Wo.get(e).add(t), () => Wo.get(e)?.delete(t);
}
function Ko(e) {
	for (let t of Wo.get(e) ?? []) t();
}
function qo() {
	try {
		let e = JSON.parse(localStorage.getItem(zo) ?? "null");
		return e?.v === Bo ? e.shapes : {};
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	} catch {
		return {};
	}
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function qo(e) {
	try {
		localStorage.setItem(Ro, JSON.stringify({
			v: zo,
========
function Jo(e) {
	try {
		localStorage.setItem(zo, JSON.stringify({
			v: Bo,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			shapes: e
		}));
	} catch {}
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Jo(e, t) {
	Ho.set(e, Do(t, !1));
	let n = Do(t, !0);
	if (n.length > Vo) return;
	let r = Ko();
	delete r[e], r[e] = n;
	let i = Object.keys(r);
	for (let e of i.slice(0, i.length - Bo)) delete r[e];
	qo(r);
}
function Yo(e) {
	return Ho.get(e) ?? Ko()[e] ?? null;
}
var Xo = [
	100,
	90,
	60
].map((e) => `<div ${Kr} style="width:${e}%;height:0.75em;margin:0.5em 0;border-radius:0.25em"></div>`).join(""), Zo = new WeakSet(typeof document > "u" ? [] : document.querySelectorAll(`[${Fr}]`)), Qo = /* @__PURE__ */ new WeakMap();
function $o(e) {
	if (!e) return;
	let t = Qo.get(e);
	return Qo.delete(e), t;
}
function es(e, t) {
========
function Yo(e, t) {
	Uo.set(e, Oo(t, !1));
	let n = Oo(t, !0);
	if (n.length > Ho) return;
	let r = qo();
	delete r[e], r[e] = n;
	let i = Object.keys(r);
	for (let e of i.slice(0, i.length - Vo)) delete r[e];
	Jo(r);
}
function Xo(e) {
	return Uo.get(e) ?? qo()[e] ?? null;
}
var Zo = [
	100,
	90,
	60
].map((e) => `<div ${Kr} style="width:${e}%;height:0.75em;margin:0.5em 0;border-radius:0.25em"></div>`).join(""), Qo = new WeakSet(typeof document > "u" ? [] : document.querySelectorAll(`[${Fr}]`)), $o = /* @__PURE__ */ new WeakMap();
function es(e) {
	if (!e) return;
	let t = $o.get(e);
	return $o.delete(e), t;
}
function ts(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	for (let n of e.children) if (n.hasAttribute(t)) return n;
	let n = document.createElement("div");
	return n.setAttribute(t, ""), e.append(n), n;
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var ts = (e) => !!e.firstElementChild || !!e.textContent?.trim(), ns = class {
	constructor(e, t = {}) {
		this.root = e, this.options = t, di(), e[qr] = !0, e.setAttribute(Fr, ""), e.setAttribute("aria-hidden", "true"), e.inert = !0, this.ghost = es(e, Ir), this.snapshot = es(e, Lr), this.layer = es(e, Rr), this.hadContent = ts(this.ghost);
		let n = e.closest(`[${Nr}]`);
		n && eo(n, {
			served: Zo.has(e),
========
var ns = (e) => !!e.firstElementChild || !!e.textContent?.trim(), rs = class {
	constructor(e, t = {}) {
		this.root = e, this.options = t, di(), e[qr] = !0, e.setAttribute(Fr, ""), e.setAttribute("aria-hidden", "true"), e.inert = !0, this.ghost = ts(e, Ir), this.snapshot = ts(e, Lr), this.layer = ts(e, Rr), this.hadContent = ns(this.ghost);
		let n = e.closest(`[${Nr}]`);
		n && to(n, {
			served: Qo.has(e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			refetch: !!t.refetch && this.hadContent
		}), this.choose(), this.measure(), e[Jr]?.(), this.mutations = new MutationObserver(this.schedule), this.mutations.observe(this.ghost, {
			childList: !0,
			subtree: !0,
			characterData: !0,
			attributes: !0
		}), this.resize = typeof ResizeObserver > "u" ? null : new ResizeObserver(this.schedule), this.resize?.observe(e), e.addEventListener("load", this.schedule, !0), addEventListener("resize", this.schedule), document.fonts?.ready.then(this.schedule);
	}
	root;
	options;
	ghost;
	snapshot;
	layer;
	source = null;
	hadContent = !1;
	frame = 0;
	mutations;
	resize;
	schedule = () => {
		this.root.closest(`[${Hr}]`) || (cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			let e = ts(this.ghost);
========
			let e = ns(this.ghost);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			e !== this.hadContent && (this.hadContent = e, this.choose()), this.measure();
		}));
	};
	choose() {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		let e = "fallback", t = null, n = this.options.exact || Zo.has(this.root), r = !!this.ghost.querySelector(`[${Wr}]`);
		if ((n || r) && this.hadContent) e = "ghost";
		else {
			let n = this.options.id ?? jo(this.ghost);
			n && (Go(n), t = Yo(n)), t ? e = "recall" : this.hadContent && (e = "ghost");
		}
		e !== this.source && (e === "recall" && t ? this.snapshot.replaceChildren(Oo(t)) : e === "fallback" ? (this.snapshot.innerHTML = Xo, Fo(`fallback:${this.options.id}`, `Nothing to draw a skeleton from${this.options.id ? ` for "${this.options.id}"` : ""}. Pass \`sample\` data, or an \`id\` so its shape is remembered after the first load. For a lone placeholder box, use \`SkeletonBox\`.`)) : this.snapshot.replaceChildren()), this.ghost.toggleAttribute(Vr, e !== "ghost"), this.snapshot.toggleAttribute(Vr, e === "ghost"), this.source = e, Ei(this.root.closest(`[${Nr}]`), e === "recall" ? "remembered shape" : e === "fallback" ? "fallback" : this.options.exact ? "data" : Zo.has(this.root) ? "server render" : "sample");
	}
	measure() {
		let e = this.source === "ghost" ? this.ghost : this.snapshot;
		Ra(this.layer, fa(e, this.layer));
		let t = this.root.closest(`[${Nr}]`);
		t && Qo.set(t, {
========
		let e = "fallback", t = null, n = this.options.exact || Qo.has(this.root), r = !!this.ghost.querySelector(`[${Wr}]`);
		if ((n || r) && this.hadContent) e = "ghost";
		else {
			let n = this.options.id ?? Mo(this.ghost);
			n && (Ko(n), t = Xo(n)), t ? e = "recall" : this.hadContent && (e = "ghost");
		}
		e !== this.source && (e === "recall" && t ? this.snapshot.replaceChildren(ko(t)) : e === "fallback" ? (this.snapshot.innerHTML = Zo, Io(`fallback:${this.options.id}`, `Nothing to draw a skeleton from${this.options.id ? ` for "${this.options.id}"` : ""}. Pass \`sample\` data, or an \`id\` so its shape is remembered after the first load. For a lone placeholder box, use \`SkeletonBox\`.`)) : this.snapshot.replaceChildren()), this.ghost.toggleAttribute(Vr, e !== "ghost"), this.snapshot.toggleAttribute(Vr, e === "ghost"), this.source = e, Ei(this.root.closest(`[${Nr}]`), e === "recall" ? "remembered shape" : e === "fallback" ? "fallback" : this.options.exact ? "data" : Qo.has(this.root) ? "server render" : "sample");
	}
	measure() {
		let e = this.source === "ghost" ? this.ghost : this.snapshot;
		za(this.layer, fa(e, this.layer));
		let t = this.root.closest(`[${Nr}]`);
		t && $o.set(t, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			width: this.root.offsetWidth,
			height: this.root.offsetHeight,
			guessed: !(this.options.exact && this.source === "ghost"),
			images: [...e.querySelectorAll("img")].map((e) => e.getBoundingClientRect().height)
		});
	}
	destroy() {
		cancelAnimationFrame(this.frame), this.mutations.disconnect(), this.resize?.disconnect(), this.root.removeEventListener("load", this.schedule, !0), removeEventListener("resize", this.schedule), fi();
	}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
}, rs = 250, is = class {
	constructor(e, t = {}) {
		this.element = e, this.options = t, this.key = t.id ?? jo(e), this.untrack = this.key ? Wo(this.key, () => this.save()) : () => {}, (No || wi(e)) && this.check(), this.save(), this.mutations = new MutationObserver(this.schedule), this.mutations.observe(e, {
========
}, is = 250, as = class {
	constructor(e, t = {}) {
		this.element = e, this.options = t, this.key = t.id ?? Mo(e), this.untrack = this.key ? Go(this.key, () => this.save()) : () => {}, (Po || wi(e)) && this.check(), this.save(), this.mutations = new MutationObserver(this.schedule), this.mutations.observe(e, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			childList: !0,
			subtree: !0,
			characterData: !0
		}), this.resize = typeof ResizeObserver > "u" ? null : new ResizeObserver(this.schedule), this.resize?.observe(e), e.addEventListener("load", this.schedule, !0);
	}
	element;
	options;
	key;
	timer;
	mutations;
	resize;
	untrack;
	schedule = () => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		clearTimeout(this.timer), this.timer = setTimeout(() => this.save(), rs);
	};
	save() {
		clearTimeout(this.timer), this.key && this.element.isConnected && this.element.offsetHeight && Jo(this.key, this.element);
	}
	check() {
		let { data: e, id: t, rendered: n, sample: r } = this.options, i = t ? `<Skeleton id="${t}">` : "<Skeleton>", a = this.element.closest(`[${Nr}]`), o = $o(a);
		if (!o) return;
		o.guessed && n && !r && e != null && Fo(`sample:${this.key}`, `${i} has no \`sample\`, so a first load guesses its shape${t ? "" : " and it can't be remembered"}. Pass this to make it exact:
  sample={${JSON.stringify(Lo(e))}}`);
========
		clearTimeout(this.timer), this.timer = setTimeout(() => this.save(), is);
	};
	save() {
		clearTimeout(this.timer), this.key && this.element.isConnected && this.element.offsetHeight && Yo(this.key, this.element);
	}
	check() {
		let { data: e, id: t, rendered: n, sample: r } = this.options, i = t ? `<Skeleton id="${t}">` : "<Skeleton>", a = this.element.closest(`[${Nr}]`), o = es(a);
		if (!o) return;
		o.guessed && n && !r && e != null && Io(`sample:${this.key}`, `${i} has no \`sample\`, so a first load guesses its shape${t ? "" : " and it can't be remembered"}. Pass this to make it exact:
  sample={${JSON.stringify(Ro(e))}}`);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		let s = [...this.element.querySelectorAll("img")].filter((e) => !e.complete);
		Promise.all(s.map((e) => new Promise((t) => {
			e.addEventListener("load", t, { once: !0 }), e.addEventListener("error", t, { once: !0 });
		}))).then(() => {
			if (!this.element.isConnected) return;
			let e = this.element.offsetWidth, t = this.element.offsetHeight;
			if (Di(a, {
				width: e - o.width,
				height: t - o.height
			}), Math.abs(e - o.width) <= 1 && Math.abs(t - o.height) <= 1) return;
			let r = [...this.element.querySelectorAll("img")].filter((e, t) => (o.images[t] ?? 0) < 1 && e.getBoundingClientRect().height >= 1).map((e) => e.currentSrc.split("/").pop() || "an image");
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			r.length ? Fo(`unsized:${this.key}`, `${i}'s skeleton had no room for ${r.length === 1 ? "an image" : `${r.length} images`} (${r.slice(0, 3).join(", ")}${r.length > 3 ? ", …" : ""}), so the layout jumped when they loaded. Give each \`width\` and \`height\` attributes, or an \`aspect-ratio\`, so its space is known before it loads.`) : Fo(`jump:${this.key}`, o.guessed ? `${i}'s skeleton was ${o.width}\xD7${o.height}px but its content is ${e}\xD7${t}px, so the layout jumped on reveal. ${n ? "Pass `sample` data shaped like the real thing" : "Pass an `id` so its shape is remembered"}, and give images a size.` : `${i}'s skeleton was drawn from the data on screen (${o.width}\xD7${o.height}px), but the new data is ${e}\xD7${t}px, so the layout jumped on reveal. When new data adds to what's shown \u2014 another page of a list \u2014 give the addition a reveal of its own.`);
========
			r.length ? Io(`unsized:${this.key}`, `${i}'s skeleton had no room for ${r.length === 1 ? "an image" : `${r.length} images`} (${r.slice(0, 3).join(", ")}${r.length > 3 ? ", …" : ""}), so the layout jumped when they loaded. Give each \`width\` and \`height\` attributes, or an \`aspect-ratio\`, so its space is known before it loads.`) : Io(`jump:${this.key}`, o.guessed ? `${i}'s skeleton was ${o.width}\xD7${o.height}px but its content is ${e}\xD7${t}px, so the layout jumped on reveal. ${n ? "Pass `sample` data shaped like the real thing" : "Pass an `id` so its shape is remembered"}, and give images a size.` : `${i}'s skeleton was drawn from the data on screen (${o.width}\xD7${o.height}px), but the new data is ${e}\xD7${t}px, so the layout jumped on reveal. When new data adds to what's shown \u2014 another page of a list \u2014 give the addition a reveal of its own.`);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		});
	}
	destroy() {
		this.save(), clearTimeout(this.timer), this.mutations.disconnect(), this.resize?.disconnect(), this.element.removeEventListener("load", this.schedule, !0), this.untrack();
	}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
}, as = () => {}, os = (e) => {
	if (e.loading !== "lazy") return !1;
	let t = e.getBoundingClientRect();
	return t.bottom < -innerHeight || t.top > innerHeight * 2;
}, ss = (e) => [...e.querySelectorAll("img")].filter((e) => !e.complete && !os(e));
function cs(e) {
	let t = e.complete ? Promise.resolve() : new Promise((t) => {
		e.addEventListener("load", () => t(), { once: !0 }), e.addEventListener("error", () => t(), { once: !0 });
	});
	return Promise.race([t.then(() => e.decode?.()).then(as, as), new Promise((e) => setTimeout(e, ni))]);
}
var ls = 360, us = 2, ds = 600, fs = 40, ps = fs / ka, ms = 320, hs = 120, gs = .45, _s = (e) => e.left + e.top * Oa, vs = (e) => e.width + e.height * Oa, ys = (e, t) => _s(t) - ps + (vs(t) + 2 * ps) * e, bs = {
========
}, os = () => {}, ss = (e) => {
	if (e.loading !== "lazy") return !1;
	let t = e.getBoundingClientRect();
	return t.bottom < -innerHeight || t.top > innerHeight * 2;
}, cs = (e) => [...e.querySelectorAll("img")].filter((e) => !e.complete && !ss(e));
function ls(e) {
	let t = e.complete ? Promise.resolve() : new Promise((t) => {
		e.addEventListener("load", () => t(), { once: !0 }), e.addEventListener("error", () => t(), { once: !0 });
	});
	return Promise.race([t.then(() => e.decode?.()).then(os, os), new Promise((e) => setTimeout(e, ni))]);
}
var us = 360, ds = 2, fs = 600, ps = 40, ms = ps / ka, hs = 320, gs = 120, _s = .45, vs = (e) => e.left + e.top * Oa, ys = (e) => e.width + e.height * Oa, bs = (e, t) => vs(t) - ms + (ys(t) + 2 * ms) * e, xs = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	start: -1 / 0,
	origin: 0,
	speed: 1
};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function xs(e) {
	let t = e.querySelector(`:scope > [${Hr}] [${Rr}]`), n = t && Fa(t);
	if (!n) return null;
	let r = io(e);
	if (r.width * r.height > innerWidth * innerHeight * Ka) return null;
	let i = _s(r), a = i + vs(r), o = performance.now(), s = o - bs.start;
	s <= Wa && (i - bs.origin) / bs.speed >= s && (a - bs.origin) / bs.speed - s <= ds || (bs = {
		start: o,
		origin: i,
		speed: Math.max(us / n, (a - i) / ls)
	});
	let { start: c, origin: l, speed: u } = bs;
	return {
		delay: (i - ps - l) / u - (o - c),
		duration: (a - i + 2 * ps) / u
	};
}
var Ss = (e) => (t, { rect: n, reveal: r }) => {
	let i = (ys(t, r) - _s(n)) * ka;
	return `linear-gradient(${Aa}, ${Array.from({ length: $ + 1 }, (t, n) => {
		let r = e ? 1 - Ma(n / $) : Ma(n / $), a = -fs + 2 * fs * n / $;
		return `rgb(0 0 0 / ${r.toFixed(3)}) ${(i + a).toFixed(2)}px`;
	}).join(", ")})`;
}, Cs = "http://www.w3.org/2000/svg", ws = null, Ts = 0;
function Es() {
	return ws?.isConnected || (ws = document.createElementNS(Cs, "svg"), ws.setAttribute("aria-hidden", "true"), ws.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", document.body.append(ws)), ws;
}
var Ds = (e, t) => {
	let n = document.createElementNS(Cs, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}, Os = {
	mask: Ss(!0),
	out: Ss(!1),
	effect: (e, { rect: t, reveal: n, progress: r }) => {
		if (ga()) return;
		let i = _s(t), a = vs(t), o = ms / 2 / ka, s = () => ys(r(), n) - i - hs / ka;
		if (s() - o > a) return;
		let c = 2 * o + t.height * Oa, l = c / 2, u = t.height / 2, d = ms / 2 * ka, f = ms / 2 * Oa * ka, p = document.createElement("canvas");
========
function Ss(e) {
	let t = e.querySelector(`:scope > [${Hr}] [${Rr}]`), n = t && Ia(t);
	if (!n) return null;
	let r = ao(e);
	if (r.width * r.height > innerWidth * innerHeight * qa) return null;
	let i = vs(r), a = i + ys(r), o = performance.now(), s = o - xs.start;
	s <= Ga && (i - xs.origin) / xs.speed >= s && (a - xs.origin) / xs.speed - s <= fs || (xs = {
		start: o,
		origin: i,
		speed: Math.max(ds / n, (a - i) / us)
	});
	let { start: c, origin: l, speed: u } = xs;
	return {
		delay: (i - ms - l) / u - (o - c),
		duration: (a - i + 2 * ms) / u
	};
}
var Cs = (e) => (t, { rect: n, reveal: r }) => {
	let i = (bs(t, r) - vs(n)) * ka;
	return `linear-gradient(${Aa}, ${Array.from({ length: Ma + 1 }, (t, n) => {
		let r = e ? 1 - Na(n / Ma) : Na(n / Ma), a = -ps + 2 * ps * n / Ma;
		return `rgb(0 0 0 / ${r.toFixed(3)}) ${(i + a).toFixed(2)}px`;
	}).join(", ")})`;
}, ws = "http://www.w3.org/2000/svg", Ts = null, Es = 0;
function Ds() {
	return Ts?.isConnected || (Ts = document.createElementNS(ws, "svg"), Ts.setAttribute("aria-hidden", "true"), Ts.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", document.body.append(Ts)), Ts;
}
var Os = (e, t) => {
	let n = document.createElementNS(ws, e);
	for (let [e, r] of Object.entries(t)) n.setAttribute(e, String(r));
	return n;
}, ks = {
	mask: Cs(!0),
	out: Cs(!1),
	effect: (e, { rect: t, reveal: n, progress: r }) => {
		if (ga()) return;
		let i = vs(t), a = ys(t), o = hs / 2 / ka, s = () => bs(r(), n) - i - gs / ka;
		if (s() - o > a) return;
		let c = 2 * o + t.height * Oa, l = c / 2, u = t.height / 2, d = hs / 2 * ka, f = hs / 2 * Oa * ka, p = document.createElement("canvas");
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		p.width = Math.ceil(c), p.height = Math.ceil(t.height);
		let m = p.getContext("2d");
		if (!m) return;
		let h = m.createLinearGradient(l - d, u - f, l + d, u + f);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		for (let e = 0; e <= $; e++) {
			let t = e / $;
			h.addColorStop(t, `rgb(255 255 255 / ${Ma(1 - Math.abs(t * 2 - 1)).toFixed(3)})`);
		}
		m.fillStyle = h, m.fillRect(0, 0, p.width, p.height);
		let g = `skullet-gloss-${++Ts}`, _ = Ds("filter", {
			id: g,
			"color-interpolation-filters": "sRGB",
			primitiveUnits: "objectBoundingBox"
		}), v = Ds("feComponentTransfer", {
========
		for (let e = 0; e <= Ma; e++) {
			let t = e / Ma;
			h.addColorStop(t, `rgb(255 255 255 / ${Na(1 - Math.abs(t * 2 - 1)).toFixed(3)})`);
		}
		m.fillStyle = h, m.fillRect(0, 0, p.width, p.height);
		let g = `skullet-gloss-${++Es}`, _ = Os("filter", {
			id: g,
			"color-interpolation-filters": "sRGB",
			primitiveUnits: "objectBoundingBox"
		}), v = Os("feComponentTransfer", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			in: "SourceGraphic",
			result: "lit"
		});
		for (let e of [
			"R",
			"G",
			"B"
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		]) v.append(Ds(`feFunc${e}`, {
			type: "linear",
			slope: 1 - gs,
			intercept: gs
		}));
		let y = Ds("feImage", {
========
		]) v.append(Os(`feFunc${e}`, {
			type: "linear",
			slope: 1 - _s,
			intercept: _s
		}));
		let y = Os("feImage", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			href: p.toDataURL(),
			y: 0,
			width: c / t.width,
			height: 1,
			preserveAspectRatio: "none",
			result: "band"
		});
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		_.append(v, y, Ds("feComposite", {
========
		_.append(v, y, Os("feComposite", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			in: "lit",
			in2: "band",
			operator: "in",
			result: "shine"
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		}), Ds("feComposite", {
			in: "shine",
			in2: "SourceGraphic",
			operator: "over"
		})), Es().append(_), e.style.filter = `url(#${g})`;
========
		}), Os("feComposite", {
			in: "shine",
			in2: "SourceGraphic",
			operator: "over"
		})), Ds().append(_), e.style.filter = `url(#${g})`;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		let b = () => {
			let n = s();
			n - o > a || !e.isConnected ? (e.style.filter.includes(g) && (e.style.filter = ""), _.remove()) : (y.setAttribute("x", ((n - l - u * Oa) / t.width).toFixed(4)), requestAnimationFrame(b));
		};
		b();
	}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
}, ks = {
	together: ho,
	sequence: go,
	smart: yo,
	sweep: {
		hold: za,
		choose: (e) => {
			let t = _o(e);
			if (t) return t;
			let n = xs(e.reveal);
			return n ? {
				wipe: Os,
				...n
			} : vo(e);
		}
	}
}, As = (e = "smart") => typeof e == "string" ? ks[e] : e, js = () => {}, Ms = (e) => e.finished.then(js, js), Ns = /* @__PURE__ */ new WeakMap();
function Ps(e, t = 0, n = 200, r = 0, i) {
	return ha() ? Promise.resolve() : Ms(e.animate([{
========
}, As = {
	together: go,
	sequence: _o,
	smart: bo,
	sweep: {
		hold: Ba,
		choose: (e) => {
			let t = vo(e);
			if (t) return t;
			let n = Ss(e.reveal);
			return n ? {
				wipe: ks,
				...n
			} : yo(e);
		}
	}
}, js = (e = "smart") => typeof e == "string" ? As[e] : e, Ms = () => {}, Ns = (e) => e.finished.then(Ms, Ms), Ps = /* @__PURE__ */ new WeakMap();
function Fs(e, t = 0, n = 200, r = 0, i) {
	return ha() ? Promise.resolve() : Ns(e.animate([{
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		...i,
		opacity: r
	}, { opacity: 1 }], {
		duration: n,
		delay: t,
		easing: "ease",
		fill: "backwards"
	}));
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Fs = (e) => !!e.querySelector(`[${Rr}], [${Ir}], :scope > [${Wr}]`), Is = (e, t) => Math.abs(e.left - t.left) < 2 && Math.abs(e.top - t.top) < 2 && Math.abs(e.width - t.width) < 2 && Math.abs(e.height - t.height) < 2, Ls = /* @__PURE__ */ new WeakMap();
function Rs(e) {
	for (let t of Ls.get(e) ?? []) t.remove();
	Ls.delete(e);
}
function zs(e, t) {
	let n = ss(e), r = [...t.children].some((t) => t !== e && t.hasAttribute("skullet-pane") && Fs(t));
========
var Is = (e) => !!e.querySelector(`[${Rr}], [${Ir}], :scope > [${Wr}]`), Ls = (e, t) => Math.abs(e.left - t.left) < 2 && Math.abs(e.top - t.top) < 2 && Math.abs(e.width - t.width) < 2 && Math.abs(e.height - t.height) < 2, Rs = /* @__PURE__ */ new WeakMap();
function zs(e) {
	for (let t of Rs.get(e) ?? []) t.remove();
	Rs.delete(e);
}
function Bs(e, t) {
	let n = cs(e), r = [...t.children].some((t) => t !== e && t.hasAttribute("skullet-pane") && Is(t));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	if (n.length && r) {
		for (let e of n) e.style.opacity = "0";
		queueMicrotask(() => {
			if (!e.isConnected) return;
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			let r = t.getBoundingClientRect(), i = [...t.querySelectorAll(`:scope > [${Hr}] [${Rr}]`)].flatMap(La), a = Ls.get(t) ?? /* @__PURE__ */ new Set();
			Ls.set(t, a);
			for (let e of n) {
				let n = e.getBoundingClientRect(), o = i.find((e) => Is(e.getBoundingClientRect(), n)), s = o?.getBoundingClientRect() ?? n, c = document.createElement("div");
========
			let r = t.getBoundingClientRect(), i = [...t.querySelectorAll(`:scope > [${Hr}] [${Rr}]`)].flatMap(Ra), a = Rs.get(t) ?? /* @__PURE__ */ new Set();
			Rs.set(t, a);
			for (let e of n) {
				let n = e.getBoundingClientRect(), o = i.find((e) => Ls(e.getBoundingClientRect(), n)), s = o?.getBoundingClientRect() ?? n, c = document.createElement("div");
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
				c.setAttribute(zr, ""), Object.assign(c.style, {
					position: "absolute",
					left: `${s.left - r.left - t.clientLeft}px`,
					top: `${s.top - r.top - t.clientTop}px`,
					width: `${s.width}px`,
					height: `${s.height}px`,
					borderRadius: o?.style.borderRadius || getComputedStyle(e).borderRadius,
					backgroundColor: Qr,
					backgroundRepeat: "no-repeat",
					pointerEvents: "none"
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				}), t.append(c), a.add(c), o && (o.style.visibility = "hidden"), Pa(c), cs(e).then(() => {
					if (a.has(c)) {
						if (a.delete(c), e.style.opacity = "", Ps(e), ha()) return c.remove();
						Ms(c.animate([{ opacity: 1 }, { opacity: 0 }], {
========
				}), t.append(c), a.add(c), o && (o.style.visibility = "hidden"), Fa(c), ls(e).then(() => {
					if (a.has(c)) {
						if (a.delete(c), e.style.opacity = "", Fs(e), ha()) return c.remove();
						Ns(c.animate([{ opacity: 1 }, { opacity: 0 }], {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							duration: 200,
							easing: "ease",
							fill: "forwards"
						})).then(() => c.remove());
					}
				});
			}
		});
	}
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Bs(e, t) {
	return ha() ? Promise.resolve() : Promise.all(to(e).map((e) => {
		let n = t.pieceDelay(e);
		if (n !== null) return Ps(e, n, t.duration, 0, t.enter);
	})).then(js);
}
function Vs(e) {
========
function Vs(e, t) {
	return ha() ? Promise.resolve() : Promise.all(no(e).map((e) => {
		let n = t.pieceDelay(e);
		if (n !== null) return Fs(e, n, t.duration, 0, t.enter);
	})).then(Ms);
}
function Hs(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	for (let t of e.querySelectorAll(`:scope > [${Hr}]`)) {
		for (let e of _a(t)) e.finish();
		t.style.opacity = "0";
	}
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Hs(e) {
	let t = 0;
	for (let n of e.querySelectorAll(`:scope > [${Hr}]`)) if (!Fs(n)) {
========
function Us(e) {
	let t = 0;
	for (let n of e.querySelectorAll(`:scope > [${Hr}]`)) if (!Is(n)) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		t = Math.max(t, parseFloat(getComputedStyle(n).opacity) || 0);
		for (let e of _a(n)) e.finish();
		n.style.opacity = "0";
	}
	return t;
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Us(e, t = "smart", { initial: n = !1 } = {}) {
	let r = Ws.get(e);
	return r || (r = Gs(e, t, n), Ws.set(e, r)), r;
}
var Ws = /* @__PURE__ */ new WeakMap();
function Gs(e, t, n) {
	let r = e.parentElement, i = As(t);
	if (Fs(e)) {
		r && Rs(r);
		let t = Math.max(i.hold ?? 0, 0);
		return t ? (r && Ns.set(r, {
			kind: "skeleton",
			hold: t
		}), n ? Promise.resolve() : Ps(e, t)) : (r && Ns.delete(r), n ? Promise.resolve() : Ps(e));
	}
	if (n || !r) return Promise.resolve();
	let a = Hs(r);
	if (a > .01) {
		let t = 200 * (1 - a);
		return Ns.set(r, {
			kind: "together",
			delay: 0,
			duration: t
		}), Ps(e, 0, t, a);
	}
	zs(e, r);
	let o = lo(e, r, i, (e) => Fo(`enter:${e}`, `\`enter\` can't set \`${e}\`: only properties that change nothing's layout animate, so the reveal never moves the page.`));
	return Ns.set(r, o), o.kind === "instant" ? (Vs(r), Promise.resolve()) : o.kind === "sequence" ? Bs(e, o) : o.kind === "wipe" ? ic(e, o, !0) : Ps(e, o.delay, o.duration, 0, o.enter);
}
function Ks(e) {
========
function Ws(e, t = "smart", { initial: n = !1 } = {}) {
	let r = Gs.get(e);
	return r || (r = Ks(e, t, n), Gs.set(e, r)), r;
}
var Gs = /* @__PURE__ */ new WeakMap();
function Ks(e, t, n) {
	let r = e.parentElement, i = js(t);
	if (Is(e)) {
		r && zs(r);
		let t = Math.max(i.hold ?? 0, 0);
		return t ? (r && Ps.set(r, {
			kind: "skeleton",
			hold: t
		}), n ? Promise.resolve() : Fs(e, t)) : (r && Ps.delete(r), n ? Promise.resolve() : Fs(e));
	}
	if (n || !r) return Promise.resolve();
	let a = Us(r);
	if (a > .01) {
		let t = 200 * (1 - a);
		return Ps.set(r, {
			kind: "together",
			delay: 0,
			duration: t
		}), Fs(e, 0, t, a);
	}
	Bs(e, r);
	let o = uo(e, r, i, (e) => Io(`enter:${e}`, `\`enter\` can't set \`${e}\`: only properties that change nothing's layout animate, so the reveal never moves the page.`));
	return Ps.set(r, o), o.kind === "instant" ? (Hs(r), Promise.resolve()) : o.kind === "sequence" ? Vs(e, o) : o.kind === "wipe" ? ac(e, o, !0) : Fs(e, o.delay, o.duration, 0, o.enter);
}
function qs(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let t = e.getBoundingClientRect(), n = e.offsetParent ?? document.documentElement, r = n.getBoundingClientRect();
	return {
		top: t.top - r.top - n.clientTop,
		left: t.left - r.left - n.clientLeft,
		width: t.width,
		height: t.height
	};
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function qs(e, t = Ks(e)) {
========
function Js(e, t = qs(e)) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	return Object.assign(e.style, {
		position: "absolute",
		top: `${t.top}px`,
		left: `${t.left}px`,
		width: `${t.width}px`,
		height: `${t.height}px`,
		margin: "0",
		boxSizing: "border-box",
		pointerEvents: "none"
	}), e.inert = !0, e.setAttribute(Hr, ""), t;
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Js = /* @__PURE__ */ new WeakMap();
function Ys(e, t) {
	let n = e.querySelector(`:scope > [${Pr}]:not([${Hr}])`);
	if (!n) return;
	let r = Js.get(e), i = e.getBoundingClientRect().height;
	r?.animation.cancel();
	let a = e.getBoundingClientRect().height, o = r ? i : a - n.getBoundingClientRect().height + t.height;
	if (Math.abs(o - a) < .5) {
		r && Xs(e, r);
========
var Ys = /* @__PURE__ */ new WeakMap();
function Xs(e, t) {
	let n = e.querySelector(`:scope > [${Pr}]:not([${Hr}])`);
	if (!n) return;
	let r = Ys.get(e), i = e.getBoundingClientRect().height;
	r?.animation.cancel();
	let a = e.getBoundingClientRect().height, o = r ? i : a - n.getBoundingClientRect().height + t.height;
	if (Math.abs(o - a) < .5) {
		r && Zs(e, r);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		return;
	}
	let { overflow: s, boxSizing: c } = r ?? e.style;
	Object.assign(e.style, {
		overflow: "clip",
		boxSizing: "border-box"
	});
	let l = e.animate([{ height: `${o}px` }, { height: `${a}px` }], {
		duration: ti,
		easing: "cubic-bezier(0.2, 0, 0, 1)"
	}), u = {
		animation: l,
		overflow: s,
		boxSizing: c
	};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	Js.set(e, u), Ms(l).then(() => {
		Js.get(e) === u && Xs(e, u);
	});
}
function Xs(e, { overflow: t, boxSizing: n }) {
	Js.delete(e), Object.assign(e.style, {
========
	Ys.set(e, u), Ns(l).then(() => {
		Ys.get(e) === u && Zs(e, u);
	});
}
function Zs(e, { overflow: t, boxSizing: n }) {
	Ys.delete(e), Object.assign(e.style, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		overflow: t,
		boxSizing: n
	});
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Zs(e, t) {
	let n = parseFloat(getComputedStyle(e).opacity), r = Number.isNaN(n) ? 1 : n;
	for (let t of _a(e)) t.cancel();
	rc(e), e.style.filter = "";
	let i = e.parentElement;
	i && !Fs(e) && Rs(i);
	let a = qs(e, t), o = (t, n) => ma() ? Ms(e.animate([{ opacity: r }, { opacity: 0 }], {
========
function Qs(e, t) {
	let n = parseFloat(getComputedStyle(e).opacity), r = Number.isNaN(n) ? 1 : n;
	for (let t of _a(e)) t.cancel();
	ic(e), e.style.filter = "";
	let i = e.parentElement;
	i && !Is(e) && zs(i);
	let a = Js(e, t), o = (t, n) => ma() ? Ns(e.animate([{ opacity: r }, { opacity: 0 }], {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		duration: n * r,
		delay: t,
		easing: "ease",
		fill: "forwards"
	})) : (e.style.opacity = "0", Promise.resolve());
	return Promise.resolve().then(() => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		let t = i && Ns.get(i), n = ha() || t?.kind === "instant";
		if (i && !n && Ys(i, a), t?.kind === "skeleton") return o(t.hold, 200);
		if (n) e.style.opacity = "0";
		else return t?.kind === "sequence" && Fs(e) ? Qs(e, t) : t?.kind === "wipe" && Fs(e) ? ic(e, t, !1) : t?.kind === "together" ? o(t.delay, t.duration) : o(0, 200);
	});
}
function Qs(e, t) {
	for (let t of e.querySelectorAll(`[${Ir}], [${Lr}]`)) t.style.visibility = "hidden";
	let n = [...e.querySelectorAll(`[${Ir}] [${Wr}]`)].filter((e) => !e.parentElement?.closest(`[${Wr}]`));
	for (let e of n) e.style.visibility = "visible";
	let r = [...[...e.querySelectorAll(`[${Rr}]`)].flatMap(La), ...n];
	return Promise.all(r.map((e) => {
		let n = e.getBoundingClientRect(), r = (n) => Ms(e.animate([{ opacity: 1 }, { opacity: 0 }], {
========
		let t = i && Ps.get(i), n = ha() || t?.kind === "instant";
		if (i && !n && Xs(i, a), t?.kind === "skeleton") return o(t.hold, 200);
		if (n) e.style.opacity = "0";
		else return t?.kind === "sequence" && Is(e) ? $s(e, t) : t?.kind === "wipe" && Is(e) ? ac(e, t, !1) : t?.kind === "together" ? o(t.delay, t.duration) : o(0, 200);
	});
}
function $s(e, t) {
	for (let t of e.querySelectorAll(`[${Ir}], [${Lr}]`)) t.style.visibility = "hidden";
	let n = [...e.querySelectorAll(`[${Ir}] [${Wr}]`)].filter((e) => !e.parentElement?.closest(`[${Wr}]`));
	for (let e of n) e.style.visibility = "visible";
	let r = [...[...e.querySelectorAll(`[${Rr}]`)].flatMap(Ra), ...n];
	return Promise.all(r.map((e) => {
		let n = e.getBoundingClientRect(), r = (n) => Ns(e.animate([{ opacity: 1 }, { opacity: 0 }], {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			duration: t.duration,
			delay: n,
			easing: "ease",
			fill: "forwards"
		})), i = t.boneDelay(n);
		if (i === null) e.style.opacity = "0";
		else return r(i);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	})).then(js);
}
var $s = 100, ec = /* @__PURE__ */ new WeakMap();
function tc(e, t) {
	e.style.setProperty("mask-image", t), e.style.setProperty("-webkit-mask-image", t);
}
function nc(e, t) {
	tc(e, `linear-gradient(#000 0 0), ${t}`), e.style.setProperty("-webkit-mask-composite", "xor"), e.style.setProperty("mask-composite", "exclude");
}
function rc(e) {
	ec.get(e)?.();
========
	})).then(Ms);
}
var ec = 100, tc = /* @__PURE__ */ new WeakMap();
function nc(e, t) {
	e.style.setProperty("mask-image", t), e.style.setProperty("-webkit-mask-image", t);
}
function rc(e, t) {
	nc(e, `linear-gradient(#000 0 0), ${t}`), e.style.setProperty("-webkit-mask-composite", "xor"), e.style.setProperty("mask-composite", "exclude");
}
function ic(e) {
	tc.get(e)?.();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	for (let t of [
		"mask-image",
		"-webkit-mask-image",
		"mask-composite",
		"-webkit-mask-composite"
	]) e.style.removeProperty(t);
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function ic(e, t, n) {
========
function ac(e, t, n) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let r = {
		rect: e.getBoundingClientRect(),
		reveal: t.reveal
	}, { mask: i, out: a } = t.wipe, o = (t) => {
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		n ? tc(e, i(t, r)) : a ? tc(e, a(t, r)) : nc(e, i(t, r));
========
		n ? nc(e, i(t, r)) : a ? nc(e, a(t, r)) : rc(e, i(t, r));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	}, s = () => (performance.now() - t.start) / t.duration;
	return s() >= 1 ? (n || (e.style.opacity = "0"), Promise.resolve()) : (n && (t.wipe.effect?.(e, {
		...r,
		progress: s
	}), t.enter && e.animate([t.enter, {}], {
		duration: t.duration,
		delay: Math.max(t.start - performance.now(), 0),
		easing: "ease",
		fill: "backwards"
	})), new Promise((n) => {
		let r = 0, i = performance.now(), a = 0, c = () => {
			let e = performance.now();
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			if (e - i > $s && (t.stalled = !0), i = e, t.stalled) return l(a);
			a = Math.min(Math.max(s(), 0), 1), o(a), a < 1 ? r = requestAnimationFrame(c) : l(null);
		}, l = (t = null) => {
			cancelAnimationFrame(r), clearTimeout(u), ec.delete(e), n(t);
		}, u = setTimeout(() => l(null), Math.max(t.start + t.duration - performance.now(), 0) + $s);
		ec.set(e, l), c();
	}).then((t) => {
		if (rc(e), t === null) {
========
			if (e - i > ec && (t.stalled = !0), i = e, t.stalled) return l(a);
			a = Math.min(Math.max(s(), 0), 1), o(a), a < 1 ? r = requestAnimationFrame(c) : l(null);
		}, l = (t = null) => {
			cancelAnimationFrame(r), clearTimeout(u), tc.delete(e), n(t);
		}, u = setTimeout(() => l(null), Math.max(t.start + t.duration - performance.now(), 0) + ec);
		tc.set(e, l), c();
	}).then((t) => {
		if (ic(e), t === null) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			n || (e.style.opacity = "0");
			return;
		}
		let r = 200 * (1 - t);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		return n ? Ps(e, 0, r, t) : Ms(e.animate([{ opacity: 1 - t }, { opacity: 0 }], {
========
		return n ? Fs(e, 0, r, t) : Ns(e.animate([{ opacity: 1 - t }, { opacity: 0 }], {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			duration: r,
			easing: "ease",
			fill: "forwards"
		})).then(() => {
			e.style.opacity = "0";
		});
	}));
}
// node_modules/skullet/dist/react/index.mjs
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var ac = X.createContext({}), oc = X.createContext(null), sc = () => X.useContext(ac), cc = () => X.useContext(oc), lc = () => sc().reveal;
function uc({ children: e, ...t }) {
========
var oc = Z.createContext({}), sc = Z.createContext(null), cc = () => Z.useContext(oc), lc = () => Z.useContext(sc), uc = () => cc().reveal;
function dc({ children: e, ...t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	let { debug: n, theme: r, mode: i, text: a, nonce: o } = t, s = _i({
		theme: r,
		mode: i,
		text: a
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}), [c] = X.useState(() => ({ sent: !1 }));
	return X.useEffect(() => {
		n !== void 0 && Ti(n);
	}, [n]), (0, Z.jsx)(ac.Provider, {
		value: t,
		children: (0, Z.jsxs)(oc.Provider, {
========
	}), [c] = Z.useState(() => ({ sent: !1 }));
	return Z.useEffect(() => {
		n !== void 0 && Ti(n);
	}, [n]), (0, Q.jsx)(oc.Provider, {
		value: t,
		children: (0, Q.jsxs)(sc.Provider, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			value: c,
			children: [s && (0, Z.jsx)("style", {
				nonce: o,
				children: s
			}), e]
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var dc = typeof window > "u" ? X.useEffect : X.useLayoutEffect, fc = () => X.useInsertionEffect(() => (di(), fi), []), pc = Number("19.3.1".split(".")[0]) >= 19, mc = () => {
	let { nonce: e } = sc();
	return pc ? (0, Z.jsx)("style", {
========
var fc = typeof window > "u" ? Z.useEffect : Z.useLayoutEffect, pc = () => Z.useInsertionEffect(() => (di(), fi), []), mc = Number("19.3.1".split(".")[0]) >= 19, hc = () => {
	let { nonce: e } = cc();
	return mc ? (0, Q.jsx)("style", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		href: "skullet",
		precedence: "medium",
		nonce: e,
		children: si
	}) : null;
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
}, hc = pc ? { inert: !0 } : { inert: "" }, gc = (e) => X.Children.map(e, (e) => {
	if (!X.isValidElement(e)) return e;
	let t = e.type.Skeleton;
	return t ? (0, Z.jsx)("span", {
		[Wr]: "",
		children: (0, Z.jsx)(t, { ...e.props })
	}) : e.props.children && typeof e.props.children != "function" ? X.cloneElement(e, void 0, gc(e.props.children)) : e;
}), _c = () => () => {}, vc = () => X.useSyncExternalStore(_c, () => !1, () => !0), yc = ({ children: e, id: t, exact: n, refetch: r, label: i }) => {
	let a = X.useRef(null), { nonce: o } = sc(), s = cc(), c = vc(), l = pi;
	return c && s && (s.sent && (l = "(s=>{let k=Symbol.for(\"skullet.boot\"),b=self[k];typeof b==\"function\"?b(s):(self[k]=b||[]).push(s)})(document.currentScript)"), s.sent = !0), dc(() => {
		if (!a.current) return;
		let e = new ns(a.current, {
========
}, gc = mc ? { inert: !0 } : { inert: "" }, _c = (e) => Z.Children.map(e, (e) => {
	if (!Z.isValidElement(e)) return e;
	let t = e.type.Skeleton;
	return t ? (0, Q.jsx)("span", {
		[Wr]: "",
		children: (0, Q.jsx)(t, { ...e.props })
	}) : e.props.children && typeof e.props.children != "function" ? Z.cloneElement(e, void 0, _c(e.props.children)) : e;
}), vc = () => () => {}, yc = () => Z.useSyncExternalStore(vc, () => !1, () => !0), bc = ({ children: e, id: t, exact: n, refetch: r, label: i }) => {
	let a = Z.useRef(null), { nonce: o } = cc(), s = lc(), c = yc(), l = pi;
	return c && s && (s.sent && (l = "(s=>{let k=Symbol.for(\"skullet.boot\"),b=self[k];typeof b==\"function\"?b(s):(self[k]=b||[]).push(s)})(document.currentScript)"), s.sent = !0), fc(() => {
		if (!a.current) return;
		let e = new rs(a.current, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			id: t,
			exact: n,
			refetch: r
		});
		return () => e.destroy();
	}, [
		t,
		n,
		r
	]), (0, Z.jsxs)(Z.Fragment, { children: [
		i && (0, Z.jsx)("span", {
			"skullet-status": "",
			children: i
		}),
		(0, Z.jsxs)("div", {
			ref: a,
			[Fr]: "",
			"aria-hidden": !0,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			...hc,
			children: [
				(0, Z.jsx)("div", {
					[Ir]: "",
					children: gc(e)
				}),
				(0, Z.jsx)("div", { [Lr]: "" }),
				(0, Z.jsx)("div", { [Rr]: "" })
========
			...gc,
			children: [
				(0, Q.jsx)("div", {
					[Ir]: "",
					children: _c(e)
				}),
				(0, Q.jsx)("div", { [Lr]: "" }),
				(0, Q.jsx)("div", { [Rr]: "" })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			]
		}),
		c && (0, Z.jsx)("script", {
			nonce: o,
			suppressHydrationWarning: !0,
			dangerouslySetInnerHTML: { __html: l }
		})
	] });
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
}, bc = ({ children: e, id: t, registry: n, enter: r, exiting: i, onExited: a, memory: o, onEntered: s }) => {
	let c = X.useRef(null), l = lc();
	return dc(() => {
========
}, xc = ({ children: e, id: t, registry: n, enter: r, exiting: i, onExited: a, memory: o, onEntered: s }) => {
	let c = Z.useRef(null), l = uc();
	return fc(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		if (!c.current) return;
		let e = {
			element: c.current,
			memory: null
		};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		return n.set(t, e), Us(c.current, l, { initial: !r }).then(s), o && (e.memory = new is(c.current, o)), () => {
			e.memory?.destroy(), n.delete(t);
		};
	}, []), dc(() => {
		!i || !c.current || Zs(c.current, n.get(t)?.box).then(a);
	}, [i]), (0, Z.jsx)("div", {
========
		return n.set(t, e), Ws(c.current, l, { initial: !r }).then(s), o && (e.memory = new as(c.current, o)), () => {
			e.memory?.destroy(), n.delete(t);
		};
	}, []), fc(() => {
		!i || !c.current || Qs(c.current, n.get(t)?.box).then(a);
	}, [i]), (0, Q.jsx)("div", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		ref: c,
		[Pr]: "",
		children: e
	});
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
}, xc = class extends X.Component {
========
}, Sc = class extends Z.Component {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	getSnapshotBeforeUpdate(e) {
		for (let t of this.props.exiting) {
			if (e.exiting.includes(t)) continue;
			let n = this.props.registry.get(t);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			n && (n.memory?.save(), n.box = Ks(n.element));
========
			n && (n.memory?.save(), n.box = qs(n.element));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		}
		return null;
	}
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Sc(e) {
	let { id: t, label: n, skeleton: r, empty: i, emptyMessage: a, error: o, className: s, style: c } = e;
	fc();
	let l = typeof e.children == "function" ? e.children : null, u = l ? e.data : void 0, d = l ? e.sample : void 0, f = l ? null : e.children, p = X.useRef(null);
	dc(() => {
========
function Cc(e) {
	let { id: t, label: n, skeleton: r, empty: i, emptyMessage: a, error: o, className: s, style: c } = e;
	pc();
	let l = typeof e.children == "function" ? e.children : null, u = l ? e.data : void 0, d = l ? e.sample : void 0, f = l ? null : e.children, p = Z.useRef(null);
	fc(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		u != null && (p.current = {
			id: t,
			data: u
		});
	});
	let m = (e) => l ? e == null ? null : l(e) : f, h = !!e.loading || !!l && u == null && !o && !i, g, _, v;
	if (h) {
		let e = p.current, i = u ?? (e && e.id === t ? e.data : null);
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		g = "skeleton", _ = r ? (0, Z.jsx)("div", {
			[Wr]: "",
			"aria-hidden": !0,
			children: r
		}) : (0, Z.jsx)(yc, {
========
		g = "skeleton", _ = r ? (0, Q.jsx)("div", {
			[Wr]: "",
			"aria-hidden": !0,
			children: r
		}) : (0, Q.jsx)(bc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			id: t,
			exact: i != null,
			refetch: u != null,
			label: n,
			children: m(i ?? d)
		});
	} else o ? (g = "error", _ = o) : i ? (g = "empty", _ = a ?? m(u)) : (g = "content", _ = m(u), v = {
		id: t,
		data: u,
		rendered: !!l,
		sample: d !== void 0
	});
	let [y, b] = X.useState({
		id: 0,
		key: g
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}), [x, S] = X.useState([]), C = X.useRef(/* @__PURE__ */ new Map()).current, w = X.useRef(_);
	if (dc(() => {
========
	}), [x, S] = Z.useState([]), C = Z.useRef(/* @__PURE__ */ new Map()).current, w = Z.useRef(_);
	if (fc(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		w.current = _;
	}), y.key !== g) {
		let e = {
			id: y.id,
			node: w.current
		};
		S((t) => t.some((t) => t.id === e.id) ? t : [...t, e]), b({
			id: y.id + 1,
			key: g,
			from: y.key
		});
	}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	let ee = X.useRef(e.onReveal);
	dc(() => {
		ee.current = e.onReveal;
	});
	let te = y.key === "content" && y.from === "skeleton" ? () => ee.current?.() : void 0, T = (e) => S((t) => t.filter((t) => t.id !== e)), ne = [...x.map((e) => (0, Z.jsx)(bc, {
========
	let ee = Z.useRef(e.onReveal);
	fc(() => {
		ee.current = e.onReveal;
	});
	let te = y.key === "content" && y.from === "skeleton" ? () => ee.current?.() : void 0, T = (e) => S((t) => t.filter((t) => t.id !== e)), ne = [...x.map((e) => (0, Q.jsx)(xc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		id: e.id,
		registry: C,
		enter: !1,
		exiting: !0,
		onExited: () => T(e.id),
		children: e.node
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, e.id)), (0, Z.jsx)(bc, {
========
	}, e.id)), (0, Q.jsx)(xc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		id: y.id,
		registry: C,
		enter: y.id > 0,
		exiting: !1,
		onExited: () => {},
		memory: v,
		onEntered: te,
		children: _
	}, y.id)];
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	return (0, Z.jsxs)("div", {
========
	return (0, Q.jsxs)("div", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		[Nr]: "",
		"aria-busy": g === "skeleton" || void 0,
		className: s,
		style: c,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		children: [(0, Z.jsx)(mc, {}), (0, Z.jsx)(xc, {
========
		children: [(0, Q.jsx)(hc, {}), (0, Q.jsx)(Sc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			exiting: x.map((e) => e.id),
			registry: C,
			children: ne
		})]
	});
}
// src/react/follow-manage/measured-reading.tsx
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var Cc = {
	creators: [Y("follow:followOverview.creators"), Y("follow:followOverview.creatorUnit")],
	enabled: [Y("follow:followOverview.enabledSources"), ""],
	failed: [Y("follow:followCheck.checkFailed"), Y("follow:followOverview.sourceUnit")],
	updates: [Y("follow:followOverview.unwatchedUpdates"), Y("follow:followOverview.itemUnit")],
	subscriptions: [Y("follow:feedSources.footerLabel"), Y("follow:followOverview.actressUnit")],
	releases: [Y("follow:followOverview.unwatchedReleases"), Y("follow:followOverview.itemUnit")]
}, wc = {
	duration: 0,
	delay: 0,
	hold: 150
}, Tc;
function Ec() {
	return Tc || (Tc = new CSSStyleSheet(), Tc.replaceSync("\n      @keyframes peach-skeleton-sweep { to { transform: translateX(-50%); } }\n      [skullet-rect] { overflow: hidden; }\n      [skullet-rect]::after {\n        content: ''; position: absolute; inset: 0; right: -200%; border-radius: inherit;\n        background: linear-gradient(to right, var(--skullet-base), var(--skullet-highlight) 50%, var(--skullet-base));\n        background-size: 50% 100%; animation: peach-skeleton-sweep 1.5s ease-in-out infinite reverse;\n      }\n      @media (prefers-reduced-motion: reduce) { [skullet-rect]::after { animation: none; } }\n    ")), Tc;
}
function Dc({ figure: e, unit: t }) {
	return /* @__PURE__ */ (0, Z.jsxs)("b", {
========
var wc = {
	creators: [X("follow:followOverview.creators"), X("follow:followOverview.creatorUnit")],
	enabled: [X("follow:followOverview.enabledSources"), ""],
	failed: [X("follow:followCheck.checkFailed"), X("follow:followOverview.sourceUnit")],
	updates: [X("follow:followOverview.unwatchedUpdates"), X("follow:followOverview.itemUnit")],
	subscriptions: [X("follow:feedSources.footerLabel"), X("follow:followOverview.actressUnit")],
	releases: [X("follow:followOverview.unwatchedReleases"), X("follow:followOverview.itemUnit")]
}, Tc = {
	duration: 0,
	delay: 0,
	hold: 150
}, Ec;
function Dc() {
	return Ec || (Ec = new CSSStyleSheet(), Ec.replaceSync("\n      @keyframes peach-skeleton-sweep { to { transform: translateX(-50%); } }\n      [skullet-rect] { overflow: hidden; }\n      [skullet-rect]::after {\n        content: ''; position: absolute; inset: 0; right: -200%; border-radius: inherit;\n        background: linear-gradient(to right, var(--skullet-base), var(--skullet-highlight) 50%, var(--skullet-base));\n        background-size: 50% 100%; animation: peach-skeleton-sweep 1.5s ease-in-out infinite reverse;\n      }\n      @media (prefers-reduced-motion: reduce) { [skullet-rect]::after { animation: none; } }\n    ")), Ec;
}
function Oc({ figure: e, unit: t }) {
	return /* @__PURE__ */ (0, Q.jsxs)("b", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		"data-follow-reading": "",
		className: `flex min-w-0 flex-wrap items-baseline gap-x-1 tabular-nums text-text-primary ${e >= 1e6 ? "text-headline-medium" : e >= 1e5 ? "text-title-3-medium" : "text-title-1-medium"}`,
		children: [/* @__PURE__ */ (0, Z.jsx)("span", { children: e.toLocaleString() }), /* @__PURE__ */ (0, Z.jsx)("small", {
			className: "whitespace-nowrap text-body-2-regular text-text-secondary",
			children: ` ${t}`
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
function Oc({ field: e, figure: t, total: n, failed: r = !1 }) {
	let [i, a] = Cc[e], o = (0, X.useRef)(null);
	return (0, X.useLayoutEffect)(() => {
		let e = [...o.current.querySelectorAll("[skullet-layer]")].map((e) => e.shadowRoot).filter((e) => !!e);
		if (!e.length) return;
		let t = Ec();
========
function kc({ field: e, figure: t, total: n, failed: r = !1 }) {
	let [i, a] = wc[e], o = (0, Z.useRef)(null);
	return (0, Z.useLayoutEffect)(() => {
		let e = [...o.current.querySelectorAll("[skullet-layer]")].map((e) => e.shadowRoot).filter((e) => !!e);
		if (!e.length) return;
		let t = Dc();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		for (let n of e) n.adoptedStyleSheets = [...n.adoptedStyleSheets, t];
		return () => {
			for (let n of e) n.adoptedStyleSheets = n.adoptedStyleSheets.filter((e) => e !== t);
		};
	}, [t, r]), /* @__PURE__ */ (0, Z.jsxs)("div", {
		ref: o,
		"data-measured-reading": e,
		className: Be({
			padding: "none",
			className: "flex flex-col justify-between gap-3 px-6 py-5 max-sm:gap-2 max-sm:p-4"
		}),
		children: [/* @__PURE__ */ (0, Z.jsx)("span", {
			className: "text-body-medium text-text-secondary",
			children: i
		}), t === void 0 && r ? /* @__PURE__ */ (0, Z.jsx)("b", {
			"data-follow-reading": "",
			className: "text-title-1-medium text-text-primary",
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
			children: Y("follow:shared.notFound")
		}) : /* @__PURE__ */ (0, Z.jsx)(uc, {
			reveal: wc,
			children: /* @__PURE__ */ (0, Z.jsx)(Sc, {
				id: `peach:follow-reading:v1:${e}`,
				data: t,
				sample: 12345,
				label: Y("follow:followOverview.loading", { term: i }),
				children: (t) => /* @__PURE__ */ (0, Z.jsx)(Dc, {
========
			children: X("follow:shared.notFound")
		}) : /* @__PURE__ */ (0, Q.jsx)(dc, {
			reveal: Tc,
			children: /* @__PURE__ */ (0, Q.jsx)(Cc, {
				id: `peach:follow-reading:v1:${e}`,
				data: t,
				sample: 12345,
				label: X("follow:followOverview.loading", { term: i }),
				children: (t) => /* @__PURE__ */ (0, Q.jsx)(Oc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					figure: t,
					unit: e === "enabled" ? `/ ${n ?? 0}` : a
				})
			})
		})]
	});
}
// src/react/follow-manage/follow-manage-page.tsx
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
var kc = (e) => N.some(([t]) => t === e);
function Ac(e) {
	let { route: t, savePreference: n, toast: r, openFollow: i, readOnly: a, readOnlyMessage: o, writerUrl: s } = e, [d, f] = (0, X.useState)(kc(e.tab) ? e.tab : "list"), [p, m] = (0, X.useState)(Math.max(1, Math.floor(e.page) || 1)), [h, g] = (0, X.useState)(() => Bt(e.sort, e.dir).sort), [_, v] = (0, X.useState)(() => Bt(e.sort, e.dir).dir), [y, b] = (0, X.useState)(bt(e.layout) ? e.layout : "default"), [x, S] = (0, X.useState)(Ot(e.pageSize)), [C, w] = (0, X.useState)(/* @__PURE__ */ new Set()), [te, E] = (0, X.useState)(/* @__PURE__ */ new Set()), re = un(() => {
========
var Ac = (e) => N.some(([t]) => t === e);
function jc(e) {
	let { route: t, savePreference: n, toast: r, openFollow: i, readOnly: a, readOnlyMessage: o, writerUrl: s } = e, [d, f] = (0, Z.useState)(Ac(e.tab) ? e.tab : "list"), [p, m] = (0, Z.useState)(Math.max(1, Math.floor(e.page) || 1)), [h, g] = (0, Z.useState)(() => Bt(e.sort, e.dir).sort), [_, v] = (0, Z.useState)(() => Bt(e.sort, e.dir).dir), [y, b] = (0, Z.useState)(vt(e.layout) ? e.layout : "default"), [x, S] = (0, Z.useState)(Et(e.pageSize)), [C, w] = (0, Z.useState)(/* @__PURE__ */ new Set()), [te, E] = (0, Z.useState)(/* @__PURE__ */ new Set()), re = un(() => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
		w(/* @__PURE__ */ new Set()), E(/* @__PURE__ */ new Set());
	});
	(0, X.useEffect)(() => {
		(C.size || te.size) && it();
	}, [C, te]);
	let D = dn({
		queryKey: M,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
		queryFn: ({ signal: e }) => ft(e)
	}), O = dn({
		queryKey: j,
		queryFn: ({ signal: e }) => ut(e)
========
		queryFn: ({ signal: e }) => ut(e)
	}), O = dn({
		queryKey: j,
		queryFn: ({ signal: e }) => Y(e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
	}), k = dn({
		queryKey: ne,
		queryFn: ({ signal: e }) => dt(e)
	}), A = D.data || { sources: [] }, ie = O.data || {
		root: "",
		providers: []
	}, P = A.sources;
	(0, X.useEffect)(() => {
		w((e) => {
			let t = Ct(e, P);
			return t.size === e.size ? e : t;
		});
	}, [P]);
	let F = (e) => {
		let n = e.sort ?? h, r = e.dir ?? _;
		t({
			tab: e.tab ?? d,
			page: e.page ?? p,
			sort: n === "checked" ? "" : n,
			dir: r === he[n] ? "" : r
		});
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
	}, ae = vt(P), oe = P.filter(yt).length, I = P.filter((e) => e.enabled).length, se = (ie.providers || []).filter((e) => e.requirement === "required" && !et(e)).length, ce = new Set((k.data?.sources || []).map((e) => e.entity_id ?? `source-${e.id}`)).size, le = !(!D.data || !k.data || P.length || ce);
	return /* @__PURE__ */ (0, Z.jsxs)(Sn, { children: [
		a ? /* @__PURE__ */ (0, Z.jsx)(R, {
========
	}, ae = gt(P), oe = P.filter(_t).length, I = P.filter((e) => e.enabled).length, se = (ie.providers || []).filter((e) => e.requirement === "required" && !$e(e)).length, ce = new Set((k.data?.sources || []).map((e) => e.entity_id ?? `source-${e.id}`)).size, le = !(!D.data || !k.data || P.length || ce);
	return /* @__PURE__ */ (0, Q.jsxs)(Sn, { children: [
		a ? /* @__PURE__ */ (0, Q.jsx)(R, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
			tone: "warning",
			title: Y("follow:followManagePage.readOnly"),
			extra: s ? /* @__PURE__ */ (0, Z.jsx)("p", {
				className: "text-body-2-regular",
				children: /* @__PURE__ */ (0, Z.jsx)(T, {
					href: s,
					children: Y("follow:followManagePage.goToPrimary")
				})
			}) : void 0,
			children: o
		}) : null,
		/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: B,
			"aria-label": Y("follow:followManagePage.overview"),
			children: [
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Oc, {
========
				/* @__PURE__ */ (0, Q.jsx)(kc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					field: "creators",
					figure: D.data ? ae.length : void 0,
					failed: D.isError
				}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Oc, {
========
				/* @__PURE__ */ (0, Q.jsx)(kc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					field: "enabled",
					figure: D.data ? I : void 0,
					total: P.length,
					failed: D.isError
				}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Oc, {
========
				/* @__PURE__ */ (0, Q.jsx)(kc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					field: "failed",
					figure: D.data ? oe : void 0,
					failed: D.isError
				}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Oc, {
========
				/* @__PURE__ */ (0, Q.jsx)(kc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					field: "updates",
					figure: D.data ? A.counts?.new || 0 : void 0,
					failed: D.isError
				}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Oc, {
========
				/* @__PURE__ */ (0, Q.jsx)(kc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					field: "subscriptions",
					figure: k.data ? ce : void 0,
					failed: k.isError
				}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
				/* @__PURE__ */ (0, Z.jsx)(Oc, {
========
				/* @__PURE__ */ (0, Q.jsx)(kc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
					field: "releases",
					figure: k.data ? k.data.unread || 0 : void 0,
					failed: k.isError
				})
			]
		}),
		/* @__PURE__ */ (0, Z.jsxs)("div", {
			className: "flex flex-col gap-6",
			children: [
				/* @__PURE__ */ (0, Z.jsx)("div", {
					"data-section-nav": !0,
					children: /* @__PURE__ */ (0, Z.jsx)(W, {
						group: "follow",
						label: Y("follow:followManagePage.sectionTabs"),
						value: d,
						panelPrefix: "follow",
						sectionItems: !0,
						tabs: N.map(([e, t]) => ({
							value: e,
							label: t
						})),
						className: "",
						itemClassName: "cursor-pointer whitespace-nowrap",
						onChange: (e) => {
							w(/* @__PURE__ */ new Set()), E(/* @__PURE__ */ new Set()), f(e), F({ tab: e });
						}
					})
				}),
				d === "list" ? /* @__PURE__ */ (0, Z.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-list",
					"aria-labelledby": "follow-tab-list",
					className: "flex flex-col gap-4",
					children: [
						le ? /* @__PURE__ */ (0, Z.jsx)(ee, {
							icon: u,
							title: Y("follow:sourceList.empty"),
							actions: a ? void 0 : /* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "primary",
								size: "small",
								onClick: () => {
									f("add"), F({ tab: "add" });
								},
								children: Y("follow:followFeed.addFollow")
							}),
							children: Y("follow:followManagePage.emptyBody")
						}) : null,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						!le && (ce > 0 || k.isError) ? /* @__PURE__ */ (0, Z.jsx)(br, {
========
						!le && (ce > 0 || k.isError) ? /* @__PURE__ */ (0, Q.jsx)(br, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							readOnly: a,
							toast: r,
							selection: {
								ids: te,
								onChange: E,
								onActivate: () => w(/* @__PURE__ */ new Set())
							}
						}) : null,
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						D.data ? P.length > 0 && /* @__PURE__ */ (0, Z.jsx)(Mr, {
========
						D.data ? P.length > 0 && /* @__PURE__ */ (0, Q.jsx)(Mr, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							data: A,
							sort: h,
							dir: _,
							page: p,
							layout: y,
							pageSize: x,
							selected: C,
							selecting: re,
							readOnly: a,
							toast: r,
							openFollow: i,
							onSort: (e, t) => {
								g(e), v(t), m(1), F({
									sort: e,
									dir: t,
									page: 1
								});
							},
							onPage: (e) => {
								m(e), F({ page: e });
							},
							onSelected: (e) => {
								w(e), E(/* @__PURE__ */ new Set());
							},
							onLayout: (e) => {
								b(e), m(1), n({ layout: e }), F({ page: 1 });
							},
							onPageSize: (e) => {
								S(e), m(1), n({ pageSize: e }), F({ page: 1 });
							}
						}) : D.isError ? /* @__PURE__ */ (0, Z.jsx)(R, {
							tone: "error",
							title: Y("follow:followManagePage.listFailed"),
							action: /* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void D.refetch(),
								children: Y("catalog:shared.retryNow")
							}),
							children: J(D.error)
						}) : /* @__PURE__ */ (0, Z.jsx)("div", {
							role: "status",
							"aria-label": Y("follow:followManagePage.listLoading"),
							"data-skeleton": "",
							children: /* @__PURE__ */ (0, Z.jsx)("div", {
								"aria-hidden": "true",
								inert: !0,
								dangerouslySetInnerHTML: { __html: _t({
									followLayout: y,
									followSort: h,
									followDir: _,
									followPageSize: x
								}) }
							})
						})
					]
				}) : null,
				d === "add" ? /* @__PURE__ */ (0, Z.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-add",
					"aria-labelledby": "follow-tab-add",
					className: "flex flex-col gap-8",
					children: [
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						O.data && D.data ? /* @__PURE__ */ (0, Z.jsx)(Un, {
========
						O.data && D.data ? /* @__PURE__ */ (0, Q.jsx)(Un, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							data: A,
							credentials: ie,
							readOnly: a,
							toast: r
						}) : O.isError || D.isError ? /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [O.isError ? /* @__PURE__ */ (0, Z.jsx)(R, {
							tone: "error",
							title: Y("follow:followManagePage.credentialsFailed"),
							action: /* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void O.refetch(),
								children: Y("catalog:shared.retryNow")
							}),
							children: J(O.error)
						}) : null, D.isError ? /* @__PURE__ */ (0, Z.jsx)(R, {
							tone: "error",
							title: Y("follow:followManagePage.listFailed"),
							action: /* @__PURE__ */ (0, Z.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void D.refetch(),
								children: Y("catalog:shared.retryNow")
							}),
							children: J(D.error)
						}) : null] }) : /* @__PURE__ */ (0, Z.jsx)("div", {
							role: "status",
							"aria-label": Y("follow:followManagePage.credentialsLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-32 rounded-lg"
						}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						/* @__PURE__ */ (0, Z.jsx)(Zn, {
========
						/* @__PURE__ */ (0, Q.jsx)(Zn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							readOnly: a,
							toast: r,
							initialName: new URLSearchParams(location.search).get("performer") || "",
							onAdded: () => {
								k.refetch(), f("list"), F({ tab: "list" });
							}
						}),
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
						D.data ? /* @__PURE__ */ (0, Z.jsx)(ur, {
========
						D.data ? /* @__PURE__ */ (0, Q.jsx)(ur, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
							groups: A.author_aliases || [],
							readOnly: a,
							toast: r,
							suggestions: A.alias_suggestions || [],
							sources: A.sources
						}) : null
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, Z.jsx)("div", { children: /* @__PURE__ */ (0, Z.jsx)(l, {
			variant: "secondary",
			href: "/settings/subscriptions",
			children: se ? Y("follow:followManagePage.feedSettingsPending", { count: se }) : Y("follow:followManagePage.feedSettings")
		}) })
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.follow-manage-page-BwFHNzIm.js
export { Ac as FollowManagePage };

//# debugId=8ee767ea-890b-4509-8657-4d4cb08bdd17
========
export { jc as FollowManagePage };

//# debugId=8ad7874d-daa1-4d24-9cb0-685f458ebea8
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.follow-manage-page-CKuTJpQp.js
