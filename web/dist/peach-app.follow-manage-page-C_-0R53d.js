(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "e0ead6a3-d002-4cc1-9a03-bb03657b45f5", e._sentryDebugIdIdentifier = "sentry-dbid-e0ead6a3-d002-4cc1-9a03-bb03657b45f5");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, $l as o, ActionSpinner as s, Button as c, ButtonLink as l, Bx as u, COLUMN_SORT as d, Checkbox as f, ChevronSortDown as p, Chip as m, CollapseChevron as h, CollapseRegion as g, ColumnFilterAvatar as _, ColumnFilterChips as v, Ct as y, DataTableFooter as b, DataTableFrame as ee, DataTableSort as x, DeleteIcon as S, EmptyFocusButton as C, EmptyState as te, ErrorText as ne, ExternalLink as w, FEEDS_KEY as re, FEED_SOURCE_CARD as T, FEED_SOURCE_COLUMNS as ie, FEED_SOURCE_COLUMN_LABELS as E, FEED_SOURCE_FOOTER as D, FEED_SOURCE_TABLE as O, FOLLOW_CHECK_KEY as k, FOLLOW_CHECK_TASK as ae, FOLLOW_CREDENTIALS_KEY$1 as A, FOLLOW_MANAGE_KEY as j, FOLLOW_MANAGE_NAV as M, FOLLOW_RESOLVE_KEY as N, FieldLabel as P, FollowSearch as oe, Gg as se, Help as F, IndexSearch as ce, Input as le, LAYOUTS as ue, LEGACY_AVATAR_IMG as I, LR as de, LinkButton as fe, ModalFrame as pe, ModalHeader as L, Note as R, OV as me, P7 as he, QueryErrorNote as z, Rt as B, SORT_DEFAULT_DIR as V, SORT_OPTIONS as ge, STAT_STRIP_SIX as _e, Select as ve, SelectItem as ye, SelectItemsIcon as H, SelectionDock as be, SelectionPopover as xe, SiteIcon as U, SiteLabel as Se, SortDirectionIcon as Ce, SortableBoardTabs as we, StatButton as Te, Switch as Ee, Table as De, TableColumnControls as Oe, TableColumnResizer as ke, TableSelectionHeader as Ae, TableToolbar as W, TaskProgress as je, Un as Me, Wt as G, Xf as Ne, Xl as Pe, __toESM as Fe, activityKind as Ie, addAlias as Le, addSource as Re, apiGet as ze, authorGroups as Be, authorName as Ve, avatarInner as He, busyProps as K, cardClass as Ue, checkEvidenceGap as We, checkFailures as Ge, checkFeeds as q, checkReceipt as Ke, checkSummary as qe, checkedText as Je, clickedBlank as Ye, codedText as Xe, columnOrderingFeature as Ze, columnVisibilityFeature as Qe, confirmModal as $e, createColumnHelper as et, createPaginatedRowModel as tt, createSortedRowModel as J, credentialDone as nt, dZ as rt, dropSources as it, du as at, enterPageSelection as ot, errorHeadline as st, errorMessage as Y, exitPageSelection as ct, feedIntervalText as lt, feedSourcesSkeleton as ut, fetchCheckJob as dt, fetchCredentials as ft, fetchFeeds as pt, fetchFollow as mt, fetchResolveJob as ht, fetchSuggestions as gt, flexRender as _t, followFeedPages as vt, followListSurfaceSkeleton as yt, groupByAuthor as bt, isBroken as xt, isLayout as St, jf as Ct, jobText as wt, joinList as Tt, keepSelected as Et, localTime as Dt, lookupFeedActor as Ot, mapLimit as kt, markAllPending as At, pageSizeOf as jt, pageWindow as Mt, patchSource as Nt, queryClient as Pt, quoted as Ft, reloadFollowManage as It, removeAlias as Lt, removeFeed as Rt, removeSource as zt, renameAliasGroup as Bt, require_jsx_runtime as Vt, require_react as Ht, resolveFollowSort as Ut, rowPaginationFeature as Wt, rowSelectionFeature as Gt, rowSelectionOperation as Kt, rowSortingFeature as qt, runBulkAction as Jt, selectionState as Yt, serverLabel as Xt, setFeedEnabled as Zt, setSourceEnabled as Qt, sortLabel as $t, startCheck as en, startResolve as tn, statHostClass as nn, statSkeletonHtml as rn, statusText as an, suggestFeedActors as on, t as X, tableFeatures as sn, tableRows as cn, th as ln, toggleGroup as un, unmarkItems as dn, useAction as fn, useBackgroundJob as pn, useMutation as mn, usePageSelection as hn, useQuery as gn, useRectangleSelection as _n, useRememberedPageSize as vn, useRememberedPagination as yn, useRowWorkContext as bn, useTable as xn, useTableFilters as Sn, useTablePreferences as Cn, useTableSelection as wn, useWorkContextMenu as Tn, utcDate as En, zH as Dn } from "./peach-app.js";
import { Page as On } from "./peach-app.page-QAncjzM1.js";
import { AuthorAvatar as kn, ErrorLine as An, FeedPageAlias as jn, SourceIcon as Mn, SourceLink as Nn, StatusBadge as Pn } from "./peach-app.source-view-CqeSCcU2.js";
import { StatusCount as Fn } from "./peach-app.status-count-B3fCzh0r.js";
import { SnapshotStat as In } from "./peach-app.snapshot-stat-B-zhK0df.js";
// src/react/follow-manage/search-results.tsx
var Z = /* @__PURE__ */ Fe(Ht(), 1), Q = Vt(), Ln = sn({ rowSelectionFeature: Gt }), Rn = et(), zn = Rn.columns([
	Rn.display({
		id: "select",
		cell: ({ row: e }) => /* @__PURE__ */ (0, Q.jsx)(f, {
			"data-table-selection": "",
			slot: null,
			"aria-label": X("follow:shared.selectNamed", { name: `${e.original.providerLabel} · ${e.original.selectionName ?? e.original.name}` }),
			isSelected: e.getIsSelected(),
			isDisabled: !e.getCanSelect(),
			onChange: (t) => e.toggleSelected(t)
		})
	}),
	Rn.display({
		id: "name",
		header: () => X("follow:searchResults.name"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [/* @__PURE__ */ (0, Q.jsx)(_, {
				size: "medium",
				person: {
					...e.portrait,
					name: e.name,
					source_avatar_url: e.avatar ?? void 0
				}
			}), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-0.5",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-medium wrap-anywhere text-text-primary",
					children: e.name
				}), e.details ? /* @__PURE__ */ (0, Q.jsx)("div", {
					className: "text-caption-1-regular wrap-anywhere text-text-secondary",
					children: e.details
				}) : null]
			})]
		})
	}),
	Rn.display({
		id: "provider",
		header: () => X("follow:searchResults.source"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "inline-flex items-center gap-1.5 whitespace-nowrap",
			children: [e.provider === "javdb" || e.provider === "dmm" ? /* @__PURE__ */ (0, Q.jsx)(U, { site: e.provider }) : /* @__PURE__ */ (0, Q.jsx)(Mn, { provider: e.provider }), e.providerLabel]
		})
	}),
	Rn.display({
		id: "address",
		header: () => X("follow:searchResults.address"),
		cell: ({ row: { original: { url: e } } }) => /* @__PURE__ */ (0, Q.jsx)(fe, {
			href: e,
			target: "_blank",
			rel: "noopener noreferrer",
			size: "small",
			trailingIcon: G,
			title: e,
			"aria-label": e,
			className: "min-w-0 justify-start [&>span]:min-w-0",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-middle-truncate": "",
				"data-external-link-label": "",
				className: "block truncate",
				children: e.replace(/^https?:\/\//, "")
			})
		})
	})
]);
function Bn({ label: a, items: o, onPick: s }) {
	let [c, l] = (0, Z.useState)(""), u = c.trim().normalize("NFKC").toLocaleLowerCase(), d = u ? o.filter((e) => [
		e.name,
		e.selectionName,
		e.providerLabel,
		e.url
	].join(" ").normalize("NFKC").toLocaleLowerCase().includes(u)) : o, f = Object.fromEntries(o.filter((e) => e.picked).map((e) => [e.id, !0])), p = xn({
		features: Ln,
		data: d,
		columns: zn,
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
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": "",
		children: [/* @__PURE__ */ (0, Q.jsx)(W, {
			responsive: !0,
			label: X("shell:dataTable.toolbar", { label: a }),
			heading: a,
			search: /* @__PURE__ */ (0, Q.jsx)(ce, {
				fullWidth: !0,
				label: X("shell:dataTable.searchIn", { label: a }),
				value: c,
				onQuery: l
			}),
			children: null
		}), /* @__PURE__ */ (0, Q.jsx)(ee, {
			follow: !0,
			onRowClick: s ? (e) => p.getRow(e).toggleSelected() : void 0,
			onRectangle: s && m ? (e, t) => p.setRowSelection({
				...t ? f : {},
				...Object.fromEntries(e.map((e) => [e, !0]))
			}) : void 0,
			children: /* @__PURE__ */ (0, Q.jsxs)(De, {
				"aria-label": a,
				className: "min-w-144 table-fixed",
				children: [/* @__PURE__ */ (0, Q.jsx)(i, { children: p.getHeaderGroups()[0].headers.filter((e) => s || e.id !== "select").map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
					id: e.id,
					isRowHeader: e.id === "name",
					className: e.id === "select" ? "w-12" : e.id === "provider" ? "w-36" : e.id === "address" ? "w-52" : void 0,
					children: e.id === "select" ? /* @__PURE__ */ (0, Q.jsx)(Ae, {
						table: p,
						label: X("shell:dataTable.selectAll", { label: a }),
						disabled: !m
					}) : /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "text-body-2-medium",
						children: _t(e.column.columnDef.header, e.getContext())
					})
				}, e.id)) }), /* @__PURE__ */ (0, Q.jsx)(e, {
					renderEmptyState: () => X("shell:dataTable.noMatch"),
					children: p.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsx)(n, {
						id: e.id,
						"data-board-selected": e.getIsSelected() || void 0,
						"data-rectangle-disabled": !e.getCanSelect() || void 0,
						children: e.getAllCells().filter((e) => s || e.column.id !== "select").map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: _t(e.column.columnDef.cell, e.getContext()) }, e.id))
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/follow-manage/add-source.tsx
var Vn = X("follow:addCreatorSource.placeholder"), Hn = X("follow:addCreatorSource.title"), Un = X("follow:addCreatorSource.searchingByName"), Wn = X("follow:addCreatorSource.recognizing"), Gn = X("follow:addCreatorSource.noSourceFound"), Kn = "/settings/subscriptions", qn = (e, t) => `${e}:${t.url}`;
async function Jn(e, t) {
	let { groups: n } = await gt(e, t);
	return n.flatMap((e) => e.items.map((t) => ({
		value: t.value,
		matched: Xt(t.matched_code ?? "", t.matched || ""),
		n: t.n,
		group: Xt(e.label_code ?? "", e.label),
		portrait: e.kind === "tag" ? void 0 : { source_avatar_url: t.avatar_url ?? void 0 }
	})));
}
function Yn({ credentials: e, hidden: t, onHidden: n }) {
	let r = (e.providers || []).filter((e) => e.followable), i = r.filter((e) => !t.has(e.provider)).length, a = i === r.length ? X("follow:addCreatorSource.allSources") : X("follow:addCreatorSource.shownSources", {
		shown: i,
		count: r.length
	});
	return /* @__PURE__ */ (0, Q.jsx)(xe, {
		label: X("follow:addCreatorSource.sourceFilter"),
		triggerLabel: a,
		leadingIcon: o,
		empty: X("follow:addCreatorSource.noSources"),
		items: r.map((e) => ({
			id: e.provider,
			selected: !t.has(e.provider),
			label: /* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, Q.jsx)(Mn, { provider: e.provider }), e.provider_label]
			})
		})),
		onChange: (e, r) => {
			let i = new Set(t);
			r ? i.delete(e) : i.add(e), n(i);
		},
		actions: [
			{
				label: X("follow:shared.selectAll"),
				disabled: !r.length,
				onPress: () => n(/* @__PURE__ */ new Set())
			},
			{
				label: X("follow:shared.selectNone"),
				disabled: !r.length,
				onPress: () => n(new Set(r.map((e) => e.provider)))
			},
			{
				label: X("follow:addCreatorSource.credentialSettings"),
				href: Kn
			}
		]
	});
}
function Xn({ row: e, at: t, hidden: n, unpicked: r, onPick: i }) {
	if (e.kind === "error") return /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: e.line,
		children: wt(e, "error") || X("follow:addCreatorSource.searchFailed")
	});
	let a = (e.candidates || []).filter((e) => !n.has(e.provider)), o = (e.external_searches || []).filter((e) => !n.has(e.provider)), s = Object.entries(e.failures || {}), c = s.filter(([e]) => !n.has(e) && !o.some((t) => t.provider === e)), l = e.candidates?.length || e.external_searches?.length || s.length, u = (t, n) => Xt(e.failure_codes?.[t]?.code ?? "", n, e.failure_codes?.[t]?.params);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, Q.jsx)("b", {
				hidden: a.length > 0,
				className: "text-body-medium text-text-primary",
				children: e.line
			}),
			a.length ? /* @__PURE__ */ (0, Q.jsx)(Bn, {
				label: e.line,
				items: a.map((e) => {
					let n = qn(t, e);
					return {
						id: n,
						name: Xe(e, "label"),
						provider: e.provider,
						providerLabel: e.provider_label,
						url: e.url,
						avatar: e.avatar_url,
						selectable: !e.known,
						picked: !e.known && !r.has(n),
						details: e.known ? X("follow:addCreatorSource.alreadyFollowing") : Xe(e, "evidence")
					};
				}),
				onPick: i
			}) : null,
			!a.length && !o.length && !c.length ? /* @__PURE__ */ (0, Q.jsx)(F, { children: l ? X("follow:searchResults.hiddenByFilter") : Gn }) : null,
			o.map((t) => {
				let n = e.failures?.[t.provider];
				return /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(F, { children: n ? u(t.provider, n) : Xe(t, "evidence") }), /* @__PURE__ */ (0, Q.jsx)(w, {
						href: t.url,
						children: X("follow:shared.labeled", {
							label: Xe(t, "label"),
							value: t.query
						})
					})]
				}, t.url);
			}),
			c.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:shared.labeled", {
				label: e,
				value: u(e, t)
			}) }, e))
		]
	});
}
function Zn({ data: e, credentials: t, readOnly: n, toast: r }) {
	let [i, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(/* @__PURE__ */ new Set()), [d, f] = (0, Z.useState)(/* @__PURE__ */ new Set()), [p, m] = (0, Z.useState)(""), [h, g] = (0, Z.useState)(0), { job: _, running: v, outcome: y, start: b, dismiss: ee } = pn({
		queryKey: N,
		queryFn: ({ signal: e }) => ht(e),
		start: (e) => tn([e]),
		onStarted: () => f(/* @__PURE__ */ new Set()),
		onError: (e) => m(Y(e)),
		onFinish: (e) => {
			e.status === "failed" && m(wt(e, "error") || X("follow:addCreatorSource.searchFailed"));
		}
	}), x = (e) => {
		n || v || b.isPending || (m(""), s(e), a(e), b.mutate(e));
	}, S = y?.results || [], C = S.flatMap((e, t) => (e.candidates || []).filter((e) => !e.known && !l.has(e.provider)).map((e) => ({
		candidate: e,
		key: qn(t, e)
	})).filter((e) => !d.has(e.key))), te = mn({
		mutationFn: async (e) => {
			let t = [], n = [];
			g(0);
			for (let r of e) {
				try {
					let e = await Re(r.candidate);
					n.push(e.source);
				} catch (e) {
					t.push(X("follow:shared.labeled", {
						label: r.candidate.label,
						value: Y(e)
					}));
				}
				g((e) => e + 1);
			}
			if (n.length) try {
				await en(n);
			} catch (e) {
				t.push(Y(e));
			}
			return {
				failures: t,
				sources: n
			};
		},
		onSuccess: (e) => {
			It(), e.failures.length ? m(Tt(e.failures)) : (m(""), ee(), r(X("follow:addCreatorSource.sourcesAdded", { count: e.sources.length })));
		},
		onError: (e) => m(Y(e))
	}), ne = e.suggestions || [], w = !o.includes("/");
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": Hn,
		className: Ue({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: Hn
			}),
			/* @__PURE__ */ (0, Q.jsx)(oe, {
				label: X("follow:addCreatorSource.inputLabel"),
				placeholder: Vn,
				suggestionsLabel: X("follow:addCreatorSource.suggestions"),
				value: i,
				setValue: a,
				search: x,
				kind: "creator",
				suggest: Jn,
				readOnly: n,
				busy: v || b.isPending,
				actions: /* @__PURE__ */ (0, Q.jsx)(Yn, {
					credentials: t,
					hidden: l,
					onHidden: u
				})
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [v || b.isPending ? /* @__PURE__ */ (0, Q.jsx)(je, {
					embedded: !0,
					kind: Ie("follow-resolve"),
					label: wt(_) || (_?.total ? X("follow:addCreatorSource.searchProgress", {
						checked: _.checked || 0,
						count: _.total
					}) : w ? Un : Wn),
					value: _?.checked,
					total: _?.total
				}) : null, p ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "error",
					title: X("follow:addJavFeed.notCompleted"),
					children: p
				}) : null]
			}),
			S.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:addCreatorSource.results") }),
					S.map((e, t) => /* @__PURE__ */ (0, Q.jsx)(Xn, {
						row: e,
						at: t,
						hidden: l,
						unpicked: d,
						onPick: (e, t) => f((n) => {
							let r = new Set(n);
							return t ? r.delete(e) : r.add(e), r;
						})
					}, `${e.line}-${t}`)),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => ee(),
								children: X("follow:shared.close")
							}),
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								size: "small",
								disabled: n || !C.length,
								...K(te.isPending),
								onClick: () => te.mutate(C),
								children: X("follow:addCreatorSource.addSelected", { count: C.length })
							}),
							te.isPending ? /* @__PURE__ */ (0, Q.jsx)("span", {
								role: "status",
								className: "text-body-2-regular text-text-secondary",
								children: X("follow:addCreatorSource.addingProgress", {
									added: h,
									count: C.length
								})
							}) : null
						]
					})
				]
			}) : null,
			ne.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: X("follow:addCreatorSource.suggested")
				}), ne.map((e) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: n,
					title: e.origin ? X("follow:addCreatorSource.historyVisitsFrom", {
						count: e.visits,
						origin: e.origin
					}) : X("follow:addCreatorSource.historyVisits", { count: e.visits }),
					onClick: () => x(e.name),
					children: e.name
				}, e.name))]
			}) : null
		]
	});
}
// src/react/follow-manage/add-feed.tsx
var Qn = X("follow:addJavFeed.placeholder"), $n = X("follow:addJavFeed.title");
function er(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let { owner: e } of t) e && n.set(e.id, e.name);
	if (n.size > 1) return {
		text: X("follow:addJavFeed.cardsSplitAcrossPeople", { names: Tt([...n.values()]) }),
		blocked: !0
	};
	let [r] = n.values();
	return r ? {
		text: X("follow:addJavFeed.willAddUnder", { name: r }),
		blocked: !1
	} : e.known ? {
		text: X("follow:addJavFeed.willAddUnderKnown", { name: e.known.name }),
		blocked: !1
	} : {
		text: X("follow:addJavFeed.willCreate", { name: e.q }),
		blocked: !1
	};
}
async function tr(e, t) {
	let n = new URLSearchParams({
		q: e,
		kind: "performer",
		limit: "8"
	}), { groups: r } = await ze(`/api/suggest?${n}`, t);
	return r.flatMap((e) => e.items.map((e) => ({
		group: X("follow:addJavFeed.librarySuggestions"),
		value: e.value,
		matched: e.matched,
		portrait: {
			...e,
			id: e.entity_id
		}
	})));
}
async function nr(e, t) {
	let { items: n } = await on(e, t);
	return n.map((e) => ({
		group: X("follow:addJavFeed.onlineSuggestions"),
		value: e.name,
		matched: e.provider,
		portrait: {
			source_avatar_url: e.avatar_url,
			name: e.name
		}
	}));
}
function rr({ name: e, names: t, record: n, subscription: r }) {
	let i = t.filter((t) => t !== e), a = X(r === "enabled" ? "follow:addJavFeed.sourceSubscribed" : r === "paused" ? "follow:shared.paused" : "follow:addJavFeed.sourceNotSubscribed");
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-wrap items-center gap-x-2 gap-y-1",
		children: [
			i.length ? /* @__PURE__ */ (0, Q.jsx)(jn, { name: Tt(i) }) : null,
			n ? /* @__PURE__ */ (0, Q.jsx)(m, {
				variant: "caption",
				color: "neutral",
				children: n
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(m, {
				variant: "caption",
				color: r === "enabled" ? "lime" : "neutral",
				children: a
			})
		]
	});
}
function ir(e, t) {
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
			details: /* @__PURE__ */ (0, Q.jsx)(rr, {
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
			details: /* @__PURE__ */ (0, Q.jsx)(rr, {
				name: n.name,
				names: e.names,
				subscription: e.subscription
			})
		});
	}
	return [...i, ...a];
}
function ar({ readOnly: e, toast: t, onAdded: n, initialName: r = "" }) {
	let [i, a] = (0, Z.useState)(r), [o, l] = (0, Z.useState)(null), [u, d] = (0, Z.useState)(/* @__PURE__ */ new Set()), f = fn(), p = (0, Z.useRef)(null), m = (0, Z.useRef)(""), h = (e) => {
		l(null), d(/* @__PURE__ */ new Set()), f.run("lookup", (t) => Ot(e, t), (e) => {
			l(e);
			let t = new Set(e.suggested), n = e.known?.sources.filter((e) => e.provider === "javdb") ?? [];
			d(new Set(e.candidates.filter((r) => r.subscription !== "enabled" && t.has(r.id) && (!n.length || r.held_by?.id === e.known?.id || n.some((e) => e.url === r.url))).map((e) => `javdb:${e.id}`)));
		});
	}, g = () => {
		l(null), d(/* @__PURE__ */ new Set()), f.setError("");
	};
	(0, Z.useEffect)(() => {
		r && m.current !== r && (m.current = r, p.current?.scrollIntoView({ block: "start" }), a(r), h(r));
	}, [r]);
	let _ = () => {
		if (!o || !b || b.blocked) return;
		let e = y.filter((e) => e.provider === "javdb").map((e) => e.sourceId), r = y.filter((e) => e.provider === "dmm").map((e) => e.sourceId);
		f.run("follow", (t) => vt(o.q, e, r, o.dmm_selection, t), (e) => {
			t(e.created ? X("follow:addJavFeed.createdAndSubscribed", { name: e.entity_name }) : X("follow:addJavFeed.subscribed", { name: e.entity_name })), a(""), g(), n();
		});
	}, v = o ? ir(o, u) : [], y = v.filter((e) => e.selectable && e.picked), b = o && y.length ? er(o, y) : null, ee = v.some((e) => e.selectable), x = f.busy === "follow";
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "add-jav-subscription",
		ref: p,
		"aria-label": $n,
		className: Ue({
			padding: "none",
			className: "flex scroll-mt-24 flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-copy-key": "follow.addJavFeed.title",
					children: $n
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)(oe, {
				label: X("follow:addJavFeed.actressName"),
				placeholder: Qn,
				suggestionsLabel: X("follow:addJavFeed.suggestions"),
				value: i,
				setValue: a,
				search: h,
				kind: "performer",
				suggest: tr,
				suggestOnline: nr,
				readOnly: e,
				busy: !!f.busy,
				lookup: { pending: f.busy === "lookup" }
			}),
			f.busy === "lookup" ? /* @__PURE__ */ (0, Q.jsx)(F, {
				role: "status",
				children: X("follow:addJavFeed.searching")
			}) : null,
			f.error ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: X("follow:addJavFeed.notCompleted"),
				children: f.error
			}) : null,
			o ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					o.unavailable ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "warning",
						title: X("follow:addJavFeed.javdbSearchFailed"),
						children: Xt(o.unavailable_code ?? "", o.unavailable, o.unavailable_params)
					}) : null,
					o.dmm_unavailable ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "warning",
						title: X("follow:addJavFeed.dmmSearchFailed"),
						children: Xt(o.dmm_unavailable.error_code ?? "", o.dmm_unavailable.error, o.dmm_unavailable.error_params)
					}) : null,
					v.length ? /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: /* @__PURE__ */ (0, Q.jsx)(Bn, {
						label: X("follow:addJavFeed.searchResults"),
						items: x ? v.map((e) => ({
							...e,
							selectable: !1
						})) : v,
						onPick: (e, t) => d((n) => {
							let r = new Set(n);
							return t ? r.add(e) : r.delete(e), r;
						})
					}) }) : !o.unavailable && !o.dmm_unavailable ? /* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:addJavFeed.noMatch") }) : null,
					ee ? /* @__PURE__ */ (0, Q.jsx)(F, {
						role: "status",
						children: b?.text ?? X("follow:addJavFeed.pickCardsHint")
					}) : null,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: x,
							onClick: g,
							children: X("follow:shared.close")
						}), ee ? /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "primary",
							size: "small",
							disabled: e || !b || b.blocked,
							leadingIcon: x ? s : void 0,
							...K(x),
							onClick: _,
							children: X("follow:addJavFeed.subscribePicked", { count: y.length })
						}) : null]
					})
				]
			}) : null
		]
	});
}
// src/react/follow-manage/alias-rename-dialog.tsx
function or({ group: e, close: t, receipt: n }) {
	return /* @__PURE__ */ (0, Q.jsx)(pe, {
		isOpen: !!e,
		onOpenChange: (e) => {
			e || t();
		},
		width: "form",
		label: X("follow:creatorAliases.rename"),
		children: e ? /* @__PURE__ */ (0, Q.jsx)(sr, {
			group: e,
			close: t,
			receipt: n
		}, e.canonical_key) : null
	});
}
function sr({ group: e, close: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.canonical_name), a = fn();
	return /* @__PURE__ */ (0, Q.jsxs)("form", {
		onSubmit: (i) => {
			i.preventDefault(), r.trim() && r.trim() !== e.canonical_name && a.run("rename", (t) => Bt(e.canonical_key, r.trim(), t), () => {
				It(), n(X("follow:creatorAliases.renamed", { name: r.trim() })), t();
			});
		},
		className: "flex min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(L, {
				title: X("follow:creatorAliases.rename"),
				onClose: t
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-modal-body": "footer",
				"data-modal-content": "",
				className: "flex flex-col gap-4 overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("p", {
						className: "text-body-2-regular wrap-anywhere text-text-secondary",
						children: [X("follow:creatorAliases.currentName"), e.canonical_name]
					}),
					/* @__PURE__ */ (0, Q.jsx)(le, {
						"aria-label": X("follow:creatorAliases.displayName"),
						autoFocus: !0,
						value: r,
						onChange: i
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.chooseExisting") }), /* @__PURE__ */ (0, Q.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: e.aliases.map((e) => /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => i(e.name),
								children: e.name
							}, e.key))
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: X("follow:creatorAliases.renameHint")
					}),
					a.error ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						children: a.error
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("footer", {
				"data-modal-footer": "actions",
				children: [/* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					onClick: t,
					children: X("follow:shared.cancel")
				}), /* @__PURE__ */ (0, Q.jsx)(c, {
					type: "submit",
					variant: "primary",
					disabled: !r.trim() || r.trim() === e.canonical_name,
					...K(!!a.busy),
					children: X("follow:creatorAliases.rename")
				})]
			})
		]
	});
}
// src/react/follow-manage/alias-manager.tsx
var cr = (e) => X("follow:creatorAliases.removeBody", { alias: e }), lr = sn({
	rowSelectionFeature: Gt,
	rowSortingFeature: qt,
	rowPaginationFeature: Wt,
	columnVisibilityFeature: Qe,
	columnOrderingFeature: Ze,
	sortedRowModel: J(),
	paginatedRowModel: tt()
}), ur = lr, dr = {
	id: "select",
	label: X("follow:shared.select"),
	width: 48,
	min: 48,
	max: 48,
	required: !0
}, fr = {
	id: "canonical",
	label: X("follow:creatorAliases.displayName"),
	width: 280,
	min: 240,
	required: !0,
	flex: !0
}, pr = [
	dr,
	fr,
	{
		id: "alias",
		label: X("follow:creatorAliases.platformAlias"),
		width: 240
	},
	{
		id: "evidence",
		label: X("follow:creatorAliases.evidence"),
		width: 320
	},
	{
		id: "actions",
		label: X("follow:shared.actions"),
		width: 112
	}
], mr = [
	dr,
	fr,
	{
		id: "aliases",
		label: X("follow:creatorAliases.platformAlias"),
		width: 400
	},
	{
		id: "actions",
		label: X("follow:shared.actions"),
		width: 184,
		min: 168
	}
], hr = (e) => e.alias;
function gr(e, t, n) {
	let r = n ? `name:${n}` : "", i = r && e.find((e) => e.author_key === r) || e.find((e) => e.author_name === t || e.entity_name === t);
	return i ? e.filter((e) => e.author_key === i.author_key) : [];
}
function _r({ sources: e, name: t, canonicalKey: n }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, Q.jsx)(kn, {
			group: gr(e, t, n),
			name: t
		}), /* @__PURE__ */ (0, Q.jsx)("b", {
			className: "text-body-medium",
			children: t
		})]
	});
}
function vr({ groups: a, suggestions: o, sources: s = [], readOnly: l, toast: u }) {
	let d = Cn("alias-suggestions", pr), m = Cn("alias-saved", mr), [h, g] = (0, Z.useState)(null), [_, v] = (0, Z.useState)({}), [w, re] = (0, Z.useState)({}), T = hn(() => {
		v({}), re({});
	});
	(0, Z.useEffect)(() => {
		(Object.values(_).some(Boolean) || Object.values(w).some(Boolean)) && ot();
	}, [_, w]);
	let ie = wn(() => v({})), E = wn(() => re({})), [D, O] = (0, Z.useState)([]), [k, ae] = (0, Z.useState)([]), [A, j] = yn("alias-suggestions"), [M, N] = yn("alias-saved"), oe = (0, Z.useRef)(null), se = (0, Z.useRef)(null), [F, ue] = (0, Z.useState)(""), [I, de] = (0, Z.useState)(""), fe = F.trim().toLocaleLowerCase(), pe = I.trim().toLocaleLowerCase(), L = Sn(fe ? o.filter((e) => [e.canonical, e.alias].some((e) => e.toLocaleLowerCase().includes(fe))) : o, {
		canonical: {
			values: (e) => e.canonical,
			option: (e) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(kn, {
				group: gr(s, e),
				name: e,
				small: !0
			}) })
		},
		alias: {
			values: (e) => e.alias,
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(kn, {
				group: gr(s, t?.canonical ?? e),
				name: e,
				small: !0
			}) })
		},
		evidence: { values: (e) => Xt(e.evidence_code ?? "", e.evidence, e.evidence_params) }
	}, () => j((e) => ({
		...e,
		pageIndex: 0
	}))), R = Sn(pe ? a.filter((e) => [e.canonical_name, ...e.aliases.map((e) => e.name)].some((e) => e.toLocaleLowerCase().includes(pe))) : a, {
		canonical: {
			values: (e) => e.canonical_name,
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(kn, {
				group: gr(s, e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		},
		aliases: {
			values: (e) => e.aliases.map((e) => e.name),
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(kn, {
				group: gr(s, t?.canonical_name ?? e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		}
	}, () => N((e) => ({
		...e,
		pageIndex: 0
	}))), me = {
		...A,
		pageIndex: Math.min(A.pageIndex, Math.max(0, Math.ceil(L.items.length / A.pageSize) - 1))
	}, z = {
		...M,
		pageIndex: Math.min(M.pageIndex, Math.max(0, Math.ceil(R.items.length / M.pageSize) - 1))
	}, [B, V] = (0, Z.useState)(""), [ge, _e] = (0, Z.useState)(""), [ve, ye] = (0, Z.useState)(""), H = mn({
		mutationFn: async (e) => {
			let t = 0;
			for (let n of e) {
				try {
					await Le(n.canonical, n.alias);
				} catch (n) {
					throw t && It(), Error(X("follow:creatorAliases.mergePartialError", {
						error: Y(n),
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
			V(""), v({}), It();
		},
		onError: (e) => V(Y(e))
	}), xe = mn({
		mutationFn: (e) => Le(e.canonical, e.alias),
		onSuccess: () => {
			V(""), _e(""), ye(""), It(), u(X("follow:creatorAliases.saved"));
		},
		onError: (e) => V(Y(e))
	}), U = mn({
		mutationFn: async (e) => {
			let t = typeof e == "string" ? [e] : e, n = 0;
			try {
				for (let e of t) await Lt(e), n += 1;
			} catch (e) {
				throw Error(X("follow:creatorAliases.removePartialError", {
					error: Y(e),
					removed: n,
					count: t.length - n
				}));
			} finally {
				It();
			}
		},
		onSuccess: (e, t) => {
			V(""), re({}), typeof t == "string" && u(X("follow:creatorAliases.removed"));
		},
		onError: (e) => V(Y(e))
	}), Se = {
		receipt: u,
		failure: (e) => V(Y(e))
	}, Ce = (e, t) => ({
		key: e ? "merge-all" : "merge",
		reversal: "undo",
		label: X(e ? "follow:creatorAliases.mergeAllCount" : "follow:creatorAliases.mergeSelectedCount", { count: t }),
		confirm: (t) => ({
			title: X(e ? "follow:creatorAliases.mergeAllTitle" : "follow:creatorAliases.mergeSelectedTitle"),
			body: X("follow:creatorAliases.mergeBody", {
				count: t.length,
				pairs: Tt(t.map((e) => X("follow:creatorAliases.mergePair", {
					alias: Ft(e.alias),
					canonical: Ft(e.canonical)
				})))
			}),
			confirmLabel: X(e ? "follow:creatorAliases.mergeAllConfirm" : "follow:creatorAliases.mergeSelectedConfirm")
		}),
		run: async (e) => {
			let { done: t } = await H.mutateAsync([...e]);
			return async () => {
				for (let n of e.slice(0, t)) await Lt(n.alias);
				await It();
			};
		},
		receipt: (e) => X("follow:creatorAliases.merged", { count: e.length })
	}), we = (e, t) => {
		e.length && Jt(Ce(t, e.length), e, Se).catch(Se.failure);
	}, Te = {
		key: "remove",
		reversal: "undo",
		label: X("follow:creatorAliases.removeSelectedCount", { count: 0 }),
		confirm: (e) => ({
			title: X("follow:creatorAliases.removeSelectedTitle"),
			body: X("follow:creatorAliases.removeSelectedBody", { count: e.length }),
			items: e.map((e) => e.name),
			confirmLabel: X("follow:creatorAliases.removeSelectedConfirm")
		}),
		run: async (e) => (await U.mutateAsync(e.map((e) => e.name)), async () => {
			for (let t of e) await Le(t.canonical, t.name);
			await It();
		}),
		receipt: () => X("follow:creatorAliases.removed")
	}, Ee = (e) => void $e({
		title: X("follow:creatorAliases.removeTitle"),
		body: cr(e),
		confirmLabel: X("follow:creatorAliases.removeTitle"),
		onConfirm: () => U.mutateAsync(e)
	}), W = (0, Z.useRef)({
		sources: s,
		readOnly: l,
		merging: H.isPending,
		removing: U.isPending,
		merge: we,
		remove: Ee,
		rename: g
	});
	W.current = {
		sources: s,
		readOnly: l,
		merging: H.isPending,
		removing: U.isPending,
		merge: we,
		remove: Ee,
		rename: g
	};
	let je = (0, Z.useMemo)(() => {
		let e = et();
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(Ae, {
					table: e.table,
					label: X("follow:creatorAliases.selectAllPending")
				}),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					"aria-label": X("follow:creatorAliases.selectPendingRow", {
						alias: e.row.original.alias,
						name: e.row.original.canonical
					}),
					onChange: (t) => e.row.toggleSelected(t)
				})
			}),
			e.accessor("canonical", {
				header: X("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(_r, {
					sources: W.current.sources,
					name: e.getValue()
				})
			}),
			e.accessor("alias", {
				header: X("follow:creatorAliases.platformAlias"),
				cell: (e) => e.getValue()
			}),
			e.accessor((e) => Xt(e.evidence_code ?? "", e.evidence, e.evidence_params), {
				id: "evidence",
				header: X("follow:creatorAliases.evidence"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: e.getValue()
				})
			}),
			e.display({
				id: "actions",
				header: X("follow:shared.actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: W.current.readOnly,
					...K(W.current.merging),
					onClick: () => W.current.merge([e.row.original], !1),
					children: X("follow:shared.merge")
				})
			})
		]);
	}, []), Me = (0, Z.useMemo)(() => {
		let e = et();
		return e.columns([
			e.display({
				id: "select",
				header: ({ table: e }) => /* @__PURE__ */ (0, Q.jsx)(Ae, {
					table: e,
					label: X("follow:creatorAliases.selectAllSaved")
				}),
				cell: ({ row: e }) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					"aria-label": X("follow:creatorAliases.selectSavedRow", { name: e.original.canonical_name }),
					isSelected: e.getIsSelected(),
					onChange: (t) => e.toggleSelected(t)
				})
			}),
			e.accessor("canonical_name", {
				id: "canonical",
				header: X("follow:creatorAliases.displayName"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(_r, {
					sources: W.current.sources,
					name: e.getValue(),
					canonicalKey: e.row.original.canonical_key
				})
			}),
			e.accessor("aliases", {
				header: X("follow:creatorAliases.platformAlias"),
				sortFn: (e, t) => e.original.aliases.map((e) => e.name).join(" ").localeCompare(t.original.aliases.map((e) => e.name).join(" "), "zh-CN"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "flex flex-wrap items-center gap-1.5",
					children: e.getValue().map((e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "inline-flex items-center gap-1 rounded-md bg-background-secondary-default px-1.5 py-1 text-caption-1-medium text-text-secondary",
						children: [e.name, /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "xs",
							iconOnly: !0,
							leadingIcon: he,
							"aria-label": X("follow:creatorAliases.removeAliasNamed", { name: e.name }),
							disabled: W.current.readOnly,
							...K(W.current.removing),
							onClick: () => W.current.remove(e.name)
						})]
					}, e.key))
				})
			}),
			e.display({
				id: "actions",
				header: X("follow:shared.actions"),
				cell: ({ row: e }) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: W.current.readOnly,
					"aria-label": X("follow:creatorAliases.renameRowLabel", { name: e.original.canonical_name }),
					onClick: () => W.current.rename(e.original),
					children: X("follow:creatorAliases.rename")
				})
			})
		]);
	}, []), G = xn({
		features: lr,
		data: L.items,
		columns: je,
		getRowId: hr,
		state: {
			rowSelection: _,
			sorting: D,
			pagination: me,
			columnOrder: d.columnOrder,
			columnVisibility: d.visibility
		},
		onColumnVisibilityChange: d.change,
		onRowSelectionChange: (e) => {
			ie(), v(e);
		},
		onSortingChange: (e) => {
			O(e), j((e) => ({
				...e,
				pageIndex: 0
			}));
		},
		onPaginationChange: j,
		enableRowSelection: !0
	}), Pe = xn({
		features: ur,
		data: R.items,
		columns: Me,
		getRowId: (e) => e.canonical_key,
		state: {
			rowSelection: w,
			sorting: k,
			pagination: z,
			columnOrder: m.columnOrder,
			columnVisibility: m.visibility
		},
		onColumnVisibilityChange: m.change,
		onRowSelectionChange: (e) => {
			E(), re(e);
		},
		enableRowSelection: !0,
		onSortingChange: (e) => {
			ae(e), N((e) => ({
				...e,
				pageIndex: 0
			}));
		},
		onPaginationChange: N
	}), Fe = o.filter((e) => _[hr(e)]), Ie = a.filter((e) => w[e.canonical_key]).flatMap((e) => e.aliases.map((t) => ({
		name: t.name,
		canonical: e.canonical_name
	}))), Re = bn((e) => o.find((t) => hr(t) === e), (e) => {
		let t = G.getRow(hr(e));
		return [Kt(t.getIsSelected(), () => t.toggleSelected()), {
			id: "merge",
			label: X("follow:shared.merge"),
			icon: ln,
			disabled: l || H.isPending,
			run: () => we([e], !1)
		}];
	}), ze = bn((e) => a.find((t) => t.canonical_key === e), (e) => {
		let t = Pe.getRow(e.canonical_key), n = e.aliases.map((t) => ({
			name: t.name,
			canonical: e.canonical_name
		}));
		return [
			{
				id: "rename",
				label: X("follow:creatorAliases.rename"),
				icon: y,
				disabled: l,
				run: () => g(e)
			},
			Kt(t.getIsSelected(), () => t.toggleSelected()),
			{
				id: "remove",
				label: X("follow:creatorAliases.removeRowAliases", { count: n.length }),
				icon: S,
				danger: !0,
				disabled: l || U.isPending || !n.length,
				run: async () => {
					await Jt(Te, n, Se);
				}
			}
		];
	}), Be = K(H.isPending);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: Ue({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: X("follow:creatorAliases.title")
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.addManually") }), /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(le, {
							"aria-label": X("follow:creatorAliases.displayName"),
							placeholder: X("follow:creatorAliases.displayNamePlaceholder"),
							value: ge,
							onChange: _e,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Q.jsx)(le, {
							"aria-label": X("follow:creatorAliases.platformAlias"),
							placeholder: X("follow:creatorAliases.platformAlias"),
							value: ve,
							onChange: ye,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "primary",
							disabled: l || !ge.trim() || !ve.trim(),
							...K(xe.isPending),
							onClick: () => xe.mutate({
								canonical: ge.trim(),
								alias: ve.trim()
							}),
							children: X("follow:creatorAliases.saveAlias")
						})
					]
				})]
			}),
			B ? /* @__PURE__ */ (0, Q.jsx)(ne, { children: B }) : null,
			o.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: Re.onKeyDown,
				children: [
					Re.menu,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.pending") }), /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: X("follow:creatorAliases.groupCount", { count: L.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Q.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Q.jsx)(ce, {
									fullWidth: !0,
									label: X("shell:dataTable.searchIn", { label: X("follow:creatorAliases.pendingTable") }),
									value: F,
									onQuery: (e) => {
										ue(e), j((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [
									/* @__PURE__ */ (0, Q.jsx)(c, {
										variant: "primary",
										size: "small",
										disabled: l || !L.items.length,
										...Be,
										onClick: () => we(L.items, !0),
										children: X("follow:creatorAliases.mergeAllCount", { count: L.items.length })
									}),
									/* @__PURE__ */ (0, Q.jsx)(x, {
										label: X("follow:creatorAliases.pendingTable"),
										sorting: D,
										options: [
											{
												id: "canonical",
												label: X("follow:creatorAliases.displayName")
											},
											{
												id: "alias",
												label: X("follow:creatorAliases.platformAlias")
											},
											{
												id: "evidence",
												label: X("follow:creatorAliases.evidence")
											}
										],
										onChange: (e) => {
											O(e), j((e) => ({
												...e,
												pageIndex: 0
											}));
										}
									}),
									/* @__PURE__ */ (0, Q.jsx)(Oe, {
										preferences: d,
										label: X("follow:creatorAliases.pendingTable")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(be, {
						label: X("follow:creatorAliases.pendingBulkActions"),
						visible: Fe.length > 0,
						count: X("follow:creatorAliases.groupsSelected", { count: Fe.length }),
						actions: [{
							action: Ce(!1, Fe.length),
							items: Fe,
							host: Se,
							disabled: l || H.isPending
						}],
						children: /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: ct,
							children: X("follow:shared.clearSelection")
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(ee, {
						ref: oe,
						follow: !0,
						preferences: d,
						onRowClick: (e) => G.getRow(e)?.toggleSelected(),
						rectangleSelecting: T,
						onRectangle: H.isPending ? void 0 : (e, t) => G.setRowSelection({
							...t ? _ : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Q.jsxs)(De, {
							"aria-label": X("follow:creatorAliases.pendingTable"),
							sortDescriptor: D[0] ? {
								column: D[0].id,
								direction: D[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => G.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [G.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [L.header(e.id, String(e.column.columnDef.header)) ?? _t(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(ke, {
									preferences: d,
									id: e.id
								})] })
							}, e.id)), /* @__PURE__ */ (0, Q.jsx)(t, {
								id: "remaining-space",
								"aria-label": X("follow:shared.rowSpacer"),
								"data-table-space": "",
								width: d.spaceWidth,
								minWidth: 0
							})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
								renderEmptyState: () => X("shell:dataTable.empty"),
								children: G.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => Re.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: _t(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(b, {
						label: X("follow:creatorAliases.pendingTable"),
						unit: X("follow:creatorAliases.groupUnit"),
						total: L.items.length,
						pagination: me,
						onChange: j,
						scrollTarget: oe
					})
				]
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: ze.onKeyDown,
				children: [
					ze.menu,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(P, { children: X("follow:creatorAliases.savedAliases") }), /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: X("follow:creatorAliases.groupCount", { count: R.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Q.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Q.jsx)(ce, {
									fullWidth: !0,
									label: X("shell:dataTable.searchIn", { label: X("follow:creatorAliases.saved") }),
									value: I,
									onQuery: (e) => {
										de(e), N((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(x, {
									label: X("follow:creatorAliases.saved"),
									sorting: k,
									options: [{
										id: "canonical",
										label: X("follow:creatorAliases.displayName")
									}, {
										id: "aliases",
										label: X("follow:creatorAliases.platformAlias")
									}],
									onChange: (e) => {
										ae(e), N((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								}), /* @__PURE__ */ (0, Q.jsx)(Oe, {
									preferences: m,
									label: X("follow:creatorAliases.saved")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(be, {
						label: X("follow:creatorAliases.savedBulkActions"),
						visible: Ie.length > 0,
						count: X("follow:creatorAliases.aliasesSelected", { count: Ie.length }),
						actions: [{
							action: {
								...Te,
								label: X("follow:creatorAliases.removeSelectedCount", { count: Ie.length })
							},
							items: Ie,
							host: Se,
							disabled: l || U.isPending
						}],
						children: /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: ct,
							children: X("follow:shared.clearSelection")
						})
					}),
					a.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(ee, {
						ref: se,
						follow: !0,
						preferences: m,
						onRowClick: (e) => Pe.getRow(e)?.toggleSelected(),
						rectangleSelecting: T,
						onRectangle: U.isPending ? void 0 : (e, t) => Pe.setRowSelection({
							...t ? w : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Q.jsxs)(De, {
							"aria-label": X("follow:creatorAliases.saved"),
							sortDescriptor: k[0] ? {
								column: k[0].id,
								direction: k[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => Pe.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [Pe.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...m.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [R.header(e.id, String(e.column.columnDef.header)) ?? _t(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(ke, {
									preferences: m,
									id: e.id
								})] })
							}, e.id)), /* @__PURE__ */ (0, Q.jsx)(t, {
								id: "remaining-space",
								"aria-label": X("follow:shared.rowSpacer"),
								"data-table-space": "",
								width: m.spaceWidth,
								minWidth: 0
							})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
								renderEmptyState: () => X("shell:dataTable.empty"),
								children: Pe.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => ze.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: _t(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}), /* @__PURE__ */ (0, Q.jsx)(b, {
						label: X("follow:creatorAliases.saved"),
						unit: X("follow:creatorAliases.groupUnit"),
						total: R.items.length,
						pagination: z,
						onChange: N,
						scrollTarget: se
					})] }) : /* @__PURE__ */ (0, Q.jsx)(te, {
						size: "compact",
						icon: Ne,
						title: X("follow:creatorAliases.emptyTitle"),
						actions: l ? void 0 : /* @__PURE__ */ (0, Q.jsx)(C, {
							target: `input[aria-label="${X("follow:creatorAliases.displayName")}"]`,
							children: X("follow:creatorAliases.addAlias")
						}),
						children: X("follow:creatorAliases.emptyBody")
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(or, {
				group: h,
				close: () => g(null),
				receipt: u
			})
		]
	});
}
// src/react/follow-manage/feed-sources.tsx
var yr = sn({
	rowPaginationFeature: Wt,
	rowSelectionFeature: Gt,
	rowSortingFeature: qt,
	columnVisibilityFeature: Qe,
	columnOrderingFeature: Ze,
	sortedRowModel: J(),
	paginatedRowModel: tt()
}), br = () => Pt.invalidateQueries({
	queryKey: re,
	exact: !0
}), $ = (e) => e.name || e.url, xr = (e) => e.kind.startsWith("javdb") ? "javdb" : e.kind.startsWith("dmm") ? "dmm" : Sr(e.url);
function Sr(e) {
	try {
		return new URL(e).hostname.replace(/^www\./, "");
	} catch {
		return e;
	}
}
function Cr({ source: e }) {
	return e.enabled ? e.last_error ? /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "rose",
		children: X("follow:feedSources.fetchFailed")
	}) : e.last_fetched_at ? /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "lime",
		children: X("follow:shared.ok")
	}) : /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "gray",
		children: X("follow:feedSources.notChecked")
	}) : /* @__PURE__ */ (0, Q.jsx)(m, {
		variant: "caption",
		color: "gray",
		children: X("follow:shared.paused")
	});
}
function wr({ source: e }) {
	let t = e.entity_id ? {
		id: e.entity_id,
		has_image: !!e.has_image,
		image_version: e.image_version,
		avatar_focus: e.avatar_focus
	} : null;
	return /* @__PURE__ */ (0, Q.jsx)("span", {
		"aria-hidden": !0,
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-semibold text-text-secondary ${I}`,
		dangerouslySetInnerHTML: { __html: He($(e), t, null, "performer") }
	});
}
var Tr = (e, t) => e.entity_id !== null && t.has(e.entity_id) && e.page_name && e.page_name !== e.name ? e.page_name : "";
function Er(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	for (let { entity_id: r } of e) r !== null && (t.has(r) ? n.add(r) : t.add(r));
	return n;
}
function Dr(e, t) {
	let n = e.length === 1 ? e[0] : null;
	return $e({
		title: n ? X("follow:feedSources.removeOne") : X("follow:feedSources.removeMany", { count: e.length }),
		body: n ? X("follow:feedSources.removeOneBody", { name: $(n) }) : X("follow:feedSources.removeManyBody"),
		confirmLabel: X(n ? "follow:feedSources.removeOne" : "follow:feedSources.removeSelected"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: t
	});
}
function Or({ readOnly: a, toast: o, selection: s }) {
	let l = gn({
		queryKey: re,
		queryFn: ({ signal: e }) => pt(e)
	}), u = fn(), d = Cn(O, ie), m = l.data, h = (0, Z.useMemo)(() => m?.sources ?? [], [m]), [g, v] = (0, Z.useState)(/* @__PURE__ */ new Set()), y = s?.ids ?? g, C = s?.onChange ?? v, [te, w] = (0, Z.useState)(1), [k, ae] = vn(O), [A, j] = (0, Z.useState)([]), [M, N] = (0, Z.useState)(""), P = (0, Z.useMemo)(() => {
		let e = M.toLocaleLowerCase();
		return e ? h.filter((t) => [
			$(t),
			t.name,
			t.page_name || "",
			t.entity_name || "",
			t.url
		].join(" ").toLocaleLowerCase().includes(e)) : h;
	}, [h, M]), oe = Sn(P, {
		name: {
			values: $,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(_, { person: {
				...t,
				id: t.entity_id,
				name: e
			} }) })
		},
		kind: {
			values: (e) => Xe(e, "kind_label"),
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(U, { site: xr(t) }) })
		},
		origin: {
			values: (e) => Sr(e.url),
			option: (e, t) => ({ leading: /* @__PURE__ */ (0, Q.jsx)(U, { site: t ? xr(t) : e }) })
		},
		status: { values: (e) => e.enabled ? e.last_error ? X("follow:feedSources.fetchFailed") : e.last_fetched_at ? X("follow:shared.ok") : X("follow:feedSources.notChecked") : X("follow:shared.paused") },
		interval: { values: (e) => lt(e.interval_minutes) },
		fetched: {
			range: "timestamp",
			value: (e) => e.last_fetched_at ? En(e.last_fetched_at).getTime() / 1e3 : null
		},
		fresh: {
			range: "count",
			value: (e) => e.last_new_count
		}
	}, () => w(1)), F = Mt(oe.items.length, k, te);
	(0, Z.useEffect)(() => {
		w((e) => Math.min(e, F.pages));
	}, [F.pages]), (0, Z.useEffect)(() => {
		C((e) => {
			let t = new Set(h.map((e) => e.id)), n = new Set([...e].filter((e) => t.has(e)));
			return n.size === e.size ? e : n;
		});
	}, [h, C]);
	let le = mn({
		mutationFn: async (e) => {
			let t = await kt(e.ids, 4, async (t) => {
				e.action === "remove" ? await Rt(t) : await Zt(t, e.action === "enabled");
			});
			return {
				...e,
				results: t
			};
		},
		onSuccess: (e) => {
			let t = e.results.filter((e) => !e.ok);
			if (C(/* @__PURE__ */ new Set()), br(), t.length) {
				let e = t[0];
				u.setError(X("follow:feedSources.writeFailed", {
					count: t.length,
					error: e.ok ? "" : Y(e.error)
				}));
			}
		},
		onError: (e) => u.setError(Y(e))
	}), ue = {
		receipt: o,
		failure: (e) => u.setError(Y(e))
	}, I = (e) => ({
		key: e ? "enable" : "pause",
		label: X(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: X(e ? "follow:feedSources.enableMany" : "follow:feedSources.pauseMany"),
			body: X(e ? "follow:feedSources.enableManyBody" : "follow:feedSources.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => t.enabled !== e), { results: r } = await le.mutateAsync({
				ids: n.map((e) => e.id),
				action: e ? "enabled" : "paused"
			}), i = n.filter((e, t) => r[t]?.ok);
			return async () => {
				await kt(i.map((e) => e.id), 4, (t) => Zt(t, !e)), await br();
			};
		},
		receipt: (t) => X(e ? "follow:feedSources.enabledMany" : "follow:feedSources.pausedMany", { count: t.length })
	}), de = {
		key: "remove",
		label: X("follow:shared.remove"),
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: X("follow:feedSources.removeMany", { count: e.length }),
			danger: !0,
			body: X("follow:feedSources.removeManyBody"),
			confirmLabel: X("follow:feedSources.removeSelected")
		}),
		run: async (e) => {
			await le.mutateAsync({
				ids: e.map((e) => e.id),
				action: "remove"
			});
		},
		receipt: (e) => X("follow:feedSources.removedMany", { count: e.length })
	}, fe = (0, Z.useMemo)(() => Er(h), [h]), pe = (0, Z.useRef)(null), L = (0, Z.useRef)({
		readOnly: a,
		shared: fe,
		busy: null,
		toggle: () => {},
		fetch: () => {},
		remove: () => {}
	});
	L.current = {
		readOnly: a,
		shared: fe,
		busy: u.busy,
		toggle: (e, t) => void u.run(`enabled-${e.id}`, (n) => Zt(e.id, t, n), () => void br()),
		fetch: (e) => void u.run(`check-${e.id}`, (t) => q(t, [e.id]), () => void br()),
		remove: (e) => void Dr([e], async () => {
			await Rt(e.id), o(X("follow:feedSources.removedOne", { name: $(e) })), br();
		})
	};
	let he = (0, Z.useMemo)(() => {
		let e = et(), t = (e) => () => E[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(Ae, {
					table: e.table,
					label: X("follow:feedSources.selectPage"),
					page: !0
				}),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					onChange: (t) => e.row.toggleSelected(t),
					"aria-label": X("follow:shared.selectNamed", { name: $(e.row.original) })
				})
			}),
			e.accessor($, {
				id: "name",
				header: t("name"),
				cell: (e) => {
					let t = Tr(e.row.original, L.current.shared);
					return /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex items-center gap-2 whitespace-nowrap text-body-medium text-text-primary",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(wr, { source: e.row.original }),
							e.getValue(),
							t ? /* @__PURE__ */ (0, Q.jsx)(jn, { name: t }) : null
						]
					});
				}
			}),
			e.accessor((e) => Xe(e, "kind_label"), {
				id: "kind",
				header: t("kind"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap",
					children: e.getValue()
				})
			}),
			e.accessor((e) => e.url, {
				id: "origin",
				header: t("origin"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("a", {
					href: e.getValue(),
					target: "_blank",
					rel: "noopener noreferrer",
					title: X("follow:followDetail.viewOnSite"),
					className: "max-w-full text-text-primary underline-offset-2 hover:underline",
					children: [/* @__PURE__ */ (0, Q.jsx)(Se, {
						site: xr(e.row.original),
						label: Sr(e.getValue())
					}), /* @__PURE__ */ (0, Q.jsx)(G, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})]
				})
			}),
			e.accessor((e) => e.last_error ? X("follow:feedSources.fetchFailed") : e.enabled ? X("follow:shared.enabled") : X("follow:shared.paused"), {
				id: "status",
				header: t("status"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(Cr, { source: e.row.original })
			}),
			e.accessor((e) => e.interval_minutes, {
				id: "interval",
				header: t("interval"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap",
					children: lt(e.getValue())
				})
			}),
			e.accessor((e) => e.last_fetched_at && Date.parse(e.last_fetched_at) || 0, {
				id: "fetched",
				header: t("fetched"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: e.row.original.last_fetched_at ? Dt(e.row.original.last_fetched_at) : X("follow:feedSources.neverFetched")
				})
			}),
			e.accessor((e) => e.last_new_count, {
				id: "fresh",
				header: t("fresh"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: X("follow:feedSources.itemCount", { count: e.getValue() })
				})
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(Ee, {
							"aria-label": X("follow:shared.enableNamed", { name: $(e.row.original) }),
							isSelected: e.row.original.enabled,
							isDisabled: L.current.readOnly,
							onChange: (t) => L.current.toggle(e.row.original, t)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: rt,
							"aria-label": X("follow:feedSources.fetchNamed", { name: $(e.row.original) }),
							disabled: L.current.readOnly,
							...K(L.current.busy === `check-${e.row.original.id}`),
							onClick: () => L.current.fetch(e.row.original)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: S,
							"aria-label": X("follow:shared.removeNamed", { name: $(e.row.original) }),
							disabled: L.current.readOnly,
							onClick: () => L.current.remove(e.row.original)
						})
					]
				})
			})
		]);
	}, []), B = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), V = xn({
		features: yr,
		data: oe.items,
		columns: he,
		getRowId: (e) => String(e.id),
		state: {
			rowSelection: B,
			sorting: A,
			pagination: {
				pageIndex: F.page - 1,
				pageSize: k
			},
			columnOrder: d.columnOrder,
			columnVisibility: d.visibility
		},
		onColumnVisibilityChange: d.change,
		onSortingChange: (e) => {
			j(e), w(1);
		},
		enableRowSelection: !0,
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(B) : e, n = new Set(Object.entries(t).filter(([, e]) => e).map(([e]) => Number(e)));
			n.size && s?.onActivate(), C(n);
		}
	}), ge = () => void u.run("check", (e) => q(e), () => void br()), _e = (e) => {
		s?.onActivate(), C((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, ve = h.filter((e) => y.has(e.id)), ye = h.filter((e) => e.last_error), xe = bn((e) => h.find((t) => String(t.id) === e), (e) => {
		let t = [{
			id: "select",
			label: X(y.has(e.id) ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: $(e) }),
			icon: H,
			run: () => _e(e.id)
		}];
		return e.url && t.unshift({
			id: "open",
			label: X("follow:sourceView.openSource"),
			icon: G,
			run: () => {
				window.open(e.url, "_blank", "noopener,noreferrer");
			}
		}), a || t.push({
			id: "fetch",
			label: X("follow:feedSources.fetchNamed", { name: $(e) }),
			icon: rt,
			disabled: !!u.busy,
			run: () => L.current.fetch(e)
		}, {
			id: "enabled",
			label: X(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
			icon: e.enabled ? me : se,
			disabled: !!u.busy,
			run: () => L.current.toggle(e, !e.enabled)
		}, {
			id: "remove",
			label: X("follow:shared.removeNamed", { name: $(e) }),
			icon: S,
			danger: !0,
			run: () => L.current.remove(e)
		}), t;
	});
	return m ? /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "flex flex-col gap-3",
		children: /* @__PURE__ */ (0, Q.jsxs)("section", {
			"data-table-surface": "",
			"aria-label": X("follow:feedSources.listLabel"),
			className: Ue({
				padding: "none",
				className: T
			}),
			onKeyDown: xe.onKeyDown,
			children: [
				xe.menu,
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-responsive-toolbar": "",
					children: [
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-toolbar-heading": "",
							children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
								className: "text-title-2-medium text-text-primary",
								children: X("follow:feedSources.title")
							}), /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: X("follow:feedSources.summary", {
									count: h.length,
									unread: Number(m.unread) || 0
								})
							})]
						}),
						/* @__PURE__ */ (0, Q.jsx)("div", {
							"data-toolbar-search": "",
							children: /* @__PURE__ */ (0, Q.jsx)(ce, {
								fullWidth: !0,
								label: X("follow:feedSources.search"),
								value: M,
								onQuery: (e) => {
									N(e), w(1);
								}
							})
						}),
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-toolbar-actions": "",
							children: [
								/* @__PURE__ */ (0, Q.jsx)(c, {
									onClick: ge,
									disabled: a,
									...K(u.busy === "check"),
									children: X("follow:feedSources.fetchNow")
								}),
								/* @__PURE__ */ (0, Q.jsx)(Oe, {
									preferences: d,
									label: X("follow:feedSources.title")
								}),
								/* @__PURE__ */ (0, Q.jsx)(x, {
									label: X("follow:feedSources.title"),
									sorting: A,
									onChange: (e) => {
										j(e), w(1);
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
										label: E[e]
									}))
								})
							]
						})
					]
				}),
				ye.length || u.error ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-table-notes": "",
					className: "flex flex-col gap-3",
					children: [ye.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: X("follow:feedSources.failedTitle", { count: ye.length }),
						detail: /* @__PURE__ */ (0, Q.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: ye.map((e) => /* @__PURE__ */ (0, Q.jsx)("li", {
								className: "min-w-0 truncate",
								title: Xe(e, "last_error"),
								children: X("follow:shared.labeled", {
									label: $(e),
									value: st(Xe(e, "last_error")) || X("follow:shared.noReason")
								})
							}, e.id))
						}),
						children: X("follow:feedSources.failedBody")
					}) : null, u.error ? /* @__PURE__ */ (0, Q.jsx)(ne, { children: u.error }) : null]
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)(be, {
					visible: ve.length > 0,
					label: X("follow:feedSources.bulkActions"),
					count: X("follow:feedSources.selectedCount", { count: ve.length }),
					actions: [
						I(!0),
						I(!1),
						de
					].map((e) => ({
						action: e,
						items: ve,
						host: ue,
						disabled: a || le.isPending
					})),
					children: /* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "ghost",
						size: "small",
						onClick: ct,
						children: X("follow:shared.clearSelection")
					})
				}),
				h.length ? /* @__PURE__ */ (0, Q.jsx)(ee, {
					ref: pe,
					follow: !0,
					preferences: d,
					onRowClick: (e) => _e(Number(e)),
					rectangleSelecting: y.size > 0,
					onRectangle: le.isPending ? void 0 : (e, t) => V.setRowSelection({
						...t ? B : {},
						...Object.fromEntries(e.map((e) => [e, !0]))
					}),
					children: /* @__PURE__ */ (0, Q.jsxs)(De, {
						"aria-label": X("follow:feedSources.title"),
						sortDescriptor: A[0] ? {
							column: A[0].id,
							direction: A[0].desc ? "descending" : "ascending"
						} : void 0,
						onSortChange: (e) => V.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
						children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [V.getHeaderGroups()[0].headers.map((e) => {
							let n = _t(e.column.columnDef.header, e.getContext());
							return /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "name",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [oe.header(e.id, E[e.id] || e.id) ?? n, e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(ke, {
									preferences: d,
									id: e.id
								})] })
							}, e.id);
						}), /* @__PURE__ */ (0, Q.jsx)(t, {
							id: "remaining-space",
							"aria-label": X("follow:shared.rowSpacer"),
							"data-table-space": "",
							width: d.spaceWidth,
							minWidth: 0
						})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
							renderEmptyState: () => X("shell:dataTable.empty"),
							children: V.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
								id: e.id,
								"data-follow-selected": e.getIsSelected() || void 0,
								"data-work-context-row": e.id,
								onContextMenu: (t) => xe.onContextMenu?.(t, e.original, e.id),
								children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: _t(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
							}, e.id))
						})]
					})
				}) : null,
				h.length ? /* @__PURE__ */ (0, Q.jsx)(b, {
					label: X("follow:feedSources.footerLabel"),
					total: F.total,
					unit: X("follow:feedSources.unit"),
					pagination: {
						pageIndex: F.page - 1,
						pageSize: k
					},
					scrollTarget: pe,
					onChange: (e) => {
						ae(e.pageSize), w(e.pageIndex + 1);
					}
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)("footer", {
					className: D,
					children: /* @__PURE__ */ (0, Q.jsx)("span", {
						role: "status",
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: X("follow:feedSources.footerSummary", {
							unread: Number(m.unread) || 0,
							enabled: h.filter((e) => e.enabled).length,
							total: h.length
						})
					})
				})
			]
		})
	}) : l.error ? /* @__PURE__ */ (0, Q.jsx)(z, {
		titleKey: "follow:feedSources.loadFailed",
		query: l
	}) : /* @__PURE__ */ (0, Q.jsx)("div", {
		role: "status",
		"aria-label": X("follow:feedSources.loading"),
		"data-skeleton": "",
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: ut() }
		})
	});
}
// src/react/follow-manage/source-list.tsx
var kr = sn({
	rowPaginationFeature: Wt,
	rowSelectionFeature: Gt,
	rowSortingFeature: qt,
	columnVisibilityFeature: Qe,
	columnOrderingFeature: Ze,
	paginatedRowModel: tt()
}), Ar = Object.fromEntries(Object.entries(d).map(([e, t]) => [t, e])), jr = 740;
function Mr() {
	let [e, t] = (0, Z.useState)(!1), n = (0, Z.useRef)(null), r = (0, Z.useCallback)((e) => {
		if (n.current?.disconnect(), !e) {
			n.current = null;
			return;
		}
		let r = new ResizeObserver(() => t(e.clientWidth < jr));
		r.observe(e), n.current = r, t(e.clientWidth < jr);
	}, []);
	return (0, Z.useEffect)(() => () => n.current?.disconnect(), []), [r, e];
}
var Nr = {
	select: X("follow:shared.select"),
	author: X("follow:shared.creator"),
	source: X("follow:followFeed.filterKindSource"),
	provider: X("follow:shared.site"),
	status: X("follow:shared.status"),
	checked: X("follow:sourceList.colLastChecked"),
	actions: X("follow:shared.actions")
}, Pr = Object.entries(Nr).map(([e, t]) => ({
	id: e,
	label: t,
	width: e === "select" ? 48 : e === "source" ? 320 : e === "author" ? 240 : e === "actions" ? 208 : 184,
	min: e === "select" ? 48 : e === "actions" ? 200 : e === "source" ? 320 : 112,
	max: e === "select" ? 48 : e === "source" ? 2e3 : 800,
	flex: e === "source",
	required: e === "select" || e === "source"
})), Fr = "timestamp", Ir = Object.entries(Nr).map(([e, t]) => ({
	id: e,
	label: t,
	range: e === "checked" ? Fr : void 0
}));
function Lr(e, t, n, r) {
	let i = [{
		id: "select",
		label: X(t ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: e.label }),
		icon: H,
		run: () => n(!t)
	}];
	return e.url && i.unshift({
		id: "open",
		label: X("follow:sourceView.openSource"),
		icon: G,
		run: () => {
			window.open(e.url, "_blank", "noopener,noreferrer");
		}
	}), r.readOnly || i.push({
		id: "check",
		label: X("follow:sourceList.checkNamed", { name: e.label }),
		icon: rt,
		disabled: !e.enabled || r.busy,
		run: () => r.check([e.id])
	}, {
		id: "enabled",
		label: X(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
		icon: e.enabled ? me : se,
		run: () => r.toggle(e, !e.enabled)
	}, {
		id: "remove",
		label: X("follow:sourceList.unfollow"),
		icon: S,
		danger: !0,
		run: () => r.remove(e)
	}), i;
}
function Rr({ source: e, selected: t, onToggle: n, handlers: r }) {
	let i = Tn(), o = () => ({
		key: e.id,
		operations: Lr(e, t, n, r)
	});
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-selected": t || void 0,
		"data-follow-source-row": "",
		"data-rectangle-key": e.id,
		className: "flex min-h-16 flex-wrap items-center gap-3 px-3 py-3 max-sm:gap-x-2",
		onContextMenu: (e) => i.onContextMenu(e, o()),
		onKeyDown: (e) => {
			(e.key === "ContextMenu" || e.shiftKey && e.key === "F10") && i.onKeyDown(e, o());
		},
		onClick: (e) => {
			Ye(e, e.currentTarget) && n(!t);
		},
		children: [
			i.menu,
			/* @__PURE__ */ (0, Q.jsx)(f, {
				isSelected: t,
				onChange: n,
				"aria-label": X("follow:shared.selectNamed", { name: e.label })
			}),
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 grow basis-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					"data-follow-source-site": "",
					className: "flex shrink-0 items-center text-body-medium",
					children: /* @__PURE__ */ (0, Q.jsx)(Mn, { provider: e.provider })
				}), /* @__PURE__ */ (0, Q.jsx)(Nn, { source: e })]
			}),
			/* @__PURE__ */ (0, Q.jsx)(a, { children: e.provider_label }),
			/* @__PURE__ */ (0, Q.jsx)(Pn, { source: e }),
			e.last_error ? /* @__PURE__ */ (0, Q.jsxs)("span", {
				"data-follow-source-error": "",
				className: "flex min-w-0 basis-full gap-3 max-sm:gap-x-2 sm:order-last",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					"aria-hidden": !0,
					className: "w-4 shrink-0"
				}), /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 grow gap-1.5",
					children: [/* @__PURE__ */ (0, Q.jsx)("span", {
						"aria-hidden": !0,
						className: "w-(--icon-inline) shrink-0 text-body-medium"
					}), /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "min-w-0 grow",
						children: /* @__PURE__ */ (0, Q.jsx)(An, { text: Xe(e, "last_error") })
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				"data-follow-source-controls": "",
				className: "flex w-max max-w-full flex-none flex-wrap items-center gap-1.5 max-sm:w-full",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "shrink-0 text-body-2-regular whitespace-nowrap text-text-secondary max-sm:mr-auto max-sm:text-caption-1-regular",
						children: Je(e)
					}),
					/* @__PURE__ */ (0, Q.jsx)(Ee, {
						"aria-label": X("follow:shared.enableNamed", { name: e.label }),
						isSelected: e.enabled,
						isDisabled: r.readOnly,
						onChange: (t) => r.toggle(e, t)
					}),
					/* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex shrink-0 items-center gap-1",
						children: [/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: rt,
							"aria-label": X("follow:sourceList.checkNamed", { name: e.label }),
							disabled: !e.enabled || r.readOnly,
							...K(r.busy),
							onClick: () => r.check([e.id])
						}), /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: S,
							"aria-label": X("follow:shared.removeNamed", { name: e.label }),
							disabled: r.readOnly,
							onClick: () => r.remove(e)
						})]
					})
				]
			})
		]
	});
}
function zr({ group: e, name: t, open: n, selected: r, handlers: i, onOpen: o, onToggleGroup: s, onToggle: l }) {
	let u = e.map((e) => e.id), d = e.filter((e) => e.enabled).map((e) => e.id), p = e.filter(xt).length, m = Tt([...new Set(e.map((e) => e.provider_label || e.provider))]), _ = `follow-author-${e[0].id}`, v = Yt(r, u);
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": X("follow:sourceList.groupLabel", { name: t }),
		"data-follow-author": "",
		className: "flex flex-col",
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			"data-follow-author-header": !0,
			"data-open": n || void 0,
			className: "flex flex-wrap items-center gap-3 bg-background-primary-default px-3 py-2.5 max-sm:gap-x-2",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(f, {
					isSelected: v.all,
					isIndeterminate: v.some && !v.all,
					onChange: s,
					"aria-label": X(v.all ? "follow:sourceList.deselectGroup" : "follow:sourceList.selectGroup", { name: t })
				}),
				/* @__PURE__ */ (0, Q.jsx)(kn, {
					group: e,
					name: t
				}),
				/* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 grow basis-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, Q.jsx)("b", {
						className: "min-w-0 text-body-medium wrap-anywhere text-text-primary",
						children: t
					}), /* @__PURE__ */ (0, Q.jsxs)("span", {
						"data-follow-author-sites": "",
						className: "flex min-w-0 flex-wrap items-center gap-1 text-body-2-regular",
						title: m,
						children: [
							e.map((e) => /* @__PURE__ */ (0, Q.jsx)(Mn, { provider: e.provider }, e.id)),
							/* @__PURE__ */ (0, Q.jsx)(a, { children: X("follow:sourceList.providers", { providers: m }) }),
							p ? /* @__PURE__ */ (0, Q.jsx)(Fn, {
								controls: _,
								onPress: () => o(!0),
								className: "ml-1",
								label: X("follow:sourceList.showFailedGroup", {
									count: p,
									name: t
								}),
								children: X("follow:shared.failedCount", { count: p })
							}) : null
						]
					})]
				}),
				/* @__PURE__ */ (0, Q.jsxs)("span", {
					"data-follow-author-controls": "",
					className: "flex flex-none items-center gap-2 max-sm:w-full max-sm:justify-end",
					children: [/* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						iconOnly: !0,
						leadingIcon: rt,
						"aria-label": X("follow:sourceList.checkGroup", { name: t }),
						disabled: !d.length || i.readOnly,
						...K(i.busy),
						onClick: () => i.check(d)
					}), /* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						"aria-expanded": n,
						"aria-controls": _,
						leadingIcon: h,
						"aria-label": X(n ? "follow:sourceList.collapseGroup" : "follow:sourceList.expandGroup", { name: t }),
						onClick: () => o(!n),
						children: X(n ? "follow:shared.collapse" : "follow:shared.expand")
					})]
				})
			]
		}), /* @__PURE__ */ (0, Q.jsx)(g, {
			id: _,
			open: n,
			"data-source-divider": !0,
			children: e.map((e) => /* @__PURE__ */ (0, Q.jsx)(Rr, {
				source: e,
				handlers: i,
				selected: r.has(e.id),
				onToggle: (t) => l(e.id, t)
			}, e.id))
		})]
	});
}
function Br(a) {
	let { data: o, sort: s, dir: l, page: m, layout: g, pageSize: _, selected: y, readOnly: x, onSort: C, onPage: ne, onLayout: w, onPageSize: re, onSelected: T, toast: ie, openFollow: E } = a, D = (e, t) => T(/* @__PURE__ */ new Set([...t ? y : [], ...e.map(Number)])), O = _n(D, {
		selecting: a.selecting,
		start: "[data-source-divider]"
	}), A = o.sources, j = (0, Z.useMemo)(() => o.author_aliases || [], [o.author_aliases]), M = o.counts || {}, [N, P] = (0, Z.useState)(/* @__PURE__ */ new Set()), oe = (0, Z.useRef)(null), [se, F] = Mr(), [le, I] = (0, Z.useState)(""), de = (0, Z.useMemo)(() => Be(A, s, l, j), [
		A,
		s,
		l,
		j
	]), fe = (0, Z.useMemo)(() => cn(de, s, l, j), [
		de,
		s,
		l,
		j
	]), [pe, L] = (0, Z.useState)(""), me = (0, Z.useMemo)(() => {
		let e = pe.toLocaleLowerCase();
		return e ? fe.filter((t) => [
			t.author,
			t.source.label,
			t.source.provider_label,
			t.source.url || ""
		].join(" ").toLocaleLowerCase().includes(e)) : fe;
	}, [fe, pe]), he = Sn(me, {
		author: {
			values: (e) => e.author,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(kn, {
				group: t.group,
				name: e,
				small: !0
			}) })
		},
		source: {
			values: (e) => e.source.label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Mn, { provider: t.source.provider }) })
		},
		provider: {
			values: (e) => e.source.provider_label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Mn, { provider: t.source.provider }) })
		},
		status: { values: (e) => an(e.source) },
		checked: {
			range: Fr,
			value: (e) => e.source.last_checked_at ? En(e.source.last_checked_at).getTime() / 1e3 : null
		}
	}, () => ne(1)), z = (0, Z.useMemo)(() => {
		let e = new Set(he.items.map((e) => e.source.id));
		return de.flatMap((t) => {
			let n = t.filter((t) => e.has(t.id));
			return n.length ? [{
				key: String(t[0].author_key || t[0].id),
				name: Ve(t, j),
				sources: n
			}] : [];
		});
	}, [
		j,
		he.items,
		de
	]), { job: B, running: _e, outcome: H, start: xe } = pn({
		queryKey: k,
		taskKey: ae,
		queryFn: ({ signal: e }) => dt(e),
		start: (e) => en(e),
		onError: (e) => I(Y(e)),
		onFinish: (e) => {
			It(), ie(e.status === "failed" ? wt(e, "error") || X("follow:followCheck.checkFailed") : Ke(e));
		}
	}), U = (e) => {
		_e || xe.isPending || (I(""), xe.mutate(e));
	}, Se = (e, t) => T(un(y, [e], t)), we = (e, t) => T(un(y, e, t)), Te = mn({
		mutationFn: (e) => zt(e),
		onSuccess: (e, t) => {
			it([t]), T(un(y, [t], !1)), ie(X("follow:sourceList.unfollowed"));
		},
		onError: (e) => I(Y(e))
	}), W = mn({
		mutationFn: (e) => Qt(e.id, e.enabled),
		onSuccess: (e, t) => {
			Nt(t.id, { enabled: t.enabled }), I("");
		},
		onError: (e) => I(Y(e))
	}), G = (e) => void $e({
		title: X("follow:sourceList.unfollow"),
		body: X("follow:sourceList.unfollowBody"),
		confirmLabel: X("follow:sourceList.unfollow"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: () => Te.mutateAsync(e.id)
	}), Ne = mn({
		mutationFn: async (e) => {
			let t = await kt(e.ids, 4, async (t) => {
				e.action === "remove" ? await zt(t) : await Qt(t, e.action === "enabled");
			});
			return {
				...e,
				done: e.ids.filter((e, n) => t[n]?.ok),
				results: t
			};
		},
		onSuccess: (e) => {
			if (e.action === "remove") it(e.done);
			else for (let t of e.done) Nt(t, { enabled: e.action === "enabled" });
			T(un(y, e.done, !1));
			let t = e.results.filter((e) => !e.ok);
			t.length ? I(X("follow:sourceList.bulkPartialFail", {
				failed: t.length,
				total: e.ids.length,
				error: Y(t[0]?.error)
			})) : I("");
		},
		onError: (e) => I(Y(e))
	}), Pe = mn({
		mutationFn: At,
		onSuccess: (e) => {
			It(), e.failed ? I(X("follow:sourceList.bulkMarkFailed", {
				failed: e.failed,
				total: e.total,
				error: Y(e.error)
			})) : I("");
		},
		onError: (e) => I(Y(e))
	}), Fe = {
		receipt: ie,
		failure: (e) => I(Y(e))
	}, Le = (e) => ({
		key: e ? "enable" : "pause",
		label: X(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: X(e ? "follow:sourceList.enableMany" : "follow:sourceList.pauseMany"),
			body: X(e ? "follow:sourceList.enableManyBody" : "follow:sourceList.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => A.find((e) => e.id === t)?.enabled !== e), { done: r } = await Ne.mutateAsync({
				ids: n,
				action: e ? "enabled" : "paused"
			});
			return async () => {
				await kt(r, 4, (t) => Qt(t, !e));
				for (let t of r) Nt(t, { enabled: !e });
			};
		},
		receipt: (t) => X(e ? "follow:sourceList.bulkEnabled" : "follow:sourceList.bulkPaused", { count: t.length })
	}), Re = {
		key: "delete",
		label: X("follow:shared.delete"),
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: X("follow:sourceList.deleteManyTitle", { count: e.length }),
			danger: !0,
			body: X("follow:sourceList.deleteManyBody"),
			confirmLabel: X("follow:sourceList.deleteSelected")
		}),
		run: async (e) => {
			await Ne.mutateAsync({
				ids: [...e],
				action: "remove"
			});
		},
		receipt: (e) => X("follow:sourceList.bulkDeleted", { count: e.length })
	}, ze = (e) => {
		let t = [];
		return {
			key: `mark-${e}`,
			label: X(e === "seen" ? "follow:sourceList.markAllWatched" : "follow:sourceList.ignoreAll"),
			reversal: "undo",
			confirm: ([t]) => e === "seen" ? {
				title: X("follow:followDetail.markSeen"),
				body: X("follow:sourceList.markWatchedBody", { count: t })
			} : {
				title: X("follow:sourceList.markIgnored"),
				body: X("follow:sourceList.markIgnoredBody", { count: t }),
				recovery: X("shell:batchFollow.ignoreRecovery")
			},
			run: async () => (t = (await Pe.mutateAsync(e)).marked, async () => {
				await dn(t), await It();
			}),
			receipt: () => X("follow:sourceList.bulkMarked", { count: t.length })
		};
	}, He = (e, t) => W.mutate({
		id: e.id,
		enabled: t
	}), Ue = (0, Z.useRef)({
		check: U,
		toggle: He,
		remove: G,
		busy: !1,
		readOnly: x
	});
	Ue.current = {
		check: U,
		toggle: He,
		remove: G,
		busy: _e || xe.isPending,
		readOnly: x
	};
	let q = Ue.current, Ye = bn((e) => A.find((t) => String(t.id) === e), (e) => Lr(e, y.has(e.id), (t) => Se(e.id, t), q)), Ze = (0, Z.useMemo)(() => {
		let e = et(), t = (e) => () => Nr[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(Ae, {
					table: e.table,
					label: X("follow:sourceList.selectPage"),
					page: !0
				}),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(f, {
					"data-table-selection": "",
					slot: null,
					isSelected: e.row.getIsSelected(),
					onChange: (t) => e.row.toggleSelected(t),
					"aria-label": X("follow:shared.selectNamed", { name: e.row.original.source.label })
				})
			}),
			e.accessor((e) => e.author, {
				id: "author",
				header: t("author"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(kn, {
						group: e.row.original.group,
						name: e.row.original.author
					}), /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "min-w-0 break-words",
						children: e.row.original.author
					})]
				})
			}),
			e.accessor((e) => e.source.label, {
				id: "source",
				header: t("source"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex min-w-0 flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, Q.jsx)(Nn, { source: e.row.original.source }), e.row.original.source.last_error ? /* @__PURE__ */ (0, Q.jsx)(An, { text: Xe(e.row.original.source, "last_error") }) : null]
				})
			}),
			e.accessor((e) => e.source.provider_label, {
				id: "provider",
				header: t("provider"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, Q.jsx)(Mn, { provider: e.row.original.source.provider }), e.row.original.source.provider_label]
				})
			}),
			e.display({
				id: "status",
				header: t("status"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(Pn, { source: e.row.original.source })
			}),
			e.accessor((e) => e.source.last_checked_at || "", {
				id: "checked",
				header: t("checked"),
				cell: (e) => Je(e.row.original.source)
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(Ee, {
							"aria-label": X("follow:shared.enableNamed", { name: e.row.original.source.label }),
							isSelected: e.row.original.source.enabled,
							isDisabled: q.readOnly,
							onChange: (t) => Ue.current.toggle(e.row.original.source, t)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: rt,
							"aria-label": X("follow:sourceList.checkNamed", { name: e.row.original.source.label }),
							disabled: !e.row.original.source.enabled || q.readOnly,
							...K(q.busy),
							onClick: () => Ue.current.check([e.row.original.source.id])
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: S,
							"aria-label": X("follow:shared.removeNamed", { name: e.row.original.source.label }),
							disabled: q.readOnly,
							onClick: () => Ue.current.remove(e.row.original.source)
						})
					]
				})
			})
		]);
	}, [q]), Qe = (0, Z.useMemo)(() => {
		let e = Ar[s];
		return e ? [{
			id: e,
			desc: l === "desc"
		}] : [];
	}, [s, l]), tt = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), J = g === "table", nt = Cn("follow-sources", Pr), ot = Mt(J ? he.items.length : z.length, _, m), lt = xn({
		features: kr,
		data: he.items,
		columns: Ze,
		getRowId: (e) => String(e.source.id),
		state: {
			sorting: Qe,
			rowSelection: tt,
			pagination: {
				pageIndex: ot.page - 1,
				pageSize: _
			},
			columnOrder: nt.columnOrder,
			columnVisibility: nt.visibility
		},
		onColumnVisibilityChange: nt.change,
		manualSorting: !0,
		enableRowSelection: !0,
		onSortingChange: (e) => {
			let t = (typeof e == "function" ? e(Qe) : e)[0];
			if (!t) return;
			let n = d[t.id];
			n && C(n, t.desc ? "desc" : "asc");
		},
		onRowSelectionChange: (e) => {
			let t = typeof e == "function" ? e(tt) : e;
			T(new Set(Object.entries(t).filter(([, e]) => e).map(([e]) => Number(e))));
		},
		onPaginationChange: (e) => {
			let t = {
				pageIndex: ot.page - 1,
				pageSize: _
			}, n = typeof e == "function" ? e(t) : e;
			n.pageSize === _ ? n.pageIndex !== t.pageIndex && ne(n.pageIndex + 1) : re(n.pageSize);
		}
	}), ut = lt.getRowModel().rows, ft = J ? ut.map((e) => e.original.source.id) : z.slice(ot.start, ot.end).flatMap(({ sources: e }) => e.map((e) => e.id)), pt = Yt(y, ft), mt = (e) => {
		if (e === "table" === J) return;
		let t = ft[0], n = t === void 0 ? -1 : e === "table" ? he.items.findIndex((e) => e.source.id === t) : z.findIndex((e) => e.sources.some((e) => e.id === t));
		w(e, n < 0 ? 1 : Math.floor(n / _) + 1);
	}, ht = [...y], gt = Ge(H), vt = A.filter((e) => e.enabled && (e.last_status === "error" || e.last_status === "unauthorized")).map((e) => e.id), yt = We(H), bt = z.length > 0 && z.every(({ key: e }) => N.has(e));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": "",
		"data-follow-layout": J ? "table" : "groups",
		className: "flex flex-col",
		onKeyDown: Ye.onKeyDown,
		children: [
			Ye.menu,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				ref: se,
				"data-follow-toolbar": "",
				"data-responsive-toolbar": "",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("span", {
						"data-follow-toolbar-heading": "",
						"data-toolbar-heading": "",
						children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
							className: "text-title-2-medium text-text-primary",
							children: X("follow:followManageNav.list")
						}), /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "text-body-2-regular text-text-secondary",
							children: M.new ? X("follow:sourceList.sourceCountUnseen", {
								count: A.length,
								unseen: Number(M.new) || 0
							}) : X("follow:sourceList.sourceCount", { count: A.length })
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("div", {
						"data-toolbar-search": "",
						children: /* @__PURE__ */ (0, Q.jsx)(ce, {
							fullWidth: !0,
							label: X("follow:sourceList.search"),
							value: pe,
							onQuery: (e) => {
								L(e), ne(1);
							}
						})
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-follow-toolbar-actions": "",
						"data-toolbar-actions": "",
						children: [
							vt.length ? /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								disabled: x,
								...K(q.busy),
								onClick: () => U(vt),
								children: X("follow:sourceList.checkFailed")
							}) : null,
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								leadingIcon: rt,
								disabled: x,
								"aria-label": X("follow:sourceList.checkAll"),
								iconOnly: F,
								...K(q.busy),
								onClick: () => U([]),
								children: X("follow:sourceList.checkAll")
							}),
							/* @__PURE__ */ (0, Q.jsxs)("span", {
								"data-follow-toolbar-controls": "",
								className: "contents",
								children: [
									/* @__PURE__ */ (0, Q.jsxs)("span", {
										"data-button-group": !0,
										role: "group",
										"aria-label": X("follow:sourceList.layout"),
										children: [/* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: Me,
											"aria-label": ue[0][1],
											"aria-pressed": !J,
											onClick: () => mt("default")
										}), /* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: at,
											"aria-label": ue[1][1],
											"aria-pressed": J,
											onClick: () => mt("table")
										})]
									}),
									J ? /* @__PURE__ */ (0, Q.jsx)(Oe, {
										preferences: nt,
										label: X("follow:sourceList.tableLabel")
									}) : null,
									/* @__PURE__ */ (0, Q.jsxs)("span", {
										className: "flex flex-none items-center gap-2",
										children: [/* @__PURE__ */ (0, Q.jsx)(ve, {
											"aria-label": X("follow:sourceList.sortLabel"),
											prefix: X("follow:shared.sort"),
											selectedKey: s,
											onSelectionChange: (e) => {
												if (e === null) return;
												let t = String(e);
												C(t, V[t]);
											},
											children: ge.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(ye, {
												id: e,
												children: t
											}, e))
										}), /* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "secondary",
											iconOnly: !0,
											leadingIcon: Ce,
											"data-icon-state": l === "asc" ? "a" : "b",
											"aria-label": $t(s, l),
											onClick: () => C(s, l === "asc" ? "desc" : "asc")
										})]
									}),
									J ? null : /* @__PURE__ */ (0, Q.jsx)(c, {
										variant: "secondary",
										iconOnly: F,
										leadingIcon: h,
										"aria-expanded": !bt,
										"aria-label": X(bt ? "follow:shared.expandAll" : "follow:shared.collapseAll"),
										onClick: () => P(bt ? /* @__PURE__ */ new Set() : new Set(z.map(({ key: e }) => e))),
										children: X(bt ? "follow:shared.expandAll" : "follow:shared.collapseAll")
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-notes": "",
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [
					_e ? /* @__PURE__ */ (0, Q.jsx)(je, {
						embedded: !0,
						kind: B?.older ? Ie("feed-scrape") : Ie("follow-check"),
						label: wt(B) || (B?.total ? X(B.older ? "follow:sourceList.backfillProgress" : "follow:sourceList.checkProgress", {
							checked: B.checked || 0,
							count: B.total
						}) : X("follow:sourceList.preparingCheck")),
						value: B?.checked,
						total: B?.total
					}) : null,
					le ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: X("follow:shared.actionFailed"),
						children: le
					}) : null,
					!_e && H?.results?.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "neutral",
						title: X("follow:followFeed.checkResults"),
						children: qe(H)
					}) : null,
					gt.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: X("follow:sourceList.failedTitle", { count: gt.length }),
						detail: /* @__PURE__ */ (0, Q.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: gt.map((e, t) => /* @__PURE__ */ (0, Q.jsx)("li", { children: X("follow:shared.labeled", {
								label: `${e.provider_label || e.provider || ""} ${e.author || e.label || e.ref || ""}`.trim(),
								value: st(e.error || "") || X("follow:shared.noReason")
							}) }, `${e.provider || ""}-${e.ref || t}`))
						}),
						children: X("follow:sourceList.failedBody")
					}) : null,
					yt ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "warning",
						children: X("follow:sourceList.evidenceGap", { error: yt })
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(be, {
				label: X("follow:sourceList.bulkActions"),
				visible: ht.length > 0,
				count: X("follow:sourceList.selectedCount", { count: ht.length }),
				actions: [
					Le(!0),
					Le(!1),
					Re
				].map((e) => ({
					action: e,
					items: ht,
					host: Fe,
					disabled: x || Ne.isPending
				})),
				leading: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: x,
					...K(q.busy),
					onClick: () => U(ht),
					children: X("follow:sourceList.checkSelected")
				}),
				children: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "ghost",
					size: "small",
					onClick: ct,
					children: X("follow:shared.clearSelection")
				})
			}),
			J ? /* @__PURE__ */ (0, Q.jsx)(ee, {
				ref: oe,
				follow: !0,
				preferences: nt,
				onRowClick: (e) => Se(Number(e), !y.has(Number(e))),
				rectangleSelecting: a.selecting,
				onRectangle: D,
				children: /* @__PURE__ */ (0, Q.jsxs)(De, {
					"aria-label": X("follow:sourceList.tableLabel"),
					sortDescriptor: Qe[0] ? {
						column: Qe[0].id,
						direction: Qe[0].desc ? "descending" : "ascending"
					} : void 0,
					onSortChange: (e) => lt.setSorting([{
						id: String(e.column),
						desc: e.direction === "descending"
					}]),
					children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [lt.getHeaderGroups()[0].headers.map((e) => {
						let n = e.column.id in d, r = _t(e.column.columnDef.header, e.getContext());
						return /* @__PURE__ */ (0, Q.jsx)(t, {
							id: e.id,
							allowsSorting: n,
							isRowHeader: e.column.id === "source",
							...nt.columnProps(e.id),
							children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [e.id === "select" ? r : n ? /* @__PURE__ */ (0, Q.jsxs)("span", {
								className: "flex items-center gap-0.5",
								children: [he.header(e.id, Nr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)("span", {
									"data-sort-indicator": !0,
									"data-direction": t || void 0,
									children: /* @__PURE__ */ (0, Q.jsx)(p, {})
								})]
							}) : he.header(e.id, Nr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)(ke, {
								preferences: nt,
								id: e.id
							})] })
						}, e.id);
					}), /* @__PURE__ */ (0, Q.jsx)(t, {
						id: "remaining-space",
						"aria-label": X("follow:shared.rowSpacer"),
						"data-table-space": "",
						width: nt.spaceWidth,
						minWidth: 0
					})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
						renderEmptyState: () => X("follow:sourceList.pageEmpty"),
						children: ut.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
							id: e.id,
							"data-follow-selected": e.getIsSelected() || void 0,
							"data-work-context-row": e.original.source.id,
							onContextMenu: (t) => Ye.onContextMenu?.(t, e.original.source, String(e.original.source.id)),
							children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: _t(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
						}, e.id))
					})]
				})
			}) : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)("div", {
					className: "px-3 empty:hidden",
					children: /* @__PURE__ */ (0, Q.jsx)(v, {
						filters: he.values,
						columns: Ir,
						onRemove: he.clear,
						valueLabel: (e, t) => t || X("cleanup:shared.none")
					})
				}),
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-follow-groups-head": "",
					className: "flex items-center gap-3 border-y border-separator-border bg-background-secondary-default px-3 py-2.5 min-h-11.25 text-body-medium text-text-tertiary",
					children: [/* @__PURE__ */ (0, Q.jsx)(f, {
						isSelected: pt.all,
						isIndeterminate: pt.some && !pt.all,
						isDisabled: !ft.length,
						onChange: (e) => we(ft, e),
						"aria-label": X("follow:sourceList.selectPage")
					}), /* @__PURE__ */ (0, Q.jsx)("span", { children: X("follow:sourceList.selectPageShort") })]
				}),
				z.length ? null : /* @__PURE__ */ (0, Q.jsx)(te, {
					icon: u,
					title: X("follow:sourceList.pageEmpty"),
					children: null
				}),
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"data-follow-groups": "",
					"data-rectangle-gutter": z.length ? "" : void 0,
					className: "flex flex-col",
					...O,
					children: z.slice(ot.start, ot.end).map(({ key: e, name: t, sources: n }) => /* @__PURE__ */ (0, Q.jsx)(zr, {
						group: n,
						name: t,
						handlers: q,
						selected: y,
						open: !N.has(e),
						onOpen: (t) => {
							let n = new Set(N);
							t ? n.delete(e) : n.add(e), P(n);
						},
						onToggleGroup: (e) => we(n.map((e) => e.id), e),
						onToggle: Se
					}, e))
				})
			] }),
			/* @__PURE__ */ (0, Q.jsx)(b, {
				label: X("follow:followManageNav.list"),
				total: ot.total,
				pagination: {
					pageIndex: ot.page - 1,
					pageSize: _
				},
				scrollTarget: J ? oe : void 0,
				unit: X(J ? "follow:followOverview.sourceUnit" : "follow:sourceList.creatorUnit"),
				pageUnit: X(J ? "follow:followOverview.itemUnit" : "follow:followOverview.creatorUnit"),
				onChange: (e) => {
					e.pageSize === _ ? lt.setPageIndex(e.pageIndex) : lt.setPageSize(e.pageSize);
				}
			}),
			M.new ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-follow-summary": "",
				className: "-mx-6 -mb-5 flex flex-wrap items-center gap-2 border-t border-separator-border rounded-b-2xl bg-card-footer px-6 py-4 max-sm:-mx-4 max-sm:px-4",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: X("follow:sourceList.markSummary", {
							unwatched: Number(M.new) || 0,
							watched: Number(M.seen) || 0,
							saved: Number(M.saved) || 0,
							ignored: Number(M.ignored) || 0
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						onClick: E,
						children: X("follow:sourceList.seeUpdates")
					}),
					["seen", "ignored"].map((e) => {
						let t = ze(e);
						return /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: x,
							...K(Pe.isPending),
							onClick: () => void Jt(t, [Number(M.new) || 0], Fe).catch(Fe.failure),
							children: t.label
						}, e);
					})
				]
			}) : null
		]
	});
}
// src/react/follow-manage/measured-reading.tsx
var Vr = {
	creators: [
		X("follow:followOverview.creators"),
		X("follow:followOverview.creatorUnit"),
		de
	],
	enabled: [
		X("follow:followOverview.enabledSources"),
		"",
		u
	],
	failed: [
		X("follow:followCheck.checkFailed"),
		X("follow:followOverview.sourceUnit"),
		B
	],
	updates: [
		X("follow:followOverview.unwatchedUpdates"),
		X("follow:followOverview.itemUnit"),
		Dn
	],
	subscriptions: [
		X("follow:feedSources.footerLabel"),
		X("follow:followOverview.actressUnit"),
		Ct
	],
	releases: [
		X("follow:followOverview.unwatchedReleases"),
		X("follow:followOverview.itemUnit"),
		Pe
	]
}, Hr = (e) => `<span class="skeleton skeleton-text" style="width:${e}"></span>`;
function Ur({ field: e, figure: t, total: n, failed: r = !1, accent: i, href: a, onOpen: o }) {
	let [s, c, l] = Vr[e];
	if (t === void 0 && !r) return /* @__PURE__ */ (0, Q.jsx)("div", {
		"data-measured-reading": e,
		role: "status",
		"aria-busy": "true",
		"aria-label": X("follow:followOverview.loading", { term: s }),
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: rn(s, Hr, !1, !1) }
		})
	});
	let u = t === void 0 ? X("follow:shared.notFound") : e === "enabled" ? `${t.toLocaleString()} / ${(n ?? 0).toLocaleString()}` : `${t.toLocaleString()} ${c}`, d = /* @__PURE__ */ (0, Q.jsx)(In, {
		label: s,
		icon: l,
		accent: i,
		figure: u
	});
	return a ? /* @__PURE__ */ (0, Q.jsx)("a", {
		href: a,
		"data-measured-reading": e,
		"data-stat-host": "",
		className: nn(),
		children: d
	}) : o ? /* @__PURE__ */ (0, Q.jsx)(Te, {
		onPress: o,
		attrs: { "data-measured-reading": e },
		children: d
	}) : /* @__PURE__ */ (0, Q.jsx)("div", {
		"data-measured-reading": e,
		children: d
	});
}
// src/react/follow-manage/follow-manage-page.tsx
var Wr = (e) => M.some(([t]) => t === e);
function Gr(e) {
	let { route: t, savePreference: n, toast: r, openFollow: i, readOnly: a, readOnlyMessage: o, writerUrl: s } = e, [d, f] = (0, Z.useState)(Wr(e.tab) ? e.tab : "list"), [p, m] = (0, Z.useState)(Math.max(1, Math.floor(e.page) || 1)), [h, g] = (0, Z.useState)(() => Ut(e.sort, e.dir).sort), [_, v] = (0, Z.useState)(() => Ut(e.sort, e.dir).dir), [y, b] = (0, Z.useState)(St(e.layout) ? e.layout : "default"), [ee, x] = (0, Z.useState)(jt(e.pageSize)), [S, C] = (0, Z.useState)(/* @__PURE__ */ new Set()), [ne, T] = (0, Z.useState)(/* @__PURE__ */ new Set()), ie = hn(() => {
		C(/* @__PURE__ */ new Set()), T(/* @__PURE__ */ new Set());
	});
	(0, Z.useEffect)(() => {
		(S.size || ne.size) && ot();
	}, [S, ne]);
	let E = gn({
		queryKey: j,
		queryFn: ({ signal: e }) => mt(e)
	}), D = gn({
		queryKey: A,
		queryFn: ({ signal: e }) => ft(e)
	}), O = gn({
		queryKey: re,
		queryFn: ({ signal: e }) => pt(e)
	}), k = E.data || { sources: [] }, ae = D.data || {
		root: "",
		providers: []
	}, N = k.sources;
	(0, Z.useEffect)(() => {
		C((e) => {
			let t = Et(e, N);
			return t.size === e.size ? e : t;
		});
	}, [N]);
	let P = (e) => {
		let n = e.sort ?? h, r = e.dir ?? _;
		t({
			tab: e.tab ?? d,
			page: e.page ?? p,
			sort: n === "checked" ? "" : n,
			dir: r === V[n] ? "" : r
		});
	}, oe = bt(N), se = N.filter(xt).length, F = N.filter((e) => e.enabled).length, ce = (ae.providers || []).filter((e) => e.requirement === "required" && !nt(e)).length, le = new Set((O.data?.sources || []).map((e) => e.entity_id ?? `source-${e.id}`)).size, ue = !(!E.data || !O.data || N.length || le), I = (e) => {
		d !== "list" && (f("list"), P({ tab: "list" })), requestAnimationFrame(() => {
			let t = document.getElementById(e);
			if (!t) return;
			let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			t.scrollIntoView({
				behavior: n ? "auto" : "smooth",
				block: "start"
			}), t.focus({ preventScroll: !0 });
		});
	};
	return /* @__PURE__ */ (0, Q.jsxs)(On, { children: [
		a ? /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: "warning",
			title: X("follow:followManagePage.readOnly"),
			extra: s ? /* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-2-regular",
				children: /* @__PURE__ */ (0, Q.jsx)(w, {
					href: s,
					children: X("follow:followManagePage.goToPrimary")
				})
			}) : void 0,
			children: o
		}) : null,
		/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: _e,
			"aria-label": X("follow:followManagePage.overview"),
			children: [
				/* @__PURE__ */ (0, Q.jsx)(Ur, {
					field: "creators",
					accent: 0,
					figure: E.data ? oe.length : void 0,
					failed: E.isError,
					onOpen: () => I("follow-source-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ur, {
					field: "enabled",
					accent: 1,
					figure: E.data ? F : void 0,
					total: N.length,
					failed: E.isError,
					onOpen: () => I("follow-source-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ur, {
					field: "failed",
					accent: 3,
					figure: E.data ? se : void 0,
					failed: E.isError,
					onOpen: () => I("follow-source-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ur, {
					field: "updates",
					accent: 2,
					figure: E.data ? k.counts?.new || 0 : void 0,
					failed: E.isError,
					href: "/follow"
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ur, {
					field: "subscriptions",
					accent: 4,
					figure: O.data ? le : void 0,
					failed: O.isError,
					onOpen: () => I("follow-feed-list")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ur, {
					field: "releases",
					accent: 0,
					figure: O.data ? O.data.unread || 0 : void 0,
					failed: O.isError,
					href: "/jav"
				})
			]
		}),
		/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex flex-col gap-6",
			children: [
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"data-section-nav": !0,
					children: /* @__PURE__ */ (0, Q.jsx)(we, {
						group: "follow",
						label: X("follow:followManagePage.sectionTabs"),
						value: d,
						panelPrefix: "follow",
						sectionItems: !0,
						tabs: M.map(([e, t]) => ({
							value: e,
							label: t
						})),
						className: "",
						itemClassName: "cursor-pointer whitespace-nowrap",
						onChange: (e) => {
							C(/* @__PURE__ */ new Set()), T(/* @__PURE__ */ new Set()), f(e), P({ tab: e });
						}
					})
				}),
				d === "list" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-list",
					"aria-labelledby": "follow-tab-list",
					className: "flex flex-col gap-4",
					children: [
						ue ? /* @__PURE__ */ (0, Q.jsx)(te, {
							icon: u,
							title: X("follow:sourceList.empty"),
							actions: a ? void 0 : /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								size: "small",
								onClick: () => {
									f("add"), P({ tab: "add" });
								},
								children: X("follow:followFeed.addFollow")
							}),
							children: X("follow:followManagePage.emptyBody")
						}) : null,
						!ue && (le > 0 || O.isError) ? /* @__PURE__ */ (0, Q.jsx)("div", {
							id: "follow-feed-list",
							tabIndex: -1,
							className: "scroll-mt-20 outline-none",
							children: /* @__PURE__ */ (0, Q.jsx)(Or, {
								readOnly: a,
								toast: r,
								selection: {
									ids: ne,
									onChange: T,
									onActivate: () => C(/* @__PURE__ */ new Set())
								}
							})
						}) : null,
						/* @__PURE__ */ (0, Q.jsx)("div", {
							id: "follow-source-list",
							tabIndex: -1,
							className: "scroll-mt-20 outline-none",
							children: E.data ? N.length > 0 && /* @__PURE__ */ (0, Q.jsx)(Br, {
								data: k,
								sort: h,
								dir: _,
								page: p,
								layout: y,
								pageSize: ee,
								selected: S,
								selecting: ie,
								readOnly: a,
								toast: r,
								openFollow: i,
								onSort: (e, t) => {
									g(e), v(t), m(1), P({
										sort: e,
										dir: t,
										page: 1
									});
								},
								onPage: (e) => {
									m(e), P({ page: e });
								},
								onSelected: (e) => {
									C(e), T(/* @__PURE__ */ new Set());
								},
								onLayout: (e, t) => {
									b(e), n({ layout: e }), t !== p && (m(t), P({ page: t }));
								},
								onPageSize: (e) => {
									x(e), m(1), n({ pageSize: e }), P({ page: 1 });
								}
							}) : E.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
								tone: "error",
								title: X("follow:followManagePage.listFailed"),
								action: /* @__PURE__ */ (0, Q.jsx)(c, {
									variant: "secondary",
									size: "small",
									onClick: () => void E.refetch(),
									children: X("catalog:shared.retryNow")
								}),
								children: Y(E.error)
							}) : /* @__PURE__ */ (0, Q.jsx)("div", {
								role: "status",
								"aria-label": X("follow:followManagePage.listLoading"),
								"data-skeleton": "",
								children: /* @__PURE__ */ (0, Q.jsx)("div", {
									"aria-hidden": "true",
									inert: !0,
									dangerouslySetInnerHTML: { __html: yt({
										followLayout: y,
										followSort: h,
										followDir: _,
										followPageSize: ee
									}) }
								})
							})
						})
					]
				}) : null,
				d === "add" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-add",
					"aria-labelledby": "follow-tab-add",
					className: "flex flex-col gap-8",
					children: [
						D.data && E.data ? /* @__PURE__ */ (0, Q.jsx)(Zn, {
							data: k,
							credentials: ae,
							readOnly: a,
							toast: r
						}) : D.isError || E.isError ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [D.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
							tone: "error",
							title: X("follow:followManagePage.credentialsFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void D.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: Y(D.error)
						}) : null, E.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
							tone: "error",
							title: X("follow:followManagePage.listFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void E.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: Y(E.error)
						}) : null] }) : /* @__PURE__ */ (0, Q.jsx)("div", {
							role: "status",
							"aria-label": X("follow:followManagePage.credentialsLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-32 rounded-lg"
						}),
						/* @__PURE__ */ (0, Q.jsx)(ar, {
							readOnly: a,
							toast: r,
							initialName: new URLSearchParams(location.search).get("performer") || "",
							onAdded: () => {
								O.refetch(), f("list"), P({ tab: "list" });
							}
						}),
						E.data ? /* @__PURE__ */ (0, Q.jsx)(vr, {
							groups: k.author_aliases || [],
							readOnly: a,
							toast: r,
							suggestions: k.alias_suggestions || [],
							sources: k.sources
						}) : null
					]
				}) : null
			]
		}),
		/* @__PURE__ */ (0, Q.jsx)("div", { children: /* @__PURE__ */ (0, Q.jsx)(l, {
			variant: "secondary",
			href: "/settings/subscriptions",
			children: ce ? X("follow:followManagePage.feedSettingsPending", { count: ce }) : X("follow:followManagePage.feedSettings")
		}) })
	] });
}
export { Gr as FollowManagePage };

//# debugId=e0ead6a3-d002-4cc1-9a03-bb03657b45f5