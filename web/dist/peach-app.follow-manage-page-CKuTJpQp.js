(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "8ad7874d-daa1-4d24-9cb0-685f458ebea8", e._sentryDebugIdIdentifier = "sentry-dbid-8ad7874d-daa1-4d24-9cb0-685f458ebea8");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, $l as o, ActionSpinner as s, Button as c, ButtonLink as l, Bx as u, COLUMN_SORT as d, Checkbox as f, ChevronSortDown as p, Chip as m, CollapseChevron as h, CollapseRegion as g, ColumnFilterAvatar as _, ColumnFilterChips as v, Ct as y, DataTableFooter as b, DataTableFrame as x, DataTableSort as S, DeleteIcon as C, EmptyFocusButton as w, EmptyState as ee, ErrorText as te, ExternalLink as T, FEEDS_KEY as ne, FEED_SOURCE_CARD as E, FEED_SOURCE_COLUMNS as re, FEED_SOURCE_COLUMN_LABELS as D, FEED_SOURCE_FOOTER as O, FEED_SOURCE_TABLE as k, FOLLOW_CHECK_KEY as A, FOLLOW_CHECK_TASK as ie, FOLLOW_CREDENTIALS_KEY$1 as j, FOLLOW_MANAGE_KEY as M, FOLLOW_MANAGE_NAV as N, FOLLOW_RESOLVE_KEY as P, FieldLabel as F, FollowSearch as ae, Gg as oe, Help as I, IndexSearch as se, Input as ce, LAYOUTS as le, LEGACY_AVATAR_IMG as L, LinkButton as ue, ModalFrame as de, ModalHeader as fe, Note as R, OV as pe, P7 as z, QueryErrorNote as me, SORT_DEFAULT_DIR as he, SORT_OPTIONS as ge, STAT_STRIP_SIX as B, Select as _e, SelectItem as ve, SelectItemsIcon as V, SelectionDock as ye, SelectionPopover as be, SiteIcon as H, SiteLabel as xe, SortDirectionIcon as U, SortableBoardTabs as W, Switch as Se, Table as Ce, TableColumnControls as we, TableColumnResizer as Te, TableSelectionHeader as Ee, TableToolbar as De, TaskProgress as Oe, Un as ke, Wt as G, Xf as Ae, __toESM as je, activityKind as Me, addAlias as Ne, addSource as Pe, apiGet as Fe, authorGroups as Ie, authorName as Le, avatarInner as Re, busyProps as K, cardClass as ze, checkEvidenceGap as Be, checkFailures as Ve, checkFeeds as He, checkReceipt as Ue, checkSummary as We, checkedText as Ge, clickedBlank as Ke, codedText as qe, columnOrderingFeature as Je, columnVisibilityFeature as Ye, confirmModal as Xe, createColumnHelper as Ze, createPaginatedRowModel as Qe, createSortedRowModel as q, credentialDone as $e, dZ as et, dropSources as tt, du as nt, enterPageSelection as rt, errorHeadline as it, errorMessage as J, exitPageSelection as at, feedIntervalText as ot, feedSourcesSkeleton as st, fetchCheckJob as ct, fetchCredentials as Y, fetchFeeds as lt, fetchFollow as ut, fetchResolveJob as dt, fetchSuggestions as ft, flexRender as pt, followFeedPages as mt, followListSurfaceSkeleton as ht, groupByAuthor as gt, isBroken as _t, isLayout as vt, jobText as yt, joinList as bt, keepSelected as xt, localTime as St, lookupFeedActor as Ct, mapLimit as wt, markAllPending as Tt, pageSizeOf as Et, pageWindow as Dt, patchSource as Ot, queryClient as kt, quoted as At, radioGroupKeys as jt, radioKey as Mt, reloadFollowManage as Nt, removeAlias as Pt, removeFeed as Ft, removeSource as It, renameAliasGroup as Lt, require_jsx_runtime as Rt, require_react as zt, resolveFollowSort as Bt, rowPaginationFeature as Vt, rowSelectionFeature as Ht, rowSelectionOperation as Ut, rowSortingFeature as Wt, runBulkAction as Gt, selectionState as Kt, serverLabel as qt, setFeedEnabled as Jt, setSourceEnabled as Yt, sortLabel as Xt, startCheck as Zt, startResolve as Qt, statusText as $t, suggestFeedActors as en, t as X, tableFeatures as tn, tableRows as nn, th as rn, toggleGroup as an, unmarkItems as on, useAction as sn, useBackgroundJob as cn, useMutation as ln, usePageSelection as un, useQuery as dn, useRectangleSelection as fn, useRememberedPageSize as pn, useRememberedPagination as mn, useRowWorkContext as hn, useTable as gn, useTableFilters as _n, useTablePreferences as vn, useTableSelection as yn, useWorkContextMenu as bn, utcDate as xn } from "./peach-app.js";
import { Page as Sn } from "./peach-app.page-QAncjzM1.js";
import { AuthorAvatar as Cn, ErrorLine as wn, FeedPageAlias as Tn, SourceIcon as En, SourceLink as Dn, StatusBadge as On } from "./peach-app.source-view-CqeSCcU2.js";
// src/react/follow-manage/search-results.tsx
var Z = /* @__PURE__ */ je(zt(), 1), Q = Rt(), kn = tn({ rowSelectionFeature: Ht }), An = Ze(), jn = An.columns([
	An.display({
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
	An.display({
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
	An.display({
		id: "provider",
		header: () => X("follow:searchResults.source"),
		cell: ({ row: { original: e } }) => /* @__PURE__ */ (0, Q.jsxs)("span", {
			className: "inline-flex items-center gap-1.5 whitespace-nowrap",
			children: [e.provider === "javdb" || e.provider === "dmm" ? /* @__PURE__ */ (0, Q.jsx)(H, { site: e.provider }) : /* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider }), e.providerLabel]
		})
	}),
	An.display({
		id: "address",
		header: () => X("follow:searchResults.address"),
		cell: ({ row: { original: { url: e } } }) => /* @__PURE__ */ (0, Q.jsx)(ue, {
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
function Mn({ label: a, items: o, onPick: s }) {
	let [c, l] = (0, Z.useState)(""), u = c.trim().normalize("NFKC").toLocaleLowerCase(), d = u ? o.filter((e) => [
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
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": "",
		children: [/* @__PURE__ */ (0, Q.jsx)(De, {
			responsive: !0,
			label: X("shell:dataTable.toolbar", { label: a }),
			heading: a,
			search: /* @__PURE__ */ (0, Q.jsx)(se, {
				fullWidth: !0,
				label: X("shell:dataTable.searchIn", { label: a }),
				value: c,
				onQuery: l
			}),
			children: null
		}), /* @__PURE__ */ (0, Q.jsx)(x, {
			follow: !0,
			onRowClick: s ? (e) => p.getRow(e).toggleSelected() : void 0,
			onRectangle: s && m ? (e, t) => p.setRowSelection({
				...t ? f : {},
				...Object.fromEntries(e.map((e) => [e, !0]))
			}) : void 0,
			children: /* @__PURE__ */ (0, Q.jsxs)(Ce, {
				"aria-label": a,
				className: "min-w-144 table-fixed",
				children: [/* @__PURE__ */ (0, Q.jsx)(i, { children: p.getHeaderGroups()[0].headers.filter((e) => s || e.id !== "select").map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
					id: e.id,
					isRowHeader: e.id === "name",
					className: e.id === "select" ? "w-12" : e.id === "provider" ? "w-36" : e.id === "address" ? "w-52" : void 0,
					children: e.id === "select" ? /* @__PURE__ */ (0, Q.jsx)(Ee, {
						table: p,
						label: X("shell:dataTable.selectAll", { label: a }),
						disabled: !m
					}) : /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "text-body-2-medium",
						children: pt(e.column.columnDef.header, e.getContext())
					})
				}, e.id)) }), /* @__PURE__ */ (0, Q.jsx)(e, {
					renderEmptyState: () => X("shell:dataTable.noMatch"),
					children: p.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsx)(n, {
						id: e.id,
						"data-board-selected": e.getIsSelected() || void 0,
						"data-rectangle-disabled": !e.getCanSelect() || void 0,
						children: e.getAllCells().filter((e) => s || e.column.id !== "select").map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: pt(e.column.columnDef.cell, e.getContext()) }, e.id))
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/follow-manage/add-source.tsx
var Nn = X("follow:addCreatorSource.placeholder"), Pn = X("follow:addCreatorSource.title"), Fn = X("follow:addCreatorSource.searchingByName"), In = X("follow:addCreatorSource.recognizing"), Ln = X("follow:addCreatorSource.noSourceFound"), Rn = "/settings/subscriptions", zn = (e, t) => `${e}:${t.url}`;
async function Bn(e, t) {
	let { groups: n } = await ft(e, t);
	return n.flatMap((e) => e.items.map((t) => ({
		value: t.value,
		matched: qt(t.matched_code ?? "", t.matched || ""),
		n: t.n,
		group: qt(e.label_code ?? "", e.label),
		portrait: e.kind === "tag" ? void 0 : { source_avatar_url: t.avatar_url ?? void 0 }
	})));
}
function Vn({ credentials: e, hidden: t, onHidden: n }) {
	let r = (e.providers || []).filter((e) => e.followable), i = r.filter((e) => !t.has(e.provider)).length, a = i === r.length ? X("follow:addCreatorSource.allSources") : X("follow:addCreatorSource.shownSources", {
		shown: i,
		count: r.length
	});
	return /* @__PURE__ */ (0, Q.jsx)(be, {
		label: X("follow:addCreatorSource.sourceFilter"),
		triggerLabel: a,
		leadingIcon: o,
		empty: X("follow:addCreatorSource.noSources"),
		items: r.map((e) => ({
			id: e.provider,
			selected: !t.has(e.provider),
			label: /* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider }), e.provider_label]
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
				href: Rn
			}
		]
	});
}
function Hn({ row: e, at: t, hidden: n, unpicked: r, onPick: i }) {
	if (e.kind === "error") return /* @__PURE__ */ (0, Q.jsx)(R, {
		tone: "error",
		title: e.line,
		children: yt(e, "error") || X("follow:addCreatorSource.searchFailed")
	});
	let a = (e.candidates || []).filter((e) => !n.has(e.provider)), o = (e.external_searches || []).filter((e) => !n.has(e.provider)), s = Object.entries(e.failures || {}), c = s.filter(([e]) => !n.has(e) && !o.some((t) => t.provider === e)), l = e.candidates?.length || e.external_searches?.length || s.length, u = (t, n) => qt(e.failure_codes?.[t]?.code ?? "", n, e.failure_codes?.[t]?.params);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, Q.jsx)("b", {
				hidden: a.length > 0,
				className: "text-body-medium text-text-primary",
				children: e.line
			}),
			a.length ? /* @__PURE__ */ (0, Q.jsx)(Mn, {
				label: e.line,
				items: a.map((e) => {
					let n = zn(t, e);
					return {
						id: n,
						name: qe(e, "label"),
						provider: e.provider,
						providerLabel: e.provider_label,
						url: e.url,
						avatar: e.avatar_url,
						selectable: !e.known,
						picked: !e.known && !r.has(n),
						details: e.known ? X("follow:addCreatorSource.alreadyFollowing") : qe(e, "evidence")
					};
				}),
				onPick: i
			}) : null,
			!a.length && !o.length && !c.length ? /* @__PURE__ */ (0, Q.jsx)(I, { children: l ? X("follow:searchResults.hiddenByFilter") : Ln }) : null,
			o.map((t) => {
				let n = e.failures?.[t.provider];
				return /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, Q.jsx)(I, { children: n ? u(t.provider, n) : qe(t, "evidence") }), /* @__PURE__ */ (0, Q.jsx)(T, {
						href: t.url,
						children: X("follow:shared.labeled", {
							label: qe(t, "label"),
							value: t.query
						})
					})]
				}, t.url);
			}),
			c.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(I, { children: X("follow:shared.labeled", {
				label: e,
				value: u(e, t)
			}) }, e))
		]
	});
}
function Un({ data: e, credentials: t, readOnly: n, toast: r }) {
	let [i, a] = (0, Z.useState)(""), [o, s] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(/* @__PURE__ */ new Set()), [d, f] = (0, Z.useState)(/* @__PURE__ */ new Set()), [p, m] = (0, Z.useState)(""), [h, g] = (0, Z.useState)(0), { job: _, running: v, outcome: y, start: b, dismiss: x } = cn({
		queryKey: P,
		queryFn: ({ signal: e }) => dt(e),
		start: (e) => Qt([e]),
		onStarted: () => f(/* @__PURE__ */ new Set()),
		onError: (e) => m(J(e)),
		onFinish: (e) => {
			e.status === "failed" && m(yt(e, "error") || X("follow:addCreatorSource.searchFailed"));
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
					let e = await Pe(r.candidate);
					n.push(e.source);
				} catch (e) {
					t.push(X("follow:shared.labeled", {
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
			Nt(), e.failures.length ? m(bt(e.failures)) : (m(""), x(), r(X("follow:addCreatorSource.sourcesAdded", { count: e.sources.length })));
		},
		onError: (e) => m(J(e))
	}), te = e.suggestions || [], T = !o.includes("/");
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": Pn,
		className: ze({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: Pn
			}),
			/* @__PURE__ */ (0, Q.jsx)(ae, {
				label: X("follow:addCreatorSource.inputLabel"),
				placeholder: Nn,
				suggestionsLabel: X("follow:addCreatorSource.suggestions"),
				value: i,
				setValue: a,
				search: S,
				kind: "creator",
				suggest: Bn,
				readOnly: n,
				busy: v || b.isPending,
				actions: /* @__PURE__ */ (0, Q.jsx)(Vn, {
					credentials: t,
					hidden: l,
					onHidden: u
				})
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [v || b.isPending ? /* @__PURE__ */ (0, Q.jsx)(Oe, {
					embedded: !0,
					kind: Me("follow-resolve"),
					label: yt(_) || (_?.total ? X("follow:addCreatorSource.searchProgress", {
						checked: _.checked || 0,
						count: _.total
					}) : T ? Fn : In),
					value: _?.checked,
					total: _?.total
				}) : null, p ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "error",
					title: X("follow:addJavFeed.notCompleted"),
					children: p
				}) : null]
			}),
			C.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:addCreatorSource.results") }),
					C.map((e, t) => /* @__PURE__ */ (0, Q.jsx)(Hn, {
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
								onClick: () => x(),
								children: X("follow:shared.close")
							}),
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								size: "small",
								disabled: n || !w.length,
								...K(ee.isPending),
								onClick: () => ee.mutate(w),
								children: X("follow:addCreatorSource.addSelected", { count: w.length })
							}),
							ee.isPending ? /* @__PURE__ */ (0, Q.jsx)("span", {
								role: "status",
								className: "text-body-2-regular text-text-secondary",
								children: X("follow:addCreatorSource.addingProgress", {
									added: h,
									count: w.length
								})
							}) : null
						]
					})
				]
			}) : null,
			te.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-2-regular text-text-secondary",
					children: X("follow:addCreatorSource.suggested")
				}), te.map((e) => /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: n,
					title: e.origin ? X("follow:addCreatorSource.historyVisitsFrom", {
						count: e.visits,
						origin: e.origin
					}) : X("follow:addCreatorSource.historyVisits", { count: e.visits }),
					onClick: () => S(e.name),
					children: e.name
				}, e.name))]
			}) : null
		]
	});
}
// src/react/follow-manage/add-feed.tsx
var Wn = X("follow:addJavFeed.placeholder"), Gn = X("follow:addJavFeed.title");
function Kn(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let { owner: e } of t) e && n.set(e.id, e.name);
	if (n.size > 1) return {
		text: X("follow:addJavFeed.cardsSplitAcrossPeople", { names: bt([...n.values()]) }),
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
async function qn(e, t) {
	let n = new URLSearchParams({
		q: e,
		kind: "performer",
		limit: "8"
	}), { groups: r } = await Fe(`/api/suggest?${n}`, t);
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
async function Jn(e, t) {
	let { items: n } = await en(e, t);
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
function Yn({ name: e, names: t, record: n, subscription: r }) {
	let i = t.filter((t) => t !== e), a = X(r === "enabled" ? "follow:addJavFeed.sourceSubscribed" : r === "paused" ? "follow:shared.paused" : "follow:addJavFeed.sourceNotSubscribed");
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-wrap items-center gap-x-2 gap-y-1",
		children: [
			i.length ? /* @__PURE__ */ (0, Q.jsx)(Tn, { name: bt(i) }) : null,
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
			details: /* @__PURE__ */ (0, Q.jsx)(Yn, {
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
			details: /* @__PURE__ */ (0, Q.jsx)(Yn, {
				name: n.name,
				names: e.names,
				subscription: e.subscription
			})
		});
	}
	return [...i, ...a];
}
function Zn({ readOnly: e, toast: t, onAdded: n, initialName: r = "" }) {
	let [i, a] = (0, Z.useState)(r), [o, l] = (0, Z.useState)(null), [u, d] = (0, Z.useState)(/* @__PURE__ */ new Set()), f = sn(), p = (0, Z.useRef)(null), m = (0, Z.useRef)(""), h = (e) => {
		l(null), d(/* @__PURE__ */ new Set()), f.run("lookup", (t) => Ct(e, t), (e) => {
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
		f.run("follow", (t) => mt(o.q, e, r, o.dmm_selection, t), (e) => {
			t(e.created ? X("follow:addJavFeed.createdAndSubscribed", { name: e.entity_name }) : X("follow:addJavFeed.subscribed", { name: e.entity_name })), a(""), g(), n();
		});
	}, v = o ? Xn(o, u) : [], y = v.filter((e) => e.selectable && e.picked), b = o && y.length ? Kn(o, y) : null, x = v.some((e) => e.selectable), S = f.busy === "follow";
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: "add-jav-subscription",
		ref: p,
		"aria-label": Gn,
		className: ze({
			padding: "none",
			className: "flex scroll-mt-24 flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-copy-key": "follow.addJavFeed.title",
					children: Gn
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)(ae, {
				label: X("follow:addJavFeed.actressName"),
				placeholder: Wn,
				suggestionsLabel: X("follow:addJavFeed.suggestions"),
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
			f.busy === "lookup" ? /* @__PURE__ */ (0, Q.jsx)(I, {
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
						children: qt(o.unavailable_code ?? "", o.unavailable, o.unavailable_params)
					}) : null,
					o.dmm_unavailable ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "warning",
						title: X("follow:addJavFeed.dmmSearchFailed"),
						children: qt(o.dmm_unavailable.error_code ?? "", o.dmm_unavailable.error, o.dmm_unavailable.error_params)
					}) : null,
					v.length ? /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: /* @__PURE__ */ (0, Q.jsx)(Mn, {
						label: X("follow:addJavFeed.searchResults"),
						items: S ? v.map((e) => ({
							...e,
							selectable: !1
						})) : v,
						onPick: (e, t) => d((n) => {
							let r = new Set(n);
							return t ? r.add(e) : r.delete(e), r;
						})
					}) }) : !o.unavailable && !o.dmm_unavailable ? /* @__PURE__ */ (0, Q.jsx)(I, { children: X("follow:addJavFeed.noMatch") }) : null,
					x ? /* @__PURE__ */ (0, Q.jsx)(I, {
						role: "status",
						children: b?.text ?? X("follow:addJavFeed.pickCardsHint")
					}) : null,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: S,
							onClick: g,
							children: X("follow:shared.close")
						}), x ? /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "primary",
							size: "small",
							disabled: e || !b || b.blocked,
							leadingIcon: S ? s : void 0,
							...K(S),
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
function Qn({ group: e, close: t, receipt: n }) {
	return /* @__PURE__ */ (0, Q.jsx)(de, {
		isOpen: !!e,
		onOpenChange: (e) => {
			e || t();
		},
		width: "form",
		label: X("follow:creatorAliases.rename"),
		children: e ? /* @__PURE__ */ (0, Q.jsx)($n, {
			group: e,
			close: t,
			receipt: n
		}, e.canonical_key) : null
	});
}
function $n({ group: e, close: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.canonical_name), a = sn();
	return /* @__PURE__ */ (0, Q.jsxs)("form", {
		onSubmit: (i) => {
			i.preventDefault(), r.trim() && r.trim() !== e.canonical_name && a.run("rename", (t) => Lt(e.canonical_key, r.trim(), t), () => {
				Nt(), n(X("follow:creatorAliases.renamed", { name: r.trim() })), t();
			});
		},
		className: "flex min-h-0 flex-col",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(fe, {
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
					/* @__PURE__ */ (0, Q.jsx)(ce, {
						"aria-label": X("follow:creatorAliases.displayName"),
						autoFocus: !0,
						value: r,
						onChange: i
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:creatorAliases.chooseExisting") }), /* @__PURE__ */ (0, Q.jsx)("div", {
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
var er = (e) => X("follow:creatorAliases.removeBody", { alias: e }), tr = tn({
	rowSelectionFeature: Ht,
	rowSortingFeature: Wt,
	rowPaginationFeature: Vt,
	columnVisibilityFeature: Ye,
	columnOrderingFeature: Je,
	sortedRowModel: q(),
	paginatedRowModel: Qe()
}), nr = tr, rr = {
	id: "select",
	label: X("follow:shared.select"),
	width: 48,
	min: 48,
	max: 48,
	required: !0
}, ir = {
	id: "canonical",
	label: X("follow:creatorAliases.displayName"),
	width: 280,
	min: 240,
	required: !0,
	flex: !0
}, ar = [
	rr,
	ir,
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
], or = [
	rr,
	ir,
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
], sr = (e) => e.alias;
function cr(e, t, n) {
	let r = n ? `name:${n}` : "", i = r && e.find((e) => e.author_key === r) || e.find((e) => e.author_name === t || e.entity_name === t);
	return i ? e.filter((e) => e.author_key === i.author_key) : [];
}
function lr({ sources: e, name: t, canonicalKey: n }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, Q.jsx)(Cn, {
			group: cr(e, t, n),
			name: t
		}), /* @__PURE__ */ (0, Q.jsx)("b", {
			className: "text-body-medium",
			children: t
		})]
	});
}
function ur({ groups: a, suggestions: o, sources: s = [], readOnly: l, toast: u }) {
	let d = vn("alias-suggestions", ar), m = vn("alias-saved", or), [h, g] = (0, Z.useState)(null), [_, v] = (0, Z.useState)({}), [T, ne] = (0, Z.useState)({}), E = un(() => {
		v({}), ne({});
	});
	(0, Z.useEffect)(() => {
		(Object.values(_).some(Boolean) || Object.values(T).some(Boolean)) && rt();
	}, [_, T]);
	let re = yn(() => v({})), D = yn(() => ne({})), [O, k] = (0, Z.useState)([]), [A, ie] = (0, Z.useState)([]), [j, M] = mn("alias-suggestions"), [N, P] = mn("alias-saved"), ae = (0, Z.useRef)(null), oe = (0, Z.useRef)(null), [I, le] = (0, Z.useState)(""), [L, ue] = (0, Z.useState)(""), de = I.trim().toLocaleLowerCase(), fe = L.trim().toLocaleLowerCase(), R = _n(de ? o.filter((e) => [e.canonical, e.alias].some((e) => e.toLocaleLowerCase().includes(de))) : o, {
		canonical: {
			values: (e) => e.canonical,
			option: (e) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
				group: cr(s, e),
				name: e,
				small: !0
			}) })
		},
		alias: {
			values: (e) => e.alias,
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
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
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
				group: cr(s, e, t?.canonical_key),
				name: e,
				small: !0
			}) })
		},
		aliases: {
			values: (e) => e.aliases.map((e) => e.name),
			option: (e, t) => ({ leading: () => /* @__PURE__ */ (0, Q.jsx)(Cn, {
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
	}, [ge, B] = (0, Z.useState)(""), [_e, ve] = (0, Z.useState)(""), [V, be] = (0, Z.useState)(""), H = ln({
		mutationFn: async (e) => {
			let t = 0;
			for (let n of e) {
				try {
					await Ne(n.canonical, n.alias);
				} catch (n) {
					throw t && Nt(), Error(X("follow:creatorAliases.mergePartialError", {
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
		mutationFn: (e) => Ne(e.canonical, e.alias),
		onSuccess: () => {
			B(""), ve(""), be(""), Nt(), u(X("follow:creatorAliases.saved"));
		},
		onError: (e) => B(J(e))
	}), U = ln({
		mutationFn: async (e) => {
			let t = typeof e == "string" ? [e] : e, n = 0;
			try {
				for (let e of t) await Pt(e), n += 1;
			} catch (e) {
				throw Error(X("follow:creatorAliases.removePartialError", {
					error: J(e),
					removed: n,
					count: t.length - n
				}));
			} finally {
				Nt();
			}
		},
		onSuccess: (e, t) => {
			B(""), ne({}), typeof t == "string" && u(X("follow:creatorAliases.removed"));
		},
		onError: (e) => B(J(e))
	}), W = {
		receipt: u,
		failure: (e) => B(J(e))
	}, Se = (e, t) => ({
		key: e ? "merge-all" : "merge",
		reversal: "undo",
		label: X(e ? "follow:creatorAliases.mergeAllCount" : "follow:creatorAliases.mergeSelectedCount", { count: t }),
		confirm: (t) => ({
			title: X(e ? "follow:creatorAliases.mergeAllTitle" : "follow:creatorAliases.mergeSelectedTitle"),
			body: X("follow:creatorAliases.mergeBody", {
				count: t.length,
				pairs: bt(t.map((e) => X("follow:creatorAliases.mergePair", {
					alias: At(e.alias),
					canonical: At(e.canonical)
				})))
			}),
			confirmLabel: X(e ? "follow:creatorAliases.mergeAllConfirm" : "follow:creatorAliases.mergeSelectedConfirm")
		}),
		run: async (e) => {
			let { done: t } = await H.mutateAsync([...e]);
			return async () => {
				for (let n of e.slice(0, t)) await Pt(n.alias);
				await Nt();
			};
		},
		receipt: (e) => X("follow:creatorAliases.merged", { count: e.length })
	}), De = (e, t) => {
		e.length && Gt(Se(t, e.length), e, W).catch(W.failure);
	}, Oe = {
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
			for (let t of e) await Ne(t.canonical, t.name);
			await Nt();
		}),
		receipt: () => X("follow:creatorAliases.removed")
	}, ke = (e) => void Xe({
		title: X("follow:creatorAliases.removeTitle"),
		body: er(e),
		confirmLabel: X("follow:creatorAliases.removeTitle"),
		onConfirm: () => U.mutateAsync(e)
	}), G = (0, Z.useRef)({
		sources: s,
		readOnly: l,
		merging: H.isPending,
		removing: U.isPending,
		merge: De,
		remove: ke,
		rename: g
	});
	G.current = {
		sources: s,
		readOnly: l,
		merging: H.isPending,
		removing: U.isPending,
		merge: De,
		remove: ke,
		rename: g
	};
	let je = (0, Z.useMemo)(() => {
		let e = Ze();
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(Ee, {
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
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(lr, {
					sources: G.current.sources,
					name: e.getValue()
				})
			}),
			e.accessor("alias", {
				header: X("follow:creatorAliases.platformAlias"),
				cell: (e) => e.getValue()
			}),
			e.accessor((e) => qt(e.evidence_code ?? "", e.evidence, e.evidence_params), {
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
					disabled: G.current.readOnly,
					...K(G.current.merging),
					onClick: () => G.current.merge([e.row.original], !1),
					children: X("follow:shared.merge")
				})
			})
		]);
	}, []), Me = (0, Z.useMemo)(() => {
		let e = Ze();
		return e.columns([
			e.display({
				id: "select",
				header: ({ table: e }) => /* @__PURE__ */ (0, Q.jsx)(Ee, {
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
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(lr, {
					sources: G.current.sources,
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
							leadingIcon: z,
							"aria-label": X("follow:creatorAliases.removeAliasNamed", { name: e.name }),
							disabled: G.current.readOnly,
							...K(G.current.removing),
							onClick: () => G.current.remove(e.name)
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
					disabled: G.current.readOnly,
					"aria-label": X("follow:creatorAliases.renameRowLabel", { name: e.original.canonical_name }),
					onClick: () => G.current.rename(e.original),
					children: X("follow:creatorAliases.rename")
				})
			})
		]);
	}, []), Pe = gn({
		features: tr,
		data: R.items,
		columns: je,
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
		let t = Pe.getRow(sr(e));
		return [Ut(t.getIsSelected(), () => t.toggleSelected()), {
			id: "merge",
			label: X("follow:shared.merge"),
			icon: rn,
			disabled: l || H.isPending,
			run: () => De([e], !1)
		}];
	}), Be = hn((e) => a.find((t) => t.canonical_key === e), (e) => {
		let t = Fe.getRow(e.canonical_key), n = e.aliases.map((t) => ({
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
			Ut(t.getIsSelected(), () => t.toggleSelected()),
			{
				id: "remove",
				label: X("follow:creatorAliases.removeRowAliases", { count: n.length }),
				icon: C,
				danger: !0,
				disabled: l || U.isPending || !n.length,
				run: async () => {
					await Gt(Oe, n, W);
				}
			}
		];
	}), Ve = K(H.isPending);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: ze({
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
				children: [/* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:creatorAliases.addManually") }), /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(ce, {
							"aria-label": X("follow:creatorAliases.displayName"),
							placeholder: X("follow:creatorAliases.displayNamePlaceholder"),
							value: _e,
							onChange: ve,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Q.jsx)(ce, {
							"aria-label": X("follow:creatorAliases.platformAlias"),
							placeholder: X("follow:creatorAliases.platformAlias"),
							value: V,
							onChange: be,
							isDisabled: l,
							className: "w-56"
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "primary",
							disabled: l || !_e.trim() || !V.trim(),
							...K(xe.isPending),
							onClick: () => xe.mutate({
								canonical: _e.trim(),
								alias: V.trim()
							}),
							children: X("follow:creatorAliases.saveAlias")
						})
					]
				})]
			}),
			ge ? /* @__PURE__ */ (0, Q.jsx)(te, { children: ge }) : null,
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
								children: [/* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:creatorAliases.pending") }), /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: X("follow:creatorAliases.groupCount", { count: R.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Q.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Q.jsx)(se, {
									fullWidth: !0,
									label: X("shell:dataTable.searchIn", { label: X("follow:creatorAliases.pendingTable") }),
									value: I,
									onQuery: (e) => {
										le(e), M((e) => ({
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
										disabled: l || !R.items.length,
										...Ve,
										onClick: () => De(R.items, !0),
										children: X("follow:creatorAliases.mergeAllCount", { count: R.items.length })
									}),
									/* @__PURE__ */ (0, Q.jsx)(S, {
										label: X("follow:creatorAliases.pendingTable"),
										sorting: O,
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
											k(e), M((e) => ({
												...e,
												pageIndex: 0
											}));
										}
									}),
									/* @__PURE__ */ (0, Q.jsx)(we, {
										preferences: d,
										label: X("follow:creatorAliases.pendingTable")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(ye, {
						label: X("follow:creatorAliases.pendingBulkActions"),
						visible: Ie.length > 0,
						count: X("follow:creatorAliases.groupsSelected", { count: Ie.length }),
						actions: [{
							action: Se(!1, Ie.length),
							items: Ie,
							host: W,
							disabled: l || H.isPending
						}],
						children: /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: at,
							children: X("follow:shared.clearSelection")
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(x, {
						ref: ae,
						follow: !0,
						preferences: d,
						onRowClick: (e) => Pe.getRow(e)?.toggleSelected(),
						rectangleSelecting: E,
						onRectangle: H.isPending ? void 0 : (e, t) => Pe.setRowSelection({
							...t ? _ : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Q.jsxs)(Ce, {
							"aria-label": X("follow:creatorAliases.pendingTable"),
							sortDescriptor: O[0] ? {
								column: O[0].id,
								direction: O[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => Pe.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [Pe.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [R.header(e.id, String(e.column.columnDef.header)) ?? pt(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(Te, {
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
								children: Pe.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => Re.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: pt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(b, {
						label: X("follow:creatorAliases.pendingTable"),
						unit: X("follow:creatorAliases.groupUnit"),
						total: R.items.length,
						pagination: me,
						onChange: M,
						scrollTarget: ae
					})
				]
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-table-surface": "",
				className: "flex flex-col gap-2",
				onKeyDown: Be.onKeyDown,
				children: [
					Be.menu,
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-responsive-toolbar": "",
						children: [
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-heading": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(F, { children: X("follow:creatorAliases.savedAliases") }), /* @__PURE__ */ (0, Q.jsx)("span", {
									className: "text-body-2-regular text-text-secondary",
									children: X("follow:creatorAliases.groupCount", { count: pe.items.length })
								})]
							}),
							/* @__PURE__ */ (0, Q.jsx)("div", {
								"data-toolbar-search": "",
								children: /* @__PURE__ */ (0, Q.jsx)(se, {
									fullWidth: !0,
									label: X("shell:dataTable.searchIn", { label: X("follow:creatorAliases.saved") }),
									value: L,
									onQuery: (e) => {
										ue(e), P((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								})
							}),
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-toolbar-actions": "",
								children: [/* @__PURE__ */ (0, Q.jsx)(S, {
									label: X("follow:creatorAliases.saved"),
									sorting: A,
									options: [{
										id: "canonical",
										label: X("follow:creatorAliases.displayName")
									}, {
										id: "aliases",
										label: X("follow:creatorAliases.platformAlias")
									}],
									onChange: (e) => {
										ie(e), P((e) => ({
											...e,
											pageIndex: 0
										}));
									}
								}), /* @__PURE__ */ (0, Q.jsx)(we, {
									preferences: m,
									label: X("follow:creatorAliases.saved")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, Q.jsx)(ye, {
						label: X("follow:creatorAliases.savedBulkActions"),
						visible: Le.length > 0,
						count: X("follow:creatorAliases.aliasesSelected", { count: Le.length }),
						actions: [{
							action: {
								...Oe,
								label: X("follow:creatorAliases.removeSelectedCount", { count: Le.length })
							},
							items: Le,
							host: W,
							disabled: l || U.isPending
						}],
						children: /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "ghost",
							size: "small",
							onClick: at,
							children: X("follow:shared.clearSelection")
						})
					}),
					a.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(x, {
						ref: oe,
						follow: !0,
						preferences: m,
						onRowClick: (e) => Fe.getRow(e)?.toggleSelected(),
						rectangleSelecting: E,
						onRectangle: U.isPending ? void 0 : (e, t) => Fe.setRowSelection({
							...t ? T : {},
							...Object.fromEntries(e.map((e) => [e, !0]))
						}),
						children: /* @__PURE__ */ (0, Q.jsxs)(Ce, {
							"aria-label": X("follow:creatorAliases.saved"),
							sortDescriptor: A[0] ? {
								column: A[0].id,
								direction: A[0].desc ? "descending" : "ascending"
							} : void 0,
							onSortChange: (e) => Fe.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
							children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [Fe.getHeaderGroups()[0].headers.map((e) => /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "canonical",
								allowsSorting: e.column.getCanSort(),
								...m.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [pe.header(e.id, String(e.column.columnDef.header)) ?? pt(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(Te, {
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
								children: Fe.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
									id: e.id,
									"data-board-selected": e.getIsSelected() || void 0,
									"data-work-context-row": e.id,
									onContextMenu: (t) => Be.onContextMenu?.(t, e.original, e.id),
									children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: pt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
								}, e.id))
							})]
						})
					}), /* @__PURE__ */ (0, Q.jsx)(b, {
						label: X("follow:creatorAliases.saved"),
						unit: X("follow:creatorAliases.groupUnit"),
						total: pe.items.length,
						pagination: he,
						onChange: P,
						scrollTarget: oe
					})] }) : /* @__PURE__ */ (0, Q.jsx)(ee, {
						size: "compact",
						icon: Ae,
						title: X("follow:creatorAliases.emptyTitle"),
						actions: l ? void 0 : /* @__PURE__ */ (0, Q.jsx)(w, {
							target: `input[aria-label="${X("follow:creatorAliases.displayName")}"]`,
							children: X("follow:creatorAliases.addAlias")
						}),
						children: X("follow:creatorAliases.emptyBody")
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(Qn, {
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
	columnVisibilityFeature: Ye,
	columnOrderingFeature: Je,
	sortedRowModel: q(),
	paginatedRowModel: Qe()
}), fr = () => kt.invalidateQueries({
	queryKey: ne,
	exact: !0
}), $ = (e) => e.name || e.url, pr = (e) => e.kind.startsWith("javdb") ? "javdb" : e.kind.startsWith("dmm") ? "dmm" : mr(e.url);
function mr(e) {
	try {
		return new URL(e).hostname.replace(/^www\./, "");
	} catch {
		return e;
	}
}
function hr({ source: e }) {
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
function gr({ source: e }) {
	let t = e.entity_id ? {
		id: e.entity_id,
		has_image: !!e.has_image,
		image_version: e.image_version,
		avatar_focus: e.avatar_focus
	} : null;
	return /* @__PURE__ */ (0, Q.jsx)("span", {
		"aria-hidden": !0,
		className: `relative inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-semibold text-text-secondary ${L}`,
		dangerouslySetInnerHTML: { __html: Re($(e), t, null, "performer") }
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
	return Xe({
		title: n ? X("follow:feedSources.removeOne") : X("follow:feedSources.removeMany", { count: e.length }),
		body: n ? X("follow:feedSources.removeOneBody", { name: $(n) }) : X("follow:feedSources.removeManyBody"),
		confirmLabel: X(n ? "follow:feedSources.removeOne" : "follow:feedSources.removeSelected"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: t
	});
}
function br({ readOnly: a, toast: o, selection: s }) {
	let l = dn({
		queryKey: ne,
		queryFn: ({ signal: e }) => lt(e)
	}), u = sn(), d = vn(k, re), m = l.data, h = (0, Z.useMemo)(() => m?.sources ?? [], [m]), [g, v] = (0, Z.useState)(/* @__PURE__ */ new Set()), y = s?.ids ?? g, w = s?.onChange ?? v, [ee, T] = (0, Z.useState)(1), [A, ie] = pn(k), [j, M] = (0, Z.useState)([]), [N, P] = (0, Z.useState)(""), F = (0, Z.useMemo)(() => {
		let e = N.toLocaleLowerCase();
		return e ? h.filter((t) => [
			$(t),
			t.name,
			t.page_name || "",
			t.entity_name || "",
			t.url
		].join(" ").toLocaleLowerCase().includes(e)) : h;
	}, [h, N]), ae = _n(F, {
		name: {
			values: $,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(_, { person: {
				...t,
				id: t.entity_id,
				name: e
			} }) })
		},
		kind: {
			values: (e) => qe(e, "kind_label"),
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(H, { site: pr(t) }) })
		},
		origin: {
			values: (e) => mr(e.url),
			option: (e, t) => ({ leading: /* @__PURE__ */ (0, Q.jsx)(H, { site: t ? pr(t) : e }) })
		},
		status: { values: (e) => e.enabled ? e.last_error ? X("follow:feedSources.fetchFailed") : e.last_fetched_at ? X("follow:shared.ok") : X("follow:feedSources.notChecked") : X("follow:shared.paused") },
		interval: { values: (e) => ot(e.interval_minutes) },
		fetched: {
			range: "timestamp",
			value: (e) => e.last_fetched_at ? xn(e.last_fetched_at).getTime() / 1e3 : null
		},
		fresh: {
			range: "count",
			value: (e) => e.last_new_count
		}
	}, () => T(1)), I = Dt(ae.items.length, A, ee);
	(0, Z.useEffect)(() => {
		T((e) => Math.min(e, I.pages));
	}, [I.pages]), (0, Z.useEffect)(() => {
		w((e) => {
			let t = new Set(h.map((e) => e.id)), n = new Set([...e].filter((e) => t.has(e)));
			return n.size === e.size ? e : n;
		});
	}, [h, w]);
	let ce = ln({
		mutationFn: async (e) => {
			let t = await wt(e.ids, 4, async (t) => {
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
				u.setError(X("follow:feedSources.writeFailed", {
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
		label: X(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: X(e ? "follow:feedSources.enableMany" : "follow:feedSources.pauseMany"),
			body: X(e ? "follow:feedSources.enableManyBody" : "follow:feedSources.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => t.enabled !== e), { results: r } = await ce.mutateAsync({
				ids: n.map((e) => e.id),
				action: e ? "enabled" : "paused"
			}), i = n.filter((e, t) => r[t]?.ok);
			return async () => {
				await wt(i.map((e) => e.id), 4, (t) => Jt(t, !e)), await fr();
			};
		},
		receipt: (t) => X(e ? "follow:feedSources.enabledMany" : "follow:feedSources.pausedMany", { count: t.length })
	}), ue = {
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
			await ce.mutateAsync({
				ids: e.map((e) => e.id),
				action: "remove"
			});
		},
		receipt: (e) => X("follow:feedSources.removedMany", { count: e.length })
	}, de = (0, Z.useMemo)(() => vr(h), [h]), fe = (0, Z.useRef)(null), z = (0, Z.useRef)({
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
		fetch: (e) => void u.run(`check-${e.id}`, (t) => He(t, [e.id]), () => void fr()),
		remove: (e) => void yr([e], async () => {
			await Ft(e.id), o(X("follow:feedSources.removedOne", { name: $(e) })), fr();
		})
	};
	let he = (0, Z.useMemo)(() => {
		let e = Ze(), t = (e) => () => D[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(Ee, {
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
					let t = _r(e.row.original, z.current.shared);
					return /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex items-center gap-2 whitespace-nowrap text-body-medium text-text-primary",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(gr, { source: e.row.original }),
							e.getValue(),
							t ? /* @__PURE__ */ (0, Q.jsx)(Tn, { name: t }) : null
						]
					});
				}
			}),
			e.accessor((e) => qe(e, "kind_label"), {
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
					children: [/* @__PURE__ */ (0, Q.jsx)(xe, {
						site: pr(e.row.original),
						label: mr(e.getValue())
					}), /* @__PURE__ */ (0, Q.jsx)(G, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})]
				})
			}),
			e.accessor((e) => e.last_error ? X("follow:feedSources.fetchFailed") : e.enabled ? X("follow:shared.enabled") : X("follow:shared.paused"), {
				id: "status",
				header: t("status"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(hr, { source: e.row.original })
			}),
			e.accessor((e) => e.interval_minutes, {
				id: "interval",
				header: t("interval"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap",
					children: ot(e.getValue())
				})
			}),
			e.accessor((e) => e.last_fetched_at && Date.parse(e.last_fetched_at) || 0, {
				id: "fetched",
				header: t("fetched"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: e.row.original.last_fetched_at ? St(e.row.original.last_fetched_at) : X("follow:feedSources.neverFetched")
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
						/* @__PURE__ */ (0, Q.jsx)(Se, {
							"aria-label": X("follow:shared.enableNamed", { name: $(e.row.original) }),
							isSelected: e.row.original.enabled,
							isDisabled: z.current.readOnly,
							onChange: (t) => z.current.toggle(e.row.original, t)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: et,
							"aria-label": X("follow:feedSources.fetchNamed", { name: $(e.row.original) }),
							disabled: z.current.readOnly,
							...K(z.current.busy === `check-${e.row.original.id}`),
							onClick: () => z.current.fetch(e.row.original)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: C,
							"aria-label": X("follow:shared.removeNamed", { name: $(e.row.original) }),
							disabled: z.current.readOnly,
							onClick: () => z.current.remove(e.row.original)
						})
					]
				})
			})
		]);
	}, []), ge = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), B = gn({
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
	}), _e = () => void u.run("check", (e) => He(e), () => void fr()), ve = (e) => {
		s?.onActivate(), w((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, be = h.filter((e) => y.has(e.id)), U = h.filter((e) => e.last_error), W = hn((e) => h.find((t) => String(t.id) === e), (e) => {
		let t = [{
			id: "select",
			label: X(y.has(e.id) ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: $(e) }),
			icon: V,
			run: () => ve(e.id)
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
			icon: et,
			disabled: !!u.busy,
			run: () => z.current.fetch(e)
		}, {
			id: "enabled",
			label: X(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
			icon: e.enabled ? pe : oe,
			disabled: !!u.busy,
			run: () => z.current.toggle(e, !e.enabled)
		}, {
			id: "remove",
			label: X("follow:shared.removeNamed", { name: $(e) }),
			icon: C,
			danger: !0,
			run: () => z.current.remove(e)
		}), t;
	});
	return m ? /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "flex flex-col gap-3",
		children: /* @__PURE__ */ (0, Q.jsxs)("section", {
			"data-table-surface": "",
			"aria-label": X("follow:feedSources.listLabel"),
			className: ze({
				padding: "none",
				className: E
			}),
			onKeyDown: W.onKeyDown,
			children: [
				W.menu,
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
							children: /* @__PURE__ */ (0, Q.jsx)(se, {
								fullWidth: !0,
								label: X("follow:feedSources.search"),
								value: N,
								onQuery: (e) => {
									P(e), T(1);
								}
							})
						}),
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-toolbar-actions": "",
							children: [
								/* @__PURE__ */ (0, Q.jsx)(c, {
									onClick: _e,
									disabled: a,
									...K(u.busy === "check"),
									children: X("follow:feedSources.fetchNow")
								}),
								/* @__PURE__ */ (0, Q.jsx)(we, {
									preferences: d,
									label: X("follow:feedSources.title")
								}),
								/* @__PURE__ */ (0, Q.jsx)(S, {
									label: X("follow:feedSources.title"),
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
				U.length || u.error ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [U.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: X("follow:feedSources.failedTitle", { count: U.length }),
						extra: /* @__PURE__ */ (0, Q.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: U.map((e) => /* @__PURE__ */ (0, Q.jsx)("li", {
								className: "min-w-0 truncate",
								title: qe(e, "last_error"),
								children: X("follow:shared.labeled", {
									label: $(e),
									value: it(qe(e, "last_error")) || X("follow:shared.noReason")
								})
							}, e.id))
						}),
						children: X("follow:feedSources.failedBody")
					}) : null, u.error ? /* @__PURE__ */ (0, Q.jsx)(te, { children: u.error }) : null]
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)(ye, {
					visible: be.length > 0,
					label: X("follow:feedSources.bulkActions"),
					count: X("follow:feedSources.selectedCount", { count: be.length }),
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
					children: /* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "ghost",
						size: "small",
						onClick: at,
						children: X("follow:shared.clearSelection")
					})
				}),
				h.length ? /* @__PURE__ */ (0, Q.jsx)(x, {
					ref: fe,
					follow: !0,
					preferences: d,
					onRowClick: (e) => ve(Number(e)),
					rectangleSelecting: y.size > 0,
					onRectangle: ce.isPending ? void 0 : (e, t) => B.setRowSelection({
						...t ? ge : {},
						...Object.fromEntries(e.map((e) => [e, !0]))
					}),
					children: /* @__PURE__ */ (0, Q.jsxs)(Ce, {
						"aria-label": X("follow:feedSources.title"),
						sortDescriptor: j[0] ? {
							column: j[0].id,
							direction: j[0].desc ? "descending" : "ascending"
						} : void 0,
						onSortChange: (e) => B.getColumn(String(e.column))?.toggleSorting(e.direction === "descending"),
						children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [B.getHeaderGroups()[0].headers.map((e) => {
							let n = pt(e.column.columnDef.header, e.getContext());
							return /* @__PURE__ */ (0, Q.jsx)(t, {
								id: e.id,
								isRowHeader: e.column.id === "name",
								allowsSorting: e.column.getCanSort(),
								...d.columnProps(e.id),
								children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
									className: "flex items-center gap-0.5",
									children: [ae.header(e.id, D[e.id] || e.id) ?? n, e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
										"data-sort-indicator": !0,
										"data-direction": t || void 0,
										children: /* @__PURE__ */ (0, Q.jsx)(p, {})
									}) : null]
								}), /* @__PURE__ */ (0, Q.jsx)(Te, {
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
							children: B.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
								id: e.id,
								"data-follow-selected": e.getIsSelected() || void 0,
								"data-work-context-row": e.id,
								onContextMenu: (t) => W.onContextMenu?.(t, e.original, e.id),
								children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: pt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
							}, e.id))
						})]
					})
				}) : null,
				h.length ? /* @__PURE__ */ (0, Q.jsx)(b, {
					label: X("follow:feedSources.footerLabel"),
					total: I.total,
					unit: X("follow:feedSources.unit"),
					pagination: {
						pageIndex: I.page - 1,
						pageSize: A
					},
					scrollTarget: fe,
					onChange: (e) => {
						ie(e.pageSize), T(e.pageIndex + 1);
					}
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)("footer", {
					className: O,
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
	}) : l.error ? /* @__PURE__ */ (0, Q.jsx)(me, {
		titleKey: "follow:feedSources.loadFailed",
		query: l
	}) : /* @__PURE__ */ (0, Q.jsx)("div", {
		role: "status",
		"aria-label": X("follow:feedSources.loading"),
		"data-skeleton": "",
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: st() }
		})
	});
}
// src/react/follow-manage/source-list.tsx
var xr = tn({
	rowPaginationFeature: Vt,
	rowSelectionFeature: Ht,
	rowSortingFeature: Wt,
	columnVisibilityFeature: Ye,
	columnOrderingFeature: Je,
	paginatedRowModel: Qe()
}), Sr = Object.fromEntries(Object.entries(d).map(([e, t]) => [t, e])), Cr = 740;
function wr() {
	let [e, t] = (0, Z.useState)(!1), n = (0, Z.useRef)(null), r = (0, Z.useCallback)((e) => {
		if (n.current?.disconnect(), !e) {
			n.current = null;
			return;
		}
		let r = new ResizeObserver(() => t(e.clientWidth < Cr));
		r.observe(e), n.current = r, t(e.clientWidth < Cr);
	}, []);
	return (0, Z.useEffect)(() => () => n.current?.disconnect(), []), [r, e];
}
var Tr = {
	select: X("follow:shared.select"),
	author: X("follow:shared.creator"),
	source: X("follow:followFeed.filterKindSource"),
	provider: X("follow:shared.site"),
	status: X("follow:shared.status"),
	checked: X("follow:sourceList.colLastChecked"),
	actions: X("follow:shared.actions")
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
		label: X(t ? "follow:shared.clearSelection" : "follow:shared.selectNamed", { name: e.label }),
		icon: V,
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
		icon: et,
		disabled: !e.enabled || r.busy,
		run: () => r.check([e.id])
	}, {
		id: "enabled",
		label: X(e.enabled ? "follow:shared.pause" : "follow:shared.enable"),
		icon: e.enabled ? pe : oe,
		run: () => r.toggle(e, !e.enabled)
	}, {
		id: "remove",
		label: X("follow:sourceList.unfollow"),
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
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-selected": t || void 0,
		"data-follow-source-row": "",
		"data-rectangle-key": e.id,
		className: "flex min-h-16 flex-wrap items-center gap-3 px-2 py-3 last:rounded-b-lg max-sm:gap-x-2",
		onContextMenu: (e) => i.onContextMenu(e, o()),
		onKeyDown: (e) => {
			(e.key === "ContextMenu" || e.shiftKey && e.key === "F10") && i.onKeyDown(e, o());
		},
		onClick: (e) => {
			Ke(e, e.currentTarget) && n(!t);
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
					children: /* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider })
				}), /* @__PURE__ */ (0, Q.jsx)(Dn, { source: e })]
			}),
			/* @__PURE__ */ (0, Q.jsx)(a, { children: e.provider_label }),
			/* @__PURE__ */ (0, Q.jsx)(On, { source: e }),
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
						children: /* @__PURE__ */ (0, Q.jsx)(wn, { text: qe(e, "last_error") })
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("span", {
				"data-follow-source-controls": "",
				className: "flex w-max max-w-full flex-none flex-wrap items-center gap-1.5 max-sm:w-full",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "shrink-0 text-body-2-regular whitespace-nowrap text-text-secondary max-sm:mr-auto max-sm:text-caption-1-regular",
						children: Ge(e)
					}),
					/* @__PURE__ */ (0, Q.jsx)(Se, {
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
							leadingIcon: et,
							"aria-label": X("follow:sourceList.checkNamed", { name: e.label }),
							disabled: !e.enabled || r.readOnly,
							...K(r.busy),
							onClick: () => r.check([e.id])
						}), /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: C,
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
function jr({ group: e, name: t, open: n, selected: r, handlers: i, onOpen: o, onToggleGroup: s, onToggle: l }) {
	let u = e.map((e) => e.id), d = e.filter((e) => e.enabled).map((e) => e.id), f = e.filter(_t).length, p = bt([...new Set(e.map((e) => e.provider_label || e.provider))]), m = `follow-author-${e[0].id}`, _ = Kt(r, u);
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": X("follow:sourceList.groupLabel", { name: t }),
		className: ze({
			variant: "raised",
			padding: "none",
			className: "flex flex-col overflow-hidden p-2"
		}),
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			"data-follow-author-header": !0,
			"data-open": n || void 0,
			className: "flex flex-wrap items-center gap-3 px-2 py-2.5",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(Cn, {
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
						title: p,
						children: [
							e.map((e) => /* @__PURE__ */ (0, Q.jsx)(En, { provider: e.provider }, e.id)),
							/* @__PURE__ */ (0, Q.jsx)(a, { children: X("follow:sourceList.providers", { providers: p }) }),
							f ? /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "ml-1 shrink-0 text-text-error-primary",
								children: X("follow:shared.failedCount", { count: f })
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
						leadingIcon: et,
						"aria-label": X("follow:sourceList.checkGroup", { name: t }),
						disabled: !d.length || i.readOnly,
						...K(i.busy),
						onClick: () => i.check(d)
					}), /* @__PURE__ */ (0, Q.jsxs)("span", {
						className: "flex flex-none items-center gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							leadingIcon: V,
							"aria-label": X(_.all ? "follow:sourceList.deselectGroup" : "follow:sourceList.selectGroup", { name: t }),
							onClick: () => s(!_.all),
							children: _.all ? X("follow:shared.deselectAll") : X("follow:shared.selectAll")
						}), /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							"aria-expanded": n,
							"aria-controls": m,
							leadingIcon: h,
							"aria-label": X(n ? "follow:sourceList.collapseGroup" : "follow:sourceList.expandGroup", { name: t }),
							onClick: () => o(!n),
							children: X(n ? "follow:shared.collapse" : "follow:shared.expand")
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, Q.jsx)(g, {
			id: m,
			open: n,
			"data-source-divider": !0,
			children: e.map((e) => /* @__PURE__ */ (0, Q.jsx)(Ar, {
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
	}), j = o.sources, M = (0, Z.useMemo)(() => o.author_aliases || [], [o.author_aliases]), N = o.counts || {}, [P, F] = (0, Z.useState)(/* @__PURE__ */ new Set()), ae = (0, Z.useRef)(null), [oe, I] = wr(), [ce, L] = (0, Z.useState)(""), ue = (0, Z.useMemo)(() => Ie(j, s, l, M), [
		j,
		s,
		l,
		M
	]), de = (0, Z.useMemo)(() => nn(ue, s, l, M), [
		ue,
		s,
		l,
		M
	]), [fe, pe] = (0, Z.useState)(""), z = (0, Z.useMemo)(() => {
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
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(Cn, {
				group: t.group,
				name: e,
				small: !0
			}) })
		},
		source: {
			values: (e) => e.source.label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(En, { provider: t.source.provider }) })
		},
		provider: {
			values: (e) => e.source.provider_label,
			option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, Q.jsx)(En, { provider: t.source.provider }) })
		},
		status: { values: (e) => $t(e.source) },
		checked: {
			range: Dr,
			value: (e) => e.source.last_checked_at ? xn(e.source.last_checked_at).getTime() / 1e3 : null
		}
	}, () => te(1)), B = (0, Z.useMemo)(() => {
		let e = new Set(me.items.map((e) => e.source.id));
		return ue.flatMap((t) => {
			let n = t.filter((t) => e.has(t.id));
			return n.length ? [{
				key: String(t[0].author_key || t[0].id),
				name: Le(t, M),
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
		},
		onError: (e) => L(J(e))
	}), je = ln({
		mutationFn: (e) => Yt(e.id, e.enabled),
		onSuccess: (e, t) => {
			Ot(t.id, { enabled: t.enabled }), L("");
		},
		onError: (e) => L(J(e))
	}), Ne = (e) => void Xe({
		title: X("follow:sourceList.unfollow"),
		body: X("follow:sourceList.unfollowBody"),
		confirmLabel: X("follow:sourceList.unfollow"),
		danger: !0,
		holdToConfirm: !0,
		onConfirm: () => Ae.mutateAsync(e.id)
	}), Pe = ln({
		mutationFn: async (e) => {
			let t = await wt(e.ids, 4, async (t) => {
				e.action === "remove" ? await It(t) : await Yt(t, e.action === "enabled");
			});
			return {
				...e,
				done: e.ids.filter((e, n) => t[n]?.ok),
				results: t
			};
		},
		onSuccess: (e) => {
			if (e.action === "remove") tt(e.done);
			else for (let t of e.done) Ot(t, { enabled: e.action === "enabled" });
			E(an(y, e.done, !1));
			let t = e.results.filter((e) => !e.ok);
			t.length ? L(X("follow:sourceList.bulkPartialFail", {
				failed: t.length,
				total: e.ids.length,
				error: J(t[0]?.error)
			})) : L("");
		},
		onError: (e) => L(J(e))
	}), Fe = ln({
		mutationFn: Tt,
		onSuccess: (e) => {
			Nt(), e.failed ? L(X("follow:sourceList.bulkMarkFailed", {
				failed: e.failed,
				total: e.total,
				error: J(e.error)
			})) : L("");
		},
		onError: (e) => L(J(e))
	}), Re = {
		receipt: re,
		failure: (e) => L(J(e))
	}, He = (e) => ({
		key: e ? "enable" : "pause",
		label: X(e ? "follow:shared.enable" : "follow:shared.pause"),
		reversal: "undo",
		confirm: (t) => ({
			title: X(e ? "follow:sourceList.enableMany" : "follow:sourceList.pauseMany"),
			body: X(e ? "follow:sourceList.enableManyBody" : "follow:sourceList.pauseManyBody", { count: t.length })
		}),
		run: async (t) => {
			let n = t.filter((t) => j.find((e) => e.id === t)?.enabled !== e), { done: r } = await Pe.mutateAsync({
				ids: n,
				action: e ? "enabled" : "paused"
			});
			return async () => {
				await wt(r, 4, (t) => Yt(t, !e));
				for (let t of r) Ot(t, { enabled: !e });
			};
		},
		receipt: (t) => X(e ? "follow:sourceList.bulkEnabled" : "follow:sourceList.bulkPaused", { count: t.length })
	}), Ke = {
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
			await Pe.mutateAsync({
				ids: [...e],
				action: "remove"
			});
		},
		receipt: (e) => X("follow:sourceList.bulkDeleted", { count: e.length })
	}, Je = (e) => {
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
			run: async () => (t = (await Fe.mutateAsync(e)).marked, async () => {
				await on(t), await Nt();
			}),
			receipt: () => X("follow:sourceList.bulkMarked", { count: t.length })
		};
	}, Ye = (e, t) => je.mutate({
		id: e.id,
		enabled: t
	}), Qe = (0, Z.useRef)({
		check: W,
		toggle: Ye,
		remove: Ne,
		busy: !1,
		readOnly: S
	});
	Qe.current = {
		check: W,
		toggle: Ye,
		remove: Ne,
		busy: be || xe.isPending,
		readOnly: S
	};
	let q = Qe.current, $e = hn((e) => j.find((t) => String(t.id) === e), (e) => kr(e, y.has(e.id), (t) => De(e.id, t), q)), rt = (0, Z.useMemo)(() => {
		let e = Ze(), t = (e) => () => Tr[e] || e;
		return e.columns([
			e.display({
				id: "select",
				header: (e) => /* @__PURE__ */ (0, Q.jsx)(Ee, {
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
					children: [/* @__PURE__ */ (0, Q.jsx)(Cn, {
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
					children: [/* @__PURE__ */ (0, Q.jsx)(Dn, { source: e.row.original.source }), e.row.original.source.last_error ? /* @__PURE__ */ (0, Q.jsx)(wn, { text: qe(e.row.original.source, "last_error") }) : null]
				})
			}),
			e.accessor((e) => e.source.provider_label, {
				id: "provider",
				header: t("provider"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, Q.jsx)(En, { provider: e.row.original.source.provider }), e.row.original.source.provider_label]
				})
			}),
			e.display({
				id: "status",
				header: t("status"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsx)(On, { source: e.row.original.source })
			}),
			e.accessor((e) => e.source.last_checked_at || "", {
				id: "checked",
				header: t("checked"),
				cell: (e) => Ge(e.row.original.source)
			}),
			e.display({
				id: "actions",
				header: t("actions"),
				cell: (e) => /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(Se, {
							"aria-label": X("follow:shared.enableNamed", { name: e.row.original.source.label }),
							isSelected: e.row.original.source.enabled,
							isDisabled: q.readOnly,
							onChange: (t) => Qe.current.toggle(e.row.original.source, t)
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: et,
							"aria-label": X("follow:sourceList.checkNamed", { name: e.row.original.source.label }),
							disabled: !e.row.original.source.enabled || q.readOnly,
							...K(q.busy),
							onClick: () => Qe.current.check([e.row.original.source.id])
						}),
						/* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							iconOnly: !0,
							leadingIcon: C,
							"aria-label": X("follow:shared.removeNamed", { name: e.row.original.source.label }),
							disabled: q.readOnly,
							onClick: () => Qe.current.remove(e.row.original.source)
						})
					]
				})
			})
		]);
	}, [q]), ot = (0, Z.useMemo)(() => {
		let e = Sr[s];
		return e ? [{
			id: e,
			desc: l === "desc"
		}] : [];
	}, [s, l]), st = (0, Z.useMemo)(() => Object.fromEntries([...y].map((e) => [String(e), !0])), [y]), Y = g === "table", lt = vn("follow-sources", Er), ut = Dt(Y ? me.items.length : B.length, _, m), dt = gn({
		features: xr,
		data: me.items,
		columns: rt,
		getRowId: (e) => String(e.source.id),
		state: {
			sorting: ot,
			rowSelection: st,
			pagination: {
				pageIndex: ut.page - 1,
				pageSize: _
			},
			columnOrder: lt.columnOrder,
			columnVisibility: lt.visibility
		},
		onColumnVisibilityChange: lt.change,
		manualSorting: !0,
		enableRowSelection: !0,
		onSortingChange: (e) => {
			let t = (typeof e == "function" ? e(ot) : e)[0];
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
				pageIndex: ut.page - 1,
				pageSize: _
			}, n = typeof e == "function" ? e(t) : e;
			n.pageSize === _ ? n.pageIndex !== t.pageIndex && te(n.pageIndex + 1) : ne(n.pageSize);
		}
	}), ft = dt.getRowModel().rows, mt = Y ? ft.map((e) => e.original.source.id) : B.slice(ut.start, ut.end).flatMap(({ sources: e }) => e.map((e) => e.id)), ht = Kt(y, mt), gt = [...y], _t = Ve(H), vt = j.filter((e) => e.enabled && (e.last_status === "error" || e.last_status === "unauthorized")).map((e) => e.id), bt = Be(H), xt = B.length > 0 && B.every(({ key: e }) => P.has(e));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-table-surface": Y || void 0,
		className: ze({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		onKeyDown: $e.onKeyDown,
		children: [
			$e.menu,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				ref: oe,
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
							children: N.new ? X("follow:sourceList.sourceCountUnseen", {
								count: j.length,
								unseen: Number(N.new) || 0
							}) : X("follow:sourceList.sourceCount", { count: j.length })
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("div", {
						"data-toolbar-search": "",
						children: /* @__PURE__ */ (0, Q.jsx)(se, {
							fullWidth: !0,
							label: X("follow:sourceList.search"),
							value: fe,
							onQuery: (e) => {
								pe(e), te(1);
							}
						})
					}),
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-follow-toolbar-actions": "",
						"data-toolbar-actions": "",
						children: [
							vt.length ? /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								disabled: S,
								...K(q.busy),
								onClick: () => W(vt),
								children: X("follow:sourceList.checkFailed")
							}) : null,
							/* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								leadingIcon: et,
								disabled: S,
								"aria-label": X("follow:sourceList.checkAll"),
								iconOnly: I,
								...K(q.busy),
								onClick: () => W([]),
								children: X("follow:sourceList.checkAll")
							}),
							/* @__PURE__ */ (0, Q.jsxs)("span", {
								"data-follow-toolbar-controls": "",
								className: "contents",
								children: [
									/* @__PURE__ */ (0, Q.jsxs)("span", {
										"data-button-group": !0,
										role: "radiogroup",
										"aria-label": X("follow:sourceList.layout"),
										onKeyDown: jt,
										children: [/* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: ke,
											"aria-label": le[0][1],
											...Mt(!Y),
											onClick: () => T("default")
										}), /* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "ghost",
											iconOnly: !0,
											leadingIcon: nt,
											"aria-label": le[1][1],
											...Mt(Y),
											onClick: () => T("table")
										})]
									}),
									Y ? /* @__PURE__ */ (0, Q.jsx)(we, {
										preferences: lt,
										label: X("follow:sourceList.tableLabel")
									}) : null,
									/* @__PURE__ */ (0, Q.jsxs)("span", {
										className: "flex flex-none items-center gap-2",
										children: [/* @__PURE__ */ (0, Q.jsx)(_e, {
											"aria-label": X("follow:sourceList.sortLabel"),
											prefix: X("follow:shared.sort"),
											selectedKey: s,
											onSelectionChange: (e) => {
												if (e === null) return;
												let t = String(e);
												w(t, he[t]);
											},
											children: ge.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(ve, {
												id: e,
												children: t
											}, e))
										}), /* @__PURE__ */ (0, Q.jsx)(c, {
											variant: "secondary",
											iconOnly: !0,
											leadingIcon: U,
											"data-icon-state": l === "asc" ? "a" : "b",
											"aria-label": Xt(s, l),
											onClick: () => w(s, l === "asc" ? "desc" : "asc")
										})]
									}),
									Y ? null : /* @__PURE__ */ (0, Q.jsx)(c, {
										variant: "secondary",
										iconOnly: I,
										leadingIcon: h,
										"aria-expanded": !xt,
										"aria-label": X(xt ? "follow:shared.expandAll" : "follow:shared.collapseAll"),
										onClick: () => F(xt ? /* @__PURE__ */ new Set() : new Set(B.map(({ key: e }) => e))),
										children: X(xt ? "follow:shared.expandAll" : "follow:shared.collapseAll")
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-3 empty:hidden",
				children: [
					be ? /* @__PURE__ */ (0, Q.jsx)(Oe, {
						embedded: !0,
						kind: V?.older ? Me("feed-scrape") : Me("follow-check"),
						label: yt(V) || (V?.total ? X(V.older ? "follow:sourceList.backfillProgress" : "follow:sourceList.checkProgress", {
							checked: V.checked || 0,
							count: V.total
						}) : X("follow:sourceList.preparingCheck")),
						value: V?.checked,
						total: V?.total
					}) : null,
					ce ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: X("follow:shared.actionFailed"),
						children: ce
					}) : null,
					!be && H?.results?.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "neutral",
						title: X("follow:followFeed.checkResults"),
						children: We(H)
					}) : null,
					_t.length ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "error",
						title: X("follow:sourceList.failedTitle", { count: _t.length }),
						extra: /* @__PURE__ */ (0, Q.jsx)("ul", {
							className: "flex flex-col gap-0.5 text-body-2-regular",
							children: _t.map((e, t) => /* @__PURE__ */ (0, Q.jsx)("li", { children: X("follow:shared.labeled", {
								label: `${e.provider_label || e.provider || ""} ${e.author || e.label || e.ref || ""}`.trim(),
								value: it(e.error || "") || X("follow:shared.noReason")
							}) }, `${e.provider || ""}-${e.ref || t}`))
						}),
						children: X("follow:sourceList.failedBody")
					}) : null,
					bt ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "warning",
						children: X("follow:sourceList.evidenceGap", { error: bt })
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsx)(ye, {
				label: X("follow:sourceList.bulkActions"),
				visible: gt.length > 0,
				count: X("follow:sourceList.selectedCount", { count: gt.length }),
				actions: [
					He(!0),
					He(!1),
					Ke
				].map((e) => ({
					action: e,
					items: gt,
					host: Re,
					disabled: S || Pe.isPending
				})),
				leading: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: S,
					...K(q.busy),
					onClick: () => W(gt),
					children: X("follow:sourceList.checkSelected")
				}),
				children: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "ghost",
					size: "small",
					onClick: at,
					children: X("follow:shared.clearSelection")
				})
			}),
			Y ? /* @__PURE__ */ (0, Q.jsx)(x, {
				ref: ae,
				follow: !0,
				preferences: lt,
				onRowClick: (e) => De(Number(e), !y.has(Number(e))),
				rectangleSelecting: a.selecting,
				onRectangle: O,
				children: /* @__PURE__ */ (0, Q.jsxs)(Ce, {
					"aria-label": X("follow:sourceList.tableLabel"),
					sortDescriptor: ot[0] ? {
						column: ot[0].id,
						direction: ot[0].desc ? "descending" : "ascending"
					} : void 0,
					onSortChange: (e) => dt.setSorting([{
						id: String(e.column),
						desc: e.direction === "descending"
					}]),
					children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [dt.getHeaderGroups()[0].headers.map((e) => {
						let n = e.column.id in d, r = pt(e.column.columnDef.header, e.getContext());
						return /* @__PURE__ */ (0, Q.jsx)(t, {
							id: e.id,
							allowsSorting: n,
							isRowHeader: e.column.id === "source",
							...lt.columnProps(e.id),
							children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [e.id === "select" ? r : n ? /* @__PURE__ */ (0, Q.jsxs)("span", {
								className: "flex items-center gap-0.5",
								children: [me.header(e.id, Tr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)("span", {
									"data-sort-indicator": !0,
									"data-direction": t || void 0,
									children: /* @__PURE__ */ (0, Q.jsx)(p, {})
								})]
							}) : me.header(e.id, Tr[e.id] || e.id) ?? r, /* @__PURE__ */ (0, Q.jsx)(Te, {
								preferences: lt,
								id: e.id
							})] })
						}, e.id);
					}), /* @__PURE__ */ (0, Q.jsx)(t, {
						id: "remaining-space",
						"aria-label": X("follow:shared.rowSpacer"),
						"data-table-space": "",
						width: lt.spaceWidth,
						minWidth: 0
					})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
						renderEmptyState: () => X("follow:sourceList.pageEmpty"),
						children: ft.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
							id: e.id,
							"data-follow-selected": e.getIsSelected() || void 0,
							"data-work-context-row": e.original.source.id,
							onContextMenu: (t) => $e.onContextMenu?.(t, e.original.source, String(e.original.source.id)),
							children: [e.getVisibleCells().map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: pt(e.column.columnDef.cell, e.getContext()) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
						}, e.id))
					})]
				})
			}) : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)(v, {
					filters: me.values,
					columns: Or,
					onRemove: me.clear,
					valueLabel: (e, t) => t || X("cleanup:shared.none")
				}),
				mt.length ? /* @__PURE__ */ (0, Q.jsx)(f, {
					isSelected: ht.all,
					isIndeterminate: ht.some,
					onChange: (e) => G(mt, e),
					"aria-label": X("follow:sourceList.selectPage"),
					children: X("follow:sourceList.selectPageShort")
				}) : null,
				B.length ? null : /* @__PURE__ */ (0, Q.jsx)(ee, {
					icon: u,
					title: X("follow:sourceList.pageEmpty"),
					children: null
				}),
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"data-rectangle-gutter": B.length ? "" : void 0,
					className: "flex flex-col gap-3",
					...k,
					children: B.slice(ut.start, ut.end).map(({ key: e, name: t, sources: n }) => /* @__PURE__ */ (0, Q.jsx)(jr, {
						group: n,
						name: t,
						handlers: q,
						selected: y,
						open: !P.has(e),
						onOpen: (t) => {
							let n = new Set(P);
							t ? n.delete(e) : n.add(e), F(n);
						},
						onToggleGroup: (e) => G(n.map((e) => e.id), e),
						onToggle: De
					}, e))
				})
			] }),
			/* @__PURE__ */ (0, Q.jsx)(b, {
				label: X("follow:followManageNav.list"),
				total: ut.total,
				pagination: {
					pageIndex: ut.page - 1,
					pageSize: _
				},
				scrollTarget: Y ? ae : void 0,
				unit: X(Y ? "follow:followOverview.sourceUnit" : "follow:sourceList.creatorUnit"),
				pageUnit: X(Y ? "follow:followOverview.itemUnit" : "follow:followOverview.creatorUnit"),
				onChange: (e) => {
					e.pageSize === _ ? dt.setPageIndex(e.pageIndex) : dt.setPageSize(e.pageSize);
				}
			}),
			N.new ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-follow-summary": "",
				className: "-mx-6 -mb-5 flex flex-wrap items-center gap-2 border-t border-separator-border rounded-b-2xl bg-card-footer px-6 py-4 max-sm:-mx-4 max-sm:px-4",
				children: [
					/* @__PURE__ */ (0, Q.jsx)("span", {
						className: "mr-auto text-body-2-regular text-text-secondary",
						children: X("follow:sourceList.markSummary", {
							unwatched: Number(N.new) || 0,
							watched: Number(N.seen) || 0,
							saved: Number(N.saved) || 0,
							ignored: Number(N.ignored) || 0
						})
					}),
					/* @__PURE__ */ (0, Q.jsx)(c, {
						variant: "secondary",
						size: "small",
						onClick: D,
						children: X("follow:sourceList.seeUpdates")
					}),
					["seen", "ignored"].map((e) => {
						let t = Je(e);
						return /* @__PURE__ */ (0, Q.jsx)(c, {
							variant: "secondary",
							size: "small",
							disabled: S,
							...K(Fe.isPending),
							onClick: () => void Gt(t, [Number(N.new) || 0], Re).catch(Re.failure),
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
var Ta = 20, Ea = Math.sin(Ta * Math.PI / 180), Da = Math.cos(Ta * Math.PI / 180), Oa = Ea / Da, ka = Da, Aa = `${90 + Ta}deg`, ja = .85, Ma = 12, Na = (e) => (1 - Math.cos(Math.PI * e)) / 2;
function Pa(e) {
	let t = e * xa, n = (t, n) => `color-mix(in srgb, ${$r} ${(n * 100).toFixed(1)}%, transparent) ${(t * e).toFixed(2)}px`, r = [];
	for (let e = 0; e <= Ma; e++) r.push(n(e / Ma * ja, Na(e / Ma)));
	for (let e = 1; e <= Ma; e++) r.push(n(ja + e / Ma * (1 - ja), Na(1 - e / Ma)));
	return {
		width: t / Da,
		image: `repeating-linear-gradient(${Aa}, ${r.join(", ")}, transparent ${t.toFixed(2)}px)`
	};
}
function Fa(e, t, n = wa(e)) {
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
	}, { width: s, image: c } = Pa(Math.min(Math.max(o.width * .4, 80), ba)), l = a - o.left + (i.top - o.top) * Oa, u = n.duration * va / (ya + ba);
	e.style.backgroundImage = c, e.style.backgroundSize = `${s}px 100%`, e.style.backgroundRepeat = "repeat-x", e.animate([{ backgroundPosition: `${-l}px 0` }, { backgroundPosition: `${s - l}px 0` }], {
		duration: s * u,
		iterations: 1 / 0
	}).startTime = 0;
}
function Ia(e) {
	if (ha()) return null;
	let t = wa(e);
	return t.animation !== "shimmer" && t.animation !== "group-shimmer" ? null : t.duration * va / (ya + ba);
}
var La = (e) => e.shadowRoot ?? e.attachShadow({ mode: "open" }), Ra = (e) => e.shadowRoot ? [...e.shadowRoot.children] : [];
function za(e, t) {
	let n = La(e), r = e.getBoundingClientRect(), i = {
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
		r.dataset.motion !== o && (r.dataset.motion = o, Fa(r, i, a));
	}); n.children.length > t.length;) n.lastElementChild.remove();
}
var Ba = 150, Va = 120, Ha = 72, Ua = 3, Wa = 60, Ga = 150, Ka = 400, qa = 1.5, Ja = 1e3, Ya = 1e3, Xa = /* @__PURE__ */ new Set([
	"filter",
	"transform",
	"translate",
	"scale",
	"rotate",
	"clipPath",
	"easing",
	"composite"
]), Za = -1 / 0, Qa = !1;
function $a() {
	if (!(Qa || typeof addEventListener > "u")) {
		Qa = !0;
		for (let e of [
			"wheel",
			"touchmove",
			"keydown"
		]) addEventListener(e, () => Za = performance.now(), {
			passive: !0,
			capture: !0
		});
	}
}
var eo = /* @__PURE__ */ new WeakMap();
function to(e, { served: t, refetch: n }) {
	$a();
	let r = eo.get(e)?.since ?? performance.now();
	eo.set(e, {
		since: t ? -1 / 0 : r,
		refetch: n
	});
}
function no(e) {
	let t = [], n = (e) => {
		for (let r of e.children) {
			let e = [...r.childNodes].some((e) => e.nodeType === Node.TEXT_NODE && e.textContent?.trim());
			!r.firstElementChild || e || r.localName === "svg" ? t.push(r) : n(r);
		}
	};
	return n(e), t;
}
function ro(e, t) {
	for (let n = e; n && n !== t; n = n.parentElement) {
		let e = n.parentElement;
		if (!e) break;
		if ([...e.children].filter((e) => e.localName === n.localName && e.className === n.className).length >= 3) return n;
	}
	return e;
}
var io = (e, t) => {
	let n = t.left + t.width / 2, r = t.top + t.height / 2;
	return n >= e.left && n <= e.right && r >= e.top && r <= e.bottom;
};
function ao(e) {
	let { left: t, top: n, right: r, bottom: i } = e.getBoundingClientRect();
	for (let a of e.querySelectorAll(`:scope > [${Hr}]`)) {
		let e = a.getBoundingClientRect();
		t = Math.min(t, e.left), n = Math.min(n, e.top), r = Math.max(r, e.right), i = Math.max(i, e.bottom);
	}
	return new DOMRect(t, n, r - t, i - n);
}
var oo = (e, t) => Math.min(Math.max(e, 0), t), so = -1 / 0;
function co(e, t, n, r, i) {
	let a = performance.now();
	a - so > Ga && (so = a);
	let o = a - so, s = t.getBoundingClientRect(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = (e) => parseFloat(getComputedStyle(e).fontSize) || 16;
	for (let t of no(e)) {
		let n = ro(t, e), r = c.get(n);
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
		return t === null ? null : oo(t, Ja) + Math.max(r.delay ?? 0, 0);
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
			let t = [...c.values()].find((t) => io(t.rect, e));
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
function lo(e, t) {
	if (!e) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) Xa.has(r) ? n[r] = i : r !== "opacity" && t(r);
	return n;
}
function uo(e, t, n, r = () => {}) {
	let i = eo.get(t);
	eo.delete(t);
	let a = n;
	for (; a.choose;) {
		let { choose: n, ...r } = a;
		a = {
			...r,
			...n({
				content: e,
				reveal: t,
				waited: i ? performance.now() - i.since : 1 / 0,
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
			kind: "wipe",
			wipe: a.wipe,
			start: performance.now() + (a.delay ?? 0),
			duration: o,
			reveal: e,
			enter: s
		};
	} else if (typeof a.order == "function") return co(e, t, a.order, {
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
]), To = (e) => e.replace(/[A-Z]/g, "X").replace(/[a-z]/g, "x").replace(/\d/g, "0");
function Eo(e, t) {
	let n = To(t.data);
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
function Do(e) {
	for (let t of e.querySelectorAll(So)) t.remove();
	for (let t of e.querySelectorAll("*")) if (Co.has(t.localName)) {
		let e = document.createElement("span");
		e.style.cssText = t.getAttribute("style") ?? "", e.style.display ||= "inline-block", t.replaceWith(e);
	} else {
		for (let { name: e, value: n } of [...t.attributes]) {
			let r = e.toLowerCase();
			(r.startsWith("on") || wo.has(r) || r.endsWith("href") && /^\s*javascript:/i.test(n)) && t.removeAttribute(e);
		}
		t.localName === "img" && t.setAttribute("alt", "");
	}
	for (let t of e.querySelectorAll("video source, picture source")) t.remove();
}
function Oo(e, t) {
	let n = e.cloneNode(!0), r = NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, i = document.createTreeWalker(e, r), a = document.createTreeWalker(n, r), o = [], s = [];
	for (; i.nextNode() && a.nextNode();) {
		let e = i.currentNode, n = a.currentNode;
		e.nodeType === Node.TEXT_NODE ? t && o.push([e, n]) : (xo.has(e.localName) || Co.has(e.localName)) && s.push([e, n]);
	}
	for (let [e, t] of s) {
		let n = e.getBoundingClientRect();
		t.style.boxSizing = "border-box", t.style.width = `${n.width}px`, n.width && n.height ? (t.style.maxWidth = "100%", t.style.height = "auto", t.style.aspectRatio = `${n.width} / ${n.height}`) : t.style.height = `${n.height}px`;
	}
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
	let t = 5381;
	for (let n = 0; n < e.length; n++) t = t * 33 ^ e.charCodeAt(n);
	return (t >>> 0).toString(36);
};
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
	} catch {
		return {};
	}
}
function Jo(e) {
	try {
		localStorage.setItem(zo, JSON.stringify({
			v: Bo,
			shapes: e
		}));
	} catch {}
}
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
	for (let n of e.children) if (n.hasAttribute(t)) return n;
	let n = document.createElement("div");
	return n.setAttribute(t, ""), e.append(n), n;
}
var ns = (e) => !!e.firstElementChild || !!e.textContent?.trim(), rs = class {
	constructor(e, t = {}) {
		this.root = e, this.options = t, di(), e[qr] = !0, e.setAttribute(Fr, ""), e.setAttribute("aria-hidden", "true"), e.inert = !0, this.ghost = ts(e, Ir), this.snapshot = ts(e, Lr), this.layer = ts(e, Rr), this.hadContent = ns(this.ghost);
		let n = e.closest(`[${Nr}]`);
		n && to(n, {
			served: Qo.has(e),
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
			let e = ns(this.ghost);
			e !== this.hadContent && (this.hadContent = e, this.choose()), this.measure();
		}));
	};
	choose() {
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
			width: this.root.offsetWidth,
			height: this.root.offsetHeight,
			guessed: !(this.options.exact && this.source === "ghost"),
			images: [...e.querySelectorAll("img")].map((e) => e.getBoundingClientRect().height)
		});
	}
	destroy() {
		cancelAnimationFrame(this.frame), this.mutations.disconnect(), this.resize?.disconnect(), this.root.removeEventListener("load", this.schedule, !0), removeEventListener("resize", this.schedule), fi();
	}
}, is = 250, as = class {
	constructor(e, t = {}) {
		this.element = e, this.options = t, this.key = t.id ?? Mo(e), this.untrack = this.key ? Go(this.key, () => this.save()) : () => {}, (Po || wi(e)) && this.check(), this.save(), this.mutations = new MutationObserver(this.schedule), this.mutations.observe(e, {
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
			r.length ? Io(`unsized:${this.key}`, `${i}'s skeleton had no room for ${r.length === 1 ? "an image" : `${r.length} images`} (${r.slice(0, 3).join(", ")}${r.length > 3 ? ", …" : ""}), so the layout jumped when they loaded. Give each \`width\` and \`height\` attributes, or an \`aspect-ratio\`, so its space is known before it loads.`) : Io(`jump:${this.key}`, o.guessed ? `${i}'s skeleton was ${o.width}\xD7${o.height}px but its content is ${e}\xD7${t}px, so the layout jumped on reveal. ${n ? "Pass `sample` data shaped like the real thing" : "Pass an `id` so its shape is remembered"}, and give images a size.` : `${i}'s skeleton was drawn from the data on screen (${o.width}\xD7${o.height}px), but the new data is ${e}\xD7${t}px, so the layout jumped on reveal. When new data adds to what's shown \u2014 another page of a list \u2014 give the addition a reveal of its own.`);
		});
	}
	destroy() {
		this.save(), clearTimeout(this.timer), this.mutations.disconnect(), this.resize?.disconnect(), this.element.removeEventListener("load", this.schedule, !0), this.untrack();
	}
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
	start: -1 / 0,
	origin: 0,
	speed: 1
};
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
		p.width = Math.ceil(c), p.height = Math.ceil(t.height);
		let m = p.getContext("2d");
		if (!m) return;
		let h = m.createLinearGradient(l - d, u - f, l + d, u + f);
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
			in: "SourceGraphic",
			result: "lit"
		});
		for (let e of [
			"R",
			"G",
			"B"
		]) v.append(Os(`feFunc${e}`, {
			type: "linear",
			slope: 1 - _s,
			intercept: _s
		}));
		let y = Os("feImage", {
			href: p.toDataURL(),
			y: 0,
			width: c / t.width,
			height: 1,
			preserveAspectRatio: "none",
			result: "band"
		});
		_.append(v, y, Os("feComposite", {
			in: "lit",
			in2: "band",
			operator: "in",
			result: "shine"
		}), Os("feComposite", {
			in: "shine",
			in2: "SourceGraphic",
			operator: "over"
		})), Ds().append(_), e.style.filter = `url(#${g})`;
		let b = () => {
			let n = s();
			n - o > a || !e.isConnected ? (e.style.filter.includes(g) && (e.style.filter = ""), _.remove()) : (y.setAttribute("x", ((n - l - u * Oa) / t.width).toFixed(4)), requestAnimationFrame(b));
		};
		b();
	}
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
		...i,
		opacity: r
	}, { opacity: 1 }], {
		duration: n,
		delay: t,
		easing: "ease",
		fill: "backwards"
	}));
}
var Is = (e) => !!e.querySelector(`[${Rr}], [${Ir}], :scope > [${Wr}]`), Ls = (e, t) => Math.abs(e.left - t.left) < 2 && Math.abs(e.top - t.top) < 2 && Math.abs(e.width - t.width) < 2 && Math.abs(e.height - t.height) < 2, Rs = /* @__PURE__ */ new WeakMap();
function zs(e) {
	for (let t of Rs.get(e) ?? []) t.remove();
	Rs.delete(e);
}
function Bs(e, t) {
	let n = cs(e), r = [...t.children].some((t) => t !== e && t.hasAttribute("skullet-pane") && Is(t));
	if (n.length && r) {
		for (let e of n) e.style.opacity = "0";
		queueMicrotask(() => {
			if (!e.isConnected) return;
			let r = t.getBoundingClientRect(), i = [...t.querySelectorAll(`:scope > [${Hr}] [${Rr}]`)].flatMap(Ra), a = Rs.get(t) ?? /* @__PURE__ */ new Set();
			Rs.set(t, a);
			for (let e of n) {
				let n = e.getBoundingClientRect(), o = i.find((e) => Ls(e.getBoundingClientRect(), n)), s = o?.getBoundingClientRect() ?? n, c = document.createElement("div");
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
				}), t.append(c), a.add(c), o && (o.style.visibility = "hidden"), Fa(c), ls(e).then(() => {
					if (a.has(c)) {
						if (a.delete(c), e.style.opacity = "", Fs(e), ha()) return c.remove();
						Ns(c.animate([{ opacity: 1 }, { opacity: 0 }], {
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
function Vs(e, t) {
	return ha() ? Promise.resolve() : Promise.all(no(e).map((e) => {
		let n = t.pieceDelay(e);
		if (n !== null) return Fs(e, n, t.duration, 0, t.enter);
	})).then(Ms);
}
function Hs(e) {
	for (let t of e.querySelectorAll(`:scope > [${Hr}]`)) {
		for (let e of _a(t)) e.finish();
		t.style.opacity = "0";
	}
}
function Us(e) {
	let t = 0;
	for (let n of e.querySelectorAll(`:scope > [${Hr}]`)) if (!Is(n)) {
		t = Math.max(t, parseFloat(getComputedStyle(n).opacity) || 0);
		for (let e of _a(n)) e.finish();
		n.style.opacity = "0";
	}
	return t;
}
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
	let t = e.getBoundingClientRect(), n = e.offsetParent ?? document.documentElement, r = n.getBoundingClientRect();
	return {
		top: t.top - r.top - n.clientTop,
		left: t.left - r.left - n.clientLeft,
		width: t.width,
		height: t.height
	};
}
function Js(e, t = qs(e)) {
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
var Ys = /* @__PURE__ */ new WeakMap();
function Xs(e, t) {
	let n = e.querySelector(`:scope > [${Pr}]:not([${Hr}])`);
	if (!n) return;
	let r = Ys.get(e), i = e.getBoundingClientRect().height;
	r?.animation.cancel();
	let a = e.getBoundingClientRect().height, o = r ? i : a - n.getBoundingClientRect().height + t.height;
	if (Math.abs(o - a) < .5) {
		r && Zs(e, r);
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
	Ys.set(e, u), Ns(l).then(() => {
		Ys.get(e) === u && Zs(e, u);
	});
}
function Zs(e, { overflow: t, boxSizing: n }) {
	Ys.delete(e), Object.assign(e.style, {
		overflow: t,
		boxSizing: n
	});
}
function Qs(e, t) {
	let n = parseFloat(getComputedStyle(e).opacity), r = Number.isNaN(n) ? 1 : n;
	for (let t of _a(e)) t.cancel();
	ic(e), e.style.filter = "";
	let i = e.parentElement;
	i && !Is(e) && zs(i);
	let a = Js(e, t), o = (t, n) => ma() ? Ns(e.animate([{ opacity: r }, { opacity: 0 }], {
		duration: n * r,
		delay: t,
		easing: "ease",
		fill: "forwards"
	})) : (e.style.opacity = "0", Promise.resolve());
	return Promise.resolve().then(() => {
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
			duration: t.duration,
			delay: n,
			easing: "ease",
			fill: "forwards"
		})), i = t.boneDelay(n);
		if (i === null) e.style.opacity = "0";
		else return r(i);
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
	for (let t of [
		"mask-image",
		"-webkit-mask-image",
		"mask-composite",
		"-webkit-mask-composite"
	]) e.style.removeProperty(t);
}
function ac(e, t, n) {
	let r = {
		rect: e.getBoundingClientRect(),
		reveal: t.reveal
	}, { mask: i, out: a } = t.wipe, o = (t) => {
		n ? nc(e, i(t, r)) : a ? nc(e, a(t, r)) : rc(e, i(t, r));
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
			if (e - i > ec && (t.stalled = !0), i = e, t.stalled) return l(a);
			a = Math.min(Math.max(s(), 0), 1), o(a), a < 1 ? r = requestAnimationFrame(c) : l(null);
		}, l = (t = null) => {
			cancelAnimationFrame(r), clearTimeout(u), tc.delete(e), n(t);
		}, u = setTimeout(() => l(null), Math.max(t.start + t.duration - performance.now(), 0) + ec);
		tc.set(e, l), c();
	}).then((t) => {
		if (ic(e), t === null) {
			n || (e.style.opacity = "0");
			return;
		}
		let r = 200 * (1 - t);
		return n ? Fs(e, 0, r, t) : Ns(e.animate([{ opacity: 1 - t }, { opacity: 0 }], {
			duration: r,
			easing: "ease",
			fill: "forwards"
		})).then(() => {
			e.style.opacity = "0";
		});
	}));
}
// node_modules/skullet/dist/react/index.mjs
var oc = Z.createContext({}), sc = Z.createContext(null), cc = () => Z.useContext(oc), lc = () => Z.useContext(sc), uc = () => cc().reveal;
function dc({ children: e, ...t }) {
	let { debug: n, theme: r, mode: i, text: a, nonce: o } = t, s = _i({
		theme: r,
		mode: i,
		text: a
	}), [c] = Z.useState(() => ({ sent: !1 }));
	return Z.useEffect(() => {
		n !== void 0 && Ti(n);
	}, [n]), (0, Q.jsx)(oc.Provider, {
		value: t,
		children: (0, Q.jsxs)(sc.Provider, {
			value: c,
			children: [s && (0, Q.jsx)("style", {
				nonce: o,
				children: s
			}), e]
		})
	});
}
var fc = typeof window > "u" ? Z.useEffect : Z.useLayoutEffect, pc = () => Z.useInsertionEffect(() => (di(), fi), []), mc = Number("19.3.1".split(".")[0]) >= 19, hc = () => {
	let { nonce: e } = cc();
	return mc ? (0, Q.jsx)("style", {
		href: "skullet",
		precedence: "medium",
		nonce: e,
		children: si
	}) : null;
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
			id: t,
			exact: n,
			refetch: r
		});
		return () => e.destroy();
	}, [
		t,
		n,
		r
	]), (0, Q.jsxs)(Q.Fragment, { children: [
		i && (0, Q.jsx)("span", {
			"skullet-status": "",
			children: i
		}),
		(0, Q.jsxs)("div", {
			ref: a,
			[Fr]: "",
			"aria-hidden": !0,
			...gc,
			children: [
				(0, Q.jsx)("div", {
					[Ir]: "",
					children: _c(e)
				}),
				(0, Q.jsx)("div", { [Lr]: "" }),
				(0, Q.jsx)("div", { [Rr]: "" })
			]
		}),
		c && (0, Q.jsx)("script", {
			nonce: o,
			suppressHydrationWarning: !0,
			dangerouslySetInnerHTML: { __html: l }
		})
	] });
}, xc = ({ children: e, id: t, registry: n, enter: r, exiting: i, onExited: a, memory: o, onEntered: s }) => {
	let c = Z.useRef(null), l = uc();
	return fc(() => {
		if (!c.current) return;
		let e = {
			element: c.current,
			memory: null
		};
		return n.set(t, e), Ws(c.current, l, { initial: !r }).then(s), o && (e.memory = new as(c.current, o)), () => {
			e.memory?.destroy(), n.delete(t);
		};
	}, []), fc(() => {
		!i || !c.current || Qs(c.current, n.get(t)?.box).then(a);
	}, [i]), (0, Q.jsx)("div", {
		ref: c,
		[Pr]: "",
		children: e
	});
}, Sc = class extends Z.Component {
	getSnapshotBeforeUpdate(e) {
		for (let t of this.props.exiting) {
			if (e.exiting.includes(t)) continue;
			let n = this.props.registry.get(t);
			n && (n.memory?.save(), n.box = qs(n.element));
		}
		return null;
	}
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function Cc(e) {
	let { id: t, label: n, skeleton: r, empty: i, emptyMessage: a, error: o, className: s, style: c } = e;
	pc();
	let l = typeof e.children == "function" ? e.children : null, u = l ? e.data : void 0, d = l ? e.sample : void 0, f = l ? null : e.children, p = Z.useRef(null);
	fc(() => {
		u != null && (p.current = {
			id: t,
			data: u
		});
	});
	let m = (e) => l ? e == null ? null : l(e) : f, h = !!e.loading || !!l && u == null && !o && !i, g, _, v;
	if (h) {
		let e = p.current, i = u ?? (e && e.id === t ? e.data : null);
		g = "skeleton", _ = r ? (0, Q.jsx)("div", {
			[Wr]: "",
			"aria-hidden": !0,
			children: r
		}) : (0, Q.jsx)(bc, {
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
	let [y, b] = Z.useState({
		id: 0,
		key: g
	}), [x, S] = Z.useState([]), C = Z.useRef(/* @__PURE__ */ new Map()).current, w = Z.useRef(_);
	if (fc(() => {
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
	let ee = Z.useRef(e.onReveal);
	fc(() => {
		ee.current = e.onReveal;
	});
	let te = y.key === "content" && y.from === "skeleton" ? () => ee.current?.() : void 0, T = (e) => S((t) => t.filter((t) => t.id !== e)), ne = [...x.map((e) => (0, Q.jsx)(xc, {
		id: e.id,
		registry: C,
		enter: !1,
		exiting: !0,
		onExited: () => T(e.id),
		children: e.node
	}, e.id)), (0, Q.jsx)(xc, {
		id: y.id,
		registry: C,
		enter: y.id > 0,
		exiting: !1,
		onExited: () => {},
		memory: v,
		onEntered: te,
		children: _
	}, y.id)];
	return (0, Q.jsxs)("div", {
		[Nr]: "",
		"aria-busy": g === "skeleton" || void 0,
		className: s,
		style: c,
		children: [(0, Q.jsx)(hc, {}), (0, Q.jsx)(Sc, {
			exiting: x.map((e) => e.id),
			registry: C,
			children: ne
		})]
	});
}
// src/react/follow-manage/measured-reading.tsx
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
		"data-follow-reading": "",
		className: `flex min-w-0 flex-wrap items-baseline gap-x-1 tabular-nums text-text-primary ${e >= 1e6 ? "text-headline-medium" : e >= 1e5 ? "text-title-3-medium" : "text-title-1-medium"}`,
		children: [/* @__PURE__ */ (0, Q.jsx)("span", { children: e.toLocaleString() }), /* @__PURE__ */ (0, Q.jsx)("small", {
			className: "whitespace-nowrap text-body-2-regular text-text-secondary",
			children: ` ${t}`
		})]
	});
}
function kc({ field: e, figure: t, total: n, failed: r = !1 }) {
	let [i, a] = wc[e], o = (0, Z.useRef)(null);
	return (0, Z.useLayoutEffect)(() => {
		let e = [...o.current.querySelectorAll("[skullet-layer]")].map((e) => e.shadowRoot).filter((e) => !!e);
		if (!e.length) return;
		let t = Dc();
		for (let n of e) n.adoptedStyleSheets = [...n.adoptedStyleSheets, t];
		return () => {
			for (let n of e) n.adoptedStyleSheets = n.adoptedStyleSheets.filter((e) => e !== t);
		};
	}, [t, r]), /* @__PURE__ */ (0, Q.jsxs)("div", {
		ref: o,
		"data-measured-reading": e,
		className: ze({
			padding: "none",
			className: "flex flex-col justify-between gap-3 px-6 py-5 max-sm:gap-2 max-sm:p-4"
		}),
		children: [/* @__PURE__ */ (0, Q.jsx)("span", {
			className: "text-body-medium text-text-secondary",
			children: i
		}), t === void 0 && r ? /* @__PURE__ */ (0, Q.jsx)("b", {
			"data-follow-reading": "",
			className: "text-title-1-medium text-text-primary",
			children: X("follow:shared.notFound")
		}) : /* @__PURE__ */ (0, Q.jsx)(dc, {
			reveal: Tc,
			children: /* @__PURE__ */ (0, Q.jsx)(Cc, {
				id: `peach:follow-reading:v1:${e}`,
				data: t,
				sample: 12345,
				label: X("follow:followOverview.loading", { term: i }),
				children: (t) => /* @__PURE__ */ (0, Q.jsx)(Oc, {
					figure: t,
					unit: e === "enabled" ? `/ ${n ?? 0}` : a
				})
			})
		})]
	});
}
// src/react/follow-manage/follow-manage-page.tsx
var Ac = (e) => N.some(([t]) => t === e);
function jc(e) {
	let { route: t, savePreference: n, toast: r, openFollow: i, readOnly: a, readOnlyMessage: o, writerUrl: s } = e, [d, f] = (0, Z.useState)(Ac(e.tab) ? e.tab : "list"), [p, m] = (0, Z.useState)(Math.max(1, Math.floor(e.page) || 1)), [h, g] = (0, Z.useState)(() => Bt(e.sort, e.dir).sort), [_, v] = (0, Z.useState)(() => Bt(e.sort, e.dir).dir), [y, b] = (0, Z.useState)(vt(e.layout) ? e.layout : "default"), [x, S] = (0, Z.useState)(Et(e.pageSize)), [C, w] = (0, Z.useState)(/* @__PURE__ */ new Set()), [te, E] = (0, Z.useState)(/* @__PURE__ */ new Set()), re = un(() => {
		w(/* @__PURE__ */ new Set()), E(/* @__PURE__ */ new Set());
	});
	(0, Z.useEffect)(() => {
		(C.size || te.size) && rt();
	}, [C, te]);
	let D = dn({
		queryKey: M,
		queryFn: ({ signal: e }) => ut(e)
	}), O = dn({
		queryKey: j,
		queryFn: ({ signal: e }) => Y(e)
	}), k = dn({
		queryKey: ne,
		queryFn: ({ signal: e }) => lt(e)
	}), A = D.data || { sources: [] }, ie = O.data || {
		root: "",
		providers: []
	}, P = A.sources;
	(0, Z.useEffect)(() => {
		w((e) => {
			let t = xt(e, P);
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
	}, ae = gt(P), oe = P.filter(_t).length, I = P.filter((e) => e.enabled).length, se = (ie.providers || []).filter((e) => e.requirement === "required" && !$e(e)).length, ce = new Set((k.data?.sources || []).map((e) => e.entity_id ?? `source-${e.id}`)).size, le = !(!D.data || !k.data || P.length || ce);
	return /* @__PURE__ */ (0, Q.jsxs)(Sn, { children: [
		a ? /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: "warning",
			title: X("follow:followManagePage.readOnly"),
			extra: s ? /* @__PURE__ */ (0, Q.jsx)("p", {
				className: "text-body-2-regular",
				children: /* @__PURE__ */ (0, Q.jsx)(T, {
					href: s,
					children: X("follow:followManagePage.goToPrimary")
				})
			}) : void 0,
			children: o
		}) : null,
		/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: B,
			"aria-label": X("follow:followManagePage.overview"),
			children: [
				/* @__PURE__ */ (0, Q.jsx)(kc, {
					field: "creators",
					figure: D.data ? ae.length : void 0,
					failed: D.isError
				}),
				/* @__PURE__ */ (0, Q.jsx)(kc, {
					field: "enabled",
					figure: D.data ? I : void 0,
					total: P.length,
					failed: D.isError
				}),
				/* @__PURE__ */ (0, Q.jsx)(kc, {
					field: "failed",
					figure: D.data ? oe : void 0,
					failed: D.isError
				}),
				/* @__PURE__ */ (0, Q.jsx)(kc, {
					field: "updates",
					figure: D.data ? A.counts?.new || 0 : void 0,
					failed: D.isError
				}),
				/* @__PURE__ */ (0, Q.jsx)(kc, {
					field: "subscriptions",
					figure: k.data ? ce : void 0,
					failed: k.isError
				}),
				/* @__PURE__ */ (0, Q.jsx)(kc, {
					field: "releases",
					figure: k.data ? k.data.unread || 0 : void 0,
					failed: k.isError
				})
			]
		}),
		/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex flex-col gap-6",
			children: [
				/* @__PURE__ */ (0, Q.jsx)("div", {
					"data-section-nav": !0,
					children: /* @__PURE__ */ (0, Q.jsx)(W, {
						group: "follow",
						label: X("follow:followManagePage.sectionTabs"),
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
				d === "list" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					role: "tabpanel",
					id: "follow-panel-list",
					"aria-labelledby": "follow-tab-list",
					className: "flex flex-col gap-4",
					children: [
						le ? /* @__PURE__ */ (0, Q.jsx)(ee, {
							icon: u,
							title: X("follow:sourceList.empty"),
							actions: a ? void 0 : /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "primary",
								size: "small",
								onClick: () => {
									f("add"), F({ tab: "add" });
								},
								children: X("follow:followFeed.addFollow")
							}),
							children: X("follow:followManagePage.emptyBody")
						}) : null,
						!le && (ce > 0 || k.isError) ? /* @__PURE__ */ (0, Q.jsx)(br, {
							readOnly: a,
							toast: r,
							selection: {
								ids: te,
								onChange: E,
								onActivate: () => w(/* @__PURE__ */ new Set())
							}
						}) : null,
						D.data ? P.length > 0 && /* @__PURE__ */ (0, Q.jsx)(Mr, {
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
						}) : D.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
							tone: "error",
							title: X("follow:followManagePage.listFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void D.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: J(D.error)
						}) : /* @__PURE__ */ (0, Q.jsx)("div", {
							role: "status",
							"aria-label": X("follow:followManagePage.listLoading"),
							"data-skeleton": "",
							children: /* @__PURE__ */ (0, Q.jsx)("div", {
								"aria-hidden": "true",
								inert: !0,
								dangerouslySetInnerHTML: { __html: ht({
									followLayout: y,
									followSort: h,
									followDir: _,
									followPageSize: x
								}) }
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
						O.data && D.data ? /* @__PURE__ */ (0, Q.jsx)(Un, {
							data: A,
							credentials: ie,
							readOnly: a,
							toast: r
						}) : O.isError || D.isError ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [O.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
							tone: "error",
							title: X("follow:followManagePage.credentialsFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void O.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: J(O.error)
						}) : null, D.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
							tone: "error",
							title: X("follow:followManagePage.listFailed"),
							action: /* @__PURE__ */ (0, Q.jsx)(c, {
								variant: "secondary",
								size: "small",
								onClick: () => void D.refetch(),
								children: X("catalog:shared.retryNow")
							}),
							children: J(D.error)
						}) : null] }) : /* @__PURE__ */ (0, Q.jsx)("div", {
							role: "status",
							"aria-label": X("follow:followManagePage.credentialsLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-32 rounded-lg"
						}),
						/* @__PURE__ */ (0, Q.jsx)(Zn, {
							readOnly: a,
							toast: r,
							initialName: new URLSearchParams(location.search).get("performer") || "",
							onAdded: () => {
								k.refetch(), f("list"), F({ tab: "list" });
							}
						}),
						D.data ? /* @__PURE__ */ (0, Q.jsx)(ur, {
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
		/* @__PURE__ */ (0, Q.jsx)("div", { children: /* @__PURE__ */ (0, Q.jsx)(l, {
			variant: "secondary",
			href: "/settings/subscriptions",
			children: se ? X("follow:followManagePage.feedSettingsPending", { count: se }) : X("follow:followManagePage.feedSettings")
		}) })
	] });
}
export { jc as FollowManagePage };

//# debugId=8ad7874d-daa1-4d24-9cb0-685f458ebea8