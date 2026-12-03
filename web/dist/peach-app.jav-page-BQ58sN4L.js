(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "31d6793c-e2e6-484b-87bd-f31b5275ecb2", e._sentryDebugIdIdentifier = "sentry-dbid-31d6793c-e2e6-484b-87bd-f31b5275ecb2");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, $fe21c36db05242bb$export$d7b12c4107be0d61 as o, ActivityMotion as s, ArtSlot as c, Button as l, ButtonLink as u, Bx as d, COVER_STATE_TITLE as f, CastPopover as p, CatalogColumnFilterChips as m, CatalogDisplayControls as h, CatalogPerformerTile as g, CatalogStudioTile as _, Checkbox as v, ChevronSortDown as y, Chip as b, CloudDownloadDialog as x, ColumnFilterAvatar as S, ColumnFilterPopover as C, ColumnFilterStudioAvatar as w, Combo as T, CoverQueue as E, DISCOVERY_METADATA_KEY as D, DISCOVERY_SORTS as ee, DISCOVERY_TABLE_ID as te, DISCOVERY_TABLE_KEYS as O, DOWNLOADS_KEY as k, DOWNLOADS_URL as A, DataTableFooter as j, DataTableFrame as M, DeleteIcon as N, E3 as P, EmptyFocusButton as F, EmptyState as ne, FilterActionButton as re, FilterChoiceList as I, FilterDropdown as ie, FilterGlassRows as ae, FilterIconButton as oe, FilterTagStrip as se, FilterToolbarControls as ce, ImageWithFallback as le, Input as ue, JAV_CATALOG_TIERS as de, JAV_LAYOUTS as fe, JAV_PAGE_BODY as pe, JAV_RECOMMENDATION_GRID as me, JAV_SELECTION_EVENT as he, JAV_TAG_STRIP_SKELETON as ge, JZ as _e, JavSectionSearch as ve, JavTableToolbar as ye, LibraryShortcuts as be, LinkButton as xe, ListCredits as Se, MediaAvatarStack as Ce, MenuDialog as we, Note as Te, ONLINE_SORTS as L, ONLINE_STATUS as Ee, ONLINE_TABLE_ID as R, ONLINE_TABLE_KEYS as z, OpenDetailsIcon as B, PHASES as V, Pagination as De, PerformerCredit as H, QueryErrorNote as Oe, RELEASE_COLUMN_VISIBILITY_KEY as U, RELEASE_COLUMN_WIDTHS_KEY as ke, RELEASE_PAGE_SIZES as Ae, RELEASE_SORTS as je, RELEASE_SORT_COLUMNS as W, SEGMENT as Me, SEGMENTED_TRACK as Ne, ScrapeSourceLabel as Pe, SearchField as Fe, SegmentedRadioGroup as Ie, Segments as Le, Select as G, SelectItem as Re, SelectItemsIcon as ze, SelectionDock as K, Shuffle as Be, SiteLabel as Ve, SortKeys as He, SourceAvatar as Ue, Table as We, TableColumnControls as Ge, TableColumnFilter as Ke, TableColumnRange as qe, TableColumnResizer as Je, TableRangeFields as Ye, TaskProgress as Xe, WANTS_KEY as Ze, WantMagnets as Qe, Wt as q, __toESM as $e, activityKind as et, addWant as tt, apiGet as nt, appSettingsStore as rt, avatarInner as it, busyProps as at, cachedMagnetStates as ot, cardClass as J, cardRatio as st, castPersonName as Y, catalogListSkeletonCellHtml as ct, columnOrderingFeature as lt, columnRangeKinds as ut, columnRangeSummary as dt, columnValueSelected as ft, columnVisibilityFeature as pt, composingKey as mt, controlDiscoveryMetadata as ht, controlReleaseMetadata as gt, coverArrived as _t, coverFetching as vt, coverFetchingHtml as yt, coverReason as bt, coverStateAction as xt, coverUrl as St, createColumnHelper as Ct, discoveryArtwork as wt, discoveryCast as Tt, discoveryColumns as Et, discoveryKey as Dt, discoveryOrder as Ot, discoveryScore as kt, dmmPerformerName as At, entityDisplayName as jt, entityPath as Mt, entityWriting as Nt, errorMessage as Pt, fetchCoverNow as Ft, fetchDiscoveries as It, fetchDiscoveryMetadata as Lt, fetchReleaseColumn as Rt, fetchReleases as zt, fetchWants as Bt, flexRender as Vt, fmtDur as Ht, gridLayout as Ut, hasSelectionModifier as Wt, invalidateWants as Gt, javContentSkeleton as Kt, javFacetTiersHtml as qt, javLayout as Jt, javSubscriptionPath as Yt, javTab as Xt, javTagPlaceholdersHtml as Zt, jobText as Qt, joinList as $t, keepPreviousData as en, lastSearchNote as tn, leadingGraphemes as nn, librarySuggest as rn, logoUrl as an, metadataInterval as on, onlineCatalogCardsHtml as sn, onlineColumns as cn, onlineSorting as ln, onlineStatus as un, openWithCardCover as dn, outsideTableDateBound as fn, pageWindow as pn, performerProfileHref as mn, pv as hn, qE as gn, queryClient as _n, radioGroupKeys as vn, radioKey as yn, readColumnFilters as bn, recommendationScore as xn, relayoutCovers as Sn, releaseColumnSelection as Cn, releaseColumnValues as wn, releaseColumns as Tn, releaseDateQuery as En, releaseFilters as Dn, releaseKey as On, rememberPageSize as kn, rememberedPageSize as An, remoteCoverUrl as jn, removeWants as Mn, require_jsx_runtime as Nn, require_react as Pn, resetWants as Fn, resourceSourceKey as In, restoreWants as Ln, rowSelectionFeature as Rn, rowSortingFeature as zn, searchNote as Bn, selectRange as Vn, selectionSummary as Hn, serverLabelList as Un, setReleaseColumn as Wn, spriteGlyph as Gn, storeJavLayout as Kn, suppressShiftTextSelection as qn, t as X, tableFeatures as Jn, takeJavSelection as Yn, textLang as Xn, tierPlaceholdersHtml as Zn, toggleColumnValue as Qn, useAction as $n, useCatalogView as er, useDatalistSuggest as tr, useDense as nr, useEntityNames as rr, useFilterScope as ir, useHorizontalScroller as ar, useJavAddress as or, useQuery as sr, useQueryClient as cr, useRectangleSelection as lr, useRememberedPagination as ur, useTable as dr, useTablePreferences as fr, useViewGlide as pr, useWorkContextMenu as mr, wantName as hr, wantsInterval as gr, wireHorizontalScroller as _r, withinColumnRange as vr, writeColumnFilters as yr, writeJavQuery as Z, xs as br } from "./peach-app.js";
import { JavBatchResources as xr } from "./peach-app.jav-batch-resources-2d6V89l9.js";
import { ErrorLine as Sr } from "./peach-app.source-view-CqeSCcU2.js";
// src/react/jav/jav-selection.tsx
var Q = /* @__PURE__ */ $e(Pn(), 1), $ = Nn();
function Cr(e) {
	return {
		id: e.id,
		code: e.code,
		title: e.title,
		performers: e.performers,
		performerRefs: e.performer_refs,
		studio: e.studio,
		release_date: e.release_date,
		cover: e.has_cover ? St(e, 2) : e.online_cover_url || (e.cover_url ? jn(e) : void 0)
	};
}
var wr = (0, Q.createContext)(null), Tr = () => (0, Q.useContext)(wr);
function Er(e) {
	let t = Tr();
	return lr(e ? t?.selectRectangle : void 0, { selecting: !!t?.mode });
}
function Dr(e) {
	let t = Tr()?.visible;
	(0, Q.useEffect)(() => {
		t?.(e);
	}, [e, t]);
}
function Or({ children: e, readOnly: t, receipt: n, dock: r = !0 }) {
	let i = nr(), [a, o] = (0, Q.useState)(!1), [s, c] = (0, Q.useState)(/* @__PURE__ */ new Map()), [u, d] = (0, Q.useState)([]), [f, p] = (0, Q.useState)(null), m = (0, Q.useRef)(null), h = (0, Q.useRef)(new URLSearchParams(location.search).get("tab") || ""), g = new Set(s.keys()), _ = Hn(g, u.map((e) => e.code)), v = (0, Q.useCallback)((e) => {
		d((t) => t.length === e.length && t.every((t, n) => t === e[n]) ? t : e), c((t) => {
			let n = e.filter((e) => t.has(e.code) && t.get(e.code) !== e);
			return n.length ? new Map([...t, ...n.map((e) => [e.code, e])]) : t;
		});
	}, []), y = (0, Q.useCallback)(() => {
		o(!1), c(/* @__PURE__ */ new Map()), m.current = null;
	}, []), b = () => c((e) => {
		let t = new Map(e);
		return u.forEach((e) => _.all ? t.delete(e.code) : t.set(e.code, e)), t;
	}), x = (e, t) => {
		if (!a && !e.length) return;
		a || o(!0);
		let n = new Set(e);
		m.current = e.at(-1) ?? null, c((e) => new Map([...t ? e : [], ...u.filter((e) => n.has(e.code)).map((e) => [e.code, e])]));
	};
	(0, Q.useEffect)(() => {
		let e = (e) => {
			let t = e instanceof CustomEvent ? e.detail : void 0;
			t && t.tab !== h.current || (e.preventDefault(), a && !t?.enter ? y() : o(!0));
		};
		return window.addEventListener(he, e), () => window.removeEventListener(he, e);
	}, [a, y]), (0, Q.useEffect)(() => {
		Yn(location.search) && o(!0);
	}, []), (0, Q.useEffect)(() => (a || (c(/* @__PURE__ */ new Map()), m.current = null), document.getElementById("selectMode")?.setAttribute("aria-pressed", String(a)), () => document.getElementById("selectMode")?.setAttribute("aria-pressed", "false")), [a]), (0, Q.useEffect)(() => {
		if (!a) return;
		let e = (e) => {
			e.target.closest("input:not([type=\"checkbox\"],[type=\"radio\"]),textarea,[contenteditable]:not([contenteditable=\"false\"]),dialog,[role=\"dialog\"]") || (e.key === "Escape" && (e.preventDefault(), y()), (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && (e.preventDefault(), c((e) => new Map([...e, ...u.map((e) => [e.code, e])]))));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		a,
		y,
		u
	]);
	let S = (e, t = !1) => {
		o(!0);
		let n = m.current;
		m.current = e.code, c((r) => {
			let i = new Set(r.keys());
			Vn(i, u.map((e) => e.code), n, e.code, t);
			let a = new Map([
				...r,
				...u.map((e) => [e.code, e]),
				[e.code, e]
			]);
			return new Map([...i].map((e) => [e, a.get(e)]));
		});
	}, C = [...s.values()].filter((e) => !e.wanted && !e.asset_id), w = (() => {
		let e = /* @__PURE__ */ new Set(), t = [];
		return {
			key: "want",
			label: X("catalog:javSelection.addToWants"),
			reversal: "undo",
			confirm: (e) => ({
				title: X("catalog:javSelection.addToWants"),
				body: X("catalog:javSelection.wantConfirm", { count: e.length })
			}),
			run: async (n) => {
				try {
					for (let r of n) if (!e.has(r.code)) {
						try {
							let e = await tt({ code: r.code });
							e?.created && t.push(e.want.id);
						} catch (t) {
							throw Error(X("catalog:javSelection.wantPartialFailed", {
								count: e.size,
								code: r.code,
								error: Pt(t)
							}));
						}
						e.add(r.code), c((e) => {
							let t = new Map(e);
							return t.delete(r.code), t;
						});
					}
				} finally {
					Gt();
				}
				return async () => {
					t.length && await Mn(t), await Gt();
				};
			},
			receipt: () => X("catalog:javSelection.wantAdded", { count: e.size })
		};
	})(), T = { receipt: n };
	return /* @__PURE__ */ (0, $.jsxs)(wr.Provider, {
		value: {
			dense: i,
			mode: a,
			selected: g,
			toggle: S,
			visible: v,
			selectPage: b,
			selectRectangle: x,
			close: y,
			all: _.all,
			mixed: _.mixed
		},
		children: [
			/* @__PURE__ */ (0, $.jsx)("div", {
				"data-jav-selection": "",
				"data-select-mode": a ? "" : void 0,
				className: "flex min-w-0 flex-col gap-4",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsxs)(K, {
				visible: r && a,
				count: X("catalog:javSelection.selectedCount", { count: s.size }),
				label: X("catalog:javSelection.dockLabel"),
				actions: [{
					action: w,
					items: C,
					host: T,
					disabled: t
				}],
				leading: /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "secondary",
					disabled: !u.length,
					onClick: b,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `jav.selection.page.${_.all ? "clear" : "all"}`,
						children: _.all ? X("catalog:javSelection.deselectPage") : X("catalog:javSelection.selectPage")
					})
				}),
				children: [/* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "secondary",
					disabled: !s.size,
					onClick: () => p([...s.values()].map(Cr)),
					children: X("catalog:shared.searchTorrents")
				}), /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "ghost",
					onClick: y,
					children: X("catalog:javSelection.exit")
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(xr, {
				items: f,
				close: () => p(null),
				readOnly: t,
				receipt: n
			})
		]
	});
}
// src/react/wants/want-list.tsx
var kr = {
	code: X("catalog:wants.originManual"),
	feed: X("catalog:entityHero.subscribeNewReleases"),
	follow: X("catalog:entityHero.following")
}, Ar = [
	["all", X("catalog:shared.all")],
	["available", X("catalog:wants.hasMagnet")],
	["missing", X("catalog:wants.noMagnet")]
], jr = (e) => [
	e.release_date,
	e.studio,
	e.performers,
	kr[e.origin]
].filter(Boolean).join(" · ");
function Mr({ want: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "relative inline-grid w-card-cover shrink-0 aspect-card-cover place-items-center overflow-hidden rounded-2lg bg-media-placeholder max-sm:w-24",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-caption-1-regular text-text-secondary",
			children: X("catalog:shared.noCover")
		}), e.cover ? /* @__PURE__ */ (0, $.jsx)(le, {
			src: e.cover,
			alt: "",
			loading: "lazy",
			referrerPolicy: e.remote_cover ? "no-referrer" : void 0,
			className: "absolute inset-0 size-full object-cover"
		}) : null]
	});
}
function Nr({ want: e, readOnly: t, busy: n, onReset: r, onRemove: i, onCloudDownload: a, downloads: o, provider: s, toast: c, picked: d }) {
	let f = mr(), [p, m] = (0, Q.useState)([]), h = e.link || (!p.length && e.code ? `https://javdb.com/search?q=${encodeURIComponent(e.code)}&f=all` : ""), g = h && URL.canParse(h) ? new URL(h).hostname.replace(/^www\./, "") : "", _ = In(e.follow_provider || g.split(".")[0] || ""), y = _ === "javdb" ? "JavDB" : _ === "javbus" ? "JavBus" : g, b = h && g && !p.some((e) => e.source === _) ? [{
		source: _,
		label: y,
		url: h
	}, ...p] : p, x = e.code && e.phase === "searching" ? tn(e) : Bn(e), S = b.map((e) => ({
		id: `source:${e.source}`,
		label: e.label,
		icon: q,
		run: () => {
			window.open(e.url, "_blank", "noopener,noreferrer");
		}
	}));
	(e.phase === "searching" || e.phase === "given_up") && S.push({
		id: "resource",
		label: X("catalog:shared.searchTorrents"),
		icon: hn,
		run: a
	}), e.phase === "given_up" && S.push({
		id: "reset",
		label: X("catalog:wants.searchAgain"),
		icon: _e,
		disabled: t || !!n,
		run: r
	}), d && S.push({
		id: "select",
		label: X(d.on ? "catalog:mediaActions.deselect" : "catalog:mediaActions.select"),
		icon: ze,
		run: () => d.toggle(!d.on)
	}), S.push({
		id: "remove",
		label: X("catalog:shared.remove"),
		icon: N,
		danger: !0,
		disabled: t || !!n,
		run: i
	});
	let C = {
		key: e.id,
		operations: S
	};
	return /* @__PURE__ */ (0, $.jsxs)("li", {
		"data-want-id": e.id,
		"data-rectangle-key": e.id,
		onContextMenu: (e) => f.onContextMenu(e, C),
		onKeyDown: (e) => f.onKeyDown(e, C),
		className: J({ className: "flex flex-col gap-4 max-sm:p-4" }),
		children: [
			f.menu,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 items-start gap-4 max-sm:gap-3",
				children: [
					d ? /* @__PURE__ */ (0, $.jsx)(v, {
						slot: null,
						className: "mt-1 shrink-0 self-start",
						"aria-label": X("catalog:wants.selectRow", { name: hr(e) }),
						isSelected: d.on,
						onChange: d.toggle
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(Mr, { want: e }),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-1 flex-col gap-1",
						children: [
							/* @__PURE__ */ (0, $.jsxs)("p", {
								className: "flex min-w-0 flex-wrap items-baseline gap-x-2",
								children: [/* @__PURE__ */ (0, $.jsx)("b", {
									className: "min-w-0 text-headline-medium wrap-anywhere text-text-primary",
									children: hr(e)
								}), e.code && e.title ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "min-w-0 truncate text-body-2-regular text-text-secondary",
									children: e.title
								}) : null]
							}),
							jr(e) ? /* @__PURE__ */ (0, $.jsx)("p", {
								className: "text-body-2-regular text-text-secondary",
								children: jr(e)
							}) : null,
							x ? /* @__PURE__ */ (0, $.jsx)("p", {
								"data-want-note": "",
								className: "text-caption-1-regular text-text-secondary",
								children: x
							}) : null,
							e.scrape_error ? /* @__PURE__ */ (0, $.jsx)(Sr, {
								text: e.scrape_error,
								prefix: X("catalog:wants.metadataNotFound"),
								tone: "muted"
							}) : null,
							/* @__PURE__ */ (0, $.jsxs)("div", {
								"data-want-actions": "",
								className: "mt-1 flex flex-wrap items-center gap-2",
								children: [
									b.map((e) => /* @__PURE__ */ (0, $.jsx)(u, {
										"data-button-link": "",
										variant: "secondary",
										size: "small",
										trailingIcon: q,
										href: e.url,
										target: "_blank",
										rel: "noopener noreferrer",
										children: /* @__PURE__ */ (0, $.jsx)(Pe, {
											source: e.source,
											label: e.label
										})
									}, e.source)),
									e.phase === "given_up" ? /* @__PURE__ */ (0, $.jsx)(l, {
										variant: "secondary",
										size: "small",
										disabled: t,
										...at(n === `reset:${e.id}`),
										onClick: r,
										children: X("catalog:wants.searchAgain")
									}) : null,
									e.phase === "searching" || e.phase === "given_up" ? /* @__PURE__ */ (0, $.jsx)(l, {
										variant: "primary",
										size: "small",
										leadingIcon: hn,
										onClick: a,
										children: X("catalog:shared.searchTorrents")
									}) : null,
									/* @__PURE__ */ (0, $.jsx)(l, {
										variant: "secondary",
										size: "small",
										leadingIcon: N,
										disabled: t,
										...at(n === `remove:${e.id}`),
										onClick: i,
										children: X("catalog:shared.remove")
									})
								]
							})
						]
					})
				]
			}),
			e.code && (e.phase === "searching" || e.phase === "given_up") ? /* @__PURE__ */ (0, $.jsx)(Qe, {
				want: e,
				readOnly: t,
				downloads: o,
				provider: s,
				toast: c,
				onSources: m
			}) : null
		]
	});
}
function Pr({ phase: e, label: t, rows: n, row: r, onRectangle: i, selecting: a }) {
	let [s, c] = (0, Q.useState)(1), [u, d] = (0, Q.useState)(20), [f, p] = (0, Q.useState)("all"), m = ot(n), h = (e) => e.has_magnets ?? m.get(e.code || "") ?? !1, g = n.filter(h), _ = e !== "searching" || f === "all" ? n : n.filter((e) => h(e) === (f === "available")), v = lr(_.length ? i : void 0, {
		selecting: a,
		start: "[data-want-items]"
	}), y = pn(_.length, u, s);
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": t,
		"data-want-phase": e,
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsxs)("h3", {
					className: "flex items-baseline gap-2 text-title-2-medium text-text-primary",
					children: [t, /* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-body-2-regular tabular-nums text-text-secondary",
						children: n.length.toLocaleString()
					})]
				}), e === "searching" ? /* @__PURE__ */ (0, $.jsx)(Ie, {
					name: "want-magnet-filter",
					"aria-label": X("catalog:wants.magnetFilter"),
					orientation: "horizontal",
					value: f,
					className: Ne,
					onChange: (e) => {
						p(e), c(1);
					},
					children: Ar.map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)(o, {
						value: e,
						"aria-label": t,
						className: Me,
						children: [t, /* @__PURE__ */ (0, $.jsx)("span", {
							className: "text-caption-1-regular tabular-nums text-text-tertiary",
							children: (e === "all" ? n.length : e === "available" ? g.length : n.length - g.length).toLocaleString()
						})]
					}, e))
				}) : null]
			}),
			_.length ? null : /* @__PURE__ */ (0, $.jsx)(ne, {
				size: "compact",
				icon: gn,
				title: X("catalog:wants.noFilterMatches"),
				actions: /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					onClick: () => {
						p("all"), c(1);
					},
					children: X("catalog:shared.viewAll")
				}),
				children: null
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"data-rectangle-gutter": "",
				...v,
				children: /* @__PURE__ */ (0, $.jsx)("ul", {
					"data-want-items": "",
					className: "flex flex-col gap-4",
					children: _.slice(y.start, y.end).map(r)
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"data-want-pager": "",
				children: /* @__PURE__ */ (0, $.jsx)(j, {
					label: t,
					total: y.total,
					pagination: {
						pageIndex: y.page - 1,
						pageSize: u
					},
					onChange: (e) => {
						d(e.pageSize), c(e.pageIndex + 1);
					},
					unit: X("catalog:wants.itemUnit")
				})
			})
		]
	});
}
function Fr({ readOnly: e, toast: t, query: n = "", clearQuery: r }) {
	let [i, a] = (0, Q.useState)(""), [o, s] = (0, Q.useState)(null), c = $n(), u = sr({
		queryKey: Ze,
		queryFn: ({ signal: e }) => Bt(e),
		staleTime: 3e4,
		refetchInterval: gr
	}), d = () => {
		let n = i.trim();
		n && !e && c.run("add", (e) => tt({ code: n }, e), (e) => {
			t(e.created ? X("catalog:wants.added", { name: hr(e.want) }) : X("catalog:wants.alreadyAdded", { name: hr(e.want) })), a(""), Gt();
		});
	}, f = (e) => {
		e.key === "Enter" && !mt(e.nativeEvent) && (e.preventDefault(), d());
	}, p = (e) => {
		c.run(`remove:${e.id}`, (t) => Mn([e.id], t), () => {
			t(X("catalog:wants.removed", { name: hr(e) })), Gt();
		});
	}, m = (e) => {
		c.run(`reset:${e.id}`, (t) => Fn([e.id], t), () => {
			t(X("catalog:wants.backToSearching", { name: hr(e) })), Gt();
		});
	}, h = u.data, g = (h?.items || []).filter((e) => !n || [
		e.code,
		e.title,
		e.performers
	].join(" ").toLocaleLowerCase().includes(n.toLocaleLowerCase())), _ = Tr(), v = !!_?.mode, [y, b] = (0, Q.useState)(/* @__PURE__ */ new Set()), [S, C] = (0, Q.useState)(null);
	(0, Q.useEffect)(() => {
		v || b(/* @__PURE__ */ new Set());
	}, [v]);
	let w = g.filter((e) => y.has(e.id)), T = g.length > 0 && w.length === g.length, E = { receipt: t }, D = {
		key: "remove",
		label: X("catalog:shared.remove"),
		reversal: "undo",
		confirm: (e) => ({
			title: X("catalog:wants.removeMany"),
			body: X("catalog:wants.removeManyBody", { count: e.length })
		}),
		run: async (e) => {
			let { previous: t } = await Mn(e.map((e) => e.id));
			return await Gt(), async () => {
				await Ln(t), await Gt();
			};
		},
		receipt: (e) => X("catalog:wants.removedMany", { count: e.length })
	}, ee = {
		key: "reset",
		label: X("catalog:wants.searchAgain"),
		reversal: "undo",
		confirm: (e) => ({
			title: X("catalog:wants.searchAgainMany"),
			body: X("catalog:wants.searchAgainManyBody", { count: e.length })
		}),
		run: async (e) => {
			let { previous: t } = await Fn(e.map((e) => e.id));
			return await Gt(), async () => {
				await Ln(t), await Gt();
			};
		},
		receipt: (e) => X("catalog:wants.searchAgainDone", { count: e.length })
	}, te = w.filter((e) => e.code && (e.phase === "searching" || e.phase === "given_up")), O = sr({
		queryKey: k,
		queryFn: ({ signal: e }) => nt(`${A}?limit=100`, e),
		enabled: g.some((e) => e.code && (e.phase === "searching" || e.phase === "given_up"))
	}), j = O.data?.providers.filter((e) => e.configured) || [], M = j[0]?.key || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-busy": u.isPending,
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: J({
					padding: "none",
					className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: X("catalog:wants.addByCode")
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)("div", {
							className: "min-w-64 grow max-sm:min-w-0",
							children: /* @__PURE__ */ (0, $.jsx)(ue, {
								"aria-label": X("catalog:shared.code"),
								placeholder: X("catalog:wants.codePlaceholder"),
								value: i,
								isDisabled: e,
								onChange: a,
								onKeyDown: f
							})
						}), /* @__PURE__ */ (0, $.jsx)(l, {
							variant: "primary",
							disabled: e || !i.trim(),
							...at(c.busy === "add"),
							onClick: d,
							children: X("catalog:shared.add")
						})]
					}),
					c.error ? /* @__PURE__ */ (0, $.jsx)(Te, {
						tone: "error",
						title: X("catalog:wants.actionFailed"),
						children: c.error
					}) : null
				]
			}),
			u.error ? /* @__PURE__ */ (0, $.jsx)(Oe, {
				titleKey: "catalog:wants.loadFailed",
				query: u
			}) : null,
			u.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("catalog:wants.loading"),
				dangerouslySetInnerHTML: { __html: Kt("wants") }
			}) : null,
			h?.scraping ? /* @__PURE__ */ (0, $.jsx)(Xe, {
				embedded: !0,
				kind: et("want-scrape"),
				label: X("catalog:wants.fetchingNew")
			}) : null,
			h?.searching ? /* @__PURE__ */ (0, $.jsx)(Xe, {
				embedded: !0,
				kind: et("want-search"),
				label: X("catalog:wants.searchingResources")
			}) : null,
			O.error ? /* @__PURE__ */ (0, $.jsx)(Oe, {
				titleKey: "catalog:wants.downloadSettingsFailed",
				query: O
			}) : null,
			O.data && !j.length ? /* @__PURE__ */ (0, $.jsxs)(Te, {
				tone: "neutral",
				children: [
					X("shell:downloadChannels.notConfigured"),
					X("shell:format.sentenceGap"),
					/* @__PURE__ */ (0, $.jsx)("a", {
						href: "/settings/downloads",
						children: X("shell:downloadChannels.settingsLink")
					})
				]
			}) : null,
			O.data && !O.data.available ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "neutral",
				children: X("catalog:wants.cloudPrimaryOnly")
			}) : null,
			h && !g.length ? /* @__PURE__ */ (0, $.jsx)(ne, {
				size: "compact",
				icon: gn,
				title: X(n ? "catalog:wants.noSearchMatches" : "catalog:wants.empty"),
				actions: n && r ? /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					onClick: r,
					children: X("catalog:shared.clearSearch")
				}) : !n && !e ? /* @__PURE__ */ (0, $.jsx)(F, {
					target: `input[aria-label="${X("catalog:shared.code")}"]`,
					children: X("catalog:wants.addWork")
				}) : void 0,
				children: X(n ? "catalog:wants.tryOtherSearch" : "catalog:wants.emptyHint")
			}) : null,
			V.map(([n, r]) => {
				let i = g.filter((e) => e.phase === n);
				return i.length ? /* @__PURE__ */ (0, $.jsx)(Pr, {
					phase: n,
					label: r,
					rows: i,
					selecting: v,
					onRectangle: _ && !c.busy ? (e, t) => b((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e.map(Number)])) : void 0,
					row: (n) => /* @__PURE__ */ (0, $.jsx)(Nr, {
						want: n,
						readOnly: e,
						busy: c.busy,
						downloads: O.data,
						provider: M,
						toast: t,
						picked: v ? {
							on: y.has(n.id),
							toggle: (e) => b((t) => {
								let r = new Set(t);
								return e ? r.add(n.id) : r.delete(n.id), r;
							})
						} : void 0,
						onReset: () => m(n),
						onRemove: () => p(n),
						onCloudDownload: () => s({
							code: n.code || "",
							title: n.title || "",
							origin: `wishlist:${n.id}`,
							cover: n.cover || "",
							performers: n.performers || "",
							release_date: n.release_date || "",
							studio: n.studio || ""
						})
					}, n.id)
				}, n) : null;
			}),
			/* @__PURE__ */ (0, $.jsx)(x, {
				prefill: o,
				close: () => s(null),
				receipt: t,
				provider: M
			}),
			/* @__PURE__ */ (0, $.jsx)(K, {
				visible: v,
				label: X("catalog:wants.dockLabel"),
				count: X("catalog:javSelection.selectedCount", { count: w.length }),
				actions: [{
					action: ee,
					items: w.filter((e) => e.phase === "given_up"),
					host: E,
					disabled: e,
					done: () => b(/* @__PURE__ */ new Set())
				}, {
					action: D,
					items: w,
					host: E,
					disabled: e,
					done: () => b(/* @__PURE__ */ new Set())
				}],
				leading: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "secondary",
					disabled: !g.length,
					onClick: () => b(T ? /* @__PURE__ */ new Set() : new Set(g.map((e) => e.id))),
					children: X(T ? "catalog:javSelection.deselectPage" : "catalog:wants.selectAll")
				}), /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "secondary",
					disabled: !te.length,
					onClick: () => C(te.map(({ id: e, code: t, title: n, cover: r, performers: i, studio: a, release_date: o }) => ({
						id: e,
						code: t,
						title: n || "",
						cover: r,
						performers: i,
						studio: a,
						release_date: o
					}))),
					children: X("catalog:shared.searchTorrents")
				})] }),
				children: /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "ghost",
					onClick: () => _?.close(),
					children: X("catalog:javSelection.exit")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(xr, {
				items: S,
				close: () => C(null),
				readOnly: e,
				receipt: t
			})
		]
	});
}
// src/react/jav/discovery-faces.tsx
function Ir(e) {
	return mn(e) || Yt(e.source_name || e.name);
}
function Lr({ person: e, name: t, title: n, icon: r, onFilter: i }) {
	if (!t) return null;
	let a = X("catalog:entityHero.subscribeNewReleases");
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(H, {
		name: t,
		title: n,
		href: Ir(e ?? { name: t }),
		icon: r,
		external: !!e?.source_url && !e.id,
		onFilter: i && e ? () => i(e) : void 0
	}), e?.source_url && (!e.id || i) ? /* @__PURE__ */ (0, $.jsx)("a", {
		href: Yt(e.source_name || e.name),
		"data-media-credit-action": "",
		"data-inline-action": "",
		className: "inline-flex shrink-0",
		"aria-label": `${a} · ${t}`,
		title: a,
		children: /* @__PURE__ */ (0, $.jsx)(d, {
			className: "size-4",
			"aria-hidden": !0
		})
	}) : null] });
}
function Rr({ item: e, limit: t = 5 }) {
	rr();
	let n = Tt(e.performer_refs, e.performers).slice(0, t).map((t) => {
		let n = t.source_avatar && t.source_actor_id && !t.has_image && !t.has_avatar ? { children: /* @__PURE__ */ (0, $.jsx)(Ue, {
			code: e.code,
			person: t
		}) } : { dangerouslySetInnerHTML: { __html: it(t.name, t, null) } }, r = X("catalog:javDiscovery.openActress", { name: Y(t) });
		return /* @__PURE__ */ (0, $.jsx)("a", {
			"data-media-avatar": "",
			href: Ir(t),
			"aria-label": r,
			...t.source_url && !t.id ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			...n
		}, t.dmm_id || t.name);
	});
	return /* @__PURE__ */ (0, $.jsx)(Ce, { faces: n });
}
// src/react/jav/discovery-context.ts
function zr(e, t) {
	let n = [
		{
			id: "open",
			label: X("catalog:mediaActions.open"),
			icon: B,
			run: () => t.navigate(e.asset_id ? `/assets/${e.asset_id}` : `/works/${encodeURIComponent(e.code)}`)
		},
		{
			id: "want",
			label: X(e.asset_id ? "catalog:javWant.imported" : e.wanted ? "catalog:javWant.wanted" : "catalog:javWant.want"),
			icon: gn,
			disabled: t.readOnly || t.wanting || !!e.wanted || !!e.asset_id,
			run: t.onWant
		},
		{
			id: "resource",
			label: X("catalog:shared.searchTorrents"),
			icon: hn,
			run: t.onResource
		}
	];
	return e.link && n.push({
		id: "source",
		label: X("catalog:shared.viewOnSite"),
		icon: q,
		run: () => {
			window.open(e.link, "_blank", "noopener,noreferrer");
		}
	}), t.selection && n.push({
		id: "select",
		label: X(t.selection.selected.has(e.code) ? "catalog:mediaActions.deselect" : "catalog:mediaActions.select"),
		icon: ze,
		run: () => t.selection?.toggle(e)
	}), {
		key: e.code,
		operations: n
	};
}
// src/react/jav/jav-facets.tsx
function Br(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = new Map(t(r).map((e) => [n(e), e]));
		for (let [t, n] of e) {
			let e = i.get(t);
			e ? e.count += 1 : i.set(t, {
				id: t,
				value: n,
				count: 1
			});
		}
	}
	return [...i.values()].sort((e, t) => Number(r.includes(t.id)) - Number(r.includes(e.id)) || t.count - e.count);
}
function Vr({ person: e, count: t, pressed: n, onClick: r }) {
	rr();
	let i = Y(e);
	return /* @__PURE__ */ (0, $.jsx)(g, {
		name: i,
		pressed: n,
		onClick: r,
		ringHtml: it(e.name, e, null),
		title: X("catalog:javReleases.facetCount", {
			name: i,
			count: t
		})
	});
}
function Hr({ studio: e }) {
	let [t, n] = (0, Q.useState)(!1);
	return e.has_logo && !t ? /* @__PURE__ */ (0, $.jsx)("img", {
		"data-list-studio-mark": "",
		src: an(e.name, "icon", e.logo_version),
		alt: "",
		width: 16,
		height: 16,
		loading: "lazy",
		decoding: "async",
		onError: () => n(!0)
	}) : /* @__PURE__ */ (0, $.jsx)("span", {
		"data-list-studio-mark": "",
		"aria-hidden": !0,
		children: nn(e.name, 1)
	});
}
function Ur({ studio: e, count: t, pressed: n, onClick: r, showCount: i = !0 }) {
	return /* @__PURE__ */ (0, $.jsx)(_, {
		name: e.name,
		logo: e.has_logo ? an(e.name, "icon", e.logo_version) : void 0,
		fallback: nn(e.name, 2),
		pressed: n,
		onClick: r,
		title: X("catalog:javReleases.facetCount", {
			name: e.name,
			count: t
		}),
		children: i ? /* @__PURE__ */ (0, $.jsx)("span", {
			"data-count-badge": "",
			children: t
		}) : null
	});
}
function Wr({ name: e, studio: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		"data-list-library": "",
		title: e,
		children: [/* @__PURE__ */ (0, $.jsx)(Hr, { studio: t || {
			name: e,
			has_logo: !1
		} }), /* @__PURE__ */ (0, $.jsx)("span", { children: e })]
	});
}
function Gr({ studio: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(w, { studio: e }), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "truncate",
			children: e.name
		})]
	});
}
function Kr({ studio: e }) {
	if (!e.entity_id) return null;
	let t = X("catalog:libraryAssistant.openLibrary");
	return /* @__PURE__ */ (0, $.jsx)(u, {
		href: Mt("studio", e.name, e.entity_id),
		variant: "ghost",
		size: "small",
		iconOnly: !0,
		leadingIcon: br,
		"aria-label": `${t} · ${e.name}`,
		title: t
	});
}
// src/react/jav/discovery-card.tsx
var qr = (e) => ({
	...e,
	cover: e.has_cover ? St(e, !0) : e.cover_url,
	origin: `${e.asset_id ? "asset" : "feed"}:${e.id}`
}), Jr = "relative inline-grid place-items-center overflow-hidden rounded-2lg bg-background-tertiary-default";
function Yr({ item: e, readOnly: t }) {
	let n = $n(), [r, i] = (0, Q.useState)("");
	(0, Q.useSyncExternalStore)(vt.subscribe, vt.revision);
	let a = e.cover_state;
	if (!a) return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-media-nopic": "",
		children: X("catalog:shared.noCover")
	});
	if (a === "fetching" || vt.has(e.code)) return /* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: yt() } });
	let o = () => {
		n.run("cover", (t) => Ft(e.code, t), (t) => {
			t.has_cover ? _t(e.code, t) : i(t.message || X("catalog:javDiscovery.noOfficialCover"));
		});
	}, c = r || n.error ? "missing" : a, u = n.error || r || bt(e);
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-cover-state": c,
		className: "flex max-w-full flex-col items-center gap-1.5 px-4 text-center",
		children: [
			c === "queued" ? /* @__PURE__ */ (0, $.jsx)(s, {
				kind: "clock",
				size: "card",
				still: !0
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("span", {
				"data-media-nopic": "",
				children: f[c]
			}),
			u ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "line-clamp-3 text-caption-1-regular text-text-secondary",
				title: u,
				children: u
			}) : null,
			t ? null : /* @__PURE__ */ (0, $.jsx)(l, {
				size: "small",
				variant: "secondary",
				className: "mt-1",
				onClick: o,
				children: xt(c)
			})
		]
	});
}
function Xr({ item: e, layout: t, javImage: n, readOnly: r, navigate: i, tag: a = "", onTag: o, wanting: s, onWant: d, onResource: f, badge: m, onFilterPerson: h, studioFilter: g }) {
	rr();
	let _ = !!h, v = Tr(), y = e.code ? v : null, b = mr(), x = !_ && d && f ? zr(e, {
		selection: y,
		readOnly: r,
		wanting: !!s,
		navigate: i,
		onWant: d,
		onResource: f
	}) : null, S = y?.selected.has(e.code), C = !_ && !!v?.dense, w = Tt(e.performer_refs, e.performers), T = $t(w.map(Y)), E = w[0], D = E ? Y(E) : "", ee = _ && e.duration ? Ht(e.duration) : "", te = wt(e, t, n), O = e.asset_id ? `/assets/${e.asset_id}` : e.code ? `/works/${encodeURIComponent(e.code)}` : e.link, k = !e.code && !!e.link, A = (0, Q.useRef)(null), j = () => {
		k ? window.open(O, "_blank", "noopener") : e.code && !e.asset_id ? dn(A.current, e.code, () => i(O)) : i(O);
	}, M = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)("b", { children: e.code }),
		" ",
		e.title ? /* @__PURE__ */ (0, $.jsx)("span", {
			lang: Xn(e.title),
			children: e.title
		}) : X("catalog:javDiscovery.titleNotFound")
	] }), N = {
		href: O,
		...k ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		onClick: (e) => {
			k || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || (e.preventDefault(), j());
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("article", {
		ref: A,
		"data-media-card": "",
		"data-jav-card": "",
		"data-rectangle-key": e.code || void 0,
		"data-selected": S ? "" : void 0,
		onMouseDown: qn,
		onContextMenu: x ? (e) => b.onContextMenu(e, x) : void 0,
		onKeyDown: x ? (e) => b.onKeyDown(e, x) : void 0,
		onClickCapture: (t) => {
			t.target.closest("[data-work-context-menu], [data-cast-popover]") || y && (y.mode || Wt(t)) && (t.preventDefault(), t.stopPropagation(), y.toggle(e, t.shiftKey));
		},
		onClick: (e) => {
			e.target.closest("a,button,input,[role=\"dialog\"]") || j();
		},
		children: [
			b.menu,
			te ? /* @__PURE__ */ (0, $.jsxs)("a", {
				...N,
				"data-work-card-link": "",
				tabIndex: -1,
				"aria-label": X("catalog:javDiscovery.viewDetails", { code: e.code || e.title }),
				"data-media-pic": "",
				"data-jav-cover-box": "",
				className: Jr,
				children: [/* @__PURE__ */ (0, $.jsx)(c, {
					artwork: {
						kind: "cover",
						html: te
					},
					identity: wt(e, "small", n),
					relayout: (e) => Sn(e, t)
				}), ee ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-media-duration": "",
					children: ee
				}) : null]
			}) : /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-pic": "",
				"data-jav-cover-box": "",
				className: Jr,
				children: /* @__PURE__ */ (0, $.jsx)(Yr, {
					item: e,
					readOnly: r
				})
			}),
			y?.mode ? /* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				"data-media-check": "",
				tabIndex: -1,
				"aria-label": X("catalog:javDiscovery.select", { code: e.code }),
				"aria-pressed": !!S,
				children: /* @__PURE__ */ (0, $.jsx)("svg", {
					viewBox: "0 0 24 24",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, $.jsx)("use", { href: "#i-check" })
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				"data-media-meta": "",
				children: [/* @__PURE__ */ (0, $.jsx)(Rr, {
					item: e,
					limit: _ ? 3 : void 0
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-media-text": "",
					children: [
						/* @__PURE__ */ (0, $.jsx)("h3", {
							"data-jav-title": "",
							"data-media-title": "",
							title: `${e.code} · ${e.title || X("catalog:javDiscovery.titleNotFound")}`,
							children: y?.mode ? /* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								className: "text-start focus-visible:outline-border-focus-ring",
								"aria-label": X("catalog:javDiscovery.select", { code: e.code }),
								"aria-pressed": !!S,
								children: M
							}) : /* @__PURE__ */ (0, $.jsx)("a", {
								...N,
								"data-work-card-link": "",
								className: "no-underline focus-visible:outline-border-focus-ring",
								children: M
							})
						}),
						/* @__PURE__ */ (0, $.jsxs)("div", {
							"data-media-byline": "",
							children: [
								/* @__PURE__ */ (0, $.jsx)(Lr, {
									person: E,
									name: D,
									title: T,
									onFilter: h,
									icon: !0
								}),
								/* @__PURE__ */ (0, $.jsx)(p, {
									people: w,
									total: e.performer_total,
									assetId: e.asset_id ?? void 0,
									code: e.code,
									subscribe: !0,
									onFilter: h
								}),
								e.release_date || g && e.studio_ref ? /* @__PURE__ */ (0, $.jsxs)("span", {
									"data-media-facts": "",
									children: [e.release_date ? /* @__PURE__ */ (0, $.jsxs)("time", {
										"data-media-release": "",
										dateTime: e.release_date,
										children: [/* @__PURE__ */ (0, $.jsx)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, $.jsx)("use", { href: "#i-calendar" })
										}), e.release_date]
									}) : null, g && e.studio_ref ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("button", {
										"data-media-who": "",
										"data-inline-action": "",
										type: "button",
										"aria-pressed": g.selected,
										title: e.studio_ref.name,
										onClick: g.onPress,
										children: /* @__PURE__ */ (0, $.jsx)(Gr, { studio: e.studio_ref })
									}), /* @__PURE__ */ (0, $.jsx)(Kr, { studio: {
										name: e.studio_ref.name,
										entity_id: g.entityId
									} })] }) : null]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, $.jsxs)("div", {
							"data-jav-tags": "",
							"data-media-tags": "",
							children: [m, (e.tags || []).slice(0, 4).map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								"data-media-tag": "",
								"aria-pressed": typeof a == "string" ? a === e : a.includes(e),
								onClick: () => o?.(a === e ? "" : e),
								children: e
							}, e))]
						})
					]
				})]
			}),
			y?.mode ? null : /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-jav-actions": "",
				"data-compact": C ? "" : void 0,
				"data-has-source": e.link ? "" : void 0,
				className: "flex flex-wrap gap-2",
				children: [
					e.link ? /* @__PURE__ */ (0, $.jsx)(u, {
						"data-button-link": "",
						"data-jav-source": "",
						variant: "secondary",
						size: C ? "small" : "medium",
						iconOnly: C,
						"aria-label": X("catalog:shared.viewOnSite"),
						title: X("catalog:shared.viewOnSite"),
						leadingIcon: C ? q : void 0,
						trailingIcon: C ? void 0 : q,
						href: e.link,
						target: "_blank",
						rel: "noopener noreferrer",
						children: C ? null : _ ? /* @__PURE__ */ (0, $.jsx)(Ve, {
							site: "dmm",
							label: "DMM"
						}) : /* @__PURE__ */ (0, $.jsx)("span", {
							"data-external-link-label": "",
							children: X("catalog:shared.viewOnSite")
						})
					}) : null,
					d ? /* @__PURE__ */ (0, $.jsx)(l, {
						variant: "ghost",
						size: C ? "small" : "medium",
						disabled: r || e.wanted || !!e.asset_id,
						...at(!!s),
						onClick: d,
						children: e.asset_id ? X("catalog:javWant.imported") : e.wanted ? X("catalog:javWant.wanted") : X("catalog:javWant.want")
					}) : null,
					f ? /* @__PURE__ */ (0, $.jsx)(l, {
						variant: "secondary",
						size: C ? "small" : "medium",
						onClick: f,
						children: X("catalog:shared.searchTorrents")
					}) : null
				]
			})
		]
	});
}
// src/react/jav/jav-code-filter.tsx
function Zr(e) {
	return e.normalize("NFKC").toLowerCase().replace(/[\s_\-‐‑‒–—―]+/g, "");
}
function Qr(e, t) {
	return Zr(e).includes(Zr(t));
}
function $r({ value: e, onChange: t }) {
	let [n, r] = (0, Q.useState)(e), i = X("catalog:columnFilter.search", { column: X("catalog:shared.code") });
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		className: "flex flex-col gap-3 p-3",
		"data-copy-interact": "",
		onSubmit: (e) => {
			e.preventDefault(), Zr(n) && t(n.trim());
		},
		children: [/* @__PURE__ */ (0, $.jsx)(Fe, {
			size: "small",
			label: i,
			value: n,
			onChange: r,
			maxLength: 80,
			clearLabel: X("catalog:shared.clearSearch")
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex justify-end gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)(l, {
				variant: "ghost",
				size: "small",
				type: "button",
				disabled: !e,
				onClick: () => t(""),
				children: X("catalog:shared.clearFilters")
			}), /* @__PURE__ */ (0, $.jsx)(l, {
				size: "small",
				type: "submit",
				disabled: !Zr(n),
				children: X("follow:shared.search")
			})]
		})]
	});
}
// src/react/jav/jav-release-table.tsx
var ei = {
	widths: ke,
	visibility: U
}, ti = {
	...W,
	taste: "taste"
};
function ni({ column: e, label: t, filters: n, onChange: r }) {
	let i = e === "people" ? "performer" : e === "tags" ? "tag" : "studio", a = Wn(n, i, void 0);
	return /* @__PURE__ */ (0, $.jsx)(Ke, {
		id: e,
		label: t,
		values: Cn(n, i),
		load: async (t, n, r) => {
			let i = await Rt(a, e, n, r, t);
			return {
				items: i.items.map((t) => {
					let n = e === "people" ? t : null, r = n && Nt("performer", n.name, n.id);
					return {
						id: t.name,
						label: t.name,
						count: t.count,
						searchTerms: [...n?.aliases || [], ...[r?.ja, r?.zh_cn].filter((e) => !!e)],
						leading: n ? /* @__PURE__ */ (0, $.jsx)(S, { person: n }) : void 0
					};
				}),
				nextOffset: i.next_offset ?? void 0
			};
		},
		queryKey: [
			"jav-release-column",
			e,
			a.performer,
			a.studio,
			a.tag,
			a.column_filters || "",
			a.q,
			a.code || ""
		],
		onChange: (e) => r(i, e)
	});
}
function ri({ items: a, waiting: o, empty: s, filters: u, discovery: d, studios: m = [], facets: h, javImage: g, readOnly: _, navigate: b, onTag: x, onFilter: S, onRange: C, onSort: w, wanting: T, onWant: E, onResource: D, selecting: ee = !0, tableTop: k }) {
	let A = Tr(), j = mr(), N = (e) => zr(e, {
		selection: A,
		readOnly: _,
		wanting: T(e),
		navigate: b,
		onWant: () => E(e),
		onResource: () => D(e)
	}), P = fr(d ? te : "jav-releases", d ? Et : Tn, d ? O : ei), F = P.columns.filter((e) => e.required || P.visibility[e.id] !== !1), ne = d ? ti : W, re = Object.entries(ne).find(([, e]) => e === (d?.sort ?? u?.sort))?.[0], I = d?.dir ?? u?.dir, ie = bn(u?.column_filters), ae = u ? wn(u, "tag") : d?.tag ? [d.tag] : [], oe = X(d ? "catalog:javTabs.discover" : "catalog:javReleases.list"), se = new Map(m.map((e) => [e.name, e])), ce = (e) => (t) => {
		t.preventDefault(), A?.mode || Wt(t) ? A?.toggle(e, t.shiftKey) : b(e.asset_id ? `/assets/${e.asset_id}` : `/works/${encodeURIComponent(e.code)}`);
	}, le = (e, t) => {
		switch (e) {
			case "name": {
				let e = wt(t, "small", g);
				return /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-list-identity": "",
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-list-open": "",
						tabIndex: -1,
						"aria-hidden": "true",
						onClick: ce(t),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-list-picture": "",
							children: e ? /* @__PURE__ */ (0, $.jsx)(c, {
								artwork: {
									kind: "cover",
									html: e
								},
								relayout: (e) => Sn(e, "small")
							}) : /* @__PURE__ */ (0, $.jsx)("span", {
								title: bt(t) || void 0,
								children: t.cover_state ? f[t.cover_state] : X("catalog:shared.noCover")
							})
						})
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						"data-list-text": "",
						children: /* @__PURE__ */ (0, $.jsxs)("button", {
							type: "button",
							"data-list-name": "",
							title: `${t.code} · ${t.title || X("catalog:javDiscovery.titleNotFound")}`,
							"aria-label": X("catalog:javDiscovery.viewDetails", { code: t.code }),
							onClick: ce(t),
							children: [
								/* @__PURE__ */ (0, $.jsx)("b", { children: t.code }),
								" ",
								t.title ? /* @__PURE__ */ (0, $.jsx)("span", {
									lang: Xn(t.title),
									children: t.title
								}) : X("catalog:javDiscovery.titleNotFound")
							]
						})
					})]
				});
			}
			case "people": {
				let e = Tt(t.performer_refs, t.performers), n = e[0];
				return n ? /* @__PURE__ */ (0, $.jsx)(Se, {
					avatar: /* @__PURE__ */ (0, $.jsx)(Rr, { item: t }),
					cast: /* @__PURE__ */ (0, $.jsx)(p, {
						people: e,
						total: t.performer_total,
						assetId: t.asset_id ?? void 0,
						code: t.code,
						subscribe: !0
					}),
					children: /* @__PURE__ */ (0, $.jsx)(Lr, {
						person: n,
						name: Y(n),
						title: n.name
					})
				}) : "—";
			}
			case "studio": return t.studio ? /* @__PURE__ */ (0, $.jsx)(Wr, {
				name: t.studio,
				studio: t.studio_ref || se.get(t.studio)
			}) : "—";
			case "tags": return t.tags?.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-tags": "",
				"data-list-tags": "",
				children: t.tags.map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
					type: "button",
					"data-media-tag": "",
					"aria-pressed": ae.includes(e),
					onClick: () => x(e),
					children: e
				}, e))
			}) : "—";
			case "code": return t.code;
			case "dur": return Ht(t.duration) || "—";
			case "score": return t.source_score == null ? "—" : `${t.source_score.toFixed(2)} / 5`;
			case "taste": return kt(t.taste_score ?? t.score);
			case "release": return t.release_date || "—";
			default: return /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-release-actions": "",
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "ghost",
					disabled: _ || t.wanted || !!t.asset_id,
					...at(T(t)),
					onClick: () => E(t),
					children: t.asset_id ? X("catalog:javWant.imported") : t.wanted ? X("catalog:javWant.wanted") : X("catalog:javWant.want")
				}), /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					variant: "secondary",
					onClick: () => D(t),
					children: X("catalog:shared.searchTorrents")
				})]
			});
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-table-surface": "",
		"data-catalog-table": "",
		"data-catalog-view-mode": "list",
		"data-release-table": "",
		"data-discover-table": d ? "" : void 0,
		className: "flex min-w-0 flex-col gap-4",
		onKeyDown: (e) => {
			let t = e.target.closest("[data-release-row]"), n = t && a.find((e) => String(e.id) === t.dataset.releaseId);
			n && !o && j.onKeyDown(e, N(n), t);
		},
		children: [
			j.menu,
			/* @__PURE__ */ (0, $.jsx)(ye, {
				tab: d ? "discover" : "releases",
				children: /* @__PURE__ */ (0, $.jsx)(Ge, {
					preferences: P,
					label: oe
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(M, {
				ref: k,
				follow: !0,
				preferences: P,
				rectangleSelecting: !!A?.mode,
				onRectangle: ee && !o && a.length ? A?.selectRectangle : void 0,
				onRowClick: ee && !o && A?.mode ? (e) => {
					let t = a.find((t) => String(t.id) === e);
					t && A.toggle(t);
				} : void 0,
				children: /* @__PURE__ */ (0, $.jsxs)(We, {
					"aria-label": oe,
					sortDescriptor: re ? {
						column: re,
						direction: I === "asc" ? "ascending" : "descending"
					} : void 0,
					onSortChange: (e) => {
						let t = ne[String(e.column)];
						t && w(t, e.direction === "ascending" ? "asc" : "desc");
					},
					children: [/* @__PURE__ */ (0, $.jsxs)(i, { children: [
						A?.mode ? /* @__PURE__ */ (0, $.jsx)(t, {
							id: "selection",
							width: 44,
							"aria-label": X("catalog:javReleases.selectVideos"),
							children: /* @__PURE__ */ (0, $.jsx)(v, {
								"data-table-selection": "",
								slot: null,
								"aria-label": X("catalog:catalogList.selectAllOnPage"),
								isSelected: A.all,
								isIndeterminate: A.mixed,
								isDisabled: o || !a.length,
								onChange: A.selectPage
							})
						}) : null,
						F.map((e) => /* @__PURE__ */ (0, $.jsx)(t, {
							id: e.id,
							isRowHeader: e.id === "name",
							allowsSorting: e.id in ne,
							...P.columnProps(e.id),
							children: ({ sortDirection: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex items-center gap-0.5",
								children: [d?.headers[e.id] ?? (u && C && (e.id === "release" || e.id === "dur" || e.id === "score") ? /* @__PURE__ */ (0, $.jsx)(qe, {
									id: e.id,
									label: e.label,
									kind: ut[e.id],
									value: ie[e.id],
									rangeQuery: e.id === "release" ? En(u) : void 0,
									onChange: (t) => C(e.id, t)
								}) : u && h && S && [
									"people",
									"studio",
									"tags"
								].includes(e.id) ? /* @__PURE__ */ (0, $.jsx)(ni, {
									column: e.id,
									label: e.label,
									filters: u,
									onChange: S
								}) : e.label), e.id in ne ? /* @__PURE__ */ (0, $.jsx)("span", {
									"data-sort-indicator": !0,
									"data-direction": t || void 0,
									children: /* @__PURE__ */ (0, $.jsx)(y, {})
								}) : null]
							}), /* @__PURE__ */ (0, $.jsx)(Je, {
								preferences: P,
								id: e.id
							})] })
						}, e.id)),
						/* @__PURE__ */ (0, $.jsx)(t, {
							id: "remaining-space",
							"aria-label": X("catalog:catalogList.rowSpacer"),
							"data-table-space": "",
							width: P.spaceWidth,
							minWidth: 0
						})
					] }), /* @__PURE__ */ (0, $.jsx)(e, {
						renderEmptyState: () => s,
						children: o ? Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ (0, $.jsxs)(n, {
							id: `skeleton-${t}`,
							"data-list-skeleton-row": "",
							"aria-hidden": "true",
							children: [
								A?.mode ? /* @__PURE__ */ (0, $.jsx)(r, {}) : null,
								F.map((e) => /* @__PURE__ */ (0, $.jsx)(r, { children: /* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: ct(e.id) } }) }, e.id)),
								/* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })
							]
						}, `skeleton-${t}`)) : a.map((e) => /* @__PURE__ */ (0, $.jsxs)(n, {
							id: String(e.id),
							"data-catalog-row": "",
							"data-release-row": "",
							"data-release-id": e.id,
							"data-rectangle-key": e.code,
							"data-board-selected": A?.selected.has(e.code) || void 0,
							onContextMenu: (t) => j.onContextMenu(t, N(e)),
							children: [
								A?.mode ? /* @__PURE__ */ (0, $.jsx)(r, { children: /* @__PURE__ */ (0, $.jsx)(v, {
									"data-table-selection": "",
									slot: null,
									"aria-label": X("catalog:javDiscovery.select", { code: e.code }),
									isSelected: A.selected.has(e.code),
									onChange: () => A.toggle(e)
								}) }) : null,
								F.map((t) => /* @__PURE__ */ (0, $.jsx)(r, { children: le(t.id, e) }, t.id)),
								/* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })
							]
						}, e.id))
					})]
				})
			})
		]
	});
}
// src/react/jav/jav-releases.tsx
var ii = `<div data-catalog-tier="performers" data-skeleton="tiers">${Zn("performer")}</div><div data-catalog-tier="studios">${Zn("studio")}</div>`;
function ai({ value: e }) {
	let t = xn(e);
	return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-jav-taste-score": "",
		title: X("catalog:javScore.taste", { score: t.score }),
		children: /* @__PURE__ */ (0, $.jsx)(b, {
			color: t.color,
			children: t.label
		})
	});
}
var oi = (e) => Ft(e).then((t) => (t.has_cover && _t(e, t), t.has_cover));
function si({ readOnly: e, receipt: t, resource: n, query: r, navigate: i, clearText: a }) {
	let [o, s] = (0, Q.useState)(() => Dn(location.search)), c = (0, Q.useSyncExternalStore)(rt().subscribe, () => An("jav-releases", 24));
	(0, Q.useEffect)(() => {
		new URLSearchParams(location.search).has("size") || o.size === c || (s((e) => ({
			...e,
			page: 1,
			size: c
		})), Z({ page: "" }));
	}, [o.size, c]), (0, Q.useEffect)(() => {
		r !== o.q && (s((e) => ({
			...e,
			q: r,
			page: 1
		})), Z({ page: "" }));
	}, [r, o.q]);
	let f = (e, t) => {
		let n = Wn(o, e, t);
		s(n), Z({
			[e]: "",
			column_filters: n.column_filters || "",
			page: ""
		});
	}, p = (e, t) => {
		let n = Cn(o, e);
		f(e, n === void 0 ? [t] : Qn(n, t, !ft(n, t)));
	}, g = (e) => {
		s((t) => ({
			...t,
			column_filters: e,
			page: 1
		})), Z({
			column_filters: e,
			page: ""
		});
	}, _ = (e, t) => g(yr(bn(o.column_filters), e, t)), v = (e) => {
		s((t) => ({
			...t,
			code: e,
			page: 1
		})), Z({
			code: e,
			page: ""
		});
	}, y = bn(o.column_filters), b = (e, t) => ({
		active: !!y[e],
		shouldCloseOnInteractOutside: e === "release" ? fn : void 0,
		render: (n) => /* @__PURE__ */ (0, $.jsx)(Ye, {
			label: t,
			kind: ut[e],
			value: y[e],
			rangeQuery: e === "release" ? En(o) : void 0,
			onChange: (t) => {
				_(e, t), n();
			}
		})
	}), x = (0, Q.useRef)(null), C = (0, Q.useRef)(null), T = ({ pageIndex: e, pageSize: t }) => {
		let n = e + 1, r = t !== o.size;
		r && kn("jav-releases", t), s((e) => ({
			...e,
			page: n,
			size: t
		})), Z({
			page: n > 1 ? String(n) : "",
			...r && { size: String(t) }
		}), M !== "list" && x.current?.scrollIntoView({ block: "start" });
	}, ee = () => {
		s((e) => ({
			...e,
			performer: "",
			studio: "",
			tag: "",
			code: "",
			column_filters: "",
			q: "",
			page: 1
		})), Z({
			performer: "",
			studio: "",
			tag: "",
			code: "",
			column_filters: "",
			page: ""
		}), a();
	}, te = (e, t) => {
		s((n) => ({
			...n,
			sort: e,
			dir: t,
			seed: "",
			page: 1
		})), Z({
			sort: e === "release_date" ? "" : e,
			dir: t === "asc" ? "asc" : "",
			seed: "",
			page: ""
		});
	}, O = () => {
		let e = Math.random().toString(36).slice(2, 10);
		s((t) => ({
			...t,
			sort: "random",
			dir: "desc",
			seed: e,
			page: 1
		})), Z({
			sort: "random",
			dir: "",
			seed: e,
			page: ""
		});
	};
	(0, Q.useEffect)(() => {
		let e = [...x.current?.querySelectorAll("[data-catalog-tier],[data-filter-row=\"bottom\"]") || []].map((e) => _r(e, { drag: !0 }));
		return () => e.forEach((e) => e.destroy());
	}, []);
	let k = rt();
	(0, Q.useSyncExternalStore)(k.subscribe, k.version, k.version);
	let A = Jt(), M = er(), N = st(Ut({
		active: !0,
		home: !1,
		portrait: !1
	})), P = sr({
		queryKey: On(o),
		queryFn: ({ signal: e }) => zt(o, e),
		placeholderData: en,
		retry: !1,
		refetchOnWindowFocus: !1
	}), F = P.data?.metadata_job, I = (0, Q.useRef)(!1);
	I.current = F?.status === "running";
	let oe = _n.getQueryData(D)?.metadata_job, le = sr({
		queryKey: D,
		retry: !1,
		refetchOnWindowFocus: !1,
		enabled: F?.status === "running" || oe?.status === "running",
		queryFn: ({ signal: e }) => Lt(e),
		refetchInterval: on(() => I.current)
	}), ue = le.data && le.dataUpdatedAt >= P.dataUpdatedAt ? le.data.metadata_job : F, pe = ue?.status === "running", he = (0, Q.useRef)(!1);
	(0, Q.useEffect)(() => {
		he.current && !pe && P.refetch(), he.current = pe;
	}, [pe, P]);
	let _e = (0, Q.useRef)(""), ye = JSON.stringify([
		o.performer,
		o.studio,
		o.tag,
		o.column_filters,
		o.q,
		o.code,
		o.sort,
		o.dir,
		o.seed
	]), be = !P.isPlaceholderData && (P.data?.metadata_unread || 0) > 0 && !pe, xe = $n(), Se = () => void xe.run("start", async (e) => {
		let t = await gt("start", o, "", e);
		return await _n.cancelQueries({ queryKey: D }), t;
	}, (e) => _n.setQueryData(D, e));
	(0, Q.useEffect)(() => {
		be && !xe.busy && _e.current !== ye && (_e.current = ye, Se());
	}, [
		be,
		ye,
		xe.busy
	]);
	let Ce = $n(), we = (e) => {
		Ce.run(String(e.id), (t) => tt({ code: e.code }, t), () => {
			t(X("catalog:javWant.added")), Gt(), P.refetch();
		});
	}, L = P.data, Ee = (L?.facets.tags || []).map((e) => ({
		id: e.name,
		label: e.name,
		count: e.count,
		selected: wn(o, "tag").includes(e.name)
	})), R = P.isPending || P.isPlaceholderData;
	Dr(R ? [] : L?.items || []);
	let z = R || pe && !Ee.length, B = L ? void 0 : P.error, V = Er(!R), De = !!(o.performer || o.studio || o.tag || o.column_filters || o.q || o.code), H = Math.max(1, Math.ceil((L?.total || 0) / o.size));
	(0, Q.useEffect)(() => {
		!L || P.isPlaceholderData || o.page <= H || (s((e) => ({
			...e,
			page: H
		})), Z({ page: H > 1 ? String(H) : "" }));
	}, [
		L,
		P.isPlaceholderData,
		o.page,
		H
	]);
	let U = !R && !P.error && !L?.items.length ? /* @__PURE__ */ (0, $.jsx)(ne, {
		icon: d,
		title: X(De ? "catalog:javReleases.noMatches" : "catalog:javReleases.emptyTitle"),
		actions: De ? /* @__PURE__ */ (0, $.jsx)(l, {
			size: "small",
			onClick: ee,
			children: X("catalog:shared.clearFilters")
		}) : /* @__PURE__ */ (0, $.jsx)(u, {
			size: "small",
			href: "/subscriptions?tab=add",
			children: X("catalog:javReleases.addSubscription")
		}),
		children: X(De ? "catalog:javReleases.clearFiltersHint" : "catalog:javReleases.emptyHint")
	}) : null;
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		ref: x,
		"aria-label": X("catalog:entityHero.subscribeNewReleases"),
		"aria-busy": R || P.isFetching,
		className: "flex min-w-0 scroll-mt-24 flex-col gap-4",
		children: [
			R ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-catalog-tiers": "",
				className: de,
				"aria-busy": "true",
				dangerouslySetInnerHTML: { __html: ii }
			}) : null,
			L && (L.facets.performers.length || L.facets.studios.length) ? /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-catalog-tiers": "",
				"data-release-tiers": "",
				className: de,
				children: [L.facets.performers.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByActress"),
					children: L.facets.performers.map((e) => /* @__PURE__ */ (0, $.jsx)(Vr, {
						person: e,
						count: e.count,
						pressed: wn(o, "performer").includes(e.name),
						onClick: () => p("performer", e.name)
					}, e.name))
				}) : null, L.facets.studios.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByLabel"),
					children: L.facets.studios.map((e) => /* @__PURE__ */ (0, $.jsx)(Ur, {
						studio: e,
						count: e.count,
						pressed: wn(o, "studio").includes(e.name),
						onClick: () => p("studio", e.name)
					}, e.name))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ae, {
				label: X("catalog:javReleases.filtersLabel"),
				topLabel: X("catalog:catalogFilter.viewsAndTags"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				busy: R,
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				top: z || Ee.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					"data-catalog-scroll": "",
					children: z ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": ge,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Zt() }
					}) : /* @__PURE__ */ (0, $.jsx)(se, {
						choices: Ee,
						onSelect: (e) => p("tag", e)
					})
				}) : null,
				bottom: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-catalog-readout": "",
						children: R ? /* @__PURE__ */ (0, $.jsx)("span", {
							"data-skeleton": "count",
							"aria-hidden": !0,
							className: "relative inline-block h-3.5 w-37.5 rounded-md align-middle skeleton-sheen"
						}) : De ? X("catalog:javReleases.matchedCount", {
							matched: L?.total || 0,
							count: L?.candidate_total || 0
						}) : X("catalog:countLabel.works", { count: L?.total || 0 })
					}),
					M !== "list" && /* @__PURE__ */ (0, $.jsx)(ve, { tab: "releases" }),
					De ? /* @__PURE__ */ (0, $.jsx)(re, {
						onPress: ee,
						children: X("catalog:shared.clearFilters")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(ce, {
						tools: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Be, {
							onPress: O,
							busy: o.sort === "random" && P.isFetching
						}), /* @__PURE__ */ (0, $.jsx)(h, { cardLayout: /* @__PURE__ */ (0, $.jsx)(Le, {
							label: X("catalog:entityFilter.javCardLayout"),
							value: A,
							options: fe,
							onChange: Kn
						}) })] }),
						fields: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
							/* @__PURE__ */ (0, $.jsx)(ie, {
								id: "jav-release-performers",
								orderKey: "performer",
								label: X("catalog:shared.performers"),
								pending: R,
								error: B,
								withAvatar: !0,
								choices: (L?.facets.performers || []).map((e) => ({
									id: e.name,
									label: e.name,
									count: e.count,
									selected: wn(o, "performer").includes(e.name),
									leading: /* @__PURE__ */ (0, $.jsx)(S, { person: e })
								})),
								onSelect: (e) => p("performer", e),
								active: Cn(o, "performer") !== void 0,
								onClear: Cn(o, "performer") === void 0 ? void 0 : () => f("performer", void 0)
							}),
							/* @__PURE__ */ (0, $.jsx)(ie, {
								id: "jav-release-studios",
								orderKey: "studio",
								label: X("catalog:shared.label"),
								pending: R,
								error: B,
								withAvatar: !0,
								choices: (L?.facets.studios || []).map((e) => ({
									id: e.name,
									label: e.name,
									count: e.count,
									selected: wn(o, "studio").includes(e.name),
									leading: /* @__PURE__ */ (0, $.jsx)(w, { studio: e })
								})),
								onSelect: (e) => p("studio", e),
								active: Cn(o, "studio") !== void 0,
								onClear: Cn(o, "studio") === void 0 ? void 0 : () => f("studio", void 0)
							}),
							/* @__PURE__ */ (0, $.jsx)(ie, {
								id: "jav-release-tags",
								orderKey: "tags",
								label: X("catalog:shared.tags"),
								pending: z,
								error: B,
								choices: Ee,
								onSelect: (e) => p("tag", e),
								active: Cn(o, "tag") !== void 0,
								onClear: Cn(o, "tag") === void 0 ? void 0 : () => f("tag", void 0)
							})
						] }),
						sorts: /* @__PURE__ */ (0, $.jsx)(He, {
							group: "releases",
							sorts: je.map(([e, t, n]) => ({
								key: e,
								label: t,
								ariaLabel: n,
								pressed: e === o.sort,
								dir: o.dir
							})),
							onSort: (e, t) => te(e, t),
							filters: {
								release_date: b("release", X("catalog:catalogList.releaseDate")),
								duration: b("dur", X("catalog:catalogList.duration")),
								source_score: b("score", X("catalog:javSort.siteRating")),
								taste: b("taste", X("catalog:javSort.taste")),
								code: {
									active: !!o.code,
									render: (e) => /* @__PURE__ */ (0, $.jsx)($r, {
										value: o.code || "",
										onChange: (t) => {
											v(t), e();
										}
									})
								}
							}
						})
					})
				] })
			}),
			M === "cards" && o.column_filters ? /* @__PURE__ */ (0, $.jsx)(m, {
				encoded: o.column_filters,
				columns: [...Tn, {
					id: "taste",
					label: X("catalog:javSort.taste")
				}],
				onChange: g
			}) : null,
			R && M === "cards" ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("catalog:javReleases.loading"),
				dangerouslySetInnerHTML: { __html: Kt("discover", A) }
			}) : null,
			P.error ? /* @__PURE__ */ (0, $.jsx)(Oe, {
				titleKey: "catalog:javReleases.failed",
				query: P
			}) : null,
			be && xe.error ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "error",
				title: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "catalog.javMetadata.requestFailed",
					children: X("catalog:javMetadata.requestFailed")
				}),
				action: /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "secondary",
					size: "small",
					disabled: !!xe.busy,
					onClick: Se,
					children: X("catalog:shared.retryNow")
				}),
				children: xe.error
			}) : null,
			pe && ue ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-jav-metadata": "",
				className: "min-w-0",
				children: /* @__PURE__ */ (0, $.jsx)(Xe, {
					kind: et("jav-discovery-metadata"),
					label: X("catalog:javMetadata.loadingProgress", {
						completed: ue.completed,
						count: ue.total
					}),
					value: ue.completed,
					total: ue.total
				})
			}) : null,
			e || R ? null : /* @__PURE__ */ (0, $.jsx)(E, {
				scope: X("catalog:javReleases.coverQueueScope"),
				fetchOne: oi,
				codes: (L?.items || []).filter((e) => e.cover_state === "queued" && !e.cover_url).map((e) => e.code),
				settled: (e, n) => {
					t(e === n ? X("catalog:javReleases.coversFetched", { count: n }) : X("catalog:javReleases.coversPartial", {
						got: e,
						count: n
					})), P.refetch();
				}
			}),
			M === "cards" && U,
			Ce.error ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "error",
				children: Ce.error
			}) : null,
			M === "list" ? R || L ? /* @__PURE__ */ (0, $.jsx)(ri, {
				empty: U,
				items: L?.items || [],
				waiting: R,
				filters: o,
				tableTop: C,
				selecting: !P.isPlaceholderData,
				studios: L?.facets.studios || [],
				javImage: k.value.javImage,
				readOnly: e,
				navigate: i,
				facets: L?.facets,
				onFilter: f,
				onRange: _,
				onTag: (e) => p("tag", e),
				onSort: te,
				wanting: (e) => Ce.busy === String(e.id),
				onWant: we,
				onResource: (e) => n(qr(e))
			}) : null : R ? null : /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-grid": "",
				className: me,
				style: { "--card-ratio": N },
				...V,
				children: (L?.items || []).map((t) => /* @__PURE__ */ (0, $.jsx)(Xr, {
					item: t,
					layout: A,
					javImage: k.value.javImage,
					readOnly: e,
					navigate: i,
					tag: wn(o, "tag"),
					onTag: (e) => p("tag", e),
					wanting: Ce.busy === String(t.id),
					onWant: () => we(t),
					onResource: () => n(qr(t)),
					badge: o.sort === "taste" || y.taste ? /* @__PURE__ */ (0, $.jsx)(ai, { value: t.taste_score }) : void 0
				}, t.id))
			}),
			L && !R ? /* @__PURE__ */ (0, $.jsx)(j, {
				label: X("catalog:javTabs.newReleases"),
				total: L.total,
				pagination: {
					pageIndex: o.page - 1,
					pageSize: o.size
				},
				onChange: T,
				scrollTarget: M === "list" ? C : void 0,
				stickyHeader: () => x.current?.querySelector("[data-filter-frame]") ?? null,
				unit: X("catalog:catalogList.footerUnit"),
				pageUnit: X("catalog:catalogList.footerPageUnit"),
				pageSizes: Ae
			}) : null
		]
	});
}
// src/react/jav/online-catalog-table.tsx
var ci = Jn({
	rowSortingFeature: zn,
	rowSelectionFeature: Rn,
	columnVisibilityFeature: pt,
	columnOrderingFeature: lt
}), li = [{
	id: "select",
	label: X("catalog:javReleases.selectVideos"),
	width: 44,
	min: 44,
	max: 44,
	required: !0
}, ...cn], ui = X("catalog:javTabs.online");
function di({ items: a, waiting: o, javImage: s, maker: l, genres: u, sorting: d, headers: f, empty: m, onSort: h, onFilter: g, onStudio: _, onTag: b }) {
	let x = Tr(), S = !!x?.mode, C = !o && a.some((e) => e.code), w = fr(R, li, z), T = (0, Q.useMemo)(() => {
		let e = Ct();
		return e.columns(li.map((t) => e.accessor((e) => {
			switch (t.id) {
				case "release": return e.release_date;
				case "dur": return e.duration;
				case "code": return e.code;
				default: return;
			}
		}, {
			id: t.id,
			header: t.label,
			enableSorting: L.some(([e]) => e === t.id)
		})));
	}, []), E = dr({
		features: ci,
		columns: T,
		data: a,
		getRowId: (e) => e.catalogId,
		manualSorting: !0,
		state: {
			sorting: [{
				id: d.sort,
				desc: d.dir === "desc"
			}],
			rowSelection: Object.fromEntries(a.filter((e) => e.code && x?.selected.has(e.code)).map((e) => [e.catalogId, !0])),
			columnOrder: w.columnOrder,
			columnVisibility: {
				...w.visibility,
				select: S
			}
		},
		onSortingChange: (e) => {
			let t = [{
				id: d.sort,
				desc: d.dir === "desc"
			}], [n] = typeof e == "function" ? e(t) : e, r = L.find(([e]) => e === n?.id)?.[0];
			r && n && h(r, n.desc ? "desc" : "asc");
		}
	}), D = E.getHeaderGroups()[0].headers, ee = (e, t) => {
		switch (e) {
			case "select": return t.code ? /* @__PURE__ */ (0, $.jsx)(v, {
				"data-table-selection": "",
				slot: null,
				"aria-label": X("catalog:javDiscovery.select", { code: t.code }),
				isSelected: x?.selected.has(t.code),
				onChange: () => x?.toggle(t)
			}) : null;
			case "name": {
				let e = wt(t, "small", s), n = t.code ? `/works/${encodeURIComponent(t.code)}` : t.link, r = t.code ? {} : {
					target: "_blank",
					rel: "noopener noreferrer"
				}, i = (e) => {
					t.code && x && (S || Wt(e)) && (e.preventDefault(), x.toggle(t, e.shiftKey));
				};
				return /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-list-identity": "",
					children: [/* @__PURE__ */ (0, $.jsx)("a", {
						"data-list-open": "",
						href: n,
						onClick: i,
						tabIndex: -1,
						"aria-hidden": !0,
						...r,
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-list-picture": "",
							children: e ? /* @__PURE__ */ (0, $.jsx)(c, {
								artwork: {
									kind: "cover",
									html: e
								},
								relayout: (e) => Sn(e, "small")
							}) : /* @__PURE__ */ (0, $.jsx)("span", { children: X("catalog:shared.noCover") })
						})
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						"data-list-text": "",
						children: /* @__PURE__ */ (0, $.jsxs)("a", {
							"data-list-work-link": "",
							href: n,
							onClick: i,
							title: t.code ? `${t.code} · ${t.title}` : t.title,
							...r,
							children: [t.code ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-list-code": "",
								className: "text-body-2-regular text-text-primary",
								children: t.code
							}) : null, /* @__PURE__ */ (0, $.jsx)("span", {
								"data-list-name": "",
								"data-external-link-label": t.code ? void 0 : "",
								lang: Xn(t.title),
								children: t.title
							})]
						})
					})]
				});
			}
			case "people": {
				let e = Tt(t.performer_refs, t.performers), n = e[0];
				if (!n) return "—";
				let r = Y(n);
				return /* @__PURE__ */ (0, $.jsx)(Se, {
					avatar: /* @__PURE__ */ (0, $.jsx)(Rr, { item: t }),
					cast: /* @__PURE__ */ (0, $.jsx)(p, {
						people: e,
						code: t.code,
						subscribe: !0,
						onFilter: g
					}),
					children: /* @__PURE__ */ (0, $.jsx)(Lr, {
						person: n,
						name: r,
						title: n.name,
						onFilter: g
					})
				});
			}
			case "studio": {
				let e = t.studioOption;
				return e ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 items-center gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-inline-action": "",
						className: "min-w-0 max-w-full cursor-pointer",
						"aria-pressed": l === e.id,
						onClick: () => _(e.id),
						children: /* @__PURE__ */ (0, $.jsx)(Wr, {
							name: t.studio,
							studio: e
						})
					}), /* @__PURE__ */ (0, $.jsx)(Kr, { studio: e })]
				}) : "—";
			}
			case "tags": return t.tagOptions.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-tags": "",
				"data-list-tags": "",
				children: t.tagOptions.map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
					type: "button",
					"data-media-tag": "",
					"aria-pressed": u.includes(e.id),
					onClick: () => b(e.id),
					children: e.name
				}, e.id))
			}) : "—";
			case "release": return /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [t.release_date ? /* @__PURE__ */ (0, $.jsx)("time", {
					dateTime: t.release_date,
					children: t.release_date
				}) : "—", t.preOrder ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: X("catalog:javOnline.preOrder")
				}) : null]
			});
			case "dur": return Ht(t.duration) || "—";
			case "code": return t.code || "—";
			default: return /* @__PURE__ */ (0, $.jsx)(xe, {
				href: t.link,
				target: "_blank",
				rel: "noopener noreferrer",
				title: t.link,
				size: "small",
				trailingIcon: q,
				children: /* @__PURE__ */ (0, $.jsx)(Ve, {
					site: "dmm",
					label: "DMM"
				})
			});
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-catalog-view-mode": "list",
		"data-table-surface": "",
		"data-catalog-table": "",
		"data-release-table": "",
		"data-online-catalog-table": "",
		className: "flex min-w-0 flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsx)(ye, {
			tab: "online",
			children: /* @__PURE__ */ (0, $.jsx)(Ge, {
				preferences: w,
				label: ui
			})
		}), /* @__PURE__ */ (0, $.jsx)(M, {
			follow: !0,
			preferences: w,
			rectangleSelecting: S,
			onRectangle: C ? x?.selectRectangle : void 0,
			onRowClick: C && x ? (e, t) => {
				if (!S && !Wt(t)) return;
				let n = E.getRow(e)?.original;
				n?.code && x.toggle(n, t.shiftKey);
			} : void 0,
			children: /* @__PURE__ */ (0, $.jsxs)(We, {
				"aria-label": ui,
				sortDescriptor: {
					column: d.sort,
					direction: d.dir === "asc" ? "ascending" : "descending"
				},
				onSortChange: (e) => E.setSorting([{
					id: String(e.column),
					desc: e.direction === "descending"
				}]),
				children: [/* @__PURE__ */ (0, $.jsxs)(i, { children: [D.map((e) => {
					let n = e.id;
					return n === "select" ? /* @__PURE__ */ (0, $.jsx)(t, {
						id: n,
						"aria-label": X("catalog:javReleases.selectVideos"),
						...w.columnProps(n),
						children: /* @__PURE__ */ (0, $.jsx)(v, {
							"data-table-selection": "",
							slot: null,
							"aria-label": X("catalog:catalogList.selectAllOnPage"),
							isSelected: x?.all,
							isIndeterminate: x?.mixed,
							isDisabled: !C,
							onChange: x?.selectPage
						})
					}, n) : /* @__PURE__ */ (0, $.jsx)(t, {
						id: n,
						isRowHeader: n === "name",
						allowsSorting: e.column.getCanSort(),
						...w.columnProps(n),
						children: ({ sortDirection: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
							className: "flex items-center gap-0.5",
							children: [f[n] ?? Vt(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-sort-indicator": !0,
								"data-direction": t || void 0,
								children: /* @__PURE__ */ (0, $.jsx)(y, {})
							}) : null]
						}), /* @__PURE__ */ (0, $.jsx)(Je, {
							preferences: w,
							id: n
						})] })
					}, n);
				}), /* @__PURE__ */ (0, $.jsx)(t, {
					id: "remaining-space",
					"aria-label": X("catalog:catalogList.rowSpacer"),
					"data-table-space": "",
					width: w.spaceWidth,
					minWidth: 0
				})] }), /* @__PURE__ */ (0, $.jsx)(e, {
					renderEmptyState: () => m,
					children: o ? Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ (0, $.jsxs)(n, {
						id: `skeleton-${t}`,
						"data-list-skeleton-row": "",
						"aria-hidden": "true",
						children: [D.map((e) => /* @__PURE__ */ (0, $.jsx)(r, { children: e.id === "select" ? null : /* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: ct(e.id, !0) } }) }, e.id)), /* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })]
					}, t)) : E.getRowModel().rows.map((e) => /* @__PURE__ */ (0, $.jsxs)(n, {
						id: e.id,
						"data-catalog-row": "",
						"data-release-row": "",
						"data-rectangle-key": e.original.code || void 0,
						"data-rectangle-disabled": !e.original.code || void 0,
						"data-board-selected": e.getIsSelected() || void 0,
						children: [e.getVisibleCells().map((t) => /* @__PURE__ */ (0, $.jsx)(r, { children: ee(t.column.id, e.original) }, t.id)), /* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })]
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/jav/online-catalog.tsx
var fi = rn(["performer"]), pi = [];
async function mi(e, t) {
	let n = !1, r = (await Promise.all(e.items.map(async (e) => {
		if (!e.cover_url) return null;
		try {
			let n = await fetch(e.cover_url, {
				method: "HEAD",
				signal: t
			});
			if (n.ok && n.headers.get("content-type")?.startsWith("image/")) return e;
			if (n.status === 404 || n.status === 410) return null;
		} catch (e) {
			if (t.aborted) throw e;
		}
		return n = !0, null;
	}))).filter((e) => e !== null);
	return {
		...e,
		items: r,
		coverUnverified: n,
		coverOmitted: r.length < e.items.length
	};
}
function hi() {
	let e = new URLSearchParams(location.search);
	return {
		performer: e.get("performer") || "",
		actress: e.get("actress") || "",
		date: e.get("date") || "",
		maker: e.get("maker") || "",
		genre: e.get("genre") || "",
		page: Math.max(1, Math.floor(Number(e.get("page"))) || 1)
	};
}
var gi = ["release", "dur"], _i = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
});
function vi(e, { sort: t, dir: n }) {
	if (t === "release" && n === "desc") return e;
	let r = (e) => t === "dur" ? e.duration : t === "code" ? e.code : e.date;
	return [...e].sort((e, t) => {
		let i = r(e), a = r(t);
		if (!i || !a) return Number(!i) - Number(!a);
		let o = typeof i == "number" && typeof a == "number" ? i - a : _i.compare(String(i), String(a));
		return n === "asc" ? o : -o;
	});
}
function yi(e) {
	return e ? e.split(",") : [];
}
function bi(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = n.get(r.name);
		(!e || !t.includes(e.id) && t.includes(r.id)) && n.set(r.name, r);
	}
	return [...n.values()];
}
function xi({ filters: e, data: t, people: n, selected: r, personLabel: i, pending: a, error: o, go: s, close: c }) {
	let [u, d] = (0, Q.useState)(i), f = tr("online-performer", u, fi), p = (t, n) => {
		s({
			...e,
			performer: t,
			actress: n,
			page: 1
		}), c();
	};
	return /* @__PURE__ */ (0, $.jsxs)(we, {
		"aria-label": X("follow:addJavFeed.actressName"),
		className: "py-3 outline-none",
		children: [/* @__PURE__ */ (0, $.jsxs)("form", {
			className: "flex flex-col gap-3 px-3",
			onSubmit: (t) => {
				t.preventDefault();
				let n = u.trim();
				n === i ? p(e.performer, r) : p(n, "");
			},
			"data-copy-interact": "",
			children: [
				/* @__PURE__ */ (0, $.jsx)(ue, {
					size: "small",
					label: X("follow:addJavFeed.actressName"),
					value: u,
					onChange: d,
					maxLength: 120,
					ref: f.bind
				}),
				f.list,
				!a && t && t.performer_options.length > 1 ? /* @__PURE__ */ (0, $.jsx)(G, {
					size: "sm",
					"aria-label": X("catalog:javOnline.performerPage"),
					prefix: X("catalog:javOnline.performerPage"),
					selectedKey: t.selected_actress,
					onSelectionChange: (t) => {
						t !== null && p(e.performer, String(t));
					},
					children: t.performer_options.map((e) => /* @__PURE__ */ (0, $.jsx)(Re, {
						id: e.id,
						children: Y({
							...e,
							id: e.entity_id,
							dmm_id: e.id
						})
					}, e.id))
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex justify-end gap-2",
					children: [e.performer || e.actress ? /* @__PURE__ */ (0, $.jsx)(l, {
						size: "small",
						variant: "ghost",
						type: "button",
						onClick: () => p("", ""),
						children: X("catalog:rangeFilter.clear")
					}) : null, /* @__PURE__ */ (0, $.jsx)(l, {
						size: "small",
						type: "submit",
						children: X("follow:shared.search")
					})]
				})
			]
		}), a || n.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "mt-2",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "mb-1 px-3 text-caption-1-regular text-text-secondary",
				children: X("catalog:javOnline.facetScope")
			}), /* @__PURE__ */ (0, $.jsx)(I, {
				pending: a,
				withAvatar: !0,
				choices: n.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: Y(t),
					searchTerms: [
						t.name,
						t.source_name || "",
						t.source_zh_cn || ""
					],
					selected: e === r,
					leading: /* @__PURE__ */ (0, $.jsx)(S, { person: t })
				})),
				onSelect: (e) => {
					let t = n.find((t) => t.id === e)?.value;
					t && p(e === r ? "" : t.source_name || t.name, e === r ? "" : e);
				}
			})]
		}) : o ? /* @__PURE__ */ (0, $.jsx)("div", {
			className: "px-3 pt-2",
			children: /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "error",
				children: Pt(o)
			})
		}) : null]
	});
}
function Si({ navigate: e, query: t = "" }) {
	let n = rr(), [r, i] = (0, Q.useState)(hi), [o, s] = (0, Q.useState)(ln), [c, u] = (0, Q.useState)(() => new URLSearchParams(location.search).get("code") || ""), [d, f] = (0, Q.useState)(() => {
		let { release: e, dur: t } = bn(new URLSearchParams(location.search).get("column_filters") || void 0);
		return {
			release: e,
			dur: t
		};
	}), [p, m] = (0, Q.useState)(un), [g, _] = (0, Q.useState)({}), [v, y] = (0, Q.useState)(""), x = rt();
	(0, Q.useSyncExternalStore)(x.subscribe, x.version, x.version);
	let S = er(), E = Jt(), D = st(Ut({
		active: !0,
		home: !1,
		portrait: !1
	})), ee = X("catalog:javTabs.online"), te = X("catalog:shared.performers"), O = X("catalog:shared.label"), k = X("catalog:shared.tags"), A = X("catalog:catalogList.releaseDate"), j = cr(), M = sr({
		queryKey: ["jav-catalog", r],
		retry: !1,
		refetchOnWindowFocus: !1,
		staleTime: 3e5,
		placeholderData: en,
		queryFn: async ({ signal: e }) => mi(await nt(`/api/jav/catalog?${new URLSearchParams({
			...r,
			page: String(r.page)
		})}`, e), e)
	}), N = M.isPending || M.isPlaceholderData, F = M.isPending, re = M.data ? void 0 : M.error;
	(0, Q.useEffect)(() => {
		let e = M.data;
		if (N || !e || e.page === r.page) return;
		let t = {
			...r,
			page: e.page
		};
		j.setQueryData(["jav-catalog", t], e), i(t), Z({ page: e.page > 1 ? String(e.page) : "" });
	}, [
		r,
		M.data,
		j,
		N
	]);
	let I = (e, t = {}) => {
		i(e), Z({
			...e,
			...t,
			page: e.page > 1 ? String(e.page) : ""
		});
	}, oe = (e, t) => {
		s({
			sort: e,
			dir: t
		}), Z({
			sort: e === "release" ? "" : e,
			dir: t === "asc" ? "asc" : ""
		});
	}, le = ar(), ue = ar(), pe = ar(), he = (0, Q.useRef)(null), _e = (0, Q.useRef)(null), ye = ir(p), be = (e) => {
		m(e), Z({ status: e === "all" ? "" : e });
	}, xe = !!(r.performer || r.actress), Se = xe ? "online-performer" : r.maker ? "online-studio" : r.genre ? "online-tags" : "", Ce = v || Se, we = pr(_e, he, "[data-glide-anchor]", Ce), R = (e) => ({
		anchor: Ce === e,
		onPointerEnter: we.hover,
		onOpenChange: (t) => y((n) => t ? e : n === e ? "" : n)
	}), z = r.actress || (N ? "" : M.data?.selected_actress || ""), B = M.data?.items ?? pi, V = (0, Q.useMemo)(() => {
		let e = t.toLocaleLowerCase();
		return e ? B.filter((t) => [
			t.code,
			t.title,
			t.studio?.name,
			t.studio?.source_name,
			...t.people.flatMap((e) => [
				e.name,
				e.source_name,
				e.source_zh_cn,
				Y(e)
			]),
			...t.tags.flatMap((e) => [e.name, e.source_name])
		].join(" ").toLocaleLowerCase().includes(e)) : B;
	}, [
		B,
		t,
		n
	]), H = yi(r.genre), Oe = Br(V, (e) => e.people, (e) => e.dmm_id, [z]), U = Br(V, (e) => e.studio ? [e.studio] : [], (e) => e.id, [r.maker]), ke = Br(V, (e) => e.tags, (e) => e.id, H), Ae = /* @__PURE__ */ new Map();
	for (let { value: e } of ke) Ae.set(e.name, (Ae.get(e.name) || 0) + 1);
	let je = ke.map(({ id: e, value: t, count: n }) => ({
		id: e,
		label: t.name,
		searchTerms: [t.source_name],
		count: n,
		selected: H.includes(e),
		content: (Ae.get(t.name) || 0) > 1 && t.source_name !== t.name ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [t.name, /* @__PURE__ */ (0, $.jsx)("span", {
			className: "ml-2 text-caption-1-regular text-text-secondary",
			children: t.source_name
		})] }) : void 0
	})), W = new Set(bi(ke.map(({ value: e }) => e), H).map((e) => e.id)), Me = je.filter((e) => W.has(e.id)), Ne = Oe.find((e) => e.id === z)?.value, Pe = M.data?.performer_options.find((e) => e.id === z), Fe = Ne ? Y(Ne) : Pe ? Y({
		...Pe,
		id: Pe.entity_id,
		dmm_id: Pe.id
	}) : At(r.performer || z), Ie = U.find((e) => e.id === r.maker)?.value.name || g[`studio:${r.maker}`] || r.maker, G = (e) => ke.find((t) => t.id === e)?.value.name || g[`tag:${e}`] || e, Re = (e) => {
		let t = e.dmm_id === z;
		I({
			...r,
			performer: t ? "" : e.source_name || e.name,
			actress: t ? "" : e.dmm_id || "",
			page: 1
		});
	}, ze = (e) => {
		let t = U.find((t) => t.id === e)?.value;
		t && _((n) => ({
			...n,
			[`studio:${e}`]: t.name
		})), I({
			...r,
			maker: e === r.maker ? "" : e,
			page: 1
		});
	}, K = (e) => {
		let t = H.includes(e);
		e && !t && _((t) => ({
			...t,
			[`tag:${e}`]: G(e)
		}));
		let n = e ? t ? H.filter((t) => t !== e) : [...H, e] : [];
		I({
			...r,
			genre: n.join(","),
			page: 1
		});
	}, Be = r.date ? { range: {
		min: r.date,
		max: r.date
	} } : d.release, Ve = (e, t) => {
		f(e);
		let n = { column_filters: yr({ release: e.release }, "dur", e.dur) };
		t ? I(t, n) : Z(n);
	}, Ue = (e, t) => {
		let n = e === "release" && t?.range.min === t?.range.max ? String(t?.range.min || "") : "";
		Ve({
			...d,
			[e]: n ? void 0 : t
		}, e === "release" && n !== r.date ? {
			...r,
			date: n,
			page: 1
		} : void 0);
	}, We = (e) => {
		u(e), Z({ code: e });
	}, Ge = (e, t) => /* @__PURE__ */ (0, $.jsx)(C, {
		id: e,
		orderKey: "performer",
		label: te,
		active: xe,
		toolbar: t,
		view: t ? R(e) : void 0,
		children: (e) => /* @__PURE__ */ (0, $.jsx)(xi, {
			filters: r,
			data: M.data,
			people: Oe,
			selected: z,
			personLabel: Fe,
			pending: N,
			error: re,
			go: I,
			close: e
		})
	}), Ke = (e, t) => /* @__PURE__ */ (0, $.jsx)(ie, {
		id: e,
		orderKey: "studio",
		toolbar: t,
		view: t ? R(e) : void 0,
		label: O,
		active: !!r.maker,
		hint: X("catalog:javOnline.facetScope"),
		onSelect: ze,
		onClear: r.maker ? () => ze("") : void 0,
		pending: N,
		error: re,
		withAvatar: !0,
		choices: U.map(({ id: e, value: t, count: n }) => ({
			id: e,
			label: t.name,
			searchTerms: [t.source_name],
			count: n,
			selected: e === r.maker,
			leading: /* @__PURE__ */ (0, $.jsx)(w, { studio: t })
		}))
	}), Je = (e, t) => /* @__PURE__ */ (0, $.jsx)(ie, {
		id: e,
		orderKey: "tags",
		toolbar: t,
		view: t ? R(e) : void 0,
		label: k,
		active: !!r.genre,
		hint: X("catalog:javOnline.facetScope"),
		onSelect: K,
		onClear: H.length ? () => K("") : void 0,
		pending: N,
		error: re,
		choices: je
	}), Xe = (e) => {
		e === "performer" ? I({
			...r,
			performer: "",
			actress: "",
			page: 1
		}) : e === "maker" ? I({
			...r,
			maker: "",
			page: 1
		}) : e === "release" || e === "dur" ? Ue(e, void 0) : e === "code" && We("");
	}, Ze = [];
	xe && Ze.push({
		kind: "clear",
		key: "performer",
		label: `${te} ${Fe}`
	}), r.maker && Ze.push({
		kind: "clear",
		key: "maker",
		label: `${O} ${Ie}`
	});
	for (let e of gi) {
		let t = e === "release" ? Be : d.dur;
		t && Ze.push({
			kind: "clear",
			key: e,
			label: `${e === "release" ? A : X("catalog:catalogList.duration")} ${dt(ut[e], t.range)}`
		});
	}
	c && Ze.push({
		kind: "clear",
		key: "code",
		label: `${X("catalog:shared.code")} ${c}`
	});
	for (let e of H) Ze.push({
		kind: "untag",
		key: e,
		label: G(e)
	});
	let Qe = p !== "all" || !!(c || d.dur || !r.date && d.release), q = (0, Q.useMemo)(() => N ? [] : vi(Qe ? V.filter((e) => (p === "all" || e.pre_order === (p === "preOrder")) && (!c || Qr(e.code, c)) && (r.date || !d.release || vr("date", d.release.range, e.date)) && (!d.dur || vr("duration", d.dur.range, e.duration))) : V, o).map((e, t) => {
		let n = bi(e.tags, yi(r.genre));
		return {
			id: t + 1,
			catalogId: e.id,
			code: e.code,
			title: e.title,
			performer_refs: e.people,
			performers: "",
			studio: e.studio?.name || "",
			studio_ref: e.studio || void 0,
			studioOption: e.studio,
			tagOptions: n,
			tags: n.map((e) => e.name),
			duration: e.duration,
			release_date: e.date,
			link: e.url,
			cover_url: e.cover_url,
			online_cover_url: e.cover_url,
			has_cover: !1,
			wanted: !1,
			preOrder: e.pre_order
		};
	}), [
		N,
		Qe,
		V,
		p,
		c,
		r.date,
		r.genre,
		d.release,
		d.dur,
		o
	]), $e = (0, Q.useMemo)(() => q.filter((e) => e.code), [q]);
	Dr($e);
	let et = Er(!N && $e.length > 0), tt = o.sort !== "release" || o.dir === "asc", it = S === "list" && (N || !!M.data), at = M.data && !N && !q.length && !M.error && !M.data.coverUnverified ? /* @__PURE__ */ (0, $.jsx)(ne, {
		icon: P,
		title: X(V.length || t ? "catalog:javOnline.noPageMatches" : M.data.total ? "catalog:javOnline.noCoveredWorks" : "catalog:javOnline.noMatches"),
		actions: V.length || t ? /* @__PURE__ */ (0, $.jsx)(l, {
			size: "small",
			onClick: () => {
				m("all"), u(""), f({
					release: void 0,
					dur: void 0
				}), Z({
					q: "",
					status: "",
					code: "",
					column_filters: ""
				});
			},
			children: X("catalog:shared.clearFilters")
		}) : null,
		children: null
	}) : null;
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": ee,
		"aria-busy": N,
		className: "flex min-w-0 flex-col gap-4",
		children: [
			F ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: qt() }
			}) : Oe.length || U.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-catalog-tiers": "",
				className: de,
				children: [Oe.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: le,
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByActress"),
					children: Oe.map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(Vr, {
						person: t,
						count: n,
						pressed: e === z,
						onClick: () => Re(t)
					}, e))
				}) : null, U.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: ue,
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByLabel"),
					children: U.map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(Ur, {
						studio: t,
						count: n,
						pressed: e === r.maker,
						onClick: () => ze(e),
						showCount: !1
					}, e))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ae, {
				label: X("catalog:catalogFilter.filterAndSort"),
				topLabel: X("catalog:catalogFilter.viewsAndTags"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				busy: N,
				panes: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [ye.pane, /* @__PURE__ */ (0, $.jsx)("span", {
					ref: _e,
					"data-view-glide": "",
					"aria-hidden": "true"
				})] }),
				top: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: pe,
					"data-catalog-scroll": "",
					children: [ye.choices(X("catalog:javOnline.pageStatus"), Ee.map(([e, t]) => ({
						key: e,
						label: X(t),
						attrs: { "data-online-status": e }
					})), be), F ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": ge,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Zt() }
					}) : /* @__PURE__ */ (0, $.jsx)(se, {
						choices: Me,
						onSelect: K
					})]
				}),
				bottom: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
					"data-catalog-summary": "",
					children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							"data-catalog-readout": "",
							children: N ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-skeleton": "count",
								"aria-hidden": !0,
								className: "skeleton-sheen inline-block h-3.5 w-28 rounded-md"
							}) : M.data && (M.data.coverOmitted || Qe || t) ? X("catalog:javOnline.coveredCount", {
								shown: q.length,
								total: M.data.total
							}) : X("catalog:countLabel.works", { count: M.data?.total || 0 })
						}),
						tt ? /* @__PURE__ */ (0, $.jsx)("span", {
							className: "whitespace-nowrap text-caption-1-regular text-text-secondary",
							children: X("catalog:javOnline.localSort")
						}) : null,
						Qe ? /* @__PURE__ */ (0, $.jsx)("span", {
							className: "whitespace-nowrap text-caption-1-regular text-text-secondary",
							children: X("catalog:javOnline.pageFilters")
						}) : null,
						!it && /* @__PURE__ */ (0, $.jsx)(ve, { tab: "online" })
					]
				}), /* @__PURE__ */ (0, $.jsx)(ce, {
					tools: /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: /* @__PURE__ */ (0, $.jsx)(h, { cardLayout: /* @__PURE__ */ (0, $.jsx)(Le, {
						label: X("catalog:entityFilter.javCardLayout"),
						value: E,
						options: fe,
						onChange: Kn
					}) }) }),
					fieldGroup: {
						ref: he,
						role: "group",
						"aria-label": X("catalog:javDiscover.filtersLabel"),
						onPointerLeave: we.leave
					},
					fields: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						Ge("online-performer", !0),
						Ke("online-studio", !0),
						Je("online-tags", !0)
					] }),
					sorts: /* @__PURE__ */ (0, $.jsx)(He, {
						group: "javOnline",
						sorts: L.map(([e, t]) => ({
							key: e,
							label: X(t),
							ariaLabel: X(t),
							pressed: o.sort === e,
							dir: o.dir
						})),
						onSort: (e, t) => oe(e, t),
						filters: {
							release: {
								active: !!Be,
								required: !0,
								shouldCloseOnInteractOutside: fn,
								render: (e) => /* @__PURE__ */ (0, $.jsx)(Ye, {
									label: A,
									kind: "date",
									value: Be,
									rangeValues: V.map((e) => e.date),
									onChange: (t) => {
										Ue("release", t), e();
									}
								})
							},
							dur: {
								active: !!d.dur,
								render: (e) => /* @__PURE__ */ (0, $.jsx)(Ye, {
									label: X("catalog:catalogList.duration"),
									kind: "duration",
									value: d.dur,
									onChange: (t) => {
										Ue("dur", t), e();
									}
								})
							},
							code: {
								active: !!c,
								render: (e) => /* @__PURE__ */ (0, $.jsx)($r, {
									value: c,
									onChange: (t) => {
										We(t), e();
									}
								})
							}
						}
					})
				})] })
			}),
			Ze.length ? /* @__PURE__ */ (0, $.jsx)(T, {
				items: Ze,
				hidden: !1,
				actions: {
					toggleTag: K,
					clearFilter: Xe,
					clearAll: () => {
						u(""), f({
							release: void 0,
							dur: void 0
						}), I({
							performer: "",
							actress: "",
							maker: "",
							genre: "",
							date: "",
							page: 1
						}, {
							code: "",
							column_filters: ""
						});
					}
				}
			}) : null,
			N ? /* @__PURE__ */ (0, $.jsx)(a, {
				role: "status",
				children: X("catalog:javOnline.loading")
			}) : null,
			M.error ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "error",
				title: X("catalog:javOnline.failed"),
				action: /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "secondary",
					onClick: () => void M.refetch(),
					children: X("catalog:shared.retryNow")
				}),
				children: Pt(M.error)
			}) : null,
			M.data?.coverUnverified && !N ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "neutral",
				action: /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "secondary",
					onClick: () => void M.refetch(),
					children: X("catalog:shared.retryNow")
				}),
				children: X("catalog:javOnline.coverUnverified")
			}) : null,
			it ? /* @__PURE__ */ (0, $.jsx)(di, {
				items: q,
				waiting: N,
				javImage: x.value.javImage,
				empty: at,
				maker: r.maker,
				genres: H,
				sorting: o,
				onSort: oe,
				headers: {
					people: Ge("online-column-performer", !1),
					studio: Ke("online-column-studio", !1),
					tags: Je("online-column-tags", !1),
					release: /* @__PURE__ */ (0, $.jsx)(qe, {
						id: "online-column-release",
						label: A,
						kind: "date",
						value: Be,
						rangeValues: V.map((e) => e.date),
						onChange: (e) => Ue("release", e)
					}),
					dur: /* @__PURE__ */ (0, $.jsx)(qe, {
						id: "online-column-duration",
						label: X("catalog:catalogList.duration"),
						kind: "duration",
						value: d.dur,
						onChange: (e) => Ue("dur", e)
					}),
					code: /* @__PURE__ */ (0, $.jsx)(C, {
						id: "online-column-code",
						label: X("catalog:shared.code"),
						active: !!c,
						children: (e) => /* @__PURE__ */ (0, $.jsx)($r, {
							value: c,
							onChange: (t) => {
								We(t), e();
							}
						})
					})
				},
				onFilter: Re,
				onStudio: ze,
				onTag: K
			}) : at,
			S === "cards" && N ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: sn(D) }
			}) : null,
			S === "cards" && q.length > 0 ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-grid": "",
				className: me,
				style: { "--card-ratio": D },
				...et,
				children: q.map((t) => /* @__PURE__ */ (0, $.jsx)(Xr, {
					item: t,
					layout: E,
					javImage: x.value.javImage,
					readOnly: !0,
					navigate: e,
					onFilterPerson: Re,
					tag: H.map(G),
					onTag: (e) => {
						let n = t.tagOptions.find((t) => t.name === e);
						(!e || n) && K(n?.id || "");
					},
					studioFilter: t.studioOption ? {
						selected: r.maker === t.studioOption.id,
						onPress: () => ze(t.studioOption.id),
						entityId: t.studioOption.entity_id
					} : void 0,
					badge: t.preOrder ? /* @__PURE__ */ (0, $.jsx)(b, {
						variant: "caption",
						color: "neutral",
						children: X("catalog:javOnline.preOrder")
					}) : void 0
				}, t.catalogId))
			}) : null,
			M.data && !N && M.data.pages > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-end gap-x-4 gap-y-2",
				children: [M.data.total > M.data.pages * M.data.size ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "jav.online.pageLimit",
					className: "text-caption-1-regular text-text-secondary",
					children: X("catalog:javOnline.pageLimit", { count: M.data.pages })
				}) : null, /* @__PURE__ */ (0, $.jsx)(De, {
					label: ee,
					page: M.data.page,
					pages: M.data.pages,
					onPage: (e) => I({
						...r,
						page: e
					})
				})]
			}) : null
		]
	});
}
// src/react/jav/jav-page.tsx
var Ci = Gn("x"), wi = Gn("refresh-cw");
function Ti({ tab: e, readOnly: t, navigate: n, receipt: r }) {
	let [i, a] = (0, Q.useState)(null), o = or(), s = new URLSearchParams(o.search), c = (0, Q.useRef)("");
	o.pathname === "/jav" && Xt(s.get("tab")) === e && (c.current = s.get("q") || "");
	let l = c.current, u = (e) => Z({ q: e });
	return /* @__PURE__ */ (0, $.jsx)(Or, {
		readOnly: t,
		receipt: r,
		dock: e !== "wants",
		children: /* @__PURE__ */ (0, $.jsxs)("div", {
			className: pe,
			children: [e === "releases" ? /* @__PURE__ */ (0, $.jsx)(si, {
				readOnly: t,
				receipt: r,
				resource: a,
				query: l.trim(),
				navigate: n,
				clearText: () => u("")
			}) : e === "discover" ? /* @__PURE__ */ (0, $.jsx)(ki, {
				readOnly: t,
				receipt: r,
				resource: a,
				query: l.trim(),
				navigate: n,
				clearText: () => u("")
			}) : e === "online" ? /* @__PURE__ */ (0, $.jsx)(Si, {
				navigate: n,
				query: l.trim()
			}) : /* @__PURE__ */ (0, $.jsx)(Fr, {
				readOnly: t,
				toast: r,
				query: l.trim(),
				clearQuery: () => u("")
			}), /* @__PURE__ */ (0, $.jsx)(x, {
				prefill: i,
				close: () => a(null),
				receipt: r
			})]
		})
	}, e);
}
var Ei = {
	release: "release_date",
	dur: "duration",
	score: "source_score",
	taste: "taste_score"
}, Di = 24;
function Oi(e) {
	return Tt(e.performer_refs, e.performers).map((t) => ({
		...t,
		avatar_code: e.code
	}));
}
function ki({ readOnly: e, receipt: t, resource: n, query: r, navigate: i, clearText: a }) {
	let o = new URLSearchParams(location.search), [s, c] = (0, Q.useState)(() => o.get("scope") === "library" ? "library" : "external"), [d, f] = (0, Q.useState)(() => o.get("tag") || ""), [p, m] = (0, Q.useState)(() => o.get("performer") || ""), [g, _] = (0, Q.useState)(() => o.get("code") || ""), [v, y] = (0, Q.useState)(() => o.get("studio") || ""), [x, T] = (0, Q.useState)(() => bn(o.get("column_filters") || void 0)), [E, O] = (0, Q.useState)(() => Ot(o).sort), [k, A] = (0, Q.useState)(() => Ot(o).direction === "asc"), M = (e = {}) => {
		f(""), m(""), y(""), _(""), T({}), Z({
			tag: "",
			performer: "",
			studio: "",
			code: "",
			column_filters: "",
			...e
		});
	}, N = (e) => {
		e !== s && (c(e), M({ scope: e === "external" ? "" : e }));
	}, F = (e) => {
		f(e), Z({ tag: e });
	}, I = (e) => {
		m(e), Z({ performer: e });
	}, le = (e) => {
		y(e), Z({ studio: e });
	}, ue = (e) => {
		_(e), Z({ code: e });
	}, pe = (e, t) => {
		let n = yr(x, e, t);
		T(bn(n)), Z({ column_filters: n });
	}, he = (e, t) => {
		O(e), A(t === "asc"), Z({
			sort: e === "taste" ? "" : e,
			dir: t === "asc" ? t : ""
		});
	}, _e = (0, Q.useRef)(null), ye = (0, Q.useRef)(null), xe = ar(), Se = ar(), Ce = pr(_e, ye, "[aria-checked=\"true\"]", s), we = (0, Q.useRef)(null);
	(0, Q.useEffect)(() => {
		let e = [...we.current?.querySelectorAll("[data-catalog-scroll],[data-filter-row=\"bottom\"]") || []].map((e) => _r(e, { drag: !0 }));
		return () => e.forEach((e) => e.destroy());
	}, []);
	let L = rt();
	(0, Q.useSyncExternalStore)(L.subscribe, L.version, L.version);
	let Ee = Jt(), R = er(), z = (0, Q.useRef)(null), [B, V] = ur(te), De = st(Ut({
		active: !0,
		home: !1,
		portrait: !1
	})), H = k ? "asc" : "desc", U = sr({
		queryKey: Dt(s, E, H),
		retry: !1,
		refetchOnWindowFocus: !1,
		queryFn: ({ signal: e }) => It(s, e, {
			sort: E,
			direction: H
		})
	}), ke = U.data?.metadata_job, Ae = (0, Q.useRef)(!1);
	Ae.current = ke?.status === "running";
	let je = sr({
		queryKey: D,
		retry: !1,
		refetchOnWindowFocus: !1,
		enabled: s === "external",
		queryFn: ({ signal: e }) => Lt(e),
		refetchInterval: on(() => Ae.current)
	}), W = je.data && je.dataUpdatedAt >= U.dataUpdatedAt ? je.data.metadata_job : ke, Me = (e) => e ? `${e.job_id}:${e.status}` : "", Ne = (0, Q.useRef)(""), Pe = (0, Q.useRef)(""), Fe = je.data?.metadata_job;
	(0, Q.useEffect)(() => {
		let e = Me(Fe), t = Pe.current.endsWith(":running") && Fe && Fe.status !== "running";
		Pe.current = e, t && e !== Ne.current && U.refetch();
	}, [Me(Fe)]);
	let Ie = $n(), G = $n(), Re = (0, Q.useRef)("start"), ze = async (e, t) => {
		let n = await ht(e, {
			sort: E,
			direction: H,
			jobId: W?.job_id
		}, t);
		e !== "start" && await U.refetch({
			cancelRefetch: !0,
			throwOnError: !0
		}), await _n.cancelQueries({ queryKey: D }), Ne.current = Me(n.metadata_job), _n.setQueryData(D, n);
	}, K = (e) => {
		G.busy || (Re.current = e, G.run(e, (t) => ze(e === "start" ? "start" : e === "stop" ? "cancel" : "refresh", t), () => {}));
	}, Be = (0, Q.useRef)(!1), Ve = s === "external" && W?.status !== "running" && (U.data?.items || []).some((e) => e.metadata_state === "pending" || e.metadata_state === "stale");
	(0, Q.useEffect)(() => {
		Ve && !Be.current && (Be.current = !0, K("start"));
	}, [Ve]);
	let Ue = U.data?.items || [], We = Br(Ue, (e) => e.tags || [], (e) => e, [d]).map(({ id: e, count: t }) => ({
		id: e,
		label: e,
		count: t,
		selected: d === e
	})), Ge = Br(Ue, Oi, (e) => e.name, [p]), Ke = Br(Ue, (e) => e.studio_ref ? [e.studio_ref] : e.studio ? [{
		name: e.studio,
		has_logo: !1
	}] : [], (e) => e.name, [v]), qe = (e) => F(d === e ? "" : e), Je = (e) => I(p === e ? "" : e), Ze = (e) => le(v === e ? "" : e), Qe = !!(r || d || p || v || g || x.release || x.dur || x.score || x.taste), q = () => {
		M(), r && a();
	}, $e = Ue.filter((e) => (!d || e.tags?.includes(d)) && (!g || Qr(e.code, g)) && (!p || Oi(e).some((e) => e.name === p)) && (!v || (e.studio_ref?.name || e.studio) === v) && Object.keys(Ei).every((t) => {
		let n = x[t], r = t === "taste" ? e.taste_score ?? e.score : e[Ei[t]];
		return !n || vr(ut[t], n.range, r);
	}) && (!r || [
		e.code,
		e.title,
		e.performers,
		e.studio,
		...e.tags || [],
		...(e.performer_refs || []).map((e) => e.name)
	].join(" ").toLocaleLowerCase().includes(r.toLocaleLowerCase()))), nt = (e, t) => ({
		active: !!x[e],
		shouldCloseOnInteractOutside: e === "release" ? fn : void 0,
		render: (n) => /* @__PURE__ */ (0, $.jsx)(Ye, {
			label: t,
			kind: ut[e],
			value: x[e],
			rangeValues: e === "release" ? Ue.map((e) => e.release_date) : void 0,
			onChange: (t) => {
				pe(e, t), n();
			}
		})
	}), it = (e, t) => {
		let n = nt(e, t);
		return /* @__PURE__ */ (0, $.jsx)(C, {
			id: `discover-column-${e}`,
			label: t,
			active: n.active,
			shouldCloseOnInteractOutside: n.shouldCloseOnInteractOutside,
			children: n.render
		});
	}, ot = (e) => /* @__PURE__ */ (0, $.jsx)($r, {
		value: g,
		onChange: (t) => {
			ue(t), e();
		}
	}), J = U.isPending, Y = J || s === "external" && !We.length && W?.status === "running", ct = U.data ? void 0 : U.error, lt = (e) => {
		let t = e ? "jav-discover" : "discover-column";
		return {
			people: /* @__PURE__ */ (0, $.jsx)(ie, {
				id: `${t}-performers`,
				orderKey: "performer",
				toolbar: e,
				label: X("catalog:shared.performers"),
				active: !!p,
				pending: J,
				error: ct,
				withAvatar: !0,
				choices: Ge.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: jt("performer", t.name, t.id),
					searchTerms: [t.name],
					selected: p === e,
					leading: /* @__PURE__ */ (0, $.jsx)(S, { person: t })
				})),
				onSelect: (e) => I(p === e ? "" : e),
				onClear: p ? () => I("") : void 0
			}),
			studio: /* @__PURE__ */ (0, $.jsx)(ie, {
				id: `${t}-studios`,
				orderKey: "studio",
				toolbar: e,
				label: X("catalog:shared.label"),
				active: !!v,
				pending: J,
				error: ct,
				withAvatar: !0,
				choices: Ke.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: t.name,
					selected: v === e,
					leading: /* @__PURE__ */ (0, $.jsx)(w, { studio: t })
				})),
				onSelect: (e) => le(v === e ? "" : e),
				onClear: v ? () => le("") : void 0
			}),
			tags: /* @__PURE__ */ (0, $.jsx)(ie, {
				id: `${t}-tags`,
				orderKey: "tags",
				toolbar: e,
				label: X("catalog:shared.tags"),
				active: !!d,
				pending: Y,
				error: ct,
				choices: We,
				onSelect: qe,
				onClear: d ? () => F("") : void 0
			})
		};
	}, dt = lt(!0), ft = (e) => {
		Ie.run(String(e.id), (t) => tt({ code: e.code }, t), () => {
			t(X("catalog:javWant.added")), Gt(), U.refetch();
		});
	}, pt = Math.max(0, Math.ceil($e.length / B.pageSize) - 1), mt = Math.min(B.pageIndex, pt), gt = mt * B.pageSize, _t = R === "list" ? $e.slice(gt, gt + B.pageSize) : $e;
	Dr(_t);
	let vt = Er(!J), yt = !J && !U.error && !$e.length ? /* @__PURE__ */ (0, $.jsx)(ne, {
		icon: P,
		title: X(Qe ? "catalog:javDiscover.noMatches" : "catalog:javDiscover.noTasteMatches"),
		actions: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(u, {
			size: "small",
			href: "/taste",
			variant: "secondary",
			children: X("catalog:javDiscover.viewTaste")
		}), Qe ? /* @__PURE__ */ (0, $.jsx)(l, {
			variant: "primary",
			size: "small",
			onClick: q,
			children: X("catalog:shared.clearFilters")
		}) : s === "library" ? /* @__PURE__ */ (0, $.jsx)(u, {
			variant: "primary",
			size: "small",
			href: "/",
			children: X("catalog:entityPage.browseCollection")
		}) : /* @__PURE__ */ (0, $.jsx)(u, {
			variant: "primary",
			size: "small",
			href: "/jav?tab=online",
			children: X("catalog:javTabs.online")
		})] }),
		children: X(Qe ? "catalog:javDiscover.clearFiltersHint" : s === "library" ? "catalog:javDiscover.libraryEmptyHint" : "catalog:javDiscover.externalEmptyHint")
	}) : null;
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		ref: we,
		"aria-label": X("catalog:shared.recommendedForYou"),
		"aria-busy": J,
		className: "flex min-w-0 flex-col gap-4",
		children: [
			J ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: qt() }
			}) : Ge.length || Ke.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-catalog-tiers": "",
				"data-discover-tiers": "",
				className: de,
				children: [Ge.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: xe,
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByActress"),
					children: Ge.slice(0, Di).map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(Vr, {
						person: t,
						count: n,
						pressed: p === e,
						onClick: () => Je(e)
					}, e))
				}) : null, Ke.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: Se,
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByLabel"),
					children: Ke.slice(0, Di).map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(Ur, {
						studio: t,
						count: n,
						pressed: v === e,
						onClick: () => Ze(e)
					}, e))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ae, {
				label: X("catalog:javDiscover.filtersLabel"),
				topLabel: X("catalog:javDiscover.scopeLabel"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				busy: J,
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				panes: /* @__PURE__ */ (0, $.jsx)("span", {
					ref: _e,
					"data-view-glide": "",
					"aria-hidden": "true"
				}),
				top: /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-catalog-scroll": "",
					children: [/* @__PURE__ */ (0, $.jsxs)("div", {
						ref: ye,
						role: "radiogroup",
						"aria-label": X("catalog:javDiscover.scopeLabel"),
						"data-catalog-views": "",
						onPointerLeave: Ce.leave,
						onKeyDown: vn,
						children: [[["external", X("catalog:javDiscover.external")], ["library", X("catalog:javDiscover.library")]].map(([e, t]) => /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							"data-catalog-view": e,
							"data-entity-press": "",
							...yn(s === e),
							onPointerEnter: Ce.hover,
							onClick: () => N(e),
							children: t
						}, e)), Y || We.length ? /* @__PURE__ */ (0, $.jsx)("span", {
							"data-entity-sep": "",
							"aria-hidden": "true"
						}) : null]
					}), Y ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": ge,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Zt() }
					}) : /* @__PURE__ */ (0, $.jsx)(se, {
						choices: We,
						onSelect: qe
					})]
				}),
				bottom: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
					/* @__PURE__ */ (0, $.jsxs)("span", {
						"data-catalog-summary": "",
						children: [/* @__PURE__ */ (0, $.jsx)("span", {
							"data-catalog-readout": "",
							children: J ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-skeleton": "count",
								"aria-hidden": !0,
								className: "relative inline-block h-3.5 w-37.5 rounded-md align-middle skeleton-sheen"
							}) : X("catalog:countLabel.works", { count: $e.length })
						}), /* @__PURE__ */ (0, $.jsx)(be, { currentHref: () => location.pathname + location.search })]
					}),
					R !== "list" && /* @__PURE__ */ (0, $.jsx)(ve, { tab: "discover" }),
					Qe ? /* @__PURE__ */ (0, $.jsx)(re, {
						onPress: q,
						children: X("catalog:shared.clearFilters")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(ce, {
						tools: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [s === "external" ? /* @__PURE__ */ (0, $.jsx)(oe, {
							"data-entity-batch": "",
							"data-jav-metadata-update": "",
							label: W?.status === "running" ? X("catalog:javDiscover.stopUpdating") : X("catalog:javDiscover.updateMetadata"),
							disabled: J,
							"data-skeleton-action": J ? "" : void 0,
							busy: !!G.busy,
							icon: W?.status === "running" ? Ci : wi,
							onPress: () => K(W?.status === "running" ? "stop" : "update")
						}) : null, /* @__PURE__ */ (0, $.jsx)(h, { cardLayout: /* @__PURE__ */ (0, $.jsx)(Le, {
							label: X("catalog:entityFilter.javCardLayout"),
							value: Ee,
							options: fe,
							onChange: Kn
						}) })] }),
						fields: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
							dt.people,
							dt.studio,
							dt.tags
						] }),
						sorts: /* @__PURE__ */ (0, $.jsx)(He, {
							group: "discover",
							sorts: ee.map(([e, t, n]) => ({
								key: e,
								label: t,
								ariaLabel: n,
								pressed: e === E,
								dir: H
							})),
							onSort: (e, t) => he(e, t),
							filters: {
								release_date: nt("release", X("catalog:catalogList.releaseDate")),
								duration: nt("dur", X("catalog:catalogList.duration")),
								source_score: nt("score", X("catalog:javSort.siteRating")),
								taste: nt("taste", X("catalog:javSort.taste")),
								code: {
									active: !!g,
									render: ot
								}
							}
						})
					})
				] })
			}),
			J && R === "cards" ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("catalog:javDiscover.loading"),
				dangerouslySetInnerHTML: { __html: Kt("discover", Ee) }
			}) : null,
			U.error ? /* @__PURE__ */ (0, $.jsx)(Oe, {
				titleKey: "catalog:javDiscover.failed",
				query: U
			}) : null,
			s === "external" && W?.status === "running" ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-jav-metadata": "",
				className: "min-w-0",
				children: /* @__PURE__ */ (0, $.jsx)(Xe, {
					kind: et("jav-discovery-metadata"),
					label: X("catalog:javMetadata.loadingProgress", {
						completed: W.completed,
						count: W.total
					}),
					value: W.completed,
					total: W.total
				})
			}) : null,
			W && W.status !== "running" && (W.status !== "complete" || W.failed > 0) ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "neutral",
				action: /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "secondary",
					...at(G.busy === "retry"),
					"aria-label": X("catalog:javMetadata.retry"),
					onClick: () => K("retry"),
					children: X("catalog:shared.retryNow")
				}),
				children: Qt(W) || X("catalog:javMetadata.progress", {
					completed: W.completed,
					count: W.total
				})
			}) : null,
			s === "external" && G.error ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "error",
				title: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "catalog.javMetadata.requestFailed",
					children: X("catalog:javMetadata.requestFailed")
				}),
				action: /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "secondary",
					size: "small",
					disabled: !!G.busy,
					onClick: () => K(Re.current),
					children: X("catalog:shared.retryNow")
				}),
				children: G.error
			}) : null,
			R === "cards" && yt,
			Ie.error ? /* @__PURE__ */ (0, $.jsx)(Te, {
				tone: "error",
				children: Ie.error
			}) : null,
			R === "list" ? J || U.data ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(ri, {
				empty: yt,
				items: _t,
				waiting: J,
				tableTop: z,
				discovery: {
					sort: E,
					dir: H,
					tag: d,
					headers: {
						...lt(!1),
						release: it("release", X("catalog:catalogList.releaseDate")),
						dur: it("dur", X("catalog:catalogList.duration")),
						score: it("score", X("catalog:javSort.siteRating")),
						taste: it("taste", X("catalog:javSort.taste")),
						code: /* @__PURE__ */ (0, $.jsx)(C, {
							id: "discover-column-code",
							label: X("catalog:shared.code"),
							active: !!g,
							children: ot
						})
					}
				},
				javImage: L.value.javImage,
				readOnly: e,
				navigate: i,
				onTag: qe,
				onSort: (e, t) => {
					e !== "random" && he(e, t);
				},
				wanting: (e) => Ie.busy === String(e.id),
				onWant: ft,
				onResource: (e) => n(qr(e))
			}), J ? null : /* @__PURE__ */ (0, $.jsx)(j, {
				label: X("catalog:javTabs.discover"),
				total: $e.length,
				pagination: {
					pageIndex: mt,
					pageSize: B.pageSize
				},
				onChange: V,
				scrollTarget: z,
				stickyHeader: () => we.current?.querySelector("[data-filter-frame]") ?? null,
				unit: X("catalog:catalogList.footerUnit"),
				pageUnit: X("catalog:catalogList.footerPageUnit")
			})] }) : null : /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-grid": "",
				className: me,
				style: { "--card-ratio": De },
				...vt,
				children: $e.map((t) => {
					let r = xn(t.taste_score ?? t.score), a = [
						r.label,
						X("catalog:javScore.taste", { score: kt(t.taste_score ?? t.score) }),
						U.data?.ranking_method === "mmr" && t.ranking_score != null ? X("catalog:javScore.ranking", { score: kt(t.ranking_score) }) : "",
						t.source_score == null ? "" : X("catalog:javScore.siteRating", { rating: t.source_score.toFixed(1) }),
						...Un(t.reasons, t.reason_codes, t.reason_params)
					].filter(Boolean).join(" · ");
					return /* @__PURE__ */ (0, $.jsx)(Xr, {
						item: t,
						layout: Ee,
						javImage: L.value.javImage,
						readOnly: e,
						navigate: i,
						tag: d,
						onTag: F,
						wanting: Ie.busy === String(t.id),
						onWant: () => ft(t),
						onResource: () => n(qr(t)),
						badge: /* @__PURE__ */ (0, $.jsx)("button", {
							"data-jav-taste-score": "",
							type: "button",
							title: a,
							"aria-label": X("catalog:javScore.badgeLabel", {
								score: r.score,
								label: r.label
							}),
							className: "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
							children: /* @__PURE__ */ (0, $.jsx)(b, {
								color: r.color,
								children: r.label
							})
						})
					}, t.id);
				})
			})
		]
	});
}
export { Ti as JavPage };

//# debugId=31d6793c-e2e6-484b-87bd-f31b5275ecb2