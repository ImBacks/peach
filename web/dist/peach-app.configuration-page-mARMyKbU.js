(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "63a885b4-eb16-4320-9708-b904d978ad96", e._sentryDebugIdIdentifier = "sentry-dbid-63a885b4-eb16-4320-9708-b904d978ad96");
	} catch {}
})();
import { $03e8ab2d84d7657a$export$4338b53315abf666 as e, $0c4a58759813079a$export$4e328f61c538687f as t, $121970af65029459$export$f8aeda7b10753fa1 as n, $12a3c853105e5a70$export$ad991b66133851cf as r, $191c9b6d48a0a4e2$export$294aa081a6c6f55d as i, $1dfb119a85e764e5$export$cc77c4ff7e8673c5 as a, $1f3c3b1a70cec653$export$ff05c3ac10437e03 as o, $23f2114a1b82827e$export$4282f70798064fe0 as s, $23f2114a1b82827e$export$cd4e5573fbe2b576 as c, $23f2114a1b82827e$export$e58f029f0fbfdb29 as l, $2aaf608024c21ca1$export$680ea196effce5f as u, $2aaf608024c21ca1$export$99faa760c7908e4f as d, $2add3ce32c6007eb$export$fedb369cb70207f1 as f, $2c9edc598a03d523$export$420e68273165f4ec as p, $2eb8e6d23f3d0cb0$export$43bb16f9c6d9e3f7 as m, $2ec61d1d4f780267$export$a8a3e93435678ff9 as h, $3274bf1495747a7b$export$5add1d006293d136 as g, $3578607fe3d4b096$export$cfa2225e87938781 as _, $390e54f620492c70$export$f680877a34711e37 as v, $3a442827418ebe87$export$eb2fcfdbd7ba97d4 as y, $3a442827418ebe87$export$f9c6924e160136d1 as b, $3e6197669829fe11$export$40bfa8c7b0832715 as x, $41fb335299a4a39e$export$37fb8590cf2c088c as S, $41fb335299a4a39e$export$f5b8910cec6cf069 as C, $43a3b93638fe5db9$export$75b6ee27786ba447 as w, $51a3e22a5186a962$export$c826860796309d1b as T, $535772f9d2c1f38d$export$2d6ec8fc375ceafa as E, $535772f9d2c1f38d$export$c5251b9e124bf29 as D, $542a13ca2fa5b484$export$5b6b19405a83ff9d as O, $58246871e4652552$export$c9698ec7f05a07e1 as k, $600b3cf69ae46262$export$90fc3a17d93f704c as ee, $60f33508b4cd9d3b$export$85fd5fdf27bacc79 as te, $7230ffa83bc0c2cf$export$2881499e37b75b9a as ne, $7230ffa83bc0c2cf$export$29f1550f4b0d4415 as re, $7230ffa83bc0c2cf$export$4d86445c2cf5e3 as ie, $7230ffa83bc0c2cf$export$9d4c57ee4c6ffdd8 as ae, $7230ffa83bc0c2cf$export$df3a06d6289f983e as oe, $7230ffa83bc0c2cf$export$ef03459518577ad4 as se, $7230ffa83bc0c2cf$export$fabf2dc03a41866e as ce, $72abaeab4d80592f$export$78efe591171d7d45 as le, $757ec6630f26125c$export$e908e06f4b8e3402 as ue, $8296dad1a4c5e0dc$export$8f71654801c2f7cd as de, $84102b64e5ca022f$export$dd0bbc9b26defe37 as fe, $860f7da480e22816$export$b8473d3665f3a75a as pe, $8e9d2fae0ecb9001$export$457c3d6518dd4c6f as me, $93635573935797de$export$80ee6245ec4f29ec as he, $a747a10fe70a57da$export$c17fa47878dc55b6 as ge, $ad063034c8620db8$export$461939dd4422153 as _e, $ad063034c8620db8$export$aa8b41735afcabd2 as ve, $ad063034c8620db8$export$d0bdf45af03a6ea3 as ye, $ad063034c8620db8$export$dbc69fd56b53d5e as be, $b27c684a33948c64$export$2f817fcdc4b89ae0 as xe, $bbaa08b3cd72f041$export$9d1611c77c2fe928 as Se, $c4867b2f328c2698$export$e5c5a5f917a5871c as Ce, $cdaed739b1139372$export$c24727297075ec6a as we, $cf2482eff2eeeec2$export$87b761675e8eaa10 as Te, $cf2482eff2eeeec2$export$f12b703ca79dfbb1 as Ee, $d07e34cce18680fd$export$84c95a83c799e074 as De, $d07e34cce18680fd$export$93522d1a439f3617 as Oe, $d07e34cce18680fd$export$b21e0b124e224484 as ke, $d07e34cce18680fd$export$b4a036af3fc0b032 as Ae, $d07e34cce18680fd$export$d33f79e3ffc3dc83 as je, $d27d541f9569d26d$export$45712eceda6fad21 as Me, $e8ac3c3f5d4bae7f$export$d6875122194c7b44 as Ne, $e969f22b6713ca4a$export$ae780daf29e6d456 as Pe, $ea3928288112382f$export$439d29a4e110a164 as Fe, $eb76cf4feb040f77$export$cd11ab140839f11d as Ie, $ef182bb9912241d8$export$3274cf84b703fff as Le, $efe09c6d1c304b50$export$9afb8bc826b033ea as Re, $f2ff30fde7b014be$export$3ddf2d174ce01153 as ze, $fd2148440a13ec26$export$fc1a364ae1f3ff10 as Be, $fe21c36db05242bb$export$a98f0dcb43a68a25 as Ve, $fe21c36db05242bb$export$d7b12c4107be0d61 as He, ACCENTS as Ue, AILibrarySettings as We, ActionSpinner as Ge, ActivityStatus as Ke, AnimatedItems as qe, AnimatedNumber as Je, ApiError as Ye, Button as A, ButtonLink as Xe, CLOUD_LOCATIONS as Ze, CLOUD_PROXY_HELP as Qe, CONFIGURATION_KEY as $e, CONFIGURATION_SECTIONS as et, CONFIGURATION_URL as tt, CREDENTIAL_STATE as nt, Cell as rt, ChartBackground as it, ChartContainer as at, ChartLegend as ot, ChartLegendContent as st, ChartTip as ct, ChartTooltip as lt, ChartTooltipContent as ut, Checkbox as dt, Chip as ft, CodeBlock as pt, CommandBlock as mt, CommandSteps as ht, ConfigurationChoice as gt, ConfigurationInput as _t, Curve as vt, DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME as yt, DATA_ITEM_INDEX_ATTRIBUTE_NAME as bt, DataLabelColorsContextProvider as xt, DataLabelThemeContextProvider as St, DefaultZIndexes as Ct, DeleteIcon as wt, Disclosure as Tt, EDITION_TONE as Et, ENTRY_LINKS_HELP as Dt, ENTRY_LINKS_HINT as Ot, EmptyState as kt, ErrorText as j, Eu as At, EvilBarChart as jt, ExternalLink as Mt, FOLLOW_CREDENTIALS_KEY as Nt, FOLLOW_CREDENTIALS_KEY$1 as Pt, FOLLOW_INITIAL_RANGE_OPTIONS as Ft, Fact as M, FactList as It, FieldErrorText as Lt, FieldLabel as Rt, FillObjectDefinition as zt, Footer as N, Help as P, HintText as Bt, Input as F, L1 as Vt, LIBRARY_FOLDER_HELP as Ht, LIBRARY_PROCESSING_KEY as Ut, Label as Wt, LabelList as Gt, LabelListFromLabelProp as Kt, Layer as qt, LinkButton as Jt, LoadingIndicator as Yt, MEDIA_PROCESSING_KEY as Xt, MEDIA_PROCESSING_URL as Zt, MEDIA_SOURCE_ICONS as Qt, MENU_POPOVER_SURFACE as $t, NavigationOrderRows as en, Note as I, PICK_FOLDER_URL as tn, POLICY_COLUMNS as nn, POLICY_COVER_NOTE as rn, POLICY_MATRIX as an, POLICY_SUMMARY as on, PathLine as sn, PolarLabelContextProvider as cn, PolarLabelListContextProvider as ln, ProcessingMode as un, Progress as dn, QueryErrorNote as fn, RELEASE_NOTICE_EVENT as pn, REPAIR_CENTER_PATH as mn, RegisterGraphicalItemId as hn, Rows as L, SCHEDULES as gn, SCRAPING_KEY as _n, SCRAPING_SETTINGS_URL as vn, SEGMENT as yn, SEGMENTED_TRACK as bn, SETTINGS_KEY as xn, SETTINGS_URL as Sn, Section as R, SectionSkeleton as Cn, SectionToc as wn, Sector as Tn, SegmentedControl as En, SegmentedControlItem as Dn, SegmentedRadioGroup as On, Select as kn, Select$1 as An, SelectItem as jn, SelectItem$1 as Mn, SetPolarGraphicalItem as Nn, SetPolarLegendPayload as Pn, SetTooltipEntrySettings as Fn, SettingsCard as In, SettingsRow as z, Shape as Ln, SiteLabel as Rn, SortableBoardTabs as zn, SourceLabel as Bn, SourceMark as Vn, Stack as B, StatusLabel as Hn, Switch as V, THUMBNAIL_JOBS_KEY as Un, TIP_SWATCH as Wn, TaskCenterLink as Gn, TaskProgress as Kn, Text as qn, Textarea as Jn, Uz as Yn, ZIndexLayer as Xn, __toESM as Zn, _p as Qn, activityKind as $n, adaptEventsOfChild as er, apiGet as H, apiSend as U, appSettingsStore as tr, applyLabelTheme as nr, arrayTooltipSearcher as rr, bodyFieldErrors as ir, boundedPreference as ar, busyProps as W, cardClass as or, checkClientUpdates as sr, cloudProxySkeleton as cr, clsx as lr, cn$1 as ur, codedText as G, configurationDescriptionKey as dr, confirmModal as fr, createSelector as pr, credentialDone as mr, credentialsSkeleton as hr, cx as gr, d6 as _r, devicesSkeleton as vr, editionName as yr, errorMessage as K, fetchConfiguration as br, fetchCredentials as xr, fetchLibraryProcessing as Sr, fetchMediaProcessing as Cr, fetchSettings as wr, fetchSources as Tr, fetchThumbnailJobs as Er, filledShapeLabelColors as Dr, findAllByType as Or, fmtSize as kr, gB as Ar, get as jr, getActiveStyleOverrides as Mr, getClassNameFromUnknown as Nr, getColorGraphicalItems as Pr, getColorsCount as Fr, getEntryFillId as Ir, getFillUrl as Lr, getIndexedEntryFillObject as Rr, getMaxRadius as zr, getOwnStyles as Br, getPercentValue as Vr, getTooltipNameProp as Hr, getValueByDataKey as Ur, h8 as Wr, hasOwnColors as Gr, i2 as Kr, indexersSkeleton as qr, inputFieldClassName as Jr, interfaceLanguage as Yr, interpolate as Xr, isDataAttribute as Zr, isNumber as Qr, isSvgElementPropKey as $r, javBrowserSkeleton as ei, jobText as ti, joinList as ni, l1 as ri, ledgerBackupsSkeleton as ii, localizedFact as ai, matchAppend as oi, mathSign as si, momentText as ci, motion as li, overlayHost as ui, peachHistory$1 as di, pickServerFolder as fi, polarToCartesian as pi, pollUntil as mi, previewLibraryColor as hi, processingActive as gi, providerIcon as _i, queryClient as vi, randomId as yi, readEntryFill as bi, rememberShape as xi, repositoryDocument as Si, require_jsx_runtime as Ci, require_react as wi, resolveDefaultProps as Ti, restartEffectText as Ei, saveCredential as Di, schedulePollInterval as Oi, sectionTitle as ki, selectActiveTooltipDataKey as Ai, selectActiveTooltipGraphicalItemId as ji, selectActiveTooltipIndex as Mi, selectChartDataAndAlwaysIgnoreIndexes as Ni, selectChartOffsetInternal as Pi, serverLabel as q, serverLabelList as Fi, serverText as Ii, settingsPath as Li, shellNavigate as Ri, sourceDefaultCost as zi, splitFill as Bi, stageText as Vi, svgPropertiesNoEvents as Hi, svgPropertiesNoEventsFromUnknown as Ui, t as J, t3 as Wi, tone as Gi, translateWithNodes as Ki, useAction as Y, useAnimationCallbacks as qi, useAppSelector as Ji, useBackwardsCompatibleTheme as Yi, useClientUpdates as Xi, useDataLabelThemeResolver as Zi, useIndexedLabelThemeResolver as Qi, useLibraryTints as $i, useMouseClickItemDispatch as ea, useMouseEnterItemDispatch as ta, useMouseLeaveItemDispatch as na, useMutation as ra, useOrderedLibraries as ia, usePolarChartLayout as aa, useQuery as X, useQueryClient as oa, useRunSchedule as sa, useSaveSchedule as ca, useSaveSettings as la, useSaveThumbnailMode as ua, useThemeFillObjects as da, we as fa, withoutColors as pa, writeClipboardText as ma, z3 as ha } from "./peach-app.js";
import { useCheckReceipt as ga } from "./peach-app.use-check-receipt-CVw_ZYdx.js";
import { ConnectionStatus as _a } from "./peach-app.connection-status-C8hVIgjG.js";
import { PolarChart as va, defaultPolarChartProps as ya, selectUnfilteredPolarItems as ba } from "./peach-app.PolarChart-CeCYLBHr.js";
import { FolderField as xa, FolderFieldLine as Sa, FolderRow as Ca, MEDIA_SOURCES as wa, MediaReadPolicy as Ta, MediaReadPolicyHelp as Ea, SourceSelect as Da, isCloudSource as Oa, sourceMark as ka, useFolderRows as Aa } from "./peach-app.folder-rows-DnYZvEtf.js";
import { BrowserIcon as ja, browserIconId as Ma } from "./peach-app.browser-icon-N9Od-bAf.js";
import { SourceBrowserLoginButton as Na, SourceBrowserLoginStatus as Pa, sourceBrowserLoginUrl as Fa, useSourceBrowserLogin as Ia } from "./peach-app.source-browser-login-x7L-xBDi.js";
import { SourceIcon as La } from "./peach-app.source-view-hXysL1lV.js";
// node_modules/react-aria/dist/private/intl/datepicker/ar-AE.mjs
var Ra = {};
Ra = {
========
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "02a785d2-c422-4c24-9a3a-917d552da050", e._sentryDebugIdIdentifier = "sentry-dbid-02a785d2-c422-4c24-9a3a-917d552da050");
========
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "a87ad444-c37c-4342-989b-e1ead35d70e1", e._sentryDebugIdIdentifier = "sentry-dbid-a87ad444-c37c-4342-989b-e1ead35d70e1");
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	} catch {}
})();
import { $03e8ab2d84d7657a$export$4338b53315abf666 as e, $0c4a58759813079a$export$4e328f61c538687f as t, $121970af65029459$export$f8aeda7b10753fa1 as n, $12a3c853105e5a70$export$ad991b66133851cf as r, $191c9b6d48a0a4e2$export$294aa081a6c6f55d as i, $1dfb119a85e764e5$export$cc77c4ff7e8673c5 as a, $1f3c3b1a70cec653$export$ff05c3ac10437e03 as o, $23f2114a1b82827e$export$4282f70798064fe0 as s, $23f2114a1b82827e$export$cd4e5573fbe2b576 as c, $23f2114a1b82827e$export$e58f029f0fbfdb29 as l, $2aaf608024c21ca1$export$680ea196effce5f as u, $2aaf608024c21ca1$export$99faa760c7908e4f as d, $2add3ce32c6007eb$export$fedb369cb70207f1 as f, $2c9edc598a03d523$export$420e68273165f4ec as p, $2eb8e6d23f3d0cb0$export$43bb16f9c6d9e3f7 as m, $2ec61d1d4f780267$export$a8a3e93435678ff9 as h, $3274bf1495747a7b$export$5add1d006293d136 as g, $3578607fe3d4b096$export$cfa2225e87938781 as _, $390e54f620492c70$export$f680877a34711e37 as v, $3a442827418ebe87$export$eb2fcfdbd7ba97d4 as y, $3a442827418ebe87$export$f9c6924e160136d1 as b, $3e6197669829fe11$export$40bfa8c7b0832715 as x, $41fb335299a4a39e$export$37fb8590cf2c088c as S, $41fb335299a4a39e$export$f5b8910cec6cf069 as C, $43a3b93638fe5db9$export$75b6ee27786ba447 as w, $51a3e22a5186a962$export$c826860796309d1b as T, $535772f9d2c1f38d$export$2d6ec8fc375ceafa as E, $535772f9d2c1f38d$export$c5251b9e124bf29 as D, $542a13ca2fa5b484$export$5b6b19405a83ff9d as O, $58246871e4652552$export$c9698ec7f05a07e1 as k, $600b3cf69ae46262$export$90fc3a17d93f704c as ee, $60f33508b4cd9d3b$export$85fd5fdf27bacc79 as te, $7230ffa83bc0c2cf$export$2881499e37b75b9a as ne, $7230ffa83bc0c2cf$export$29f1550f4b0d4415 as re, $7230ffa83bc0c2cf$export$4d86445c2cf5e3 as ie, $7230ffa83bc0c2cf$export$9d4c57ee4c6ffdd8 as ae, $7230ffa83bc0c2cf$export$df3a06d6289f983e as oe, $7230ffa83bc0c2cf$export$ef03459518577ad4 as se, $7230ffa83bc0c2cf$export$fabf2dc03a41866e as ce, $72abaeab4d80592f$export$78efe591171d7d45 as le, $757ec6630f26125c$export$e908e06f4b8e3402 as ue, $8296dad1a4c5e0dc$export$8f71654801c2f7cd as de, $84102b64e5ca022f$export$dd0bbc9b26defe37 as fe, $860f7da480e22816$export$b8473d3665f3a75a as pe, $8e9d2fae0ecb9001$export$457c3d6518dd4c6f as me, $93635573935797de$export$80ee6245ec4f29ec as he, $a747a10fe70a57da$export$c17fa47878dc55b6 as ge, $ad063034c8620db8$export$461939dd4422153 as _e, $ad063034c8620db8$export$aa8b41735afcabd2 as ve, $ad063034c8620db8$export$d0bdf45af03a6ea3 as ye, $ad063034c8620db8$export$dbc69fd56b53d5e as be, $b27c684a33948c64$export$2f817fcdc4b89ae0 as xe, $bbaa08b3cd72f041$export$9d1611c77c2fe928 as Se, $c4867b2f328c2698$export$e5c5a5f917a5871c as Ce, $cdaed739b1139372$export$c24727297075ec6a as we, $cf2482eff2eeeec2$export$87b761675e8eaa10 as Te, $cf2482eff2eeeec2$export$f12b703ca79dfbb1 as Ee, $d07e34cce18680fd$export$84c95a83c799e074 as De, $d07e34cce18680fd$export$93522d1a439f3617 as Oe, $d07e34cce18680fd$export$b21e0b124e224484 as ke, $d07e34cce18680fd$export$b4a036af3fc0b032 as Ae, $d07e34cce18680fd$export$d33f79e3ffc3dc83 as je, $d27d541f9569d26d$export$45712eceda6fad21 as Me, $e8ac3c3f5d4bae7f$export$d6875122194c7b44 as Ne, $e969f22b6713ca4a$export$ae780daf29e6d456 as Pe, $ea3928288112382f$export$439d29a4e110a164 as Fe, $eb76cf4feb040f77$export$cd11ab140839f11d as Ie, $ef182bb9912241d8$export$3274cf84b703fff as Le, $efe09c6d1c304b50$export$9afb8bc826b033ea as Re, $f2ff30fde7b014be$export$3ddf2d174ce01153 as ze, $fd2148440a13ec26$export$fc1a364ae1f3ff10 as Be, $fe21c36db05242bb$export$a98f0dcb43a68a25 as Ve, $fe21c36db05242bb$export$d7b12c4107be0d61 as He, ACCENTS as Ue, AILibrarySettings as We, ActionSpinner as Ge, ActivityStatus as Ke, AnimatedItems as qe, AnimatedNumber as Je, ApiError as Ye, Button as A, ButtonLink as Xe, CLOUD_LOCATIONS as Ze, CLOUD_PROXY_HELP as Qe, CONFIGURATION_KEY as $e, CONFIGURATION_SECTIONS as et, CONFIGURATION_URL as tt, CREDENTIAL_STATE as nt, Cell as rt, ChartBackground as it, ChartContainer as at, ChartLegend as ot, ChartLegendContent as st, ChartTip as ct, ChartTooltip as lt, ChartTooltipContent as ut, Checkbox as dt, Chip as ft, CodeBlock as pt, CommandBlock as mt, CommandSteps as ht, Curve as gt, DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME as _t, DATA_ITEM_INDEX_ATTRIBUTE_NAME as vt, DataLabelColorsContextProvider as yt, DataLabelThemeContextProvider as bt, DefaultZIndexes as xt, DeleteIcon as St, Disclosure as Ct, EDITION_TONE as wt, ENTRY_LINKS_HELP as Tt, ENTRY_LINKS_HINT as Et, EmptyState as Dt, ErrorText as j, Eu as Ot, EvilBarChart as kt, ExternalLink as At, FOLLOW_CREDENTIALS_KEY as jt, FOLLOW_CREDENTIALS_KEY$1 as Mt, FOLLOW_INITIAL_RANGE_OPTIONS as Nt, Fact as M, FactList as Pt, FieldLabel as Ft, FillObjectDefinition as It, Footer as N, Help as P, HintText as Lt, Input as F, L1 as Rt, LIBRARY_FOLDER_HELP as zt, LIBRARY_PROCESSING_KEY as Bt, Label as Vt, LabelList as Ht, LabelListFromLabelProp as Ut, Layer as Wt, LinkButton as Gt, LoadingIndicator as Kt, MEDIA_PROCESSING_KEY as qt, MEDIA_PROCESSING_URL as Jt, MEDIA_SOURCE_ICONS as Yt, MENU_POPOVER_SURFACE as Xt, NavigationOrderRows as Zt, Note as I, PICK_FOLDER_URL as Qt, POLICY_COLUMNS as $t, POLICY_COVER_NOTE as en, POLICY_MATRIX as tn, POLICY_SUMMARY as nn, PathLine as rn, PolarLabelContextProvider as an, PolarLabelListContextProvider as on, ProcessingMode as sn, Progress as cn, QueryErrorNote as ln, RELEASE_NOTICE_EVENT as un, REPAIR_CENTER_PATH as dn, RegisterGraphicalItemId as fn, Rows as L, SCHEDULES as pn, SCRAPING_KEY as mn, SCRAPING_SETTINGS_URL as hn, SEGMENT as gn, SEGMENTED_TRACK as _n, SETTINGS_KEY as vn, SETTINGS_URL as yn, Section as R, SectionSkeleton as bn, SectionToc as xn, Sector as Sn, SegmentedControl as Cn, SegmentedControlItem as wn, SegmentedRadioGroup as Tn, Select as En, Select$1 as Dn, SelectItem as On, SelectItem$1 as kn, SetPolarGraphicalItem as An, SetPolarLegendPayload as jn, SetTooltipEntrySettings as Mn, SettingsCard as Nn, SettingsRow as z, Shape as Pn, SiteLabel as Fn, SortableBoardTabs as In, SourceLabel as Ln, SourceMark as Rn, Stack as B, StatusLabel as zn, Switch as V, THUMBNAIL_JOBS_KEY as Bn, TIP_SWATCH as Vn, TaskCenterLink as Hn, TaskProgress as Un, Text as Wn, Textarea as Gn, Uz as Kn, ZIndexLayer as qn, __toESM as Jn, _p as Yn, activityKind as Xn, adaptEventsOfChild as Zn, apiGet as H, apiSend as U, appSettingsStore as Qn, applyLabelTheme as $n, arrayTooltipSearcher as er, bodyFieldErrors as tr, boundedPreference as nr, busyProps as W, cardClass as rr, checkClientUpdates as ir, cloudProxySkeleton as ar, clsx as or, cn$1 as sr, codedText as G, configurationDescriptionKey as cr, confirmModal as lr, createSelector as ur, credentialDone as dr, credentialsSkeleton as fr, cx as pr, d6 as mr, devicesSkeleton as hr, editionName as gr, errorMessage as K, fetchConfiguration as _r, fetchCredentials as vr, fetchLibraryProcessing as yr, fetchMediaProcessing as br, fetchSettings as xr, fetchSources as Sr, fetchThumbnailJobs as Cr, filledShapeLabelColors as wr, findAllByType as Tr, fmtSize as Er, gB as Dr, get as Or, getActiveStyleOverrides as kr, getClassNameFromUnknown as Ar, getColorGraphicalItems as jr, getColorsCount as Mr, getEntryFillId as Nr, getFillUrl as Pr, getIndexedEntryFillObject as Fr, getMaxRadius as Ir, getOwnStyles as Lr, getPercentValue as Rr, getTooltipNameProp as zr, getValueByDataKey as Br, h8 as Vr, hasOwnColors as Hr, i2 as Ur, indexersSkeleton as Wr, inputFieldClassName as Gr, interfaceLanguage as Kr, interpolate as qr, isDataAttribute as Jr, isNumber as Yr, isSvgElementPropKey as Xr, javBrowserSkeleton as Zr, jobText as Qr, joinList as $r, l1 as ei, ledgerBackupsSkeleton as ti, localizedFact as ni, matchAppend as ri, mathSign as ii, momentText as ai, motion as oi, overlayHost as si, peachHistory$1 as ci, pickServerFolder as li, polarToCartesian as ui, pollUntil as di, previewLibraryColor as fi, processingActive as pi, providerIcon as mi, queryClient as hi, randomId as gi, readEntryFill as _i, rememberShape as vi, repositoryDocument as yi, require_jsx_runtime as bi, require_react as xi, resolveDefaultProps as Si, restartEffectText as Ci, saveCredential as wi, schedulePollInterval as Ti, sectionTitle as Ei, selectActiveTooltipDataKey as Di, selectActiveTooltipGraphicalItemId as Oi, selectActiveTooltipIndex as ki, selectChartDataAndAlwaysIgnoreIndexes as Ai, selectChartOffsetInternal as ji, serverLabel as q, serverLabelList as Mi, serverText as Ni, settingsPath as Pi, shellNavigate as Fi, sourceDefaultCost as Ii, spinnerHtml as Li, splitFill as Ri, stageText as zi, svgPropertiesNoEvents as Bi, svgPropertiesNoEventsFromUnknown as Vi, t as J, t3 as Hi, tone as Ui, translateWithNodes as Wi, useAction as Y, useAnimationCallbacks as Gi, useAppSelector as Ki, useBackwardsCompatibleTheme as qi, useClientUpdates as Ji, useDataLabelThemeResolver as Yi, useIndexedLabelThemeResolver as Xi, useLibraryTints as Zi, useMouseClickItemDispatch as Qi, useMouseEnterItemDispatch as $i, useMouseLeaveItemDispatch as ea, useMutation as ta, useOrderedLibraries as na, usePolarChartLayout as ra, useQuery as X, useQueryClient as ia, useRunSchedule as aa, useSaveSchedule as oa, useSaveSettings as sa, useSaveThumbnailMode as ca, useThemeFillObjects as la, we as ua, withoutColors as da, writeClipboardText as fa, z3 as pa } from "./peach-app.js";
import { useCheckReceipt as ma } from "./peach-app.use-check-receipt-CVw_ZYdx.js";
import { ConnectionStatus as ha } from "./peach-app.connection-status-C8hVIgjG.js";
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
import { PolarChart as ga, defaultPolarChartProps as _a, selectUnfilteredPolarItems as va } from "./peach-app.PolarChart-CeCYLBHr.js";
import { FolderField as ya, FolderFieldLine as ba, FolderRow as xa, MEDIA_SOURCES as Sa, MediaReadPolicy as Ca, MediaReadPolicyHelp as wa, SourceSelect as Ta, isCloudSource as Ea, sourceMark as Da, useFolderRows as Oa } from "./peach-app.folder-rows-DnYZvEtf.js";
import { BrowserIcon as ka, browserIconId as Aa } from "./peach-app.browser-icon-N9Od-bAf.js";
import { StatusCount as ja } from "./peach-app.status-count-D2tbEVP8.js";
import { SourceBrowserLoginButton as Ma, SourceBrowserLoginStatus as Na, sourceBrowserLoginUrl as Pa, useSourceBrowserLogin as Fa } from "./peach-app.source-browser-login-x7L-xBDi.js";
import { SourceIcon as Ia } from "./peach-app.source-view-CqeSCcU2.js";
// node_modules/react-aria/dist/private/intl/datepicker/ar-AE.mjs
var La = {};
La = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
import { SETTINGS_ROW as ga, SettingsRow as _a } from "./peach-app.settings-row-CcQ64NdM.js";
import { PolarChart as va, defaultPolarChartProps as ya, selectUnfilteredPolarItems as ba } from "./peach-app.PolarChart-CeCYLBHr.js";
import { FolderField as xa, FolderFieldLine as Sa, FolderRow as Ca, MEDIA_SOURCES as wa, MediaReadPolicy as Ta, MediaReadPolicyHelp as Ea, SourceSelect as Da, isCloudSource as Oa, sourceMark as ka, useFolderRows as Aa } from "./peach-app.folder-rows-DnYZvEtf.js";
import { BrowserIcon as ja, browserIconId as Ma } from "./peach-app.browser-icon-N9Od-bAf.js";
import { SourceBrowserLoginButton as Na, SourceBrowserLoginStatus as Pa, sourceBrowserLoginUrl as Fa, useSourceBrowserLogin as Ia } from "./peach-app.source-browser-login-x7L-xBDi.js";
import { SourceIcon as La } from "./peach-app.source-view-CqeSCcU2.js";
// node_modules/react-aria/dist/private/intl/datepicker/ar-AE.mjs
var Ra = {};
Ra = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "التقويم",
	day: "يوم",
	dayPeriod: "ص/م",
	endDate: "تاريخ الانتهاء",
	era: "العصر",
	hour: "الساعات",
	minute: "الدقائق",
	month: "الشهر",
	second: "الثواني",
	selectedDateDescription: (e) => `\u{62A}\u{627}\u{631}\u{64A}\u{62E} \u{645}\u{62D}\u{62F}\u{62F}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{627}\u{644}\u{645}\u{62F}\u{649} \u{627}\u{644}\u{632}\u{645}\u{646}\u{64A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.startDate} \u{625}\u{644}\u{649} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{627}\u{644}\u{648}\u{642}\u{62A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.time}`,
	startDate: "تاريخ البدء",
	timeZoneName: "التوقيت",
	weekday: "اليوم",
	year: "السنة"
};
// node_modules/react-aria/dist/private/intl/datepicker/bg-BG.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var za = {};
za = {
========
var Ra = {};
Ra = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var za = {};
za = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Календар",
	day: "ден",
	dayPeriod: "пр.об./сл.об.",
	endDate: "Крайна дата",
	era: "ера",
	hour: "час",
	minute: "минута",
	month: "месец",
	second: "секунда",
	selectedDateDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{434}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{43E} \u{432}\u{440}\u{435}\u{43C}\u{435}: ${e.time}`,
	startDate: "Начална дата",
	timeZoneName: "часова зона",
	weekday: "ден от седмицата",
	year: "година"
};
// node_modules/react-aria/dist/private/intl/datepicker/cs-CZ.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ba = {};
Ba = {
========
var za = {};
za = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ba = {};
Ba = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendář",
	day: "den",
	dayPeriod: "část dne",
	endDate: "Konečné datum",
	era: "letopočet",
	hour: "hodina",
	minute: "minuta",
	month: "měsíc",
	second: "sekunda",
	selectedDateDescription: (e) => `Vybran\xe9 datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybran\xe9 obdob\xed: ${e.startDate} a\u{17E} ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybran\xfd \u{10D}as: ${e.time}`,
	startDate: "Počáteční datum",
	timeZoneName: "časové pásmo",
	weekday: "den v týdnu",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/da-DK.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Va = {};
Va = {
========
var Ba = {};
Ba = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Va = {};
Va = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "AM/PM",
	endDate: "Slutdato",
	era: "æra",
	hour: "time",
	minute: "minut",
	month: "måned",
	second: "sekund",
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt interval: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tidspunkt: ${e.time}`,
	startDate: "Startdato",
	timeZoneName: "tidszone",
	weekday: "ugedag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/de-DE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ha = {};
Ha = {
========
var Va = {};
Va = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ha = {};
Ha = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalender",
	day: "Tag",
	dayPeriod: "Tageshälfte",
	endDate: "Enddatum",
	era: "Epoche",
	hour: "Stunde",
	minute: "Minute",
	month: "Monat",
	second: "Sekunde",
	selectedDateDescription: (e) => `Ausgew\xe4hltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgew\xe4hlter Bereich: ${e.startDate} bis ${e.endDate}`,
	selectedTimeDescription: (e) => `Ausgew\xe4hlte Zeit: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "Zeitzone",
	weekday: "Wochentag",
	year: "Jahr"
};
// node_modules/react-aria/dist/private/intl/datepicker/el-GR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ua = {};
Ua = {
========
var Ha = {};
Ha = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ua = {};
Ua = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Ημερολόγιο",
	day: "ημέρα",
	dayPeriod: "π.μ./μ.μ.",
	endDate: "Ημερομηνία λήξης",
	era: "περίοδος",
	hour: "ώρα",
	minute: "λεπτό",
	month: "μήνας",
	second: "δευτερόλεπτο",
	selectedDateDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3B7}\u{3BC}\u{3B5}\u{3C1}\u{3BF}\u{3BC}\u{3B7}\u{3BD}\u{3AF}\u{3B1}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3BF} \u{3B5}\u{3CD}\u{3C1}\u{3BF}\u{3C2}: ${e.startDate} \u{3AD}\u{3C9}\u{3C2} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3CE}\u{3C1}\u{3B1}: ${e.time}`,
	startDate: "Ημερομηνία έναρξης",
	timeZoneName: "ζώνη ώρας",
	weekday: "καθημερινή",
	year: "έτος"
};
// node_modules/react-aria/dist/private/intl/datepicker/en-US.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Wa = {};
Wa = {
========
var Ua = {};
Ua = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Wa = {};
Wa = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	era: "era",
	year: "year",
	month: "month",
	day: "day",
	hour: "hour",
	minute: "minute",
	second: "second",
	dayPeriod: "AM/PM",
	calendar: "Calendar",
	startDate: "Start Date",
	endDate: "End Date",
	weekday: "day of the week",
	timeZoneName: "time zone",
	selectedDateDescription: (e) => `Selected Date: ${e.date}`,
	selectedRangeDescription: (e) => `Selected Range: ${e.startDate} to ${e.endDate}`,
	selectedTimeDescription: (e) => `Selected Time: ${e.time}`
};
// node_modules/react-aria/dist/private/intl/datepicker/es-ES.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ga = {};
Ga = {
========
var Wa = {};
Wa = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ga = {};
Ga = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Calendario",
	day: "día",
	dayPeriod: "a.\xA0m./p.\xA0m.",
	endDate: "Fecha final",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mes",
	second: "segundo",
	selectedDateDescription: (e) => `Fecha seleccionada: ${e.date}`,
	selectedRangeDescription: (e) => `Rango seleccionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora seleccionada: ${e.time}`,
	startDate: "Fecha de inicio",
	timeZoneName: "zona horaria",
	weekday: "día de la semana",
	year: "año"
};
// node_modules/react-aria/dist/private/intl/datepicker/et-EE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ka = {};
Ka = {
========
var Ga = {};
Ga = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ka = {};
Ka = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalender",
	day: "päev",
	dayPeriod: "enne/pärast lõunat",
	endDate: "Lõppkuupäev",
	era: "ajastu",
	hour: "tund",
	minute: "minut",
	month: "kuu",
	second: "sekund",
	selectedDateDescription: (e) => `Valitud kuup\xe4ev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.startDate} kuni ${e.endDate}`,
	selectedTimeDescription: (e) => `Valitud aeg: ${e.time}`,
	startDate: "Alguskuupäev",
	timeZoneName: "ajavöönd",
	weekday: "nädalapäev",
	year: "aasta"
};
// node_modules/react-aria/dist/private/intl/datepicker/fi-FI.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var qa = {};
qa = {
========
var Ka = {};
Ka = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var qa = {};
qa = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalenteri",
	day: "päivä",
	dayPeriod: "vuorokaudenaika",
	endDate: "Päättymispäivä",
	era: "aikakausi",
	hour: "tunti",
	minute: "minuutti",
	month: "kuukausi",
	second: "sekunti",
	selectedDateDescription: (e) => `Valittu p\xe4iv\xe4m\xe4\xe4r\xe4: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikav\xe4li: ${e.startDate} \u{2013} ${e.endDate}`,
	selectedTimeDescription: (e) => `Valittu aika: ${e.time}`,
	startDate: "Alkamispäivä",
	timeZoneName: "aikavyöhyke",
	weekday: "viikonpäivä",
	year: "vuosi"
};
// node_modules/react-aria/dist/private/intl/datepicker/fr-FR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ja = {};
Ja = {
========
var qa = {};
qa = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ja = {};
Ja = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Calendrier",
	day: "jour",
	dayPeriod: "cadran",
	endDate: "Date de fin",
	era: "ère",
	hour: "heure",
	minute: "minute",
	month: "mois",
	second: "seconde",
	selectedDateDescription: (e) => `Date s\xe9lectionn\xe9e\xa0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage s\xe9lectionn\xe9e\xa0: ${e.startDate} au ${e.endDate}`,
	selectedTimeDescription: (e) => `Heure choisie\xa0: ${e.time}`,
	startDate: "Date de début",
	timeZoneName: "fuseau horaire",
	weekday: "jour de la semaine",
	year: "année"
};
// node_modules/react-aria/dist/private/intl/datepicker/he-IL.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ya = {};
Ya = {
========
var Ja = {};
Ja = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ya = {};
Ya = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "לוח שנה",
	day: "יום",
	dayPeriod: "לפנה״צ/אחה״צ",
	endDate: "תאריך סיום",
	era: "תקופה",
	hour: "שעה",
	minute: "דקה",
	month: "חודש",
	second: "שנייה",
	selectedDateDescription: (e) => `\u{5EA}\u{5D0}\u{5E8}\u{5D9}\u{5DA} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{5D8}\u{5D5}\u{5D5}\u{5D7} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.startDate} \u{5E2}\u{5D3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{5D6}\u{5DE}\u{5DF} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.time}`,
	startDate: "תאריך התחלה",
	timeZoneName: "אזור זמן",
	weekday: "יום בשבוע",
	year: "שנה"
};
// node_modules/react-aria/dist/private/intl/datepicker/hr-HR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Xa = {};
Xa = {
========
var Ya = {};
Ya = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Xa = {};
Xa = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendar",
	day: "dan",
	dayPeriod: "AM/PM",
	endDate: "Datum završetka",
	era: "era",
	hour: "sat",
	minute: "minuta",
	month: "mjesec",
	second: "sekunda",
	selectedDateDescription: (e) => `Odabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Odabrani raspon: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Odabrano vrijeme: ${e.time}`,
	startDate: "Datum početka",
	timeZoneName: "vremenska zona",
	weekday: "dan u tjednu",
	year: "godina"
};
// node_modules/react-aria/dist/private/intl/datepicker/hu-HU.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Za = {};
Za = {
========
var Xa = {};
Xa = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Za = {};
Za = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Naptár",
	day: "nap",
	dayPeriod: "napszak",
	endDate: "Befejező dátum",
	era: "éra",
	hour: "óra",
	minute: "perc",
	month: "hónap",
	second: "másodperc",
	selectedDateDescription: (e) => `Kijel\xf6lt d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijel\xf6lt tartom\xe1ny: ${e.startDate}\u{2013}${e.endDate}`,
	selectedTimeDescription: (e) => `Kijel\xf6lt id\u{151}: ${e.time}`,
	startDate: "Kezdő dátum",
	timeZoneName: "időzóna",
	weekday: "hét napja",
	year: "év"
};
// node_modules/react-aria/dist/private/intl/datepicker/it-IT.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Qa = {};
Qa = {
========
var Za = {};
Za = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Qa = {};
Qa = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Calendario",
	day: "giorno",
	dayPeriod: "AM/PM",
	endDate: "Data finale",
	era: "era",
	hour: "ora",
	minute: "minuto",
	month: "mese",
	second: "secondo",
	selectedDateDescription: (e) => `Data selezionata: ${e.date}`,
	selectedRangeDescription: (e) => `Intervallo selezionato: da ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selezionata: ${e.time}`,
	startDate: "Data iniziale",
	timeZoneName: "fuso orario",
	weekday: "giorno della settimana",
	year: "anno"
};
// node_modules/react-aria/dist/private/intl/datepicker/ja-JP.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var $a = {};
$a = {
========
var Qa = {};
Qa = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var $a = {};
$a = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "カレンダー",
	day: "日",
	dayPeriod: "午前/午後",
	endDate: "終了日",
	era: "時代",
	hour: "時",
	minute: "分",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{65E5}\u{4ED8} : ${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{629E}\u{7BC4}\u{56F2} : ${e.startDate} \u{304B}\u{3089} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{6642}\u{9593} : ${e.time}`,
	startDate: "開始日",
	timeZoneName: "タイムゾーン",
	weekday: "曜日",
	year: "年"
};
// node_modules/react-aria/dist/private/intl/datepicker/ko-KR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var eo = {};
eo = {
========
var $a = {};
$a = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var eo = {};
eo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "달력",
	day: "일",
	dayPeriod: "오전/오후",
	endDate: "종료일",
	era: "연호",
	hour: "시",
	minute: "분",
	month: "월",
	second: "초",
	selectedDateDescription: (e) => `\u{C120}\u{D0DD} \u{C77C}\u{C790}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{C120}\u{D0DD} \u{BC94}\u{C704}: ${e.startDate} ~ ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{C120}\u{D0DD} \u{C2DC}\u{AC04}: ${e.time}`,
	startDate: "시작일",
	timeZoneName: "시간대",
	weekday: "요일",
	year: "년"
};
// node_modules/react-aria/dist/private/intl/datepicker/lt-LT.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var to = {};
to = {
========
var eo = {};
eo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var to = {};
to = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendorius",
	day: "diena",
	dayPeriod: "iki pietų / po pietų",
	endDate: "Pabaigos data",
	era: "era",
	hour: "valanda",
	minute: "minutė",
	month: "mėnuo",
	second: "sekundė",
	selectedDateDescription: (e) => `Pasirinkta data: ${e.date}`,
	selectedRangeDescription: (e) => `Pasirinktas intervalas: nuo ${e.startDate} iki ${e.endDate}`,
	selectedTimeDescription: (e) => `Pasirinktas laikas: ${e.time}`,
	startDate: "Pradžios data",
	timeZoneName: "laiko juosta",
	weekday: "savaitės diena",
	year: "metai"
};
// node_modules/react-aria/dist/private/intl/datepicker/lv-LV.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var no = {};
no = {
========
var to = {};
to = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var no = {};
no = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendārs",
	day: "diena",
	dayPeriod: "priekšpusdienā/pēcpusdienā",
	endDate: "Beigu datums",
	era: "ēra",
	hour: "stundas",
	minute: "minūtes",
	month: "mēnesis",
	second: "sekundes",
	selectedDateDescription: (e) => `Atlas\u{12B}tais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlas\u{12B}tais diapazons: no ${e.startDate} l\u{12B}dz ${e.endDate}`,
	selectedTimeDescription: (e) => `Atlas\u{12B}tais laiks: ${e.time}`,
	startDate: "Sākuma datums",
	timeZoneName: "laika josla",
	weekday: "nedēļas diena",
	year: "gads"
};
// node_modules/react-aria/dist/private/intl/datepicker/nb-NO.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ro = {};
ro = {
========
var no = {};
no = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ro = {};
ro = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "a.m./p.m.",
	endDate: "Sluttdato",
	era: "tidsalder",
	hour: "time",
	minute: "minutt",
	month: "måned",
	second: "sekund",
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt omr\xe5de: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tid: ${e.time}`,
	startDate: "Startdato",
	timeZoneName: "tidssone",
	weekday: "ukedag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/nl-NL.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var io = {};
io = {
========
var ro = {};
ro = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var io = {};
io = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "a.m./p.m.",
	endDate: "Einddatum",
	era: "tijdperk",
	hour: "uur",
	minute: "minuut",
	month: "maand",
	second: "seconde",
	selectedDateDescription: (e) => `Geselecteerde datum: ${e.date}`,
	selectedRangeDescription: (e) => `Geselecteerd bereik: ${e.startDate} tot ${e.endDate}`,
	selectedTimeDescription: (e) => `Geselecteerde tijd: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "tijdzone",
	weekday: "dag van de week",
	year: "jaar"
};
// node_modules/react-aria/dist/private/intl/datepicker/pl-PL.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ao = {};
ao = {
========
var io = {};
io = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ao = {};
ao = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendarz",
	day: "dzień",
	dayPeriod: "rano / po południu / wieczorem",
	endDate: "Data końcowa",
	era: "era",
	hour: "godzina",
	minute: "minuta",
	month: "miesiąc",
	second: "sekunda",
	selectedDateDescription: (e) => `Wybrana data: ${e.date}`,
	selectedRangeDescription: (e) => `Wybrany zakres: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Wybrany czas: ${e.time}`,
	startDate: "Data początkowa",
	timeZoneName: "strefa czasowa",
	weekday: "dzień tygodnia",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/pt-BR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var oo = {};
oo = {
========
var ao = {};
ao = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var oo = {};
oo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Calendário",
	day: "dia",
	dayPeriod: "AM/PM",
	endDate: "Data final",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mês",
	second: "segundo",
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: "Data inicial",
	timeZoneName: "fuso horário",
	weekday: "dia da semana",
	year: "ano"
};
// node_modules/react-aria/dist/private/intl/datepicker/pt-PT.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var so = {};
so = {
========
var oo = {};
oo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var so = {};
so = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Calendário",
	day: "dia",
	dayPeriod: "am/pm",
	endDate: "Data de Término",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mês",
	second: "segundo",
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: "Data de Início",
	timeZoneName: "fuso horário",
	weekday: "dia da semana",
	year: "ano"
};
// node_modules/react-aria/dist/private/intl/datepicker/ro-RO.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var co = {};
co = {
========
var so = {};
so = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var co = {};
co = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Calendar",
	day: "zi",
	dayPeriod: "a.m/p.m.",
	endDate: "Dată final",
	era: "eră",
	hour: "oră",
	minute: "minut",
	month: "lună",
	second: "secundă",
	selectedDateDescription: (e) => `Dat\u{103} selectat\u{103}: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: de la ${e.startDate} p\xe2n\u{103} la ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selectat\u{103}: ${e.time}`,
	startDate: "Dată început",
	timeZoneName: "fus orar",
	weekday: "ziua din săptămână",
	year: "an"
};
// node_modules/react-aria/dist/private/intl/datepicker/ru-RU.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var lo = {};
lo = {
========
var co = {};
co = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var lo = {};
lo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Календарь",
	day: "день",
	dayPeriod: "AM/PM",
	endDate: "Дата окончания",
	era: "эра",
	hour: "час",
	minute: "минута",
	month: "месяц",
	second: "секунда",
	selectedDateDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{430}\u{44F} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{44B}\u{439} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: \u{441} ${e.startDate} \u{43F}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{43E}\u{435} \u{432}\u{440}\u{435}\u{43C}\u{44F}: ${e.time}`,
	startDate: "Дата начала",
	timeZoneName: "часовой пояс",
	weekday: "день недели",
	year: "год"
};
// node_modules/react-aria/dist/private/intl/datepicker/sk-SK.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var uo = {};
uo = {
========
var lo = {};
lo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var uo = {};
uo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendár",
	day: "deň",
	dayPeriod: "AM/PM",
	endDate: "Dátum ukončenia",
	era: "letopočet",
	hour: "hodina",
	minute: "minúta",
	month: "mesiac",
	second: "sekunda",
	selectedDateDescription: (e) => `Vybrat\xfd d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrat\xfd rozsah: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybrat\xfd \u{10D}as: ${e.time}`,
	startDate: "Dátum začatia",
	timeZoneName: "časové pásmo",
	weekday: "deň týždňa",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/sl-SI.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var fo = {};
fo = {
========
var uo = {};
uo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var fo = {};
fo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Koledar",
	day: "dan",
	dayPeriod: "dop/pop",
	endDate: "Datum konca",
	era: "doba",
	hour: "ura",
	minute: "minuta",
	month: "mesec",
	second: "sekunda",
	selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izbrano obmo\u{10D}je: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izbrani \u{10D}as: ${e.time}`,
	startDate: "Datum začetka",
	timeZoneName: "časovni pas",
	weekday: "dan v tednu",
	year: "leto"
};
// node_modules/react-aria/dist/private/intl/datepicker/sr-SP.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var po = {};
po = {
========
var fo = {};
fo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var po = {};
po = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalendar",
	day: "дан",
	dayPeriod: "пре подне/по подне",
	endDate: "Datum završetka",
	era: "ера",
	hour: "сат",
	minute: "минут",
	month: "месец",
	second: "секунд",
	selectedDateDescription: (e) => `Izabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izabrani opseg: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izabrano vreme: ${e.time}`,
	startDate: "Datum početka",
	timeZoneName: "временска зона",
	weekday: "дан у недељи",
	year: "година"
};
// node_modules/react-aria/dist/private/intl/datepicker/sv-SE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var mo = {};
mo = {
========
var po = {};
po = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var mo = {};
mo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "fm/em",
	endDate: "Slutdatum",
	era: "era",
	hour: "timme",
	minute: "minut",
	month: "månad",
	second: "sekund",
	selectedDateDescription: (e) => `Valt datum: ${e.date}`,
	selectedRangeDescription: (e) => `Valt intervall: ${e.startDate} till ${e.endDate}`,
	selectedTimeDescription: (e) => `Vald tid: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "tidszon",
	weekday: "veckodag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/tr-TR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ho = {};
ho = {
========
var mo = {};
mo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ho = {};
ho = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Takvim",
	day: "gün",
	dayPeriod: "ÖÖ/ÖS",
	endDate: "Bitiş Tarihi",
	era: "çağ",
	hour: "saat",
	minute: "dakika",
	month: "ay",
	second: "saniye",
	selectedDateDescription: (e) => `Se\xe7ilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Se\xe7ilen Aral\u{131}k: ${e.startDate} - ${e.endDate}`,
	selectedTimeDescription: (e) => `Se\xe7ilen Zaman: ${e.time}`,
	startDate: "Başlangıç Tarihi",
	timeZoneName: "saat dilimi",
	weekday: "haftanın günü",
	year: "yıl"
};
// node_modules/react-aria/dist/private/intl/datepicker/uk-UA.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var go = {};
go = {
========
var ho = {};
ho = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var go = {};
go = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "Календар",
	day: "день",
	dayPeriod: "дп/пп",
	endDate: "Дата завершення",
	era: "ера",
	hour: "година",
	minute: "хвилина",
	month: "місяць",
	second: "секунда",
	selectedDateDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{434}\u{456}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{2014} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{447}\u{430}\u{441}: ${e.time}`,
	startDate: "Дата початку",
	timeZoneName: "часовий пояс",
	weekday: "день тижня",
	year: "рік"
};
// node_modules/react-aria/dist/private/intl/datepicker/zh-CN.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var _o = {};
_o = {
========
var go = {};
go = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var _o = {};
_o = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "日历",
	day: "日",
	dayPeriod: "上午/下午",
	endDate: "结束日期",
	era: "纪元",
	hour: "小时",
	minute: "分钟",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{8303}\u{56F4}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65F6}\u{95F4}\u{FF1A}${e.time}`,
	startDate: "开始日期",
	timeZoneName: "时区",
	weekday: "工作日",
	year: "年"
};
// node_modules/react-aria/dist/private/intl/datepicker/zh-TW.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var vo = {};
vo = {
========
var _o = {};
_o = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var vo = {};
vo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	calendar: "日曆",
	day: "日",
	dayPeriod: "上午/下午",
	endDate: "結束日期",
	era: "纪元",
	hour: "小时",
	minute: "分钟",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{7BC4}\u{570D}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{6642}\u{9593}\u{FF1A}${e.time}`,
	startDate: "開始日期",
	timeZoneName: "时区",
	weekday: "工作日",
	year: "年"
};
// node_modules/react-aria/dist/private/datepicker/intlStrings.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var yo = {};
yo = {
	"ar-AE": Ra,
	"bg-BG": za,
	"cs-CZ": Ba,
	"da-DK": Va,
	"de-DE": Ha,
	"el-GR": Ua,
	"en-US": Wa,
	"es-ES": Ga,
	"et-EE": Ka,
	"fi-FI": qa,
	"fr-FR": Ja,
	"he-IL": Ya,
	"hr-HR": Xa,
	"hu-HU": Za,
	"it-IT": Qa,
	"ja-JP": $a,
	"ko-KR": eo,
	"lt-LT": to,
	"lv-LV": no,
	"nb-NO": ro,
	"nl-NL": io,
	"pl-PL": ao,
	"pt-BR": oo,
	"pt-PT": so,
	"ro-RO": co,
	"ru-RU": lo,
	"sk-SK": uo,
	"sl-SI": fo,
	"sr-SP": po,
	"sv-SE": mo,
	"tr-TR": ho,
	"uk-UA": go,
	"zh-CN": _o,
	"zh-TW": vo
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
};
// node_modules/react-aria/dist/private/datepicker/useDatePickerGroup.mjs
var Z = /* @__PURE__ */ Zn(wi(), 1);
function bo(e, t, n) {
========
var vo = {};
vo = {
	"ar-AE": La,
	"bg-BG": Ra,
	"cs-CZ": za,
	"da-DK": Ba,
	"de-DE": Va,
	"el-GR": Ha,
	"en-US": Ua,
	"es-ES": Wa,
	"et-EE": Ga,
	"fi-FI": Ka,
	"fr-FR": qa,
	"he-IL": Ja,
	"hr-HR": Ya,
	"hu-HU": Xa,
	"it-IT": Za,
	"ja-JP": Qa,
	"ko-KR": $a,
	"lt-LT": eo,
	"lv-LV": to,
	"nb-NO": no,
	"nl-NL": ro,
	"pl-PL": io,
	"pt-BR": ao,
	"pt-PT": oo,
	"ro-RO": so,
	"ru-RU": co,
	"sk-SK": lo,
	"sl-SI": uo,
	"sr-SP": fo,
	"sv-SE": po,
	"tr-TR": mo,
	"uk-UA": ho,
	"zh-CN": go,
	"zh-TW": _o
};
// node_modules/react-aria/dist/private/datepicker/useDatePickerGroup.mjs
var Z = /* @__PURE__ */ Jn(xi(), 1);
function yo(e, t, n) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
};
// node_modules/react-aria/dist/private/datepicker/useDatePickerGroup.mjs
var Z = /* @__PURE__ */ Jn(xi(), 1);
function bo(e, t, n) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let { direction: r } = m(), i = (0, Z.useMemo)(() => D(t), [t]), { keyboardProps: a } = de({
		shortcuts: {
			"Alt+ArrowDown": () => {
				if ("setOpen" in e) e.setOpen(!0);
				else return !1;
			},
			"Alt+ArrowUp": () => {
				if ("setOpen" in e) e.setOpen(!0);
				else return !1;
			},
			ArrowLeft: (e) => {
				if (n) return !1;
				if (r === "rtl") {
					if (t.current) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						let n = l(e), r = xo(t.current, n.getBoundingClientRect().left, -1);
========
						let n = l(e), r = bo(t.current, n.getBoundingClientRect().left, -1);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						let n = l(e), r = xo(t.current, n.getBoundingClientRect().left, -1);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusPrevious();
					return;
				}
				return !1;
			},
			ArrowRight: (e) => {
				if (n) return !1;
				if (r === "rtl") {
					if (t.current) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						let n = l(e), r = xo(t.current, n.getBoundingClientRect().left, 1);
========
						let n = l(e), r = bo(t.current, n.getBoundingClientRect().left, 1);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						let n = l(e), r = xo(t.current, n.getBoundingClientRect().left, 1);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusNext();
					return;
				}
				return !1;
			}
		},
		allowRepeats: !0
	}), o = () => {
		if (!t.current) return;
		let e = window.event ? l(window.event) : null, n = E(t.current, { tabbable: !0 });
		if (e &&= (n.currentNode = e, n.previousNode()), !e) {
			let t;
			do
				t = n.lastChild(), t && (e = t);
			while (t);
		}
		for (; e?.hasAttribute("data-placeholder");) {
			let t = n.previousNode();
			if (t && t.hasAttribute("data-placeholder")) e = t;
			else break;
		}
		e && e.focus();
	}, { pressProps: s } = Me({
		preventFocusOnPress: !0,
		allowTextSelectionOnPress: !0,
		onPressStart(e) {
			e.pointerType === "mouse" && o();
		},
		onPress(e) {
			(e.pointerType === "touch" || e.pointerType === "pen") && o();
		}
	});
	return Se(s, a);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function xo(e, t, n) {
========
function bo(e, t, n) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function xo(e, t, n) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let r = E(e, { tabbable: !0 }), i = r.nextNode(), a = null, o = 1e400;
	for (; i;) {
		let e = i.getBoundingClientRect().left - t, s = Math.abs(e);
		Math.sign(e) === n && s < o && (a = i, o = s), i = r.nextNode();
	}
	return a;
}
// node_modules/react-aria/dist/private/datepicker/useDateField.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function So(e) {
	return e && e.__esModule ? e.default : e;
}
var Co = /* @__PURE__ */ new WeakMap(), wo = "__reactAriaDateFieldRole", To = "__reactAriaDateFieldFocusManager";
function Eo(e, t, r) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function xo(e) {
	return e && e.__esModule ? e.default : e;
}
var So = /* @__PURE__ */ new WeakMap(), Co = "__reactAriaDateFieldRole", wo = "__reactAriaDateFieldFocusManager";
function To(e, t, r) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let { isInvalid: a, validationErrors: o, validationDetails: s } = t.displayValidation, { labelProps: c, fieldProps: l, descriptionProps: u, errorMessageProps: d } = i({
		...e,
		labelElementType: "span",
		isInvalid: a,
		errorMessage: e.errorMessage || o
	}), f = (0, Z.useRef)(null), { focusWithinProps: m } = p({
		...e,
		onFocusWithin(n) {
			f.current = t.value, e.onFocus?.(n);
		},
		onBlurWithin: (n) => {
			t.confirmPlaceholder(), t.value !== f.current && t.commitValidation(), e.onBlur?.(n);
		},
		onFocusWithinChange: e.onFocusChange
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}), h = Ee(So(yo), "@react-aria/datepicker"), _ = t.maxGranularity === "hour" ? "selectedTimeDescription" : "selectedDateDescription", v = t.maxGranularity === "hour" ? "time" : "date", y = t.value ? h.format(_, { [v]: t.formatValue({ month: "long" }) }) : "", b = n(y), x = e.__reactAriaDateFieldRole === "presentation" ? l["aria-describedby"] : [b["aria-describedby"], l["aria-describedby"]].filter(Boolean).join(" ") || void 0, S = e[To], C = (0, Z.useMemo)(() => S || D(r), [S, r]), w = bo(t, r, e[wo] === "presentation");
	Co.set(t, {
========
	}), h = Ee(xo(vo), "@react-aria/datepicker"), _ = t.maxGranularity === "hour" ? "selectedTimeDescription" : "selectedDateDescription", v = t.maxGranularity === "hour" ? "time" : "date", y = t.value ? h.format(_, { [v]: t.formatValue({ month: "long" }) }) : "", b = n(y), x = e.__reactAriaDateFieldRole === "presentation" ? l["aria-describedby"] : [b["aria-describedby"], l["aria-describedby"]].filter(Boolean).join(" ") || void 0, S = e[wo], C = (0, Z.useMemo)(() => S || D(r), [S, r]), w = yo(t, r, e[Co] === "presentation");
	So.set(t, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}), h = Ee(So(yo), "@react-aria/datepicker"), _ = t.maxGranularity === "hour" ? "selectedTimeDescription" : "selectedDateDescription", v = t.maxGranularity === "hour" ? "time" : "date", y = t.value ? h.format(_, { [v]: t.formatValue({ month: "long" }) }) : "", b = n(y), x = e.__reactAriaDateFieldRole === "presentation" ? l["aria-describedby"] : [b["aria-describedby"], l["aria-describedby"]].filter(Boolean).join(" ") || void 0, S = e[To], C = (0, Z.useMemo)(() => S || D(r), [S, r]), w = bo(t, r, e[wo] === "presentation");
	Co.set(t, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		ariaLabel: e["aria-label"],
		ariaLabelledBy: [c.id, e["aria-labelledby"]].filter(Boolean).join(" ") || void 0,
		ariaDescribedBy: x,
		focusManager: C
	});
	let T = (0, Z.useRef)(e.autoFocus), E;
	E = e.__reactAriaDateFieldRole === "presentation" ? { role: "presentation" } : Se(l, {
		role: "group",
		"aria-disabled": e.isDisabled || void 0,
		"aria-describedby": x
	}), (0, Z.useEffect)(() => {
		T.current && C.focusFirst(), T.current = !1;
	}, [C]), g(e.inputRef, t.defaultValue, t.setValue), pe({
		...e,
		focus() {
			C.focusFirst();
		}
	}, t, e.inputRef);
	let O = {
		type: "hidden",
		name: e.name,
		form: e.form,
		value: t.value?.toString() || "",
		disabled: e.isDisabled
	};
	e.validationBehavior === "native" && (O.type = "text", O.hidden = !0, O.required = e.isRequired, O.onChange = () => {});
	let k = me(e);
	return {
		labelProps: {
			...c,
			onClick: () => {
				C.focusFirst();
			}
		},
		fieldProps: Se(k, E, w, m, {
			onKeyDown: e.onKeyDown,
			onKeyUp: e.onKeyUp,
			style: { unicodeBidi: "isolate" }
		}),
		inputProps: O,
		descriptionProps: u,
		errorMessageProps: d,
		isInvalid: a,
		validationErrors: o,
		validationDetails: s
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Do(e, t, n) {
	let r = Eo(e, t, n);
	return r.inputProps.value = t.timeValue?.toString() || "", r;
}
// node_modules/react-aria/dist/private/datepicker/useDisplayNames.mjs
function Oo(e) {
	return e && e.__esModule ? e.default : e;
}
function ko() {
	let { locale: e } = m(), t = Te(Oo(yo), "@react-aria/datepicker");
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Eo(e, t, n) {
	let r = To(e, t, n);
	return r.inputProps.value = t.timeValue?.toString() || "", r;
}
// node_modules/react-aria/dist/private/datepicker/useDisplayNames.mjs
function Do(e) {
	return e && e.__esModule ? e.default : e;
}
function Oo() {
	let { locale: e } = m(), t = Te(Do(vo), "@react-aria/datepicker");
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return (0, Z.useMemo)(() => {
		try {
			return new Intl.DisplayNames(e, { type: "dateTimeField" });
		} catch {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			return new Ao(e, t);
		}
	}, [e, t]);
}
var Ao = class {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
			return new ko(e, t);
		}
	}, [e, t]);
}
var ko = class {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	constructor(e, t) {
		this.locale = e, this.dictionary = t;
	}
	of(e) {
		return this.dictionary.getStringForLocale(e, this.locale);
	}
};
// node_modules/react-aria/dist/private/datepicker/useDateSegment.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function jo(e, t, n) {
	let r = (0, Z.useRef)(""), { locale: i, direction: a } = m(), o = ko(), { ariaLabel: l, ariaLabelledBy: u, ariaDescribedBy: p, focusManager: h } = Co.get(t), g = e.isPlaceholder ? "" : e.text, y = (0, Z.useMemo)(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), b = te({
========
function Ao(e, t, n) {
	let r = (0, Z.useRef)(""), { locale: i, direction: a } = m(), o = Oo(), { ariaLabel: l, ariaLabelledBy: u, ariaDescribedBy: p, focusManager: h } = So.get(t), g = e.isPlaceholder ? "" : e.text, y = (0, Z.useMemo)(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), b = te({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function jo(e, t, n) {
	let r = (0, Z.useRef)(""), { locale: i, direction: a } = m(), o = ko(), { ariaLabel: l, ariaLabelledBy: u, ariaDescribedBy: p, focusManager: h } = Co.get(t), g = e.isPlaceholder ? "" : e.text, y = (0, Z.useMemo)(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), b = te({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		month: "long",
		timeZone: y.timeZone
	}), x = te({
		hour: "numeric",
		hour12: y.hour12,
		timeZone: y.timeZone
	});
	if (e.type === "month" && !e.isPlaceholder) {
		let e = b.format(t.dateValue);
		g = e === g ? e : `${g} \u{2013} ${e}`;
	} else e.type === "hour" && !e.isPlaceholder && (g = x.format(t.dateValue));
	let { spinButtonProps: S } = ue({
		value: e.value ?? void 0,
		textValue: g,
		minValue: e.minValue,
		maxValue: e.maxValue,
		isDisabled: t.isDisabled,
		isReadOnly: t.isReadOnly || !e.isEditable,
		isRequired: t.isRequired,
		onIncrement: () => {
			r.current = "", t.increment(e.type);
		},
		onDecrement: () => {
			r.current = "", t.decrement(e.type);
		},
		onIncrementPage: () => {
			r.current = "", t.incrementPage(e.type);
		},
		onDecrementPage: () => {
			r.current = "", t.decrementPage(e.type);
		},
		onIncrementToMax: () => {
			r.current = "", t.incrementToMax(e.type);
		},
		onDecrementToMin: () => {
			r.current = "", t.decrementToMin(e.type);
		}
	}), C = (0, Z.useMemo)(() => new Ie(i, { maximumFractionDigits: 0 }), [i]), w = () => {
		if (e.text === e.placeholder && h.focusPrevious(), C.isValidPartialNumber(e.text) && !t.isReadOnly && !e.isPlaceholder) {
			let n = e.text.slice(0, -1), i = C.parse(n);
			n = i === 0 ? "" : n, n.length === 0 || i === 0 ? t.clearSegment(e.type) : t.setSegment(e.type, i), r.current = n;
		} else (e.type === "dayPeriod" || e.type === "era") && t.clearSegment(e.type);
	}, { keyboardProps: E } = de({
		shortcuts: {
			Backspace: () => {
				w();
			},
			Delete: () => {
				w();
			},
			"Mod+a": () => {}
		},
		allowRepeats: !0
	}), { startsWith: D } = Le({ sensitivity: "base" }), O = te({
		hour: "numeric",
		hour12: !0
	}), k = (0, Z.useMemo)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setHours(0), O.formatToParts(e).find((e) => e.type === "dayPeriod").value;
	}, [O]), ne = (0, Z.useMemo)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setHours(12), O.formatToParts(e).find((e) => e.type === "dayPeriod").value;
	}, [O]), re = te({
		year: "numeric",
		era: "narrow",
		timeZone: "UTC"
	}), ie = (0, Z.useMemo)(() => {
		if (e.type !== "era") return [];
		let n = Ae(new d(1, 1, 1), t.calendar), r = t.calendar.getEras().map((e) => {
			let t = n.set({
				year: 1,
				month: 1,
				day: 1,
				era: e
			}).toDate("UTC");
			return {
				era: e,
				formatted: re.formatToParts(t).find((e) => e.type === "era")?.value ?? e
			};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		}), i = Mo(r.map((e) => e.formatted));
========
		}), i = jo(r.map((e) => e.formatted));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		}), i = Mo(r.map((e) => e.formatted));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		if (i) for (let e of r) e.formatted = e.formatted.slice(i);
		return r;
	}, [
		re,
		t.calendar,
		e.type
	]), ae = (n) => {
		if (t.isDisabled || t.isReadOnly) return;
		let i = r.current + n;
		switch (e.type) {
			case "dayPeriod":
				if (D(k, n)) t.setSegment("dayPeriod", 0);
				else if (D(ne, n)) t.setSegment("dayPeriod", 1);
				else break;
				h.focusNext();
				break;
			case "era": {
				let e = ie.find((e) => D(e.formatted, n));
				e && (t.setSegment("era", e.era), h.focusNext());
				break;
			}
			case "day":
			case "hour":
			case "minute":
			case "second":
			case "month":
			case "year": {
				if (!C.isValidPartialNumber(i)) return;
				let a = C.parse(i), o = a;
				if (e.maxValue !== void 0 && a > e.maxValue && (o = C.parse(n)), isNaN(a)) return;
				t.setSegment(e.type, o), e.maxValue !== void 0 && (Number(a + "0") > e.maxValue || i.length >= String(e.maxValue).length) ? (r.current = "", h.focusNext()) : r.current = i;
				break;
			}
		}
	}, oe = () => {
		r.current = "", n.current && T(n.current, { containingElement: _(n.current) }), window.getSelection()?.collapse(n.current);
	}, se = (0, Z.useRef)(typeof document < "u" ? document : null);
	ee(se, "selectionchange", () => {
		let e = window.getSelection();
		e?.anchorNode && s(n.current, e?.anchorNode) && c() === n.current && e.collapse(n.current);
	});
	let ce = (0, Z.useRef)("");
	ee(n, "beforeinput", (r) => {
		if (n.current) switch (r.preventDefault(), r.inputType) {
			case "deleteContentBackward":
			case "deleteContentForward":
				C.isValidPartialNumber(e.text) && !t.isReadOnly && w();
				break;
			case "insertCompositionText":
				ce.current = n.current.textContent, n.current.textContent = n.current.textContent;
				break;
			default: r.data != null && ae(r.data);
		}
	}), ee(n, "input", (e) => {
		let { inputType: t, data: r } = e;
		t === "insertCompositionText" && (n.current && (n.current.textContent = ce.current), r != null && (D(k, r) || D(ne, r)) && ae(r));
	}), Ce(() => {
		let e = n.current;
		return () => {
			c() === e && (h.focusPrevious() || h.focusNext());
		};
	}, [n, h]);
	let le = f() || e.type === "timeZoneName" ? {
		role: "textbox",
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuetext": null,
		"aria-valuenow": null
	} : {};
	e !== (0, Z.useMemo)(() => t.segments.find((e) => e.isEditable), [t.segments]) && !t.isInvalid && (p = void 0);
	let fe = v(), pe = !t.isDisabled && !t.isReadOnly && e.isEditable, me = e.type === "literal" ? "" : o.of(e.type), he = Ne({
		"aria-label": `${me}${l ? `, ${l}` : ""}${u ? ", " : ""}`,
		"aria-labelledby": u
	});
	if (e.type === "literal") return { segmentProps: { "aria-hidden": !0 } };
	let ge = { caretColor: "transparent" };
	if (a === "rtl") {
		ge.unicodeBidi = "embed";
		let t = y[e.type];
		(t === "numeric" || t === "2-digit") && (ge.direction = "ltr");
	}
	return { segmentProps: Se(S, he, {
		id: fe,
		...le,
		...E,
		"aria-invalid": t.isInvalid ? "true" : void 0,
		"aria-describedby": p,
		"aria-readonly": t.isReadOnly || !e.isEditable ? "true" : void 0,
		"data-placeholder": e.isPlaceholder || void 0,
		contentEditable: pe,
		suppressContentEditableWarning: pe,
		spellCheck: pe ? "false" : void 0,
		autoCorrect: pe ? "off" : void 0,
		enterKeyHint: pe ? "next" : void 0,
		inputMode: t.isDisabled || e.type === "dayPeriod" || e.type === "era" || !pe ? void 0 : "numeric",
		tabIndex: t.isDisabled ? void 0 : 0,
		onFocus: oe,
		style: ge,
		onPointerDown(e) {
			e.stopPropagation();
		},
		onMouseDown(e) {
			e.stopPropagation();
		}
	}) };
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Mo(e) {
========
function jo(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Mo(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	e.sort();
	let t = e[0], n = e[e.length - 1];
	for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return e;
	return 0;
}
// node_modules/react-stately/dist/private/intl/datepicker/ar-AE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var No = {};
No = {
========
var Mo = {};
Mo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var No = {};
No = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.maxValue} \u{623}\u{648} \u{642}\u{628}\u{644} \u{630}\u{644}\u{643}.`,
	rangeReversed: "تاريخ البدء يجب أن يكون قبل تاريخ الانتهاء.",
	rangeUnderflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.minValue} \u{623}\u{648} \u{628}\u{639}\u{62F} \u{630}\u{644}\u{643}.`,
	unavailableDate: "البيانات المحددة غير متاحة."
};
// node_modules/react-stately/dist/private/intl/datepicker/bg-BG.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Po = {};
Po = {
========
var No = {};
No = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Po = {};
Po = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.maxValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{440}\u{430}\u{43D}\u{43D}\u{430}.`,
	rangeReversed: "Началната дата трябва да е преди крайната.",
	rangeUnderflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.minValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{43A}\u{44A}\u{441}\u{43D}\u{43E}.`,
	unavailableDate: "Избраната дата не е налична."
};
// node_modules/react-stately/dist/private/intl/datepicker/cs-CZ.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Fo = {};
Fo = {
========
var Po = {};
Po = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Fo = {};
Fo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Hodnota mus\xed b\xfdt ${e.maxValue} nebo d\u{159}\xedv\u{11B}j\u{161}\xed.`,
	rangeReversed: "Datum zahájení musí předcházet datu ukončení.",
	rangeUnderflow: (e) => `Hodnota mus\xed b\xfdt ${e.minValue} nebo pozd\u{11B}j\u{161}\xed.`,
	unavailableDate: "Vybrané datum není k dispozici."
};
// node_modules/react-stately/dist/private/intl/datepicker/da-DK.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Io = {};
Io = {
========
var Fo = {};
Fo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Io = {};
Io = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `V\xe6rdien skal v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: "Startdatoen skal være før slutdatoen.",
	rangeUnderflow: (e) => `V\xe6rdien skal v\xe6re ${e.minValue} eller nyere.`,
	unavailableDate: "Den valgte dato er ikke tilgængelig."
};
// node_modules/react-stately/dist/private/intl/datepicker/de-DE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Lo = {};
Lo = {
========
var Io = {};
Io = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Lo = {};
Lo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Der Wert muss ${e.maxValue} oder fr\xfcher sein.`,
	rangeReversed: "Das Startdatum muss vor dem Enddatum liegen.",
	rangeUnderflow: (e) => `Der Wert muss ${e.minValue} oder sp\xe4ter sein.`,
	unavailableDate: "Das ausgewählte Datum ist nicht verfügbar."
};
// node_modules/react-stately/dist/private/intl/datepicker/el-GR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ro = {};
Ro = {
========
var Lo = {};
Lo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ro = {};
Ro = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.maxValue} \u{3AE} \u{3C0}\u{3B1}\u{3BB}\u{3B1}\u{3B9}\u{3CC}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	rangeReversed: "Η ημερομηνία έναρξης πρέπει να είναι πριν από την ημερομηνία λήξης.",
	rangeUnderflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.minValue} \u{3AE} \u{3BC}\u{3B5}\u{3C4}\u{3B1}\u{3B3}\u{3B5}\u{3BD}\u{3AD}\u{3C3}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	unavailableDate: "Η επιλεγμένη ημερομηνία δεν είναι διαθέσιμη."
};
// node_modules/react-stately/dist/private/intl/datepicker/en-US.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var zo = {};
zo = {
========
var Ro = {};
Ro = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var zo = {};
zo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeUnderflow: (e) => `Value must be ${e.minValue} or later.`,
	rangeOverflow: (e) => `Value must be ${e.maxValue} or earlier.`,
	rangeReversed: "Start date must be before end date.",
	unavailableDate: "Selected date unavailable."
};
// node_modules/react-stately/dist/private/intl/datepicker/es-ES.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Bo = {};
Bo = {
========
var zo = {};
zo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Bo = {};
Bo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `El valor debe ser ${e.maxValue} o anterior.`,
	rangeReversed: "La fecha de inicio debe ser anterior a la fecha de finalización.",
	rangeUnderflow: (e) => `El valor debe ser ${e.minValue} o posterior.`,
	unavailableDate: "Fecha seleccionada no disponible."
};
// node_modules/react-stately/dist/private/intl/datepicker/et-EE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Vo = {};
Vo = {
========
var Bo = {};
Bo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Vo = {};
Vo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `V\xe4\xe4rtus peab olema ${e.maxValue} v\xf5i varasem.`,
	rangeReversed: "Alguskuupäev peab olema enne lõppkuupäeva.",
	rangeUnderflow: (e) => `V\xe4\xe4rtus peab olema ${e.minValue} v\xf5i hilisem.`,
	unavailableDate: "Valitud kuupäev pole saadaval."
};
// node_modules/react-stately/dist/private/intl/datepicker/fi-FI.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ho = {};
Ho = {
========
var Vo = {};
Vo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ho = {};
Ho = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Arvon on oltava ${e.maxValue} tai sit\xe4 aikaisempi.`,
	rangeReversed: "Aloituspäivän on oltava ennen lopetuspäivää.",
	rangeUnderflow: (e) => `Arvon on oltava ${e.minValue} tai sit\xe4 my\xf6h\xe4isempi.`,
	unavailableDate: "Valittu päivämäärä ei ole käytettävissä."
};
// node_modules/react-stately/dist/private/intl/datepicker/fr-FR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Uo = {};
Uo = {
========
var Ho = {};
Ho = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Uo = {};
Uo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `La valeur doit \xeatre ${e.maxValue} ou ant\xe9rieure.`,
	rangeReversed: "La date de début doit être antérieure à la date de fin.",
	rangeUnderflow: (e) => `La valeur doit \xeatre ${e.minValue} ou ult\xe9rieure.`,
	unavailableDate: "La date sélectionnée n’est pas disponible."
};
// node_modules/react-stately/dist/private/intl/datepicker/he-IL.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Wo = {};
Wo = {
========
var Uo = {};
Uo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Wo = {};
Wo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.maxValue} \u{5D0}\u{5D5} \u{5DE}\u{5D5}\u{5E7}\u{5D3}\u{5DD} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	rangeReversed: "תאריך ההתחלה חייב להיות לפני תאריך הסיום.",
	rangeUnderflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.minValue} \u{5D0}\u{5D5} \u{5DE}\u{5D0}\u{5D5}\u{5D7}\u{5E8} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	unavailableDate: "התאריך הנבחר אינו זמין."
};
// node_modules/react-stately/dist/private/intl/datepicker/hr-HR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Go = {};
Go = {
========
var Wo = {};
Wo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Go = {};
Go = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Vrijednost mora biti ${e.maxValue} ili ranije.`,
	rangeReversed: "Datum početka mora biti prije datuma završetka.",
	rangeUnderflow: (e) => `Vrijednost mora biti ${e.minValue} ili kasnije.`,
	unavailableDate: "Odabrani datum nije dostupan."
};
// node_modules/react-stately/dist/private/intl/datepicker/hu-HU.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ko = {};
Ko = {
========
var Go = {};
Go = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ko = {};
Ko = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Az \xe9rt\xe9knek ${e.maxValue} vagy kor\xe1bbinak kell lennie.`,
	rangeReversed: "A kezdő dátumnak a befejező dátumnál korábbinak kell lennie.",
	rangeUnderflow: (e) => `Az \xe9rt\xe9knek ${e.minValue} vagy k\xe9s\u{151}bbinek kell lennie.`,
	unavailableDate: "A kiválasztott dátum nem érhető el."
};
// node_modules/react-stately/dist/private/intl/datepicker/it-IT.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var qo = {};
qo = {
========
var Ko = {};
Ko = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var qo = {};
qo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Il valore deve essere ${e.maxValue} o precedente.`,
	rangeReversed: "La data di inizio deve essere antecedente alla data di fine.",
	rangeUnderflow: (e) => `Il valore deve essere ${e.minValue} o successivo.`,
	unavailableDate: "Data selezionata non disponibile."
};
// node_modules/react-stately/dist/private/intl/datepicker/ja-JP.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Jo = {};
Jo = {
========
var qo = {};
qo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Jo = {};
Jo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{5024}\u{306F} ${e.maxValue} \u{4EE5}\u{4E0B}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	rangeReversed: "開始日は終了日より前にする必要があります。",
	rangeUnderflow: (e) => `\u{5024}\u{306F} ${e.minValue} \u{4EE5}\u{4E0A}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	unavailableDate: "選択した日付は使用できません。"
};
// node_modules/react-stately/dist/private/intl/datepicker/ko-KR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Yo = {};
Yo = {
========
var Jo = {};
Jo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Yo = {};
Yo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{AC12}\u{C740} ${e.maxValue} \u{C774}\u{C804}\u{C774}\u{C5B4}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	rangeReversed: "시작일은 종료일 이전이어야 합니다.",
	rangeUnderflow: (e) => `\u{AC12}\u{C740} ${e.minValue} \u{C774}\u{D6C4}\u{C5EC}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	unavailableDate: "선택한 날짜를 사용할 수 없습니다."
};
// node_modules/react-stately/dist/private/intl/datepicker/lt-LT.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Xo = {};
Xo = {
========
var Yo = {};
Yo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Xo = {};
Xo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.maxValue} arba ankstesn\u{117}.`,
	rangeReversed: "Pradžios data turi būti ankstesnė nei pabaigos data.",
	rangeUnderflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.minValue} arba naujesn\u{117}.`,
	unavailableDate: "Pasirinkta data nepasiekiama."
};
// node_modules/react-stately/dist/private/intl/datepicker/lv-LV.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Zo = {};
Zo = {
========
var Xo = {};
Xo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Zo = {};
Zo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.maxValue} vai agr\u{101}kai.`,
	rangeReversed: "Sākuma datumam ir jābūt pirms beigu datuma.",
	rangeUnderflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.minValue} vai v\u{113}l\u{101}kai.`,
	unavailableDate: "Atlasītais datums nav pieejams."
};
// node_modules/react-stately/dist/private/intl/datepicker/nb-NO.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Qo = {};
Qo = {
========
var Zo = {};
Zo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Qo = {};
Qo = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Verdien m\xe5 v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: "Startdatoen må være før sluttdatoen.",
	rangeUnderflow: (e) => `Verdien m\xe5 v\xe6re ${e.minValue} eller senere.`,
	unavailableDate: "Valgt dato utilgjengelig."
};
// node_modules/react-stately/dist/private/intl/datepicker/nl-NL.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var $o = {};
$o = {
========
var Qo = {};
Qo = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var $o = {};
$o = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Waarde moet ${e.maxValue} of eerder zijn.`,
	rangeReversed: "De startdatum moet voor de einddatum liggen.",
	rangeUnderflow: (e) => `Waarde moet ${e.minValue} of later zijn.`,
	unavailableDate: "Geselecteerde datum niet beschikbaar."
};
// node_modules/react-stately/dist/private/intl/datepicker/pl-PL.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var es = {};
es = {
========
var $o = {};
$o = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var es = {};
es = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.maxValue} lub wcze\u{15B}niejsz\u{105}.`,
	rangeReversed: "Data rozpoczęcia musi być wcześniejsza niż data zakończenia.",
	rangeUnderflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.minValue} lub p\xf3\u{17A}niejsz\u{105}.`,
	unavailableDate: "Wybrana data jest niedostępna."
};
// node_modules/react-stately/dist/private/intl/datepicker/pt-BR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ts = {};
ts = {
========
var es = {};
es = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ts = {};
ts = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `O valor deve ser ${e.maxValue} ou anterior.`,
	rangeReversed: "A data inicial deve ser anterior à data final.",
	rangeUnderflow: (e) => `O valor deve ser ${e.minValue} ou posterior.`,
	unavailableDate: "Data selecionada indisponível."
};
// node_modules/react-stately/dist/private/intl/datepicker/pt-PT.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ns = {};
ns = {
========
var ts = {};
ts = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ns = {};
ns = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `O valor tem de ser ${e.maxValue} ou anterior.`,
	rangeReversed: "A data de início deve ser anterior à data de fim.",
	rangeUnderflow: (e) => `O valor tem de ser ${e.minValue} ou posterior.`,
	unavailableDate: "Data selecionada indisponível."
};
// node_modules/react-stately/dist/private/intl/datepicker/ro-RO.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var rs = {};
rs = {
========
var ns = {};
ns = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var rs = {};
rs = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Valoarea trebuie s\u{103} fie ${e.maxValue} sau anterioar\u{103}.`,
	rangeReversed: "Data de început trebuie să fie anterioară datei de sfârșit.",
	rangeUnderflow: (e) => `Valoarea trebuie s\u{103} fie ${e.minValue} sau ulterioar\u{103}.`,
	unavailableDate: "Data selectată nu este disponibilă."
};
// node_modules/react-stately/dist/private/intl/datepicker/ru-RU.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var is = {};
is = {
========
var rs = {};
rs = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var is = {};
is = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{43F}\u{43E}\u{437}\u{436}\u{435} ${e.maxValue}.`,
	rangeReversed: "Дата начала должна предшествовать дате окончания.",
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{44C}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: "Выбранная дата недоступна."
};
// node_modules/react-stately/dist/private/intl/datepicker/sk-SK.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var as = {};
as = {
========
var is = {};
is = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var as = {};
as = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Hodnota mus\xed by\u{165} ${e.maxValue} alebo skor\u{161}ia.`,
	rangeReversed: "Dátum začiatku musí byť skorší ako dátum konca.",
	rangeUnderflow: (e) => `Hodnota mus\xed by\u{165} ${e.minValue} alebo neskor\u{161}ia.`,
	unavailableDate: "Vybratý dátum je nedostupný."
};
// node_modules/react-stately/dist/private/intl/datepicker/sl-SI.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var os = {};
os = {
========
var as = {};
as = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var os = {};
os = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Vrednost mora biti ${e.maxValue} ali starej\u{161}a.`,
	rangeReversed: "Začetni datum mora biti pred končnim datumom.",
	rangeUnderflow: (e) => `Vrednost mora biti ${e.minValue} ali novej\u{161}a.`,
	unavailableDate: "Izbrani datum ni na voljo."
};
// node_modules/react-stately/dist/private/intl/datepicker/sr-SP.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ss = {};
ss = {
========
var os = {};
os = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ss = {};
ss = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `Vrednost mora da bude ${e.maxValue} ili starija.`,
	rangeReversed: "Datum početka mora biti pre datuma završetka.",
	rangeUnderflow: (e) => `Vrednost mora da bude ${e.minValue} ili novija.`,
	unavailableDate: "Izabrani datum nije dostupan."
};
// node_modules/react-stately/dist/private/intl/datepicker/sv-SE.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var cs = {};
cs = {
========
var ss = {};
ss = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var cs = {};
cs = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `V\xe4rdet m\xe5ste vara ${e.maxValue} eller tidigare.`,
	rangeReversed: "Startdatumet måste vara före slutdatumet.",
	rangeUnderflow: (e) => `V\xe4rdet m\xe5ste vara ${e.minValue} eller senare.`,
	unavailableDate: "Det valda datumet är inte tillgängligt."
};
// node_modules/react-stately/dist/private/intl/datepicker/tr-TR.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ls = {};
ls = {
========
var cs = {};
cs = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ls = {};
ls = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `De\u{11F}er, ${e.maxValue} veya \xf6ncesi olmal\u{131}d\u{131}r.`,
	rangeReversed: "Başlangıç tarihi bitiş tarihinden önce olmalıdır.",
	rangeUnderflow: (e) => `De\u{11F}er, ${e.minValue} veya sonras\u{131} olmal\u{131}d\u{131}r.`,
	unavailableDate: "Seçilen tarih kullanılamıyor."
};
// node_modules/react-stately/dist/private/intl/datepicker/uk-UA.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var us = {};
us = {
========
var ls = {};
ls = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var us = {};
us = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{43F}\u{456}\u{437}\u{43D}\u{456}\u{448}\u{435} ${e.maxValue}.`,
	rangeReversed: "Дата початку має передувати даті завершення.",
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{456}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: "Вибрана дата недоступна."
};
// node_modules/react-stately/dist/private/intl/datepicker/zh-CN.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ds = {};
ds = {
========
var us = {};
us = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ds = {};
ds = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{65E5}\u{671F}\u{3002}`,
	rangeReversed: "开始日期必须早于结束日期。",
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{65E5}\u{671F}\u{3002}`,
	unavailableDate: "所选日期不可用。"
};
// node_modules/react-stately/dist/private/intl/datepicker/zh-TW.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var fs = {};
fs = {
========
var ds = {};
ds = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var fs = {};
fs = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{3002}`,
	rangeReversed: "開始日期必須在結束日期之前。",
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{3002}`,
	unavailableDate: "所選日期無法使用。"
};
// node_modules/react-stately/dist/private/datepicker/intlStrings.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var ps = {};
ps = {
	"ar-AE": No,
	"bg-BG": Po,
	"cs-CZ": Fo,
	"da-DK": Io,
	"de-DE": Lo,
	"el-GR": Ro,
	"en-US": zo,
	"es-ES": Bo,
	"et-EE": Vo,
	"fi-FI": Ho,
	"fr-FR": Uo,
	"he-IL": Wo,
	"hr-HR": Go,
	"hu-HU": Ko,
	"it-IT": qo,
	"ja-JP": Jo,
	"ko-KR": Yo,
	"lt-LT": Xo,
	"lv-LV": Zo,
	"nb-NO": Qo,
	"nl-NL": $o,
	"pl-PL": es,
	"pt-BR": ts,
	"pt-PT": ns,
	"ro-RO": rs,
	"ru-RU": is,
	"sk-SK": as,
	"sl-SI": os,
	"sr-SP": ss,
	"sv-SE": cs,
	"tr-TR": ls,
	"uk-UA": us,
	"zh-CN": ds,
	"zh-TW": fs
};
// node_modules/react-stately/dist/private/datepicker/utils.mjs
function ms(e) {
	return e && e.__esModule ? e.default : e;
}
var hs = new ge(ms(ps));
function gs() {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var fs = {};
fs = {
	"ar-AE": Mo,
	"bg-BG": No,
	"cs-CZ": Po,
	"da-DK": Fo,
	"de-DE": Io,
	"el-GR": Lo,
	"en-US": Ro,
	"es-ES": zo,
	"et-EE": Bo,
	"fi-FI": Vo,
	"fr-FR": Ho,
	"he-IL": Uo,
	"hr-HR": Wo,
	"hu-HU": Go,
	"it-IT": Ko,
	"ja-JP": qo,
	"ko-KR": Jo,
	"lt-LT": Yo,
	"lv-LV": Xo,
	"nb-NO": Zo,
	"nl-NL": Qo,
	"pl-PL": $o,
	"pt-BR": es,
	"pt-PT": ts,
	"ro-RO": ns,
	"ru-RU": rs,
	"sk-SK": is,
	"sl-SI": as,
	"sr-SP": os,
	"sv-SE": ss,
	"tr-TR": cs,
	"uk-UA": ls,
	"zh-CN": us,
	"zh-TW": ds
};
// node_modules/react-stately/dist/private/datepicker/utils.mjs
function ps(e) {
	return e && e.__esModule ? e.default : e;
}
var ms = new ge(ps(fs));
function hs() {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let e = typeof navigator < "u" && (navigator.language || navigator.userLanguage) || "en-US";
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = "en-US";
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function _s(e, t, n, i, a) {
	let o = e != null && n != null && e.compare(n) > 0, s = e != null && t != null && e.compare(t) < 0, c = e != null && i?.(e) || !1, l = o || s || c, u = [];
	if (l) {
		let e = gs(), i = ge.getGlobalDictionaryForPackage("@react-stately/datepicker") || hs, l = new xe(e, i), d = new r(e, bs({}, a)), f = d.resolvedOptions().timeZone;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function gs(e, t, n, i, a) {
	let o = e != null && n != null && e.compare(n) > 0, s = e != null && t != null && e.compare(t) < 0, c = e != null && i?.(e) || !1, l = o || s || c, u = [];
	if (l) {
		let e = hs(), i = ge.getGlobalDictionaryForPackage("@react-stately/datepicker") || ms, l = new xe(e, i), d = new r(e, ys({}, a)), f = d.resolvedOptions().timeZone;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		s && t != null && u.push(l.format("rangeUnderflow", { minValue: d.format(t.toDate(f)) })), o && n != null && u.push(l.format("rangeOverflow", { maxValue: d.format(n.toDate(f)) })), c && u.push(l.format("unavailableDate"));
	}
	return {
		isInvalid: l,
		validationErrors: u,
		validationDetails: {
			badInput: c,
			customError: !1,
			patternMismatch: !1,
			rangeOverflow: o,
			rangeUnderflow: s,
			stepMismatch: !1,
			tooLong: !1,
			tooShort: !1,
			typeMismatch: !1,
			valueMissing: !1,
			valid: !l
		}
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var vs = {
========
var _s = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var vs = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit",
	second: "2-digit"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, ys = {
========
}, vs = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}, ys = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function bs(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? ys : vs,
========
function ys(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? vs : _s,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function bs(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? ys : vs,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...e
	};
	let n = t.granularity || "minute", r = Object.keys(e), i = r.indexOf(t.maxGranularity ?? "year");
	i < 0 && (i = 0);
	let a = r.indexOf(n);
	if (a < 0 && (a = 2), i > a) throw Error("maxGranularity must be greater than granularity");
	let o = r.slice(i, a + 1).reduce((t, n) => (t[n] = e[n], t), {});
	return t.hourCycle != null && (o.hour12 = t.hourCycle === 12), o.timeZone = t.timeZone || "UTC", (n === "hour" || n === "minute" || n === "second") && t.timeZone && !t.hideTimeZone && (o.timeZoneName = "short"), t.showEra && i === 0 && (o.era = "short"), o;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function xs(e, t) {
	if (e === null) return null;
	if (e) return Ae(e, t);
}
function Ss(e, t, n, r) {
	if (e) return xs(e, n);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function bs(e, t) {
	if (e === null) return null;
	if (e) return Ae(e, t);
}
function xs(e, t, n, r) {
	if (e) return bs(e, n);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let i = Ae(_e(r ?? ve()).set({
		hour: 0,
		minute: 0,
		second: 0,
		millisecond: 0
	}), n);
	return t === "year" || t === "month" || t === "day" ? Oe(i) : r ? i : ke(i);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Cs(e, t) {
========
function Ss(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Cs(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = e && "timeZone" in e ? e.timeZone : void 0, r = e && "minute" in e ? "minute" : "day";
	if (e && t && !(t in e)) throw Error("Invalid granularity " + t + " for value " + e.toString());
	let [i, a] = (0, Z.useState)([r, n]);
	e && (i[0] !== r || i[1] !== n) && a([r, n]), t ||= e ? r : i[0];
	let o = e ? n : i[1];
	return [t, o];
}
// node_modules/react-stately/dist/private/datepicker/placeholders.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ws = new ge({
========
var Cs = new ge({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var ws = new ge({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	ach: {
		year: "mwaka",
		month: "dwe",
		day: "nino"
	},
	af: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	am: {
		year: "ዓዓዓዓ",
		month: "ሚሜ",
		day: "ቀቀ"
	},
	an: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ar: {
		year: "سنة",
		month: "شهر",
		day: "يوم"
	},
	ast: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	az: {
		year: "iiii",
		month: "aa",
		day: "gg"
	},
	be: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bg: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bn: {
		year: "yyyy",
		month: "মিমি",
		day: "dd"
	},
	br: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	bs: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	ca: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	cak: {
		year: "jjjj",
		month: "ii",
		day: "q'q'"
	},
	ckb: {
		year: "ساڵ",
		month: "مانگ",
		day: "ڕۆژ"
	},
	cs: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	cy: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	da: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	de: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	dsb: {
		year: "llll",
		month: "mm",
		day: "źź"
	},
	el: {
		year: "εεεε",
		month: "μμ",
		day: "ηη"
	},
	en: {
		year: "yyyy",
		month: "mm",
		day: "dd"
	},
	eo: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	es: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	et: {
		year: "aaaa",
		month: "kk",
		day: "pp"
	},
	eu: {
		year: "uuuu",
		month: "hh",
		day: "ee"
	},
	fa: {
		year: "سال",
		month: "ماه",
		day: "روز"
	},
	ff: {
		year: "hhhh",
		month: "ll",
		day: "ññ"
	},
	fi: {
		year: "vvvv",
		month: "kk",
		day: "pp"
	},
	fr: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	fy: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	ga: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gd: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gl: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	he: {
		year: "שנה",
		month: "חודש",
		day: "יום"
	},
	hr: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	hsb: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	hu: {
		year: "éééé",
		month: "hh",
		day: "nn"
	},
	ia: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	id: {
		year: "tttt",
		month: "bb",
		day: "hh"
	},
	is: {
		year: "áááá",
		month: "mm",
		day: "dd"
	},
	it: {
		year: "aaaa",
		month: "mm",
		day: "gg"
	},
	ja: {
		year: "年",
		month: "月",
		day: "日"
	},
	ka: {
		year: "წწწწ",
		month: "თთ",
		day: "რრ"
	},
	kk: {
		year: "жжжж",
		month: "аа",
		day: "кк"
	},
	kn: {
		year: "ವವವವ",
		month: "ಮಿಮೀ",
		day: "ದಿದಿ"
	},
	ko: {
		year: "연도",
		month: "월",
		day: "일"
	},
	lb: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	lo: {
		year: "ປປປປ",
		month: "ດດ",
		day: "ວວ"
	},
	lt: {
		year: "mmmm",
		month: "mm",
		day: "dd"
	},
	lv: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	meh: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ml: {
		year: "വർഷം",
		month: "മാസം",
		day: "തീയതി"
	},
	ms: {
		year: "tttt",
		month: "mm",
		day: "hh"
	},
	nb: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	nl: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	nn: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	no: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	oc: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	pl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	pt: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	rm: {
		year: "oooo",
		month: "mm",
		day: "dd"
	},
	ro: {
		year: "aaaa",
		month: "ll",
		day: "zz"
	},
	ru: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	sc: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	scn: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	sk: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	sl: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	sr: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	"sr-Latn": {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	sv: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	szl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	tg: {
		year: "сссс",
		month: "мм",
		day: "рр"
	},
	th: {
		year: "ปปปป",
		month: "ดด",
		day: "วว"
	},
	tr: {
		year: "yyyy",
		month: "aa",
		day: "gg"
	},
	uk: {
		year: "рррр",
		month: "мм",
		day: "дд"
	},
	"zh-CN": {
		year: "年",
		month: "月",
		day: "日"
	},
	"zh-TW": {
		year: "年",
		month: "月",
		day: "日"
	}
}, "en");
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Ts(e, t, n) {
	return e === "era" || e === "dayPeriod" ? t : e === "year" || e === "month" || e === "day" ? ws.getStringForLocale(e, n) : "––";
}
// node_modules/react-stately/dist/private/datepicker/IncompleteDate.mjs
var Es = class e {
	constructor(e, t, n) {
		if (this.era = n?.era ?? null, this.calendar = e, this.year = n?.year ?? null, this.month = n?.month ?? null, this.day = n?.day ?? null, this.hour = n?.hour ?? null, this.hourCycle = t, this.dayPeriod = null, this.minute = n?.minute ?? null, this.second = n?.second ?? null, this.millisecond = n?.millisecond ?? null, this.offset = "offset" in (n ?? {}) ? n.offset : null, this.hour != null) {
			let [e, n] = Os(this.hour, t);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function ws(e, t, n) {
	return e === "era" || e === "dayPeriod" ? t : e === "year" || e === "month" || e === "day" ? Cs.getStringForLocale(e, n) : "––";
}
// node_modules/react-stately/dist/private/datepicker/IncompleteDate.mjs
var Ts = class e {
	constructor(e, t, n) {
		if (this.era = n?.era ?? null, this.calendar = e, this.year = n?.year ?? null, this.month = n?.month ?? null, this.day = n?.day ?? null, this.hour = n?.hour ?? null, this.hourCycle = t, this.dayPeriod = null, this.minute = n?.minute ?? null, this.second = n?.second ?? null, this.millisecond = n?.millisecond ?? null, this.offset = "offset" in (n ?? {}) ? n.offset : null, this.hour != null) {
			let [e, n] = Ds(this.hour, t);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			this.dayPeriod = e, this.hour = n;
		}
	}
	copy() {
		let t = new e(this.calendar, this.hourCycle);
		return t.era = this.era, t.year = this.year, t.month = this.month, t.day = this.day, t.hour = this.hour, t.dayPeriod = this.dayPeriod, t.minute = this.minute, t.second = this.second, t.millisecond = this.millisecond, t.offset = this.offset, t;
	}
	isComplete(e) {
		return e.every((e) => this[e] != null);
	}
	validate(e, t) {
		return t.every((t) => {
			if ((t === "hour" || t === "dayPeriod") && "hour" in e) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				let [t, n] = Os(e.hour, this.hourCycle);
========
				let [t, n] = Ds(e.hour, this.hourCycle);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				let [t, n] = Os(e.hour, this.hourCycle);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				return this.dayPeriod === t && this.hour === n;
			}
			return this[t] === e[t];
		});
	}
	isCleared(e) {
		return e.every((e) => this[e] === null);
	}
	set(e, t, n) {
		let r = this.copy();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		return r[e] = t, e === "hour" && r.dayPeriod == null && "hour" in n && (r.dayPeriod = Os(n.hour, this.hourCycle)[0]), e === "year" && r.era == null && (r.era = n.era), e !== "second" && e !== "literal" && e !== "timeZoneName" && (r.offset = null), r;
========
		return r[e] = t, e === "hour" && r.dayPeriod == null && "hour" in n && (r.dayPeriod = Ds(n.hour, this.hourCycle)[0]), e === "year" && r.era == null && (r.era = n.era), e !== "second" && e !== "literal" && e !== "timeZoneName" && (r.offset = null), r;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		return r[e] = t, e === "hour" && r.dayPeriod == null && "hour" in n && (r.dayPeriod = Os(n.hour, this.hourCycle)[0]), e === "year" && r.era == null && (r.era = n.era), e !== "second" && e !== "literal" && e !== "timeZoneName" && (r.offset = null), r;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}
	clear(e) {
		let t = this.copy();
		return t[e] = null, e === "year" && (t.era = null), t.offset = null, t;
	}
	cycle(e, t, n, r) {
		let i = this.copy();
		if (i[e] == null && e !== "dayPeriod" && e !== "era") {
			if (e === "hour" && "hour" in n) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				let [e, t] = Os(n.hour, this.hourCycle);
========
				let [e, t] = Ds(n.hour, this.hourCycle);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				let [e, t] = Os(n.hour, this.hourCycle);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				i.dayPeriod = e, i.hour = t;
			} else i[e] = n[e];
			return e === "year" && i.era == null && (i.era = n.era), i;
		}
		switch (e) {
			case "era": {
				let e = this.calendar.getEras(), n = e.indexOf(i.era);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				n = Ds(n, t, 0, e.length - 1), i.era = e[n];
========
				n = Es(n, t, 0, e.length - 1), i.era = e[n];
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				n = Ds(n, t, 0, e.length - 1), i.era = e[n];
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				break;
			}
			case "year": {
				let r = new d(this.calendar, this.era ?? n.era, this.year ?? n.year, this.month ?? 1, this.day ?? 1);
				r = r.cycle(e, t, { round: e === "year" }), i.era = r.era, i.year = r.year;
				break;
			}
			case "month":
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				i.month = Ds(i.month ?? 1, t, 1, this.calendar.getMaximumMonthsInYear());
				break;
			case "day":
				i.day = Ds(i.day ?? 1, t, 1, this.calendar.getMaximumDaysInMonth());
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
				i.month = Es(i.month ?? 1, t, 1, this.calendar.getMaximumMonthsInYear());
				break;
			case "day":
				i.day = Es(i.day ?? 1, t, 1, this.calendar.getMaximumDaysInMonth());
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				break;
			case "hour": {
				let e = r.some((e) => [
					"year",
					"month",
					"day"
				].includes(e));
				if ("timeZone" in n && (!e || i.year != null && i.month != null && i.day != null)) {
					let e = this.toValue(n);
					e = e.cycle("hour", t, {
						hourCycle: this.hourCycle === "h12" ? 12 : 24,
						round: !1
					});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					let [r, a] = Os(e.hour, this.hourCycle);
					i.hour = a, i.dayPeriod = r, i.offset = e.offset;
				} else {
					let e = i.hour ?? 0, r = this.getSegmentLimits("hour");
					i.hour = Ds(e, t, r.minValue, r.maxValue), i.dayPeriod == null && "hour" in n && (i.dayPeriod = Os(n.hour, this.hourCycle)[0]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
					let [r, a] = Ds(e.hour, this.hourCycle);
					i.hour = a, i.dayPeriod = r, i.offset = e.offset;
				} else {
					let e = i.hour ?? 0, r = this.getSegmentLimits("hour");
					i.hour = Es(e, t, r.minValue, r.maxValue), i.dayPeriod == null && "hour" in n && (i.dayPeriod = Ds(n.hour, this.hourCycle)[0]);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				}
				break;
			}
			case "dayPeriod":
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				i.dayPeriod = Ds(i.dayPeriod ?? 0, t, 0, 1);
				break;
			case "minute":
				i.minute = Ds(i.minute ?? 0, t, 0, 59, !0);
				break;
			case "second": i.second = Ds(i.second ?? 0, t, 0, 59, !0);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
				i.dayPeriod = Es(i.dayPeriod ?? 0, t, 0, 1);
				break;
			case "minute":
				i.minute = Es(i.minute ?? 0, t, 0, 59, !0);
				break;
			case "second": i.second = Es(i.second ?? 0, t, 0, 59, !0);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		}
		return i;
	}
	toValue(e) {
		if ("hour" in e) {
			let t = this.hour;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			t == null ? (this.hourCycle === "h12" || this.hourCycle === "h11") && (t = this.dayPeriod === 1 ? 12 : 0) : t = ks(t, this.dayPeriod ?? 0, this.hourCycle);
========
			t == null ? (this.hourCycle === "h12" || this.hourCycle === "h11") && (t = this.dayPeriod === 1 ? 12 : 0) : t = Os(t, this.dayPeriod ?? 0, this.hourCycle);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			t == null ? (this.hourCycle === "h12" || this.hourCycle === "h11") && (t = this.dayPeriod === 1 ? 12 : 0) : t = ks(t, this.dayPeriod ?? 0, this.hourCycle);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			let n = e.set({
				era: this.era ?? e.era,
				year: this.year ?? e.year,
				month: this.month ?? e.month,
				day: this.day ?? e.day,
				hour: t ?? e.hour,
				minute: this.minute ?? e.minute,
				second: this.second ?? e.second,
				millisecond: this.millisecond ?? e.millisecond
			});
			return "offset" in n && this.offset != null && n.offset !== this.offset && (n = n.add({ milliseconds: n.offset - this.offset })), n;
		}
		return e.set({
			era: this.era ?? e.era,
			year: this.year ?? e.year,
			month: this.month ?? e.month,
			day: this.day ?? e.day
		});
	}
	getSegmentLimits(e) {
		switch (e) {
			case "era": {
				let e = this.calendar.getEras();
				return {
					value: this.era == null ? e.length - 1 : e.indexOf(this.era),
					minValue: 0,
					maxValue: e.length - 1
				};
			}
			case "year": return {
				value: this.year,
				minValue: 1,
				maxValue: 9999
			};
			case "month": return {
				value: this.month,
				minValue: 1,
				maxValue: this.calendar.getMaximumMonthsInYear()
			};
			case "day": return {
				value: this.day,
				minValue: 1,
				maxValue: this.calendar.getMaximumDaysInMonth()
			};
			case "dayPeriod": return {
				value: this.dayPeriod,
				minValue: 0,
				maxValue: 1
			};
			case "hour": {
				let e = 0, t = 23;
				return this.hourCycle === "h12" ? (e = 1, t = 12) : this.hourCycle === "h11" && (e = 0, t = 11), {
					value: this.hour,
					minValue: e,
					maxValue: t
				};
			}
			case "minute": return {
				value: this.minute,
				minValue: 0,
				maxValue: 59
			};
			case "second": return {
				value: this.second,
				minValue: 0,
				maxValue: 59
			};
		}
	}
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ds(e, t, n, r, i = !1) {
========
function Es(e, t, n, r, i = !1) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ds(e, t, n, r, i = !1) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Os(e, t) {
========
function Ds(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Os(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = +(e >= 12);
	switch (t) {
		case "h11":
			e >= 12 && (e -= 12);
			break;
		case "h12":
			e === 0 ? e = 12 : e > 12 && (e -= 12);
			break;
		case "h23":
			n = null;
			break;
		case "h24": e += 1, n = null;
	}
	return [n, e];
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function ks(e, t, n) {
========
function Os(e, t, n) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function ks(e, t, n) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	switch (n) {
		case "h11":
			t === 1 && (e += 12);
			break;
		case "h12":
			e === 12 && (e = 0), t === 1 && (e += 12);
			break;
		case "h24": --e;
	}
	return e;
}
// node_modules/react-stately/dist/private/datepicker/useDateFieldState.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var As = {
========
var ks = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var As = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	year: !0,
	month: !0,
	day: !0,
	hour: !0,
	minute: !0,
	second: !0,
	dayPeriod: !0,
	era: !0
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, js = {
========
}, As = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}, js = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	year: 5,
	month: 2,
	day: 7,
	hour: 2,
	minute: 15,
	second: 15
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, Ms = {
========
}, js = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}, Ms = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	dayperiod: "dayPeriod",
	relatedYear: "year",
	yearName: "literal",
	unknown: "literal"
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ns(e) {
	let { locale: t, createCalendar: n, hideTimeZone: i, isDisabled: a = !1, isReadOnly: o = !1, isRequired: s = !1, minValue: c, maxValue: l, isDateUnavailable: u } = e, d = e.value || e.defaultValue || e.placeholderValue || null, [f, p] = Cs(d, e.granularity), m = p || "UTC";
========
function Ms(e) {
	let { locale: t, createCalendar: n, hideTimeZone: i, isDisabled: a = !1, isReadOnly: o = !1, isRequired: s = !1, minValue: c, maxValue: l, isDateUnavailable: u } = e, d = e.value || e.defaultValue || e.placeholderValue || null, [f, p] = Ss(d, e.granularity), m = p || "UTC";
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ns(e) {
	let { locale: t, createCalendar: n, hideTimeZone: i, isDisabled: a = !1, isReadOnly: o = !1, isRequired: s = !1, minValue: c, maxValue: l, isDateUnavailable: u } = e, d = e.value || e.defaultValue || e.placeholderValue || null, [f, p] = Cs(d, e.granularity), m = p || "UTC";
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (d && !(f in d)) throw Error("Invalid granularity " + f + " for value " + d.toString());
	let [h, g] = (0, Z.useMemo)(() => {
		let i = new r(t, {
			dateStyle: "short",
			timeStyle: "short",
			hour12: e.hourCycle == null ? void 0 : e.hourCycle === 12
		}).resolvedOptions();
		return [n(i.calendar), i.hourCycle];
	}, [
		t,
		e.hourCycle,
		n
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	]), [_, v] = x(e.value, e.defaultValue ?? null, e.onChange), [y] = (0, Z.useState)(_), b = (0, Z.useMemo)(() => xs(_, h) ?? null, [_, h]), [S, C] = (0, Z.useState)(() => new Es(h, g, b)), w = h.identifier === "gregory" && S.era === "BC", T = (0, Z.useMemo)(() => ({
========
	]), [_, v] = x(e.value, e.defaultValue ?? null, e.onChange), [y] = (0, Z.useState)(_), b = (0, Z.useMemo)(() => bs(_, h) ?? null, [_, h]), [S, C] = (0, Z.useState)(() => new Ts(h, g, b)), w = h.identifier === "gregory" && S.era === "BC", T = (0, Z.useMemo)(() => ({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	]), [_, v] = x(e.value, e.defaultValue ?? null, e.onChange), [y] = (0, Z.useState)(_), b = (0, Z.useMemo)(() => xs(_, h) ?? null, [_, h]), [S, C] = (0, Z.useState)(() => new Es(h, g, b)), w = h.identifier === "gregory" && S.era === "BC", T = (0, Z.useMemo)(() => ({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		granularity: f,
		maxGranularity: e.maxGranularity ?? "year",
		timeZone: p,
		hideTimeZone: i,
		hourCycle: e.hourCycle,
		showEra: w,
		shouldForceLeadingZeros: e.shouldForceLeadingZeros
	}), [
		e.maxGranularity,
		f,
		e.hourCycle,
		e.shouldForceLeadingZeros,
		p,
		i,
		w
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	]), E = (0, Z.useMemo)(() => bs({}, T), [T]), D = (0, Z.useMemo)(() => new r(t, E), [t, E]), O = (0, Z.useMemo)(() => D.resolvedOptions(), [D]), k = (0, Z.useMemo)(() => Ss(e.placeholderValue, f, h, p), [
========
	]), E = (0, Z.useMemo)(() => ys({}, T), [T]), D = (0, Z.useMemo)(() => new r(t, E), [t, E]), O = (0, Z.useMemo)(() => D.resolvedOptions(), [D]), k = (0, Z.useMemo)(() => xs(e.placeholderValue, f, h, p), [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	]), E = (0, Z.useMemo)(() => bs({}, T), [T]), D = (0, Z.useMemo)(() => new r(t, E), [t, E]), O = (0, Z.useMemo)(() => D.resolvedOptions(), [D]), k = (0, Z.useMemo)(() => Ss(e.placeholderValue, f, h, p), [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		e.placeholderValue,
		f,
		h,
		p
	]), ee = (0, Z.useMemo)(() => {
		let t = g === "h11" || g === "h12", n = [
			"era",
			"year",
			"month",
			"day",
			"hour",
			...t ? ["dayPeriod"] : [],
			"minute",
			"second"
		], r = n.indexOf(e.maxGranularity || "era"), i = n.indexOf(f === "hour" && t ? "dayPeriod" : f);
		return n.slice(r, i + 1);
	}, [
		e.maxGranularity,
		f,
		g
	]), [te, ne] = (0, Z.useState)(b), [re, ie] = (0, Z.useState)(h), [ae, oe] = (0, Z.useState)(g);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	b === te && g === ae && be(h, re) || (S = new Es(h, g, b), ne(b), ie(h), oe(g), C(S));
	let se = (t) => {
		if (!(e.isDisabled || e.isReadOnly)) {
			if (t == null || t instanceof Es && t.isCleared(ee)) C(new Es(h, g, b)), v(null);
			else if (!(t instanceof Es)) t = Ae(t, d?.calendar || new he()), C(new Es(h, g, b)), v(t);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
	b === te && g === ae && be(h, re) || (S = new Ts(h, g, b), ne(b), ie(h), oe(g), C(S));
	let se = (t) => {
		if (!(e.isDisabled || e.isReadOnly)) {
			if (t == null || t instanceof Ts && t.isCleared(ee)) C(new Ts(h, g, b)), v(null);
			else if (!(t instanceof Ts)) t = Ae(t, d?.calendar || new he()), C(new Ts(h, g, b)), v(t);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			else {
				if (t.isComplete(ee)) {
					let e = t.toValue(b ?? k);
					if (t.validate(e, ee)) {
						let t = Ae(e, d?.calendar || new he());
						if (!_ || t.compare(_) !== 0) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							C(new Es(h, g, b)), v(t);
========
							C(new Ts(h, g, b)), v(t);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
							C(new Es(h, g, b)), v(t);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							return;
						}
					}
				}
				C(t);
			}
		}
	}, ce = (0, Z.useMemo)(() => S.toValue(b ?? k).toDate(m), [
		S,
		m,
		b,
		k
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	]), le = (0, Z.useMemo)(() => Ps(ce, S, D, O, h, t, f), [
========
	]), le = (0, Z.useMemo)(() => Ns(ce, S, D, O, h, t, f), [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	]), le = (0, Z.useMemo)(() => Ps(ce, S, D, O, h, t, f), [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		ce,
		D,
		O,
		S,
		h,
		t,
		f
	]), ue = (e, t) => {
		se(S.cycle(e, t, k, ee));
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, de = (0, Z.useMemo)(() => _s(_, c, l, u, T), [
========
	}, de = (0, Z.useMemo)(() => gs(_, c, l, u, T), [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}, de = (0, Z.useMemo)(() => _s(_, c, l, u, T), [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		_,
		c,
		l,
		u,
		T
	]), fe = Be({
		...e,
		value: _,
		builtinValidation: de
	}), pe = fe.displayValidation.isInvalid, me = e.validationState || (pe ? "invalid" : null);
	return {
		...fe,
		value: b,
		defaultValue: e.defaultValue ?? y,
		dateValue: ce,
		calendar: h,
		setValue: se,
		segments: le,
		dateFormatter: D,
		validationState: me,
		isInvalid: pe,
		granularity: f,
		maxGranularity: e.maxGranularity ?? "year",
		isDisabled: a,
		isReadOnly: o,
		isRequired: s,
		increment(e) {
			ue(e, 1);
		},
		decrement(e) {
			ue(e, -1);
		},
		incrementPage(e) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			ue(e, js[e] || 1);
		},
		decrementPage(e) {
			ue(e, -(js[e] || 1));
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
			ue(e, As[e] || 1);
		},
		decrementPage(e) {
			ue(e, -(As[e] || 1));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		incrementToMax(e) {
			let t = e === "hour" && g === "h12" ? 11 : S.getSegmentLimits(e).maxValue;
			se(S.set(e, t, k));
		},
		decrementToMin(e) {
			let t = e === "hour" && g === "h12" ? 12 : S.getSegmentLimits(e).minValue;
			se(S.set(e, t, k));
		},
		setSegment(e, t) {
			se(S.set(e, t, k));
		},
		confirmPlaceholder() {
			if (!(e.isDisabled || e.isReadOnly) && S.isComplete(ee)) {
				let e = S.toValue(b ?? k), t = Ae(e, d?.calendar || new he());
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				_ && t.compare(_) === 0 || v(t), C(new Es(h, g, b));
========
				_ && t.compare(_) === 0 || v(t), C(new Ts(h, g, b));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				_ && t.compare(_) === 0 || v(t), C(new Es(h, g, b));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}
		},
		clearSegment(e) {
			let t = S;
			e !== "timeZoneName" && e !== "literal" && (t = S.clear(e)), se(t);
		},
		formatValue(e) {
			if (!b) return "";
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			let n = bs(e, T);
			return new r(t, n).format(ce);
		},
		getDateFormatter(e, t) {
			let n = bs({}, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
			let n = ys(e, T);
			return new r(t, n).format(ce);
		},
		getDateFormatter(e, t) {
			let n = ys({}, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				...T,
				...t
			});
			return new r(e, n);
		}
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ps(e, t, n, r, i, o, s) {
========
function Ns(e, t, n, r, i, o, s) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ps(e, t, n, r, i, o, s) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let c = [
		"hour",
		"minute",
		"second"
	], l = n.formatToParts(e), u = new a(o, { useGrouping: !1 }), d = new a(o, {
		useGrouping: !1,
		minimumIntegerDigits: 2
	});
	for (let e of l) if (e.type === "year" || e.type === "month" || e.type === "day" || e.type === "hour") {
		let n = t[e.type] ?? 0;
		e.value = r[e.type] === "2-digit" ? d.format(n) : u.format(n);
	}
	let f = [];
	for (let e of l) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let n = Ms[e.type] || e.type, r = As[n];
		n === "era" && i.getEras().length === 1 && (r = !1);
		let a = As[n] && t[e.type] == null, l = As[n] ? Ts(n, e.value, o) : null, u = {
========
		let n = js[e.type] || e.type, r = ks[n];
		n === "era" && i.getEras().length === 1 && (r = !1);
		let a = ks[n] && t[e.type] == null, l = ks[n] ? ws(n, e.value, o) : null, u = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		let n = Ms[e.type] || e.type, r = As[n];
		n === "era" && i.getEras().length === 1 && (r = !1);
		let a = As[n] && t[e.type] == null, l = As[n] ? Ts(n, e.value, o) : null, u = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			type: n,
			text: a ? l : e.value,
			...t.getSegmentLimits(n),
			isPlaceholder: a,
			placeholder: l,
			isEditable: r
		};
		n === "hour" ? (f.push({
			type: "literal",
			text: "⁦",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		}), f.push(u), n === s && f.push({
			type: "literal",
			text: "⁩",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		})) : c.includes(n) && n === s ? (f.push(u), f.push({
			type: "literal",
			text: "⁩",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		})) : f.push(u);
	}
	return f;
}
// node_modules/react-stately/dist/private/datepicker/useTimeFieldState.mjs
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Fs(e) {
	let { placeholderValue: t = new u(), minValue: n, maxValue: r, defaultValue: i, granularity: a, validate: o } = e, [s, c] = x(e.value, i ?? null, e.onChange), l = s || t, d = l && "day" in l ? l : void 0, f = i && "timeZone" in i ? i.timeZone : void 0, p = (0, Z.useMemo)(() => {
		let e = l && "timeZone" in l ? l.timeZone : void 0;
		return (e || f) && t ? De(Is(t), e || f) : Is(t);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Ps(e) {
	let { placeholderValue: t = new u(), minValue: n, maxValue: r, defaultValue: i, granularity: a, validate: o } = e, [s, c] = x(e.value, i ?? null, e.onChange), l = s || t, d = l && "day" in l ? l : void 0, f = i && "timeZone" in i ? i.timeZone : void 0, p = (0, Z.useMemo)(() => {
		let e = l && "timeZone" in l ? l.timeZone : void 0;
		return (e || f) && t ? De(Fs(t), e || f) : Fs(t);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}, [
		t,
		l,
		f
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	]), m = (0, Z.useMemo)(() => Is(n, d), [n, d]), h = (0, Z.useMemo)(() => Is(r, d), [r, d]), g = (0, Z.useMemo)(() => s && "day" in s ? je(s) : s, [s]), _ = (0, Z.useMemo)(() => s == null ? null : Is(s), [s]), v = (0, Z.useMemo)(() => i == null ? null : Is(i), [i]), y = (e) => {
		c(d || f ? e : e && je(e));
	};
	return {
		...Ns({
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
	]), m = (0, Z.useMemo)(() => Fs(n, d), [n, d]), h = (0, Z.useMemo)(() => Fs(r, d), [r, d]), g = (0, Z.useMemo)(() => s && "day" in s ? je(s) : s, [s]), _ = (0, Z.useMemo)(() => s == null ? null : Fs(s), [s]), v = (0, Z.useMemo)(() => i == null ? null : Fs(i), [i]), y = (e) => {
		c(d || f ? e : e && je(e));
	};
	return {
		...Ms({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			...e,
			value: _,
			defaultValue: v,
			minValue: m,
			maxValue: h,
			onChange: y,
			granularity: a || "minute",
			maxGranularity: "hour",
			placeholderValue: p ?? void 0,
			createCalendar: () => new he(),
			validate: (0, Z.useCallback)(() => o?.(s), [o, s])
		}),
		timeValue: g
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Is(e, t = ye(ve())) {
	return e ? "day" in e ? e : ke(t, e) : null;
}
// node_modules/react-aria-components/dist/private/DateField.mjs
var Ls = /*#__PURE__*/ (0, Z.createContext)(null), Rs = /*#__PURE__*/ (0, Z.createContext)(null), zs = /*#__PURE__*/ (0, Z.createContext)(null), Bs = /*#__PURE__*/ (0, Z.createContext)(null), Vs = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	[e, t] = re(e, t, Rs);
	let { validationBehavior: n } = ce(we) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = m(), a = Fs({
		...e,
		locale: i,
		validationBehavior: r
	}), s = (0, Z.useRef)(null), [c, l] = ae(!e["aria-label"] && !e["aria-labelledby"]), u = (0, Z.useRef)(null), { labelProps: d, fieldProps: f, inputProps: p, descriptionProps: h, errorMessageProps: g, ..._ } = Do({
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Fs(e, t = ye(ve())) {
	return e ? "day" in e ? e : ke(t, e) : null;
}
// node_modules/react-aria-components/dist/private/DateField.mjs
var Is = /*#__PURE__*/ (0, Z.createContext)(null), Ls = /*#__PURE__*/ (0, Z.createContext)(null), Rs = /*#__PURE__*/ (0, Z.createContext)(null), zs = /*#__PURE__*/ (0, Z.createContext)(null), Bs = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	[e, t] = re(e, t, Ls);
	let { validationBehavior: n } = ce(we) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = m(), a = Ps({
		...e,
		locale: i,
		validationBehavior: r
	}), s = (0, Z.useRef)(null), [c, l] = ae(!e["aria-label"] && !e["aria-labelledby"]), u = (0, Z.useRef)(null), { labelProps: d, fieldProps: f, inputProps: p, descriptionProps: h, errorMessageProps: g, ..._ } = Eo({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...se(e),
		label: l,
		inputRef: u,
		validationBehavior: r
	}, a, s), v = ie({
		...e,
		values: {
			state: a,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled,
			isReadOnly: a.isReadOnly,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TimeField"
	}), y = me(e, { global: !0 });
	return delete y.id, /*#__PURE__*/ Z.createElement(ne, { values: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		[Bs, a],
========
		[zs, a],
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		[Bs, a],
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		[b, {
			...f,
			ref: s,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}],
		[S, {
			...p,
			ref: u
		}],
		[w, {
			...d,
			ref: c,
			elementType: "span"
		}],
		[Re, { slots: {
			description: h,
			errorMessage: g
		} }],
		[o, _]
	] }, /*#__PURE__*/ Z.createElement(oe.div, {
		...y,
		...v,
		ref: t,
		slot: e.slot || void 0,
		"data-invalid": a.isInvalid || void 0,
		"data-disabled": a.isDisabled || void 0,
		"data-readonly": a.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}));
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
}), Hs = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	let n = (0, Z.useContext)(zs), r = (0, Z.useContext)(Bs);
	return n || r ? /*#__PURE__*/ Z.createElement(Ws, {
		...e,
		ref: t
	}) : /*#__PURE__*/ Z.createElement(Us, {
		...e,
		ref: t
	});
}), Us = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let [n, r] = re({ slot: e.slot }, t, Ls), { locale: i } = m(), a = Ns({
		...n,
		locale: i,
		createCalendar: fe
	}), o = (0, Z.useRef)(null), { fieldProps: s, inputProps: c } = Eo({
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
}), Vs = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	let n = (0, Z.useContext)(Rs), r = (0, Z.useContext)(zs);
	return n || r ? /*#__PURE__*/ Z.createElement(Us, {
		...e,
		ref: t
	}) : /*#__PURE__*/ Z.createElement(Hs, {
		...e,
		ref: t
	});
}), Hs = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let [n, r] = re({ slot: e.slot }, t, Is), { locale: i } = m(), a = Ms({
		...n,
		locale: i,
		createCalendar: fe
	}), o = (0, Z.useRef)(null), { fieldProps: s, inputProps: c } = To({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...n,
		inputRef: o
	}, a, r);
	return /*#__PURE__*/ Z.createElement(ne, { values: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		[zs, a],
========
		[Rs, a],
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		[zs, a],
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		[S, {
			...c,
			ref: o
		}],
		[b, {
			...s,
			ref: r,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	] }, /*#__PURE__*/ Z.createElement(Ws, e));
}), Ws = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let { className: n, children: r } = e, i = (0, Z.useContext)(zs), a = (0, Z.useContext)(Bs), o = i ?? a;
========
	] }, /*#__PURE__*/ Z.createElement(Us, e));
}), Us = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let { className: n, children: r } = e, i = (0, Z.useContext)(Rs), a = (0, Z.useContext)(zs), o = i ?? a;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	] }, /*#__PURE__*/ Z.createElement(Ws, e));
}), Ws = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let { className: n, children: r } = e, i = (0, Z.useContext)(zs), a = (0, Z.useContext)(Bs), o = i ?? a;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /*#__PURE__*/ Z.createElement(Z.Fragment, null, /*#__PURE__*/ Z.createElement(y, {
		...e,
		ref: t,
		slot: e.slot || void 0,
		className: n ?? "react-aria-DateInput",
		isReadOnly: o.isReadOnly,
		isInvalid: o.isInvalid,
		isDisabled: o.isDisabled
	}, o.segments.map((e, t) => /*#__PURE__*/ (0, Z.cloneElement)(r(e), { key: t }))), /*#__PURE__*/ Z.createElement(C, { className: "" }));
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}), Gs = /*#__PURE__*/ (0, Z.forwardRef)(function({ segment: n, ...r }, i) {
	let a = (0, Z.useContext)(zs), o = (0, Z.useContext)(Bs), s = a ?? o, c = e(i), { segmentProps: l } = jo(n, s, c), { focusProps: u, isFocused: d, isFocusVisible: f } = t(), { hoverProps: p, isHovered: m } = Pe({
========
}), Ws = /*#__PURE__*/ (0, Z.forwardRef)(function({ segment: n, ...r }, i) {
	let a = (0, Z.useContext)(Rs), o = (0, Z.useContext)(zs), s = a ?? o, c = e(i), { segmentProps: l } = Ao(n, s, c), { focusProps: u, isFocused: d, isFocusVisible: f } = t(), { hoverProps: p, isHovered: m } = Pe({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}), Gs = /*#__PURE__*/ (0, Z.forwardRef)(function({ segment: n, ...r }, i) {
	let a = (0, Z.useContext)(zs), o = (0, Z.useContext)(Bs), s = a ?? o, c = e(i), { segmentProps: l } = jo(n, s, c), { focusProps: u, isFocused: d, isFocusVisible: f } = t(), { hoverProps: p, isHovered: m } = Pe({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...r,
		isDisabled: s.isDisabled || n.type === "literal"
	}), h = ie({
		...r,
		values: {
			...n,
			isReadOnly: s.isReadOnly,
			isInvalid: s.isInvalid,
			isDisabled: s.isDisabled,
			isHovered: m,
			isFocused: d,
			isFocusVisible: f
		},
		defaultChildren: n.text,
		defaultClassName: "react-aria-DateSegment"
	});
	return /*#__PURE__*/ Z.createElement(oe.span, {
		...Se(me(r, { global: !0 }), l, u, p),
		...h,
		style: l.style,
		ref: c,
		"data-placeholder": n.isPlaceholder || void 0,
		"data-invalid": s.isInvalid || void 0,
		"data-readonly": s.isReadOnly || void 0,
		"data-disabled": s.isDisabled || void 0,
		"data-type": n.type,
		"data-hovered": m || void 0,
		"data-focused": d || void 0,
		"data-focus-visible": f || void 0
	});
});
// node_modules/recharts/es6/state/selectors/pieSelectors.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ks(e, t) {
========
function Gs(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ks(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function qs(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ks(Object(n), !0).forEach(function(t) {
			Js(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ks(Object(n)).forEach(function(t) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Ks(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Gs(Object(n), !0).forEach(function(t) {
			qs(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Gs(Object(n)).forEach(function(t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Js(e, t, n) {
	return (t = Ys(t)) in e ? Object.defineProperty(e, t, {
========
function qs(e, t, n) {
	return (t = Js(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Js(e, t, n) {
	return (t = Ys(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Ys(e) {
	var t = Xs(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Xs(e, t) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Js(e) {
	var t = Ys(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ys(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Zs = pr([ba, (e, t) => t], (e, t) => e.filter((e) => e.type === "pie").find((e) => e.id === t)), Qs = [], $s = (e, t, n) => n?.length === 0 ? Qs : n, ec = pr([
	Ni,
	Zs,
	$s
========
var Xs = ur([va, (e, t) => t], (e, t) => e.filter((e) => e.type === "pie").find((e) => e.id === t)), Zs = [], Qs = (e, t, n) => n?.length === 0 ? Zs : n, $s = ur([
	Ai,
	Xs,
	Qs
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Zs = ur([ba, (e, t) => t], (e, t) => e.filter((e) => e.type === "pie").find((e) => e.id === t)), Qs = [], $s = (e, t, n) => n?.length === 0 ? Qs : n, ec = ur([
	Ai,
	Zs,
	$s
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
], (e, t, n) => {
	var r = e.chartData;
	if (t != null) {
		var i = t?.data != null && t.data.length > 0 ? t.data : r;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		if (i && i.length || n == null || (i = n.map((e) => qs(qs({}, t.presentationProps), e.props))), i != null) return i;
	}
}), tc = pr([
	ec,
	Zs,
	$s
========
		if (i && i.length || n == null || (i = n.map((e) => Ks(Ks({}, t.presentationProps), e.props))), i != null) return i;
	}
}), ec = ur([
	$s,
	Xs,
	Qs
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		if (i && i.length || n == null || (i = n.map((e) => qs(qs({}, t.presentationProps), e.props))), i != null) return i;
	}
}), tc = ur([
	ec,
	Zs,
	$s
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
], (e, t, n) => {
	if (e != null && t != null) return e.map((e, r) => {
		var i, a = Ur(e, t.nameKey, t.name), o = bi(n == null || (i = n[r]) == null ? void 0 : i.props).color ?? bi(e).color ?? t.fill;
		return {
			value: Hr(a, t.dataKey),
			dataKey: t.dataKey,
			color: o,
			payload: e,
			type: t.legendType
		};
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}), nc = pr([
	ec,
	Zs,
	$s,
	Pi
], (e, t, n, r) => {
	if (t != null && e != null) return Pc({
========
}), tc = ur([
	$s,
	Xs,
	Qs,
	ji
], (e, t, n, r) => {
	if (t != null && e != null) return Nc({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}), nc = ur([
	ec,
	Zs,
	$s,
	ji
], (e, t, n, r) => {
	if (t != null && e != null) return Pc({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		offset: r,
		pieSettings: t,
		displayedData: e,
		cells: n
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
}), rc = ["key"], ic = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], ac = [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
}), nc = ["key"], rc = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], ic = [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	"id",
	"graphicalItems",
	"explicitStyleProps",
	"pieFillObject"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], oc = ["id"];
function sc() {
	return sc = Object.assign ? Object.assign.bind() : function(e) {
========
], ac = ["id"];
function oc() {
	return oc = Object.assign ? Object.assign.bind() : function(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
], oc = ["id"];
function sc() {
	return sc = Object.assign ? Object.assign.bind() : function(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}, sc.apply(null, arguments);
}
function cc(e, t) {
	if (e == null) return {};
	var n, r, i = lc(e, t);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
	}, oc.apply(null, arguments);
}
function sc(e, t) {
	if (e == null) return {};
	var n, r, i = cc(e, t);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function lc(e, t) {
========
function cc(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function lc(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function uc(e, t) {
========
function lc(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function uc(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Q(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		t % 2 ? uc(Object(n), !0).forEach(function(t) {
			dc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : uc(Object(n)).forEach(function(t) {
========
		t % 2 ? lc(Object(n), !0).forEach(function(t) {
			uc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : lc(Object(n)).forEach(function(t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		t % 2 ? uc(Object(n), !0).forEach(function(t) {
			dc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : uc(Object(n)).forEach(function(t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function dc(e, t, n) {
	return (t = fc(t)) in e ? Object.defineProperty(e, t, {
========
function uc(e, t, n) {
	return (t = dc(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function dc(e, t, n) {
	return (t = fc(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function fc(e) {
	var t = pc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function pc(e, t) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function dc(e) {
	var t = fc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function fc(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var mc = /* @__PURE__ */ new Set([
========
var pc = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var mc = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	"cx",
	"cy",
	"r",
	"name"
]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function hc(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (n === "id" || Zr(n) || (!$r(n) || mc.has(n)) && (t[n] = e[n]));
	return t;
}
var gc = Tn;
function _c(e, t, n, r) {
========
function mc(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (n === "id" || Jr(n) || (!Xr(n) || pc.has(n)) && (t[n] = e[n]));
	return t;
}
var hc = Sn;
function gc(e, t, n, r) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function hc(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (n === "id" || Jr(n) || (!Xr(n) || mc.has(n)) && (t[n] = e[n]));
	return t;
}
var gc = Sn;
function _c(e, t, n, r) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	var i = n[t % n.length];
	if (i != null) {
		var a = typeof e == "object" && e ? Q(Q({}, e), {}, { fill: bi(e).color }) : {}, o = Q(Q({}, Br(r)), Br(a)), s = Gr(a) || Gr(r);
		return {
			fill: s ? o.fill : i.fill,
			fillOpacity: o.fillOpacity ?? i.fillOpacity,
			stroke: s ? o.stroke : i.stroke,
			strokeOpacity: o.strokeOpacity ?? i.strokeOpacity,
			strokeWidth: o.strokeWidth ?? i.strokeWidth,
			strokeDasharray: o.strokeDasharray ?? i.strokeDasharray
		};
	}
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function vc(e) {
	return e.fill && e.fill !== "none" ? e.fill : e.stroke;
}
function yc(e, t, n, r) {
	var i = _c(e.payload, t, n, r);
	return i == null ? e : Q(Q(Q({}, e), i), {}, { tooltipPayload: e.tooltipPayload?.map((e) => Q(Q({}, e), {}, {
		color: vc(i),
		fill: i.fill
	})) });
}
function bc(e) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	var t = (0, Z.useMemo)(() => Or(e.children, rt), [e.children]), n = da(), r = Ji((n) => tc(n, e.id, t));
	if (r == null) return null;
	var i = r.map((r, i) => {
		var a, o = Q(Q({}, r.payload), t == null || (a = t[i]) == null ? void 0 : a.props), s = Rr(o, i, e.pieFillObject, n, Gr(e.explicitStyleProps)), c = _c(o, i, e.graphicalItems, e.explicitStyleProps);
		return c == null ? s == null ? r : Q(Q({}, r), {}, { fill: s }) : Q(Q({}, r), {}, {
			color: vc(c),
========
function _c(e) {
	return e.fill && e.fill !== "none" ? e.fill : e.stroke;
}
function vc(e, t, n, r) {
	var i = gc(e.payload, t, n, r);
	return i == null ? e : Q(Q(Q({}, e), i), {}, { tooltipPayload: e.tooltipPayload?.map((e) => Q(Q({}, e), {}, {
		color: _c(i),
		fill: i.fill
	})) });
}
function yc(e) {
	var t = (0, Z.useMemo)(() => Tr(e.children, rt), [e.children]), n = la(), r = Ki((n) => ec(n, e.id, t));
	if (r == null) return null;
	var i = r.map((r, i) => {
		var a, o = Q(Q({}, r.payload), t == null || (a = t[i]) == null ? void 0 : a.props), s = Fr(o, i, e.pieFillObject, n, Hr(e.explicitStyleProps)), c = gc(o, i, e.graphicalItems, e.explicitStyleProps);
		return c == null ? s == null ? r : Q(Q({}, r), {}, { fill: s }) : Q(Q({}, r), {}, {
			color: _c(c),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	var t = (0, Z.useMemo)(() => Tr(e.children, rt), [e.children]), n = la(), r = Ki((n) => tc(n, e.id, t));
	if (r == null) return null;
	var i = r.map((r, i) => {
		var a, o = Q(Q({}, r.payload), t == null || (a = t[i]) == null ? void 0 : a.props), s = Fr(o, i, e.pieFillObject, n, Hr(e.explicitStyleProps)), c = _c(o, i, e.graphicalItems, e.explicitStyleProps);
		return c == null ? s == null ? r : Q(Q({}, r), {}, { fill: s }) : Q(Q({}, r), {}, {
			color: vc(c),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			fill: s
		});
	});
	return /*#__PURE__*/ Z.createElement(Pn, { legendPayload: i });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function xc(e) {
========
function bc(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function xc(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (e != null && typeof e != "boolean" && typeof e != "function") {
		if (/*#__PURE__*/ Z.isValidElement(e)) {
			var t = e.props?.fill;
			return typeof t == "string" ? t : void 0;
		}
		var n = e.fill;
		return typeof n == "string" ? n : void 0;
	}
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Sc = /*#__PURE__*/ Z.memo((e) => {
	var t = e.dataKey, n = e.nameKey, r = e.sectors, i = e.stroke, a = e.strokeWidth, o = e.fill, s = e.name, c = e.hide, l = e.tooltipType, u = e.formatter, d = e.id, f = xc(e.activeShape), p = {
========
var xc = /*#__PURE__*/ Z.memo((e) => {
	var t = e.dataKey, n = e.nameKey, r = e.sectors, i = e.stroke, a = e.strokeWidth, o = e.fill, s = e.name, c = e.hide, l = e.tooltipType, u = e.formatter, d = e.id, f = bc(e.activeShape), p = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Sc = /*#__PURE__*/ Z.memo((e) => {
	var t = e.dataKey, n = e.nameKey, r = e.sectors, i = e.stroke, a = e.strokeWidth, o = e.fill, s = e.name, c = e.hide, l = e.tooltipType, u = e.formatter, d = e.id, f = xc(e.activeShape), p = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		dataDefinedOnItem: r.map((e) => {
			var t = e.tooltipPayload;
			return f == null || t == null ? t : t.map((e) => Q(Q({}, e), {}, {
				color: f,
				fill: f
			}));
		}),
		getPosition: (e) => r[Number(e)]?.tooltipPosition,
		settings: {
			stroke: i,
			strokeWidth: a,
			fill: o,
			dataKey: t,
			nameKey: n,
			name: Hr(s, t),
			hide: c,
			type: l,
			color: o,
			unit: "",
			formatter: u,
			graphicalItemId: d
		}
	};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return /*#__PURE__*/ Z.createElement(Fn, { tooltipEntrySettings: p });
}), Cc = (e, t) => e > t ? "start" : e < t ? "end" : "middle", wc = (e, t, n) => Vr(typeof t == "function" ? t(e) : t, n, n * .8), Tc = (e, t, n) => {
	var r = t.top, i = t.left, a = t.width, o = t.height, s = e.maxRadius ?? zr(a, o);
	return {
		cx: i + Vr(e.cx, a, a / 2),
		cy: r + Vr(e.cy, o, o / 2),
		innerRadius: Vr(e.innerRadius, s, 0),
		outerRadius: wc(n, e.outerRadius, s),
		maxRadius: e.maxRadius ?? Math.sqrt(a * a + o * o) / 2
	};
}, Ec = (e, t) => si(t - e) * Math.min(Math.abs(t - e), 360), Dc = (e, t) => {
========
	return /*#__PURE__*/ Z.createElement(Mn, { tooltipEntrySettings: p });
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}), Sc = (e, t) => e > t ? "start" : e < t ? "end" : "middle", Cc = (e, t, n) => Rr(typeof t == "function" ? t(e) : t, n, n * .8), wc = (e, t, n) => {
========
}), Cc = (e, t) => e > t ? "start" : e < t ? "end" : "middle", wc = (e, t, n) => Rr(typeof t == "function" ? t(e) : t, n, n * .8), Tc = (e, t, n) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	var r = t.top, i = t.left, a = t.width, o = t.height, s = e.maxRadius ?? Ir(a, o);
	return {
		cx: i + Rr(e.cx, a, a / 2),
		cy: r + Rr(e.cy, o, o / 2),
		innerRadius: Rr(e.innerRadius, s, 0),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		outerRadius: Cc(n, e.outerRadius, s),
		maxRadius: e.maxRadius ?? Math.sqrt(a * a + o * o) / 2
	};
}, Tc = (e, t) => ii(t - e) * Math.min(Math.abs(t - e), 360), Ec = (e, t) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		outerRadius: wc(n, e.outerRadius, s),
		maxRadius: e.maxRadius ?? Math.sqrt(a * a + o * o) / 2
	};
}, Ec = (e, t) => ii(t - e) * Math.min(Math.abs(t - e), 360), Dc = (e, t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	if (typeof e == "function") return e(t);
	var n = lr("recharts-pie-label-line", typeof e == "boolean" ? "" : e.className);
	t.key;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	var r = cc(t, rc);
	return /*#__PURE__*/ Z.createElement(vt, sc({}, r, {
========
	var r = cc(t, rc);
	return /*#__PURE__*/ Z.createElement(gt, sc({}, r, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		type: "linear",
		className: n
	}));
}, Oc = (e, t, n, r) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	var i = n;
	if (typeof e == "function" && (i = e(t), /*#__PURE__*/ Z.isValidElement(i))) return i;
	var a = lr("recharts-pie-label-text", Nr(e));
	return /*#__PURE__*/ Z.createElement(qn, sc({}, t, {
========
	var r = sc(t, nc);
	return /*#__PURE__*/ Z.createElement(gt, oc({}, r, {
		type: "linear",
		className: n
	}));
}, Dc = (e, t, n, r) => {
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	var i = n;
	if (typeof e == "function" && (i = e(t), /*#__PURE__*/ Z.isValidElement(i))) return i;
	var a = or("recharts-pie-label-text", Ar(e));
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return /*#__PURE__*/ Z.createElement(Wn, oc({}, t, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	return /*#__PURE__*/ Z.createElement(Wn, sc({}, t, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		alignmentBaseline: "middle",
		className: a,
		background: r
	}), i);
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function kc(e) {
	if (!(typeof e != "object" || !e || /*#__PURE__*/ Z.isValidElement(e) || "position" in e)) return e;
}
function Ac(e) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	var t = e.sectors, n = e.props, r = e.showLabels, i = Zi(), a = n.label, o = n.labelLine, s = n.dataKey;
	if (!r || !a || !t) return null;
	var c = Hi(n), l = Ui(a), u = kc(a), d = Ui(o), f = typeof a == "object" && "offsetRadius" in a && typeof a.offsetRadius == "number" && a.offsetRadius || 20, p = t.map((e, t) => {
		var n = (e.startAngle + e.endAngle) / 2, r = pi(e.cx, e.cy, e.outerRadius + f, n), p = hc(e), m = Q(Q(Q(Q({}, c), p), {}, {
========
function Oc(e) {
	if (!(typeof e != "object" || !e || /*#__PURE__*/ Z.isValidElement(e) || "position" in e)) return e;
}
function kc(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = Yi(), a = n.label, o = n.labelLine, s = n.dataKey;
	if (!r || !a || !t) return null;
	var c = Bi(n), l = Vi(a), u = Oc(a), d = Vi(o), f = typeof a == "object" && "offsetRadius" in a && typeof a.offsetRadius == "number" && a.offsetRadius || 20, p = t.map((e, t) => {
		var n = (e.startAngle + e.endAngle) / 2, r = ui(e.cx, e.cy, e.outerRadius + f, n), p = mc(e), m = Q(Q(Q(Q({}, c), p), {}, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	var t = e.sectors, n = e.props, r = e.showLabels, i = Yi(), a = n.label, o = n.labelLine, s = n.dataKey;
	if (!r || !a || !t) return null;
	var c = Bi(n), l = Vi(a), u = kc(a), d = Vi(o), f = typeof a == "object" && "offsetRadius" in a && typeof a.offsetRadius == "number" && a.offsetRadius || 20, p = t.map((e, t) => {
		var n = (e.startAngle + e.endAngle) / 2, r = ui(e.cx, e.cy, e.outerRadius + f, n), p = hc(e), m = Q(Q(Q(Q({}, c), p), {}, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			fill: e.fill,
			stroke: "none"
		}, l), {}, {
			index: t,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			textAnchor: Cc(r.x, e.cx)
		}, r), h = nr(i?.(t), {
========
			textAnchor: Sc(r.x, e.cx)
========
			textAnchor: Cc(r.x, e.cx)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		}, r), h = $n(i?.(t), {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
			fill: u?.fill,
			style: u?.style ?? m.style,
			background: u?.background
		}, m.fill), g = Q(Q({}, m), h), _ = Q(Q(Q(Q({}, c), p), {}, {
			fill: "none",
			stroke: e.fill
		}, d), {}, {
			index: t,
			points: [pi(e.cx, e.cy, e.outerRadius, n), r],
			key: "line"
		});
		return /*#__PURE__*/ Z.createElement(Xn, {
			zIndex: Ct.label,
			key: `label-${e.startAngle}-${e.endAngle}-${e.midAngle}-${t}`
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		}, /*#__PURE__*/ Z.createElement(qt, null, o && Dc(o, _), Oc(a, g, Ur(e.payload, s, e.value), h.background)));
========
		}, /*#__PURE__*/ Z.createElement(Wt, null, o && Ec(o, _), Dc(a, g, Br(e.payload, s, e.value), h.background)));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		}, /*#__PURE__*/ Z.createElement(Wt, null, o && Dc(o, _), Oc(a, g, Br(e.payload, s, e.value), h.background)));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	});
	return /*#__PURE__*/ Z.createElement(qt, { className: "recharts-pie-labels" }, p);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function jc(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = n.label;
	return typeof i == "object" && i && "position" in i ? /*#__PURE__*/ Z.createElement(Kt, { label: i }) : /*#__PURE__*/ Z.createElement(Ac, {
========
function Ac(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = n.label;
	return typeof i == "object" && i && "position" in i ? /*#__PURE__*/ Z.createElement(Ut, { label: i }) : /*#__PURE__*/ Z.createElement(kc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function jc(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = n.label;
	return typeof i == "object" && i && "position" in i ? /*#__PURE__*/ Z.createElement(Ut, { label: i }) : /*#__PURE__*/ Z.createElement(Ac, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		sectors: t,
		props: n,
		showLabels: r
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Mc(e) {
	var t = e.sectors, n = e.activeShape, r = e.inactiveShape, i = e.allOtherPieProps, a = e.shape, o = e.id, s = e.animationElapsedTime, c = e.isAnimating, l = e.isEntrance, u = e.indexedActiveStyles, d = Ji(Mi), f = Ji(Ai), p = Ji(ji), m = i.onMouseEnter, h = i.onClick, g = i.onMouseLeave, _ = cc(i, ic), v = ta(m, i.dataKey, o), y = na(g), b = ea(h, i.dataKey, o);
========
function jc(e) {
	var t = e.sectors, n = e.activeShape, r = e.inactiveShape, i = e.allOtherPieProps, a = e.shape, o = e.id, s = e.animationElapsedTime, c = e.isAnimating, l = e.isEntrance, u = e.indexedActiveStyles, d = Ki(ki), f = Ki(Di), p = Ki(Oi), m = i.onMouseEnter, h = i.onClick, g = i.onMouseLeave, _ = sc(i, rc), v = $i(m, i.dataKey, o), y = ea(g), b = Qi(h, i.dataKey, o);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Mc(e) {
	var t = e.sectors, n = e.activeShape, r = e.inactiveShape, i = e.allOtherPieProps, a = e.shape, o = e.id, s = e.animationElapsedTime, c = e.isAnimating, l = e.isEntrance, u = e.indexedActiveStyles, d = Ki(ki), f = Ki(Di), p = Ki(Oi), m = i.onMouseEnter, h = i.onClick, g = i.onMouseLeave, _ = cc(i, ic), v = $i(m, i.dataKey, o), y = ea(g), b = Qi(h, i.dataKey, o);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return t == null || t.length === 0 ? null : /*#__PURE__*/ Z.createElement(Z.Fragment, null, t.map((e, m) => {
		if (e?.startAngle === 0 && e?.endAngle === 0 && t.length !== 1) return null;
		var h = p == null || p === o, g = String(m) === d && (f == null || i.dataKey === f) && h, x = d ? r : null, S, C = !1;
		g && n ? S = n === !0 ? a : n : x == null ? S = a : (S = x, C = !0);
		var w = Q(Q({}, e), {}, {
			fill: i.sectorPaintFills?.[m] ?? e.fill,
			stroke: e.stroke,
			tabIndex: -1,
			index: m,
			isActive: g,
			animationElapsedTime: s,
			isAnimating: c,
			isEntrance: l,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			[bt]: m,
			[yt]: o
		}), T = g && !C ? Mr(S === gc || S, u[m % u.length], e.payload) : void 0, E = T == null ? w : Q(Q({}, w), T);
		return /*#__PURE__*/ Z.createElement(qt, sc({
========
			[vt]: m,
			[_t]: o
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		}), T = g && !C ? kr(S === hc || S, u[m % u.length], e.payload) : void 0, E = T == null ? w : Q(Q({}, w), T);
		return /*#__PURE__*/ Z.createElement(Wt, oc({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		}), T = g && !C ? kr(S === gc || S, u[m % u.length], e.payload) : void 0, E = T == null ? w : Q(Q({}, w), T);
		return /*#__PURE__*/ Z.createElement(Wt, sc({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			key: `sector-${e?.startAngle}-${e?.endAngle}-${e.midAngle}-${m}`,
			tabIndex: -1,
			className: "recharts-pie-sector"
		}, er(_, e, m), {
			onMouseEnter: v(e, m),
			onMouseLeave: y(e, m),
			onClick: b(e, m)
		}), /*#__PURE__*/ Z.createElement(Ln, {
			option: S,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			DefaultShape: gc,
========
			DefaultShape: hc,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			DefaultShape: gc,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			shapeProps: E
		}));
	}));
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Nc(e) {
	return Qr(e) && e !== 0;
}
function Pc(e) {
	var t = e.pieSettings, n = e.displayedData, r = e.cells, i = e.offset, a = t.cornerRadius, o = t.startAngle, s = t.endAngle, c = t.dataKey, l = t.nameKey, u = t.tooltipType, d = Math.abs(t.minAngle), f = Ec(o, s), p = Math.abs(f), m = n.filter((e) => Nc(Ur(e, c, 0))).length, h = m <= 1 ? 0 : t.paddingAngle ?? 0, g = n.findIndex((e) => Nc(Ur(e, c, 0))), _ = (p >= 360 ? m : m - 1) * h, v = n.reduce((e, t) => {
		var n = Ur(t, c, 0);
		return e + (Qr(n) ? n : 0);
	}, 0), y = d > 0 && v > 0 && n.some((e) => {
		var t = Ur(e, c, 0), n = (Qr(t) ? t : 0) / v;
		return Nc(t) && n * p < d;
========
function Mc(e) {
	return Yr(e) && e !== 0;
}
function Nc(e) {
	var t = e.pieSettings, n = e.displayedData, r = e.cells, i = e.offset, a = t.cornerRadius, o = t.startAngle, s = t.endAngle, c = t.dataKey, l = t.nameKey, u = t.tooltipType, d = Math.abs(t.minAngle), f = Tc(o, s), p = Math.abs(f), m = n.filter((e) => Mc(Br(e, c, 0))).length, h = m <= 1 ? 0 : t.paddingAngle ?? 0, g = n.findIndex((e) => Mc(Br(e, c, 0))), _ = (p >= 360 ? m : m - 1) * h, v = n.reduce((e, t) => {
========
function Nc(e) {
	return Yr(e) && e !== 0;
}
function Pc(e) {
	var t = e.pieSettings, n = e.displayedData, r = e.cells, i = e.offset, a = t.cornerRadius, o = t.startAngle, s = t.endAngle, c = t.dataKey, l = t.nameKey, u = t.tooltipType, d = Math.abs(t.minAngle), f = Ec(o, s), p = Math.abs(f), m = n.filter((e) => Nc(Br(e, c, 0))).length, h = m <= 1 ? 0 : t.paddingAngle ?? 0, g = n.findIndex((e) => Nc(Br(e, c, 0))), _ = (p >= 360 ? m : m - 1) * h, v = n.reduce((e, t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		var n = Br(t, c, 0);
		return e + (Yr(n) ? n : 0);
	}, 0), y = d > 0 && v > 0 && n.some((e) => {
		var t = Br(e, c, 0), n = (Yr(t) ? t : 0) / v;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		return Mc(t) && n * p < d;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		return Nc(t) && n * p < d;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}) ? d : 0, b = p - m * y - _, x;
	if (v > 0) {
		var S;
		x = n.map((e, n) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			var s = Ur(e, c, 0), d = Ur(e, l, n), p = Tc(t, i, e), m = (Qr(s) ? s : 0) / v, _, x = Q(Q({}, e), r && r[n] && r[n].props), C = Q({}, x);
			delete C.id;
			var w = bi(x), T = w.color ?? t.fill, E = n > 0 && n === g, D = Nc(s) && !E;
			_ = n ? S.endAngle + si(f) * h * +!!D : o;
			var O = _ + si(f) * ((Nc(s) ? y : 0) + m * b), k = (_ + O) / 2, ee = (p.innerRadius + p.outerRadius) / 2, te = [{
========
			var s = Br(e, c, 0), d = Br(e, l, n), p = wc(t, i, e), m = (Yr(s) ? s : 0) / v, _, x = Q(Q({}, e), r && r[n] && r[n].props), C = Q({}, x);
			delete C.id;
			var w = _i(x), T = w.color ?? t.fill, E = n > 0 && n === g, D = Mc(s) && !E;
			_ = n ? S.endAngle + ii(f) * h * +!!D : o;
			var O = _ + ii(f) * ((Mc(s) ? y : 0) + m * b), k = (_ + O) / 2, ee = (p.innerRadius + p.outerRadius) / 2, te = [{
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			var s = Br(e, c, 0), d = Br(e, l, n), p = Tc(t, i, e), m = (Yr(s) ? s : 0) / v, _, x = Q(Q({}, e), r && r[n] && r[n].props), C = Q({}, x);
			delete C.id;
			var w = _i(x), T = w.color ?? t.fill, E = n > 0 && n === g, D = Nc(s) && !E;
			_ = n ? S.endAngle + ii(f) * h * +!!D : o;
			var O = _ + ii(f) * ((Nc(s) ? y : 0) + m * b), k = (_ + O) / 2, ee = (p.innerRadius + p.outerRadius) / 2, te = [{
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				name: d,
				value: s,
				payload: x,
				dataKey: c,
				type: u,
				color: T,
				fill: T,
				graphicalItemId: t.id
			}], ne = pi(p.cx, p.cy, ee, k);
			return S = Q(Q(Q(Q(Q({}, t.presentationProps), {}, {
				percent: m,
				cornerRadius: typeof a == "string" ? parseFloat(a) : a,
				name: d,
				tooltipPayload: te,
				midAngle: k,
				middleRadius: ee,
				tooltipPosition: ne
			}, C), w.fillObject == null ? void 0 : { fill: T }), p), {}, {
				value: s,
				dataKey: c,
				startAngle: _,
				endAngle: O,
				payload: x,
				paddingAngle: D ? si(f) * h : 0
			}), S;
		});
	}
	return x;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Fc(e) {
========
function Pc(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Fc(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	var t = e.showLabels, n = e.sectors, r = e.children, i = (0, Z.useMemo)(() => !t || !n ? [] : n.map((e) => ({
		value: e.value,
		payload: e.payload,
		clockWise: !1,
		parentViewBox: void 0,
		viewBox: {
			cx: e.cx,
			cy: e.cy,
			innerRadius: e.innerRadius,
			outerRadius: e.outerRadius,
			startAngle: e.startAngle,
			endAngle: e.endAngle,
			clockWise: !1
		},
		fill: e.fill
	})), [n, t]);
	return /*#__PURE__*/ Z.createElement(ln, { value: t ? i : void 0 }, r);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ic = (e, t) => {
========
var Fc = (e, t) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ic = (e, t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (e == null) return [];
	var n = [], r = e.find((e) => e.status !== "removed"), i = r ? r.next.startAngle : 0;
	return e.forEach((e, r) => {
		if (e.status !== "removed") {
			if (e.status === "matched") {
				var a = r > 0 ? Xr(jr(e.prev, "paddingAngle", 0), jr(e.next, "paddingAngle", 0), t) : 0, o = Xr(e.prev.endAngle - e.prev.startAngle, e.next.endAngle - e.next.startAngle, t), s = Q(Q({}, e.next), {}, {
					startAngle: i + a,
					endAngle: i + o + a
				});
				n.push(s), i = s.endAngle;
			} else {
				var c = r > 0 ? jr(e.next, "paddingAngle", 0) : 0, l = Xr(0, e.next.endAngle - e.next.startAngle, t), u = Q(Q({}, e.next), {}, {
					startAngle: i + c,
					endAngle: i + l + c
				});
				n.push(u), i = u.endAngle;
			}
		}
	}), n;
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Lc(e) {
	var t = e.props, n = e.previousSectorsRef, r = e.id, i = e.graphicalItems, a = e.indexedActiveStyles, o = t.sectors, s = t.activeShape, c = t.inactiveShape, l = t.animationInterpolateFn, u = Qi(i), d = qi(t.onAnimationStart, t.onAnimationEnd), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = aa();
	if (h == null) return null;
	var g = o[0];
	return /*#__PURE__*/ Z.createElement(St, { value: u }, /*#__PURE__*/ Z.createElement(xt, { value: Dr }, /*#__PURE__*/ Z.createElement(Fc, {
========
function Ic(e) {
	var t = e.props, n = e.previousSectorsRef, r = e.id, i = e.graphicalItems, a = e.indexedActiveStyles, o = t.sectors, s = t.activeShape, c = t.inactiveShape, l = t.animationInterpolateFn, u = Xi(i), d = Gi(t.onAnimationStart, t.onAnimationEnd), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = ra();
	if (h == null) return null;
	var g = o[0];
	return /*#__PURE__*/ Z.createElement(bt, { value: u }, /*#__PURE__*/ Z.createElement(yt, { value: wr }, /*#__PURE__*/ Z.createElement(Pc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Lc(e) {
	var t = e.props, n = e.previousSectorsRef, r = e.id, i = e.graphicalItems, a = e.indexedActiveStyles, o = t.sectors, s = t.activeShape, c = t.inactiveShape, l = t.animationInterpolateFn, u = Xi(i), d = Gi(t.onAnimationStart, t.onAnimationEnd), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = ra();
	if (h == null) return null;
	var g = o[0];
	return /*#__PURE__*/ Z.createElement(bt, { value: u }, /*#__PURE__*/ Z.createElement(yt, { value: wr }, /*#__PURE__*/ Z.createElement(Fc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		showLabels: !f,
		sectors: o
	}, /*#__PURE__*/ Z.createElement(qe, {
		animationInput: t,
		animationIdPrefix: "recharts-pie-",
		items: o,
		previousItemsRef: n,
		isAnimationActive: t.isAnimationActive,
		animationBegin: t.animationBegin,
		animationDuration: t.animationDuration,
		animationEasing: t.animationEasing,
		onAnimationStart: p,
		onAnimationEnd: m,
		animationInterpolateFn: l,
		animationMatchBy: t.animationMatchBy,
		layout: h
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, (e, n, i) => /*#__PURE__*/ Z.createElement(qt, null, /*#__PURE__*/ Z.createElement(Mc, {
========
	}, (e, n, i) => /*#__PURE__*/ Z.createElement(Wt, null, /*#__PURE__*/ Z.createElement(jc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}, (e, n, i) => /*#__PURE__*/ Z.createElement(Wt, null, /*#__PURE__*/ Z.createElement(Mc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		sectors: e,
		activeShape: s,
		inactiveShape: c,
		allOtherPieProps: t,
		shape: t.shape,
		id: r,
		indexedActiveStyles: a,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: i
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}))), /*#__PURE__*/ Z.createElement(jc, {
========
	}))), /*#__PURE__*/ Z.createElement(Ac, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}))), /*#__PURE__*/ Z.createElement(jc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		showLabels: !f,
		sectors: o,
		props: t
	}), /*#__PURE__*/ Z.createElement(cn, {
		cx: g?.cx ?? 0,
		cy: g?.cy ?? 0,
		innerRadius: g?.innerRadius ?? 0,
		outerRadius: g?.outerRadius ?? 0,
		startAngle: t.startAngle,
		endAngle: t.endAngle,
		clockWise: !1
	}, t.children))));
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var Rc = {
	animationBegin: 400,
	animationDuration: 1500,
	animationEasing: "ease",
	animationInterpolateFn: Ic,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	animationMatchBy: oi,
========
var Lc = {
	animationBegin: 400,
	animationDuration: 1500,
	animationEasing: "ease",
	animationInterpolateFn: Fc,
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	animationMatchBy: ri,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	cx: "50%",
	cy: "50%",
	dataKey: "value",
	endAngle: 360,
	fill: "#808080",
	hide: !1,
	innerRadius: 0,
	isAnimationActive: "auto",
	label: !1,
	labelLine: !0,
	legendType: "rect",
	minAngle: 0,
	nameKey: "name",
	outerRadius: "80%",
	paddingAngle: 0,
	rootTabIndex: 0,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	shape: gc,
========
	shape: hc,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	shape: gc,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	startAngle: 0,
	stroke: "#fff",
	zIndex: Ct.area
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function zc(e) {
	var t = e.id, n = e.graphicalItems, r = e.explicitStyleProps, i = e.pieFillObject, a = cc(e, ac), o = e.hide, s = e.className, c = e.rootTabIndex, l = da(), u = (0, Z.useMemo)(() => Or(e.children, rt), [e.children]), d = Gr(r), f = (0, Z.useMemo)(() => n.map((e) => d ? pa(e.active) : e.active), [n, d]), p = Ji((e) => nc(e, t, u)), m = (0, Z.useRef)(null), h = lr("recharts-pie", s);
	if (o || p == null) return m.current = null, /*#__PURE__*/ Z.createElement(qt, {
		tabIndex: c,
		className: h
	});
	var g = p.map((e, t) => yc(e, t, n, r)), _ = g.map((e, t) => Rr(e.payload, t, i, l, d)), v = _.map((e, n) => e == null ? void 0 : Lr(Ir(t, n))), y = n.length > 0;
	return /*#__PURE__*/ Z.createElement(Xn, { zIndex: e.zIndex }, /*#__PURE__*/ Z.createElement(Sc, {
========
function Rc(e) {
	var t = e.id, n = e.graphicalItems, r = e.explicitStyleProps, i = e.pieFillObject, a = sc(e, ic), o = e.hide, s = e.className, c = e.rootTabIndex, l = la(), u = (0, Z.useMemo)(() => Tr(e.children, rt), [e.children]), d = Hr(r), f = (0, Z.useMemo)(() => n.map((e) => d ? da(e.active) : e.active), [n, d]), p = Ki((e) => tc(e, t, u)), m = (0, Z.useRef)(null), h = or("recharts-pie", s);
========
function zc(e) {
	var t = e.id, n = e.graphicalItems, r = e.explicitStyleProps, i = e.pieFillObject, a = cc(e, ac), o = e.hide, s = e.className, c = e.rootTabIndex, l = la(), u = (0, Z.useMemo)(() => Tr(e.children, rt), [e.children]), d = Hr(r), f = (0, Z.useMemo)(() => n.map((e) => d ? da(e.active) : e.active), [n, d]), p = Ki((e) => nc(e, t, u)), m = (0, Z.useRef)(null), h = or("recharts-pie", s);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (o || p == null) return m.current = null, /*#__PURE__*/ Z.createElement(Wt, {
		tabIndex: c,
		className: h
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	var g = p.map((e, t) => vc(e, t, n, r)), _ = g.map((e, t) => Fr(e.payload, t, i, l, d)), v = _.map((e, n) => e == null ? void 0 : Pr(Nr(t, n))), y = n.length > 0;
	return /*#__PURE__*/ Z.createElement(qn, { zIndex: e.zIndex }, /*#__PURE__*/ Z.createElement(xc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	var g = p.map((e, t) => yc(e, t, n, r)), _ = g.map((e, t) => Fr(e.payload, t, i, l, d)), v = _.map((e, n) => e == null ? void 0 : Pr(Nr(t, n))), y = n.length > 0;
	return /*#__PURE__*/ Z.createElement(qn, { zIndex: e.zIndex }, /*#__PURE__*/ Z.createElement(Sc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		dataKey: e.dataKey,
		nameKey: e.nameKey,
		sectors: g,
		stroke: y ? r.stroke : e.stroke,
		strokeWidth: y ? r.strokeWidth : e.strokeWidth,
		fill: y ? r.fill : e.fill,
		name: e.name,
		hide: e.hide,
		tooltipType: e.tooltipType,
		formatter: e.formatter,
		id: t,
		activeShape: e.activeShape
	}), /*#__PURE__*/ Z.createElement(qt, {
		tabIndex: c,
		className: h
	}, _.some((e) => e != null) && /*#__PURE__*/ Z.createElement("defs", null, _.map((e, n) => e == null ? null : /*#__PURE__*/ Z.createElement(zt, {
		key: n,
		id: Ir(t, n),
		fillObject: e,
		color: g[n]?.fill
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}))), /*#__PURE__*/ Z.createElement(Lc, {
========
	}))), /*#__PURE__*/ Z.createElement(Ic, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}))), /*#__PURE__*/ Z.createElement(Lc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		props: Q(Q({}, a), {}, {
			sectors: g,
			sectorPaintFills: v
		}),
		previousSectorsRef: m,
		id: t,
		graphicalItems: n,
		indexedActiveStyles: f
	})));
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Bc(e) {
	var t = Bi(e.fill), n = t.color, r = t.fillObject, i = Q(Q({}, e), {}, { fill: n }), a = Ti(i, Rc), o = Yi((e) => ({ graphicalItems: e.graphicalItems }), {}, void 0), s = {
========
function zc(e) {
	var t = Ri(e.fill), n = t.color, r = t.fillObject, i = Q(Q({}, e), {}, { fill: n }), a = Si(i, Lc), o = qi((e) => ({ graphicalItems: e.graphicalItems }), {}, void 0), s = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Bc(e) {
	var t = Ri(e.fill), n = t.color, r = t.fillObject, i = Q(Q({}, e), {}, { fill: n }), a = Si(i, Rc), o = qi((e) => ({ graphicalItems: e.graphicalItems }), {}, void 0), s = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		fill: i.fill,
		fillOpacity: i.fillOpacity,
		stroke: i.stroke,
		strokeOpacity: i.strokeOpacity,
		strokeWidth: i.strokeWidth,
		strokeDasharray: i.strokeDasharray
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, c = a.id, l = cc(a, oc), u = Hi(l);
	return /*#__PURE__*/ Z.createElement(hn, {
========
	}, c = a.id, l = sc(a, ac), u = Bi(l);
========
	}, c = a.id, l = cc(a, oc), u = Bi(l);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /*#__PURE__*/ Z.createElement(fn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		id: c,
		type: "pie"
	}, (e) => /*#__PURE__*/ Z.createElement(Z.Fragment, null, /*#__PURE__*/ Z.createElement(Nn, {
		type: "pie",
		id: e,
		data: l.data,
		dataKey: l.dataKey,
		hide: l.hide,
		angleAxisId: 0,
		radiusAxisId: 0,
		name: l.name,
		nameKey: l.nameKey,
		tooltipType: l.tooltipType,
		legendType: l.legendType,
		fill: l.fill,
		cx: l.cx,
		cy: l.cy,
		startAngle: l.startAngle,
		endAngle: l.endAngle,
		paddingAngle: l.paddingAngle,
		minAngle: l.minAngle,
		innerRadius: l.innerRadius,
		outerRadius: l.outerRadius,
		cornerRadius: l.cornerRadius,
		presentationProps: u,
		maxRadius: a.maxRadius
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}), /*#__PURE__*/ Z.createElement(bc, sc({}, l, {
========
	}), /*#__PURE__*/ Z.createElement(yc, oc({}, l, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}), /*#__PURE__*/ Z.createElement(bc, sc({}, l, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		id: e,
		graphicalItems: Pr(o?.graphicalItems) ?? [],
		explicitStyleProps: s,
		pieFillObject: r
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	})), /*#__PURE__*/ Z.createElement(zc, sc({}, l, {
========
	})), /*#__PURE__*/ Z.createElement(Rc, oc({}, l, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	})), /*#__PURE__*/ Z.createElement(zc, sc({}, l, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		id: e,
		graphicalItems: Pr(o?.graphicalItems) ?? [],
		explicitStyleProps: s,
		pieFillObject: r
	}))));
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var Vc = Bc;
Vc.displayName = "Pie";
// node_modules/recharts/es6/chart/PieChart.js
function Hc(e, t) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var Bc = zc;
Bc.displayName = "Pie";
// node_modules/recharts/es6/chart/PieChart.js
function Vc(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Uc(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Hc(Object(n), !0).forEach(function(t) {
			Wc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Hc(Object(n)).forEach(function(t) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Hc(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Vc(Object(n), !0).forEach(function(t) {
			Uc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Vc(Object(n)).forEach(function(t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Wc(e, t, n) {
	return (t = Gc(t)) in e ? Object.defineProperty(e, t, {
========
function Uc(e, t, n) {
	return (t = Wc(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Wc(e, t, n) {
	return (t = Gc(t)) in e ? Object.defineProperty(e, t, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Gc(e) {
	var t = Kc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Kc(e, t) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Wc(e) {
	var t = Gc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Gc(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var qc = ["item"], Jc = Uc(Uc({}, ya), {}, {
	layout: "centric",
	startAngle: 0,
	endAngle: 360
}), Yc = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	var n = Ti(e, Jc);
	return /*#__PURE__*/ Z.createElement(va, {
		chartName: "PieChart",
		defaultTooltipEventType: "item",
		validateTooltipEventTypes: qc,
		tooltipPayloadSearcher: rr,
		categoricalChartProps: n,
		ref: t
	});
}), $ = Ci();
function Xc({ entries: e }) {
========
var Kc = ["item"], qc = Hc(Hc({}, _a), {}, {
	layout: "centric",
	startAngle: 0,
	endAngle: 360
}), Jc = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	var n = Si(e, qc);
	return /*#__PURE__*/ Z.createElement(ga, {
		chartName: "PieChart",
		defaultTooltipEventType: "item",
		validateTooltipEventTypes: Kc,
========
	var n = Si(e, Jc);
	return /*#__PURE__*/ Z.createElement(va, {
		chartName: "PieChart",
		defaultTooltipEventType: "item",
		validateTooltipEventTypes: qc,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		tooltipPayloadSearcher: er,
		categoricalChartProps: n,
		ref: t
	});
}), $ = bi();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Yc({ entries: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Xc({ entries: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.filter((e) => !!e);
	return t.length ? /* @__PURE__ */ (0, $.jsx)(wn, {
		inline: !0,
		label: J("settings:configurationPage.contents"),
		entries: t,
		children: t.map(({ id: e, content: t }) => /* @__PURE__ */ (0, $.jsx)("div", {
			id: e,
			className: "flex min-w-0 flex-col gap-6",
			children: t
		}, e))
	}) : null;
}
// src/react/settings/userscript-probe.ts
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Zc() {
========
function Xc() {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Zc() {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let e = (0, Z.useRef)(null), [t, n] = (0, Z.useState)(0), [r, i] = (0, Z.useState)("checking");
	return (0, Z.useEffect)(() => {
		let t = yi(), n = !1, r = e.current, a, o = () => {
			n = !0, clearInterval(u), i("missing");
		}, s = () => {
			n || (clearTimeout(a), a = setTimeout(o, 3e3), c());
		}, c = () => e.current?.contentWindow?.postMessage({
			type: "peach-userscript:probe",
			nonce: t
		}, window.location.origin), l = (r) => {
			!n && r.source === e.current?.contentWindow && r.origin === window.location.origin && r.data?.type === "peach-userscript:ready" && r.data.nonce === t && r.data.protocol === 1 && typeof r.data.version == "string" && /^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(r.data.version) && typeof r.data.paired == "boolean" && (n = !0, clearInterval(u), clearTimeout(a), i({
				version: r.data.version,
				paired: r.data.paired
			}));
		};
		window.addEventListener("message", l);
		let u = setInterval(c, 250);
		return a = setTimeout(o, 15e3), r?.addEventListener("load", s), r?.contentDocument?.readyState === "complete" && r.contentDocument.URL !== "about:blank" && s(), c(), () => {
			clearInterval(u), clearTimeout(a), r?.removeEventListener("load", s), window.removeEventListener("message", l);
		};
	}, [t]), {
		frame: e,
		attempt: t,
		status: r,
		retry: () => {
			r !== "checking" && (i("checking"), n((e) => e + 1));
		}
	};
}
// src/react/settings/userscript-status.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Qc(e, t) {
========
function Zc(e, t) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Qc(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = e.split(".").map(Number), r = t.split(".").map(Number);
	for (let e = 0; e < 3; e++) if (n[e] !== r[e]) return n[e] > r[e];
	return !0;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function $c({ enabled: e, release: t }) {
	let { frame: n, attempt: r, status: i, retry: a } = Zc(), { checked: o } = ga(), s = (0, Z.useRef)(0), c = typeof i == "object", l = c && !Qc(i.version, t.minimum_version), u = c && !Qc(i.version, t.version), d = i === "checking" ? "progress" : i === "missing" ? "neutral" : l || u || !i.paired ? "warning" : "success", f = i === "checking" ? J("settings:userscriptStatus.checking") : i === "missing" ? J("settings:mediaLibraries.dependencyMissing") : l ? J("settings:userscriptStatus.updateRequired") : u ? J("settings:userscriptStatus.updateAvailable") : i.paired ? J("settings:userscriptStatus.connected") : J("settings:userscriptStatus.unpaired");
========
function Qc({ enabled: e, release: t }) {
	let { frame: n, attempt: r, status: i, retry: a } = Xc(), { checked: o } = ma(), s = (0, Z.useRef)(0), c = typeof i == "object", l = c && !Zc(i.version, t.minimum_version), u = c && !Zc(i.version, t.version), d = i === "checking" ? "progress" : i === "missing" ? "neutral" : l || u || !i.paired ? "warning" : "success", f = i === "checking" ? J("settings:userscriptStatus.checking") : i === "missing" ? J("settings:mediaLibraries.dependencyMissing") : l ? J("settings:userscriptStatus.updateRequired") : u ? J("settings:userscriptStatus.updateAvailable") : i.paired ? J("settings:userscriptStatus.connected") : J("settings:userscriptStatus.unpaired");
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function $c({ enabled: e, release: t }) {
	let { frame: n, attempt: r, status: i, retry: a } = Zc(), { checked: o } = ma(), s = (0, Z.useRef)(0), c = typeof i == "object", l = c && !Qc(i.version, t.minimum_version), u = c && !Qc(i.version, t.version), d = i === "checking" ? "progress" : i === "missing" ? "neutral" : l || u || !i.paired ? "warning" : "success", f = i === "checking" ? J("settings:userscriptStatus.checking") : i === "missing" ? J("settings:mediaLibraries.dependencyMissing") : l ? J("settings:userscriptStatus.updateRequired") : u ? J("settings:userscriptStatus.updateAvailable") : i.paired ? J("settings:userscriptStatus.connected") : J("settings:userscriptStatus.unpaired");
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	(0, Z.useEffect)(() => {
		i !== "checking" && s.current !== r && (s.current = r, o(J("settings:userscriptStatus.checkResult", { result: f })));
	}, [
		r,
		o,
		f,
		i
	]);
	let p = i === "checking" ? "checking" : i === "missing" ? "missing" : l ? "required" : u ? "available" : i.paired ? e ? "enabled" : "disabled" : "unpaired";
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("iframe", {
		ref: n,
		title: J("settings:userscriptStatus.probeFrame"),
		hidden: !0,
		src: "/integrations/peach-userscript-bridge"
	}, r), /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-live": "polite",
		"data-userscript-status": "",
		className: or({
			variant: "raised",
			bordered: "line",
			className: "flex flex-col gap-3"
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-medium text-text-primary",
					children: J("settings:userscriptStatus.title")
				}), /* @__PURE__ */ (0, $.jsx)(_a, {
					tone: d,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `userscript.${p}.status`,
						children: f
					})
				})]
			}),
			c ? /* @__PURE__ */ (0, $.jsxs)("p", {
				"data-copy-key": "userscript.installed.version",
				className: "text-body-regular text-text-secondary",
				children: [J("settings:userscriptStatus.installedVersion"), i.version]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-regular text-text-secondary",
					children: J("settings:userscriptStatus.addFromBrowser")
				}), /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: e ? "success" : "neutral",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `userscript.adding.${e ? "enabled" : "disabled"}`,
						children: J(e ? "settings:shared.enabled" : "settings:shared.notEnabled")
					})
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				"data-copy-key": `userscript.${p}.message`,
				className: "text-caption-1-regular text-text-secondary",
				children: i === "checking" ? J("settings:userscriptStatus.checkingHelp") : i === "missing" ? J("settings:userscriptStatus.missingHelp") : l ? J("settings:userscriptStatus.updateRequiredHelp", { version: t.minimum_version }) : u ? J("settings:userscriptStatus.updateAvailableHelp", { version: t.version }) : i.paired ? J(e ? "settings:userscriptStatus.readyHelp" : "settings:userscriptStatus.addingDisabledHelp") : J("settings:userscriptStatus.pairHelp")
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					i === "missing" || l || u ? /* @__PURE__ */ (0, $.jsx)(Mt, {
						href: t.install_url,
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": `userscript.${i === "missing" ? "install" : "update"}.action`,
							children: J(l || u ? "settings:userscriptStatus.update" : "settings:userscriptStatus.install")
						})
					}) : null,
					i === "missing" ? /* @__PURE__ */ (0, $.jsx)(Mt, {
						href: "https://www.tampermonkey.net/faq.php#Q209",
						children: J("settings:userscriptStatus.permissionGuide")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						type: "button",
						...W(i === "checking"),
						onClick: a,
						children: J("settings:userscriptStatus.checkAgain")
					})
				]
			})
		]
	})] });
}
// src/react/settings/jav-browser-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var el = "/api/configuration/jav-browser";
function tl({ receipt: e, refreshKey: t }) {
	let n = X({
		queryKey: ["jav-browser-settings", t],
		queryFn: ({ signal: e }) => H(el, e),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var $c = "/api/configuration/jav-browser";
function el({ receipt: e, refreshKey: t }) {
	let n = X({
		queryKey: ["jav-browser-settings", t],
		queryFn: ({ signal: e }) => H($c, e),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		refetchOnMount: "always",
		refetchOnWindowFocus: "always"
	});
	return n.error && !n.data ? /* @__PURE__ */ (0, $.jsx)(fn, {
		titleKey: "settings:browserAdd.loadFailed",
		query: n
	}) : n.isFetching && !n.data ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:browserAdd.loading"),
		html: ei
	}) : n.data ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n.error ? /* @__PURE__ */ (0, $.jsx)(fn, {
		titleKey: "settings:browserAdd.loadFailed",
		query: n
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}) : null, /* @__PURE__ */ (0, $.jsx)(nl, {
========
	}) : null, /* @__PURE__ */ (0, $.jsx)(tl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}) : null, /* @__PURE__ */ (0, $.jsx)(nl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		initial: n.data,
		receipt: e
	})] }) : null;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function nl({ initial: e, receipt: t }) {
========
function tl({ initial: e, receipt: t }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function nl({ initial: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.provider), [o, s] = (0, Z.useState)(""), c = Y();
	(0, Z.useEffect)(() => {
		xi("javBrowser", {
			enabled: e.enabled,
			ready: e.providers.some((t) => t.key === e.provider && t.configured && t.target)
		}), r(e), a((t) => e.providers.some((e) => e.key === t) ? t : e.provider), e.enabled || s("");
	}, [e]);
	let l = (e) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		c.run(e, (t) => U(el, {
========
		c.run(e, (t) => U($c, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		c.run(e, (t) => U(el, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			action: e,
			provider: i
		}, "POST", t), (n) => {
			let { token: i = "", ...o } = n;
			r(o), a(o.provider), s(i), t(J(e === "disable" ? "settings:browserAdd.turnedOff" : "settings:browserAdd.tokenIssued"));
		});
	}, u = (e) => {
		c.busy || (r((t) => ({
			...t,
			want_on_no_match: e
		})), c.run("want", (t) => U("/api/settings", { javBrowserWantOnNoMatch: e }, "POST", t), () => t(J("settings:shared.settingsSaved")), (t) => {
			r((t) => ({
				...t,
				want_on_no_match: !e
			})), c.setError(K(t));
		}));
	}, d = n.providers.some((e) => e.key === i && e.configured && e.target);
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "browser",
		title: J("settings:javBrowser.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				/* @__PURE__ */ (0, $.jsx)($c, {
========
				/* @__PURE__ */ (0, $.jsx)(Qc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				/* @__PURE__ */ (0, $.jsx)($c, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					enabled: n.enabled,
					release: n.userscript
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(Rt, { children: J("settings:browserAdd.channel") }), /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:browserAdd.channel"),
						selectedKey: i || null,
						placeholder: J("settings:browserAdd.noChannels"),
						onSelectionChange: (e) => {
							e !== null && a(String(e));
						},
						isDisabled: !n.providers.length || !!c.busy,
						children: n.providers.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: e.key,
							textValue: e.label,
							children: /* @__PURE__ */ (0, $.jsx)(Bn, {
								source: e.key,
								label: e.label
							})
						}, e.key))
					})]
				}),
				d ? null : /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:browserAdd.needsCloudDrive") }), /* @__PURE__ */ (0, $.jsx)(Xe, {
						href: "/settings/downloads",
						variant: "secondary",
						size: "small",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "shell.downloadChannels.settingsLink",
							children: J("shell:downloadChannels.settingsLink")
						})
					})]
				}),
				n.problems?.map((e) => /* @__PURE__ */ (0, $.jsx)(P, { children: e }, e)),
				n.enabled && n.active_provider && !n.providers.some((e) => e.key === n.active_provider) ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:browserAdd.channelUnavailable") }) : null,
				/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:browserAdd.wantOnNoMatch"),
					description: J("settings:browserAdd.wantOnNoMatchHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:browserAdd.wantOnNoMatch"),
						isSelected: n.want_on_no_match,
						isDisabled: !!c.busy || !n.enabled,
						onChange: u
					})
				}) }),
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:browserAdd.peachUrl"),
					value: window.location.origin,
					isReadOnly: !0,
					autoComplete: "off"
				}),
				o ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
					/* @__PURE__ */ (0, $.jsx)(F, {
						label: J("settings:browserAdd.token"),
						type: "password",
						value: o,
						isReadOnly: !0,
						autoComplete: "new-password"
					}),
					/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						type: "button",
						onClick: () => {
							c.run("copy", async () => ma(JSON.stringify({
								peach_pairing: 1,
								base: window.location.origin,
								token: o
							})), () => t(J("settings:browserAdd.pairingCopied")));
						},
						...W(c.busy === "copy"),
						children: J("settings:browserAdd.copyPairing")
					}) }),
					/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:browserAdd.pairingHelp") })
				] }) : null
			]
		}), c.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: c.error }) : null] }), /* @__PURE__ */ (0, $.jsxs)(N, { children: [n.enabled ? /* @__PURE__ */ (0, $.jsx)(A, {
			variant: "secondary",
			type: "button",
			disabled: !!c.busy,
			onClick: () => l("disable"),
			children: J("settings:javBrowser.disable")
		}) : null, /* @__PURE__ */ (0, $.jsx)(A, {
			type: "button",
			disabled: !n.available || !d || !!c.busy,
			onClick: () => l(n.enabled ? "rotate" : "enable"),
			...W(c.busy === "enable" || c.busy === "rotate"),
			children: n.enabled ? J("settings:javBrowser.updateChannelToken") : J("settings:javBrowser.enable")
		})] })]
	});
}
// src/react/settings/field-validation.ts
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var rl = "input:not([type=\"hidden\"]), textarea, button[aria-haspopup=\"listbox\"]";
function il() {
========
var nl = "input:not([type=\"hidden\"]), textarea, button[aria-haspopup=\"listbox\"]";
function rl() {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var rl = "input:not([type=\"hidden\"]), textarea, button[aria-haspopup=\"listbox\"]";
function il() {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [e, t] = (0, Z.useState)({});
	return {
		errors: e,
		clear() {
			t({});
		},
		update(e, n) {
			t((t) => t[e] === n ? t : {
				...t,
				[e]: n
			});
		},
		check(e, n) {
			t(n);
			let r = Object.keys(n).filter((e) => n[e]);
			return !r.length || (requestAnimationFrame(() => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				let t = [...e?.querySelectorAll("[data-settings-field]") ?? []].filter((e) => r.includes(e.dataset.settingsField ?? "")).map((e) => e.querySelector(rl)).filter((e) => !(!e || e.matches(":disabled")));
========
				let t = [...e?.querySelectorAll("[data-settings-field]") ?? []].filter((e) => r.includes(e.dataset.settingsField ?? "")).map((e) => e.querySelector(nl)).filter((e) => !(!e || e.matches(":disabled")));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				let t = [...e?.querySelectorAll("[data-settings-field]") ?? []].filter((e) => r.includes(e.dataset.settingsField ?? "")).map((e) => e.querySelector(rl)).filter((e) => !(!e || e.matches(":disabled")));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				t[0]?.focus();
				let n = t.map((e) => e.closest("[data-input-size]>div") ?? e).filter((e) => getComputedStyle(e).animationName === "field-shake");
				for (let e of n) e.style.animationName = "none";
				n[0]?.offsetWidth;
				for (let e of n) e.style.removeProperty("animation-name");
			}), !1);
		}
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var al = (e) => e.trim().replace(/\/+$/, "");
function ol(e) {
	let t = al(e);
========
var il = (e) => e.trim().replace(/\/+$/, "");
function al(e) {
	let t = il(e);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var al = (e) => e.trim().replace(/\/+$/, "");
function ol(e) {
	let t = al(e);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (!t) return "";
	let n = t.includes("://") ? t : `http://${t}`, r = Array.from(t).some((e) => e.charCodeAt(0) < 32);
	if (!/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(n) || r) return "errors.downloads.addressFormat";
	try {
		let e = new URL(n);
		if (!e.hostname) return "errors.downloads.addressFormat";
		if (e.port === "0" || /:$/.test(t)) return "errors.downloads.addressPortInvalid";
	} catch {
		return "errors.downloads.addressPortInvalidIpv6";
	}
	return "";
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function sl(e) {
	return "/" + e.trim().replaceAll("\\", "/").split("/").filter(Boolean).join("/");
}
function cl(e) {
	if (!e.trim()) return !1;
	let t = sl(e);
	return t === "/" || t.split("/").some((e) => e === "." || e === "..");
}
// src/react/settings/local-download-settings.tsx
var ll = "/api/configuration/downloads/qbittorrent/check", ul = (e) => {
	let t = ol(e);
	return t ? q(t, "", { label: "qBittorrent" }) : "";
}, dl = (e) => cl(e) ? q("errors.downloads.localTargetInvalid", "") : "", fl = (e) => (e.problems ?? []).map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
}).filter((e) => e.includes("qBittorrent")), pl = (e) => e.problems.map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
});
function ml({ state: e, settle: t, receipt: n }) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	let { checked: r, checkFailed: i } = ga(), a = J("settings:connectionCheck.action", { service: "qBittorrent" }), o = e.qbittorrent ?? {
========
function ol(e) {
	return "/" + e.trim().replaceAll("\\", "/").split("/").filter(Boolean).join("/");
}
function sl(e) {
	if (!e.trim()) return !1;
	let t = ol(e);
	return t === "/" || t.split("/").some((e) => e === "." || e === "..");
}
// src/react/settings/local-download-settings.tsx
var cl = "/api/configuration/downloads/qbittorrent/check", ll = (e) => {
	let t = al(e);
	return t ? q(t, "", { label: "qBittorrent" }) : "";
}, ul = (e) => sl(e) ? q("errors.downloads.localTargetInvalid", "") : "", dl = (e) => (e.problems ?? []).map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
}).filter((e) => e.includes("qBittorrent")), fl = (e) => e.problems.map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
});
function pl({ state: e, settle: t, receipt: n }) {
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let { checked: r, checkFailed: i } = ma(), a = J("settings:connectionCheck.action", { service: "qBittorrent" }), o = e.qbittorrent ?? {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		address: "",
		save_path: "",
		media_root: "",
		username: "",
		password_set: !1
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, s = e.local_roots ?? [], [c, l] = (0, Z.useState)(o.address), [u, d] = (0, Z.useState)(o.save_path), f = (0, Z.useRef)(0), [p, m] = (0, Z.useState)(o.media_root), [h, g] = (0, Z.useState)(o.username), [_, v] = (0, Z.useState)(""), [y, b] = (0, Z.useState)(!1), [x, S] = (0, Z.useState)(null), [C, w] = (0, Z.useState)(""), T = Y(), E = il(), { errors: D } = E, O = (0, Z.useId)();
========
	}, s = e.local_roots ?? [], [c, l] = (0, Z.useState)(o.address), [u, d] = (0, Z.useState)(o.save_path), f = (0, Z.useRef)(0), [p, m] = (0, Z.useState)(o.media_root), [h, g] = (0, Z.useState)(o.username), [_, v] = (0, Z.useState)(""), [y, b] = (0, Z.useState)(!1), [x, S] = (0, Z.useState)(null), [C, w] = (0, Z.useState)(""), T = Y(), E = rl(), { errors: D } = E, O = (0, Z.useId)();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}, s = e.local_roots ?? [], [c, l] = (0, Z.useState)(o.address), [u, d] = (0, Z.useState)(o.save_path), f = (0, Z.useRef)(0), [p, m] = (0, Z.useState)(o.media_root), [h, g] = (0, Z.useState)(o.username), [_, v] = (0, Z.useState)(""), [y, b] = (0, Z.useState)(!1), [x, S] = (0, Z.useState)(null), [C, w] = (0, Z.useState)(""), T = Y(), E = il(), { errors: D } = E, O = (0, Z.useId)();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	(0, Z.useEffect)(() => {
		l(o.address), f.current++, d(o.save_path), m(o.media_root), g(o.username);
	}, [
		o.address,
		o.save_path,
		o.media_root,
		o.username
	]);
	let k = {
		...e.config,
		qbittorrent_address: c,
		qbittorrent_save_path: u,
		qbittorrent_media_root: p,
		qbittorrent_username: h,
		qbittorrent_password: _,
		clear_qbittorrent_password: y
	}, ee = (e, t) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let n = !!al(c), r = !t && !n && (!!o.address || y), i = {
			address: !r && !n ? q("labels.downloadsQbittorrent.addressMissing", "") : ul(c),
			savePath: dl(u),
========
		let n = !!il(c), r = !t && !n && (!!o.address || y), i = {
			address: !r && !n ? q("labels.downloadsQbittorrent.addressMissing", "") : ll(c),
			savePath: ul(u),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		let n = !!al(c), r = !t && !n && (!!o.address || y), i = {
			address: !r && !n ? q("labels.downloadsQbittorrent.addressMissing", "") : ul(c),
			savePath: dl(u),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			mediaRoot: !r && !p ? q("labels.downloadsQbittorrent.mediaRootMissing", "") : p && !s.some((e) => e.root.toLowerCase() === p.toLowerCase()) ? q("errors.downloads.notLocalRoot", "", {
				root: p,
				known: s.map((e) => e.root)
			}) : ""
		};
		return w(""), E.check(e, i) ? !0 : (S(null), !1);
	}, te = (e) => {
		let t = e.currentTarget.form;
		if (!ee(t, !0)) return;
		let n = f.current;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		T.run("check", (e) => U(ll, k, "POST", e), (e) => {
			S(e), n === f.current && !u.trim() && e.save_path && d(e.save_path), w(""), e.ok ? r(J("settings:connectionCheck.passed", { service: "qBittorrent" })) : i(a, pl(e)[0] || J("settings:connectionCheck.details"));
========
		T.run("check", (e) => U(cl, k, "POST", e), (e) => {
			S(e), n === f.current && !u.trim() && e.save_path && d(e.save_path), w(""), e.ok ? r(J("settings:connectionCheck.passed", { service: "qBittorrent" })) : i(a, fl(e)[0] || J("settings:connectionCheck.details"));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		T.run("check", (e) => U(ll, k, "POST", e), (e) => {
			S(e), n === f.current && !u.trim() && e.save_path && d(e.save_path), w(""), e.ok ? r(J("settings:connectionCheck.passed", { service: "qBittorrent" })) : i(a, pl(e)[0] || J("settings:connectionCheck.details"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		}, (e) => {
			let t = K(e);
			w(t), i(a, t);
		});
	}, ne = (e) => {
		e.preventDefault(), ee(e.currentTarget, !1) && T.run("save", (e) => U("/api/configuration/downloads", k, "POST", e), (e) => {
			let { report: r, qbittorrent_report: i, ...a } = e;
			t(a), v(""), b(!1), S(i || null), w(""), n(J("settings:localDownload.saved"));
		}, (e) => w(K(e)));
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, re = fl(e);
========
	}, re = dl(e);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}, re = fl(e);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:localDownload.title"),
		onSubmit: ne,
		children: [
			re.length ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: J("settings:localDownload.needsAttention"),
				children: re.join("\n")
			}) }) : null,
			/* @__PURE__ */ (0, $.jsxs)(B, { children: [
				/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:localDownload.help") }),
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:localDownload.address"),
					placeholder: J("settings:localDownload.addressPlaceholder"),
					autoComplete: "off",
					maxLength: 200,
					value: c,
					isDisabled: !e.available,
					"data-settings-field": "address",
					validationBehavior: "aria",
					isInvalid: !!D.address,
					hint: D.address,
					onBlur: () => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						c.trim() && E.update("address", ul(c));
========
						c.trim() && E.update("address", ll(c));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						c.trim() && E.update("address", ul(c));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					},
					onChange: (e) => {
						l(e), E.update("address");
					}
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:localDownload.username"),
					autoComplete: "username",
					maxLength: 200,
					value: h,
					isDisabled: !e.available,
					onChange: g
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:localDownload.password"),
					type: "password",
					autoComplete: "current-password",
					maxLength: 400,
					placeholder: o.password_set ? J("settings:shared.savedLeaveBlank") : J("settings:localDownload.passwordPlaceholder"),
					value: _,
					isDisabled: !e.available,
					onChange: v
				}),
				o.password_set ? /* @__PURE__ */ (0, $.jsx)(dt, {
					isSelected: y,
					isDisabled: !e.available,
					onChange: b,
					children: J("settings:localDownload.clearPassword")
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:localDownload.savePath"),
					placeholder: J("settings:localDownload.savePathPlaceholder"),
					autoComplete: "off",
					maxLength: 500,
					value: u,
					isDisabled: !e.available,
					"data-settings-field": "savePath",
					validationBehavior: "aria",
					isInvalid: !!D.savePath,
					hint: D.savePath || J("settings:localDownload.savePathHint"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					onBlur: () => E.update("savePath", dl(u)),
========
					onBlur: () => E.update("savePath", ul(u)),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					onBlur: () => E.update("savePath", dl(u)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					onChange: (e) => {
						f.current++, d(e), E.update("savePath");
					}
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Rt, { children: J("settings:localDownload.mediaRoot") }),
						s.length ? /* @__PURE__ */ (0, $.jsx)(kn, {
							"aria-label": J("settings:localDownload.mediaRoot"),
							selectedKey: p || null,
							"aria-describedby": D.mediaRoot ? O : void 0,
							"data-settings-field": "mediaRoot",
							validationBehavior: "aria",
							isInvalid: !!D.mediaRoot,
							isDisabled: !e.available,
							placeholder: J("settings:localDownload.mediaRootPlaceholder"),
							onSelectionChange: (e) => {
								m(e === null ? "" : String(e)), E.update("mediaRoot");
							},
							children: s.map((e) => /* @__PURE__ */ (0, $.jsxs)(jn, {
								id: e.root,
								glyph: "folder-open",
								textValue: J("shell:format.withNote", {
									text: e.label,
									note: e.root
								}),
								children: [
									e.label,
									" · ",
									e.root
								]
							}, e.root))
						}) : D.mediaRoot ? /* @__PURE__ */ (0, $.jsx)(j, { children: J("settings:localDownload.noLocalRoots", { section: J("navigation:configurationSections.library") }) }) : /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:localDownload.noLocalRoots", { section: J("navigation:configurationSections.library") }) }),
						D.mediaRoot && s.length ? /* @__PURE__ */ (0, $.jsx)(Lt, {
							id: O,
							role: "alert",
							children: D.mediaRoot
						}) : null,
						/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:localDownload.mediaRootHelp") })
					]
				}),
				C ? /* @__PURE__ */ (0, $.jsx)(j, { children: C }) : null
			] }),
			x ? /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, $.jsx)("h4", {
						className: "text-body-medium text-text-primary",
						"data-copy-key": "settings.connectionCheck.results",
						children: J("settings:connectionCheck.results")
					}),
					/* @__PURE__ */ (0, $.jsxs)(It, { children: [
						/* @__PURE__ */ (0, $.jsx)(M, {
							term: J("settings:localDownload.version"),
							children: x.version || J("settings:shared.notFound")
						}),
						/* @__PURE__ */ (0, $.jsx)(M, {
							term: "WebAPI",
							children: x.webapi_version || J("settings:shared.notFound")
						}),
						/* @__PURE__ */ (0, $.jsx)(M, {
							term: J("settings:localDownload.savePath"),
							children: x.save_path || J("settings:shared.notSet")
						}),
						/* @__PURE__ */ (0, $.jsx)(M, {
							term: J("settings:localDownload.mediaRoot"),
							children: x.media_root || J("settings:shared.notSet")
						})
					] }),
					x.problems.length ? /* @__PURE__ */ (0, $.jsx)(I, {
						tone: "error",
						title: J("settings:localDownload.checkFailed"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: pl(x).join("\n")
========
						children: fl(x).join("\n")
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: pl(x).join("\n")
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(N, {
				status: e.available ? void 0 : J("settings:cloudDownload.primaryOnly"),
				children: [/* @__PURE__ */ (0, $.jsx)(A, {
					type: "button",
					variant: "secondary",
					disabled: !e.available || T.busy === "save",
					...W(T.busy === "check"),
					leadingIcon: T.busy === "check" ? Ge : void 0,
					onClick: te,
					children: J("settings:cloudDownload.testConnection")
				}), /* @__PURE__ */ (0, $.jsx)(A, {
					type: "submit",
					disabled: !e.available || T.busy === "check",
					...W(T.busy === "save"),
					leadingIcon: T.busy === "save" ? Ge : void 0,
					children: J("settings:shared.saveSettings")
				})]
			})
		]
	});
}
// src/react/settings/download-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var hl = "/api/configuration/downloads", gl = "/api/configuration/downloads/check", _l = "/api/configuration/downloads/folder", vl = "/api/configuration/downloads/pikpak/login", yl = "/api/configuration/downloads/pikpak/logout", bl = "/api/configuration/downloads/pikpak/browser-login", xl = 2e3, Sl = 9e5, Cl = _i("pikpak"), wl = (e) => (e.problems ?? []).map((t, n) => {
========
var hl = "/api/configuration/downloads", gl = "/api/configuration/downloads/check", _l = "/api/configuration/downloads/folder", vl = "/api/configuration/downloads/pikpak/login", yl = "/api/configuration/downloads/pikpak/logout", bl = "/api/configuration/downloads/pikpak/browser-login", xl = 2e3, Sl = 9e5, Cl = mi("pikpak"), wl = (e) => (e.problems ?? []).map((t, n) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
}), Tl = (e) => e.missing.map((t, n) => q(e.missing_codes?.[n] ?? "", t));
function El({ initial: e, receipt: t, active: n, issues: r }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, e ? /* @__PURE__ */ (0, $.jsx)(Dl, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var ml = "/api/configuration/downloads", hl = "/api/configuration/downloads/check", gl = "/api/configuration/downloads/folder", _l = "/api/configuration/downloads/pikpak/login", vl = "/api/configuration/downloads/pikpak/logout", yl = "/api/configuration/downloads/pikpak/browser-login", bl = 2e3, xl = 9e5, Sl = mi("pikpak"), Cl = (e) => (e.problems ?? []).map((t, n) => {
	let r = e.problem_codes?.[n];
	return r?.code ? q(r.code, t, r.params) : t;
}), wl = (e) => e.missing.map((t, n) => q(e.missing_codes?.[n] ?? "", t));
function Tl({ initial: e, receipt: t, active: n, issues: r }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, e ? /* @__PURE__ */ (0, $.jsx)(El, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		initial: e,
		receipt: t,
		active: n
	}) : null] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Dl({ initial: e, receipt: t, active: n = !0 }) {
========
function El({ initial: e, receipt: t, active: n = !0 }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Dl({ initial: e, receipt: t, active: n = !0 }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)("");
	(0, Z.useEffect)(() => {
		i((t) => ({
			...t,
			media_sources: e.media_sources,
			pikpak_roots: e.pikpak_roots
		}));
	}, [e.media_sources, e.pikpak_roots]);
	let s = r.media_sources ?? [], c = s.includes("pikpak"), l = s.some((e) => Ze.includes(e)), u = c && (r.pikpak.logged_in || !!a.trim());
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
		c && {
			id: "downloads-pikpak",
			label: J("settings:pikpakAccount.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Nl, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
	return /* @__PURE__ */ (0, $.jsx)(Yc, { entries: [
		c && {
			id: "downloads-pikpak",
			label: J("settings:pikpakAccount.title"),
			content: /* @__PURE__ */ (0, $.jsx)(Ml, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				state: r,
				settle: i,
				receipt: t,
				username: a,
				setUsername: o
			})
		},
		l && {
			id: "downloads-cloud",
			label: J("settings:cloudDownload.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Ol, {
========
			content: /* @__PURE__ */ (0, $.jsx)(Dl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			content: /* @__PURE__ */ (0, $.jsx)(Ol, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				state: r,
				settle: i,
				receipt: t,
				pikpakAccount: u,
				active: n
			})
		},
		{
			id: "downloads-local",
			label: J("settings:localDownload.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(ml, {
========
			content: /* @__PURE__ */ (0, $.jsx)(pl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			content: /* @__PURE__ */ (0, $.jsx)(ml, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				state: r,
				settle: i,
				receipt: t
			})
		},
		{
			id: "downloads-browser",
			label: J("settings:javBrowser.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(tl, {
========
			content: /* @__PURE__ */ (0, $.jsx)(el, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			content: /* @__PURE__ */ (0, $.jsx)(tl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				receipt: t,
				refreshKey: JSON.stringify([
					r.media_sources,
					r.config,
					r.token_set,
					r.pikpak.logged_in,
					r.qbittorrent,
					r.local_roots
				])
			})
		}
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ol({ state: e, settle: t, receipt: n, pikpakAccount: r, active: i }) {
	let { checked: a, checkFailed: o } = ga(), s = J("settings:connectionCheck.action", { service: "CloudDrive2" }), [c, l] = (0, Z.useState)(e.config), [u, d] = (0, Z.useState)(""), [f, p] = (0, Z.useState)(String(e.config.wait_hours)), [m, h] = (0, Z.useState)(null), [g, _] = (0, Z.useState)(""), [v, y] = (0, Z.useState)(jl), [b, x] = (0, Z.useState)(""), S = Y(), C = il(), { errors: w } = C, T = (0, Z.useRef)(!1), E = e.media_sources ?? [], D = E.includes("115"), O = E.includes("pikpak"), k = (e) => c.targets[e] ?? "", ee = (e, t) => l({
========
function Dl({ state: e, settle: t, receipt: n, pikpakAccount: r, active: i }) {
	let { checked: a, checkFailed: o } = ma(), s = J("settings:connectionCheck.action", { service: "CloudDrive2" }), [c, l] = (0, Z.useState)(e.config), [u, d] = (0, Z.useState)(""), [f, p] = (0, Z.useState)(String(e.config.wait_hours)), [m, h] = (0, Z.useState)(null), [g, _] = (0, Z.useState)(""), [v, y] = (0, Z.useState)(Al), [b, x] = (0, Z.useState)(""), S = Y(), C = rl(), { errors: w } = C, T = (0, Z.useRef)(!1), E = e.media_sources ?? [], D = E.includes("115"), O = E.includes("pikpak"), k = (e) => c.targets[e] ?? "", ee = (e, t) => l({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ol({ state: e, settle: t, receipt: n, pikpakAccount: r, active: i }) {
	let { checked: a, checkFailed: o } = ma(), s = J("settings:connectionCheck.action", { service: "CloudDrive2" }), [c, l] = (0, Z.useState)(e.config), [u, d] = (0, Z.useState)(""), [f, p] = (0, Z.useState)(String(e.config.wait_hours)), [m, h] = (0, Z.useState)(null), [g, _] = (0, Z.useState)(""), [v, y] = (0, Z.useState)(jl), [b, x] = (0, Z.useState)(""), S = Y(), C = il(), { errors: w } = C, T = (0, Z.useRef)(!1), E = e.media_sources ?? [], D = E.includes("115"), O = E.includes("pikpak"), k = (e) => c.targets[e] ?? "", ee = (e, t) => l({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...c,
		targets: {
			...c.targets,
			[e]: t
		}
	}), te = D && !(!v.target || v.target.exists || k("115") !== v.target.path), ne = (e, t, n = "") => {
		let r = t.target ? e.suggested_target : null, i = !!(r && n && r.path === n), a = t.root ? e.suggested_pikpak_root : "";
		l((n) => ({
			...n,
			clouddrive_address: t.address && e.address ? e.address : n.clouddrive_address,
			targets: r && !i ? {
				...n.targets,
				115: r.path
			} : n.targets,
			pikpak_root: a || n.pikpak_root
		})), h(e), _(t.address ? e.address : ""), y({
			target: r,
			root: a,
			saved: i
		}), x("");
	}, re = (e) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let t = ol(e);
		return t ? q(t, "", { label: "CloudDrive2" }) : "";
	}, ie = (e) => cl(e) ? q("errors.downloads.targetIsRoot", "") : "", ae = () => f.trim() ? /^[+-]?\d+$/.test(f.trim()) ? Number(f) < 1 || Number(f) > e.max_wait_hours ? q("errors.downloads.waitHoursOutOfRange", "", { max: e.max_wait_hours }) : "" : q("errors.downloads.waitHoursNotNumber", "") : "";
========
		let t = al(e);
		return t ? q(t, "", { label: "CloudDrive2" }) : "";
	}, ie = (e) => sl(e) ? q("errors.downloads.targetIsRoot", "") : "", ae = () => f.trim() ? /^[+-]?\d+$/.test(f.trim()) ? Number(f) < 1 || Number(f) > e.max_wait_hours ? q("errors.downloads.waitHoursOutOfRange", "", { max: e.max_wait_hours }) : "" : q("errors.downloads.waitHoursNotNumber", "") : "";
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		let t = ol(e);
		return t ? q(t, "", { label: "CloudDrive2" }) : "";
	}, ie = (e) => cl(e) ? q("errors.downloads.targetIsRoot", "") : "", ae = () => f.trim() ? /^[+-]?\d+$/.test(f.trim()) ? Number(f) < 1 || Number(f) > e.max_wait_hours ? q("errors.downloads.waitHoursOutOfRange", "", { max: e.max_wait_hours }) : "" : q("errors.downloads.waitHoursNotNumber", "") : "";
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return (0, Z.useEffect)(() => {
		if (!i || T.current || (T.current = !0, !e.available || !e.config.clouddrive_address || !e.token_set)) return;
		let t = {
			address: !1,
			target: !e.config.targets[115],
			root: !e.config.pikpak_root
		};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		S.run("auto", (e) => H(gl, e), (e) => ne(e, t), (e) => x(K(e)));
========
		S.run("auto", (e) => H(hl, e), (e) => ne(e, t), (e) => x(K(e)));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		S.run("auto", (e) => H(gl, e), (e) => ne(e, t), (e) => x(K(e)));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}, [i]), /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "download",
		title: J("settings:cloudDownload.title"),
		onSubmit: (e) => {
			if (e.preventDefault(), x(""), !C.check(e.currentTarget, {
				address: re(c.clouddrive_address),
				target115: D ? ie(k("115")) || (te ? J("settings:cloudDownload.createOrPick") : "") : "",
				targetPikPak: O ? ie(k("pikpak")) : "",
				hours: ae()
			})) return;
			let i = !k("115").trim(), a = {
				...c,
				wait_hours: f.trim(),
				token: u,
				pikpak_account: r
			};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			S.run("save", (e) => U(hl, a, "POST", e), (e) => {
========
			S.run("save", (e) => U(ml, a, "POST", e), (e) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			S.run("save", (e) => U(hl, a, "POST", e), (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				let { report: r, ...a } = e;
				t(a), l(a.config), p(String(a.config.wait_hours)), d(""), r ? ne(r, {
					address: !a.config.clouddrive_address,
					target: i,
					root: !a.config.pikpak_root
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				}, a.config.targets[115] ?? "") : (h(null), _(""), y(jl), x("")), n(J("settings:shared.settingsSaved"));
========
				}, a.config.targets[115] ?? "") : (h(null), _(""), y(Al), x("")), n(J("settings:shared.settingsSaved"));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				}, a.config.targets[115] ?? "") : (h(null), _(""), y(jl), x("")), n(J("settings:shared.settingsSaved"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}, (e) => x(K(e)));
		},
		children: [
			e.problems?.length ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: J("settings:cloudDownload.needsAttention"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: wl(e).join("\n")
========
				children: Cl(e).join("\n")
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				children: wl(e).join("\n")
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}) }) : null,
			/* @__PURE__ */ (0, $.jsxs)(B, { children: [
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:cloudDownload.cloudDriveUrl"),
					placeholder: J("settings:cloudDownload.addressPlaceholder"),
					autoComplete: "off",
					maxLength: 200,
					"data-settings-field": "address",
					validationBehavior: "aria",
					isInvalid: !!w.address,
					hint: w.address || J("settings:cloudDownload.cloudDriveUrlHelp"),
					value: c.clouddrive_address,
					isDisabled: !e.available,
					onBlur: () => C.update("address", re(c.clouddrive_address)),
					onChange: (e) => {
						l({
							...c,
							clouddrive_address: e
						}), C.update("address");
					}
				}),
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:cloudDownload.apiToken"),
					type: "password",
					autoComplete: "off",
					maxLength: 400,
					placeholder: e.token_set ? J("settings:shared.savedLeaveBlank") : J("settings:cloudDownload.tokenPlaceholder"),
					"data-settings-field": "token",
					validationBehavior: "aria",
					isInvalid: !!w.token,
					hint: w.token || J("settings:cloudDownload.apiTokenHelp"),
					value: u,
					isDisabled: !e.available,
					onChange: (e) => {
						d(e), C.update("token");
					}
				}),
				D ? /* @__PURE__ */ (0, $.jsx)(F, {
					label: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.target115")
					}),
					placeholder: J("settings:cloudDownload.targetPlaceholder"),
					autoComplete: "off",
					maxLength: 300,
					"data-settings-field": "target115",
					validationBehavior: "aria",
					isInvalid: !!(w.target115 || te),
					hint: w.target115 || J(te ? "settings:cloudDownload.directoryMissing" : "settings:cloudDownload.target115Help"),
					onBlur: () => C.update("target115", ie(k("115"))),
					value: k("115"),
					isDisabled: !e.available,
					onChange: (e) => {
						ee("115", e), C.update("target115");
					}
				}) : null,
				O ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
					label: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "pikpak",
						label: J("settings:cloudDownload.targetPikpak")
					}),
					placeholder: J("settings:cloudDownload.pikpakPathPlaceholder"),
					autoComplete: "off",
					maxLength: 300,
					"data-settings-field": "targetPikPak",
					validationBehavior: "aria",
					isInvalid: !!w.targetPikPak,
					hint: w.targetPikPak || J("settings:cloudDownload.targetPikpakHelp"),
					onBlur: () => C.update("targetPikPak", ie(k("pikpak"))),
					value: k("pikpak"),
					isDisabled: !e.available,
					onChange: (e) => {
						ee("pikpak", e), C.update("targetPikPak");
					}
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(Rt, { children: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "pikpak",
						label: J("settings:cloudDownload.pikpakRootDirectory")
					}) }), e.pikpak_roots.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(kn, {
						"aria-label": J("settings:cloudDownload.pikpakRootDirectory"),
						selectedKey: c.pikpak_root || null,
						isDisabled: !e.available || !r,
						placeholder: J("settings:cloudDownload.rootPlaceholder"),
						onSelectionChange: (e) => l({
							...c,
							pikpak_root: e === null ? "" : String(e)
						}),
						children: e.pikpak_roots.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
							id: e,
							glyph: "folder-open",
							children: e
						}, e))
					}), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudDownload.pikpakRootDirectoryHelp") })] }) : /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudDownload.addPikpakMount") })]
				})] }) : null,
				/* @__PURE__ */ (0, $.jsx)(F, {
					label: J("settings:cloudDownload.maxWait"),
					inputMode: "numeric",
					autoComplete: "off",
					"data-settings-field": "hours",
					validationBehavior: "aria",
					isInvalid: !!w.hours,
					hint: w.hours || J("settings:cloudDownload.waitHint", { max: e.max_wait_hours }),
					onBlur: () => C.update("hours", ae()),
					value: f,
					isDisabled: !e.available,
					onChange: (e) => {
						p(e), C.update("hours");
					}
				}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				/* @__PURE__ */ (0, $.jsx)(Al, {
========
				/* @__PURE__ */ (0, $.jsx)(kl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				/* @__PURE__ */ (0, $.jsx)(Al, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					values: c.edition_preferences ?? [],
					disabled: !e.available,
					onChange: (e) => l((t) => ({
						...t,
						edition_preferences: e
					}))
				})
			] }),
			S.busy === "auto" ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(Ke, {
					kind: "radar",
					label: J("settings:cloudDownload.checking")
				})
			}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			m ? /* @__PURE__ */ (0, $.jsx)(Ml, {
========
			m ? /* @__PURE__ */ (0, $.jsx)(jl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			m ? /* @__PURE__ */ (0, $.jsx)(Ml, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				report: m,
				detected: g,
				suggested: v,
				create: e.available ? (e) => {
					let t = {
						clouddrive_address: c.clouddrive_address,
						token: u,
						path: e,
						pikpak_root: c.pikpak_root,
						pikpak_account: r
					};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					S.run("folder", (e) => U(_l, t, "POST", e), (t) => {
========
					S.run("folder", (e) => U(gl, t, "POST", e), (t) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					S.run("folder", (e) => U(_l, t, "POST", e), (t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						h(t), y((t) => ({
							...t,
							target: {
								path: e,
								exists: !0
							}
						})), C.update("target115"), x(""), n(J("settings:cloudDownload.directoryCreated"));
					}, (e) => x(K(e)));
				} : void 0,
				creating: S.busy === "folder"
			}) : null,
			b || S.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: b || S.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(N, {
				status: e.available ? void 0 : J("settings:cloudDownload.primaryOnly"),
				children: [/* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					onClick: (t) => {
						if (x(""), !C.check(t.currentTarget.form, {
							address: re(c.clouddrive_address),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							token: al(c.clouddrive_address) && !e.token_set && !u.trim() ? q("errors.downloadsClouddrive.tokenMissing", "") : "",
========
							token: il(c.clouddrive_address) && !e.token_set && !u.trim() ? q("errors.downloadsClouddrive.tokenMissing", "") : "",
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
							token: al(c.clouddrive_address) && !e.token_set && !u.trim() ? q("errors.downloadsClouddrive.tokenMissing", "") : "",
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							target115: D ? ie(k("115")) : ""
						})) {
							h(null);
							return;
						}
						let n = {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							address: !al(c.clouddrive_address),
========
							address: !il(c.clouddrive_address),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
							address: !al(c.clouddrive_address),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							target: !k("115").trim(),
							root: !c.pikpak_root
						}, i = {
							clouddrive_address: c.clouddrive_address,
							token: u,
							target: k("115"),
							pikpak_root: c.pikpak_root,
							pikpak_account: r
						};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						S.run("check", (e) => U(gl, i, "POST", e), (e) => {
							ne(e, n), e.ok ? a(J("settings:connectionCheck.passed", { service: "CloudDrive2" })) : o(s, wl(e)[0] || J("settings:connectionCheck.details"));
========
						S.run("check", (e) => U(hl, i, "POST", e), (e) => {
							ne(e, n), e.ok ? a(J("settings:connectionCheck.passed", { service: "CloudDrive2" })) : o(s, Cl(e)[0] || J("settings:connectionCheck.details"));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						S.run("check", (e) => U(gl, i, "POST", e), (e) => {
							ne(e, n), e.ok ? a(J("settings:connectionCheck.passed", { service: "CloudDrive2" })) : o(s, wl(e)[0] || J("settings:connectionCheck.details"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						}, (e) => {
							let t = K(e);
							x(t), o(s, t);
						});
					},
					disabled: !e.available,
					...W(S.busy === "check"),
					children: J("settings:cloudDownload.testConnection")
				}), /* @__PURE__ */ (0, $.jsx)(A, {
					type: "submit",
					disabled: !e.available,
					...W(S.busy === "save"),
					children: J("settings:shared.saveSettings")
				})]
			})
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var kl = Object.keys(Et);
function Al({ values: e, disabled: t, onChange: n }) {
	let r = J("settings:cloudDownload.editionPreferences"), i = [...e, ...kl.filter((t) => !e.includes(t))], a = Object.fromEntries(kl.map((e) => [e, yr(e)])), o = {
		label: r,
		keys: i,
		defaults: kl,
========
var Ol = Object.keys(wt);
function kl({ values: e, disabled: t, onChange: n }) {
	let r = J("settings:cloudDownload.editionPreferences"), i = [...e, ...Ol.filter((t) => !e.includes(t))], a = Object.fromEntries(Ol.map((e) => [e, gr(e)])), o = {
		label: r,
		keys: i,
		defaults: Ol,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var kl = Object.keys(wt);
function Al({ values: e, disabled: t, onChange: n }) {
	let r = J("settings:cloudDownload.editionPreferences"), i = [...e, ...kl.filter((t) => !e.includes(t))], a = Object.fromEntries(kl.map((e) => [e, gr(e)])), o = {
		label: r,
		keys: i,
		defaults: kl,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		commit: n
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		role: "group",
		"aria-label": r,
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(Rt, { children: r }), /* @__PURE__ */ (0, $.jsx)(P, { children: J(e.length ? "settings:cloudDownload.editionPreferencesHelp" : "settings:cloudDownload.editionPreferencesDefault") })]
			}),
			/* @__PURE__ */ (0, $.jsx)(en, {
				order: o,
				labels: a,
				fixed: t ? i : [],
				reset: !1,
				render: (e) => /* @__PURE__ */ (0, $.jsx)("small", {
					className: `javedition ${Et[e]}`,
					children: a[e]
				})
			}),
			e.length ? /* @__PURE__ */ (0, $.jsx)(A, {
				type: "button",
				variant: "secondary",
				size: "small",
				className: "self-start",
				disabled: t,
				onClick: () => n([]),
				children: J("settings:cloudDownload.resetEditionPreferences")
			}) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var jl = {
========
var Al = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var jl = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	target: null,
	root: "",
	saved: !1
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ml({ report: e, detected: t, suggested: n, create: r, creating: i }) {
========
function jl({ report: e, detected: t, suggested: n, create: r, creating: i }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ml({ report: e, detected: t, suggested: n, create: r, creating: i }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let a = n.target, o = !!(t || a || n.root || e.permissions.length || e.folder || e.quota);
	return !o && !e.problems.length ? null : /* @__PURE__ */ (0, $.jsxs)(B, {
		divided: !0,
		children: [
			/* @__PURE__ */ (0, $.jsx)("h4", {
				className: "text-body-medium text-text-primary",
				"data-copy-key": "settings.connectionCheck.results",
				children: J("settings:connectionCheck.results")
			}),
			o ? /* @__PURE__ */ (0, $.jsxs)(It, { children: [
				t ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:cloudDownload.cloudDriveUrl"),
					children: J("settings:cloudDownload.detectedAddress", { address: t })
				}) : null,
				a?.exists ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.target115")
					}),
					children: n.saved ? J("settings:cloudDownload.filledSaved", { path: a.path }) : J("settings:cloudDownload.filledPending", { path: a.path })
				}) : null,
				a && !a.exists ? /* @__PURE__ */ (0, $.jsxs)(M, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.target115")
					}),
					children: [J("settings:cloudDownload.pathMissing", { path: a.path }), r ? /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						size: "small",
						onClick: () => r(a.path),
						...W(i),
						children: J("settings:cloudDownload.createDirectory")
					}) : null]
				}) : null,
				n.root ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "pikpak",
						label: J("settings:cloudDownload.pikpakRoot")
					}),
					children: J("settings:cloudDownload.filledPending", { path: n.root })
				}) : null,
				e.permissions.length ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:cloudDownload.offlinePermissions"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: e.missing.length ? Tl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(ft, {
========
					children: e.missing.length ? wl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(ft, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: e.missing.length ? Tl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(ft, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						variant: "caption",
						color: "yellow",
						children: J("settings:cloudDownload.missingPermission", { permission: e })
					}, e)) : /* @__PURE__ */ (0, $.jsx)(ft, {
						variant: "caption",
						color: "lime",
						children: J("settings:cloudDownload.permissionsComplete")
					})
				}) : null,
				e.folder ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:cloudDownload.targetDirectory"),
					children: e.folder.can_offline ? J("settings:cloudDownload.offlineSupported", { path: e.folder.path }) : J("settings:cloudDownload.offlineUnsupported", { path: e.folder.path })
				}) : null,
				e.quota ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: /* @__PURE__ */ (0, $.jsx)(Bn, {
						source: "115",
						label: J("settings:cloudDownload.quota115")
					}),
					children: J("settings:cloudDownload.quotaLeft", {
						count: e.quota.left,
						total: e.quota.total
					})
				}) : null
			] }) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			wl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(j, { children: e }, e))
		]
	});
}
function Nl({ state: e, settle: t, receipt: n, username: r, setUsername: i }) {
	let [a, o] = (0, Z.useState)(""), s = il(), [c, l] = (0, Z.useState)(!1), [u, d] = (0, Z.useState)(""), [f, p] = (0, Z.useState)(""), [m, h] = (0, Z.useState)(""), g = Y(), _ = e.pikpak, v = e.pikpak_browser, y = v.state === "waiting";
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
			Cl(e).map((e) => /* @__PURE__ */ (0, $.jsx)(j, { children: e }, e))
		]
	});
}
function Ml({ state: e, settle: t, receipt: n, username: r, setUsername: i }) {
	let [a, o] = (0, Z.useState)(""), s = rl(), [c, l] = (0, Z.useState)(!1), [u, d] = (0, Z.useState)(""), [f, p] = (0, Z.useState)(""), [m, h] = (0, Z.useState)(""), g = Y(), _ = e.pikpak, v = e.pikpak_browser, y = v.state === "waiting";
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	(0, Z.useEffect)(() => {
		if (!y) return;
		let e = new AbortController();
		return mi({
			signal: e.signal,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			everyMs: xl,
			limitMs: Sl,
			read: (e) => H(bl, e),
========
			everyMs: bl,
			limitMs: xl,
			read: (e) => H(yl, e),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			everyMs: xl,
			limitMs: Sl,
			read: (e) => H(bl, e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			apply: (e) => {
				t(e), e.pikpak_browser.state === "done" ? n(J("settings:pikpakAccount.signedInReceipt")) : e.pikpak_browser.state !== "waiting" && h(ti(e.pikpak_browser));
			},
			done: (e) => e.pikpak_browser.state !== "waiting",
			failed: (e) => p(K(e))
		}), () => e.abort();
	}, [y]);
	let b = () => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		h(""), g.run("browser", (e) => U(bl, {}, "POST", e), (e) => {
			t(e), p("");
		}, (e) => p(K(e)));
	}, x = () => {
		g.run("cancel", (e) => U(`${bl}/cancel`, {}, "POST", e), (e) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			t(e), p(""), h(ti(e.pikpak_browser));
========
		h(""), g.run("browser", (e) => U(yl, {}, "POST", e), (e) => {
			t(e), p("");
		}, (e) => p(K(e)));
	}, x = () => {
		g.run("cancel", (e) => U(`${yl}/cancel`, {}, "POST", e), (e) => {
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			t(e), p(""), h(Qr(e.pikpak_browser));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		}, (e) => p(K(e)));
	}, S = (e) => {
		if (e.preventDefault(), _.logged_in || (p(""), !s.check(e.currentTarget, {
			username: r.trim() ? "" : J("settings:pikpakAccount.accountRequired"),
			password: a ? "" : J("settings:pikpakAccount.passwordRequired")
		}))) return;
		let i = {
			username: r,
			password: a,
			remember: c
		};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		g.run("login", (e) => U(vl, i, "POST", e), (e) => {
			t(e.settings), p(""), e.ok ? (d(""), o(""), n(J("settings:pikpakAccount.signedInReceipt"))) : d(e.captcha_url ?? "");
		}, (e) => p(K(e)));
	}, C = () => {
		g.run("logout", (e) => U(yl, {}, "POST", e), (e) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
		g.run("login", (e) => U(_l, i, "POST", e), (e) => {
			t(e.settings), p(""), e.ok ? (d(""), o(""), n(J("settings:pikpakAccount.signedInReceipt"))) : d(e.captcha_url ?? "");
		}, (e) => p(K(e)));
	}, C = () => {
		g.run("logout", (e) => U(vl, {}, "POST", e), (e) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			t(e), p(""), n(J("settings:pikpakAccount.signedOutReceipt"));
		}, (e) => p(K(e)));
	}, w = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(F, {
			label: J("settings:shared.account"),
			placeholder: J("settings:pikpakAccount.usernamePlaceholder"),
			autoComplete: "username",
			maxLength: 200,
			"data-settings-field": "username",
			validationBehavior: "aria",
			isInvalid: !!s.errors.username,
			hint: s.errors.username,
			value: r,
			isDisabled: !e.available,
			onChange: (e) => {
				i(e), s.update("username");
			}
		}),
		/* @__PURE__ */ (0, $.jsx)(F, {
			label: J("settings:shared.password"),
			type: "password",
			autoComplete: "current-password",
			maxLength: 200,
			"data-settings-field": "password",
			validationBehavior: "aria",
			isInvalid: !!s.errors.password,
			hint: s.errors.password,
			value: a,
			isDisabled: !e.available,
			onChange: (e) => {
				o(e), s.update("password");
			}
		}),
		/* @__PURE__ */ (0, $.jsx)(dt, {
			isSelected: c,
			isDisabled: !e.available,
			onChange: l,
			children: J("settings:pikpakAccount.rememberPassword")
		}),
		u ? /* @__PURE__ */ (0, $.jsx)(I, {
			tone: "warning",
			title: J("settings:pikpakAccount.captchaTitle"),
			extra: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "pt-2",
				children: /* @__PURE__ */ (0, $.jsx)(Mt, {
					href: u,
					children: J("settings:pikpakAccount.openCaptcha")
				})
			}),
			children: J("settings:pikpakAccount.captchaHelp")
		}) : null
	] }), T = /* @__PURE__ */ (0, $.jsx)(A, {
		type: "submit",
		variant: "primary",
		disabled: !e.available || y,
		...W(g.busy === "login"),
		children: J("settings:shared.signIn")
	}), E = v.state === "timeout" || v.state === "failed";
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "pikpak",
		title: J("settings:pikpakAccount.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		icon: /* @__PURE__ */ (0, $.jsx)(Cl, {}),
========
		icon: /* @__PURE__ */ (0, $.jsx)(Sl, {}),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		icon: /* @__PURE__ */ (0, $.jsx)(Cl, {}),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		onSubmit: S,
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: _.logged_in ? "success" : y ? "progress" : E ? "error" : "neutral",
			children: _.logged_in ? J("settings:pikpakAccount.signedIn") : J(y ? "settings:pikpakAccount.waiting" : E ? "settings:pikpakAccount.incomplete" : "settings:pikpakAccount.notSignedIn")
		}),
		children: [
			_.logged_in ? /* @__PURE__ */ (0, $.jsxs)(It, { children: [/* @__PURE__ */ (0, $.jsx)(M, {
				term: J("settings:shared.account"),
				children: _.username || J("settings:pikpakAccount.signedIn")
			}), _.method === "browser" ? /* @__PURE__ */ (0, $.jsx)(M, {
				term: J("settings:pikpakAccount.method"),
				children: J("settings:pikpakAccount.browserMethod")
			}) : /* @__PURE__ */ (0, $.jsx)(M, {
				term: J("settings:shared.password"),
				children: _.remember ? J("settings:pikpakAccount.passwordSaved") : J("settings:pikpakAccount.passwordNotSaved")
			})] }) : /* @__PURE__ */ (0, $.jsxs)(B, { children: [m ? E ? /* @__PURE__ */ (0, $.jsx)(j, { children: m }) : /* @__PURE__ */ (0, $.jsx)(P, {
				role: "status",
				children: m
			}) : null, w] }),
			f || g.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: f || g.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(N, {
				status: !_.logged_in && y ? /* @__PURE__ */ (0, $.jsx)(Ke, {
					kind: "clock",
					label: ti(v) || J("settings:pikpakAccount.waitingBrowser")
				}) : null,
				children: _.logged_in ? /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					onClick: C,
					disabled: !e.available,
					...W(g.busy === "logout"),
					children: J("settings:shared.signOut")
				}) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [v.available ? y ? /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					type: "button",
					onClick: x,
					...W(g.busy === "cancel"),
					children: J("settings:shared.cancel")
				}) : /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					type: "button",
					onClick: b,
					disabled: !e.available,
					...W(g.busy === "browser"),
					children: J("settings:pikpakAccount.browserSignIn")
				}) : null, T] })
			})
		]
	});
}
// src/react/settings/general-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var Pl = "/api/configuration/startup";
function Fl({ active: e, initial: t, receipt: n }) {
	let r = X({
		queryKey: ["configuration", "startup"],
		queryFn: ({ signal: e }) => H(Pl, e),
		enabled: e,
		initialData: t
	});
	return r.data ? /* @__PURE__ */ (0, $.jsx)(Il, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var Nl = "/api/configuration/startup";
function Pl({ active: e, initial: t, receipt: n }) {
	let r = X({
		queryKey: ["configuration", "startup"],
		queryFn: ({ signal: e }) => H(Nl, e),
		enabled: e,
		initialData: t
	});
	return r.data ? /* @__PURE__ */ (0, $.jsx)(Fl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		startup: r.data,
		receipt: n
	}) : e ? /* @__PURE__ */ (0, $.jsx)(R, {
		guide: "startup",
		title: J("settings:startup.title"),
		children: r.isError ? /* @__PURE__ */ (0, $.jsx)(I, {
			tone: "error",
			action: /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				size: "small",
				...W(r.isFetching),
				onClick: () => void r.refetch(),
				children: J("settings:shared.reload")
			}),
			children: K(r.error)
		}) : /* @__PURE__ */ (0, $.jsx)("div", {
			role: "status",
			"aria-busy": "true",
			className: "px-4 py-3",
			children: /* @__PURE__ */ (0, $.jsx)("span", { className: "block h-4 w-36 rounded-md bg-background-tertiary-default" })
		})
	}) : null;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Il({ startup: e, receipt: t }) {
========
function Fl({ startup: e, receipt: t }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Il({ startup: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [n, r] = (0, Z.useState)(e.enabled), [i, a] = (0, Z.useState)(e.silent), [o, s] = (0, Z.useState)(e.desktop), c = Y(), l = e.available && !e.desktop_message, u = G(e, "desktop_message"), d = G(e, "message");
	return e.available ? /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "startup",
		title: J("settings:startup.title"),
		onSubmit: (r) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			r.preventDefault(), e.available && c.run("save", (e) => U(Pl, {
========
			r.preventDefault(), e.available && c.run("save", (e) => U(Nl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			r.preventDefault(), e.available && c.run("save", (e) => U(Pl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				enabled: n,
				silent: i,
				desktop: o
			}, "POST", e), () => t(J("settings:shared.settingsSaved")));
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [
				/* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:startup.launchAtStartup"),
					description: J("settings:startup.launchAtStartupHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:startup.launchAtStartup"),
						isSelected: n,
						isDisabled: !e.available,
						onChange: r
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:startup.trayOnly"),
					description: J("settings:startup.trayOnlyHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:startup.trayOnly"),
						isSelected: i,
						isDisabled: !e.available || !n,
						onChange: a
					})
				}),
				e.desktop_message_code === "labels.desktopStartup.noDesktop" ? null : /* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:startup.desktopShortcut"),
					description: u || void 0,
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:startup.desktopShortcut"),
						isSelected: o,
						isDisabled: !l,
						onChange: s
					})
				})
			] }),
			d || c.error ? /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [d ? /* @__PURE__ */ (0, $.jsx)(P, { children: d }) : null, c.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: c.error }) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				disabled: !e.available,
				...W(c.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	}) : /* @__PURE__ */ (0, $.jsx)(R, {
		guide: "startup",
		title: J("settings:startup.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: d }) })
	});
}
// src/react/settings/ledger-backup-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Ll = "/api/configuration/ledger-backups", Rl = 1500, zl = 36e5, Bl = (e) => (/* @__PURE__ */ new Date(e.modified_at * 1e3)).toLocaleString(Yr);
function Vl(e) {
	return [e.source === "manual" ? J("settings:databaseBackups.manual") : J("settings:databaseBackups.automatic", { purpose: q(`ledgerBackup.purpose.${e.purpose_code}`, e.purpose) }), kr(e.bytes)].join(" · ");
}
function Hl({ job: e, task: t, label: n }) {
========
var Il = "/api/configuration/ledger-backups", Ll = 1500, Rl = 36e5, zl = (e) => (/* @__PURE__ */ new Date(e.modified_at * 1e3)).toLocaleString(Kr);
function Bl(e) {
	return [e.source === "manual" ? J("settings:databaseBackups.manual") : J("settings:databaseBackups.automatic", { purpose: q(`ledgerBackup.purpose.${e.purpose_code}`, e.purpose) }), Er(e.bytes)].join(" · ");
}
function Vl({ job: e, task: t, label: n }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Ll = "/api/configuration/ledger-backups", Rl = 1500, zl = 36e5, Bl = (e) => (/* @__PURE__ */ new Date(e.modified_at * 1e3)).toLocaleString(Kr);
function Vl(e) {
	return [e.source === "manual" ? J("settings:databaseBackups.manual") : J("settings:databaseBackups.automatic", { purpose: q(`ledgerBackup.purpose.${e.purpose_code}`, e.purpose) }), Er(e.bytes)].join(" · ");
}
function Hl({ job: e, task: t, label: n }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-live": "polite",
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(Kn, {
			embedded: !0,
			kind: $n(t, e.stage_code),
			label: [n, Vi(e)].filter(Boolean).join(" · "),
			value: e.done || 0,
			total: e.total
		}), /* @__PURE__ */ (0, $.jsx)(Gn, {})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ul({ receipt: e }) {
========
function Hl({ receipt: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ul({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(""), a = Y(), o = t?.backup.status === "running", s = t?.restore.status === "running", c = o || s, l = (0, Z.useRef)({
		backup: !1,
		restore: !1
	});
	if ((0, Z.useEffect)(() => {
		let e = new AbortController();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		return H(Ll, e.signal).then(n, (t) => {
========
		return H(Il, e.signal).then(n, (t) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		return H(Ll, e.signal).then(n, (t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			e.signal.aborted || i(String(t?.message || t));
		}), () => e.abort();
	}, []), (0, Z.useEffect)(() => {
		if (!c) return;
		let e = new AbortController();
		return mi({
			signal: e.signal,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			everyMs: Rl,
			limitMs: zl,
			read: (e) => H(Ll, e),
========
			everyMs: Ll,
			limitMs: Rl,
			read: (e) => H(Il, e),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			everyMs: Rl,
			limitMs: zl,
			read: (e) => H(Ll, e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			apply: n,
			done: (e) => e.backup.status !== "running" && e.restore.status !== "running"
		}), () => e.abort();
	}, [c]), (0, Z.useEffect)(() => {
		if (t) for (let n of ["backup", "restore"]) {
			let r = t[n];
			r.status === "running" ? l.current[n] = !0 : l.current[n] && (l.current[n] = !1, r.status === "complete" && e(n === "backup" ? J("settings:databaseBackups.backedUp", { name: r.name }) : J("settings:databaseBackups.restored", { name: r.saved })));
		}
	}, [t]), !t && !r) return /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:databaseBackups.loading"),
		html: ii
	});
	if (!t) return /* @__PURE__ */ (0, $.jsx)(R, {
		id: "ledgerBackups",
		guide: "ledger-backups",
		title: J("settings:databaseBackups.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(j, { children: r }) })
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	let u = () => void a.run("backup", (e) => U(`${Ll}/backup`, {}, "POST", e), n), d = (e) => void fr({
========
	let u = () => void a.run("backup", (e) => U(`${Ll}/backup`, {}, "POST", e), n), d = (e) => void lr({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		title: J("settings:databaseBackups.restoreTitle"),
		danger: !0,
		body: J("settings:databaseBackups.restoreBody", {
			time: Bl(e),
			details: Vl(e)
		}),
		confirmLabel: J("settings:databaseBackups.replaceCurrent"),
		onConfirm: async () => {
			l.current.restore = !0, n(await U(`${Ll}/restore`, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
	let u = () => void a.run("backup", (e) => U(`${Il}/backup`, {}, "POST", e), n), d = (e) => void lr({
		title: J("settings:databaseBackups.restoreTitle"),
		danger: !0,
		body: J("settings:databaseBackups.restoreBody", {
			time: zl(e),
			details: Bl(e)
		}),
		confirmLabel: J("settings:databaseBackups.replaceCurrent"),
		onConfirm: async () => {
			l.current.restore = !0, n(await U(`${Il}/restore`, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				id: e.id,
				confirm: !0
			}));
		}
	}), f = [t.backup, t.restore].find((e) => e.status === "failed"), p = t.last_restore, m = o ? J("settings:databaseBackups.backingUp") : s ? J("settings:databaseBackups.restoring") : t.backups.length ? J("settings:databaseBackups.count", { count: t.backups.length }) : J("settings:databaseBackups.empty");
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "ledgerBackups",
		guide: "ledger-backups",
		title: J("settings:databaseBackups.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(B, { children: [
				/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:databaseBackups.help") }),
				t.writer ? null : /* @__PURE__ */ (0, $.jsxs)(P, { children: [J("settings:databaseBackups.notPrimary"), G(t, "writer_reason")] }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				o ? /* @__PURE__ */ (0, $.jsx)(Hl, {
========
				o ? /* @__PURE__ */ (0, $.jsx)(Vl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				o ? /* @__PURE__ */ (0, $.jsx)(Hl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					job: t.backup,
					task: "ledger-backup",
					label: J("settings:databaseBackups.backupProgress")
				}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				s ? /* @__PURE__ */ (0, $.jsx)(Hl, {
========
				s ? /* @__PURE__ */ (0, $.jsx)(Vl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				s ? /* @__PURE__ */ (0, $.jsx)(Hl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					job: t.restore,
					task: "ledger-restore",
					label: J("settings:databaseBackups.restoreProgress")
				}) : null,
				f ? /* @__PURE__ */ (0, $.jsx)(j, { children: ti(f, "error") || J("settings:databaseBackups.jobIncomplete") }) : null,
				p ? p.outcome === "kept" || p.outcome === "completed" ? /* @__PURE__ */ (0, $.jsx)(P, { children: G(p, "message") }) : /* @__PURE__ */ (0, $.jsx)(j, { children: G(p, "message") }) : null,
				a.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: a.error }) : null
			] }),
			t.backups.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "border-t border-separator-border",
				"data-ledger-backups": "",
				children: /* @__PURE__ */ (0, $.jsx)(L, { children: t.backups.map((e) => /* @__PURE__ */ (0, $.jsx)(z, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					label: Bl(e),
					description: Vl(e),
========
					label: zl(e),
					description: Bl(e),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					label: Bl(e),
					description: Vl(e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					children: /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						disabled: !t.writer || c,
						onClick: () => d(e),
						children: J("settings:databaseBackups.restore")
					})
				}, e.id)) })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(N, {
				status: /* @__PURE__ */ (0, $.jsx)("p", { children: m }),
				children: /* @__PURE__ */ (0, $.jsx)(A, {
					disabled: c,
					onClick: u,
					...W(a.busy === "backup" || o),
					children: J("settings:databaseBackups.backUpNow")
				})
			})
		]
	});
}
// src/react/boardui/components/base/time-field/time-field.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Wl = "rounded-md px-0.5 text-body-regular text-text-primary tabular-nums caret-transparent outline-none transition-colors duration-100 ease-out data-[placeholder]:text-text-tertiary data-[type=literal]:px-0 data-[type=literal]:text-text-tertiary data-[focused]:bg-accent-500 data-[focused]:text-white data-[disabled]:text-input-disabled-text";
function Gl({ label: e, hint: t, tooltip: n, size: r = "medium", icon: i = Ar, className: a, fieldClassName: o, ...s }) {
	return /* @__PURE__ */ (0, $.jsx)(Vs, {
========
var Ul = "rounded-md px-0.5 text-body-regular text-text-primary tabular-nums caret-transparent outline-none transition-colors duration-100 ease-out data-[placeholder]:text-text-tertiary data-[type=literal]:px-0 data-[type=literal]:text-text-tertiary data-[focused]:bg-accent-500 data-[focused]:text-white data-[disabled]:text-input-disabled-text";
function Wl({ label: e, hint: t, tooltip: n, size: r = "medium", icon: i = Dr, className: a, fieldClassName: o, ...s }) {
	return /* @__PURE__ */ (0, $.jsx)(Bs, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Wl = "rounded-md px-0.5 text-body-regular text-text-primary tabular-nums caret-transparent outline-none transition-colors duration-100 ease-out data-[placeholder]:text-text-tertiary data-[type=literal]:px-0 data-[type=literal]:text-text-tertiary data-[focused]:bg-accent-500 data-[focused]:text-white data-[disabled]:text-input-disabled-text";
function Gl({ label: e, hint: t, tooltip: n, size: r = "medium", icon: i = Dr, className: a, fieldClassName: o, ...s }) {
	return /* @__PURE__ */ (0, $.jsx)(Vs, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...s,
		className: gr("group flex w-full flex-col items-start gap-1", a),
		children: ({ isInvalid: a }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			e ? /* @__PURE__ */ (0, $.jsx)(Wt, {
				isRequired: s.isRequired,
				isInvalid: a,
				tooltip: n,
				children: e
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "relative w-full",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: [/* @__PURE__ */ (0, $.jsx)(Hs, {
					className: (e) => gr(Jr(e, r), "peer block cursor-text whitespace-nowrap text-body-regular", i ? "ps-[34px]" : "ps-3", o),
					children: (e) => /* @__PURE__ */ (0, $.jsx)(Gs, {
						segment: e,
						className: Wl
========
				children: [/* @__PURE__ */ (0, $.jsx)(Vs, {
					className: (e) => pr(Gr(e, r), "peer block cursor-text whitespace-nowrap text-body-regular", i ? "ps-[34px]" : "ps-3", o),
					children: (e) => /* @__PURE__ */ (0, $.jsx)(Ws, {
						segment: e,
						className: Ul
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				children: [/* @__PURE__ */ (0, $.jsx)(Hs, {
					className: (e) => pr(Gr(e, r), "peer block cursor-text whitespace-nowrap text-body-regular", i ? "ps-[34px]" : "ps-3", o),
					children: (e) => /* @__PURE__ */ (0, $.jsx)(Gs, {
						segment: e,
						className: Wl
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					})
				}), i ? /* @__PURE__ */ (0, $.jsx)(i, {
					"aria-hidden": !0,
					className: gr("pointer-events-none absolute start-2 top-1/2 size-5 -translate-y-1/2 text-foreground-icon-tertiary", "peer-data-[invalid]:text-foreground-icon-error peer-data-[disabled]:text-input-disabled-foreground")
				}) : null]
			}),
			t ? /* @__PURE__ */ (0, $.jsx)(Bt, {
				isInvalid: a,
				children: t
			}) : null
		] })
	});
}
// src/react/settings/background-work-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Kl = "/api/configuration/background-work", ql = ["background-work-settings"], Jl = {
========
var Gl = "/api/configuration/background-work", Kl = ["background-work-settings"], ql = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Kl = "/api/configuration/background-work", ql = ["background-work-settings"], Jl = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	loudness_idle: "loudness",
	previews_idle: "previews",
	timeline_idle: "timeline",
	images_idle: "images",
	precompute_idle: "idlePages",
	precompute: "precompute"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
}, Yl = (e) => J("settings:backgroundWork." + e);
function Xl({ name: e, control: t = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-copy-key": "settings.backgroundWork." + e,
		"data-copy-interact": t ? "" : void 0,
		children: Yl(e)
	});
}
function Zl({ saved: e, ready: t, disabled: n, save: r }) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
}, Jl = (e) => J("settings:backgroundWork." + e);
function Yl({ name: e, control: t = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-copy-key": "settings.backgroundWork." + e,
		"data-copy-interact": t ? "" : void 0,
		children: Jl(e)
	});
}
function Xl({ saved: e, ready: t, disabled: n, save: r }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [i, a] = (0, Z.useState)(!!e), [o, s] = (0, Z.useState)(() => k(e?.start ?? "01:00")), [c, l] = (0, Z.useState)(() => k(e?.end ?? "06:00"));
	(0, Z.useEffect)(() => {
		a(!!e), s(k(e?.start ?? "01:00")), l(k(e?.end ?? "06:00"));
	}, [e?.start, e?.end]);
	let u = o?.toString().slice(0, 5), d = c?.toString().slice(0, 5), f = !!u && u === d, p = (0, Z.useId)(), m = i && (!u || !d || f), h = i ? u !== e?.start || d !== e?.end : e !== null;
	return /* @__PURE__ */ (0, $.jsxs)("form", {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		"aria-label": Yl("windowLabel"),
========
		"aria-label": Jl("windowLabel"),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		"aria-label": Yl("windowLabel"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		noValidate: !0,
		className: "border-b border-separator-border",
		onSubmit: (e) => {
			e.preventDefault(), t && !n && h && (i ? u && d && !m && r({
				start: u,
				end: d
			}) : r(null));
		},
		children: [
			/* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "min-w-40 flex-1",
					children: [/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-regular text-text-primary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: "windowLabel" })
					}), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: "windowHelp" })
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					})]
				}), /* @__PURE__ */ (0, $.jsxs)(En, {
					"aria-label": Yl("windowLabel"),
========
						children: /* @__PURE__ */ (0, $.jsx)(Yl, { name: "windowLabel" })
					}), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: /* @__PURE__ */ (0, $.jsx)(Yl, { name: "windowHelp" })
					})]
				}), /* @__PURE__ */ (0, $.jsxs)(Cn, {
					"aria-label": Jl("windowLabel"),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					})]
				}), /* @__PURE__ */ (0, $.jsxs)(Cn, {
					"aria-label": Yl("windowLabel"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					selectedKeys: [i ? "range" : "all"],
					isDisabled: !t || n,
					onSelectionChange: (e) => a(e.has("range")),
					children: [/* @__PURE__ */ (0, $.jsx)(Dn, {
						id: "all",
						"data-copy-interact": "",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: "allHours" })
					}), /* @__PURE__ */ (0, $.jsx)(Dn, {
						id: "range",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: "setHours" })
========
						children: /* @__PURE__ */ (0, $.jsx)(Yl, { name: "allHours" })
					}), /* @__PURE__ */ (0, $.jsx)(wn, {
						id: "range",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, $.jsx)(Yl, { name: "setHours" })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: "allHours" })
					}), /* @__PURE__ */ (0, $.jsx)(wn, {
						id: "range",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: "setHours" })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					})]
				})]
			}) }),
			i ? /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex max-w-xs gap-3",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: [/* @__PURE__ */ (0, $.jsx)(Gl, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(Xl, {
========
					children: [/* @__PURE__ */ (0, $.jsx)(Wl, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(Yl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: [/* @__PURE__ */ (0, $.jsx)(Gl, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(Xl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							name: "startTime",
							control: !0
						}),
						hourCycle: 24,
						value: o,
						onChange: s,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						isDisabled: n,
						validationBehavior: "aria",
						isInvalid: f,
						"aria-describedby": f ? p : void 0
					}), /* @__PURE__ */ (0, $.jsx)(Gl, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(Xl, {
========
						isDisabled: n
					}), /* @__PURE__ */ (0, $.jsx)(Wl, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(Yl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						isDisabled: n
					}), /* @__PURE__ */ (0, $.jsx)(Gl, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, $.jsx)(Xl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							name: "endTime",
							control: !0
						}),
						hourCycle: 24,
						value: c,
						onChange: l,
						isDisabled: n,
						validationBehavior: "aria",
						isInvalid: f,
						"aria-describedby": f ? p : void 0
					})]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				}), f ? /* @__PURE__ */ (0, $.jsx)(Lt, {
					id: p,
					role: "alert",
					children: Yl("differentTimes")
				}) : null]
========
				}), u && u === d ? /* @__PURE__ */ (0, $.jsx)(j, { children: Jl("differentTimes") }) : null]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				}), u && u === d ? /* @__PURE__ */ (0, $.jsx)(j, { children: Yl("differentTimes") }) : null]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}) : null,
			h ? /* @__PURE__ */ (0, $.jsx)(N, {
				className: "rounded-b-none",
				children: /* @__PURE__ */ (0, $.jsx)(A, {
					type: "submit",
					size: "small",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					disabled: !t || n || m,
					children: /* @__PURE__ */ (0, $.jsx)(Xl, {
========
					disabled: !t || n || f,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: /* @__PURE__ */ (0, $.jsx)(Yl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: /* @__PURE__ */ (0, $.jsx)(Xl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						name: "saveWindow",
						control: !0
					})
				})
			}) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Ql({ receipt: e }) {
	let t = X({
		queryKey: ql,
		queryFn: ({ signal: e }) => H(Kl, e)
	}), n = Y(), r = (t) => void n.run("save", (e) => U(Kl, t, "POST", e), (t) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		vi.setQueryData(ql, t), e(J("settings:shared.settingsSaved"));
========
		hi.setQueryData(ql, t), e(J("settings:shared.settingsSaved"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	});
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "backgroundWork",
		title: Yl("title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(Zl, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Zl({ receipt: e }) {
	let t = X({
		queryKey: Kl,
		queryFn: ({ signal: e }) => H(Gl, e)
	}), n = Y(), r = (t) => void n.run("save", (e) => U(Gl, t, "POST", e), (t) => {
		hi.setQueryData(Kl, t), e(J("settings:shared.settingsSaved"));
	});
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "backgroundWork",
		title: Jl("title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(Xl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				saved: t.data?.window ?? null,
				ready: !!t.data,
				disabled: !!n.busy,
				save: (e) => r({ window: e })
			}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(L, { children: Object.keys(Jl).map((e) => /* @__PURE__ */ (0, $.jsxs)("div", {
========
			/* @__PURE__ */ (0, $.jsx)(L, { children: Object.keys(ql).map((e) => /* @__PURE__ */ (0, $.jsxs)("div", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
				className: "flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-regular text-text-primary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: /* @__PURE__ */ (0, $.jsx)(Xl, {
							name: Jl[e],
========
						children: /* @__PURE__ */ (0, $.jsx)(Yl, {
							name: ql[e],
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
							control: !0
						})
					}), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: /* @__PURE__ */ (0, $.jsx)(Xl, { name: Jl[e] + "Help" })
					})]
				}), /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": Yl(Jl[e]),
========
						children: /* @__PURE__ */ (0, $.jsx)(Yl, { name: ql[e] + "Help" })
					})]
				}), /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": Jl(ql[e]),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			/* @__PURE__ */ (0, $.jsx)(L, { children: Object.keys(Jl).map((e) => /* @__PURE__ */ (0, $.jsx)(_a, {
				label: /* @__PURE__ */ (0, $.jsx)(Xl, {
					name: Jl[e],
					control: !0
				}),
				description: /* @__PURE__ */ (0, $.jsx)(Xl, { name: Jl[e] + "Help" }),
				children: /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": Yl(Jl[e]),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					isSelected: t.data?.[e] ?? !1,
					isDisabled: !t.data || !!n.busy,
					onChange: (t) => r({ [e]: t })
				})
			}, e)) }),
			t.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(fn, {
					titleKey: "settings:backgroundWork.loadFailed",
					query: t
				})
			}) : null,
			n.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: n.error })
			}) : null
		]
	});
}
// src/react/settings/docker-update.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var $l = 3e3, eu = 9e5;
async function tu(e, t, n) {
========
var Ql = 3e3, $l = 9e5;
async function eu(e, t, n) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var $l = 3e3, eu = 9e5;
async function tu(e, t, n) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let r = "";
	return await mi({
		read: n.read || ((e) => H("/api/client-updates", e)),
		apply: (t) => {
			let n = t.runtime?.version;
			n && n !== e && (r = n);
		},
		done: () => !!r,
		signal: t,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		everyMs: $l,
========
		everyMs: Ql,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		everyMs: $l,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		limitMs: Math.max(1, n.limitMs),
		pause: n.pause
	}), t.aborted ? null : r ? {
		state: "done",
		version: r
	} : { state: "timeout" };
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function nu(e) {
========
function tu(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function nu(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [t, n] = (0, Z.useState)({ state: "idle" }), r = Y(), i = (0, Z.useRef)(0), [a, o] = (0, Z.useState)("");
	return (0, Z.useEffect)(() => {
		if (t.state !== "updating") return;
		let r = new AbortController();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		return tu(e, r.signal, { limitMs: eu - (Date.now() - i.current) }).then((e) => {
========
		return eu(e, r.signal, { limitMs: $l - (Date.now() - i.current) }).then((e) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		return tu(e, r.signal, { limitMs: eu - (Date.now() - i.current) }).then((e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			e && n(e);
		}), () => r.abort();
	}, [t.state, e]), {
		job: t,
		run: () => r.run("docker-update", (e) => (o(""), U("/api/configuration/docker-update", {}, "POST", e)), () => {
			i.current = Date.now(), n({ state: "updating" });
		}, (e) => {
			let t = e instanceof Ye ? e.body : null;
			t?.message_code === "errors.dockerUpdate.tokenMismatch" && t.message_params?.command ? (o(t.message_params.command), r.setError(J("settings:dockerUpdate.tokenRecovery"))) : r.setError(K(e));
		}),
		busy: r.busy === "docker-update",
		error: r.error,
		recoveryCommand: a
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function ru({ job: e }) {
	return e.state === "updating" ? /* @__PURE__ */ (0, $.jsx)(Kn, {
========
function nu({ job: e }) {
========
function ru({ job: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return e.state === "updating" ? /* @__PURE__ */ (0, $.jsx)(Un, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		embedded: !0,
		kind: "clock",
		label: J("settings:dockerUpdate.updating")
	}) : e.state === "done" ? /* @__PURE__ */ (0, $.jsx)(P, {
		role: "status",
		children: J("settings:dockerUpdate.done", { version: e.version })
	}) : e.state === "timeout" ? /* @__PURE__ */ (0, $.jsxs)(B, { children: [
		/* @__PURE__ */ (0, $.jsx)(j, { children: J("settings:dockerUpdate.timeout") }),
		/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:dockerUpdate.panelLogs") }),
		/* @__PURE__ */ (0, $.jsx)(Tt, {
			summary: J("settings:dockerUpdate.logsLabel"),
			children: /* @__PURE__ */ (0, $.jsx)(ht, {
				label: J("settings:dockerUpdate.logsLabel"),
				steps: [{
					text: J("settings:dockerUpdate.watchtowerLog"),
					command: "docker compose logs watchtower"
				}, {
					text: J("settings:dockerUpdate.peachLog"),
					command: "docker compose logs peach"
				}]
			})
		})
	] }) : null;
}
// src/react/settings/release-updates.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var iu = /* @__PURE__ */ new Set([
========
var ru = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var iu = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	"downloading",
	"verifying",
	"extracting",
	"preparing",
	"restarting",
	"installing"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
]), au = [
	65,
	75,
	90
], ou = 7, su = "https://github.com/peach-mitao/peach/releases", cu = /((?:[\w.-]+\/[\w.-]+)?#\d+)/;
function lu(e) {
	let [t, n] = e.split("#");
	return `https://github.com/${t || "peach-mitao/peach"}/issues/${n}`;
}
function uu({ text: e }) {
	return /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: e.split("`").map((e, t) => t % 2 ? /* @__PURE__ */ (0, $.jsx)("code", {
		className: "wrap-anywhere rounded-sm bg-background-tertiary-default px-1 font-mono",
		children: e
	}, t) : e.split(cu).map((e, n) => n % 2 ? /* @__PURE__ */ (0, $.jsx)("a", {
		href: lu(e),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
]), iu = [
	65,
	75,
	90
], au = 7, ou = "https://github.com/peach-mitao/peach/releases", su = /((?:[\w.-]+\/[\w.-]+)?#\d+)/;
function cu(e) {
	let [t, n] = e.split("#");
	return `https://github.com/${t || "peach-mitao/peach"}/issues/${n}`;
}
function lu({ text: e }) {
	return /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: e.split("`").map((e, t) => t % 2 ? /* @__PURE__ */ (0, $.jsx)("code", {
		className: "wrap-anywhere rounded-sm bg-background-tertiary-default px-1 font-mono",
		children: e
	}, t) : e.split(su).map((e, n) => n % 2 ? /* @__PURE__ */ (0, $.jsx)("a", {
		href: cu(e),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		target: "_blank",
		rel: "noopener noreferrer",
		className: "text-accent-600 hover:underline",
		children: e
	}, `${t}-${n}`) : e)) });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function du({ notes: e }) {
	let t = Yr === "zh-CN" ? "zh-CN" : "en";
	return /* @__PURE__ */ (0, $.jsx)(Tt, {
		summary: J("settings:releaseUpdates.changelogTitle", { versions: ni(e.map((e) => e.version)) }),
========
function uu({ notes: e }) {
========
function du({ notes: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = Kr === "zh-CN" ? "zh-CN" : "en";
	return /* @__PURE__ */ (0, $.jsx)(Ct, {
		summary: J("settings:releaseUpdates.changelogTitle", { versions: $r(e.map((e) => e.version)) }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex flex-col gap-5 pt-3",
			children: e.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, $.jsx)("h3", {
						className: "text-body-2-medium text-text-primary",
						children: e.version
					}), /* @__PURE__ */ (0, $.jsx)(Mt, {
						href: e.url,
						children: J("settings:releaseUpdates.releasePage")
					})]
				}), /* @__PURE__ */ (0, $.jsx)("ul", {
					className: "flex list-disc flex-col gap-1 ps-5 text-body-2-regular text-text-primary",
					children: e[t].map((e, t) => /* @__PURE__ */ (0, $.jsxs)("li", { children: [e.title ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-body-2-medium",
						children: J("settings:releaseUpdates.highlightTitle", { title: e.title })
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					}) : null, /* @__PURE__ */ (0, $.jsx)(uu, { text: e.text })] }, t))
========
					}) : null, /* @__PURE__ */ (0, $.jsx)(lu, { text: e.text })] }, t))
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					}) : null, /* @__PURE__ */ (0, $.jsx)(uu, { text: e.text })] }, t))
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				})]
			}, e.version))
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function fu({ initial: e, initialJob: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(t || {
		state: "idle",
		progress: 0
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}), { snapshot: o, failures: s } = Xi(), c = (0, Z.useRef)(o), l = Y(), { checked: u, checkFailed: d } = ga(), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(!0), m = iu.has(i.state), h = nu(e.current_version), g = n.state === "available" && !!n.one_click?.available, _ = h.job.state === "updating", v = n.installation_code === "standalone", y = () => void fr({
========
function du({ initial: e, initialJob: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(t || {
		state: "idle",
		progress: 0
	}), { snapshot: o, failures: s } = Ji(), c = (0, Z.useRef)(o), l = Y(), { checked: u, checkFailed: d } = ma(), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(!0), m = ru.has(i.state), h = tu(e.current_version), g = n.state === "available" && !!n.one_click?.available, _ = h.job.state === "updating", v = n.installation_code === "standalone", y = () => void lr({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}), { snapshot: o, failures: s } = Ji(), c = (0, Z.useRef)(o), l = Y(), { checked: u, checkFailed: d } = ma(), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(!0), m = iu.has(i.state), h = nu(e.current_version), g = n.state === "available" && !!n.one_click?.available, _ = h.job.state === "updating", v = n.installation_code === "standalone", y = () => void lr({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		title: J("settings:releaseUpdates.oneClickUpdate"),
		body: J("settings:releaseUpdates.dockerUpdateBody", { version: n.latest_version || "" }),
		confirmLabel: J("settings:releaseUpdates.startUpdate"),
		cancelLabel: J("settings:shared.cancel"),
		onConfirm: h.run
	});
	(0, Z.useEffect)(() => (p.current = !0, () => {
		p.current = !1;
	}), []);
	let b = async () => {
		let e = await U("/api/configuration/update-restart", {});
		p.current && a(e), sr();
	}, x = () => void fr({
		title: J("settings:releaseUpdates.updateReady"),
		body: J("settings:releaseUpdates.installAfterRestart", { version: i.version || "" }),
		confirmLabel: J("settings:releaseUpdates.restartNow"),
		cancelLabel: J("settings:shared.later"),
		onConfirm: b
	});
	(0, Z.useEffect)(() => {
		i.state !== "ready" || f.current || (f.current = !0, x());
	}, [i.state]), (0, Z.useEffect)(() => {
		if (!o || o === c.current) return;
		let e = o.update_job;
		a(e), o.release.checked_at && r(o.release), e.state === "complete" && r((t) => ({
			...t,
			current_version: e.version || t.current_version,
			state: "current",
			message: J("settings:releaseUpdates.latestTestBuild")
		}));
	}, [o]);
	let S = () => {
		m || (f.current = !1, l.run("download", (e) => U("/api/configuration/update", {}, "POST", e), (e) => {
			a(e), sr();
		}));
	}, C = () => void l.run("check", (e) => H("/api/configuration/updates", e), (e) => {
		r(e);
		let t = Ii(e);
		e.state === "error" ? d(J("settings:releaseUpdates.check"), t) : u(t || J("settings:releaseUpdates.checkDone"));
	}, (t) => {
		let n = K(t);
		r({
			...e,
			state: "error"
		}), l.setError(n), d(J("settings:releaseUpdates.check"), n);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}), w = s >= ou ? J("settings:releaseUpdates.connectionLost") : "", T = l.error || w || h.error, E = Ii(n), D = n.installation_code === "standalone" && (n.state === "available" || i.state !== "idle") ? n.package_kind : void 0, O = D === "update" ? J("settings:releaseUpdates.updatePackageHelp") : D === "full" ? J("settings:releaseUpdates.includesMediaTools") : D === "installer" ? J("settings:releaseUpdates.installerHelp") : "", k = i.state === "downloading" && i.total ? `${((i.downloaded || 0) / 1048576).toFixed(1)} / ${(i.total / 1048576).toFixed(1)} MB` : `${i.progress}%`;
========
	}), w = s >= au ? J("settings:releaseUpdates.connectionLost") : "", T = l.error || w || h.error, E = Ni(n), D = n.installation_code === "standalone" && (n.state === "available" || i.state !== "idle") ? n.package_kind : void 0, O = D === "update" ? J("settings:releaseUpdates.updatePackageHelp") : D === "full" ? J("settings:releaseUpdates.includesMediaTools") : D === "installer" ? J("settings:releaseUpdates.installerHelp") : "", k = i.state === "downloading" && i.total ? `${((i.downloaded || 0) / 1048576).toFixed(1)} / ${(i.total / 1048576).toFixed(1)} MB` : `${i.progress}%`;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}), w = s >= ou ? J("settings:releaseUpdates.connectionLost") : "", T = l.error || w || h.error, E = Ni(n), D = n.installation_code === "standalone" && (n.state === "available" || i.state !== "idle") ? n.package_kind : void 0, O = D === "update" ? J("settings:releaseUpdates.updatePackageHelp") : D === "full" ? J("settings:releaseUpdates.includesMediaTools") : D === "installer" ? J("settings:releaseUpdates.installerHelp") : "", k = i.state === "downloading" && i.total ? `${((i.downloaded || 0) / 1048576).toFixed(1)} / ${(i.total / 1048576).toFixed(1)} MB` : `${i.progress}%`;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "releaseUpdates",
		guide: "updates",
		title: J("settings:releaseUpdates.check"),
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: T || n.state === "error" || i.state === "error" || h.job.state === "timeout" ? "error" : m || _ ? "progress" : h.job.state === "done" ? "success" : n.state === "available" ? "warning" : n.state === "unchecked" ? "neutral" : "success",
			children: T || n.state === "error" || i.state === "error" ? J("settings:releaseUpdates.checkIncomplete") : h.job.state === "timeout" ? J("settings:releaseUpdates.updateIncomplete") : m ? J("settings:releaseUpdates.preparing") : _ ? J("settings:releaseUpdates.updating") : h.job.state === "done" ? J("settings:releaseUpdates.updated") : i.state === "ready" ? J("settings:releaseUpdates.readyToInstall") : n.state === "available" ? J("settings:releaseUpdates.updateAvailable") : n.state === "unchecked" ? J("settings:releaseUpdates.notChecked") : J("settings:releaseUpdates.checkDone")
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(It, { children: [
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:releaseUpdates.currentVersion"),
					children: h.job.state === "done" ? h.job.version : n.current_version
				}),
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:releaseUpdates.installation"),
					children: q(`release.installation.${n.installation_code}`, n.installation)
				}),
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:releaseUpdates.channel"),
					children: q(`release.channel.${n.channel_code}`, n.channel)
				}),
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:releaseUpdates.latestVersion"),
					children: n.latest_version || J("settings:shared.notFound")
				}),
				D ? /* @__PURE__ */ (0, $.jsxs)(M, {
					term: J("settings:releaseUpdates.package"),
					children: [J(D === "update" ? "settings:releaseUpdates.appUpdatePackage" : D === "installer" ? "settings:releaseUpdates.macosDiskImage" : "settings:releaseUpdates.appAndTools"), n.asset_size ? ` · ${(n.asset_size / 1048576).toFixed(1)} MB` : ""]
				}) : null
			] }),
			O ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: O }) }) : null,
			n.state === "unchecked" && !n.checked_at && !T && i.state === "idle" ? null : /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [
					n.checked_at ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:releaseUpdates.checkedAt", { time: (/* @__PURE__ */ new Date(n.checked_at * 1e3)).toLocaleString(Yr) }) }) : null,
					h.job.state === "done" ? null : n.state === "available" && !T ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(I, {
						tone: "info",
						title: J("settings:releaseUpdates.updateAvailable"),
						children: E
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					}), n.notes?.length ? /* @__PURE__ */ (0, $.jsx)(du, { notes: n.notes }) : null] }) : T || n.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: T || E }) : n.state === "unchecked" ? null : /* @__PURE__ */ (0, $.jsx)(P, {
========
					}), n.notes?.length ? /* @__PURE__ */ (0, $.jsx)(uu, { notes: n.notes }) : null] }) : T || n.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: T || E }) : n.state === "unchecked" ? null : /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					}), n.notes?.length ? /* @__PURE__ */ (0, $.jsx)(du, { notes: n.notes }) : null] }) : T || n.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: T || E }) : n.state === "unchecked" ? null : /* @__PURE__ */ (0, $.jsx)(P, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						role: "status",
						children: E
					}),
					n.state === "available" && !T && !g && h.job.state === "idle" && n.steps?.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:releaseUpdates.containerPanel") }),
						/* @__PURE__ */ (0, $.jsx)(Tt, {
							summary: J("settings:releaseUpdates.updateOnHost"),
							children: /* @__PURE__ */ (0, $.jsx)(ht, {
								label: J("settings:releaseUpdates.updateOnHost"),
								steps: n.steps.map((e) => ({
									...e,
									text: q(`release.dockerStep.${e.id}`, e.text)
								}))
							})
						}),
						/* @__PURE__ */ (0, $.jsx)(P, { children: (n.one_click?.reason ? G(n.one_click, "reason") : "") || J("settings:releaseUpdates.watchtowerHint") })
					] }) : null,
					h.recoveryCommand && T === h.error ? /* @__PURE__ */ (0, $.jsx)(Tt, {
						summary: J("settings:releaseUpdates.updateOnHost"),
						children: /* @__PURE__ */ (0, $.jsx)(mt, { command: h.recoveryCommand })
					}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					/* @__PURE__ */ (0, $.jsx)(ru, { job: h.job }),
					i.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: ti(i) }) : null,
========
					/* @__PURE__ */ (0, $.jsx)(nu, { job: h.job }),
========
					/* @__PURE__ */ (0, $.jsx)(ru, { job: h.job }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					i.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: Qr(i) }) : null,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
					i.state !== "idle" && i.state !== "error" ? /* @__PURE__ */ (0, $.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)(dn, {
								label: J("settings:releaseUpdates.progressLabel"),
								value: i.progress,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
								stops: au
========
								stops: iu
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
								stops: au
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							}),
							/* @__PURE__ */ (0, $.jsxs)(P, { children: [
								J("settings:releaseUpdates.progressSteps"),
								" ",
								ti(i)
							] }),
							/* @__PURE__ */ (0, $.jsx)(P, { children: /* @__PURE__ */ (0, $.jsx)(Je, { value: k }) })
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(N, {
				status: /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Mt, {
							href: "https://peach.video/#download",
							children: J("settings:shared.officialSite")
						}),
						/* @__PURE__ */ (0, $.jsx)(Mt, {
							href: "https://github.com/peach-mitao/peach",
							children: "GitHub"
						}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						/* @__PURE__ */ (0, $.jsx)(Mt, {
							href: n.release_url || su,
========
						/* @__PURE__ */ (0, $.jsx)(At, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							href: n.release_url || ou,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
							href: n.release_url || su,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							children: J("settings:releaseUpdates.releasePage")
						})
					]
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)(A, {
						variant: "ghost",
						onClick: () => document.dispatchEvent(new Event(pn)),
						children: J("settings:releaseUpdates.whatsNew")
					}),
					/* @__PURE__ */ (0, $.jsx)(A, {
						variant: i.state === "ready" || g || n.state === "available" && v ? "secondary" : "primary",
						disabled: m || _,
						onClick: C,
						...W(l.busy === "check"),
						children: J("settings:releaseUpdates.check")
					}),
					h.job.state === "done" ? /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "primary",
						onClick: () => window.location.reload(),
						children: J("settings:releaseUpdates.refreshPage")
					}) : g ? /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "primary",
						onClick: y,
						...W(_ || h.busy),
						children: J("settings:releaseUpdates.oneClickUpdate")
					}) : null,
					n.state === "available" && n.in_app_update && i.state !== "ready" ? /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "primary",
						onClick: S,
						...W(m || l.busy === "download"),
						children: J("settings:releaseUpdates.downloadAndInstall")
					}) : n.state === "available" && v && n.asset_url ? /* @__PURE__ */ (0, $.jsx)(Xe, {
						variant: "primary",
						href: n.asset_url,
						children: J("settings:releaseUpdates.downloadNewVersion")
					}) : null,
					i.state === "ready" ? /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "primary",
						onClick: x,
						children: J("settings:releaseUpdates.restartToInstall")
					}) : null
				]
			})
		]
	});
}
// src/react/settings/retention-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var pu = "/api/configuration/retention", mu = ["retention-settings"], hu = [
========
var fu = "/api/configuration/retention", pu = ["retention-settings"], mu = [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var pu = "/api/configuration/retention", mu = ["retention-settings"], hu = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	2,
	5,
	10,
	20
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], gu = [
========
], hu = [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
], gu = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	30,
	90,
	183,
	365
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
], _u = (e) => e === 183 ? J("settings:retention.halfYear") : e === 365 ? J("settings:retention.oneYear") : J("settings:retention.days", { count: e });
function vu({ receipt: e }) {
	let t = X({
		queryKey: mu,
		queryFn: ({ signal: e }) => H(pu, e)
	}), n = Y(), r = !t.data || !!n.busy, i = (t) => void n.run("save", (e) => U(pu, t, "POST", e), (t) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		vi.setQueryData(mu, t), e(J("settings:shared.settingsSaved"));
========
], gu = (e) => e === 183 ? J("settings:retention.halfYear") : e === 365 ? J("settings:retention.oneYear") : J("settings:retention.days", { count: e });
function _u({ receipt: e }) {
	let t = X({
		queryKey: pu,
		queryFn: ({ signal: e }) => H(fu, e)
	}), n = Y(), r = !t.data || !!n.busy, i = (t) => void n.run("save", (e) => U(fu, t, "POST", e), (t) => {
		hi.setQueryData(pu, t), e(J("settings:shared.settingsSaved"));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		hi.setQueryData(mu, t), e(J("settings:shared.settingsSaved"));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	});
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:retention.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:retention.backups"),
				description: J("settings:retention.backupsHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "backupKeepSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:retention.backups"),
						selectedKey: String(t.data?.backup_keep ?? 5),
						isDisabled: r,
						onSelectionChange: (e) => {
							e !== null && i({ backup_keep: Number(e) });
						},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: hu.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
========
						children: mu.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: hu.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							id: String(e),
							children: J("settings:retention.copies", { count: e })
						}, e))
					})
				})
			}), /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:retention.logs"),
				description: J("settings:retention.logsHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "logDaysSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:retention.logs"),
						selectedKey: String(t.data?.log_days ?? 183),
						isDisabled: r,
						onSelectionChange: (e) => {
							e !== null && i({ log_days: Number(e) });
						},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: gu.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: String(e),
							children: _u(e)
========
						children: hu.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
							id: String(e),
							children: gu(e)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: gu.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
							id: String(e),
							children: _u(e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						}, e))
					})
				})
			})] }),
			t.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(fn, {
					titleKey: "settings:retention.loadFailed",
					query: t
				})
			}) : null,
			n.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: n.error })
			}) : null
		]
	});
}
// src/react/settings/library-sharing-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function yu({ value: e }) {
========
function vu({ value: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function yu({ value: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("ul", {
		className: "list-disc space-y-2 pl-5",
		children: Fi(e.fields, e.field_codes).map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsx)(P, { children: e }) }, e))
	}), /* @__PURE__ */ (0, $.jsx)(P, { children: G(e, "notice") })] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function bu({ value: e }) {
========
function yu({ value: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function bu({ value: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.participation, n = {
		"not-attempted": J("settings:librarySharing.notSent"),
		queued: J("settings:librarySharing.waiting"),
		accepted: J("settings:librarySharing.sent"),
		failed: J("settings:librarySharing.sendFailed"),
		unknown: J("settings:librarySharing.resultUnknown"),
		blocked: J("settings:librarySharing.blocked")
	}, r = {
		queued: "progress",
		accepted: "success",
		failed: "error",
		unknown: "warning",
		blocked: "warning"
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		e.consent_state === "needs-consent" ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: "warning",
					children: J("settings:librarySharing.needsConsent")
				})
			}), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.fieldsChanged") })]
		}) : null,
		t ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)(It, { children: /* @__PURE__ */ (0, $.jsx)(M, {
				term: J("settings:librarySharing.participation"),
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					"aria-label": J("settings:librarySharing.participation"),
					tone: t.pending_state ? "progress" : r[t.status] || "neutral",
					children: t.pending_state ? t.pending_state === "disabled" ? J("settings:librarySharing.pendingOff") : J("settings:librarySharing.pendingOn") : n[t.status] || J("settings:librarySharing.resultUnknown")
				})
			}) }), e.last_sent_at ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.lastSentAt", { date: new Date(e.last_sent_at).toLocaleDateString(Yr) }) }) : null]
		}) : null,
		e.enabled && e.last_attempt?.snapshot_id ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [
				/* @__PURE__ */ (0, $.jsxs)(It, { children: [/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:librarySharing.snapshot"),
					children: /* @__PURE__ */ (0, $.jsx)(Hn, {
						tone: r[e.last_attempt.status || ""] || "neutral",
						children: n[e.last_attempt.status || ""] || J("settings:librarySharing.waitingData")
					})
				}), /* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:librarySharing.snapshotId"),
					children: e.last_attempt.snapshot_id
				})] }),
				e.last_attempt.raw_bytes !== void 0 && e.last_attempt.compressed_bytes !== void 0 ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.snapshotSizes", {
					raw: (e.last_attempt.raw_bytes / 1024).toFixed(1),
					compressed: (e.last_attempt.compressed_bytes / 1024).toFixed(1)
				}) }) : null,
				e.last_attempt.status === "accepted" ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.acceptedHelp") }) : null
			]
		}) : null,
		e.enabled && e.last_attempt?.status === "failed" ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: e.last_attempt.attempted ? "error" : "warning",
					children: e.last_attempt.attempted ? J("settings:librarySharing.uploadFailed") : J("settings:librarySharing.retryPending")
				})
			}), /* @__PURE__ */ (0, $.jsx)(j, { children: e.last_attempt.attempted ? J("settings:librarySharing.failedThisWeek") : J("settings:librarySharing.incomplete") })]
		}) : null,
		e.enabled && e.last_attempt?.status === "waiting-data" ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, { children: J("settings:librarySharing.waitingData") })
			}), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.waitingDataHelp") })]
		}) : null,
		e.enabled && e.last_attempt?.status === "unknown" ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: "warning",
					children: J("settings:librarySharing.resultUnknown")
				})
			}), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.resultUnknownHelp") })]
		}) : null
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function xu({ preview: e }) {
========
function bu({ preview: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function xu({ preview: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = JSON.stringify(e.data, null, 2);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.snapshotSizes", {
			raw: (e.bytes / 1024).toFixed(1),
			compressed: (e.compressed_bytes / 1024).toFixed(1)
		}) }),
		/* @__PURE__ */ (0, $.jsx)(pt, {
			code: t,
			language: "json",
			label: J("settings:librarySharing.previewLabel"),
			maxCharacters: 24e3
		}),
		t.length > 24e3 ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.truncated") }) : null
	] });
}
// src/react/settings/seed-sharing-details.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Su() {
========
function xu() {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Su() {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)("ul", {
			className: "list-disc space-y-2 pl-5",
			children: [
				"works",
				"entities",
				"decisions",
				"images",
				"sources"
			].map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsx)(P, { children: J(`settings:seedSharing.${e}`) }) }, e))
		}),
		/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:seedSharing.excluded") }),
		/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:seedSharing.independent") }),
		/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:seedSharing.notice") })
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Cu({ value: e }) {
========
function Su({ value: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Cu({ value: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.last_attempt.status;
	return /* @__PURE__ */ (0, $.jsxs)(B, {
		divided: !0,
		children: [
			/* @__PURE__ */ (0, $.jsx)(Hn, {
				className: "self-start",
				tone: t === "failed" ? "error" : t === "accepted" ? "success" : "neutral",
				children: J(t ? `settings:seedSharing.status.${t}` : "settings:librarySharing.notSent")
			}),
			t === "accepted" ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:seedSharing.acceptedHelp") }) : null,
			e.name_candidates && Object.values(e.name_candidates).some(Boolean) ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:seedSharing.names", { ...e.name_candidates }) }) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function wu({ preview: e }) {
========
function Cu({ preview: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function wu({ preview: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = JSON.stringify(e.data, null, 2);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(pt, {
		code: t,
		language: "json",
		label: J("settings:seedSharing.previewData"),
		maxCharacters: 24e3
	}), t.length > 24e3 ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.truncated") }) : null] });
}
// src/react/settings/sharing-choice.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Tu({ label: e, description: t, selected: n, available: r, disabled: i, busy: a = !1, onChange: o }) {
========
function wu({ label: e, description: t, selected: n, available: r, disabled: i, busy: a = !1, onChange: o }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Tu({ label: e, description: t, selected: n, available: r, disabled: i, busy: a = !1, onChange: o }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
		label: e,
		description: t,
		children: /* @__PURE__ */ (0, $.jsx)(V, {
			"aria-label": e,
			isSelected: n,
			isDisabled: i,
			onChange: o,
			...W(a)
		})
	}) }), r === !1 ? /* @__PURE__ */ (0, $.jsx)(B, {
		divided: !0,
		children: /* @__PURE__ */ (0, $.jsx)(Hn, {
			className: "self-start",
			children: J("settings:librarySharing.unavailable")
		})
	}) : null] });
}
// src/react/settings/community-sharing-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var Eu = "/api/configuration/community-sharing", Du = ["community-sharing"];
async function Ou(e) {
	let t = await H(Eu, e);
	if (!t?.library || !t.metadata || !t.product_usage) throw Error(J("settings:communitySharing.readFailed"));
	return t;
}
function ku(e) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var Tu = "/api/configuration/community-sharing", Eu = ["community-sharing"];
async function Du(e) {
	let t = await H(Tu, e);
	if (!t?.library || !t.metadata || !t.product_usage) throw Error(J("settings:communitySharing.readFailed"));
	return t;
}
function Ou(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = JSON.stringify({
		library: e.library.data,
		public_metadata: e.metadata.data
	}, null, 2), n = URL.createObjectURL(new Blob([t], { type: "application/json" })), r = document.createElement("a");
	r.href = n, r.download = "peach-community-sharing-preview.json", r.click(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Au({ title: e, children: t }) {
========
function ku({ title: e, children: t }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Au({ title: e, children: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-semibold text-text-primary",
			children: e
		}), t]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function ju({ active: e, receipt: t }) {
	let n = oa(), r = X({
		queryKey: Du,
		enabled: e,
		queryFn: ({ signal: e }) => Ou(e)
========
function Au({ active: e, receipt: t }) {
	let n = ia(), r = X({
		queryKey: Eu,
		enabled: e,
		queryFn: ({ signal: e }) => Du(e)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function ju({ active: e, receipt: t }) {
	let n = ia(), r = X({
		queryKey: Du,
		enabled: e,
		queryFn: ({ signal: e }) => Ou(e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}), [i, a] = (0, Z.useState)(null), o = (0, Z.useRef)(null);
	(0, Z.useEffect)(() => {
		i && o.current?.focus();
	}, [i]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	let s = Y(), c = r.data, l = c?.library.enabled === !0, u = c?.metadata.enabled === !0, d = c?.product_usage.enabled === !0, f = l || u || d, p = l && u && d, m = c ? c.library.available && c.metadata.available && c.product_usage.available : void 0, h = f && !p, g = c?.library.participation, _ = c?.product_usage.delivery, v = !!(c && (c.library.consent_state === "needs-consent" || c.library.last_sent_at || c.library.last_attempt?.status || g?.pending_state || g?.status && g.status !== "not-attempted" || c.metadata.last_attempt.status || _ || Object.values(c.metadata.name_candidates ?? {}).some(Boolean))), y = (e) => n.setQueryData(Du, e), b = () => void s.run("refresh", Ou, y), x = () => void s.run("preview", async (e) => {
========
	let s = Y(), c = r.data, l = c?.library.enabled === !0, u = c?.metadata.enabled === !0, d = c?.product_usage.enabled === !0, f = l || u || d, p = l && u && d, m = c ? c.library.available && c.metadata.available && c.product_usage.available : void 0, h = f && !p, g = c?.library.participation, _ = c?.product_usage.delivery, v = !!(c && (c.library.consent_state === "needs-consent" || c.library.last_sent_at || c.library.last_attempt?.status || g?.pending_state || g?.status && g.status !== "not-attempted" || c.metadata.last_attempt.status || _ || Object.values(c.metadata.name_candidates ?? {}).some(Boolean))), y = (e) => n.setQueryData(Eu, e), b = () => void s.run("refresh", Du, y), x = () => void s.run("preview", async (e) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	let s = Y(), c = r.data, l = c?.library.enabled === !0, u = c?.metadata.enabled === !0, d = c?.product_usage.enabled === !0, f = l || u || d, p = l && u && d, m = c ? c.library.available && c.metadata.available && c.product_usage.available : void 0, h = f && !p, g = c?.library.participation, _ = c?.product_usage.delivery, v = !!(c && (c.library.consent_state === "needs-consent" || c.library.last_sent_at || c.library.last_attempt?.status || g?.pending_state || g?.status && g.status !== "not-attempted" || c.metadata.last_attempt.status || _ || Object.values(c.metadata.name_candidates ?? {}).some(Boolean))), y = (e) => n.setQueryData(Du, e), b = () => void s.run("refresh", Ou, y), x = () => void s.run("preview", async (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		let [t, n] = await Promise.all([H("/api/configuration/library-sharing/preview", e), H("/api/configuration/seed-sharing/preview", e)]);
		return {
			library: t,
			metadata: n
		};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, a), S = (e) => void s.run("save", (t) => U(Eu, {
========
	}, a), S = (e) => void s.run("save", (t) => U(Tu, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	}, a), S = (e) => void s.run("save", (t) => U(Eu, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		enabled: e,
		...e && i ? {
			consent: !0,
			library: {
				token: i.library.token,
				schema: i.library.schema
			},
			metadata: {
				token: i.metadata.token,
				schema: i.metadata.schema
			}
		} : {}
	}, "POST", t), (e) => {
		y(e), a(null), e.failed?.length || t(J("settings:communitySharing.saved"));
	}, (e) => {
		s.setError(K(e)), r.refetch();
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		/* @__PURE__ */ (0, $.jsx)(Tu, {
========
		/* @__PURE__ */ (0, $.jsx)(wu, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		/* @__PURE__ */ (0, $.jsx)(Tu, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			label: J("settings:communitySharing.enable"),
			description: J("settings:communitySharing.description"),
			selected: f,
			available: m,
			disabled: !c,
			busy: !!s.busy,
			onChange: (e) => e ? x() : S(!1)
		}),
		h ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(Hn, {
				className: "self-start",
				tone: "warning",
				children: J("settings:communitySharing.partial")
			})
		}) : null,
		c && i ? /* @__PURE__ */ (0, $.jsx)("section", {
			"aria-labelledby": "community-sharing-preview",
			children: /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, $.jsx)("h4", {
						id: "community-sharing-preview",
						ref: o,
						tabIndex: -1,
						className: "text-body-semibold text-text-primary",
						children: J("settings:communitySharing.previewTitle")
					}),
					/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:communitySharing.productUsageScope") }),
					/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.previewSummary", {
						count: i.library.data.library.length,
						uncoded: i.library.data.coverage.uncoded_items,
						size: (i.library.bytes / 1024).toFixed(1)
					}) }),
					/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:seedSharing.summary", {
						count: i.metadata.data.claims.length,
						omitted: i.metadata.data.omitted,
						size: (i.metadata.bytes / 1024).toFixed(1)
					}) }),
					/* @__PURE__ */ (0, $.jsx)(Tt, {
						summary: J("settings:communitySharing.previewDetails"),
						children: /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex min-w-0 flex-col gap-6",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							children: [/* @__PURE__ */ (0, $.jsxs)(Au, {
								title: J("settings:communitySharing.study"),
								children: [/* @__PURE__ */ (0, $.jsx)(yu, { value: c.library }), /* @__PURE__ */ (0, $.jsx)(xu, { preview: i.library })]
							}), /* @__PURE__ */ (0, $.jsxs)(Au, {
								title: J("settings:seedSharing.title"),
								children: [/* @__PURE__ */ (0, $.jsx)(Su, {}), /* @__PURE__ */ (0, $.jsx)(wu, { preview: i.metadata })]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
							children: [/* @__PURE__ */ (0, $.jsxs)(ku, {
								title: J("settings:communitySharing.study"),
								children: [/* @__PURE__ */ (0, $.jsx)(vu, { value: c.library }), /* @__PURE__ */ (0, $.jsx)(bu, { preview: i.library })]
							}), /* @__PURE__ */ (0, $.jsxs)(ku, {
								title: J("settings:seedSharing.title"),
								children: [/* @__PURE__ */ (0, $.jsx)(xu, {}), /* @__PURE__ */ (0, $.jsx)(Cu, { preview: i.metadata })]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							})]
						})
					})
				]
			})
		}) : null,
		c?.failed?.length || r.isError || s.error ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: s.error || (c?.failed?.length ? J("settings:communitySharing.saveFailed") : J("settings:communitySharing.readFailed")) })
		}) : null,
		c && !i && v ? /* @__PURE__ */ (0, $.jsx)("div", {
			id: "seedSharing",
			children: /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsxs)(Tt, {
					summary: J("settings:communitySharing.deliveryStatus"),
					children: [
						_ ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:communitySharing.productDelivery." + _.status) }) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						/* @__PURE__ */ (0, $.jsx)(Au, {
							title: J("settings:communitySharing.study"),
							children: /* @__PURE__ */ (0, $.jsx)(bu, { value: c.library })
						}),
						/* @__PURE__ */ (0, $.jsx)(Au, {
							title: J("settings:seedSharing.title"),
							children: /* @__PURE__ */ (0, $.jsx)(Cu, { value: c.metadata })
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
						/* @__PURE__ */ (0, $.jsx)(ku, {
							title: J("settings:communitySharing.study"),
							children: /* @__PURE__ */ (0, $.jsx)(yu, { value: c.library })
						}),
						/* @__PURE__ */ (0, $.jsx)(ku, {
							title: J("settings:seedSharing.title"),
							children: /* @__PURE__ */ (0, $.jsx)(Su, { value: c.metadata })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						})
					]
				})
			})
		}) : null,
		/* @__PURE__ */ (0, $.jsx)(N, {
			status: c && !i && !v ? /* @__PURE__ */ (0, $.jsx)("span", {
				id: "seedSharing",
				children: /* @__PURE__ */ (0, $.jsx)(Hn, {
					"aria-label": J("settings:communitySharing.deliveryStatus"),
					children: J("settings:librarySharing.notSent")
				})
			}) : void 0,
			children: i ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
				/* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					onClick: () => a(null),
					children: J("settings:shared.cancel")
				}),
				/* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					onClick: () => ku(i),
========
					onClick: () => Ou(i),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					onClick: () => ku(i),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					children: J("settings:librarySharing.downloadPreview")
				}),
				p ? null : /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "primary",
					disabled: !m,
					onClick: () => S(!0),
					...W(s.busy === "save"),
					children: J("settings:communitySharing.agree")
				})
			] }) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [v || f || r.isError ? /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				onClick: b,
				...W(s.busy === "refresh"),
				children: J("settings:communitySharing.refresh")
			}) : null, /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				disabled: !c,
				onClick: x,
				...W(s.busy === "preview"),
				children: J(h ? "settings:communitySharing.complete" : "settings:communitySharing.preview")
			})] })
		})
	] });
}
// src/react/settings/remote-reporting-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Mu({ value: e, onChange: t, busy: n = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)(Tu, {
========
function ju({ value: e, onChange: t, busy: n = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)(wu, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Mu({ value: e, onChange: t, busy: n = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)(Tu, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		label: J("settings:dataSharing.reportErrors"),
		description: J("settings:dataSharing.reportErrorsHelp"),
		selected: e.usage && e.errors,
		available: e.available,
		busy: n,
		onChange: (n) => t({
			...e,
			usage: n,
			errors: n
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
function Nu({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), i = Y(), a = Object.values(n.delivery ?? {}).flatMap((e) => e.last_sent_at ? [Date.parse(e.last_sent_at)] : []).filter(Number.isFinite), o = a.length ? Math.max(...a) : null;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(Mu, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
function Mu({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), i = Y(), a = Object.values(n.delivery ?? {}).flatMap((e) => e.last_sent_at ? [Date.parse(e.last_sent_at)] : []).filter(Number.isFinite), o = a.length ? Math.max(...a) : null;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(ju, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			value: n,
			busy: i.busy === "save",
			onChange: (e) => {
				i.run("save", (t) => U("/api/configuration/remote-reporting", {
					usage: e.usage,
					errors: e.errors
				}, "POST", t), (e) => {
					r(e), t(J("settings:diagnosticsReporting.saved"));
				});
			}
		}),
		/* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [/* @__PURE__ */ (0, $.jsxs)(Tt, {
				summary: J("settings:diagnosticsReporting.fieldsAndRules"),
				children: [
					/* @__PURE__ */ (0, $.jsx)(P, { children: q(n.field_codes?.usage ?? "", n.fields.usage) }),
					/* @__PURE__ */ (0, $.jsx)(P, { children: q(n.field_codes?.errors ?? "", n.fields.errors) }),
					/* @__PURE__ */ (0, $.jsx)(P, { children: G(n, "notice") })
				]
			}), o === null ? null : /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:librarySharing.lastSentAt", { date: new Date(o).toLocaleDateString(Yr) }) })]
		}),
		i.error ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: i.error })
		}) : null
	] });
}
// src/react/evilcharts/registry/charts/recharts-pie-chart.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var Pu = 5, Fu = 2e3, Iu = 0, Lu = "80%", Ru = 0, zu = 0, Bu = 0, Vu = 360, Hu = [], Uu = (0, Z.createContext)(null);
function Wu() {
	let e = (0, Z.use)(Uu);
	if (!e) throw Error("Pie chart parts (<Pie />, <Tooltip />, …) must be used within <EvilPieChart />");
	return e;
}
function Gu({ config: e, data: t, dataKey: n, nameKey: r, children: i, className: a, chartProps: o, defaultSelectedSector: s = null, onSelectionChange: c, isLoading: l = !1 }) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var Nu = 5, Pu = 2e3, Fu = 0, Iu = "80%", Lu = 0, Ru = 0, zu = 0, Bu = 360, Vu = [], Hu = (0, Z.createContext)(null);
function Uu() {
	let e = (0, Z.use)(Hu);
	if (!e) throw Error("Pie chart parts (<Pie />, <Tooltip />, …) must be used within <EvilPieChart />");
	return e;
}
function Wu({ config: e, data: t, dataKey: n, nameKey: r, children: i, className: a, chartProps: o, defaultSelectedSector: s = null, onSelectionChange: c, isLoading: l = !1 }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [u, d] = (0, Z.useState)(s), f = (0, Z.useCallback)((e) => {
		if (d(e), e === null) {
			c?.(null);
			return;
		}
		let i = t.find((t) => t[r] === e);
		i && c?.({
			dataKey: e,
			value: i[n]
		});
	}, [
		t,
		n,
		r,
		c
	]), p = (0, Z.useMemo)(() => ({
		config: e,
		data: t,
		dataKey: n,
		nameKey: r,
		isLoading: l,
		selectedSector: u,
		selectSector: f
	}), [
		e,
		t,
		n,
		r,
		l,
		u,
		f
	]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return /* @__PURE__ */ (0, $.jsx)(Uu, {
========
	return /* @__PURE__ */ (0, $.jsx)(Hu, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	return /* @__PURE__ */ (0, $.jsx)(Uu, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		value: p,
		children: /* @__PURE__ */ (0, $.jsxs)(at, {
			className: a,
			config: e,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			children: [/* @__PURE__ */ (0, $.jsx)(Yt, { isLoading: l }), /* @__PURE__ */ (0, $.jsx)(Yc, {
========
			children: [/* @__PURE__ */ (0, $.jsx)(Kt, { isLoading: l }), /* @__PURE__ */ (0, $.jsx)(Jc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			children: [/* @__PURE__ */ (0, $.jsx)(Kt, { isLoading: l }), /* @__PURE__ */ (0, $.jsx)(Yc, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				id: "evil-charts-pie-chart",
				accessibilityLayer: !0,
				...o,
				children: i
			})]
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
var Ku = () => null, qu = (e, t) => {
	let n = null;
	return Z.Children.forEach(e, (e) => {
		if (!(0, Z.isValidElement)(e) || e.type !== Ku) return;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
var Gu = () => null, Ku = (e, t) => {
	let n = null;
	return Z.Children.forEach(e, (e) => {
		if (!(0, Z.isValidElement)(e) || e.type !== Gu) return;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		let { dataKey: r, labelListProps: i } = e.props;
		n = /* @__PURE__ */ (0, $.jsx)(Gt, {
			dataKey: r ?? t,
			stroke: "none",
			fontSize: 12,
			fontWeight: 500,
			fill: "currentColor",
			className: "fill-background",
			...i
		});
	}), n;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, Ju = ({ id: e, config: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: Object.entries(t).map(([t, n]) => {
	let r = Fr(n);
========
}, qu = ({ id: e, config: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: Object.entries(t).map(([t, n]) => {
========
}, Ju = ({ id: e, config: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: Object.entries(t).map(([t, n]) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let r = Mr(n);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	return /* @__PURE__ */ (0, $.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${t}-0)`
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${t}-0)`
		})] }) : Array.from({ length: r }, (e, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${t}-${n}, var(--color-${t}-0))`
			}, i);
		})
	}, `${e}-colors-${t}`);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}) }), Yu = ({ id: e, glowingSectors: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: t.map((t) => /* @__PURE__ */ (0, $.jsxs)("filter", {
========
}) }), Ju = ({ id: e, glowingSectors: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: t.map((t) => /* @__PURE__ */ (0, $.jsxs)("filter", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}) }), Yu = ({ id: e, glowingSectors: t }) => /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: t.map((t) => /* @__PURE__ */ (0, $.jsxs)("filter", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	id: `${e}-glow-${t}`,
	x: "-100%",
	y: "-100%",
	width: "300%",
	height: "300%",
	children: [
		/* @__PURE__ */ (0, $.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "8",
			result: "blur"
		}),
		/* @__PURE__ */ (0, $.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, $.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, $.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, $.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
}, `${e}-glow-${t}`)) }), Xu = Array.from({ length: Pu }, (e, t) => ({
	name: `loading${t}`,
	value: 100 / Pu
})), Zu = (e) => {
	let { index: t = 0, ...n } = e, r = t / Pu * (Fu / 1e3);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return /* @__PURE__ */ (0, $.jsx)(li.g, {
========
}, `${e}-glow-${t}`)) }), Yu = Array.from({ length: Nu }, (e, t) => ({
	name: `loading${t}`,
	value: 100 / Nu
})), Xu = (e) => {
	let { index: t = 0, ...n } = e, r = t / Nu * (Pu / 1e3);
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(oi.g, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		initial: { opacity: .15 },
		animate: { opacity: [
			.15,
			.5,
			.15
		] },
		transition: {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			duration: Fu / 1e3,
========
			duration: Pu / 1e3,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			duration: Fu / 1e3,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			delay: r,
			repeat: 1e400,
			ease: "easeInOut"
		},
		children: /* @__PURE__ */ (0, $.jsx)(Tn, {
			...n,
			fill: "currentColor"
		})
	});
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
Gu.Pie = function({ variant: e = "gradient", innerRadius: t = Iu, outerRadius: n = Lu, cornerRadius: r = Ru, paddingAngle: i = zu, startAngle: a = Bu, endAngle: o = Vu, isClickable: s = !1, glowingSectors: c = Hu, children: l, pieProps: u }) {
	let { config: d, data: f, dataKey: p, nameKey: m, isLoading: h, selectedSector: g, selectSector: _ } = Wu(), v = (0, Z.useId)().replace(/:/g, "");
	if (h) return /* @__PURE__ */ (0, $.jsx)(Vc, {
		data: Xu,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
Wu.Pie = function({ variant: e = "gradient", innerRadius: t = Fu, outerRadius: n = Iu, cornerRadius: r = Lu, paddingAngle: i = Ru, startAngle: a = zu, endAngle: o = Bu, isClickable: s = !1, glowingSectors: c = Vu, children: l, pieProps: u }) {
	let { config: d, data: f, dataKey: p, nameKey: m, isLoading: h, selectedSector: g, selectSector: _ } = Uu(), v = (0, Z.useId)().replace(/:/g, "");
	if (h) return /* @__PURE__ */ (0, $.jsx)(Bc, {
		data: Yu,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		dataKey: "value",
		nameKey: "name",
		innerRadius: t,
		outerRadius: n,
		cornerRadius: r,
		paddingAngle: i,
		startAngle: a,
		endAngle: o,
		strokeWidth: 0,
		isAnimationActive: !1,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		shape: (e) => /* @__PURE__ */ (0, $.jsx)(Zu, { ...e })
	});
	let y = qu(l, p), b = f.map((e) => ({
		...e,
		fill: `url(#${v}-colors-${e[m]})`
	}));
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Vc, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
		shape: (e) => /* @__PURE__ */ (0, $.jsx)(Xu, { ...e })
	});
	let y = Ku(l, p), b = f.map((e) => ({
		...e,
		fill: `url(#${v}-colors-${e[m]})`
	}));
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Bc, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		data: b,
		dataKey: p,
		nameKey: m,
		innerRadius: t,
		outerRadius: n,
		cornerRadius: r,
		paddingAngle: i,
		startAngle: a,
		endAngle: o,
		strokeWidth: 0,
		isAnimationActive: !0,
		style: s ? { cursor: "pointer" } : void 0,
		onClick: (e, t) => {
			if (!s) return;
			let n = f[t]?.[m];
			_(g === n ? null : n);
		},
		shape: (e) => {
			let t = f[e.index ?? 0]?.[m], n = c.includes(t), r = s && g !== null && g !== t;
			return /* @__PURE__ */ (0, $.jsx)(Tn, {
				...e,
				fill: `url(#${v}-colors-${t})`,
				filter: n ? `url(#${v}-glow-${t})` : void 0,
				stroke: i < 0 ? "var(--background)" : "none",
				strokeWidth: i < 0 ? 5 : 0,
				opacity: r ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...u,
		children: y
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}), /* @__PURE__ */ (0, $.jsxs)("defs", { children: [/* @__PURE__ */ (0, $.jsx)(Ju, {
		id: v,
		config: d,
		variant: e
	}), c.length > 0 && /* @__PURE__ */ (0, $.jsx)(Yu, {
		id: v,
		glowingSectors: c
	})] })] });
}, Gu.Label = Ku, Gu.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, nameKey: i } = Wu();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
	}), /* @__PURE__ */ (0, $.jsxs)("defs", { children: [/* @__PURE__ */ (0, $.jsx)(qu, {
		id: v,
		config: d,
		variant: e
	}), c.length > 0 && /* @__PURE__ */ (0, $.jsx)(Ju, {
		id: v,
		glowingSectors: c
	})] })] });
}, Wu.Label = Gu, Wu.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, nameKey: i } = Uu();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return r ? null : /* @__PURE__ */ (0, $.jsx)(lt, {
		defaultIndex: n,
		content: /* @__PURE__ */ (0, $.jsx)(ut, {
			nameKey: i,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, Gu.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, selectedSector: a, selectSector: o } = Wu();
========
}, Wu.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, selectedSector: a, selectSector: o } = Uu();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}, Gu.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, selectedSector: a, selectSector: o } = Wu();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(ot, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, $.jsx)(st, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
}, Gu.Background = function({ variant: e = "dots" }) {
	return /* @__PURE__ */ (0, $.jsx)(it, { variant: e });
};
// src/react/settings/storage-charts.tsx
var Qu = {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
}, Wu.Background = function({ variant: e = "dots" }) {
	return /* @__PURE__ */ (0, $.jsx)(it, { variant: e });
};
// src/react/settings/storage-charts.tsx
var Zu = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	database: "var(--color-chart-1)",
	backups: "var(--color-chart-2)",
	playback: "var(--color-chart-3)",
	thumbnails: "var(--color-chart-4)",
	previews: "var(--color-chart-5)",
	downloads: "var(--color-chart-6)",
	follow_snapshots: "var(--color-chart-7)",
	records: "var(--color-chart-8)",
	project_archives: "var(--color-chart-9)"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, $u = "var(--color-text-tertiary)", ed = {
========
}, Qu = "var(--color-text-tertiary)", $u = {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}, $u = "var(--color-text-tertiary)", ed = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	database: "bg-chart-1",
	backups: "bg-chart-2",
	playback: "bg-chart-3",
	thumbnails: "bg-chart-4",
	previews: "bg-chart-5",
	downloads: "bg-chart-6",
	follow_snapshots: "bg-chart-7",
	records: "bg-chart-8",
	project_archives: "bg-chart-9"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, td = (e) => kr(e);
function nd(e) {
	let t = e.filter((e) => Qu[e.key] && e.bytes > 0).map((e) => ({
========
}, ed = (e) => Er(e);
function td(e) {
	let t = e.filter((e) => Zu[e.key] && e.bytes > 0).map((e) => ({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
}, td = (e) => Er(e);
function nd(e) {
	let t = e.filter((e) => Qu[e.key] && e.bytes > 0).map((e) => ({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		key: e.key,
		target: e.key,
		label: e.label,
		bytes: e.bytes,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		color: Qu[e.key]
	})), n = e.filter((e) => !Qu[e.key]).reduce((e, t) => e + t.bytes, 0);
	return n > 0 ? [...t, {
========
		color: Zu[e.key]
	})), n = e.filter((e) => !Zu[e.key]), r = n.reduce((e, t) => e + t.bytes, 0), i = n.find((e) => e.bytes > 0)?.key ?? "";
	return r > 0 ? [...t, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		key: "rest",
		target: i,
		label: J("settings:storageCharts.rest"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		bytes: n,
		color: $u
	}] : t;
}
function rd({ storage: e }) {
	let t = e.usage, n = nd(t.categories), r = Object.fromEntries(n.map((e) => [e.key, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		label: e.label,
		colors: Gi(e.color)
	}])), i = n.map((e) => ({
========
		bytes: r,
		color: Qu
	}] : t;
}
function nd({ storage: e, onPick: t }) {
	let n = e.usage, r = td(n.categories), i = Object.fromEntries(r.map((e) => [e.key, {
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		label: e.label,
		colors: Ui(e.color)
	}])), a = r.map((e) => ({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		slice: e.key,
		value: e.bytes
	}));
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 md:flex-row md:items-center",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "relative mx-auto size-48 flex-none",
			role: "img",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			"aria-label": J("settings:storageCharts.categoryShare", { size: td(t.total_bytes) }),
			children: [/* @__PURE__ */ (0, $.jsxs)(Gu, {
				data: i,
========
			"aria-label": J("settings:storageCharts.categoryShare", { size: ed(n.total_bytes) }),
			children: [/* @__PURE__ */ (0, $.jsxs)(Wu, {
				data: a,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
				dataKey: "value",
				nameKey: "slice",
				config: i,
				className: "aspect-square size-48 flex-none",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: [/* @__PURE__ */ (0, $.jsx)(Gu.Pie, {
========
				children: [/* @__PURE__ */ (0, $.jsx)(Wu.Pie, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				children: [/* @__PURE__ */ (0, $.jsx)(Gu.Pie, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					innerRadius: "68%",
					outerRadius: "100%",
					paddingAngle: 1,
					cornerRadius: 3
				}), /* @__PURE__ */ (0, $.jsx)(ct, {
					nameKey: "slice",
					hideLabel: !0,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					format: td
========
					format: ed
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					format: td
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				})]
			}), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ (0, $.jsx)("b", {
					className: "text-title-2-medium tabular-nums text-text-primary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: td(t.total_bytes)
========
					children: ed(n.total_bytes)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: td(t.total_bytes)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				}), /* @__PURE__ */ (0, $.jsx)("small", {
					className: "text-caption-1-regular tabular-nums text-text-secondary",
					children: J("settings:storageCharts.fileCount", { count: n.total_files })
				})]
			})]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-wrap gap-x-4 gap-y-1.5",
				"aria-label": J("settings:storageCharts.legend"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: n.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex items-center gap-1.5 text-caption-1-regular text-text-secondary",
					children: [
						/* @__PURE__ */ (0, $.jsx)("i", {
							"aria-hidden": !0,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							className: `${Wn} ${ed[e.key] || "bg-text-tertiary"}`
========
							className: `${Vn} ${ed[e.key] || "bg-text-tertiary"}`
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						}),
						e.label,
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "tabular-nums text-text-primary",
							children: td(e.bytes)
						})
					]
				}, e.key))
			}), /* @__PURE__ */ (0, $.jsx)(id, { storage: e })]
		})]
	});
}
function id({ storage: e }) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
				children: r.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, $.jsx)("i", {
						"aria-hidden": !0,
						className: `${Vn} ${$u[e.key] || "bg-text-tertiary"}`
					}), /* @__PURE__ */ (0, $.jsxs)(Gt, {
						variant: "secondary",
						size: "xs",
						"aria-label": J("settings:storageCharts.showCategory", {
							category: e.label,
							size: ed(e.bytes)
						}),
						onClick: () => t(e.target),
						children: [
							e.label,
							" ",
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "tabular-nums text-text-primary",
								children: ed(e.bytes)
							})
						]
					})]
				}, e.key))
			}), /* @__PURE__ */ (0, $.jsx)(rd, { storage: e })]
		})]
	});
}
function rd({ storage: e }) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (e.total_bytes === null || e.free_bytes === null || !e.usage) return null;
	let t = Math.min(e.usage.total_bytes, e.total_bytes), n = e.free_bytes, r = Math.max(0, e.total_bytes - n - t), i = {
		peach: {
			label: J("settings:storageCharts.peachData"),
			colors: Gi("var(--color-border-focus-ring)")
		},
		others: {
			label: J("settings:storageCharts.otherFiles"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			colors: Gi($u)
========
			colors: Ui(Qu)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			colors: Ui($u)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		free: {
			label: J("settings:storageCharts.free"),
			colors: Gi("var(--color-background-tertiary-default)")
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-caption-1-regular text-text-secondary",
			children: J("settings:storageCharts.diskSummary", {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				total: td(e.total_bytes),
========
				total: ed(e.total_bytes),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				total: td(e.total_bytes),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				systemDrive: e.system_drive ? J("settings:storageCharts.systemDrive") : "",
				share: ((t) => {
					let n = t / e.total_bytes * 100;
					return n < .1 ? J("settings:storageCharts.underTenthPercent") : `${n.toFixed(+(n < 10))}%`;
				})(t),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				free: td(n)
========
				free: ed(n)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				free: td(n)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			})
		}), /* @__PURE__ */ (0, $.jsxs)(jt, {
			data: [{
				disk: J("settings:libraryIcons.hardDrive"),
				peach: t,
				others: r,
				free: n
			}],
			config: i,
			layout: "horizontal",
			stackType: "percent",
			barRadius: 4,
			chartProps: { margin: {
				top: 0,
				right: 0,
				bottom: 0,
				left: 0
			} },
			className: "aspect-auto h-6 flex-none",
			children: [
				/* @__PURE__ */ (0, $.jsx)(jt.YAxis, {
					dataKey: "disk",
					hide: !0
				}),
				/* @__PURE__ */ (0, $.jsx)(jt.XAxis, { hide: !0 }),
				/* @__PURE__ */ (0, $.jsx)(jt.Bar, { dataKey: "peach" }),
				/* @__PURE__ */ (0, $.jsx)(jt.Bar, { dataKey: "others" }),
				/* @__PURE__ */ (0, $.jsx)(jt.Bar, { dataKey: "free" }),
				/* @__PURE__ */ (0, $.jsx)(ct, {
					hideLabel: !0,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					format: td
========
					format: ed
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					format: td
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				})
			]
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
// src/react/components/configuration-fields.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function id({ id: e, label: t, value: n, onChange: r, options: i, isDisabled: a, isInvalid: o, children: s }) {
========
function ad({ id: e, label: t, value: n, onChange: r, options: i, isDisabled: a, isInvalid: o, children: s }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let c = `${e}-label`;
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-1.5",
		children: [
			/* @__PURE__ */ (0, $.jsx)(Vt, {
				id: c,
				elementType: "span",
				children: t
			}),
			/* @__PURE__ */ (0, $.jsx)(Tn, {
				id: e,
				"aria-labelledby": c,
				orientation: "horizontal",
				className: _n,
				value: n,
				onChange: r,
				isDisabled: a,
				isInvalid: o,
				children: i.map((e) => /* @__PURE__ */ (0, $.jsx)(He, {
					value: e.value,
					className: gn,
					children: e.label
				}, e.value))
			}),
			s
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function ad({ prefix: e, suffix: t, unit: n, fieldClassName: r, ...i }) {
========
function od({ prefix: e, suffix: t, unit: n, fieldClassName: r, ...i }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let a = () => /* @__PURE__ */ (0, $.jsx)("span", {
		"aria-hidden": n ? !0 : void 0,
		className: pr("shrink-0 text-body-regular text-text-secondary", n ? "w-10" : "pr-1"),
		children: n ? /* @__PURE__ */ (0, $.jsx)("span", {
			className: "absolute inset-y-0 right-0 flex items-center border-l border-border-button-default px-2",
			children: n
		}) : t
	});
	return /* @__PURE__ */ (0, $.jsx)(F, {
		...i,
		fieldClassName: r,
		leadingAddon: e ? /* @__PURE__ */ (0, $.jsx)("span", {
			className: "shrink-0 pl-1 text-body-regular text-text-secondary",
			children: e
		}) : void 0,
		trailingIcon: n || t ? a : void 0
	});
}
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
// src/react/settings/storage-budget-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var od = [
========
var sd = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	[
		"minimum_free_gib",
		J("settings:storageLimits.reservedSpace"),
		J("settings:storageLimits.reservedSpaceHelp")
	],
	[
		"data_max_gib",
		J("settings:storageLimits.dataLimit"),
		J("settings:storageLimits.dataLimitHelp")
	],
	[
		"cache_max_gib",
		J("settings:storageLimits.cacheLimit"),
		J("settings:storageLimits.cacheLimitHelp")
	]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], od = (e) => !e.trim() || /^\d+$/.test(e.trim()) && Number(e) <= 1048576 ? "" : J("settings:storageLimits.invalidLimit"), sd = (e) => Fi(e.reasons, e.reason_codes?.map((e) => e?.code ?? null), e.reason_codes?.map((e) => e?.params ?? null));
function cd({ initial: e, after: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.policy), a = Y(G(e, "error")), [o, s] = (0, Z.useState)(""), [c, l] = (0, Z.useState)({}), u = il();
========
], sd = (e) => !e.trim() || /^\d+$/.test(e.trim()) && Number(e) <= 1048576 ? "" : J("settings:storageLimits.invalidLimit"), cd = (e) => Mi(e.reasons, e.reason_codes?.map((e) => e?.code ?? null), e.reason_codes?.map((e) => e?.params ?? null));
function ld({ initial: e, after: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.policy), a = Y(G(e, "error")), [o, s] = (0, Z.useState)(""), [c, l] = (0, Z.useState)({}), u = rl();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
], cd = (e) => !e.trim() || /^\d+$/.test(e.trim()) && Number(e) <= 1048576 ? "" : J("settings:storageLimits.invalidLimit"), ld = (e) => Mi(e.reasons, e.reason_codes?.map((e) => e?.code ?? null), e.reason_codes?.map((e) => e?.params ?? null));
function ud({ initial: e, after: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.policy), a = Y(G(e, "error")), [o, s] = (0, Z.useState)(""), [c, l] = (0, Z.useState)({}), u = il();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	(0, Z.useEffect)(() => {
		if (!r?.enabled || e.policy?.external_cache_path) return;
		let t = new AbortController();
		return s(J("settings:storageLimits.readingCloudDrive")), H("/api/configuration/storage/external-cache", t.signal).then((e) => {
			if (t.signal.aborted) return;
			let n = e.path;
			n ? (i((e) => e && !e.external_cache_path ? {
				...e,
				external_cache_path: n
			} : e), s(J("settings:storageLimits.cacheDetected"))) : s(J("settings:storageLimits.cloudDriveMissing"));
		}).catch((e) => {
			t.signal.aborted || s(J("settings:storageLimits.cacheReadFailed", { error: K(e) }));
		}), () => t.abort();
	}, [r?.enabled, e.policy?.external_cache_path]);
	let d = (e, t) => i((n) => n && {
		...n,
		[e]: t
	}), f = e.last_check;
	if (!r) return /* @__PURE__ */ (0, $.jsx)(R, {
		title: J("settings:storageLimits.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(j, { children: a.error || J("settings:storageLimits.loadFailed") }) })
	});
	let p = (e) => {
		let t = c[e] ?? (r[e] ? String(r[e]) : "");
		return {
			"data-settings-field": e,
			value: t,
			validationBehavior: "aria",
			isInvalid: !!u.errors[e],
			hint: u.errors[e],
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			onBlur: () => u.update(e, sd(t)),
========
			onBlur: () => u.update(e, cd(t)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			onChange: (t) => {
				l((n) => ({
					...n,
					[e]: t
				})), u.update(e);
			}
		};
	};
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "storageBudgetSettings",
		title: J("settings:storageLimits.title"),
		onSubmit: (e) => {
			e.preventDefault();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			let o = r.enabled ? od.map(([e]) => e) : [];
			r.enabled && r.external_cache_path && o.push("external_cache_max_gib");
			let c = Object.fromEntries(o.map((e) => [e, sd(p(e).value)]));
========
			let o = r.enabled ? sd.map(([e]) => e) : [];
			r.enabled && r.external_cache_path && o.push("external_cache_max_gib");
			let c = Object.fromEntries(o.map((e) => [e, cd(p(e).value)]));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			if (!u.check(e.currentTarget, c)) return;
			let d = {
				...r,
				...Object.fromEntries(o.map((e) => [e, Number(p(e).value)]))
			};
			a.run("save", (e) => U("/api/configuration/storage/policy", d, "POST", e), (e) => {
				l({}), i(e.budget?.policy ?? d), s(""), t(e), n(J("settings:storageLimits.saved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:storageLimits.enable"),
				description: J("settings:storageLimits.enableHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": J("settings:storageLimits.enable"),
					isSelected: r.enabled,
					isDisabled: !!a.busy,
					onChange: (e) => d("enabled", e)
				})
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			}), r.enabled ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [od.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(z, {
				label: t,
				description: n,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: /* @__PURE__ */ (0, $.jsx)(_t, {
========
				children: /* @__PURE__ */ (0, $.jsx)(ad, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			}), r.enabled ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [sd.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(z, {
				label: t,
				description: n,
				children: /* @__PURE__ */ (0, $.jsx)(od, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					"aria-label": J("settings:storageLimits.limitGib", { label: t }),
					unit: "GiB",
					inputMode: "numeric",
					pattern: "[0-9]*",
					size: "small",
					className: "w-32 shrink-0",
					placeholder: J(e === "minimum_free_gib" ? "settings:shared.auto" : "settings:shared.noLimit"),
					...p(e),
					isDisabled: !!a.busy
				})
			}, e)), /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:storageLimits.autoClean"),
				description: J("settings:storageLimits.autoCleanHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": J("settings:storageLimits.autoClean"),
					isSelected: r.auto_clean,
					isDisabled: !!a.busy,
					onChange: (e) => d("auto_clean", e)
				})
			})] }) : null] }),
			r.enabled ? /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, $.jsx)(F, {
						label: J("settings:storageLimits.externalCache"),
						hint: o || J("settings:storageLimits.externalCacheHelp"),
						value: r.external_cache_path,
						size: "small",
						className: "w-full",
						placeholder: J("settings:shared.notSet"),
						onChange: (e) => d("external_cache_path", e),
						isDisabled: !!a.busy
					}),
					r.external_cache_path ? /* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
						label: J("settings:storageLimits.externalCacheLimit"),
						description: J("settings:storageLimits.externalCacheLimitHelp"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: /* @__PURE__ */ (0, $.jsx)(_t, {
========
						children: /* @__PURE__ */ (0, $.jsx)(ad, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: /* @__PURE__ */ (0, $.jsx)(od, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							"aria-label": J("settings:storageLimits.externalCacheLimitGib"),
							unit: "GiB",
							size: "small",
							className: "w-32 shrink-0",
							placeholder: J("settings:shared.noLimit"),
							inputMode: "numeric",
							pattern: "[0-9]*",
							...p("external_cache_max_gib"),
							isDisabled: !!a.busy
						})
					}) }) : null,
					/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:storageLimits.limitsHelp") }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					f?.paused ? /* @__PURE__ */ (0, $.jsx)(j, { children: J("settings:storageLimits.pausedWithReasons", { reasons: cd(f).join(J("shell:format.semicolonSeparator")) }) }) : null,
========
					f?.paused ? /* @__PURE__ */ (0, $.jsx)(j, { children: J("settings:storageLimits.pausedWithReasons", { reasons: ld(f).join(J("shell:format.semicolonSeparator")) }) }) : null,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					a.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: a.error }) : null
				]
			}) : a.error ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(j, { children: a.error }) }) : null,
			/* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				...W(a.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/settings/storage-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ld = "/api/configuration/storage", ud = 1500, dd = 36e5, fd = 864e5, pd = (e) => e instanceof Ye && ir(e.body)?.target || K(e);
function md(e) {
========
var ud = "/api/configuration/storage", dd = 1500, fd = 36e5, pd = 864e5, md = (e) => e instanceof Ye && tr(e.body)?.target || K(e);
function hd(e) {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var dd = "/api/configuration/storage", fd = 1500, pd = 36e5, md = 864e5, hd = (e) => e instanceof Ye && tr(e.body)?.target || K(e);
function gd(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (e.free_bytes === null || e.total_bytes === null) return J("settings:shared.notFound");
	let t = J("settings:storageSpace.diskFreeOfTotal", {
		free: kr(e.free_bytes),
		total: kr(e.total_bytes)
	});
	return e.system_drive ? J("settings:storageSpace.systemDriveSuffix", { summary: t }) : t;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var gd = (e) => e.cleanable && e.reclaimable > 0, _d = (e) => ({
========
var _d = (e) => e.cleanable && e.reclaimable > 0, vd = (e) => ({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	...e,
	label: q(`storage.category.${e.key}.label`, e.label),
	description: q(`storage.category.${e.key}.description`, e.description),
	note: q(`storage.category.${e.key}.note`, e.note)
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}), vd = (e) => [G(e, "message"), ...(e.notes ?? []).map((t, n) => q(e.note_codes?.[n]?.code ?? "", t, e.note_codes?.[n]?.params))], yd = (e) => ({
	text: G(e, "text"),
	command: G(e, "command")
});
function bd({ job: e }) {
========
}), yd = (e) => [G(e, "message"), ...(e.notes ?? []).map((t, n) => q(e.note_codes?.[n]?.code ?? "", t, e.note_codes?.[n]?.params))], bd = (e) => ({
	text: G(e, "text"),
	command: G(e, "command")
});
function xd({ job: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.files || 0, n = e.expected_files || 0, r = {
		files: /* @__PURE__ */ (0, $.jsx)(Je, { value: t }),
		size: /* @__PURE__ */ (0, $.jsx)(Je, {
			value: e.bytes || 0,
			format: kr
		})
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-live": "polite",
		className: "flex flex-col gap-2",
		children: [n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(dn, {
			label: J("settings:storageSpace.measureProgress"),
			value: Math.min(t, n * .99),
			max: n
		}), /* @__PURE__ */ (0, $.jsx)(P, { children: Ki("settings:storageSpace.measuringOfLast", {
			count: t,
			expected: n
		}, r) })] }) : /* @__PURE__ */ (0, $.jsx)(Ke, {
			kind: "radar",
			label: J("settings:storageSpace.measuringLabel")
		}), n ? null : /* @__PURE__ */ (0, $.jsx)(P, { children: Ki("settings:storageSpace.measuring", { count: t }, r) })]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var xd = /* @__PURE__ */ new Set([
========
var Sd = /* @__PURE__ */ new Set([
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	"follow_snapshots",
	"source_snapshots",
	"project_archives"
]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Sd({ category: e, selected: t, disabled: n, onToggle: r }) {
	let i = gd(e), a = e.key === "follow_snapshots", o = a || e.key === "project_archives", s = e.cleanable ? e.reclaimable > 0 ? J("settings:storageSpace.afterCleanup", { effect: e.note }) : J("settings:storageSpace.nothingToClean") : o ? e.note : J("settings:storageSpace.cannotClean", { reason: e.note });
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-category": e.key,
		tabIndex: -1,
		className: "flex min-h-13 w-full scroll-mt-20 items-start gap-3 border-b border-separator-border py-2.5 pr-3 outline-none last:border-b-0",
========
function Cd({ category: e, selected: t, disabled: n, onToggle: r }) {
	let i = _d(e), a = e.key === "follow_snapshots", o = a || e.key === "project_archives", s = e.cleanable ? e.reclaimable > 0 ? J("settings:storageSpace.afterCleanup", { effect: e.note }) : J("settings:storageSpace.nothingToClean") : o ? e.note : J("settings:storageSpace.cannotClean", { reason: e.note });
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-category": e.key,
		className: pr(ga, "items-start justify-start gap-3"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		children: [
			e.cleanable ? /* @__PURE__ */ (0, $.jsx)(dt, {
				"aria-label": J("settings:storageSpace.cleanCategory", { category: e.label }),
				isSelected: t,
				isDisabled: !i || n,
				onChange: r,
				className: "mt-0.5"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: "w-4 shrink-0"
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col gap-0.5",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("p", {
						className: "flex items-center gap-2 text-body-regular text-text-primary",
						children: [/* @__PURE__ */ (0, $.jsx)("i", {
							"aria-hidden": !0,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							className: `size-2.5 shrink-0 rounded-xs ${ed[e.key] || "bg-text-tertiary"}`
========
							className: `size-2.5 shrink-0 rounded-xs ${$u[e.key] || "bg-text-tertiary"}`
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
							className: `size-2.5 shrink-0 rounded-xs ${ed[e.key] || "bg-text-tertiary"}`
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						}), /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": `storage.category.${e.key}.label`,
							children: e.label
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						"data-copy-key": `storage.category.${e.key}.description`,
						className: "text-body-2-regular text-text-secondary",
						children: e.description
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						"data-copy-key": `storage.category.${e.key}.${e.cleanable && !i ? "empty" : "note"}`,
						className: "text-caption-1-regular text-text-tertiary",
						children: s
					}),
					a ? /* @__PURE__ */ (0, $.jsx)(Jt, {
						href: `${mn}#repair-item-follow-evidence`,
						size: "xs",
						trailingIcon: Kr,
						className: "mt-1 self-start whitespace-normal",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "storageSpace.reviewFollowSnapshots",
							children: J("settings:storageSpace.reviewFollowSnapshots")
						})
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex shrink-0 flex-col items-end gap-0.5 text-right",
				children: [/* @__PURE__ */ (0, $.jsx)(Je, {
					value: e.bytes,
					format: kr,
					className: "text-body-regular text-text-primary"
				}), i ? /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: [
						J("settings:storageSpace.canFree"),
						" ",
						kr(e.reclaimable)
					]
				}) : null]
			})
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Cd({ initial: e, receipt: t, active: n = !0 }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(/* @__PURE__ */ new Set()), l = Y(), u = r.job.state !== "idle", d = (0, Z.useRef)(u), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(null);
	(0, Z.useEffect)(() => {
		n && !f.current && (f.current = !0, e.usage || e.job.state !== "idle" || document.body.classList.contains("peach-guiding") || l.run("measure", (e) => U(`${ud}/measure`, {}, "POST", e), i));
========
function wd({ initial: e, receipt: t, active: n = !0 }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(/* @__PURE__ */ new Set()), l = Y(), u = r.job.state !== "idle", d = (0, Z.useRef)(u), f = (0, Z.useRef)(!1);
	(0, Z.useEffect)(() => {
		n && !f.current && (f.current = !0, e.usage || e.job.state !== "idle" || document.body.classList.contains("peach-guiding") || l.run("measure", (e) => U(`${dd}/measure`, {}, "POST", e), i));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}, [
		n,
		e,
		l.run
	]), (0, Z.useEffect)(() => {
		if (!u) return;
		let e = new AbortController();
		return mi({
			signal: e.signal,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			everyMs: dd,
			limitMs: fd,
			read: (e) => H(ud, e),
========
			everyMs: fd,
			limitMs: pd,
			read: (e) => H(dd, e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			apply: i,
			done: (e) => e.job.state === "idle"
		}), () => e.abort();
	}, [u]), (0, Z.useEffect)(() => {
		u ? d.current = !0 : d.current && (d.current = !1, c(/* @__PURE__ */ new Set()), r.job.error || t(G(r.job, "message") || J("settings:storageSpace.measured")));
	}, [u]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	let m = () => void l.run("measure", (e) => U(`${ud}/measure`, {}, "POST", e), i), h = r.usage && {
		...r.usage,
		categories: r.usage.categories.map(_d)
	}, g = h?.categories.filter(gd) ?? [], _ = g.filter((e) => s.has(e.key)), v = (e, t) => {
========
	let p = () => void l.run("measure", (e) => U(`${dd}/measure`, {}, "POST", e), i), m = r.usage && {
		...r.usage,
		categories: r.usage.categories.map(vd)
	}, h = m?.categories.filter(_d) ?? [], g = h.filter((e) => s.has(e.key)), _ = (e, t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		if (!e.length) return;
		let n = e.reduce((e, t) => e + t.reclaimable, 0);
		fr({
			title: t,
			body: J("settings:storageSpace.cleanBody", {
				size: kr(n),
				items: ni(e.map((e) => J("settings:storageSpace.cleanItem", {
					label: e.label,
					size: kr(e.reclaimable),
					effect: e.note
				})))
			}),
			confirmLabel: J("settings:storageSpace.cleanSize", { size: kr(n) }),
			holdToConfirm: !0,
			danger: e.some((e) => e.key === "backups"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			onConfirm: async () => i(await U(`${ud}/clean`, { categories: e.map((e) => e.key) }))
========
			onConfirm: async () => i(await U(`${dd}/clean`, { categories: e.map((e) => e.key) }))
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, v = () => void l.run("relocate", async (e) => {
		let t = await fi(r.data_root, (t) => U(tn, t, "POST", e), "data");
========
	}, y = () => void l.run("relocate", async (e) => {
		let t = await li(r.data_root, (t) => U(Qt, t, "POST", e), "data");
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		if (!t) return;
		let n = r.usage ? kr(r.usage.total_bytes) : "";
		await fr({
			title: J("settings:storageSpace.moveDataDirectory"),
			body: J("settings:storageSpace.moveConfirm", {
				size: n,
				from: r.data_root,
				to: t
			}),
			confirmLabel: J("settings:storageSpace.moveDataDirectory"),
			onConfirm: async () => {
				try {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					o(Ii(await U(`${ld}/relocate`, { target: t })));
========
					o(Ni(await U(`${ud}/relocate`, { target: t })));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
				} catch (e) {
					throw Error(md(e));
				}
			}
		});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, () => void 0), y = r.relocation.last, b = y && (y.state === "error" || (y.notes?.length ?? 0) > 0 || Date.now() - y.finished_at * 1e3 < fd), x = m?.categories.find((e) => e.key === r.job.category)?.label, S = a || (r.job.state === "cleaning" ? J("settings:storageSpace.cleaningCategory", { category: x || "" }) : r.job.state === "measuring" ? J("settings:storageSpace.measuringStatus") : g.length ? J("settings:storageSpace.selectedSummary", {
========
					o(Ni(await U(`${dd}/relocate`, { target: t })));
				} catch (e) {
					throw Error(hd(e));
				}
			}
		});
	}, () => void 0), y = r.relocation.last, b = y && (y.state === "error" || (y.notes?.length ?? 0) > 0 || Date.now() - y.finished_at * 1e3 < md), x = m?.categories.find((e) => e.key === r.job.category)?.label, S = a || (r.job.state === "cleaning" ? J("settings:storageSpace.cleaningCategory", { category: x || "" }) : r.job.state === "measuring" ? J("settings:storageSpace.measuringStatus") : g.length ? J("settings:storageSpace.selectedSummary", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		count: g.length,
		size: kr(g.reduce((e, t) => e + t.reclaimable, 0))
	}) : m ? J("settings:storageSpace.measuredAt", { time: (/* @__PURE__ */ new Date(m.measured_at * 1e3)).toLocaleString(Yr) }) : ""), C = u || !!a, w = (e) => (t) => c((n) => {
========
	}, () => void 0), b = r.relocation.last, x = b && (b.state === "error" || (b.notes?.length ?? 0) > 0 || Date.now() - b.finished_at * 1e3 < pd), S = h?.categories.find((e) => e.key === r.job.category)?.label, C = a || (r.job.state === "cleaning" ? J("settings:storageSpace.cleaningCategory", { category: S || "" }) : r.job.state === "measuring" ? J("settings:storageSpace.measuringStatus") : _.length ? J("settings:storageSpace.selectedSummary", {
		count: _.length,
		size: Er(_.reduce((e, t) => e + t.reclaimable, 0))
	}) : h ? J("settings:storageSpace.measuredAt", { time: (/* @__PURE__ */ new Date(h.measured_at * 1e3)).toLocaleString(Kr) }) : ""), w = u || !!a, T = (e) => {
		let t = p.current?.querySelector(`[data-category="${e}"]`);
		if (!t) return;
		let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		t.scrollIntoView({
			behavior: n ? "auto" : "smooth",
			block: "start"
		}), t.focus({ preventScroll: !0 });
	}, E = (e) => (t) => c((n) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)(R, {
		id: "storageSettings",
		guide: "storage",
		title: J("settings:diskUsage.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(It, { children: [/* @__PURE__ */ (0, $.jsx)(M, {
				term: J("settings:shared.dataDirectory"),
				children: /* @__PURE__ */ (0, $.jsx)(sn, {
					path: r.data_root,
					className: "text-body-regular text-text-primary",
					onRevealed: t
				})
			}), /* @__PURE__ */ (0, $.jsx)(M, {
				term: J("settings:diskUsage.disk"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: hd(r)
========
				children: gd(r)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			})] }),
			/* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					r.job.state === "measuring" ? /* @__PURE__ */ (0, $.jsx)(bd, { job: r.job }) : null,
					h?.capacity_error ? /* @__PURE__ */ (0, $.jsxs)(j, { children: [J("settings:storageSpace.capacityIncomplete"), h.capacity_error] }) : null,
					h?.allocated_bytes == null ? null : /* @__PURE__ */ (0, $.jsxs)(P, { children: [
========
					r.job.state === "measuring" ? /* @__PURE__ */ (0, $.jsx)(xd, { job: r.job }) : null,
					m?.capacity_error ? /* @__PURE__ */ (0, $.jsxs)(j, { children: [J("settings:storageSpace.capacityIncomplete"), m.capacity_error] }) : null,
					m?.allocated_bytes == null ? null : /* @__PURE__ */ (0, $.jsxs)(P, { children: [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						J("settings:storageSpace.allocatedOnDisk"),
						" ",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						kr(m.allocated_bytes)
========
						Er(h.allocated_bytes)
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
					] }),
					h ? /* @__PURE__ */ (0, $.jsxs)("div", {
						"data-storage-result": "",
						className: or({
							variant: "outlined",
							padding: "none",
							className: "flex flex-col"
						}),
						children: [/* @__PURE__ */ (0, $.jsx)("div", {
							className: "border-b border-separator-border p-4",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
========
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							children: /* @__PURE__ */ (0, $.jsx)(rd, { storage: m ? {
								...r,
								usage: m
							} : r })
========
							children: /* @__PURE__ */ (0, $.jsx)(nd, {
								storage: h ? {
									...r,
									usage: h
								} : r,
								onPick: T
							})
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							ref: p,
							className: "flex flex-col pl-4",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							children: h.categories.filter((e) => e.files > 0 || !xd.has(e.key)).map((e) => /* @__PURE__ */ (0, $.jsx)(Sd, {
========
							children: m.categories.filter((e) => e.files > 0 || !Sd.has(e.key)).map((e) => /* @__PURE__ */ (0, $.jsx)(Cd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
								category: e,
								selected: s.has(e.key),
								disabled: w,
								onToggle: E(e.key)
							}, e.key))
						})]
					}) : r.job.state === "measuring" ? null : /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:diskUsage.emptyHelp") }),
					r.relocation.available ? null : /* @__PURE__ */ (0, $.jsx)(P, { children: G(r.relocation, "message") }),
					!r.relocation.available && r.relocation.steps?.length ? /* @__PURE__ */ (0, $.jsxs)(Tt, {
						summary: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "settings.storageSpace.moveOnHost",
							children: J("settings:storageSpace.moveOnHost")
						}),
						children: [/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:storageSpace.containerPanel") }), /* @__PURE__ */ (0, $.jsx)(ht, {
							label: J("settings:storageSpace.moveOnHost"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							steps: r.relocation.steps.map(yd)
========
							steps: r.relocation.steps.map(bd)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						})]
					}) : null,
					r.job.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: G(r.job, "message") }) : null,
					l.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: l.error }) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					x && b ? b.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: vd(b).join(J("shell:format.semicolonSeparator")) }) : /* @__PURE__ */ (0, $.jsx)(P, { children: vd(b).join(J("shell:format.semicolonSeparator")) }) : null
========
					b && y ? y.state === "error" ? /* @__PURE__ */ (0, $.jsx)(j, { children: yd(y).join(J("shell:format.semicolonSeparator")) }) : /* @__PURE__ */ (0, $.jsx)(P, { children: yd(y).join(J("shell:format.semicolonSeparator")) }) : null
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(N, {
				status: C ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: a ? "status" : void 0,
					children: C
				}) : null,
				children: [
					h ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						disabled: w || !_.length,
						...W(r.job.state === "cleaning" && _.length > 0),
						onClick: () => v(_, J("settings:storageSpace.cleanSelectedTitle")),
						children: J("settings:storageSpace.cleanSelected")
					}), /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						disabled: w || !g.length,
						onClick: () => v(g, J("settings:storageSpace.cleanAllTitle")),
						children: J("settings:storageSpace.cleanAll")
					})] }) : null,
					r.relocation.available ? /* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						disabled: w || !h,
						onClick: y,
						...W(l.busy === "relocate"),
						children: J("settings:diskUsage.changeLocation")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(A, {
						disabled: !!a || r.job.state === "cleaning",
						onClick: m,
						...W(l.busy === "measure" || r.job.state === "measuring"),
						children: J(h ? "settings:diskUsage.measureAgain" : "settings:diskUsage.measure")
					})
				]
			})
		]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}), r.budget ? /* @__PURE__ */ (0, $.jsx)(ld, {
========
	}), r.budget ? /* @__PURE__ */ (0, $.jsx)(ud, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		initial: r.budget,
		after: i,
		receipt: t
	}) : null] });
}
// src/react/settings/upgrade-repairs.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var wd = {
========
var Td = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	pending: J("settings:upgradeRepairs.pending"),
	running: J("settings:upgradeRepairs.repairing"),
	failed: J("settings:repairCenter.needsRetry"),
	deferred: J("settings:repairCenter.deferred"),
	review: J("settings:upgradeRepairs.needsReview"),
	complete: J("settings:shared.completed"),
	unavailable: J("settings:upgradeRepairs.unavailable")
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}, wd = (e) => Ki("settings:upgradeRepairs.itemCount", { count: e }, { value: /* @__PURE__ */ (0, $.jsx)(Je, { value: e }) });
function Td({ lastCapacityCheckPassed: e = !1 } = {}) {
	let { snapshot: t } = Xi(), [n, r] = (0, Z.useState)(null), i = Y();
========
}, Td = (e) => Wi("settings:upgradeRepairs.itemCount", { count: e }, { value: /* @__PURE__ */ (0, $.jsx)(Je, { value: e }) });
function Ed({ lastCapacityCheckPassed: e = !1 } = {}) {
========
}, Ed = (e) => Wi("settings:upgradeRepairs.itemCount", { count: e }, { value: /* @__PURE__ */ (0, $.jsx)(Je, { value: e }) });
function Dd({ lastCapacityCheckPassed: e = !1 } = {}) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let { snapshot: t } = Ji(), [n, r] = (0, Z.useState)(null), i = Y();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	(0, Z.useEffect)(() => r(null), [t]);
	let a = n ?? t?.repairs, o = a?.state || "pending", s = a?.message_code === "labels.upgradeRepairs.mediaPaused" && e, c = a?.items.reduce((e, t) => e + (t.pending || 0), 0) || 0, l = a?.items.reduce((e, t) => e + (t.failed || 0), 0) || 0, u = a?.items.reduce((e, t) => e + (t.deferred || 0), 0) || 0, d = a?.items.reduce((e, t) => e + (t.review_count || 0), 0) || 0;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "upgradeRepairs",
		title: J("settings:upgradeRepairs.title"),
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: o === "failed" ? "error" : o === "running" ? "progress" : o === "review" ? "warning" : o === "complete" ? "success" : "neutral",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": `upgradeRepairs.${o}.status`,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: wd[o] || J("settings:shared.notFound")
========
				children: Td[o] || J("settings:shared.notFound")
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}, o)
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(It, { children: [
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:upgradeRepairs.toDo"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Td(c) })
				}),
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:shared.failed"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Td(l) })
				}),
				u ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:upgradeRepairs.deferred"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Td(u) })
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:upgradeRepairs.toReview"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Td(d) })
========
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Ed(c) })
				}),
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:shared.failed"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Ed(l) })
				}),
				u ? /* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:upgradeRepairs.deferred"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Ed(u) })
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(M, {
					term: J("settings:upgradeRepairs.toReview"),
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: Ed(d) })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				})
			] }),
			s && !i.error ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:upgradeRepairs.capacityReady") }) }) : a?.message || i.error ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(j, { children: i.error || G(a, "message") }) }) : null,
			o === "running" ? /* @__PURE__ */ (0, $.jsxs)(B, { children: [/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:upgradeRepairs.runningHelp") }), /* @__PURE__ */ (0, $.jsx)(Gn, {})] }) : null,
			o === "deferred" ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:upgradeRepairs.deferredHelp") }) }) : null,
			/* @__PURE__ */ (0, $.jsxs)(N, {
				status: d ? /* @__PURE__ */ (0, $.jsx)(Mt, {
					href: "/api/configuration/upgrade-repairs/review",
					children: J("settings:upgradeRepairs.downloadReviewLog")
				}) : null,
				children: [/* @__PURE__ */ (0, $.jsx)(Jt, {
					href: mn,
					size: "small",
					trailingIcon: Kr,
					children: J("settings:upgradeRepairs.repairCenterLink")
				}), /* @__PURE__ */ (0, $.jsx)(A, {
					size: "small",
					variant: "secondary",
					disabled: !a?.available || o === "running" || !!i.busy || !l && o !== "failed",
					onClick: () => void i.run("retry", (e) => U("/api/configuration/upgrade-repairs/retry", {}, "POST", e), (e) => {
						r(e), sr();
					}),
					children: J("settings:upgradeRepairs.retryFailed")
				})]
			})
		]
	});
}
// src/react/settings/maintenance-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Dd = [
========
var Od = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	["6", J("settings:automaticUpdates.every6Hours")],
	["24", J("settings:automaticUpdates.daily")],
	["168", J("settings:automaticUpdates.weekly")]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Od({ entry: e, children: t }) {
========
function kd({ entry: e, children: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: e.id,
		"aria-labelledby": `${e.id}-title`,
		className: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			id: `${e.id}-title`,
			className: "px-3 text-title-3-medium text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)("span", { children: e.label })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-6",
			children: t
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function kd({ data: e, receipt: t, reopenTutorial: n, active: r }) {
========
function Ad({ data: e, receipt: t, reopenTutorial: n, active: r }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let i = {
		id: "maintenance-updates",
		label: J("settings:maintenanceGroups.updates")
	}, a = {
		id: "maintenance-runtime",
		label: J("settings:maintenanceGroups.runtime")
	}, o = {
		id: "maintenance-backups",
		label: J("settings:maintenanceGroups.backups")
	}, s = {
		id: "maintenance-privacy",
		label: J("settings:maintenanceGroups.privacy")
	}, c = [
		i,
		a,
		...e.storage ? [o] : [],
		s,
		...e.uninstall ? [{
			id: "uninstallPeach",
			label: J("settings:uninstall.title")
		}] : []
	];
	return /* @__PURE__ */ (0, $.jsxs)(wn, {
		inline: !0,
		label: J("settings:configurationPage.contents"),
		entries: c,
		children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsxs)(Od, {
				entry: i,
				children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					e.updates ? /* @__PURE__ */ (0, $.jsx)(fu, {
========
					e.updates ? /* @__PURE__ */ (0, $.jsx)(du, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
						initial: e.updates,
						initialJob: e.update_job
					}) : null,
					e.automatic_updates?.available ? /* @__PURE__ */ (0, $.jsx)(jd, {
						initial: e.automatic_updates,
						receipt: t
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(Ed, { lastCapacityCheckPassed: e.storage?.budget?.last_check?.paused === !1 })
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(Od, {
				entry: a,
				children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					e.startup_supported ?? e.startup?.available ? /* @__PURE__ */ (0, $.jsx)(Fl, {
========
					e.startup_supported ?? e.startup?.available ? /* @__PURE__ */ (0, $.jsx)(Pl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			/* @__PURE__ */ (0, $.jsxs)(kd, {
				entry: i,
				children: [
					e.updates ? /* @__PURE__ */ (0, $.jsx)(fu, {
						initial: e.updates,
						initialJob: e.update_job
					}) : null,
					e.automatic_updates?.available ? /* @__PURE__ */ (0, $.jsx)(Md, {
						initial: e.automatic_updates,
						receipt: t
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(Dd, { lastCapacityCheckPassed: e.storage?.budget?.last_check?.paused === !1 })
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(kd, {
				entry: a,
				children: [
					e.startup_supported ?? e.startup?.available ? /* @__PURE__ */ (0, $.jsx)(Fl, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						active: r,
						initial: e.startup,
						receipt: t
					}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					e.storage ? /* @__PURE__ */ (0, $.jsx)(Ql, { receipt: t }) : null,
					e.storage ? /* @__PURE__ */ (0, $.jsx)(Sd, {
========
					e.storage ? /* @__PURE__ */ (0, $.jsx)(Zl, { receipt: t }) : null,
					e.storage ? /* @__PURE__ */ (0, $.jsx)(Cd, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					e.storage ? /* @__PURE__ */ (0, $.jsx)(Ql, { receipt: t }) : null,
					e.storage ? /* @__PURE__ */ (0, $.jsx)(wd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						initial: e.storage,
						receipt: t,
						active: r
					}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					/* @__PURE__ */ (0, $.jsx)(Md, {
						facts: e.facts,
						receipt: t
					}),
					/* @__PURE__ */ (0, $.jsx)(Ad, {
========
					/* @__PURE__ */ (0, $.jsx)(Nd, {
						facts: e.facts,
						receipt: t
					}),
					/* @__PURE__ */ (0, $.jsx)(jd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						receipt: t,
						reopenTutorial: n
					})
				]
			}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			e.storage ? /* @__PURE__ */ (0, $.jsxs)(Od, {
				entry: o,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: [/* @__PURE__ */ (0, $.jsx)(Ul, { receipt: t }), /* @__PURE__ */ (0, $.jsx)(vu, { receipt: t })]
========
				children: [/* @__PURE__ */ (0, $.jsx)(Hl, { receipt: t }), /* @__PURE__ */ (0, $.jsx)(_u, { receipt: t })]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(Od, {
========
			e.storage ? /* @__PURE__ */ (0, $.jsxs)(kd, {
				entry: o,
				children: [/* @__PURE__ */ (0, $.jsx)(Ul, { receipt: t }), /* @__PURE__ */ (0, $.jsx)(vu, { receipt: t })]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(kd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				entry: s,
				children: [e.remote_reporting ? /* @__PURE__ */ (0, $.jsx)(R, {
					guide: "diagnostics-reporting",
					title: J("settings:dataSharing.diagnosticsTitle"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: /* @__PURE__ */ (0, $.jsx)(Nu, {
========
					children: /* @__PURE__ */ (0, $.jsx)(Mu, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: /* @__PURE__ */ (0, $.jsx)(Nu, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						initial: e.remote_reporting,
						receipt: t
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(R, {
					id: "librarySharing",
					guide: "reporting",
					title: J("settings:dataSharing.communityTitle"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: /* @__PURE__ */ (0, $.jsx)(ju, {
========
					children: /* @__PURE__ */ (0, $.jsx)(Au, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: /* @__PURE__ */ (0, $.jsx)(ju, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						active: r,
						receipt: t
					})
				})]
			}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			e.uninstall ? /* @__PURE__ */ (0, $.jsx)(Nd, {
========
			e.uninstall ? /* @__PURE__ */ (0, $.jsx)(Pd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				uninstall: e.uninstall,
				receipt: t
			}) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ad({ reopenTutorial: e }) {
========
function jd({ reopenTutorial: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)("section", {
		"aria-label": J("settings:tour.guidedTour"),
		className: "w-full",
		children: /* @__PURE__ */ (0, $.jsx)(In, { children: /* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:tour.guidedTour"),
			description: J("settings:tour.reopenDescription"),
			children: /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				onClick: () => void e(),
				children: J("settings:tour.reopen")
			})
		}) }) })
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function jd({ initial: e, receipt: t }) {
========
function Md({ initial: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [n, r] = (0, Z.useState)(e.mode), [i, a] = (0, Z.useState)(e.interval_hours), o = Y(e.error ? G(e, "error") : e.error), s = (r) => {
		r.preventDefault(), e.available && o.run("save", (e) => U("/api/configuration/automatic-updates", {
			mode: n,
			interval_hours: i
		}, "POST", e), () => t(J("settings:shared.settingsSaved")));
	}, c = J(e.available ? "settings:autoUpdate.autoCheckHelp" : "settings:automaticUpdates.needsTray");
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "automaticUpdates",
		guide: "automatic-updates",
		title: J("settings:autoUpdate.title"),
		onSubmit: s,
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [
				/* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:autoUpdate.autoCheck"),
					description: c,
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:autoUpdate.autoCheck"),
						isSelected: n !== "off",
						isDisabled: !e.available,
						onChange: (e) => r(e ? "check" : "off")
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:autoUpdate.frequency"),
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:autoUpdate.frequency"),
						selectedKey: String(i),
						isDisabled: !e.available || n === "off",
						onSelectionChange: (e) => {
							e !== null && a(Number(e));
						},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: Ed.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(Mn, {
========
						children: Dd.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: Od.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							id: e,
							children: t
						}, e))
					})
				}),
				e.download_available ? /* @__PURE__ */ (0, $.jsx)(z, {
					label: J("settings:autoUpdate.autoDownload"),
					description: J("settings:autoUpdate.autoDownloadHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:autoUpdate.autoDownload"),
						isSelected: n === "download",
						isDisabled: !e.available || !e.download_available || n === "off",
						onChange: (e) => r(e ? "download" : "check")
					})
				}) : null
			] }),
			o.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: o.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				disabled: !e.available,
				...W(o.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Md({ facts: e, receipt: t }) {
========
function Nd({ facts: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [n, r] = (0, Z.useState)(null), i = n ?? e, a = Y(), o = (e) => void a.run(e, (t) => U("/api/configuration/media-tools", { tool: e }, "POST", t), (e) => {
		r(e.facts.map(ai)), t(Ii(e) || e.message);
	});
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "facts",
		title: J("settings:runtimeInfo.title"),
		children: [/* @__PURE__ */ (0, $.jsx)(It, { children: i.map(({ term: e, value: t, install_tool: n, download_url: r, download_label: i }) => /* @__PURE__ */ (0, $.jsx)(M, {
			term: e,
			children: n ? /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0",
					children: t
				}), /* @__PURE__ */ (0, $.jsx)(A, {
					size: "small",
					className: "shrink-0",
					onClick: () => o(n),
					...W(a.busy === n),
					children: J("settings:shared.install")
				})]
			}) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [t, r ? /* @__PURE__ */ (0, $.jsx)(Mt, {
				href: r,
				children: i
			}) : null] })
		}, e)) }), a.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: a.error }) : null]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Md({ uninstall: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(!1), i = e.full_available && n, [a, o] = (0, Z.useState)(""), s = () => void fr({
========
function Nd({ uninstall: e, receipt: t }) {
========
function Pd({ uninstall: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [n, r] = (0, Z.useState)(!1), i = e.full_available && n, [a, o] = (0, Z.useState)(""), s = () => void lr({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		title: J("settings:uninstall.title"),
		holdToConfirm: !0,
		danger: !0,
		body: J(i ? "settings:uninstall.confirmFull" : "settings:uninstall.confirmAppOnly"),
		confirmLabel: J("settings:uninstall.title"),
		onConfirm: async () => {
			let e = await U("/api/configuration/uninstall", {
				delete_data: i,
				confirmation: "uninstall-peach"
			});
			o(Ii(e) || e.message);
		}
	}), c = a || G(e, "message");
	if (!e.available) return /* @__PURE__ */ (0, $.jsx)(R, {
		id: "uninstallPeach",
		guide: "uninstall",
		title: J("settings:uninstall.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: c }) })
	});
	let l = [.../* @__PURE__ */ new Set([e.data_root, ...e.directories])];
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "uninstallPeach",
		guide: "uninstall",
		title: J("settings:uninstall.title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:uninstall.help") }) }),
			e.full_available ? /* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:uninstall.full"),
				description: J("settings:uninstall.fullHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": J("settings:uninstall.full"),
					isSelected: i,
					isDisabled: !!a,
					onChange: r
				})
			}) }) : null,
			/* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(Tt, {
					summary: J("settings:shared.dataDirectory"),
					children: l.map((e) => /* @__PURE__ */ (0, $.jsx)(sn, {
						path: e,
						className: "text-body-2-regular text-text-secondary",
						onRevealed: t
					}, e))
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(N, {
				status: c ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: a ? "status" : void 0,
					children: c
				}) : null,
				children: /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					disabled: !!a,
					onClick: s,
					children: J("settings:uninstall.title")
				})
			})
		]
	});
}
// src/react/restart-redirect.ts
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Pd = 8e3, Fd = [
========
var Fd = 8e3, Id = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	{
		name: J("settings:cloudDriveGuide.tierHdd"),
		cache: "10–20 GiB",
		read: "256 / 128 KB",
		task: J("settings:cloudDriveGuide.tasksOne")
	},
	{
		name: J("settings:cloudDriveGuide.tierSata"),
		cache: "20–50 GiB",
		read: "256 / 128 KB",
		task: J("settings:cloudDriveGuide.tasksOneToTwo")
	},
	{
		name: J("settings:cloudDriveGuide.tierNvme"),
		cache: "50–100 GiB",
		read: "256 / 128 KB",
		task: J("settings:cloudDriveGuide.tasksTwoPlus")
	}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], Id = [
========
], Ld = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	["cache", J("settings:cloudDriveGuide.cacheLimit")],
	["read", J("settings:cloudDriveGuide.readLength")],
	["task", J("settings:cloudDriveGuide.concurrentVideos")]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ld() {
========
function Rd() {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: "@container flex flex-col gap-3",
		children: /* @__PURE__ */ (0, $.jsxs)(Tt, {
			summary: J("settings:cloudDriveGuide.title"),
			children: [
				/* @__PURE__ */ (0, $.jsxs)(P, { children: [J("settings:cloudDriveGuide.mountFirst"), /* @__PURE__ */ (0, $.jsx)(Mt, {
					href: "https://www.clouddrive2.com/help.html",
					children: J("settings:cloudDriveGuide.mountHelp")
				})] }),
				/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudDriveGuide.cacheHelp") }),
				/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudDriveGuide.writeAccess") }),
				/* @__PURE__ */ (0, $.jsx)("ul", {
					"aria-label": J("settings:cloudDriveGuide.tiersLabel"),
					className: "flex flex-col gap-2",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: Fd.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
========
					children: Id.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						className: "flex flex-col gap-2 rounded-2lg border border-separator-border bg-background-primary-default p-3",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-medium text-text-primary",
							children: e.name
						}), /* @__PURE__ */ (0, $.jsx)("dl", {
							className: "inline-grid grid-cols-1 gap-2 @md:grid-cols-3",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							children: Id.map(([t, n]) => /* @__PURE__ */ (0, $.jsxs)("div", {
========
							children: Ld.map(([t, n]) => /* @__PURE__ */ (0, $.jsxs)("div", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
								className: "flex flex-col",
								children: [/* @__PURE__ */ (0, $.jsx)("dt", {
									className: "text-caption-1-regular text-text-secondary",
									children: n
								}), /* @__PURE__ */ (0, $.jsx)("dd", {
									className: "text-body-regular text-text-primary",
									children: e[t]
								})]
							}, t))
						})]
					}, e.name))
				}),
				/* @__PURE__ */ (0, $.jsxs)("ul", {
					className: "flex list-disc flex-col gap-1 pl-5 text-body-2-regular text-text-secondary",
					children: [
						/* @__PURE__ */ (0, $.jsx)("li", { children: J("settings:cloudDriveGuide.cacheSettingsTip") }),
						/* @__PURE__ */ (0, $.jsx)("li", { children: J("settings:cloudDriveGuide.readLengthTip") }),
						/* @__PURE__ */ (0, $.jsx)("li", { children: J("settings:cloudDriveGuide.cacheTypesTip") })
					]
				}),
				/* @__PURE__ */ (0, $.jsx)(P, { children: /* @__PURE__ */ (0, $.jsx)(Mt, {
					href: Si("guide/CLOUDDRIVE.md"),
					children: J("settings:cloudDriveGuide.fullGuide")
				}) })
			]
		})
	});
}
// src/react/settings/cloud-proxy-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Rd = "/api/configuration/cloud-proxies", zd = (e) => e.mode === "http" || e.mode === "socks5", Bd = (e) => !e.trim() || e.trim().length > 253 || /[/@?#\s]/.test(e.trim()) ? q("errors.clouddriveProxy.hostOnly", "") : "", Vd = (e) => !/^\d+$/.test(e.trim()) || Number(e) < 1 || Number(e) > 65535 ? q("errors.clouddriveProxy.portRange", "") : "", Hd = [
========
var zd = "/api/configuration/cloud-proxies", Bd = (e) => e.mode === "http" || e.mode === "socks5", Vd = (e) => !e.trim() || e.trim().length > 253 || /[/@?#\s]/.test(e.trim()) ? q("errors.clouddriveProxy.hostOnly", "") : "", Hd = (e) => !/^\d+$/.test(e.trim()) || Number(e) < 1 || Number(e) > 65535 ? q("errors.clouddriveProxy.portRange", "") : "", Ud = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	[
		"direct",
		J("settings:cloudProxy.direct"),
		"globe"
	],
	[
		"system",
		J("settings:shared.followSystem"),
		"monitor"
	],
	[
		"http",
		J("settings:cloudProxy.http"),
		"network"
	],
	[
		"socks5",
		J("settings:cloudProxy.socks5"),
		"network"
	]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Hd({ receipt: e }) {
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(!0), a = (0, Z.useRef)(/* @__PURE__ */ new Set()), o = (0, Z.useRef)(/* @__PURE__ */ new Set()), [s, c] = (0, Z.useState)(!1), l = (0, Z.useRef)(() => void 0), u = Y(), { checked: d, checkFailed: f } = ga(), p = (e) => {
		o.current.size || u.run("refresh", (e) => H(Ld, e), (t) => {
========
function Ud({ receipt: e }) {
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(!0), a = (0, Z.useRef)(/* @__PURE__ */ new Set()), o = (0, Z.useRef)(/* @__PURE__ */ new Set()), [s, c] = (0, Z.useState)(!1), l = (0, Z.useRef)(() => void 0), u = Y(), { checked: d, checkFailed: f } = ma(), p = (e) => {
		o.current.size || u.run("refresh", (e) => H(Rd, e), (t) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Wd({ receipt: e }) {
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(!0), a = (0, Z.useRef)(/* @__PURE__ */ new Set()), o = (0, Z.useRef)(/* @__PURE__ */ new Set()), [s, c] = (0, Z.useState)(!1), l = (0, Z.useRef)(() => void 0), u = Y(), { checked: d, checkFailed: f } = ma(), p = (e) => {
		o.current.size || u.run("refresh", (e) => H(zd, e), (t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			a.current.clear(), n(t), i(!1), e && d(J("settings:cloudProxy.refreshed"));
		}, (t) => {
			let n = t instanceof Error ? t.message : J("settings:cloudProxy.loadFailed");
			i(!1), u.setError(n), e && f(J("settings:cloudProxy.title"), n);
		});
	};
	return l.current = () => p(!1), (0, Z.useEffect)(() => {
		l.current();
		let e = () => {
			a.current.size || l.current();
		};
		return window.addEventListener("focus", e), () => window.removeEventListener("focus", e);
	}, []), (0, Z.useEffect)(() => {
		if (!t) return;
		let e = (e) => e.mode === "http" || e.mode === "socks5";
		xi("cloudProxy", {
			configured: t.configured !== !1,
			unlinked: t.unlinked?.length ?? 0,
			accounts: t.accounts.map((t) => [e(t.data), e(t.api)])
		});
	}, [t]), r ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:cloudProxy.loading"),
		html: cr
	}) : /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "cloud-proxy",
		title: J("settings:cloudProxy.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [/* @__PURE__ */ (0, $.jsx)(P, { children: Qe }), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			children: [
				u.error ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "error",
					title: J("settings:cloudProxy.readFailedTitle"),
					action: /* @__PURE__ */ (0, $.jsx)(Jt, {
						href: "/settings/downloads",
						size: "small",
						children: J("settings:cloudProxy.downloadSettingsLink")
					}),
					children: u.error
				}) : null,
				t?.configured === !1 ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "neutral",
					action: /* @__PURE__ */ (0, $.jsx)(Jt, {
						href: "/settings/downloads",
						size: "small",
						children: J("settings:cloudProxy.downloadSettingsLink")
					}),
					children: J("settings:cloudProxy.notConfigured")
				}) : t?.accounts.length === 0 && !t.unlinked?.length ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudProxy.noLibraries") }) : null,
				t?.unlinked?.map((e) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(Rt, { children: /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "inline-flex items-center gap-2",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: ka(e.location) }), e.name]
					}) }), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudProxy.unmatched") })]
				}, e.root)),
				t?.accounts.map((t) => /* @__PURE__ */ (0, $.jsx)(Wd, {
========
						children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: ka(e.location) }), e.name]
					}) }), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudProxy.unmatched") })]
				}, e.root)),
				t?.accounts.map((t) => /* @__PURE__ */ (0, $.jsx)(Gd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					initial: t,
					receipt: e,
					onDirty: () => a.current.add(t.id),
					onSaving: (e) => {
						e ? o.current.add(t.id) : o.current.delete(t.id), c(!!o.current.size);
					},
					onSaved: (e) => {
						a.current.delete(e.id), n((t) => t && {
							...t,
							accounts: t.accounts.map((t) => t.id === e.id ? e : t)
						});
					}
				}, t.id + t.revision))
			]
		})] }), /* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
			variant: "secondary",
			disabled: s,
			onClick: () => p(!0),
			...W(u.busy === "refresh"),
			children: J("settings:shared.reload")
		}) })]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ud({ initial: e, receipt: t, onDirty: n, onSaved: r, onSaving: i }) {
	let [a, o] = (0, Z.useState)(e), [s, c] = (0, Z.useState)([]), [l, u] = (0, Z.useState)({}), d = il(), f = ni(a.libraries?.map((e) => e.name) ?? []) || a.name, p = Y(), m = (e, t) => {
========
function Wd({ initial: e, receipt: t, onDirty: n, onSaved: r, onSaving: i }) {
	let [a, o] = (0, Z.useState)(e), [s, c] = (0, Z.useState)([]), [l, u] = (0, Z.useState)({}), d = rl(), f = $r(a.libraries?.map((e) => e.name) ?? []) || a.name, p = Y(), m = (e, t) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Gd({ initial: e, receipt: t, onDirty: n, onSaved: r, onSaving: i }) {
	let [a, o] = (0, Z.useState)(e), [s, c] = (0, Z.useState)([]), [l, u] = (0, Z.useState)({}), d = il(), f = $r(a.libraries?.map((e) => e.name) ?? []) || a.name, p = Y(), m = (e, t) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		o((n) => ({
			...n,
			[e]: t
		})), c((t) => t.includes(e) ? t : [...t, e]), n();
	}, h = (e) => l[e] ?? String(a[e].port || "");
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": J("settings:cloudProxy.accountForm", { name: f }),
		onSubmit: (e) => {
			e.preventDefault();
			let n = {}, l = {};
			for (let e of s) {
				let t = a[e];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				zd(t) && (n[`${e}-host`] = Bd(t.host), n[`${e}-port`] = Vd(h(e))), l[e] = {
					...t,
					port: zd(t) ? Number(h(e)) : t.port
				};
			}
			d.check(e.currentTarget, n) && (i(!0), p.run("save", (e) => U(Rd, {
========
				Bd(t) && (n[`${e}-host`] = Vd(t.host), n[`${e}-port`] = Hd(h(e))), l[e] = {
					...t,
					port: Bd(t) ? Number(h(e)) : t.port
				};
			}
			d.check(e.currentTarget, n) && (i(!0), p.run("save", (e) => U(zd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				id: a.id,
				revision: a.revision,
				...l
			}, "POST", e), (e) => {
				o(e), u({}), c([]), r(e), t(J("settings:cloudProxy.saved"));
			}).finally(() => i(!1)));
		},
		className: "flex min-w-0 flex-col gap-4 border-t border-separator-border pt-4",
		children: [
			/* @__PURE__ */ (0, $.jsx)(Rt, { children: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "inline-flex items-center gap-2",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: ka(a.libraries?.[0]?.location || (a.cloud === "115open" ? "115" : a.cloud.toLowerCase())) }), f]
========
				children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: ka(a.libraries?.[0]?.location || (a.cloud === "115open" ? "115" : a.cloud.toLowerCase())) }), f]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}) }),
			/* @__PURE__ */ (0, $.jsxs)(P, { children: [
				a.name,
				" · ",
				a.path
			] }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			["data", "api"].map((e) => /* @__PURE__ */ (0, $.jsx)(Gd, {
========
			["data", "api"].map((e) => /* @__PURE__ */ (0, $.jsx)(Kd, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				kind: e,
				label: J(e === "data" ? "settings:cloudProxy.dataProxy" : "settings:cloudProxy.apiProxy"),
				value: a[e],
				port: h(e),
				validation: d,
				disabled: !a.writable || !!p.busy,
				onChange: (t) => m(e, t),
				onPortChange: (t) => {
					u((n) => ({
						...n,
						[e]: t
					})), m(e, a[e]);
				}
			}, e)),
			a.writable ? null : /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:cloudProxy.needsWritePermission") }),
			p.error ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: J("settings:shared.notSaved"),
				children: p.error
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, $.jsx)(A, {
					type: "submit",
					disabled: !a.writable || !s.length,
					...W(p.busy === "save"),
					children: J("settings:shared.saveSettings")
				})
			})
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Gd({ kind: e, label: t, value: n, port: r, disabled: i, validation: a, onChange: o, onPortChange: s }) {
	let c = zd(n), l = `${e}-host`, u = `${e}-port`;
========
function Kd({ kind: e, label: t, value: n, port: r, disabled: i, validation: a, onChange: o, onPortChange: s }) {
	let c = Bd(n), l = `${e}-host`, u = `${e}-port`;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)(Rt, { children: t }),
			/* @__PURE__ */ (0, $.jsxs)(kn, {
				"aria-label": t,
				selectedKey: n.mode,
				isDisabled: i,
				onSelectionChange: (e) => {
					e && (a.update(l), a.update(u), o({
						...n,
						mode: String(e)
					}));
				},
				children: [n.mode === "unknown" ? /* @__PURE__ */ (0, $.jsx)(jn, {
					id: "unknown",
					glyph: "info",
					children: J("settings:cloudProxy.unknownType")
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				}) : null, Vd.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(jn, {
========
				}) : null, Hd.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				}) : null, Ud.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					id: e,
					glyph: n,
					children: t
				}, e))]
			}),
			c ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, $.jsx)(F, {
					className: "min-w-40 flex-1",
					label: J("settings:cloudProxy.host", { label: t }),
					value: n.host,
					autoComplete: "off",
					isDisabled: i,
					"data-settings-field": l,
					validationBehavior: "aria",
					isInvalid: !!a.errors[l],
					hint: a.errors[l],
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					onBlur: () => a.update(l, Bd(n.host)),
========
					onBlur: () => a.update(l, Vd(n.host)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					onChange: (e) => {
						o({
							...n,
							host: e
						}), a.update(l);
					}
				}), /* @__PURE__ */ (0, $.jsx)(F, {
					className: "w-full sm:w-28",
					label: J("settings:cloudProxy.port", { label: t }),
					value: r,
					inputMode: "numeric",
					isDisabled: i,
					"data-settings-field": u,
					validationBehavior: "aria",
					isInvalid: !!a.errors[u],
					hint: a.errors[u],
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					onBlur: () => a.update(u, Vd(r)),
========
					onBlur: () => a.update(u, Hd(r)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					onChange: (e) => {
						s(e), a.update(u);
					}
				})]
			}), /* @__PURE__ */ (0, $.jsxs)(Tt, {
				summary: J("settings:cloudProxy.authentication"),
				children: [
					/* @__PURE__ */ (0, $.jsx)(F, {
						label: J("settings:cloudProxy.username", { label: t }),
						value: n.username,
						autoComplete: "off",
						isDisabled: i,
						onChange: (e) => o({
							...n,
							username: e
						})
					}),
					/* @__PURE__ */ (0, $.jsx)(F, {
						label: J("settings:cloudProxy.password", { label: t }),
						type: "password",
						value: n.password || "",
						autoComplete: "new-password",
						isDisabled: i,
						placeholder: n.password_set ? J("settings:shared.savedLeaveBlank") : J("settings:shared.optional"),
						onChange: (e) => o({
							...n,
							password: e
						})
					}),
					n.password_set ? /* @__PURE__ */ (0, $.jsx)(dt, {
						isSelected: !!n.clear_password,
						isDisabled: i,
						onChange: (e) => o({
							...n,
							clear_password: e
						}),
						children: J("settings:cloudProxy.clearPassword")
					}) : null
				]
			})] }) : null
		]
	});
}
// src/react/settings/code-pattern-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Kd = "^\\+{3}\\s*(?<code>FC2-PPV-\\d+)\n\\[(?<code>[A-Z]+-\\d+)\\]";
function qd({ receipt: e }) {
========
var qd = "^\\+{3}\\s*(?<code>FC2-PPV-\\d+)\n\\[(?<code>[A-Z]+-\\d+)\\]";
function Jd({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => wr(e)
	}), [n, r] = (0, Z.useState)(null), i = Y(), a = n ?? (t.data?.codePatterns ?? []).join("\n"), o = i.error || (t.error ? K(t.error) : "");
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "codes",
		title: J("settings:codePatterns.title"),
		onSubmit: (t) => {
			t.preventDefault();
			let n = a.split("\n").map((e) => e.trim()).filter(Boolean);
			i.run("save", (e) => U(Sn, { codePatterns: n }, "POST", e), (t) => {
				vi.setQueryData(xn, t), r(null), e(J("settings:shared.settingsSaved"));
			});
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:codePatterns.help") }), /* @__PURE__ */ (0, $.jsx)(Jn, {
			id: "codePatternSetting",
			"aria-label": J("settings:codePatterns.title"),
			rows: 3,
			autoResize: !0,
			maxRows: 12,
			spellCheck: "false",
			autoComplete: "off",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			placeholder: Kd,
========
			placeholder: qd,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			value: a,
			isDisabled: !t.data,
			isInvalid: !!o,
			hint: o || void 0,
			onChange: r
		})] }), /* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
			type: "submit",
			...W(i.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) })]
	});
}
// src/react/settings/service-preferences.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Jd = [
	["off", J("settings:timelineThumbnails.off")],
	["precise", J("settings:timelineThumbnails.precise")],
	["coarse", J("settings:timelineThumbnails.coarse")]
], Yd = [
========
var Yd = [
	["off", J("settings:timelineThumbnails.off")],
	["precise", J("settings:timelineThumbnails.precise")],
	["coarse", J("settings:timelineThumbnails.coarse")]
], Xd = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	{
		key: "sourceBudgetRequests",
		fallback: 6e3,
		choices: [
			1500,
			3e3,
			6e3,
			12e3,
			24e3,
			48e3
		],
		label: () => J("settings:sourceBudget.requests"),
		help: () => J("settings:sourceBudget.requestsHelp"),
		option: (e) => J("settings:sourceBudget.requestCount", { count: e })
	},
	{
		key: "sourceBudgetHours",
		fallback: 4,
		choices: [
			1,
			2,
			4,
			8,
			12,
			24
		],
		label: () => J("settings:sourceBudget.hours"),
		help: () => void 0,
		option: (e) => J("settings:sourceBudget.hourCount", { count: e })
	},
	{
		key: "sourceBudgetGigabytes",
		fallback: 1,
		choices: [
			1,
			2,
			4,
			8,
			16
		],
		label: () => J("settings:sourceBudget.gigabytes"),
		help: () => void 0,
		option: (e) => J("settings:sourceBudget.gigabyteCount", { count: e })
	}
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Xd({ receipt: e }) {
========
function Zd({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => wr(e)
	}), n = la(), r = n.error || t.error, i = !t.data || n.isPending;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:taskSpeed.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(L, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:taskSpeed.defaultSpeed"),
			description: J("settings:taskSpeed.defaultSpeedHelp"),
			children: /* @__PURE__ */ (0, $.jsx)(un, {
				value: t.data?.taskSpeedMode || "standard",
				busy: i,
				onChange: (t) => n.mutate({ taskSpeedMode: t }, { onSuccess: () => e(J("settings:taskSpeed.saved")) })
			})
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		}), Yd.map((r) => /* @__PURE__ */ (0, $.jsx)(z, {
========
		}), Xd.map((r) => /* @__PURE__ */ (0, $.jsx)(z, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			label: r.label(),
			description: r.help(),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: `${r.key}Setting`,
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": r.label(),
					selectedKey: String(t.data?.[r.key] ?? r.fallback),
					isDisabled: i,
					onSelectionChange: (t) => {
						t !== null && n.mutate({ [r.key]: Number(t) }, { onSuccess: () => e(J("settings:sourceBudget.saved")) });
					},
					children: r.choices.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
						id: String(e),
						children: r.option(e)
					}, e))
				})
			})
		}, r.key))] }), r ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(r) })
		}) : null]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Zd({ epoch: e = 0, disabled: t = !1 }) {
========
function Qd({ epoch: e = 0, disabled: t = !1 }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = X({
		queryKey: Un,
		queryFn: ({ signal: e }) => Er(e),
		refetchOnMount: "always"
	}), r = ua(), i = r.reset;
	(0, Z.useEffect)(() => {
		i();
	}, [e, i]);
	let a = n.data, o = r.error || n.error;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:videoPreviews.timeline"),
			description: J("settings:videoPreviews.timelineHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "videoThumbnailSetting",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:timelineThumbnails.interval"),
					selectedKey: a?.mode || "off",
					isDisabled: t || !a || n.isFetching || r.isPending,
					onSelectionChange: (e) => {
						e !== null && r.mutate(String(e));
					},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: qd.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(Mn, {
========
					children: Jd.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					children: Yd.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						id: e,
						children: t
					}, e))
				})
			})
		}) }),
		r.isPending || a?.status === "running" ? /* @__PURE__ */ (0, $.jsxs)(B, {
			divided: !0,
			children: [r.isPending ? /* @__PURE__ */ (0, $.jsx)(Kn, {
				embedded: !0,
				kind: "gather",
				label: J("settings:shared.saving")
			}) : /* @__PURE__ */ (0, $.jsx)(Kn, {
				embedded: !0,
				kind: $n("timeline-thumbnails"),
				label: J("settings:timelineThumbnails.generating")
			}), r.isPending ? null : /* @__PURE__ */ (0, $.jsx)(Gn, {})]
		}) : null,
		o ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(o) })
		}) : null
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Zd({ receipt: e }) {
	let t = tr();
========
function Qd({ receipt: e }) {
========
function $d({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = Qn();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	(0, Z.useSyncExternalStore)(t.subscribe, t.version);
	let n = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => wr(e),
		refetchOnMount: "always"
	}), r = la(), i = n.data?.followInitialDays ?? t.value.followInitialDays, a = r.error || n.error;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "follow-options",
		title: J("settings:followFetch.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(L, { children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(ef, { kind: "follow" }),
			/* @__PURE__ */ (0, $.jsx)(ef, { kind: "feed" }),
========
			/* @__PURE__ */ (0, $.jsx)(tf, { kind: "follow" }),
			/* @__PURE__ */ (0, $.jsx)(tf, { kind: "feed" }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:followFetch.initialRange"),
				description: J("settings:followFetch.initialRangeHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "followInitialDaysSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, $.jsx)(An, {
						"aria-label": J("settings:followFetch.initialRange"),
						selectedKey: String(i),
						isDisabled: n.isFetching || r.isPending,
						onSelectionChange: (n) => {
							n !== null && r.mutate({ followInitialDays: Number(n) }, { onSuccess: (n) => {
								typeof n.followInitialDays == "number" && (t.value.followInitialDays = n.followInitialDays), t.save(), e(J("settings:followSchedule.initialRangeSaved"));
							} });
						},
						children: Ft.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(Mn, {
							id: e,
							children: t
						}, e))
					})
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:followFetch.avatarRefresh"),
				description: J("settings:followFetch.avatarRefreshHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "shrink-0",
					children: J("settings:followSchedule.avatarRefresh")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:followFetch.faviconRefresh"),
				description: J("settings:followFetch.faviconRefreshHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "shrink-0",
					children: J("settings:followSchedule.faviconRefresh")
				})
			})
		] }), a ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(a) })
		}) : null]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var $d = {
========
var ef = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	follow: {
		id: "followScheduleSetting",
		label: () => J("settings:followFetch.autoCheck"),
		help: () => J("settings:followSchedule.autoCheckHelp"),
		input: () => J("settings:followSchedule.autoCheckInterval"),
		name: "follow-interval",
		running: () => J("settings:followSchedule.checking"),
		activity: "follow-check",
		failure: () => J("settings:followSchedule.lastCheckFailed")
	},
	feed: {
		id: "feedScheduleSetting",
		label: () => J("settings:followFetch.feedSchedule"),
		help: () => J("settings:followSchedule.feedScheduleHelp"),
		input: () => J("settings:followSchedule.feedScheduleInterval"),
		name: "feed-interval",
		running: () => J("settings:followSchedule.fetchingFeeds"),
		activity: "feed-check",
		failure: () => J("settings:followSchedule.lastFetchFailed")
	}
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function $d({ kind: e }) {
	let t = Qd[e], { key: n, fetch: r, fallback: i } = gn[e], a = X({
========
function ef({ kind: e }) {
	let t = $d[e], { key: n, fetch: r, fallback: i } = pn[e], a = X({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function tf({ kind: e }) {
	let t = ef[e], { key: n, fetch: r, fallback: i } = pn[e], a = X({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		queryKey: n,
		queryFn: ({ signal: e }) => r(e),
		refetchOnMount: "always",
		refetchInterval: Oi
	}), o = ca(e), s = a.data, c = `peach.number.${t.id}`, l = (0, Z.useRef)(ar(Number(localStorage.getItem(c)), 15, 10080, i)), [u, d] = (0, Z.useState)("switch"), [f, p] = (0, Z.useState)(String(i)), [m, h] = (0, Z.useState)(!1);
	(0, Z.useEffect)(() => {
		s?.enabled && (l.current = s.interval_minutes, p(String(s.interval_minutes)));
	}, [s]);
	let g = !s?.available || a.isFetching || o.isPending, _ = () => {
		let e = Number(f);
		!Number.isInteger(e) || e < 15 || e > 10080 ? h(!0) : (h(!1), s?.enabled && !g && e !== s.interval_minutes && (l.current = e, localStorage.setItem(c, String(e)), d("interval"), o.mutate(e)));
	}, v = o.error || a.error, y = o.isPending ? /* @__PURE__ */ (0, $.jsxs)("span", {
		role: "status",
		className: "flex items-center gap-1 text-body-2-regular text-text-secondary",
		children: [/* @__PURE__ */ (0, $.jsx)(Ge, { className: "size-4" }), J("settings:shared.saving")]
	}) : null, b = s && !s.available ? J("settings:followSchedule.primaryOnly") : t.help();
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)(z, {
			label: t.label(),
			description: b,
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				id: t.id,
				className: "flex min-h-9 shrink-0 flex-wrap items-center justify-end gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": t.label(),
						isSelected: s?.enabled === !0,
						isDisabled: !s?.available,
						"aria-disabled": g || void 0,
						"aria-busy": o.isPending && u === "switch" || void 0,
						onChange: (e) => {
							g || (localStorage.setItem(c, String(l.current)), d("switch"), o.mutate(e ? l.current : 0));
						}
					}),
					u === "switch" ? y : null,
					s?.enabled ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(F, {
							type: "number",
							inputMode: "numeric",
							name: t.name,
							autoComplete: "off",
							"aria-label": t.input(),
							className: "w-21 sm:w-24",
							value: f,
							onChange: (e) => {
								p(e), h(!1);
							},
							onBlur: _,
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), _());
							},
							isDisabled: !s.available,
							isReadOnly: a.isFetching || o.isPending,
							isInvalid: m,
							"aria-describedby": m ? `${t.id}-error` : void 0,
							"aria-busy": o.isPending && u === "interval" || void 0
						}), /* @__PURE__ */ (0, $.jsx)("span", {
							className: "text-body-2-regular text-text-secondary",
							children: J("settings:numberSetting.unitMinutes")
						})]
					}) : null,
					u === "interval" ? y : null
				]
			})
		}),
		m ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(Lt, {
			id: `${t.id}-error`,
			role: "alert",
			children: J("settings:followSchedule.invalidInterval")
		}) }) : null,
		s?.running ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(Kn, {
			embedded: !0,
			kind: $n(t.activity),
			label: t.running()
		}) }) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		/* @__PURE__ */ (0, $.jsx)(tf, {
========
		/* @__PURE__ */ (0, $.jsx)(nf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			kind: e,
			status: s,
			title: t.failure()
		}),
		v ? /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(v) }) }) : null
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function ef({ kind: e, status: t, title: n }) {
	let r = sa(e);
========
function tf({ kind: e, status: t, title: n }) {
========
function nf({ kind: e, status: t, title: n }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let r = aa(e);
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	if (!t?.enabled || t.running || !t.last_error) return null;
	let i = t.consecutive_failures ?? 0, a = ci(t.next_run_at), o = [i > 1 ? J("settings:followSchedule.consecutiveFailures", { count: i }) : "", a ? J("settings:followSchedule.nextRun", { time: a }) : ""].filter(Boolean).join(J("shell:format.clauseSeparator")), s = [
		t.last_error,
		o,
		r.error ? J("settings:followSchedule.retryFailed", { error: K(r.error) }) : ""
	].filter(Boolean).join("\n");
	return /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(I, {
		tone: "error",
		title: n,
		action: /* @__PURE__ */ (0, $.jsx)(A, {
			variant: "secondary",
			size: "small",
			disabled: !t.available,
			...W(r.isPending),
			onClick: () => r.mutate(),
			children: J("settings:shared.retryNow")
		}),
		children: s
	}) });
}
// src/react/settings/media-processing-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function nf({ receipt: e }) {
========
function rf({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: Xt,
		queryFn: ({ signal: e }) => Cr(e)
	}), n = Y(), r = n.error || (t.error ? K(t.error) : ""), i = !t.data || t.isFetching || !!n.busy;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "preview",
		title: J("settings:videoPreviews.title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:videoPreviews.generate"),
				description: J("settings:videoPreviews.generateHelp"),
				children: /* @__PURE__ */ (0, $.jsx)(V, {
					"aria-label": J("settings:videoPreviews.generate"),
					isSelected: !!t.data && !t.data.metadata_only,
					isDisabled: i,
					onChange: (t) => void n.run("save", (e) => U(Zt, { metadata_only: !t }, "POST", e), (t) => {
						vi.setQueryData(Xt, t), vi.invalidateQueries({ queryKey: Un }), vi.invalidateQueries({ queryKey: Ut }), e(t.metadata_only ? J("settings:videoPreview.turnedOff") : J("settings:videoPreview.turnedOn"));
					})
				})
			}) }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(Zd, { disabled: !t.data || t.data.metadata_only || !!n.busy }),
========
			/* @__PURE__ */ (0, $.jsx)(Qd, { disabled: !t.data || t.data.metadata_only || !!n.busy }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:videoPreviews.decoder"),
				description: J("settings:videoPreviews.decoderHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "previewAccelerationSetting",
					children: /* @__PURE__ */ (0, $.jsxs)(kn, {
						"aria-label": J("settings:videoPreviews.decoder"),
						selectedKey: t.data?.preview_acceleration || "auto",
						isDisabled: i || !!t.data?.metadata_only,
						onSelectionChange: (t) => {
							t !== null && n.run("preview_acceleration", (e) => U(Zt, { preview_acceleration: String(t) }, "POST", e), (t) => {
								vi.setQueryData(Xt, t), e(J("settings:videoPreview.decodingSaved"));
							});
						},
						children: [/* @__PURE__ */ (0, $.jsx)(jn, {
							id: "auto",
							glyph: Wr,
							children: J("settings:videoProcessing.autoHardwareFirst")
						}), /* @__PURE__ */ (0, $.jsx)(jn, {
							id: "software",
							glyph: Wi,
							children: J("settings:videoPreview.softwareDecoding")
						})]
					})
				})
			}) }),
			n.busy ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(Kn, {
					embedded: !0,
					kind: "gather",
					label: J("settings:shared.saving")
				})
			}) : null,
			r ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: r })
			}) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var rf = [
========
var af = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	0,
	1080,
	720,
	480
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function af({ receipt: e }) {
========
function of({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: Xt,
		queryFn: ({ signal: e }) => Cr(e)
	}), n = Y(), r = n.error || (t.error ? K(t.error) : ""), i = !t.data || t.isFetching || !!n.busy;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "transcode",
		title: J("settings:transcoding.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:transcoding.mode"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "playbackAccelerationSetting",
					children: /* @__PURE__ */ (0, $.jsxs)(kn, {
						"aria-label": J("settings:transcoding.mode"),
						selectedKey: t.data?.playback_acceleration || "auto",
						isDisabled: i,
						onSelectionChange: (t) => {
							t !== null && n.run("playback_acceleration", (e) => U(Zt, { playback_acceleration: String(t) }, "POST", e), (t) => {
								vi.setQueryData(Xt, t), e(J("settings:playbackTranscode.saved"));
							});
						},
						children: [/* @__PURE__ */ (0, $.jsx)(jn, {
							id: "auto",
							glyph: Wr,
							children: J("settings:videoProcessing.autoHardwareFirst")
						}), /* @__PURE__ */ (0, $.jsx)(jn, {
							id: "software",
							glyph: Wi,
							children: J("settings:playbackTranscode.software")
						})]
					})
				})
			}), /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:transcoding.quality"),
				description: J("settings:transcoding.qualityHelp"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					id: "playbackQualitySetting",
					children: /* @__PURE__ */ (0, $.jsx)(kn, {
						"aria-label": J("settings:transcoding.quality"),
						selectedKey: String(t.data?.playback_max_height ?? 0),
						isDisabled: i,
						onSelectionChange: (t) => {
							t !== null && n.run("playback_max_height", (e) => U(Zt, { playback_max_height: Number(t) }, "POST", e), (t) => {
								vi.setQueryData(Xt, t), e(J("settings:playbackTranscode.qualitySaved"));
							});
						},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: nf.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
========
						children: rf.map((e) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
						children: af.map((e) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							id: String(e),
							children: e ? J("settings:transcoding.qualityHeight", { height: e }) : J("settings:transcoding.original")
						}, e))
					})
				})
			})] }),
			n.busy ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(Kn, {
					embedded: !0,
					kind: "gather",
					label: J("settings:shared.saving")
				})
			}) : null,
			r ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: r })
			}) : null
		]
	});
}
// src/react/settings/library-icon-picker.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var of = [
========
var sf = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	["", J("settings:libraryIcons.auto")],
	["hard-drive", J("settings:libraryIcons.hardDrive")],
	["database", J("settings:libraryIcons.database")],
	["heart", J("settings:libraryIcons.crush")],
	["heart-hand", J("settings:libraryIcons.intimate")],
	["flame", J("settings:libraryIcons.passion")],
	["cherry", J("settings:libraryIcons.cherry")],
	["lollipop", J("settings:libraryIcons.sweetie")],
	["candy", J("settings:libraryIcons.candy")],
	["banana", J("settings:libraryIcons.banana")],
	["droplets", J("settings:libraryIcons.wet")],
	["venus", J("settings:libraryIcons.female")],
	["mars", J("settings:libraryIcons.male")],
	["venus-and-mars", J("settings:libraryIcons.couple")],
	["gem", J("settings:libraryIcons.featured")],
	["crown", J("settings:libraryIcons.queen")],
	["ribbon", J("settings:libraryIcons.ribbon")],
	["shirt", J("settings:libraryIcons.uniform")],
	["graduation-cap", J("settings:libraryIcons.student")],
	["stethoscope", J("settings:libraryIcons.nurse")],
	["glasses", J("settings:libraryIcons.glasses")],
	["footprints", J("settings:libraryIcons.footprints")],
	["hand", J("settings:libraryIcons.hands")],
	["flower", J("settings:libraryIcons.flower")],
	["venetian-mask", J("settings:libraryIcons.cosplay")],
	["rabbit", J("settings:libraryIcons.bunnyGirl")],
	["paw-print", J("settings:libraryIcons.animalEars")],
	["dumbbell", J("settings:libraryIcons.fitness")],
	["bed-double", J("settings:libraryIcons.bedroom")],
	["bath", J("settings:libraryIcons.bathroom")],
	["key-round", J("settings:libraryIcons.private")],
	["wine", J("settings:libraryIcons.tipsy")],
	["cigarette", J("settings:libraryIcons.smoking")],
	["moon", J("settings:libraryIcons.night")],
	["sparkles", J("settings:libraryIcons.fantasy")],
	["camera", J("settings:libraryIcons.photoShoot")],
	["video", J("settings:libraryIcons.videos")],
	["film", J("settings:libraryIcons.movies")],
	["image", J("settings:libraryIcons.imageSets")],
	["gamepad-2", J("settings:libraryIcons.games")],
	["star", J("settings:libraryIcons.favorites")],
	["tags", J("settings:libraryIcons.topics")]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function of(e) {
	let t = e === "local" ? "" : Qt[e];
========
function sf(e) {
========
function cf(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e === "local" ? "" : Yt[e];
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	return t ? [t, J("settings:libraryIcons.auto")] : ["hard-drive", J("settings:libraryIcons.default")];
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var cf = "auto";
function lf({ value: e, label: t, kind: n = "local", onChange: r }) {
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), [s, c] = (0, Z.useState)(e), [l, u] = sf(n);
========
var lf = "auto";
function uf({ value: e, label: t, kind: n = "local", onChange: r }) {
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), [s, c] = (0, Z.useState)(e), [l, u] = cf(n);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(A, {
		ref: i,
		variant: "secondary",
		className: "self-start",
		"aria-label": t,
		"aria-haspopup": "dialog",
		"aria-expanded": a,
		onClick: () => {
			c(e), o(!0);
		},
		children: /* @__PURE__ */ (0, $.jsxs)("span", {
			"data-icon-choice": !0,
			className: "flex items-center gap-2",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: e || l }), ((e) => e && af.find(([t]) => t === e)?.[1] || u)(e)]
========
			children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: e || l }), ((e) => e && of.find(([t]) => t === e)?.[1] || u)(e)]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: e || l }), ((e) => e && sf.find(([t]) => t === e)?.[1] || u)(e)]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		})
	}), /* @__PURE__ */ (0, $.jsx)(O, {
		triggerRef: i,
		isOpen: a,
		onOpenChange: o,
		placement: "bottom start",
		offset: 4,
		className: $t,
		children: /* @__PURE__ */ (0, $.jsxs)(ze, {
			"aria-label": J("settings:libraryIcons.dialogLabel", { label: t }),
			className: "flex w-72 flex-col gap-3 outline-none",
			children: [
				/* @__PURE__ */ (0, $.jsx)(h, {
					slot: "title",
					className: "px-1 text-body-medium text-text-primary",
					children: J("settings:libraryIcons.title")
				}),
				/* @__PURE__ */ (0, $.jsx)(Ve, {
					"aria-label": J("settings:libraryIcons.choices"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					value: s || cf,
					onChange: (e) => c(e === cf ? "" : e),
					className: "inline-grid grid-cols-7 gap-1",
					children: of.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(He, {
						value: e || cf,
						"aria-label": e ? t : u,
						className: "flex h-10 cursor-pointer items-center justify-center rounded-lg text-foreground-icon-secondary outline-none hover:bg-dropdown-item-hover-background focus-visible:ring-2 focus-visible:ring-border-focus-ring data-selected:bg-dropdown-item-hover-background data-selected:text-text-primary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						children: /* @__PURE__ */ (0, $.jsx)(Vn, { mark: e || l })
					}, e || sf))
========
						children: /* @__PURE__ */ (0, $.jsx)(Rn, { mark: e || l })
					}, e || cf))
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
					value: s || lf,
					onChange: (e) => c(e === lf ? "" : e),
					className: "inline-grid grid-cols-7 gap-1",
					children: sf.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(He, {
						value: e || lf,
						"aria-label": e ? t : u,
						className: "flex h-10 cursor-pointer items-center justify-center rounded-lg text-foreground-icon-secondary outline-none hover:bg-dropdown-item-hover-background focus-visible:ring-2 focus-visible:ring-border-focus-ring data-selected:bg-dropdown-item-hover-background data-selected:text-text-primary",
						children: /* @__PURE__ */ (0, $.jsx)(Rn, { mark: e || l })
					}, e || lf))
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				}),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex justify-end gap-2 border-t border-separator-border pt-2.5",
					children: [/* @__PURE__ */ (0, $.jsx)(A, {
						variant: "secondary",
						onClick: () => o(!1),
						children: J("settings:shared.cancel")
					}), /* @__PURE__ */ (0, $.jsx)(A, {
						disabled: s === e,
						onClick: () => {
							r(s), o(!1);
						},
						children: J("settings:shared.apply")
					})]
				})
			]
		})
	})] });
}
// src/react/settings/library-policy-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var uf = [
========
var df = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	["probe", J("settings:libraryPolicy.stepProbe")],
	["metadata", J("settings:libraryPolicy.stepMetadata")],
	["cover", J("settings:libraryPolicy.stepCovers")],
	["people", J("settings:libraryPolicy.stepAvatars")],
	["preview", J("settings:libraryPolicy.stepContactSheet")]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], df = [
========
], ff = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	"probe",
	"metadata",
	"cover",
	"people",
	"preview"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], ff = [
========
], pf = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	[
		"auto",
		J("settings:libraryPolicy.auto"),
		J("settings:libraryPolicy.autoHint")
	],
	[
		"local",
		J("settings:libraryPolicy.localOnly"),
		J("settings:libraryPolicy.localHint")
	],
	[
		"custom",
		J("settings:shared.custom"),
		J("settings:libraryPolicy.customHint")
	]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function pf() {
========
function mf() {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-policy-legend": "",
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, $.jsx)(P, { children: on }), /* @__PURE__ */ (0, $.jsxs)(Tt, {
			summary: J("settings:libraryPolicy.compare"),
			children: [/* @__PURE__ */ (0, $.jsx)("div", {
				"data-static-table": "",
				className: "mt-1 w-full max-w-140 overflow-x-auto",
				children: /* @__PURE__ */ (0, $.jsxs)("table", {
					"data-policy-matrix": "",
					className: "bui-table min-w-96",
					children: [/* @__PURE__ */ (0, $.jsx)("thead", { children: /* @__PURE__ */ (0, $.jsxs)("tr", { children: [/* @__PURE__ */ (0, $.jsx)("th", {
						scope: "col",
						children: /* @__PURE__ */ (0, $.jsx)(Fe, { children: J("settings:libraryPolicy.step") })
					}), nn.map((e) => /* @__PURE__ */ (0, $.jsx)("th", {
						scope: "col",
						children: e
					}, e))] }) }), /* @__PURE__ */ (0, $.jsx)("tbody", { children: an.map(([e, ...t]) => /* @__PURE__ */ (0, $.jsxs)("tr", { children: [/* @__PURE__ */ (0, $.jsx)("th", {
						scope: "row",
						children: e
					}), t.map((e, t) => /* @__PURE__ */ (0, $.jsx)("td", { children: e === "✓" ? /* @__PURE__ */ (0, $.jsx)("span", {
						"aria-label": J("settings:libraryPolicy.included"),
						children: "✓"
					}) : e === "—" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-text-tertiary",
						"aria-label": J("settings:libraryPolicy.notIncluded"),
						children: "—"
					}) : e }, nn[t]))] }, e)) })]
				})
			}), /* @__PURE__ */ (0, $.jsx)(P, { children: rn })]
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function pf({ name: e, value: t, onChange: n }) {
	return /* @__PURE__ */ (0, $.jsx)(kn, {
========
function mf({ name: e, value: t, onChange: n }) {
========
function hf({ name: e, value: t, onChange: n }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(En, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		"data-guide-target": "library-policy",
		className: "w-full",
		"aria-label": J("settings:libraryPolicy.modeLabel", { name: e }),
		selectedKey: t,
		prefix: J("settings:libraryPolicy.mode"),
		renderValue: /* @__PURE__ */ (0, $.jsx)("span", {
			className: "truncate",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			children: ff.find(([e]) => e === t)?.[1]
		}),
		onSelectionChange: (e) => n(String(e)),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		children: df.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(jn, {
========
		children: ff.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			children: pf.find(([e]) => e === t)?.[1]
		}),
		onSelectionChange: (e) => n(String(e)),
		children: pf.map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			id: e,
			textValue: t,
			children: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ (0, $.jsx)("span", { children: t }), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-2-regular text-text-secondary whitespace-normal",
					children: n
				})]
			})
		}, e))
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function mf({ name: e, value: t, onChange: n, previewsOff: r = !1 }) {
	return /* @__PURE__ */ (0, $.jsxs)(Tt, {
========
function hf({ name: e, value: t, onChange: n, previewsOff: r = !1 }) {
========
function gf({ name: e, value: t, onChange: n, previewsOff: r = !1 }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)(Ct, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		defaultOpen: !0,
		summary: J("settings:libraryPolicy.stepsSummary", {
			name: e,
			selected: t.length,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			total: uf.length
========
			total: df.length
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		}),
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex flex-wrap gap-x-6 gap-y-2",
			role: "group",
			"aria-label": J("settings:libraryPolicy.stepsLabel", { name: e }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			children: uf.map(([e, i]) => /* @__PURE__ */ (0, $.jsx)(dt, {
========
			children: df.map(([e, i]) => /* @__PURE__ */ (0, $.jsx)(dt, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				isSelected: t.includes(e),
				isDisabled: r && e === "preview",
				onChange: (r) => n(r ? [...t, e] : t.filter((t) => t !== e)),
				children: i
			}, e))
		}), r ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:libraryPolicy.previewsOff") }) : null]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function gf({ id: e, name: t, value: n, onChange: r }) {
========
function _f({ id: e, name: t, value: n, onChange: r }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), s = Ue.find(([e]) => e === n)?.[1] || J("settings:libraryColor.none"), c = (t) => {
		r(t), hi(e, t), o(!1);
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("button", {
		ref: i,
		type: "button",
		className: "text-body-medium",
		"data-glow-chip": "",
		"data-library-color-trigger": "",
		"aria-haspopup": "dialog",
		"aria-expanded": a,
		"aria-label": J("settings:libraryColor.triggerLabel", {
			name: t || J("settings:mediaLibraries.untitled"),
			color: s
		}),
		title: s,
		onClick: () => o(!0),
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: "text-text-tertiary",
				children: J("settings:libraryColor.label")
			}),
			n ? /* @__PURE__ */ (0, $.jsx)("span", {
				"data-glow-ball": "",
				"aria-hidden": "true",
				"data-accent-ball": n
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				"data-glow-ball": "",
				"data-library-none": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, $.jsx)("span", { children: s })
		]
	}), /* @__PURE__ */ (0, $.jsx)(le, {
		getContainer: () => ui(i.current),
		children: /* @__PURE__ */ (0, $.jsx)(O, {
			triggerRef: i,
			isOpen: a,
			onOpenChange: o,
			placement: "bottom start",
			offset: 8,
			containerPadding: 12,
			className: $t,
			children: /* @__PURE__ */ (0, $.jsxs)(ze, {
				"aria-label": J("settings:libraryColor.dialogLabel", { name: t || J("settings:mediaLibraries.untitled") }),
				className: "outline-none",
				children: [/* @__PURE__ */ (0, $.jsx)("p", {
					className: "px-1 pb-2 text-body-medium text-text-primary",
					children: J("settings:libraryColor.choose")
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-accent-grid": "",
					"data-library-colors": "",
					role: "radiogroup",
					"aria-label": J("settings:libraryColor.choose"),
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-glow-chip": "",
						role: "radio",
						"aria-checked": !n,
						title: J("settings:libraryColor.none"),
						"aria-label": J("settings:libraryColor.none"),
						onClick: () => c(""),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-glow-ball": "",
							"data-library-none": "",
							"aria-hidden": "true"
						})
					}), Ue.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-glow-chip": "",
						role: "radio",
						"aria-checked": e === n,
						title: t,
						"aria-label": t,
						onClick: () => c(e),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-glow-ball": "",
							"aria-hidden": "true",
							"data-accent-ball": e
						})
					}, e))]
				})]
			})
		})
	})] });
}
// src/react/settings/push-discovery-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var _f = "/api/configuration/push-discovery", vf = "/api/configuration/push-discovery/secret";
function yf({ label: e, help: t, status: n, children: r }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-primary",
				children: e
			}), /* @__PURE__ */ (0, $.jsxs)(P, { children: [/* @__PURE__ */ (0, $.jsx)("span", { children: t }), n ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "block",
				children: n
			}) : null] })]
		}), r]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function yf({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.prefixes), [o, s] = (0, Z.useState)(""), c = Y(), l = n.media_roots, u = il(), d = (0, Z.useId)(), [f, p] = (0, Z.useState)(e), m = (e, n) => {
========
function bf({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.prefixes), [o, s] = (0, Z.useState)(""), c = Y(), l = n.media_roots, u = rl(), d = (0, Z.useId)(), [f, p] = (0, Z.useState)(e), m = (e, n) => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var vf = "/api/configuration/push-discovery", yf = "/api/configuration/push-discovery/secret";
function bf({ label: e, help: t, status: n, children: r }) {
	return /* @__PURE__ */ (0, $.jsx)(_a, {
		label: e,
		description: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("span", { children: t }), n ? /* @__PURE__ */ (0, $.jsx)("span", {
			className: "block",
			children: n
		}) : null] }),
		children: r
	});
}
function xf({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.prefixes), [o, s] = (0, Z.useState)(""), c = Y(), l = n.media_roots, u = il(), d = (0, Z.useId)(), [f, p] = (0, Z.useState)(e), m = (e, n) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		r(e), p(e), a(e.prefixes), s(""), t(n);
	}, h = (e, t) => a((n) => n.map((n, r) => r === e ? {
		...n,
		...t
	} : n)), g = (e) => {
		e.preventDefault();
		let t = {}, r = /* @__PURE__ */ new Set();
		for (let [e, n] of i.entries()) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			let i = sl(n.prefix), a = n.root.trim();
========
			let i = ol(n.prefix), a = n.root.trim();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			let i = sl(n.prefix), a = n.root.trim();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			a ? l.some((e) => e.toLowerCase() === a.toLowerCase()) || (t[`root-${e}`] = q(l.length ? "errors.pushDiscovery.undeclaredRoot" : "errors.pushDiscovery.noDeclaredRoots", "", {
				root: a,
				known: l
			})) : t[`root-${e}`] = J(l.length ? "settings:pushDiscovery.chooseMediaRoot" : "settings:pushDiscovery.addMediaRoot"), i === "/" ? t[`prefix-${e}`] = J("settings:pushDiscovery.concretePrefix") : (r.has(i) && (t[`prefix-${e}`] = q("errors.pushDiscovery.duplicatePrefix", "", { prefix: i })), r.add(i));
		}
		if (s(""), !u.check(e.currentTarget, t)) return;
		let a = {
			enabled: n.enabled,
			watch_local: n.watch_local,
			cloud: n.cloud,
			prefixes: i
		};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		c.run("save", (e) => U(_f, a, "POST", e), (e) => m(e, J("settings:shared.settingsSaved")), (e) => s(K(e)));
	}, _ = () => {
		c.run("secret", (e) => U(vf, {}, "POST", e), (e) => m(e, J("settings:pushDiscovery.secretRotated")), (e) => s(K(e)));
========
		c.run("save", (e) => U(vf, a, "POST", e), (e) => m(e, J("settings:shared.settingsSaved")), (e) => s(K(e)));
	}, _ = () => {
		c.run("secret", (e) => U(yf, {}, "POST", e), (e) => m(e, J("settings:pushDiscovery.secretRotated")), (e) => s(K(e)));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}, v = [
		J("settings:pushDiscovery.ingestedCount", { count: f.queue.ingested }),
		f.queue.failed ? J("settings:pushDiscovery.failedCount", { count: f.queue.failed }) : "",
		f.queue.pending ? J("settings:pushDiscovery.pendingCount", { count: f.queue.pending }) : ""
	].filter(Boolean).join(J("shell:format.clauseSeparator")), y = f.local_running ? J("settings:pushDiscovery.monitoring", { paths: ni(f.local_roots) }) : (f.local_message ? G(f, "local_message") : "") || J("settings:pushDiscovery.notRunningDetail");
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "pushDiscovery",
		guide: "discovery",
		title: J("settings:fileDiscovery.title"),
		onSubmit: g,
		children: [
			/* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-regular text-text-secondary",
					children: J("settings:pushDiscovery.localMonitoring")
				}), /* @__PURE__ */ (0, $.jsx)(Hn, {
					tone: !f.enabled || !f.watch_local ? "neutral" : f.local_running ? "progress" : "warning",
					children: !f.enabled || !f.watch_local ? J("settings:shared.notEnabled") : f.local_running ? J("settings:shared.running") : J("settings:pushDiscovery.notRunning")
				})]
			}) }),
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				/* @__PURE__ */ (0, $.jsx)(yf, {
========
				/* @__PURE__ */ (0, $.jsx)(bf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					label: J("settings:fileDiscovery.autoImport"),
					help: J("settings:fileDiscovery.autoImportHelp"),
					status: f.enabled ? v : void 0,
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:fileDiscovery.autoImport"),
						isSelected: n.enabled,
						isDisabled: !n.available,
						onChange: (e) => r({
							...n,
							enabled: e
						})
					})
				}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				/* @__PURE__ */ (0, $.jsx)(yf, {
========
				/* @__PURE__ */ (0, $.jsx)(bf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					label: J("settings:fileDiscovery.monitorLocal"),
					help: J("settings:fileDiscovery.monitorLocalHelp"),
					status: f.enabled && f.watch_local ? y : void 0,
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:fileDiscovery.monitorLocal"),
						isSelected: n.watch_local,
						isDisabled: !n.available || !n.enabled,
						onChange: (e) => r({
							...n,
							watch_local: e
						})
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(_a, {
					label: J("settings:fileDiscovery.cloudNotify"),
					description: J("settings:fileDiscovery.cloudNotifyHelp"),
					children: /* @__PURE__ */ (0, $.jsx)(V, {
						"aria-label": J("settings:fileDiscovery.cloudNotify"),
						isSelected: n.cloud,
						isDisabled: !n.available || !n.enabled,
						onChange: (e) => r({
							...n,
							cloud: e
						})
					})
				})
			] }),
			f.enabled && f.queue.last_error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "error",
					title: J("settings:pushDiscovery.lastImportFailed"),
					children: f.queue.last_error
				})
			}) : null,
			f.enabled && f.cloud ? /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(Rt, { children: J("settings:fileDiscovery.webhookConfig") }), /* @__PURE__ */ (0, $.jsx)(P, { children: f.config_toml ? J("settings:pushDiscovery.webhookHelp") : f.origin ? J("settings:pushDiscovery.noSecret") : J("settings:pushDiscovery.needsLanUrl") })]
				}), f.config_toml ? /* @__PURE__ */ (0, $.jsxs)(Tt, {
					summary: J("settings:fileDiscovery.viewConfig"),
					children: [/* @__PURE__ */ (0, $.jsx)(pt, {
						code: f.config_toml,
						language: "toml",
						label: J("settings:pushDiscovery.configLabel"),
						bounded: !1,
						copyLabel: J("settings:pushDiscovery.copyConfig"),
						onCopy: () => t(J("settings:pushDiscovery.configCopied"))
					}), /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:pushDiscovery.invalidPasteHelp") })]
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Rt, { children: J("settings:pushDiscovery.cloudPrefixes") }),
						/* @__PURE__ */ (0, $.jsx)(P, { children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "settings.pushDiscovery.cloudPrefixesHelp",
							children: J("settings:pushDiscovery.cloudPrefixesHelp")
						}) }),
						/* @__PURE__ */ (0, $.jsx)("div", {
							role: "group",
							"aria-label": J("settings:pushDiscovery.cloudPrefixes"),
							className: "flex flex-col gap-3",
							children: i.map((e, t) => {
								let n = `prefix-${t}`, r = `root-${t}`, i = u.errors[n], o = u.errors[r];
								return /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex items-start gap-2",
									children: [
										/* @__PURE__ */ (0, $.jsx)(F, {
											className: "min-w-0 flex-1",
											"aria-label": J("settings:pushDiscovery.prefixLabel", { index: t + 1 }),
											placeholder: "/115open/Peach",
											autoComplete: "off",
											maxLength: 200,
											value: e.prefix,
											"data-settings-field": n,
											validationBehavior: "aria",
											isInvalid: !!i,
											hint: i,
											onChange: (e) => {
												h(t, { prefix: e }), u.clear();
											}
										}),
										/* @__PURE__ */ (0, $.jsxs)("div", {
											className: "flex min-w-0 flex-col gap-1",
											children: [/* @__PURE__ */ (0, $.jsx)(kn, {
												"aria-label": J("settings:pushDiscovery.prefixRootLabel", { index: t + 1 }),
												prefix: J("settings:pushDiscovery.mapsTo"),
												selectedKey: e.root || null,
												placeholder: J("settings:pushDiscovery.chooseMediaRoot"),
												"data-settings-field": r,
												validationBehavior: "aria",
												isInvalid: !!o,
												"aria-describedby": o ? `${d}-${t}` : void 0,
												onSelectionChange: (e) => {
													e !== null && (h(t, { root: String(e) }), u.clear());
												},
												children: l.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
													id: e,
													glyph: "folder-open",
													children: e
												}, e))
											}), o ? /* @__PURE__ */ (0, $.jsx)(Lt, {
												id: `${d}-${t}`,
												role: "alert",
												children: o
											}) : null]
										}),
										/* @__PURE__ */ (0, $.jsx)(A, {
											variant: "secondary",
											iconOnly: !0,
											leadingIcon: wt,
											"aria-label": J("settings:pushDiscovery.removeRow"),
											onClick: () => {
												a((e) => e.filter((e, n) => n !== t)), u.clear();
											}
										})
									]
								}, t);
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(A, {
							variant: "secondary",
							onClick: () => a((e) => [...e, {
								prefix: "",
								root: l[0] ?? ""
							}]),
							children: J("settings:pushDiscovery.addPrefix")
						}) })
					]
				})
			}),
			o || c.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: o || c.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(N, { children: [f.enabled && f.cloud && f.config_toml ? /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				onClick: _,
				disabled: !n.available,
				...W(c.busy === "secret"),
				children: J("settings:fileDiscovery.rotateSecret")
			}) : null, /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				disabled: !n.available,
				...W(c.busy === "save"),
				children: J("settings:shared.saveSettings")
			})] })
		]
	});
}
// src/react/settings/media-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
async function xf(e) {
========
async function Sf(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t;
	try {
		t = await Sr();
	} catch {
		return !0;
	}
	if (!gi(t)) return !0;
	let { confirmed: n } = await fr({
		title: J("settings:mediaLibraries.processingRunning"),
		body: Ei(t, e),
		confirmLabel: J("settings:mediaLibraries.saveAnyway")
	});
	return n;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var xf = (e) => wa.find(([t]) => t === e)?.[1] ?? e, Sf = [...wa, ["smb", J("settings:mediaLibraries.smbShare")]], Cf = (e) => e.library_icon || of(e.transport === "smb" ? "smb" : e.location)[0], wf = async (e) => fi(e, (e) => U(tn, e)), Tf = (e) => ({
========
var Sf = (e) => Sa.find(([t]) => t === e)?.[1] ?? e, Cf = [...Sa, ["smb", J("settings:mediaLibraries.smbShare")]], wf = (e) => e.library_icon || sf(e.transport === "smb" ? "smb" : e.location)[0], Tf = async (e) => li(e, (e) => U(Qt, e)), Ef = (e) => ({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var Cf = (e) => wa.find(([t]) => t === e)?.[1] ?? e, wf = [...wa, ["smb", J("settings:mediaLibraries.smbShare")]], Tf = (e) => e.library_icon || cf(e.transport === "smb" ? "smb" : e.location)[0], Ef = async (e) => li(e, (e) => U(Qt, e)), Df = (e) => ({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	library_id: e.library_id,
	library: e.library,
	library_icon: e.library_icon,
	library_color: e.library_color,
	library_policy: e.library_policy,
	library_stages: e.library_stages
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}), Df = (e) => e.library_stages ? df.filter((t) => e.library_stages.split(",").includes(t)) : [], Of = (e = "") => ({
========
}), Of = (e) => e.library_stages ? ff.filter((t) => e.library_stages.split(",").includes(t)) : [], kf = (e = "") => ({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	path: e,
	transport: e.startsWith("smb://") ? "smb" : "filesystem",
	location: "local",
	root: "",
	library_id: yi(),
	library: "",
	library_icon: "",
	library_color: "",
	library_policy: "auto",
	library_stages: "",
	cost: "free"
});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Of(e) {
	let t = e.media_sources?.filter((e) => wa.some(([t]) => t === e.location));
========
function kf(e) {
	let t = e.media_sources?.filter((e) => Sa.some(([t]) => t === e.location));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Af(e) {
	let t = e.media_sources?.filter((e) => wa.some(([t]) => t === e.location));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return t?.length ? t.map((e) => ({
		transport: e.transport === "smb" || e.path.startsWith("smb://") ? "smb" : "filesystem",
		smb_username: e.smb_username,
		smb_password: "",
		smb_encrypt: e.smb_encrypt,
		path: e.path,
		location: e.location,
		root: e.root,
		library: e.library || "",
		library_icon: e.library_icon || "",
		library_color: e.library_color || "",
		library_policy: e.library_policy || "auto",
		library_stages: e.library_stages || "",
		root_id: e.root_id,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		library_id: e.library_id || yi(),
		cost: e.cost ?? zi(e.location)
	})) : (e.media_dirs.length ? e.media_dirs : [""]).map((e) => Df(e));
}
var kf = (e) => !(e instanceof Ye) || e.status !== 400 ? null : ir(e.body) ?? null;
function Af({ data: e, receipt: t }) {
========
		library_id: e.library_id || gi(),
		cost: e.cost ?? Ii(e.location)
	})) : (e.media_dirs.length ? e.media_dirs : [""]).map((e) => kf(e));
}
var jf = (e) => !(e instanceof Ye) || e.status !== 400 ? null : tr(e.body) ?? null;
function Mf({ data: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = !e.section_errors?.media_sources && !e.section_errors?.library_count, r = !!e.media_sources?.some((e) => Oa(e.location));
	return (0, Z.useEffect)(() => {
		if (n && e.editable) {
			let t = /* @__PURE__ */ new Map();
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			for (let n of Of(e)) t.set(n.library_id, (t.get(n.library_id) ?? 0) + 1);
			xi("media", {
========
		library_id: e.library_id || gi(),
		cost: e.cost ?? Ii(e.location)
	})) : (e.media_dirs.length ? e.media_dirs : [""]).map((e) => Of(e));
}
var Af = (e) => !(e instanceof Ye) || e.status !== 400 ? null : tr(e.body) ?? null;
function jf({ data: e, receipt: t }) {
	let n = !e.section_errors?.media_sources && !e.section_errors?.library_count, r = !!e.media_sources?.some((e) => Ea(e.location));
	return (0, Z.useEffect)(() => {
		if (n && e.editable) {
			let t = /* @__PURE__ */ new Map();
			for (let n of kf(e)) t.set(n.library_id, (t.get(n.library_id) ?? 0) + 1);
========
			for (let n of Af(e)) t.set(n.library_id, (t.get(n.library_id) ?? 0) + 1);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			vi("media", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
				folders: [...t.values()],
				cloud: r
			});
		}
		let t = e.push_discovery;
		n && t && xi("discovery", {
			enabled: t.enabled,
			watchLocal: t.watch_local,
			cloud: t.cloud,
			webhook: t.enabled && t.cloud && !!t.config_toml,
			prefixes: t.prefixes.length
		});
	}, [
		e,
		r,
		n
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	]), /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
========
	]), /* @__PURE__ */ (0, $.jsx)(Yc, { entries: [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		n && {
			id: "library-folders",
			label: J("settings:libraryFolders.title"),
			content: e.editable ? /* @__PURE__ */ (0, $.jsx)(Mf, {
========
	]), /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
		n && {
			id: "library-folders",
			label: J("settings:libraryFolders.title"),
			content: e.editable ? /* @__PURE__ */ (0, $.jsx)(Nf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				data: e,
				receipt: t
			}) : /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "neutral",
				title: J("settings:mediaLibraries.readOnly"),
				children: e.notice
			})
		},
		n && !e.editable && !!e.media_sources && {
			id: "library-mounts",
			label: J("settings:mountStatus.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Pf, { data: e })
========
			content: /* @__PURE__ */ (0, $.jsx)(Ff, { data: e })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		n && r && {
			id: "library-cloud-proxy",
			label: J("settings:cloudProxy.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Ud, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(Wd, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		n && e.push_discovery && {
			id: "library-discovery",
			label: J("settings:fileDiscovery.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(bf, {
========
			content: /* @__PURE__ */ (0, $.jsx)(xf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				initial: e.push_discovery,
				receipt: t
			})
		},
		{
			id: "library-code-patterns",
			label: J("settings:codePatterns.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(qd, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(Jd, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		{
			id: "library-video-previews",
			label: J("settings:videoPreviews.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(nf, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(rf, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		{
			id: "library-transcoding",
			label: J("settings:transcoding.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(af, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(of, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		{
			id: "library-task-speed",
			label: J("settings:taskSpeed.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Xd, { receipt: t })
		}
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function jf({ data: e, receipt: t }) {
	let { checked: n, checkFailed: r } = ga(), { rows: i, edit: a, add: o, remove: s, errors: c, setErrors: l, picking: u, pick: d, inputRef: f } = Aa({
		initial: () => Of(e),
		blank: () => Df(),
		pickFolder: wf,
========
function Mf({ data: e, receipt: t }) {
	let { checked: n, checkFailed: r } = ma(), { rows: i, edit: a, add: o, remove: s, errors: c, setErrors: l, picking: u, pick: d, inputRef: f } = Oa({
		initial: () => kf(e),
		blank: () => Of(),
		pickFolder: Tf,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			content: /* @__PURE__ */ (0, $.jsx)(Zd, { receipt: t })
		}
	] });
}
function Nf({ data: e, receipt: t }) {
	let { checked: n, checkFailed: r } = ma(), { rows: i, edit: a, add: o, remove: s, errors: c, setErrors: l, picking: u, pick: d, inputRef: f } = Aa({
		initial: () => Af(e),
		blank: () => kf(),
		pickFolder: Ef,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		describe: K
	}), [p, m] = (0, Z.useState)(!1), h = X({
		queryKey: Xt,
		queryFn: ({ signal: e }) => Cr(e)
	}, vi).data?.metadata_only === !0, [g, _] = (0, Z.useState)(!1), [v, y] = (0, Z.useState)(""), [b, x] = (0, Z.useState)({}), [S, C] = (0, Z.useState)(null), w = (0, Z.useRef)(e.revision), T = (0, Z.useRef)(!1), E = Y();
	$i();
	let D = (e, t) => {
		i.forEach((n, r) => {
			n.library_id === i[e].library_id && a(r, t);
		});
	}, O = ia([...i.reduce((e, t) => e.has(t.library_id) ? e : e.set(t.library_id, t), /* @__PURE__ */ new Map()).values()], (e) => e.library_id), [k, ee] = (0, Z.useState)(null);
	(0, Z.useEffect)(() => {
		if (!k) return;
		let e = document.querySelector(`[data-library-key="${CSS.escape(k)}"] [data-library-head] input`);
		e?.scrollIntoView({ block: "center" }), e?.focus(), ee(null);
	}, [k]);
	let te = (e, t) => {
		let n = i.find((e) => e.library_id === t);
		if (n) {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			a(e, Ef(n));
========
			a(e, Df(n));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			return;
		}
		let r = yi();
		a(e, {
			library_id: r,
			library: "",
			library_icon: "",
			library_color: "",
			library_policy: "auto",
			library_stages: ""
		}), ee(r);
	};
	(0, Z.useEffect)(() => {
		if (!S) return;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let e = setTimeout(() => location.assign(S.url), Pd);
========
		let e = setTimeout(() => location.assign(S.url), Fd);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		return () => clearTimeout(e);
	}, [S]);
	let ne = (e) => {
		e.preventDefault();
		let t = i.findIndex((e) => !e.cost);
		if (t >= 0) {
			_(!0);
			let n = e.currentTarget;
			requestAnimationFrame(() => n.querySelector(`[data-media-read-policy="${t}"] button`)?.focus());
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		} else E.busy || T.current || (y(""), T.current = !0, xf(p).then((e) => {
========
		} else E.busy || T.current || (y(""), T.current = !0, Sf(p).then((e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			T.current = !1, e && ae();
		}));
	}, re = (t) => e.media_sources?.find((e) => e.root_id === t.root_id && e.path === t.path), ie = (e) => {
		let t = e.transport === "smb" ? re(e) : void 0;
		return t?.smb_username || t?.smb_password_saved ? t : void 0;
	}, ae = () => {
		E.run("save", (t) => U(tt, {
			revision: w.current,
			media_dirs: i.map((e) => e.path),
			...e.media_sources ? { media_sources: i.map((e) => e.smb_clear && !ie(e) ? {
				...e,
				smb_clear: !1
			} : e) } : {},
			port: String(e.port),
			scan_now: p
		}, "POST", t), (e) => {
			w.current = e.revision, l([]), t(J("settings:shared.settingsSaved")), C(e);
		}, (e) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			let t = Af(e);
========
			let t = jf(e);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			l(t?.media_dirs ?? []), (!t || t.port) && y(t?.port || K(e));
		});
	};
	if (S) return /* @__PURE__ */ (0, $.jsx)(R, {
		guide: "media",
		title: J("settings:libraryFolders.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsxs)(I, {
			tone: "success",
			title: J("settings:shared.configSaved"),
			children: [
				J("settings:mediaLibraries.restartingRedirect"),
				/* @__PURE__ */ (0, $.jsx)(Jt, {
					href: S.url,
					size: "small",
					children: J("settings:mediaLibraries.goToCollection")
				}),
				J("shell:format.period")
			]
		}) })
	});
	let oe = i.some((e) => Oa(e.location)), se = oe ? (e.mount_dependencies ?? []).filter((e) => !e.available) : [];
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "media",
		title: J("settings:libraryFolders.title"),
		onSubmit: ne,
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(pf, {}),
========
			/* @__PURE__ */ (0, $.jsx)(mf, {}),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			/* @__PURE__ */ (0, $.jsx)("div", {
				role: "group",
				"aria-label": J("settings:libraryFolders.title"),
				className: "flex flex-col gap-4",
				children: O.map((e) => {
					let t = i.findIndex((t) => t.library_id === e.library_id), l = i.map((e, t) => ({
						row: e,
						index: t
					})).filter(({ row: t }) => t.library_id === e.library_id), p = e.library_policy, m = e.library || J("settings:mediaLibraries.untitled");
					return /* @__PURE__ */ (0, $.jsxs)("div", {
						"data-library-block": "",
						"data-library-key": e.library_id,
						className: or({
							variant: "raised",
							padding: "none",
							className: "flex flex-col p-2"
						}),
						"data-library": e.library_color ? e.library_id : void 0,
						children: [
							/* @__PURE__ */ (0, $.jsxs)("div", {
								"data-library-head": "",
								children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
									/* @__PURE__ */ (0, $.jsx)(lf, {
========
									/* @__PURE__ */ (0, $.jsx)(uf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
										label: J("settings:mediaLibraries.iconLabel", { name: m }),
										value: e.library_icon,
										kind: e.transport === "smb" ? "smb" : e.location,
										onChange: (e) => D(t, { library_icon: e })
									}),
									/* @__PURE__ */ (0, $.jsx)(F, {
										className: "w-full",
										"aria-label": J("settings:mediaLibraries.nameLabel", { name: m }),
										maxLength: 80,
										placeholder: J("settings:mediaLibraries.namePlaceholder"),
										value: e.library,
										onChange: (e) => D(t, { library: e })
									}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
									/* @__PURE__ */ (0, $.jsx)(gf, {
========
									/* @__PURE__ */ (0, $.jsx)(_f, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
										id: e.library_id,
										name: e.library,
										value: e.library_color,
										onChange: (e) => D(t, { library_color: e })
									}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
									/* @__PURE__ */ (0, $.jsx)(mf, {
========
									/* @__PURE__ */ (0, $.jsx)(hf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
										name: m,
										value: p,
										onChange: (n) => D(t, {
											library_policy: n,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
											library_stages: n === "custom" ? e.library_stages || df.join(",") : ""
========
											library_stages: n === "custom" ? e.library_stages || ff.join(",") : ""
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
										})
									})
								]
							}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							p === "custom" ? /* @__PURE__ */ (0, $.jsx)(hf, {
								name: m,
								value: Df(e),
								previewsOff: h,
								onChange: (e) => D(t, { library_stages: df.filter((t) => e.includes(t)).join(",") })
========
							p === "custom" ? /* @__PURE__ */ (0, $.jsx)(gf, {
								name: m,
								value: Of(e),
								previewsOff: h,
								onChange: (e) => D(t, { library_stages: ff.filter((t) => e.includes(t)).join(",") })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
							}) : null,
							/* @__PURE__ */ (0, $.jsxs)("div", {
								"data-library-folders": "",
								role: "group",
								"aria-label": J("settings:mediaLibraries.directoriesLabel", { name: m }),
								children: [l.map(({ row: t, index: o }) => {
									let p = ie(t), h = !!(p && t.smb_clear);
									return /* @__PURE__ */ (0, $.jsxs)(Ca, {
										label: J("settings:mediaLibraries.directoryLabel", { index: o + 1 }),
										path: t.path,
										onPath: (e) => a(o, {
											path: e,
											transport: e.startsWith("smb://") ? "smb" : t.transport,
											smb_clear: !1
										}),
										error: c[o],
										inputRef: f(o),
										picking: u === o,
										onPick: () => void d(o),
										onRemove: i.length > 1 ? () => s(o) : void 0,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
										status: re(t) ? /* @__PURE__ */ (0, $.jsx)(Mf, { online: re(t)?.online }) : null,
										children: [/* @__PURE__ */ (0, $.jsxs)(Sa, { children: [
											/* @__PURE__ */ (0, $.jsx)(Da, {
========
										status: re(t) ? /* @__PURE__ */ (0, $.jsx)(Nf, { online: re(t)?.online }) : null,
										children: [/* @__PURE__ */ (0, $.jsxs)(ba, { children: [
											/* @__PURE__ */ (0, $.jsx)(Ta, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
												index: o,
												value: t.transport === "smb" ? "smb" : t.location,
												options: Cf,
========
										status: re(t) ? /* @__PURE__ */ (0, $.jsx)(Pf, { online: re(t)?.online }) : null,
										children: [/* @__PURE__ */ (0, $.jsxs)(Sa, { children: [
											/* @__PURE__ */ (0, $.jsx)(Da, {
												index: o,
												value: t.transport === "smb" ? "smb" : t.location,
												options: wf,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
												onChange: (e) => {
													let n = e === "smb";
													a(o, {
														transport: n ? "smb" : "filesystem",
														location: n ? "local" : e,
														cost: n || e === "local" ? "free" : "",
														smb_clear: !1,
														path: n ? t.path.startsWith("smb://") ? t.path : "smb://" : t.path.startsWith("smb://") ? "" : t.path
													}), x((e) => {
														let t = { ...e };
														return delete t[o], t;
													});
												}
											}),
											/* @__PURE__ */ (0, $.jsx)(Ta, {
												index: o,
												cost: t.cost,
												onChange: (e) => a(o, { cost: e }),
												error: g && !t.cost ? J("settings:mediaLibraries.readPolicyRequired") : void 0
											}),
											t.root_id && !re(t) ? /* @__PURE__ */ (0, $.jsx)(xa, {
												label: J("settings:mediaLibraries.changeType"),
												className: "w-full @lg:w-auto @lg:flex-1",
												children: /* @__PURE__ */ (0, $.jsxs)(kn, {
													className: "w-full",
													"aria-label": J("settings:mediaLibraries.changeTypeLabel", { index: o + 1 }),
													placeholder: J("settings:mediaLibraries.changeTypePlaceholder"),
													selectedKey: t.change_mode || null,
													onSelectionChange: (e) => {
														e === "add" ? a(o, {
															root_id: void 0,
															root: "",
															change_mode: ""
														}) : a(o, { change_mode: "relocate" });
													},
													children: [/* @__PURE__ */ (0, $.jsx)(jn, {
														id: "relocate",
														glyph: "folder-sync",
														children: J("settings:mediaLibraries.relocate")
													}), /* @__PURE__ */ (0, $.jsx)(jn, {
														id: "add",
														glyph: "plus",
														children: J("settings:mediaLibraries.addAnother")
													})]
												})
											}) : null,
											O.length > 1 ? /* @__PURE__ */ (0, $.jsx)(xa, {
												label: J("settings:mediaLibraries.moveTo"),
												className: "w-full @lg:w-48",
												children: /* @__PURE__ */ (0, $.jsxs)(kn, {
													className: "w-full",
													"aria-label": J("settings:mediaLibraries.moveToLabel", { index: o + 1 }),
													selectedKey: t.library_id,
													renderValue: /* @__PURE__ */ (0, $.jsxs)("span", {
														className: "flex min-w-0 items-center gap-2",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
														children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: Cf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
========
														children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: wf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
														children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: Tf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
															className: "truncate",
															children: m
														})]
													}),
													onSelectionChange: (e) => {
														e && te(o, String(e));
													},
													children: [O.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
														id: e.library_id,
														textValue: e.library || J("settings:mediaLibraries.untitled"),
														children: /* @__PURE__ */ (0, $.jsxs)("span", {
															className: "flex min-w-0 items-center gap-2",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
															children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: Cf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
========
															children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: wf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
															children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: Tf(e) }), /* @__PURE__ */ (0, $.jsx)("span", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
																className: "truncate",
																children: e.library || J("settings:mediaLibraries.untitled")
															})]
														})
													}, e.library_id)), l.length > 1 ? /* @__PURE__ */ (0, $.jsx)(jn, {
														id: "new",
														textValue: J("settings:mediaLibraries.newLibrary"),
														children: /* @__PURE__ */ (0, $.jsxs)("span", {
															className: "flex min-w-0 items-center gap-2",
															children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: "plus" }), /* @__PURE__ */ (0, $.jsx)("span", { children: J("settings:mediaLibraries.newLibrary") })]
														})
													}) : null]
												})
											}) : null
										] }), t.transport === "smb" ? /* @__PURE__ */ (0, $.jsxs)("div", {
											className: "flex w-full flex-col gap-2",
											children: [
												/* @__PURE__ */ (0, $.jsxs)(Sa, { children: [/* @__PURE__ */ (0, $.jsx)(xa, {
													label: J("settings:smbShare.account"),
													className: "w-full @lg:flex-1",
													children: /* @__PURE__ */ (0, $.jsx)(F, {
														"aria-label": J("settings:smbShare.accountLabel", { index: o + 1 }),
														value: t.smb_username || "",
														autoComplete: "off",
														isDisabled: h,
														onChange: (e) => a(o, { smb_username: e })
													})
												}), /* @__PURE__ */ (0, $.jsx)(xa, {
													label: J("settings:smbShare.password"),
													className: "w-full @lg:flex-1",
													children: /* @__PURE__ */ (0, $.jsx)(F, {
														"aria-label": J("settings:smbShare.passwordLabel", { index: o + 1 }),
														type: "password",
														value: t.smb_password || "",
														autoComplete: "new-password",
														placeholder: p?.smb_password_saved ? J("settings:smbShare.keepPassword") : "",
														isDisabled: h,
														onChange: (e) => a(o, { smb_password: e })
													})
												})] }),
												p ? /* @__PURE__ */ (0, $.jsx)(dt, {
													isSelected: h,
													onChange: (e) => a(o, { smb_clear: e }),
													children: J("settings:smbShare.removeAccount")
												}) : null,
												/* @__PURE__ */ (0, $.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-3",
													children: [/* @__PURE__ */ (0, $.jsx)(V, {
														"data-smb-encryption": "",
														isSelected: t.smb_encrypt || !1,
														isDisabled: h,
														onChange: (e) => a(o, { smb_encrypt: e }),
														children: J("settings:smbShare.requireEncryption")
													}), /* @__PURE__ */ (0, $.jsx)(A, {
														className: "ml-auto",
														variant: "secondary",
														...W(E.busy === `smb-${o}`),
														onClick: () => void E.run(`smb-${o}`, (e) => U("/api/configuration/smb/test", t, "POST", e), (e) => {
															let t = J("settings:smbShare.readable");
															x((n) => ({
																...n,
																[o]: {
																	message: t,
																	directories: e.directories
																}
															})), n(t);
														}, (e) => {
															let t = K(e);
															x((e) => ({
																...e,
																[o]: {
																	message: t,
																	directories: []
																}
															})), r(J("settings:connectionCheck.action", { service: "SMB" }), t);
														}),
														children: J("settings:smbShare.testConnection")
													})]
												}),
												b[o] ? /* @__PURE__ */ (0, $.jsx)(P, { children: b[o].message }) : null,
												b[o]?.directories.length ? /* @__PURE__ */ (0, $.jsx)(kn, {
													"aria-label": J("settings:smbShare.subdirectoryLabel", { index: o + 1 }),
													placeholder: J("settings:smbShare.openSubdirectory"),
													selectedKey: null,
													onSelectionChange: (e) => {
														e && (a(o, {
															path: t.path.replace(/\/$/, "") + "/" + encodeURIComponent(String(e)),
															smb_clear: !1
														}), x((e) => ({
															...e,
															[o]: {
																message: J("settings:smbShare.testSubdirectory"),
																directories: []
															}
														})));
													},
													children: b[o].directories.map((e) => /* @__PURE__ */ (0, $.jsx)(jn, {
														id: e,
														glyph: "folder-open",
														children: e
													}, e))
												}) : null,
												/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:smbShare.help") })
											]
										}) : null]
									}, o);
								}), /* @__PURE__ */ (0, $.jsx)("div", {
									className: "flex",
									children: /* @__PURE__ */ (0, $.jsx)(A, {
										variant: "secondary",
										"aria-label": J("settings:mediaLibraries.addDirectoryLabel", { name: m }),
										onClick: () => {
											o(), a(i.length, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
												...Ef(e),
========
												...Df(e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
												location: e.location,
												cost: e.cost
											});
										},
										children: J("settings:mediaLibraries.addDirectory")
									})
								})]
							})
						]
					}, e.library_id);
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				className: "self-start",
				onClick: o,
				children: J("settings:mediaLibraries.addLibrary")
			}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(P, { children: Ht }),
			oe ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Ea, {}), /* @__PURE__ */ (0, $.jsx)(Id, {})] }) : null,
========
			/* @__PURE__ */ (0, $.jsx)(P, { children: zt }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			oe ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(wa, {}), /* @__PURE__ */ (0, $.jsx)(Ld, {})] }) : null,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			oe ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Ea, {}), /* @__PURE__ */ (0, $.jsx)(Rd, {})] }) : null,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			se.map((e) => /* @__PURE__ */ (0, $.jsxs)(P, { children: [
				J("settings:mediaLibraries.dependencyMissingName", { name: e.name }),
				J("shell:format.sentenceGap"),
				/* @__PURE__ */ (0, $.jsxs)(Mt, {
					href: e.download_url,
					children: [
						J("settings:shared.download"),
						" ",
						e.name
					]
				})
			] }, e.name)),
			/* @__PURE__ */ (0, $.jsx)(dt, {
				isSelected: p,
				onChange: m,
				children: J("settings:mediaLibraries.scanAfterSave")
			}),
			v ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: J("settings:shared.notSaved"),
				children: v
			}) : null
		] }), /* @__PURE__ */ (0, $.jsx)(N, {
			status: J("settings:libraryFolders.restartNotice"),
			children: /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				...W(E.busy === "save"),
				children: J("settings:shared.saveSettings")
			})
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Mf({ online: e }) {
	return /* @__PURE__ */ (0, $.jsx)(_a, { online: e });
}
function Nf({ data: e }) {
	let t = e.media_sources, n = Y(), { checked: r, checkFailed: i } = ga();
========
function Nf({ online: e }) {
	return /* @__PURE__ */ (0, $.jsx)(ha, { online: e });
}
function Pf({ data: e }) {
========
function Pf({ online: e }) {
	return /* @__PURE__ */ (0, $.jsx)(ha, { online: e });
}
function Ff({ data: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.media_sources, n = Y(), { checked: r, checkFailed: i } = ma();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	return t ? /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "mounts",
		title: J("settings:mountStatus.title"),
		children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(It, { children: t.map((e, t) => /* @__PURE__ */ (0, $.jsxs)(M, {
				term: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Vn, { mark: ka(e.location) }), xf(e.location)] }),
				children: [e.path || J("settings:mountStatus.notConfigured"), /* @__PURE__ */ (0, $.jsx)(Mf, { online: e.online })]
========
			/* @__PURE__ */ (0, $.jsx)(Pt, { children: t.map((e, t) => /* @__PURE__ */ (0, $.jsxs)(M, {
				term: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: Da(e.location) }), Sf(e.location)] }),
				children: [e.path || J("settings:mountStatus.notConfigured"), /* @__PURE__ */ (0, $.jsx)(Nf, { online: e.online })]
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			/* @__PURE__ */ (0, $.jsx)(Pt, { children: t.map((e, t) => /* @__PURE__ */ (0, $.jsxs)(M, {
				term: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Rn, { mark: ka(e.location) }), Cf(e.location)] }),
				children: [e.path || J("settings:mountStatus.notConfigured"), /* @__PURE__ */ (0, $.jsx)(Pf, { online: e.online })]
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}, t)) }),
			n.error ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(j, { children: n.error })
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				onClick: () => void n.run("refresh", (e) => br(e), (e) => {
					vi.setQueryData($e, e), !e.section_errors?.media_sources && e.media_sources ? r(J("settings:mountStatus.refreshed")) : i(J("settings:mountStatus.refresh"), e.section_errors?.media_sources?.message || J("settings:shared.notFound"));
				}, (e) => {
					let t = K(e);
					n.setError(t), i(J("settings:mountStatus.refresh"), t);
				}),
				...W(n.busy === "refresh"),
				children: J("settings:mountStatus.refresh")
			}) })
		]
	}) : null;
}
// src/react/settings/password-pair.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ff({ label: e, password: t, confirmation: n, onPassword: r, onConfirmation: i, disabled: a = !1, passwordError: o, passwordHint: s, confirmationError: c, confirmationInvalid: l = !1 }) {
========
function If({ label: e, password: t, confirmation: n, onPassword: r, onConfirmation: i, disabled: a = !1, passwordError: o, passwordHint: s, confirmationError: c, confirmationInvalid: l = !1 }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
		id: "access-password",
		type: "password",
		label: e,
		autoComplete: "new-password",
		maxLength: 256,
		value: t,
		onChange: r,
		isDisabled: a,
		isRequired: !a,
		validationBehavior: "aria",
		isInvalid: !a && !!o,
		hint: a ? s : o || s
	}), /* @__PURE__ */ (0, $.jsx)(F, {
		id: "access-confirm",
		type: "password",
		label: J("settings:accessPassword.confirm"),
		autoComplete: "new-password",
		maxLength: 256,
		value: n,
		onChange: i,
		isDisabled: a,
		isRequired: !a,
		validationBehavior: "aria",
		isInvalid: !a && (!!c || l),
		hint: a ? void 0 : c
	})] });
}
// src/react/settings/access-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var If = {
========
var Lf = {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	legacy: J("settings:accessPassword.legacyHelp"),
	locked: J("settings:accessPassword.lockedHelp"),
	password: J("settings:accessPassword.passwordHelp")
};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Lf({ initial: e, receipt: t, onSaved: n }) {
========
function Rf({ initial: e, receipt: t, onSaved: n }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(""), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)({}), h = (0, Z.useRef)(null), g = Y(), _ = (e) => {
		e.preventDefault();
		let p = {};
		r.mode === "password" && !a && (p.current_password = J("settings:accessPassword.enterCurrent")), d || ((s.length < 8 || s.length > 256) && (p.password = J("settings:accessPassword.lengthError")), s !== l && (p.confirmation = J("settings:accessPassword.mismatch"))), m(p), Object.keys(p).length ? requestAnimationFrame(() => h.current?.querySelector("input[aria-invalid=\"true\"]")?.focus()) : g.run("save", (e) => U("/api/configuration/access", {
			revision: r.revision,
			action: d ? "disable" : "set",
			confirm_disable: d,
			current_password: a,
			password: d ? "" : s,
			confirmation: d ? "" : l
		}, "POST", e), (e) => {
			i(e), o(""), c(""), u(""), f(!1), m({}), n?.(e), t(e.mode === "open" ? J("settings:accessPassword.turnedOff") : J("settings:shared.settingsSaved"));
		}, (e) => {
			let t = e instanceof Ye ? e.body : null, n = ir(t) || ir(t?.detail);
			n ? m(n) : g.setError(K(e));
		});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, v = If[r.mode], y = r.mode !== "locked";
========
	}, v = Lf[r.mode], y = r.mode !== "locked";
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "access",
		title: J("settings:accessPassword.title"),
		onSubmit: _,
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			ref: h,
			children: /* @__PURE__ */ (0, $.jsxs)(B, { children: [
				v ? /* @__PURE__ */ (0, $.jsx)(P, { children: v }) : null,
				r.mode === "open" ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "warning",
					title: J("settings:accessPassword.notSet"),
					children: J("settings:accessPassword.openWarning")
				}) : null,
				r.mode === "password" || r.mode === "legacy" ? /* @__PURE__ */ (0, $.jsx)(dt, {
					isSelected: d,
					onChange: f,
					children: J("settings:accessPassword.turnOff")
				}) : null,
				r.mode === "password" ? /* @__PURE__ */ (0, $.jsx)(F, {
					id: "access-current",
					type: "password",
					label: J("settings:accessPassword.current"),
					autoComplete: "current-password",
					maxLength: 256,
					value: a,
					onChange: o,
					isRequired: !0,
					validationBehavior: "aria",
					isInvalid: !!p.current_password,
					hint: p.current_password
				}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				y && !d ? /* @__PURE__ */ (0, $.jsx)(Ff, {
========
				y && !d ? /* @__PURE__ */ (0, $.jsx)(If, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					label: r.mode === "password" ? J("settings:accessPassword.new") : J("settings:accessPassword.set"),
					password: s,
					confirmation: l,
					onPassword: c,
					onConfirmation: u,
					passwordError: p.password,
					confirmationError: p.confirmation,
					passwordHint: J("settings:accessPassword.newHelp")
				}) : null,
				d ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "warning",
					title: J("settings:accessPassword.scope"),
					children: J("settings:accessPassword.disableWarning")
				}) : null,
				g.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: g.error }) : null
			] })
		}), y ? /* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
			type: "submit",
			...W(g.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) }) : null]
	});
}
// src/react/settings/api-token-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Rf = "/api/configuration/access/token/rotate";
function zf(e, t) {
	let n = J("settings:accessToken.scriptsInvalidated"), r = J(e === "legacy" ? "settings:accessToken.rotateEffectLegacy" : e === "open" ? "settings:accessToken.rotateEffectOpen" : "settings:accessToken.rotateEffectPassword", { scripts: n });
	return t ? J("settings:accessToken.rotateEffectPaired", { sentence: r }) : r;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function zf({ initial: e, mode: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(null), s = Y(), c = oa();
========
function Bf({ initial: e, mode: t, receipt: n }) {
========
var zf = "/api/configuration/access/token/rotate";
function Bf(e, t) {
	let n = J("settings:accessToken.scriptsInvalidated"), r = J(e === "legacy" ? "settings:accessToken.rotateEffectLegacy" : e === "open" ? "settings:accessToken.rotateEffectOpen" : "settings:accessToken.rotateEffectPassword", { scripts: n });
	return t ? J("settings:accessToken.rotateEffectPaired", { sentence: r }) : r;
}
function Vf({ initial: e, mode: t, receipt: n }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(null), s = Y(), c = ia();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:accessToken.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [
			/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:accessToken.help") }),
			a ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(F, {
							className: "min-w-0 flex-1",
							label: J("settings:accessToken.newToken"),
							value: a.token,
							isReadOnly: !0,
							autoComplete: "off"
						}), /* @__PURE__ */ (0, $.jsx)(A, {
							variant: "secondary",
							"aria-label": J("settings:accessToken.copyNew"),
							onClick: () => void s.run("copy", () => ma(a.token), () => n(J("settings:accessToken.copied"))),
							children: J("settings:accessToken.copy")
						})]
					}),
					s.error ? /* @__PURE__ */ (0, $.jsx)(P, {
						role: "status",
						children: J("settings:accessToken.copyFailed")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(I, {
						tone: "info",
						title: J("settings:accessToken.shownOnce"),
						children: J("settings:accessToken.shownOnceHelp")
					})
				]
			}) : null,
			a?.relogin ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "warning",
				title: J("settings:accessToken.reloginTitle"),
				children: J("settings:accessToken.reloginHelp")
			}) : null,
			r.rotatable ? null : /* @__PURE__ */ (0, $.jsx)(P, { children: r.reason })
		] }), r.rotatable ? /* @__PURE__ */ (0, $.jsx)(N, {
			status: J("settings:accessToken.immediate"),
			children: /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				onClick: () => void fr({
					title: J("settings:accessToken.rotateTitle"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					body: zf(t, r.paired),
					confirmLabel: J("settings:accessToken.rotate"),
					onConfirm: async () => {
						let e = await U(Rf, {});
========
					body: Bf(t, r.paired),
					confirmLabel: J("settings:accessToken.rotate"),
					onConfirm: async () => {
						let e = await U(zf, {});
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						i(e), o(e), e.mode === "legacy" && c.invalidateQueries({ queryKey: ["access-sessions"] }), n(e.signed_out ? J("settings:accessToken.rotatedSignedOut", { count: e.signed_out }) : J("settings:accessToken.rotated"));
					}
				}),
				children: J("settings:accessToken.rotate")
			})
		}) : null]
	});
}
// src/react/settings/certificate-trust.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Vf({ rows: e, label: t }) {
========
function Hf({ rows: e, label: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = e.length + 8, r = e.flatMap((e, t) => [...e].flatMap((e, n) => e === "1" ? [`M${n + 4} ${t + 4}h1v1h-1z`] : [])).join("");
	return /* @__PURE__ */ (0, $.jsx)("svg", {
		role: "img",
		"aria-label": t,
		viewBox: `0 0 ${n} ${n}`,
		shapeRendering: "crispEdges",
		className: "size-40 shrink-0 rounded-lg bg-white text-black",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			d: r,
			fill: "currentColor"
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Hf = [
========
var Uf = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	[J("settings:certificateTrust.iosDevices"), J("settings:certificateTrust.iosSteps")],
	["Android", J("settings:certificateTrust.androidSteps")],
	[J("settings:certificateTrust.computer"), J("settings:certificateTrust.computerSteps")]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Uf({ initial: e }) {
========
function Wf({ initial: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = Math.max(60, e.expires_in - 60) * 1e3, n = X({
		queryKey: ["ca-certificate"],
		initialData: e,
		queryFn: ({ signal: e }) => H("/api/configuration/certificate", e),
		staleTime: t,
		refetchInterval: t,
		refetchOnMount: !0,
		refetchOnWindowFocus: !0
	}), r = n.data, i = n.isError, a = r.fingerprint.split(":"), o = [
		0,
		8,
		16,
		24
	].map((e) => a.slice(e, e + 8).join(":"));
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:certificateTrust.title"),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(B, { children: [/* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:certificateTrust.help") }), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-wrap items-start gap-4",
				children: [i ? /* @__PURE__ */ (0, $.jsx)(I, {
					tone: "error",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "settings.certificateTrust.qrRefreshFailed",
						children: J("settings:certificateTrust.qrRefreshFailed")
					}),
					action: /* @__PURE__ */ (0, $.jsx)(A, {
						size: "small",
						variant: "secondary",
						disabled: n.isFetching,
						onClick: () => void n.refetch(),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-copy-key": "settings.certificateTrust.qrRetry",
							children: J("settings:certificateTrust.qrRetry")
						})
					}),
					children: K(n.error)
				}) : n.isStale ? /* @__PURE__ */ (0, $.jsx)(P, {
					role: "status",
					children: J("settings:certificateTrust.qrRefreshing")
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				}) : /* @__PURE__ */ (0, $.jsx)(Vf, {
========
				}) : /* @__PURE__ */ (0, $.jsx)(Hf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					rows: r.qr,
					label: J("settings:certificateTrust.qrLabel")
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-1 basis-64 flex-col gap-2",
					children: [/* @__PURE__ */ (0, $.jsxs)(It, { children: [/* @__PURE__ */ (0, $.jsx)(M, {
						term: J("settings:certificateTrust.fingerprint"),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							className: "flex max-w-sm flex-wrap justify-end gap-x-2 font-mono text-caption-1-regular",
							children: o.map((e, t) => /* @__PURE__ */ (0, $.jsx)("span", {
								className: "whitespace-nowrap",
								children: e
							}, t))
						})
					}), /* @__PURE__ */ (0, $.jsx)(M, {
						term: J("settings:certificateTrust.validUntil"),
						children: r.not_after
					})] }), !i && !n.isStale ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:certificateTrust.qrHelp") }) : null]
				})]
			})] }),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(L, { children: Hf.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(z, {
========
			/* @__PURE__ */ (0, $.jsx)(L, { children: Uf.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(z, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				label: e,
				description: t
			}, e)) }),
			/* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:certificateTrust.verifyHelp") })
			}),
			/* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(Xe, {
				href: r.download,
				download: "peach-local-ca.crt",
				leadingIcon: fa,
				children: J("settings:certificateTrust.download")
			}) })
		]
	});
}
// src/react/settings/device-sessions.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Uf = "/api/configuration/access/sessions", Wf = (e) => e.device || J("settings:deviceSessions.unknownBrowser"), Gf = {
	glyph: Vt,
	brand: "apple"
}, Kf = {
	glyph: ri,
========
var Wf = "/api/configuration/access/sessions", Gf = (e) => e.device || J("settings:deviceSessions.unknownBrowser"), Kf = {
	glyph: Rt,
	brand: "apple"
}, qf = {
	glyph: ei,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	brand: "android"
}, Jf = {
	iPhone: {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		platform: Gf,
		terminal: Qn
	},
	iPad: {
		platform: Gf,
		terminal: At
	},
	Android: {
		platform: Kf,
		terminal: Qn
	},
	"Android tablet": {
		platform: Kf,
		terminal: At,
========
		platform: Kf,
		terminal: Yn
	},
	iPad: {
		platform: Kf,
		terminal: Ot
	},
	Android: {
		platform: qf,
		terminal: Yn
	},
	"Android tablet": {
		platform: qf,
========
var Gf = "/api/configuration/access/sessions", Kf = (e) => e.device || J("settings:deviceSessions.unknownBrowser"), qf = {
	glyph: Rt,
	brand: "apple"
}, Jf = {
	glyph: ei,
	brand: "android"
}, Yf = {
	iPhone: {
		platform: qf,
		terminal: Yn
	},
	iPad: {
		platform: qf,
		terminal: Ot
	},
	Android: {
		platform: Jf,
		terminal: Yn
	},
	"Android tablet": {
		platform: Jf,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		terminal: Ot,
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		label: () => J("settings:deviceSessions.androidTablet")
	},
	ChromeOS: {
		platform: { browser: "chrome" },
		terminal: ha
	},
	Windows: {
		platform: {
			glyph: Yn,
			brand: "windows"
		},
		terminal: ha
	},
	macOS: {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		platform: Gf,
		terminal: ha
	},
	Linux: { terminal: ha }
}, Jf = "inline size-4 -mt-0.5 mr-1 align-middle";
function Yf({ platform: e }) {
	if ("browser" in e) return /* @__PURE__ */ (0, $.jsx)(ja, {
========
		platform: Kf,
		terminal: pa
	},
	Linux: { terminal: pa }
}, Yf = "inline size-4 -mt-0.5 mr-1 align-middle";
function Xf({ platform: e }) {
	if ("browser" in e) return /* @__PURE__ */ (0, $.jsx)(ka, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		name: e.browser,
		className: Yf
========
		platform: qf,
		terminal: pa
	},
	Linux: { terminal: pa }
}, Xf = "inline size-4 -mt-0.5 mr-1 align-middle";
function Zf({ platform: e }) {
	if ("browser" in e) return /* @__PURE__ */ (0, $.jsx)(ja, {
		name: e.browser,
		className: Xf
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	});
	let { glyph: t, brand: n } = e;
	return /* @__PURE__ */ (0, $.jsx)(t, {
		"aria-hidden": !0,
		"data-platform-mark": n,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		className: Yf
	});
}
function Zf({ row: e }) {
	if (!e.device) return Gf(e);
	let t = e.device.split(" · "), n = Jf[t.at(-1) ?? ""] ? t.pop() : "", r = t.join(" · "), i = n ? Jf[n].platform : void 0;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [Ma(r) ? /* @__PURE__ */ (0, $.jsx)(ja, {
			name: r,
			className: Yf
		}) : null, r] }) : null,
		r && n ? " · " : null,
		n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [i ? /* @__PURE__ */ (0, $.jsx)(Xf, { platform: i }) : null, Jf[n].label?.() ?? n] }) : null
	] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Zf({ row: e }) {
	let t = qf[e.device.split(" · ").at(-1) ?? ""]?.terminal ?? _r;
========
function Qf({ row: e }) {
	let t = Jf[e.device.split(" · ").at(-1) ?? ""]?.terminal ?? mr;
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		className: Xf
	});
}
function Qf({ row: e }) {
	if (!e.device) return Kf(e);
	let t = e.device.split(" · "), n = Yf[t.at(-1) ?? ""] ? t.pop() : "", r = t.join(" · "), i = n ? Yf[n].platform : void 0;
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [Ma(r) ? /* @__PURE__ */ (0, $.jsx)(ja, {
			name: r,
			className: Xf
		}) : null, r] }) : null,
		r && n ? " · " : null,
		n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [i ? /* @__PURE__ */ (0, $.jsx)(Zf, { platform: i }) : null, Yf[n].label?.() ?? n] }) : null
	] });
}
function $f({ row: e }) {
	let t = Yf[e.device.split(" · ").at(-1) ?? ""]?.terminal ?? mr;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(t, {
		"aria-hidden": !0,
		className: "size-5 shrink-0 text-foreground-icon-secondary"
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function $f({ row: e, children: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 items-center gap-3",
			children: [/* @__PURE__ */ (0, $.jsx)(Qf, { row: e }), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-regular text-text-primary",
					children: /* @__PURE__ */ (0, $.jsx)(Zf, { row: e })
				}), /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: np(e)
				})]
			})]
		}), t]
	});
}
function ep(e, t = Date.now() / 1e3) {
========
function ep({ row: e, children: t }) {
	return /* @__PURE__ */ (0, $.jsx)(_a, {
		icon: /* @__PURE__ */ (0, $.jsx)($f, { row: e }),
		label: /* @__PURE__ */ (0, $.jsx)(Qf, { row: e }),
		description: rp(e),
		children: t
	});
}
function tp(e, t = Date.now() / 1e3) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = Math.max(0, t - e);
	return n < 60 ? J("settings:deviceSessions.justNow") : n < 3600 ? J("settings:deviceSessions.minutesAgo", { count: Math.floor(n / 60) }) : n < 86400 ? J("settings:deviceSessions.hoursAgo", { count: Math.floor(n / 3600) }) : n < 2592e3 ? J("settings:deviceSessions.daysAgo", { count: Math.floor(n / 86400) }) : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(Yr);
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function tp(e) {
	return e.network === "loopback" ? J("settings:deviceSessions.loopback") : e.network ? e.remote ? J("settings:deviceSessions.viaRemoteAccess", { network: e.network }) : e.network : "";
}
var np = (e) => [J("settings:deviceSessions.lastActive", { time: ep(e.last_seen) }), tp(e)].filter(Boolean).join(" · ");
function rp({ revision: e, receipt: t }) {
	let n = X({
		queryKey: ["access-sessions", e],
		refetchOnMount: "always",
		queryFn: ({ signal: e }) => H(Wf, e)
========
function np(e) {
	return e.network === "loopback" ? J("settings:deviceSessions.loopback") : e.network ? e.remote ? J("settings:deviceSessions.viaRemoteAccess", { network: e.network }) : e.network : "";
}
var rp = (e) => [J("settings:deviceSessions.lastActive", { time: tp(e.last_seen) }), np(e)].filter(Boolean).join(" · ");
function ip({ revision: e, receipt: t }) {
	let n = X({
		queryKey: ["access-sessions", e],
		refetchOnMount: "always",
		queryFn: ({ signal: e }) => H(Gf, e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	});
	return n.error ? /* @__PURE__ */ (0, $.jsx)(R, {
		title: J("settings:signedInDevices.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(fn, {
			titleKey: "settings:deviceSessions.loadFailed",
			query: n
		}) })
	}) : n.isFetching || !n.data ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:deviceSessions.loading"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		html: vr
	}) : /* @__PURE__ */ (0, $.jsx)(rp, {
========
		html: hr
	}) : /* @__PURE__ */ (0, $.jsx)(ip, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		html: hr
	}) : /* @__PURE__ */ (0, $.jsx)(ap, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		initial: n.data,
		receipt: t
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function ip({ initial: e, receipt: t }) {
========
function ap({ initial: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [n, r] = (0, Z.useState)(e);
	(0, Z.useEffect)(() => r(e), [e]);
	let i = n.sessions.filter((e) => !e.current);
	(0, Z.useEffect)(() => {
		xi("devices", {
			rows: Math.min(n.sessions.length, 8),
			manageable: n.manageable && i.length > 0
		});
	}, [n, i.length]);
	let a = (e) => void fr({
		title: J("settings:deviceSessions.revokeTitle"),
		body: J("settings:deviceSessions.revokeBody", {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			device: Gf(e),
			details: np(e)
		}),
		confirmLabel: J("settings:deviceSessions.revokeConfirm"),
		onConfirm: async () => {
			r(await U(`${Wf}/revoke`, {
========
			device: Kf(e),
			details: rp(e)
		}),
		confirmLabel: J("settings:deviceSessions.revokeConfirm"),
		onConfirm: async () => {
			r(await U(`${Gf}/revoke`, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				revision: n.revision,
				id: e.id
			})), t(J("settings:deviceSessions.revoked"));
		}
	});
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:signedInDevices.title"),
		children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			n.sessions.length ? /* @__PURE__ */ (0, $.jsx)(L, { children: n.sessions.map((e) => /* @__PURE__ */ (0, $.jsx)($f, {
========
			n.sessions.length ? /* @__PURE__ */ (0, $.jsx)(L, { children: n.sessions.map((e) => /* @__PURE__ */ (0, $.jsx)(ep, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				row: e,
				children: e.current ? /* @__PURE__ */ (0, $.jsx)(ft, {
					color: "blue",
					variant: "caption",
					children: J("settings:deviceSessions.thisDevice")
				}) : n.manageable ? /* @__PURE__ */ (0, $.jsx)(A, {
					size: "small",
					variant: "secondary",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					"aria-label": J("settings:deviceSessions.revokeDevice", { device: Gf(e) }),
========
					"aria-label": J("settings:deviceSessions.revokeDevice", { device: Kf(e) }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					onClick: () => a(e),
					children: J("settings:deviceSessions.revoke")
				}) : null
			}, e.id)) }) : /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:deviceSessions.empty") }) }),
			!n.manageable && i.length ? /* @__PURE__ */ (0, $.jsx)(B, {
				divided: !0,
				children: /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:deviceSessions.serverOnly") })
			}) : null,
			n.manageable && i.length ? /* @__PURE__ */ (0, $.jsx)(N, {
				status: J("settings:signedInDevices.passwordChangeNotice"),
				children: /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					onClick: () => void fr({
						title: J("settings:deviceSessions.revokeOthersTitle"),
						body: J("settings:deviceSessions.revokeOthersBody", { count: i.length }),
						confirmLabel: J("settings:deviceSessions.revokeConfirm"),
						onConfirm: async () => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
							let e = await U(`${Wf}/revoke`, {
========
							let e = await U(`${Gf}/revoke`, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
								revision: n.revision,
								scope: "others"
							});
							r(e), t(J("settings:deviceSessions.revokedCount", { count: e.removed }));
						}
					}),
					children: J("settings:signedInDevices.revokeOthers")
				})
			}) : null
		]
	});
}
// src/react/settings/port-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var ap = [{
========
var op = [{
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	value: "0.0.0.0",
	label: J("settings:accessAddress.lanDevices")
}, {
	value: "127.0.0.1",
	label: J("settings:accessAddress.thisComputerOnly")
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
}], ap = (e) => /^\d+$/.test(e.trim()) && Number(e) >= 1 && Number(e) <= 65535 ? "" : q("errors.onboarding.portInvalid", ""), op = (e) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(e.trim()) ? "" : q("errors.onboarding.mdnsNameInvalid", "");
function sp({ data: e, receipt: t }) {
	let n = e.network, r = n ? n.editable : e.editable && e.port_editable !== !1, [i, a] = (0, Z.useState)(n?.host ?? "127.0.0.1"), [o, s] = (0, Z.useState)(n?.mdns_name ?? "peach"), [c, l] = (0, Z.useState)(String(e.port)), u = il(), d = u.errors, [f, p] = (0, Z.useState)(null), m = Y();
========
}], op = (e) => /^\d+$/.test(e.trim()) && Number(e) >= 1 && Number(e) <= 65535 ? "" : q("errors.onboarding.portInvalid", ""), sp = (e) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(e.trim()) ? "" : q("errors.onboarding.mdnsNameInvalid", "");
function cp({ data: e, receipt: t }) {
	let n = e.network, r = n ? n.editable : e.editable && e.port_editable !== !1, [i, a] = (0, Z.useState)(n?.host ?? "127.0.0.1"), [o, s] = (0, Z.useState)(n?.mdns_name ?? "peach"), [c, l] = (0, Z.useState)(String(e.port)), u = rl(), d = u.errors, [f, p] = (0, Z.useState)(null), m = Y();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
	return (0, Z.useEffect)(() => {
		if (!f) return;
		let e = setTimeout(() => location.assign(f.url), Pd);
========
}], sp = (e) => /^\d+$/.test(e.trim()) && Number(e) >= 1 && Number(e) <= 65535 ? "" : q("errors.onboarding.portInvalid", ""), cp = (e) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(e.trim()) ? "" : q("errors.onboarding.mdnsNameInvalid", "");
function lp({ data: e, receipt: t }) {
	let n = e.network, r = n ? n.editable : e.editable && e.port_editable !== !1, [i, a] = (0, Z.useState)(n?.host ?? "127.0.0.1"), [o, s] = (0, Z.useState)(n?.mdns_name ?? "peach"), [c, l] = (0, Z.useState)(String(e.port)), u = il(), d = u.errors, [f, p] = (0, Z.useState)(null), m = Y();
	return (0, Z.useEffect)(() => {
		if (!f) return;
		let e = setTimeout(() => location.assign(f.url), Fd);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		return () => clearTimeout(e);
	}, [f]), f ? /* @__PURE__ */ (0, $.jsx)(R, {
		guide: "port",
		title: J("settings:accessUrls.title"),
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsxs)(I, {
			tone: "success",
			title: J("settings:shared.configSaved"),
			children: [J("settings:accessAddress.restarting"), /* @__PURE__ */ (0, $.jsx)(Jt, {
				href: f.url,
				size: "small",
				children: J("settings:accessAddress.backToNetwork")
			})]
		}) })
	}) : /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "port",
		title: J("settings:accessUrls.title"),
		onSubmit: r ? (r) => {
			r.preventDefault();
			let a = r.currentTarget;
			u.check(a, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				port: op(c),
				mdns_name: n?.editable && i === "0.0.0.0" ? sp(o) : ""
========
				port: sp(c),
				mdns_name: n?.editable && i === "0.0.0.0" ? cp(o) : ""
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}) && m.run("save", (t) => U(tt, {
				revision: e.revision,
				media_dirs: e.media_dirs,
				...e.media_sources ? { media_sources: e.media_sources } : {},
				port: c,
				scan_now: !1,
				...n?.editable ? {
					host: i,
					...i === "0.0.0.0" ? { mdns_name: o } : {}
				} : {}
			}, "POST", t), (e) => {
				p({ url: new URL("/settings/network", e.url).href }), t(J("settings:shared.settingsSaved"));
			}, (e) => {
				let t = e instanceof Ye && e.status === 400 ? ir(e.body) : null;
				t && (t.port || t.host || t.mdns_name) ? u.check(a, t) : m.setError(K(e));
			});
		} : void 0,
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(lp, {
========
			n ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(up, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				label: J("settings:accessAddress.localUrl"),
				value: n.local_url,
				receipt: t
			}), n.lan_url || n.ip_url ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				/* @__PURE__ */ (0, $.jsx)(lp, {
========
				/* @__PURE__ */ (0, $.jsx)(up, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					label: J("settings:accessAddress.phoneUrl"),
					value: n.lan_url || n.ip_url,
					receipt: t
				}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				n.lan_url && n.ip_url ? /* @__PURE__ */ (0, $.jsx)(lp, {
========
				n.lan_url && n.ip_url ? /* @__PURE__ */ (0, $.jsx)(up, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					label: J("settings:accessAddress.alternateIp"),
					value: n.ip_url,
					receipt: t
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)(P, { children: [J("settings:accessAddress.sameWifi"), n.ip_url && n.lan_url ? J("settings:accessAddress.tryIp") : ""] })
			] }) : /* @__PURE__ */ (0, $.jsx)(P, { children: n.scope === "local" ? J("settings:accessAddress.localOnly") : J("settings:accessAddress.lanUnavailable") })] }) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n?.editable ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(gt, {
========
			r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n?.editable ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(id, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			r ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n?.editable ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(ad, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				id: "configHost",
				label: J("settings:accessAddress.whoCanConnect"),
				value: i,
				onChange: a,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				options: ap,
========
				options: op,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				isDisabled: !!m.busy,
				isInvalid: !!d.host,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				errorMessage: d.host
			}), i === "0.0.0.0" ? /* @__PURE__ */ (0, $.jsx)(_t, {
========
				children: d.host ? /* @__PURE__ */ (0, $.jsx)(j, { children: d.host }) : null
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			}), i === "0.0.0.0" ? /* @__PURE__ */ (0, $.jsx)(ad, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			}), i === "0.0.0.0" ? /* @__PURE__ */ (0, $.jsx)(od, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				id: "configMdnsName",
				"data-settings-field": "mdns_name",
				label: J("settings:accessUrls.lanUrl"),
				value: o,
				onChange: (e) => {
					s(e), u.update("mdns_name");
				},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				onBlur: () => u.update("mdns_name", sp(o)),
========
				onBlur: () => u.update("mdns_name", cp(o)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				prefix: n.local_url.startsWith("https:") ? "https://" : "http://",
				suffix: ".local",
				autoComplete: "off",
				spellCheck: "false",
				maxLength: 63,
				isDisabled: !!m.busy,
				validationBehavior: "aria",
				isInvalid: !!d.mdns_name,
				hint: d.mdns_name || void 0
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			}) : null] }) : null, /* @__PURE__ */ (0, $.jsx)(_t, {
========
			}) : null] }) : null, /* @__PURE__ */ (0, $.jsx)(ad, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			}) : null] }) : null, /* @__PURE__ */ (0, $.jsx)(od, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				id: "configPort",
				"data-settings-field": "port",
				label: J("settings:accessUrls.port"),
				prefix: "localhost:",
				inputMode: "numeric",
				value: c,
				onChange: (e) => {
					l(e), u.update("port");
				},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				onBlur: () => u.update("port", op(c)),
========
				onBlur: () => u.update("port", sp(c)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				isDisabled: !!m.busy,
				validationBehavior: "aria",
				isInvalid: !!d.port,
				hint: d.port
			})] }) : /* @__PURE__ */ (0, $.jsx)(P, { children: e.notice || J("settings:accessAddress.managedByStartup") }),
			n?.editable && i === "0.0.0.0" && n.scope === "local" ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("settings:accessAddress.phoneUrlAfterRestart") }) : null,
			m.error ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: J("settings:shared.notSaved"),
				children: m.error
			}) : null
		] }), r ? /* @__PURE__ */ (0, $.jsx)(N, {
			status: J("settings:accessUrls.restartNotice"),
			children: /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				...W(m.busy === "save"),
				children: J("settings:shared.saveSettings")
			})
		}) : null]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function lp({ label: e, value: t, receipt: n }) {
========
function up({ label: e, value: t, receipt: n }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let r = Y();
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-wrap items-end gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)(F, {
				className: "min-w-0 flex-1",
				label: e,
				value: t,
				isReadOnly: !0,
				autoComplete: "off"
			}), /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				"aria-label": J("settings:accessAddress.copyLabel", { label: e }),
				onClick: () => void r.run("copy", () => ma(t), () => n(J("settings:accessAddress.copied"))),
				children: J("settings:accessAddress.copyUrl")
			})]
		}), r.error ? /* @__PURE__ */ (0, $.jsx)(P, {
			role: "status",
			children: J("settings:accessAddress.copyFailed")
		}) : null]
	});
}
// src/react/settings/peach-proxy-fields.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var up = [
========
var dp = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	[
		"environment",
		J("settings:peachProxy.environment"),
		"monitor"
	],
	[
		"direct",
		J("settings:cloudProxy.direct"),
		"globe"
	],
	[
		"proxy",
		J("settings:shared.custom"),
		"settings"
	]
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], dp = [
	up[0],
	up[1],
========
], fp = [
	dp[0],
	dp[1],
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	[
		"peach",
		J("settings:peachProxy.usePeachProxy"),
		"settings"
	]
];
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function dp({ mode: e, onChange: t, labelledBy: n, website: r = !1 }) {
	return /* @__PURE__ */ (0, $.jsx)(kn, {
========
function fp({ mode: e, onChange: t, labelledBy: n, website: r = !1 }) {
========
function pp({ mode: e, onChange: t, labelledBy: n, website: r = !1 }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(En, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		"aria-label": n ? void 0 : J(r ? "settings:peachProxy.website" : "settings:peachProxy.mode"),
		"aria-labelledby": n,
		selectedKey: e,
		onSelectionChange: (e) => {
			e !== null && t(String(e));
		},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		children: (r ? up : lp).map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(jn, {
========
		children: (r ? dp : up).map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		children: (r ? fp : dp).map(([e, t, n]) => /* @__PURE__ */ (0, $.jsx)(On, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			id: e,
			glyph: n,
			children: t
		}, e))
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function pp({ id: e, value: t, onChange: n, saved: r = !1, required: i, error: a, onBlur: o }) {
========
function mp({ id: e, value: t, onChange: n, saved: r = !1, required: i, error: a, onBlur: o }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)(F, {
		id: e,
		type: "password",
		label: J("settings:peachProxy.url"),
		autoComplete: "off",
		spellCheck: "false",
		"data-settings-field": e,
		value: t,
		onChange: n,
		onBlur: o,
		placeholder: r ? J("settings:peachProxy.savedPlaceholder") : "http://127.0.0.1:7890",
		validationBehavior: "aria",
		isRequired: i,
		isInvalid: !!a,
		hint: a
	});
}
// src/react/settings/tunnel-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var mp = 2e3, hp = 3e5, gp = [["quick", J("settings:cloudflareTunnel.quick")], ["named", J("settings:cloudflareTunnel.named")]], _p = {
	quick: J("settings:remoteAccess.quickHelp"),
	named: J("settings:remoteAccess.namedHelp")
};
function vp(e, t = !1) {
========
var hp = 2e3, gp = 3e5, _p = [["quick", J("settings:cloudflareTunnel.quick")], ["named", J("settings:cloudflareTunnel.named")]], vp = {
	quick: J("settings:remoteAccess.quickHelp"),
	named: J("settings:remoteAccess.namedHelp")
};
function yp(e, t = !1) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (!e.trim() && !t) return "";
	let n = e.trim().replace(/\.+$/, "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").replace(/\.+$/, "");
	return n ? n.length > 253 || !/^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i.test(n) ? q("errors.tunnel.invalidHostname", "", { value: e }) : "" : q("errors.tunnel.hostnameRequired", "");
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function yp({ revision: e, initial: t, receipt: n, blocked: r = !1 }) {
========
function bp({ revision: e, initial: t, receipt: n, blocked: r = !1 }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let [i, a] = (0, Z.useState)(t);
	(0, Z.useEffect)(() => {
		r && a((e) => e.state === "stopped" ? e : {
			...e,
			enabled: !1,
			state: "stopped",
			url: ""
		});
	}, [r]);
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	let [o, s] = (0, Z.useState)(e), [c, l] = (0, Z.useState)(t.mode), [u, d] = (0, Z.useState)(t.hostname), [f, p] = (0, Z.useState)(""), m = il(), h = m.errors, g = Y(), _ = i.state === "starting" || i.state === "running", v = i.named_available && c === "named";
========
	let [o, s] = (0, Z.useState)(e), [c, l] = (0, Z.useState)(t.mode), [u, d] = (0, Z.useState)(t.hostname), [f, p] = (0, Z.useState)(""), m = rl(), h = m.errors, g = Y(), _ = i.state === "starting" || i.state === "running", v = i.named_available && c === "named";
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	let [o, s] = (0, Z.useState)(e), [c, l] = (0, Z.useState)(t.mode), [u, d] = (0, Z.useState)(t.hostname), [f, p] = (0, Z.useState)(""), m = il(), h = m.errors, g = Y(), _ = i.state === "starting" || i.state === "running", v = i.named_available && c === "named";
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	(0, Z.useEffect)(() => {
		if (i.state !== "starting") return;
		let e = new AbortController();
		return mi({
			signal: e.signal,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			everyMs: pp,
			limitMs: mp,
			read: (e) => br(e),
========
			everyMs: mp,
			limitMs: hp,
========
			everyMs: hp,
			limitMs: gp,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			read: (e) => _r(e),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
			apply: (e) => {
				e.tunnel && (vi.setQueryData($e, e), a(e.tunnel), s(e.revision));
			},
			done: (e) => !!e.tunnel && e.tunnel.state !== "starting"
		}), () => e.abort();
	}, [i.state]);
	let y = (e, t, n, r) => {
		m.check(e, {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			hostname: v && !_ ? vp(u, n && !i.hostname) : "",
========
			hostname: v && !_ ? yp(u, n && !i.hostname) : "",
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			token: v && n && !_ && !i.token_set && !f.trim() ? q("errors.tunnel.tokenRequired", "") : ""
		}) && g.run(t, (e) => U("/api/configuration/tunnel", {
			revision: o,
			enabled: n,
			mode: c,
			hostname: u,
			token: f
		}, "POST", e), (e) => {
			a(e), s(e.revision), l(e.mode), d(e.hostname), p(""), r(e);
		}, (t) => {
			let n = t instanceof Ye ? t.body : null, r = ir(n) || ir(n?.detail);
			r ? m.check(e, r) : g.setError(K(t));
		});
	};
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		id: "tunnel",
		guide: "tunnel",
		title: J("settings:remoteAccess.title"),
		onSubmit: (e) => {
			e.preventDefault(), y(e.currentTarget, "save", _, () => n(J("settings:shared.settingsSaved")));
		},
		aside: /* @__PURE__ */ (0, $.jsx)(Hn, {
			tone: i.error ? "error" : _ ? "progress" : "neutral",
			children: i.error ? J("settings:cloudflareTunnel.connectionFailed") : i.state === "running" ? J("settings:shared.running") : i.state === "starting" ? J("settings:cloudflareTunnel.connectingStatus") : J("settings:shared.stopped")
		}),
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [
			i.named_available ? /* @__PURE__ */ (0, $.jsx)(On, {
				"aria-label": J("settings:cloudflareTunnel.modeLabel"),
				value: c,
				isDisabled: _ || r,
				onChange: (e) => {
					l(e), m.clear();
				},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				className: bn,
				children: hp.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(He, {
========
				className: _n,
				children: gp.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(He, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				className: _n,
				children: _p.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(He, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					value: e,
					className: yn,
					children: t
				}, e))
			}) : null,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(P, { children: _p[v ? "named" : "quick"] }),
========
			/* @__PURE__ */ (0, $.jsx)(P, { children: vp[v ? "named" : "quick"] }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			v ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(F, {
				id: "tunnel-hostname",
				"data-settings-field": "hostname",
				label: J("settings:remoteAccess.hostname"),
				autoComplete: "off",
				maxLength: 253,
				value: u,
				onChange: (e) => {
					d(e), m.update("hostname");
				},
				isDisabled: _ || r,
				validationBehavior: "aria",
				onBlur: () => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					u.trim() && m.update("hostname", vp(u));
========
					u.trim() && m.update("hostname", yp(u));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				},
				isInvalid: !!h.hostname,
				hint: h.hostname || J("settings:remoteAccess.hostnameHelp")
			}), /* @__PURE__ */ (0, $.jsx)(F, {
				id: "tunnel-token",
				"data-settings-field": "token",
				type: "password",
				label: J("settings:remoteAccess.tunnelToken"),
				autoComplete: "off",
				maxLength: 2048,
				value: f,
				onChange: (e) => {
					p(e), m.update("token");
				},
				isDisabled: _ || r,
				validationBehavior: "aria",
				isInvalid: !!h.token,
				hint: h.token || (i.token_set ? J("settings:cloudflareTunnel.tokenSaved") : J("settings:cloudflareTunnel.tokenHint"))
			})] }) : null,
			i.available ? null : /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "warning",
				title: J("settings:cloudflareTunnel.binaryMissing"),
				children: J("settings:cloudflareTunnel.binaryMissingHelp")
			}),
			i.state === "running" && i.url ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "info",
				title: J("settings:cloudflareTunnel.publicUrl"),
				children: /* @__PURE__ */ (0, $.jsx)(Mt, {
					href: i.url,
					children: i.url
				})
			}) : null,
			i.state === "starting" ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "info",
				title: J("settings:cloudflareTunnel.connectingTitle"),
				children: J("settings:cloudflareTunnel.connectingHelp")
			}) : null,
			i.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: G(i, "error") }) : null,
			g.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: g.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(N, { children: [/* @__PURE__ */ (0, $.jsx)(A, {
			variant: i.named_available ? "secondary" : "primary",
			onClick: (e) => y(e.currentTarget.form, "toggle", !_, (e) => n(e.enabled ? J("settings:cloudflareTunnel.started") : J("settings:cloudflareTunnel.stopped"))),
			...W(g.busy === "toggle"),
			disabled: r && !_,
			children: J(_ ? "settings:cloudflareTunnel.stop" : "settings:remoteAccess.start")
		}), i.named_available ? /* @__PURE__ */ (0, $.jsx)(A, {
			type: "submit",
			...W(g.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) : null] })]
	});
}
// src/react/settings/network-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function bp({ data: e, receipt: t, issues: n }) {
	let [r, i] = (0, Z.useState)(e.access), a = r?.mode === "open" || r?.mode === "locked";
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n, /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
========
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n, /* @__PURE__ */ (0, $.jsx)(Yc, { entries: [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		(!!e.network || e.editable && e.port_editable !== !1 && !e.section_errors?.media_sources) && {
			id: "network-addresses",
			label: J("settings:accessUrls.title"),
			content: /* @__PURE__ */ (0, $.jsx)(cp, {
========
function xp({ data: e, receipt: t, issues: n }) {
	let [r, i] = (0, Z.useState)(e.access), a = r?.mode === "open" || r?.mode === "locked";
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [n, /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
		(!!e.network || e.editable && e.port_editable !== !1 && !e.section_errors?.media_sources) && {
			id: "network-addresses",
			label: J("settings:accessUrls.title"),
			content: /* @__PURE__ */ (0, $.jsx)(lp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				data: e,
				receipt: t
			})
		},
		e.access && {
			id: "network-access",
			label: J("settings:accessPassword.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Lf, {
========
			content: /* @__PURE__ */ (0, $.jsx)(Rf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				initial: e.access,
				receipt: t,
				onSaved: i
			})
		},
		r && (r.mode === "password" || r.mode === "legacy") && {
			id: "network-devices",
			label: J("settings:signedInDevices.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(rp, {
========
			content: /* @__PURE__ */ (0, $.jsx)(ip, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				revision: r.revision,
				receipt: t
			})
		},
		r && e.api_token && {
			id: "network-api-token",
			label: J("settings:accessToken.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Bf, {
========
			content: /* @__PURE__ */ (0, $.jsx)(Vf, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				initial: e.api_token,
				mode: r.mode,
				receipt: t
			})
		},
		e.certificate && {
			id: "network-certificate",
			label: J("settings:certificateTrust.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Uf, { initial: e.certificate })
========
			content: /* @__PURE__ */ (0, $.jsx)(Wf, { initial: e.certificate })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		e.tunnel && {
			id: "network-tunnel",
			label: J("settings:remoteAccess.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(yp, {
========
			content: /* @__PURE__ */ (0, $.jsx)(bp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				revision: e.revision,
				initial: e.tunnel,
				receipt: t,
				blocked: a
			})
		},
		e.peach_proxy && {
			id: "peachProxy",
			label: J("settings:peachProxy.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(xp, {
========
			content: /* @__PURE__ */ (0, $.jsx)(Sp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				initial: e.peach_proxy,
				receipt: t
			})
		}
	] })] });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function bp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.mode), [o, s] = (0, Z.useState)(e.website_mode ?? "environment"), [c, l] = (0, Z.useState)(""), u = Y(), d = il(), f = () => {
========
function xp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.mode), [o, s] = (0, Z.useState)(e.website_mode ?? "environment"), [c, l] = (0, Z.useState)(""), u = Y(), d = rl(), f = () => {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Sp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.mode), [o, s] = (0, Z.useState)(e.website_mode ?? "environment"), [c, l] = (0, Z.useState)(""), u = Y(), d = il(), f = () => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		if (i !== "proxy" || !c && n.proxy_saved) return "";
		let e = c.trim(), t = /^(?:https?|socks5h?):\/\/([^/?#\s]+)\/?$/i.exec(e)?.[1];
		if (t && /:\d+$/.test(t)) try {
			if (new URL(e).hostname && Number(t.split(":").at(-1)) > 0) return "";
		} catch {}
		return q("errors.peachProxy.addressInvalid", "");
	};
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "proxy",
		title: J("settings:peachProxy.title"),
		onSubmit: (e) => {
			e.preventDefault(), d.check(e.currentTarget, { peachProxyAddress: f() }) && u.run("save", (e) => U("/api/configuration/peach-proxy", {
				mode: i,
				proxy: c,
				website_mode: o
			}, "POST", e), (e) => {
				r(e), l(""), t(J("settings:shared.settingsSaved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, $.jsxs)(L, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:peachProxy.mode"),
				description: J("settings:peachProxy.modeHelp"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: /* @__PURE__ */ (0, $.jsx)(fp, {
========
				children: /* @__PURE__ */ (0, $.jsx)(pp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					mode: i,
					onChange: (e) => {
						a(e), d.clear();
					}
				})
			}), /* @__PURE__ */ (0, $.jsx)(z, {
				label: J("settings:peachProxy.website"),
				description: J("settings:peachProxy.websiteHelp"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: /* @__PURE__ */ (0, $.jsx)(fp, {
========
				children: /* @__PURE__ */ (0, $.jsx)(pp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					website: !0,
					mode: o,
					onChange: s
				})
			})] }),
			i === "proxy" || n.needs_selection || u.error ? /* @__PURE__ */ (0, $.jsxs)(B, {
				divided: !0,
				children: [
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					i === "proxy" ? /* @__PURE__ */ (0, $.jsx)(pp, {
========
					i === "proxy" ? /* @__PURE__ */ (0, $.jsx)(mp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						id: "peachProxyAddress",
						value: c,
						saved: n.proxy_saved,
						error: d.errors.peachProxyAddress,
						onBlur: () => {
							c && d.update("peachProxyAddress", f());
						},
						onChange: (e) => {
							l(e), d.update("peachProxyAddress");
						}
					}) : null,
					n.needs_selection ? /* @__PURE__ */ (0, $.jsx)(I, {
						tone: "warning",
						title: J("settings:peachProxy.chooseMode"),
						children: J("settings:peachProxy.modeConflict")
					}) : null,
					u.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: u.error }) : null
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
				type: "submit",
				...W(u.busy === "save"),
				children: J("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/follow-manage/credentials.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var xp = J("follow:sourceCredentials.clearBody"), Sp = J("follow:sourceCredentials.worldReadable"), Cp = [Pt, Nt];
function wp(e, t) {
	return (e.shared_fields || []).includes(t) ? J("follow:sourceCredentials.fromSharedHint") : e.fields.includes(t) ? J("follow:sourceCredentials.savedHint") : J("follow:sourceCredentials.notSet");
}
function Tp({ row: e }) {
	if (mr(e)) return /* @__PURE__ */ (0, $.jsx)(ft, {
========
var Sp = J("follow:sourceCredentials.clearBody"), Cp = J("follow:sourceCredentials.worldReadable"), wp = [Mt, jt];
function Tp(e, t) {
	return (e.shared_fields || []).includes(t) ? J("follow:sourceCredentials.fromSharedHint") : e.fields.includes(t) ? J("follow:sourceCredentials.savedHint") : J("follow:sourceCredentials.notSet");
}
function Ep({ row: e }) {
========
var Cp = J("follow:sourceCredentials.clearBody"), wp = J("follow:sourceCredentials.worldReadable"), Tp = [Mt, jt];
function Ep(e, t) {
	return (e.shared_fields || []).includes(t) ? J("follow:sourceCredentials.fromSharedHint") : e.fields.includes(t) ? J("follow:sourceCredentials.savedHint") : J("follow:sourceCredentials.notSet");
}
function Dp({ row: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if (dr(e)) return /* @__PURE__ */ (0, $.jsx)(ft, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		variant: "caption",
		color: "lime",
		children: J("follow:sourceCredentials.configured")
	});
	let t = e.requirement === "required" ? "yellow" : e.requirement === "blocked" ? "rose" : "neutral";
	return /* @__PURE__ */ (0, $.jsx)(ft, {
		variant: "caption",
		color: t,
		children: nt[e.requirement] || ""
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ep({ row: e, readOnly: t, open: n, toast: r }) {
	let [i, a] = (0, Z.useState)({}), [o, s] = (0, Z.useState)(""), c = mr(e), l = e.browser_login === !0 && !t, u = Ia(Fa(e.provider), l && n, Cp), d = ra({
		mutationFn: (t) => Di(e.provider, t),
========
function Dp({ row: e, readOnly: t, open: n, toast: r }) {
	let [i, a] = (0, Z.useState)({}), [o, s] = (0, Z.useState)(""), c = dr(e), l = e.browser_login === !0 && !t, u = Fa(Pa(e.provider), l && n, wp), d = ta({
========
function Op({ row: e, readOnly: t, open: n, toast: r }) {
	let [i, a] = (0, Z.useState)({}), [o, s] = (0, Z.useState)(""), c = dr(e), l = e.browser_login === !0 && !t, u = Ia(Fa(e.provider), l && n, Tp), d = ta({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		mutationFn: (t) => wi(e.provider, t),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		onSuccess: (e, t) => {
			if (e.note) s(q(e.note_code ?? "", e.note));
			else {
				s(""), a({});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				for (let e of Cp) vi.invalidateQueries({
========
				for (let e of wp) hi.invalidateQueries({
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				for (let e of Tp) hi.invalidateQueries({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					queryKey: e,
					exact: !0
				});
				r(Object.keys(t).length ? J("follow:sourceCredentials.saved") : J("follow:sourceCredentials.cleared"));
			}
		},
		onError: (e) => s(K(e))
	}), f = () => {
		if (u.busy) return;
		let e = Object.fromEntries(Object.entries(i).map(([e, t]) => [e, t.trim()]).filter(([, e]) => e));
		Object.keys(e).length ? d.mutate(e) : s(J("follow:sourceCredentials.nothingEntered"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsxs)(P, { children: [G(e, "why"), e.where ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [" ", /* @__PURE__ */ (0, $.jsx)(Mt, {
				href: e.where,
				children: J("follow:sourceCredentials.getCredentials")
			})] }) : null] }),
			l ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
				className: "self-start",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: /* @__PURE__ */ (0, $.jsx)(Na, {
========
				children: /* @__PURE__ */ (0, $.jsx)(Ma, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				children: /* @__PURE__ */ (0, $.jsx)(Na, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					login: u,
					disabled: d.isPending,
					onStart: () => s("")
				})
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			}), /* @__PURE__ */ (0, $.jsx)(Pa, {
========
			}), /* @__PURE__ */ (0, $.jsx)(Na, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			}), /* @__PURE__ */ (0, $.jsx)(Pa, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				login: u,
				saved: c
			})] }) : null,
			e.howto ? /* @__PURE__ */ (0, $.jsx)(P, { children: G(e, "howto") }) : null,
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex w-full flex-col gap-3",
				children: (e.needs || []).map((n) => /* @__PURE__ */ (0, $.jsx)(F, {
					type: "password",
					label: n,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					placeholder: Tp(e, n),
========
					placeholder: Ep(e, n),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					autoComplete: "off",
					spellCheck: "false",
					isDisabled: t || u.busy,
					value: i[n] || "",
					onChange: (e) => a({
						...i,
						[n]: e
					}),
					className: "w-full min-w-0"
				}, n))
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "secondary",
					disabled: t,
					...W(d.isPending || u.busy),
					onClick: () => void fr({
						title: J("follow:sourceCredentials.clearTitle"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
						body: Sp,
========
						body: Cp,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						confirmLabel: J("follow:sourceCredentials.clearTitle"),
						danger: !0,
						holdToConfirm: !0,
						onConfirm: () => d.mutateAsync({})
					}),
					children: J("follow:shared.clear")
				}) : null, /* @__PURE__ */ (0, $.jsx)(A, {
					variant: "primary",
					disabled: t,
					...W(d.isPending || u.busy),
					onClick: f,
					children: J("follow:shared.saveSettings")
				})]
			}),
			o || u.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: o || u.error }) : null,
			(e.shared_fields || []).length ? /* @__PURE__ */ (0, $.jsx)(P, { children: J("follow:sourceCredentials.sharedFieldsHint", {
				count: e.shared_fields.length,
				fields: ni(e.shared_fields)
			}) }) : null,
			e.path ? /* @__PURE__ */ (0, $.jsx)(Tt, {
				summary: J("follow:sourceCredentials.credentialsFile"),
				children: /* @__PURE__ */ (0, $.jsx)(sn, {
					path: e.path,
					className: "font-mono text-caption-1-regular text-text-tertiary",
					onRevealed: r
				})
			}) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Dp({ row: e, readOnly: t, toast: n }) {
	let [r, i] = (0, Z.useState)(e.requirement === "required" && !mr(e)), a = /* @__PURE__ */ (0, $.jsxs)("span", {
========
var Op = (e) => e.requirement === "required" && !dr(e), kp = (e) => `credential-${e}`;
function Ap({ row: e, readOnly: t, open: n, onOpen: r, toast: i }) {
	let a = /* @__PURE__ */ (0, $.jsxs)("span", {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function kp({ row: e, readOnly: t, toast: n }) {
	let [r, i] = (0, Z.useState)(e.requirement === "required" && !dr(e)), a = /* @__PURE__ */ (0, $.jsxs)("span", {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				className: "inline-flex size-3.5 shrink-0 items-center justify-center",
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: /* @__PURE__ */ (0, $.jsx)(La, { provider: e.provider })
========
				children: /* @__PURE__ */ (0, $.jsx)(Ia, { provider: e.provider })
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				children: /* @__PURE__ */ (0, $.jsx)(La, { provider: e.provider })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}),
			/* @__PURE__ */ (0, $.jsx)("b", {
				className: "min-w-0 text-body-medium wrap-anywhere text-text-primary",
				children: e.provider_label
			}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(Ep, { row: e }),
========
			/* @__PURE__ */ (0, $.jsx)(Dp, { row: e }),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			e.missing.map((e) => /* @__PURE__ */ (0, $.jsx)(ft, {
				variant: "caption",
				color: "rose",
				children: J("follow:sourceCredentials.missingField", { field: e })
			}, e))
		]
	});
	return e.requirement === "none" || e.requirement === "blocked" ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-3 border-b border-separator-border px-6 py-5 last:border-b-0 max-sm:px-4",
		children: [a, e.requirement === "blocked" ? /* @__PURE__ */ (0, $.jsx)(P, { children: G(e, "why") }) : null]
	}) : /* @__PURE__ */ (0, $.jsxs)("div", {
		id: kp(e.provider),
		tabIndex: -1,
		"data-credential-provider": e.provider,
		className: "flex scroll-mt-20 flex-col gap-2 border-b border-separator-border px-6 py-5 outline-none last:border-b-0 max-sm:px-4",
		children: [
			a,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			/* @__PURE__ */ (0, $.jsx)(Tt, {
				summary: mr(e) ? J("follow:sourceCredentials.editCredentials") : J("follow:sourceCredentials.enterCredentials"),
				isOpen: r,
				onOpenChange: i,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: /* @__PURE__ */ (0, $.jsx)(Ep, {
========
			/* @__PURE__ */ (0, $.jsx)(Ct, {
				summary: dr(e) ? J("follow:sourceCredentials.editCredentials") : J("follow:sourceCredentials.enterCredentials"),
				isOpen: n,
				onOpenChange: r,
				children: /* @__PURE__ */ (0, $.jsx)(Dp, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
				children: /* @__PURE__ */ (0, $.jsx)(Op, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					row: e,
					readOnly: t,
					open: n,
					toast: i
				})
			}),
			e.world_readable ? /* @__PURE__ */ (0, $.jsx)(I, {
				tone: "error",
				title: J("follow:sourceCredentials.permissionsTooOpen"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				children: Cp
========
				children: wp
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}) : null
		]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Op({ data: e, readOnly: t, toast: n, embedded: r = !1 }) {
	let i = e.providers || [], a = i.filter((e) => e.requirement === "required" && !mr(e));
========
function jp({ data: e, readOnly: t, toast: n, embedded: r = !1 }) {
	let i = e.providers || [], a = i.filter(Op), [o, s] = (0, Z.useState)({}), c = i.filter((e) => !(e.provider in o));
	c.length && s({
		...o,
		...Object.fromEntries(c.map((e) => [e.provider, Op(e)]))
	});
	let l = (e) => o[e.provider] ?? Op(e), u = (e, t) => s((n) => ({
		...n,
		[e]: t
	})), d = () => {
		let e = a[0];
		e && (u(e.provider, !0), requestAnimationFrame(() => {
			let t = document.getElementById(kp(e.provider));
			if (!t) return;
			let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			t.scrollIntoView({
				behavior: n ? "auto" : "smooth",
				block: "start"
			}), t.focus({ preventScroll: !0 });
		}));
	};
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Ap({ data: e, readOnly: t, toast: n, embedded: r = !1 }) {
	let i = e.providers || [], a = i.filter((e) => e.requirement === "required" && !dr(e));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	if ((0, Z.useEffect)(() => {
		xi("credentials", { done: i.filter(mr).map((e) => e.provider) });
	}, [e]), !i.length) return /* @__PURE__ */ (0, $.jsx)(kt, {
		size: "compact",
		icon: ur,
		title: J("follow:sourceCredentials.emptyTitle")
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	let o = a.length ? /* @__PURE__ */ (0, $.jsx)(Hn, {
		tone: "warning",
========
	let f = a.length ? /* @__PURE__ */ (0, $.jsx)(ja, {
		color: "yellow",
		onPress: d,
		label: J("follow:sourceCredentials.goToPending", { count: a.length }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		children: J("follow:sourceCredentials.pendingCount", { count: a.length })
	}) : null, p = /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: [
		{
			title: J("follow:sourceCredentials.groupSupported"),
			rows: i.filter((e) => e.requirement !== "none" && e.requirement !== "blocked")
		},
		{
			title: J("follow:sourceCredentials.groupNotNeeded"),
			rows: i.filter((e) => e.requirement === "none")
		},
		{
			title: J("follow:sourceCredentials.groupUnsupported"),
			rows: i.filter((e) => e.requirement === "blocked")
		}
	].filter((e) => e.rows.length).map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": e.title,
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)("h4", {
			className: "text-body-medium text-text-secondary",
			children: e.title
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: or({
				variant: "outlined",
				padding: "none",
				className: "flex flex-col overflow-hidden"
			}),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Ap, {
========
			children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(kp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				row: e,
				readOnly: t,
				toast: n,
				open: l(e),
				onOpen: (t) => u(e.provider, t)
			}, e.provider))
		})]
	}, e.title)) });
	return r ? /* @__PURE__ */ (0, $.jsx)(R, {
		guide: "credentials",
		title: J("follow:sourceCredentials.sectionTitle"),
		aside: f || void 0,
		children: /* @__PURE__ */ (0, $.jsx)(B, { children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex flex-col gap-4",
			children: p
		}) })
	}) : /* @__PURE__ */ (0, $.jsxs)("div", {
		className: or({
			padding: "none",
			className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
		}),
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)("h3", {
				className: "mr-auto text-title-2-medium text-text-primary",
				children: J("follow:sourceCredentials.sectionTitle")
			}), f]
		}), p]
	});
}
// src/react/settings/entry-links-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Mp(e) {
========
function jp(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.host.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
	if (!t) return "";
	let n = t.length > 100 ? "errors.entryLinks.hostTooLong" : /^[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i.test(t) ? "" : "errors.entryLinks.hostShape";
	return n ? q(n, "", {
		site: e.label,
		limit: 100,
		example: e.default_host
	}) : "";
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Ap({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.sites), i = Y(), a = il(), o = (e, t) => r((n) => n.map((n) => n.key === e ? {
========
function Np({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.sites), i = Y(), a = rl(), o = (e, t) => r((n) => n.map((n) => n.key === e ? {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Mp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.sites), i = Y(), a = il(), o = (e, t) => r((n) => n.map((n) => n.key === e ? {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		...n,
		host: t
	} : n));
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "entry-links",
		title: J("settings:entryLinks.title"),
		onSubmit: (e) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			if (e.preventDefault(), !a.check(e.currentTarget, Object.fromEntries(n.map((e) => [e.key, Mp(e)])))) return;
========
			if (e.preventDefault(), !a.check(e.currentTarget, Object.fromEntries(n.map((e) => [e.key, jp(e)])))) return;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			let o = { sites: Object.fromEntries(n.map((e) => [e.key, { host: e.host }])) };
			i.run("save", (e) => U("/api/configuration/entry-links", o, "POST", e), (e) => {
				r(e.sites), t(J("settings:shared.settingsSaved"));
			});
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [
			/* @__PURE__ */ (0, $.jsx)(P, { children: Dt }),
			n.map((e) => /* @__PURE__ */ (0, $.jsx)(F, {
				id: `entry-link-${e.key}`,
				label: /* @__PURE__ */ (0, $.jsx)(Rn, {
					site: e.key,
					label: J("settings:entryLinks.siteAddress", { site: e.label })
				}),
				autoComplete: "off",
				maxLength: 100,
				value: e.host,
				placeholder: e.default_host,
				"data-settings-field": e.key,
				isInvalid: !!a.errors[e.key],
				onChange: (t) => {
					o(e.key, t), a.update(e.key);
				},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				onBlur: () => a.update(e.key, Mp(e)),
========
				onBlur: () => a.update(e.key, jp(e)),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				validationBehavior: "aria",
				hint: a.errors[e.key] || Ot
			}, e.key)),
			i.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: i.error }) : null
		] }), /* @__PURE__ */ (0, $.jsx)(N, { children: /* @__PURE__ */ (0, $.jsx)(A, {
			type: "submit",
			...W(i.busy === "save"),
			children: J("settings:shared.saveSettings")
		}) })]
	});
}
// src/react/settings/indexer-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Pp = "/api/configuration/indexers", Fp = [
	"name",
	"url",
	"api_key"
], Ip = (e, t) => `${e.key}-${t}`;
function Lp(e, t) {
========
var Np = "/api/configuration/indexers", Pp = [
	"name",
	"url",
	"api_key"
], Fp = (e, t) => `${e.key}-${t}`;
function Ip(e, t) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = t.trim();
	if (e === "name") return !n || n.length > 80 ? q("errors.resourceSearch.invalidIndexerName", "") : "";
	if (e === "api_key") return n.length > 512 || /\s/.test(n) ? q("errors.resourceSearch.invalidApiKey", "") : "";
	if (n.length <= 2048 && /^https?:\/\/[^/?#@\\\s]+/i.test(n) && !/[?#\\\s]/.test(n)) try {
		let e = new globalThis.URL(n);
		if (e.hostname && e.port !== "0" && !e.username && !e.password) return "";
	} catch {}
	return q("errors.resourceSearch.endpointFormat", "");
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Rp({ receipt: e }) {
	let t = X({
		queryKey: ["indexers"],
		queryFn: ({ signal: e }) => H(Pp, e),
========
function Lp({ receipt: e }) {
	let t = X({
		queryKey: ["indexers"],
		queryFn: ({ signal: e }) => H(Np, e),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		refetchOnMount: "always"
	});
	return t.error ? /* @__PURE__ */ (0, $.jsx)(fn, {
		titleKey: "settings:indexers.loadFailed",
		query: t
	}) : t.isFetching ? /* @__PURE__ */ (0, $.jsx)(Cn, {
		label: J("settings:indexers.loading"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		html: qr
	}) : t.data ? /* @__PURE__ */ (0, $.jsx)(Rp, {
========
		html: Wr
	}) : t.data ? /* @__PURE__ */ (0, $.jsx)(Vp, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
		html: Wr
	}) : t.data ? /* @__PURE__ */ (0, $.jsx)(Bp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		initial: t.data,
		receipt: e
	}) : null;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function zp(e) {
========
function Rp(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	try {
		return new globalThis.URL(e).host;
	} catch {
		return e;
	}
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Bp({ row: e, index: t }) {
	let n = [
		e.url ? zp(e.url) : J("settings:indexers.noUrl"),
========
function zp({ row: e, index: t }) {
	let n = [
		e.url ? Rp(e.url) : J("settings:indexers.noUrl"),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		e.enabled ? J("settings:shared.enabled") : J("settings:shared.disabled"),
		e.api_key_set && !e.clear_api_key ? J("settings:indexers.apiKeySaved") : e.api_key ? J("settings:indexers.apiKeyUnsaved") : J("settings:indexers.noApiKey")
	];
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-baseline gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "shrink-0 text-text-primary",
			children: e.name || J("settings:indexers.defaultName", { index: t + 1 })
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "truncate text-body-2-regular text-text-secondary",
			children: n.join(" · ")
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Rp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.indexers), [i, a] = (0, Z.useState)({}), o = il(), s = Y();
========
function Vp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.indexers), [i, a] = (0, Z.useState)({}), o = rl(), s = Y();
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
function Bp({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.indexers), [i, a] = (0, Z.useState)({}), o = il(), s = Y();
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	(0, Z.useEffect)(() => {
		xi("indexers", { open: e.indexers.map((e) => !e.url) });
	}, [e]);
	let c = (e, t) => r((n) => n.map((n) => n.key === e ? {
		...n,
		...t
	} : n)), l = (e, t) => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let n = Ip(e, t), r = e[t] ?? "";
========
		let n = Fp(e, t), r = e[t] ?? "";
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		return {
			"data-settings-field": n,
			value: r,
			isInvalid: !!o.errors[n],
			validationBehavior: "aria",
			hint: o.errors[n],
			onChange: (r) => {
				c(e.key, { [t]: r }), o.update(n);
			},
			onBlur: () => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				r && o.update(n, Lp(t, r));
========
				r && o.update(n, Ip(t, r));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
			}
		};
	};
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		guide: "indexers",
		title: J("settings:indexers.title"),
		onSubmit: (e) => {
			e.preventDefault();
			let i = {}, c = {};
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			for (let e of n) for (let t of Fp) {
				let n = Lp(t, e[t] ?? "");
				n && (i[Ip(e, t)] = n, c[e.key] = !0);
			}
			o.check(e.currentTarget, i) ? s.run("save", (e) => U(Pp, { indexers: n }, "POST", e), (e) => {
========
			for (let e of n) for (let t of Pp) {
				let n = Ip(t, e[t] ?? "");
				n && (i[Fp(e, t)] = n, c[e.key] = !0);
			}
			o.check(e.currentTarget, i) ? s.run("save", (e) => U(Np, { indexers: n }, "POST", e), (e) => {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				r(e.indexers), t(J("settings:indexers.saved"));
			}) : a((e) => ({
				...e,
				...c
			}));
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(B, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(Tt, {
				summary: J("settings:indexers.connectHelp"),
				children: /* @__PURE__ */ (0, $.jsxs)(P, { children: [
					J("settings:indexers.helpText"),
					" ",
					/* @__PURE__ */ (0, $.jsx)(Mt, {
						href: Si("guide/RESOURCE_SEARCH.md"),
						children: J("settings:indexers.setupGuide")
					})
				] })
			}), n.map((t, n) => /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-w-0 border-t border-separator-border pt-2",
				children: /* @__PURE__ */ (0, $.jsx)(Tt, {
					isOpen: i[t.key] ?? !e.indexers.some((e) => e.key === t.key && e.url),
					onOpenChange: (e) => a((n) => ({
						...n,
						[t.key]: e
					})),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					summary: /* @__PURE__ */ (0, $.jsx)(Bp, {
========
					summary: /* @__PURE__ */ (0, $.jsx)(zp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
						row: t,
						index: n
					}),
					children: /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, $.jsx)(F, {
								label: J("settings:shared.name"),
								"aria-label": J("settings:indexers.nameLabel", { index: n + 1 }),
								maxLength: 80,
								isDisabled: !!s.busy,
								...l(t, "name")
							}),
							/* @__PURE__ */ (0, $.jsx)(F, {
								label: J("settings:indexers.torznabUrl"),
								"aria-label": J("settings:indexers.torznabUrlLabel", { index: n + 1 }),
								type: "url",
								autoComplete: "off",
								placeholder: J("settings:indexers.urlPlaceholder"),
								isDisabled: !!s.busy,
								...l(t, "url")
							}),
							/* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex min-w-0 flex-col gap-2",
								children: [/* @__PURE__ */ (0, $.jsx)(F, {
									label: "API key",
									"aria-label": J("settings:indexers.apiKeyLabel", { index: n + 1 }),
									type: "password",
									autoComplete: "new-password",
									placeholder: t.api_key_set ? J("settings:shared.savedLeaveBlank") : void 0,
									isDisabled: !!s.busy,
									...l(t, "api_key")
								}), t.api_key_set ? /* @__PURE__ */ (0, $.jsx)(dt, {
									isSelected: !!t.clear_api_key,
									isDisabled: !!s.busy,
									onChange: (e) => c(t.key, { clear_api_key: e }),
									children: J("settings:indexers.clearApiKey")
								}) : null]
							}),
							/* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex min-h-10 items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, $.jsx)(V, {
									isSelected: t.enabled,
									isDisabled: !!s.busy,
									onChange: (e) => c(t.key, { enabled: e }),
									children: J("settings:shared.enable")
								}), /* @__PURE__ */ (0, $.jsx)(A, {
									variant: "secondary",
									type: "button",
									size: "small",
									leadingIcon: wt,
									disabled: !!s.busy,
									"aria-label": J("settings:indexers.removeLabel", { index: n + 1 }),
									onClick: () => r((e) => e.filter((e) => e.key !== t.key)),
									children: J("settings:shared.remove")
								})]
							})
						]
					})
				})
			}, t.key))]
		}), s.error ? /* @__PURE__ */ (0, $.jsx)(j, { children: s.error }) : null] }), /* @__PURE__ */ (0, $.jsxs)(N, { children: [/* @__PURE__ */ (0, $.jsx)(A, {
			variant: "secondary",
			type: "button",
			disabled: !!s.busy || n.length >= e.max_indexers,
			onClick: () => r([...n, {
				key: yi(),
				name: "",
				url: "",
				enabled: !0,
				api_key_set: !1
			}]),
			children: J("settings:indexers.add")
		}), /* @__PURE__ */ (0, $.jsx)(A, {
			type: "submit",
			...W(s.busy === "save"),
			children: J("settings:shared.saveSettings")
		})] })]
	});
}
// src/react/settings/scraping-browser-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Hp = ["window", "headless"], Up = (e) => J(e === "headless" ? "settings:scrapingBrowser.headless" : "settings:scrapingBrowser.window");
function Wp(e) {
========
var Vp = ["window", "headless"], Hp = (e) => J(e === "headless" ? "settings:scrapingBrowser.headless" : "settings:scrapingBrowser.window");
function Up(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: _n,
		queryFn: ({ signal: e }) => Tr(e),
		enabled: e,
		refetchOnMount: "always"
	}), n = t.data?.browser_available;
	return (0, Z.useEffect)(() => {
		n !== void 0 && xi("scrapingBrowser", { available: n });
	}, [n]), t;
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Hp({ sources: e, receipt: t }) {
	let n = ra({
		mutationFn: (e) => U(vn, { browser_mode: e }),
========
function Gp({ sources: e, receipt: t }) {
========
function Wp({ sources: e, receipt: t }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let n = ta({
		mutationFn: (e) => U(hn, { browser_mode: e }),
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
		onSuccess: (e) => {
			vi.setQueryData(_n, (t) => t && {
				...t,
				browser_mode: e.browser_mode
			}), t(J("settings:shared.settingsSaved"));
		}
	}, vi), r = n.error || e.error;
	return !e.data?.browser_available && !r ? null : /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:scrapingBrowser.title"),
		children: [e.data?.browser_available ? /* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:scrapingBrowser.mode"),
			description: J("settings:scrapingBrowser.modeHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "scrapingBrowserModeSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:scrapingBrowser.mode"),
					selectedKey: e.data?.browser_mode ?? "window",
					isDisabled: n.isPending,
					onSelectionChange: (e) => {
						e !== null && n.mutate(String(e));
					},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: zp.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
========
					children: Hp.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
						id: e,
						children: Up(e)
========
					children: Vp.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
						id: e,
						children: Hp(e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					}, e))
				})
			})
		}) }) : null, r ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(r) })
		}) : null]
	});
}
// src/react/settings/want-search-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var Kp = [
========
var Gp = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	1,
	3,
	7,
	14,
	30
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], qp = [
========
], Kp = [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	1,
	3,
	5,
	10,
	0
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
], Jp = (e) => e === 1 ? J("settings:wantSearch.daily") : J("settings:wantSearch.everyDays", { count: e }), Yp = (e) => e === 0 ? J("settings:wantSearch.never") : J("settings:wantSearch.attempts", { count: e });
function Xp({ receipt: e }) {
========
], qp = (e) => e === 1 ? J("settings:wantSearch.daily") : J("settings:wantSearch.everyDays", { count: e }), Jp = (e) => e === 0 ? J("settings:wantSearch.never") : J("settings:wantSearch.attempts", { count: e });
function Yp({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => wr(e),
		refetchOnMount: "always"
	}), n = la("want-search"), r = !t.data || n.isPending, i = (t) => n.mutate(t, { onSuccess: () => e(J("settings:shared.settingsSaved")) }), a = n.error || t.error;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:wantSearch.title"),
		children: [/* @__PURE__ */ (0, $.jsxs)(L, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:wantSearch.interval"),
			description: J("settings:wantSearch.intervalHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "wantStaleSearchDaysSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:wantSearch.interval"),
					selectedKey: String(t.data?.wantStaleSearchDays ?? 7),
					isDisabled: r,
					onSelectionChange: (e) => {
						e !== null && i({ wantStaleSearchDays: Number(e) });
					},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: Up.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
========
					children: Kp.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
						id: String(e),
						children: Jp(e)
========
					children: Gp.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
						id: String(e),
						children: qp(e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					}, e))
				})
			})
		}), /* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:wantSearch.giveUp"),
			description: J("settings:wantSearch.giveUpHelp"),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				id: "wantStaleAttemptLimitSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, $.jsx)(An, {
					"aria-label": J("settings:wantSearch.giveUp"),
					selectedKey: String(t.data?.wantStaleAttemptLimit ?? 3),
					isDisabled: r,
					onSelectionChange: (e) => {
						e !== null && i({ wantStaleAttemptLimit: Number(e) });
					},
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
					children: Wp.map((e) => /* @__PURE__ */ (0, $.jsx)(Mn, {
========
					children: qp.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
						id: String(e),
						children: Yp(e)
========
					children: Kp.map((e) => /* @__PURE__ */ (0, $.jsx)(kn, {
						id: String(e),
						children: Jp(e)
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
					}, e))
				})
			})
		})] }), a ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(a) })
		}) : null]
	});
}
// src/react/settings/cover-fallback-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Zp({ receipt: e }) {
========
function Xp({ receipt: e }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = X({
		queryKey: xn,
		queryFn: ({ signal: e }) => wr(e),
		refetchOnMount: "always"
	}), n = la("cover-fallback"), r = n.error || t.error;
	return /* @__PURE__ */ (0, $.jsxs)(R, {
		title: J("settings:coverFallback.title"),
		children: [/* @__PURE__ */ (0, $.jsx)(L, { children: /* @__PURE__ */ (0, $.jsx)(z, {
			label: J("settings:coverFallback.javdb"),
			description: J("settings:coverFallback.javdbHelp"),
			children: /* @__PURE__ */ (0, $.jsx)(V, {
				"aria-label": J("settings:coverFallback.javdb"),
				isSelected: t.data?.javdbCoverFallback === !0,
				isDisabled: !t.data || n.isPending,
				onChange: (t) => n.mutate({ javdbCoverFallback: t }, { onSuccess: () => e(J("settings:shared.settingsSaved")) })
			})
		}) }), r ? /* @__PURE__ */ (0, $.jsx)(B, {
			divided: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, { children: K(r) })
		}) : null]
	});
}
// src/react/settings/source-settings.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function Yp({ data: e, receipt: t, active: n, issues: r }) {
	let i = Vp(n), a = X({
		queryKey: Pt,
		queryFn: ({ signal: e }) => xr(e),
		enabled: n,
		refetchOnMount: "always"
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
========
function Qp({ data: e, receipt: t, active: n, issues: r }) {
	let i = Wp(n), a = X({
========
function Zp({ data: e, receipt: t, active: n, issues: r }) {
	let i = Up(n), a = X({
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		queryKey: Mt,
		queryFn: ({ signal: e }) => vr(e),
		enabled: n,
		refetchOnMount: "always"
	});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, /* @__PURE__ */ (0, $.jsx)(Yc, { entries: [
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r, /* @__PURE__ */ (0, $.jsx)(Xc, { entries: [
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		{
			id: "sources-credentials",
			label: J("follow:sourceCredentials.sectionTitle"),
			content: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
				"data-guide-target": "sources",
				children: /* @__PURE__ */ (0, $.jsx)(Xe, {
					href: "/sources",
					variant: "secondary",
					children: J("settings:sourceSettings.sourcesLink")
				})
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			}), a.data ? /* @__PURE__ */ (0, $.jsx)(jp, {
========
			}), a.data ? /* @__PURE__ */ (0, $.jsx)(Ap, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				data: a.data,
				readOnly: !!e.ledger_read_only,
				toast: t,
				embedded: !0
			}) : a.error ? /* @__PURE__ */ (0, $.jsx)(fn, {
				titleKey: "settings:sourceSettings.credentialsFailed",
				query: a
			}) : n ? /* @__PURE__ */ (0, $.jsx)(Cn, {
				label: J("settings:sourceSettings.loadingCredentials"),
				html: hr
			}) : null] })
		},
		{
			id: "sources-follow-fetch",
			label: J("settings:followFetch.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Qd, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)($d, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		(i.data?.browser_available || i.isError) && {
			id: "sources-scraping-browser",
			label: J("settings:scrapingBrowser.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Gp, {
========
			content: /* @__PURE__ */ (0, $.jsx)(Wp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				sources: i,
				receipt: t
			})
		},
		{
			id: "sources-covers",
			label: J("settings:coverFallback.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Zp, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(Xp, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		e.entry_links && {
			id: "sources-entry-links",
			label: J("settings:entryLinks.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Np, {
========
			content: /* @__PURE__ */ (0, $.jsx)(Mp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				initial: e.entry_links,
				receipt: t
			})
		},
		{
			id: "sources-indexers",
			label: J("settings:indexers.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Rp, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(Lp, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		{
			id: "sources-want-search",
			label: J("settings:wantSearch.title"),
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			content: /* @__PURE__ */ (0, $.jsx)(Xp, { receipt: t })
========
			content: /* @__PURE__ */ (0, $.jsx)(Yp, { receipt: t })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		}
	] })] });
}
// src/react/settings/configuration-panel.ts
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var $p = "flex flex-col gap-6";
function em(e) {
	return {
		className: e.active ? `${$p} ui-board-group-active` : $p,
========
var Qp = "flex flex-col gap-6";
function $p(e) {
	return {
		className: e.active ? `${Qp} ui-board-group-active` : Qp,
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		"data-board-group": String(e.index),
		id: e.id,
		role: "tabpanel",
		"aria-labelledby": e.labelledBy
	};
}
// src/react/settings/configuration-shape.ts
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function tm(e) {
========
function em(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.downloads;
	if (!t) return null;
	let n = t.media_sources ?? [];
	return {
		cloud: n.some((e) => Ze.includes(e)),
		has115: n.includes("115"),
		pikpak: n.includes("pikpak"),
		pikpakRoots: t.pikpak_roots.length > 0,
		pikpakLoggedIn: t.pikpak.logged_in,
		browserLogin: t.pikpak_browser.available,
		localDownload: !0
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function nm(e) {
========
function tm(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.tunnel;
	return {
		port: !!(e.editable && e.port_editable !== !1),
		addresses: e.network ? 1 + Number(!!(e.network.lan_url || e.network.ip_url)) + Number(!!(e.network.lan_url && e.network.ip_url)) : 0,
		networkEditable: !!e.network?.editable,
		lan: e.network?.host === "0.0.0.0",
		proxyAddress: e.peach_proxy?.mode === "proxy" || !!e.peach_proxy?.needs_selection,
		access: e.access?.mode ?? "",
		apiToken: !!(e.access && e.api_token),
		tunnelNamed: !!t?.named_available,
		tunnelNamedMode: !!(t?.named_available && t.mode === "named"),
		tunnelNote: !!(t && (!t.available || t.state === "starting" || t.state === "running" && t.url))
	};
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function rm(e) {
========
function nm(e) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let t = e.updates, n = e.update_job?.state ?? "idle", r = !t || t.state === "unchecked" && !t.checked_at && n === "idle", i = +!!t?.package_kind + (r ? 0 : +!!t?.checked_at + (t?.state === "unchecked" ? 0 : 1) + (n === "idle" ? 0 : 1)), a = e.storage, o = e.automatic_updates;
	return {
		automatic: !!o?.available,
		autoDownload: !!o?.download_available,
		startup: !!e.startup?.available,
		desktopShortcut: !!(e.startup?.available && e.windows),
		relocate: !!a?.relocation.available,
		uninstallFull: !!e.uninstall?.full_available,
		releaseFacts: t?.package_kind ? 5 : 4,
		releaseNotes: i,
		startupNote: !!e.startup?.message,
		desktopNote: !!e.startup?.desktop_message,
		storage: !!a,
		storageRows: a?.usage?.categories.length ?? 0,
		storageNotes: a && !a.relocation.available ? 1 : 0,
		reporting: !!e.remote_reporting,
		reportingIdle: !(!e.remote_reporting || e.remote_reporting.available),
		sharingIdle: !(!e.library_sharing || e.library_sharing.available),
		facts: e.facts.map((e) => e.term),
		uninstall: !!e.uninstall,
		uninstallHelp: !!e.uninstall?.available
	};
}
// src/react/settings/configuration-page.tsx
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function im({ receipt: e, reopenTutorial: t, section: n = "", diagnostics: r }) {
========
function rm({ receipt: e, reopenTutorial: t, section: n = "", diagnostics: r }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	let i = X({
		queryKey: $e,
		queryFn: ({ signal: e }) => br(e)
	}), a = i.data;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	return a ? /* @__PURE__ */ (0, $.jsx)(cm, {
========
	return a ? /* @__PURE__ */ (0, $.jsx)(sm, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		data: a,
		receipt: e,
		reopenTutorial: t,
		section: n,
		diagnostics: r,
		refreshing: i.isFetching,
		reload: () => {
			i.refetch({ cancelRefetch: !1 });
		}
	}) : /* @__PURE__ */ (0, $.jsx)("div", {
		className: "ui-configpage",
		children: /* @__PURE__ */ (0, $.jsx)(I, {
			tone: "error",
			title: J("settings:configurationPage.loadFailedTitle"),
			children: i.error ? K(i.error) : J("settings:configurationPage.loadFailed")
		})
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
function am({ data: e, sections: t, reload: n, refreshing: r }) {
========
function im({ data: e, sections: t, reload: n, refreshing: r }) {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	return /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: t.map((t) => {
		let i = e.section_errors?.[t];
		return i ? /* @__PURE__ */ (0, $.jsx)(I, {
			tone: "error",
			title: i.title,
			action: /* @__PURE__ */ (0, $.jsx)(A, {
				variant: "secondary",
				size: "small",
				onClick: n,
				...W(r),
				children: J("settings:shared.reload")
			}),
			children: i.message
		}, t) : null;
	}) });
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
var om = "(max-width:1100px)", sm = 0;
function cm({ data: e, receipt: t, reopenTutorial: n, section: r, diagnostics: i, reload: a, refreshing: o }) {
	let [s] = (0, Z.useState)(() => `board-tabs-${++sm}`), [c, l] = (0, Z.useState)(r), u = (0, Z.useRef)(null), d = (0, Z.useRef)(null), f = (0, Z.useRef)(c);
	(0, Z.useEffect)(() => {
		l(r);
	}, [r]), (0, Z.useEffect)(() => {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let t = Qp(e);
		t && xi("downloads", t), xi("network", $p(e)), xi("maintenance", em(e));
========
		let t = tm(e);
		t && vi("downloads", t), vi("network", nm(e)), vi("maintenance", rm(e));
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
var am = "(max-width:1100px)", om = 0;
function sm({ data: e, receipt: t, reopenTutorial: n, section: r, diagnostics: i, reload: a, refreshing: o }) {
	let [s] = (0, Z.useState)(() => `board-tabs-${++om}`), [c, l] = (0, Z.useState)(r), u = (0, Z.useRef)(null), d = (0, Z.useRef)(null), f = (0, Z.useRef)(c);
	(0, Z.useEffect)(() => {
		l(r);
	}, [r]), (0, Z.useEffect)(() => {
		let t = em(e);
		t && vi("downloads", t), vi("network", tm(e)), vi("maintenance", nm(e));
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
	}, [e]), (0, Z.useLayoutEffect)(() => {
		let e = d.current, t = u.current, n = () => t.style.setProperty("--settings-nav-height", `${e.offsetHeight}px`);
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), () => r.disconnect();
	}, []), (0, Z.useLayoutEffect)(() => {
		if (f.current === c) return;
		f.current = c;
		let e = u.current?.querySelector(".ui-board-local-nav"), t = u.current?.querySelector(".ui-board-group-active");
		if (!e || !t) return;
		let n = parseFloat(getComputedStyle(e).top);
		if (!Number.isFinite(n) || e.getBoundingClientRect().top > n + 1) return;
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
		let r = matchMedia(om).matches ? e.getBoundingClientRect().bottom + 8 : n;
========
		let r = matchMedia(am).matches ? e.getBoundingClientRect().bottom + 8 : n;
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		window.scrollTo(0, Math.max(0, window.scrollY + t.getBoundingClientRect().top - r));
	}, [c]);
	let p = (e) => {
		l(e), Ri(Li(e), {
			replace: !0,
			state: di.navigation.location.state
		});
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, [m, h] = (0, Z.useState)(() => matchMedia(om).matches);
	(0, Z.useEffect)(() => {
		let e = matchMedia(om), t = () => h(e.matches);
========
	}, [m, h] = (0, Z.useState)(() => matchMedia(am).matches);
	(0, Z.useEffect)(() => {
		let e = matchMedia(am), t = () => h(e.matches);
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let g = {
		data: e,
		receipt: t
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
	}, _ = (t) => /* @__PURE__ */ (0, $.jsx)(am, {
========
	}, _ = (t) => /* @__PURE__ */ (0, $.jsx)(im, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		data: e,
		sections: t,
		reload: a,
		refreshing: o
	}), v = [
		"peach_proxy",
		"access",
		"tunnel",
		"push_discovery",
		...e.editable && e.port_editable !== !1 ? ["media_sources"] : []
	], y = !!(e.peach_proxy || e.access || e.tunnel || e.editable && e.port_editable !== !1 || v.some((t) => e.section_errors?.[t])), b = e.downloads, x = [
		{
			id: "library",
			title: et.library,
			body: () => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [_([
				"media_sources",
				"library_count",
				"mount_dependencies"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			]), /* @__PURE__ */ (0, $.jsx)(jf, { ...g })] })
========
			]), /* @__PURE__ */ (0, $.jsx)(Mf, { ...g })] })
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
		},
		{
			id: "sources",
			title: et.subscriptions,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			body: (e) => /* @__PURE__ */ (0, $.jsx)(Qp, {
========
			body: (e) => /* @__PURE__ */ (0, $.jsx)(Zp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				...g,
				active: e,
				issues: _(["entry_links"])
			})
		},
		{
			id: "ai",
			title: et.ai,
			body: (e) => /* @__PURE__ */ (0, $.jsx)(We, {
				active: e,
				receipt: t
			})
		},
		...b || e.section_errors?.downloads ? [{
			id: "downloads",
			title: et.downloads,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			body: (e) => /* @__PURE__ */ (0, $.jsx)(El, {
========
			body: (e) => /* @__PURE__ */ (0, $.jsx)(Tl, {
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
			body: (e) => /* @__PURE__ */ (0, $.jsx)(El, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				initial: b,
				receipt: t,
				active: e,
				issues: _(["downloads"])
			})
		}] : [],
		...y ? [{
			id: "network",
			title: et.network,
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			body: () => /* @__PURE__ */ (0, $.jsx)(bp, {
========
			body: () => /* @__PURE__ */ (0, $.jsx)(xp, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				...g,
				issues: _(v)
			})
		}] : [],
		{
			id: "maintenance",
			title: et.maintenance,
			body: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [_([
				"startup",
				"uninstall",
				"storage",
				"remote_reporting",
				"library_sharing",
				"updates",
				"update_job",
				"automatic_updates",
				"facts"
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
			]), /* @__PURE__ */ (0, $.jsx)(kd, {
========
			]), /* @__PURE__ */ (0, $.jsx)(Ad, {
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				...g,
				active: e,
				reopenTutorial: n
			})] })
		},
		{
			id: "diagnostics",
			title: et.diagnostics,
			body: (e) => e ? i : void 0
		}
	], S = Math.max(0, x.findIndex((e) => e.title === ki(c)));
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		ref: u,
		className: "ui-configpage",
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			ref: d,
			className: "ui-board-local-nav",
			"data-section-nav": "",
			children: /* @__PURE__ */ (0, $.jsx)(zn, {
				group: "configuration",
				label: J("settings:configurationPage.sectionsLabel"),
				value: x[S].id,
				tabs: x.map(({ id: e, title: t }) => ({
					value: e,
					label: t
				})),
				sectionItems: !0,
				panelPrefix: s,
				orientation: m ? "horizontal" : "vertical",
				className: "",
				onChange: (e) => p(x.find((t) => t.id === e).title)
			})
		}), x.map(({ id: e, title: t, body: n }, r) => {
			let i = {
				index: r,
				id: `${s}-panel-${e}`,
				labelledBy: `${s}-tab-${e}`,
				active: r === S
			}, a = dr(e);
			return /* @__PURE__ */ (0, $.jsxs)("div", {
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
				...em(i),
========
				...$p(i),
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
				children: [/* @__PURE__ */ (0, $.jsxs)("header", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						className: "text-title-2-medium text-text-primary",
						"data-copy-key": `navigation.configurationSections.${e === "sources" ? "feeds" : e}`,
						children: t
					}), /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary select-text",
						"data-copy-key": "settings." + a,
						children: J("settings:" + a)
					})]
				}), n(i.active)]
			}, e);
		})]
	});
}
<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
export { im as ConfigurationPage };

<<<<<<<< HEAD:web/dist/peach-app.configuration-page-mARMyKbU.js
//# debugId=63a885b4-eb16-4320-9708-b904d978ad96
========
//# debugId=02a785d2-c422-4c24-9a3a-917d552da050
>>>>>>>> origin/agent/claude/card-alert-spacing:web/dist/peach-app.configuration-page-LxH3jW_a.js
========
export { rm as ConfigurationPage };

//# debugId=a87ad444-c37c-4342-989b-e1ead35d70e1
>>>>>>>> origin/agent/claude/boardui-choice-settings-rows:web/dist/peach-app.configuration-page-CwwxT9sM.js
