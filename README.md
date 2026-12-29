# Urban Planning Copilot — Public showcase

Persian-language, read-only research showcase for the urban planning decision-support prototype. The public website illustrates archived evidence and conditional design alternatives; it does not run the private Python engine or offer live traffic predictions.

## Run locally

From the repository root, `python -m http.server 8768` and open `http://127.0.0.1:8768/` (`index.html`). The atlas is in `atlas-22.html`. The site uses embedded fonts and map geometries. No API keys and no private engine files are required.

## Scope and evidence

- 22 **display** district boundaries, 15 districts with research records, 31 records (30 prior records plus one new district-16 case), 29 distinct mapped markers, six built-in local map views plus two separate research maps. A record is not proof of full district coverage or field validation.
- Paknezhad intervention: archived OSM geometry and three conditional options, not a confirmed approved design.
- Vahidiyeh: fixed-origin/destination comparison of model assumptions; not a measured improvement to real walking access.
- Farhang/Rey/Vanak: archived or normalized replays; incomplete and historical evidence is called out on the page.
- OpenStreetMap contributors: https://www.openstreetmap.org/copyright. District geometries are approximate display data, not official municipal boundaries.

The private engine, original research weights, historical outputs and nonpublic datasets are intentionally kept outside this repository. `assets/urban-copilot-jet-60s.mp4` is retained from the existing repository; it is not embedded in the current page.

## RC3.2 maintenance

Atlas links return to the correct section of the showcase; map pointer interactions are temporarily suspended during zoom to prevent accidental district changes; active selections are exposed to assistive technology. The public landing page explicitly distinguishes archived evidence from fresh analysis. No new private data or numerical research claims were added.

## RC3.2.1 location correction

Nafarabad (Shahr-e Rey, District 20) is recorded under the intended district. The old geocoder result in District 10 was rejected; no replacement coordinates or measurements were invented. The historical R02 failure is documented, and display counts reflect this change.

## JET decision brief

The public showcase now states the decision question, compares the archived baseline and conditional connection alternatives, and records the independently replayed RC2.3 distance difference (584.1 m) without presenting it as real-world benefit. Field safety, capacity, access, and traffic effects remain unverified.

## RC3.3 — Competition readiness

- Re-ran the unchanged private RC2.3 archive: 332/332 tests passed on Linux Python 3.12.16; real Chromium desktop/mobile clickthrough from the Persian question to scenario comparison and downloadable JSON. Current Windows installation on the user's own machine still requires testing.
- Paknezhad fixed-anchor distances in interpretive network: 1,869.9 m baseline and 1,285.8 m for either conditional alternative (approximately 31.2% shorter; 584.1 m is the difference of displayed rounded values). Strict pedestrian baseline has no modeled route; no comparable reduction is defined in that mode. Neither policy measures actual walking time, safety, demand, or traffic impact.
- Four selectable thematic layers for the evidence atlas: record/local map coverage, record count, records with output, records needing review; optional research markers, labels, and available local evidence layers. These are counts of archived study records, not urban-quality indices or district-wide measured coverage. Six built-in local maps, plus separate data-derived Nafarabad and Naziabad evidence maps.
- Nafarabad (district 20): corrected point selected from fresh public OSM data and independently tested road-centerline routes, not a transfer of the earlier wrong Zanjan record. Local-network conservative sensitivity result 424.7 m to bus platform 7351 (plus an unvalidated 23.8 m geometric connection). This is separate from the private engine and not field validation. Sources and assumptions appear in the record. Map data © OpenStreetMap contributors (ODbL): https://www.openstreetmap.org/copyright.
- Naziabad (district 16): new independently reproducible OSM road-centerline screening from the Raiyka/Niknam crossing to two mapped bus stops; both modeled routes persisted under exclusion of primary/secondary road centerlines. These are geometric screening outputs, not field-verified routes. Source and caveats are shown in the record.
- Added a four-step public demo walkthrough; private engine and private test artifacts remain outside the public GitHub repository.

## RC3.3.1 — Persian typography and evidence presentation

Vazirmatn v33.003 (100–900 variable weight) is bundled as a first-party-served font asset to support correct Persian shaping, including Persian numerals and word joins. The original source and OFL license are [Vazirmatn](https://github.com/rastikerdar/vazirmatn/tree/v33.003) and `Vazirmatn-OFL.txt`; the font is unmodified. Visible Persian ezafe spelling is made consistent using ZWNJ + Persian yeh (`ه‌ی`). Main page, embedded design case, atlas controls and SVG district numbers share the same typography. Incomplete/failed cases are retained for transparent quality control, distinguished from computed outputs. Research data and engine results are unchanged.

## RC3.4 — پژوهش شهری، از سؤال تا شواهد
- بازطراحی ویترین و اطلس با هویت تحریریه‌ای، گزارش ساده در نگاه اول و جزئیات پژوهشی در ادامه.
- پایلوت انقلاب–دانشگاه تهران: مقایسه دو سیاست نمایش شبکه بر اساس همان داده باز OSM، بدون اتصال حدسی یا ادعای مداخله واقعی. فاصله مدل‌شده میان دو گره مشترک ۵۷۸٫۹ و ۱۹٫۱ متر است؛ این اختلاف حساسیت مدل به ثبت گذرگاه است، نه کاهش واقعی سفر. مسیر مستقل دوم فقط در مدل دارای پیاده‌رو ۱۷۶٫۲ متر محاسبه می‌شود.
- نقشه و برگه خالی کنترل میدانی، همراه با منابع و محدودیت‌ها. بازدید حضوری انجام نشده است.
- ۳۱ پرونده و ۲۹ نشانگر تاریخی اطلس محفوظ‌اند. آزمون مرورگر Chromium در عرض‌های ۱۳۶۶، ۳۹۰ و ۳۲۰ پیکسل موفق بود. نسخه خصوصی RC2.5 در لینوکس ۴۰۳ آزمون موفق دارد؛ همین نسخه هنوز در ویندوز تأیید نشده است.

## RC3.5 — میز تصمیم پژوهشگر

Published research prototype; the private calculation engine is separate. `decision-desk.html` is a new, interactive entry point linked from the landing page and the two case reports. It uses two existing archived case studies (Paknezhad and Enqelab–UT), retaining their exact model outcomes, interpretation, original map/geometry and source links. It does not execute the private engine or rank designs: the researcher chooses a review target, selects evidence for collection (not completed checks), records a next status and optional note, and downloads a plain-text draft or prints a work note. Case selections and drafts stay in the current tab and are not sent to any server. The map in the Paknezhad desk is the exact SVG from the RC3.4 embedded map, with scenario styling only; the Enqelab map is the existing SVG. The full atlas, 31 records/29 markers and archived cases are unchanged. Existing research data and results have not been re-estimated.

The Enqelab desk also displays a separately labeled supplementary crossing-attribute audit dated 28 Dec 2026 in a different rectangular bounding box. `crossing-audit-2026-12-28.json` is the unchanged audit summary from the independent data track; its OSM attribution and license are present. Its 223 crossing-point features and 89 complete line features cannot be summed as unique physical crossings. Unknown wheelchair and tactile-paving tags are missing evidence, not proof of inaccessible conditions. This audit does not alter either network result or routing.

## RC3.6 — میز تصمیم یکپارچه
The main showcase now embeds the decision desk in its own page, with in-page case links and responsive height. The old desk URL redirects to the same section. Maps, archived results, evidence, downloads, and private engine boundaries are unchanged. Collapsible notes and sources keep the first reading area compact.

## RC3.7 — نتیجه‌محور
The primary showcase now demonstrates selected route outputs and comparison between alternatives, instead of duplicating descriptive research notes. Paknezhad route geometry was replayed from RC2.6 (unchanged input SHA256), with alternative and graph-policy controls and a live user-selected threshold applied to the archived distances. The Enqelab pilot exposes both D–E and A–B native-node pairs and switches between the actual two archived graph routes. No new route is fabricated or computed in the public frontend. Maps are local metric renderings of the verified model geometry derived from OSM, with attribution; reference cases were retained in research.html and the original atlas remains unchanged. Export includes selected evidence, comparison and scope.

## RC3.8 — single-page research presentation
All required research and methods are on the home page: expandable same-page evidence, interactive atlas and map dialogs. The design uses cobalt, navy, coral and openly licensed Noto Arabic fonts. A new named access demo displays the archived Vanak network outputs (education, school, pharmacy and bus) against direct geographic distances, with snap offsets explained. A second metro example is a bounded native-node replay of the archived 27 Dec Enqelab OSM map from sidewalk node 11530179538 to west entrance node 4443841290 (Teatr-e Shahr station relation 7645440): 768.9m direct, 845.8m screening graph, 853.6m explicit walking graph. It uses no guessed connection or private data. All these are model distances, not measured walking conditions or newly queried data. Previous cases and archive remain available via history, but no core content navigates away from the single-page showcase.

## RC3.9 — JET-ready story and crossing evidence
The single-page showcase restores the project-specific JET demonstration, bounded pilot, measurable evaluation and institutional adoption plan. It distinguishes a reference graph or straight-line distance from alternative inputs evaluated by the same engine, not two competing engines. The metro route now marks archived crossing nodes for each selected policy: 8 nodes/3 marked crossing ways in screening and 6 nodes/4 crossing ways in explicit (three marked, one signal-tagged). They are mapped objects along the model path, not unique physical crossings or confirmation of safe/legal passage; railings and current crossing conditions remain field checks.

## RC3.10 — legible maps and Persian typography
Four route maps now display selected street names from the original OSM ways, placed using the same local metric projection as the actual routes. Geometry, scale bars, endpoint coordinates, route values and crossing evidence are unchanged. Estedad variable font (OFL 1.1, from the official Google Fonts distribution) replaces the stylized display/body pairing; the map key and labels share the font, and the atlas keeps all existing data and cases.

### RC3.11 — map-first product interface
- Atlas is embedded and open near the top of the same page. Direct study selectors, city research-point selection, layer controls, zoom/reset, and per-feature source cards use the existing archival datasets; no new paths, destinations or field claims were invented.
- JET presentation instructions are removed; the product roadmap distinguishes existing outputs from proposed validation and institutional data integration.
- All existing decision and access comparisons, provenance, research cases, archival records, and original SVG route geometry are retained.

### RC3.12 — compact ending
- Removed redundant bottom method section and footer link. The case-specific collapsible explanation retains methodology, source data, and licenses. Old method anchors open that explanation. All analysis and atlas data remain unchanged.


### RC3.13 — audit bridge (staged)
Private engine RC2.7 passes 427 Python tests and 11 browser checks. The showcase remains read-only replay of archived geometries and applies the user preference in-browser; it is not the free-query engine. New 500 m replay values are explicitly versioned: Rey 85/88, Farhang 42/66 (legacy geometry fallback), Vanak education 5/8 within the 400 m screening threshold and school-only 4/5, nearest 299 m. Historic atlas and prior paths retained. No private engine, data package, or credentials included.

### RC3.14 — local study profiles
Six map selectors now expose a key result and study purpose, with selected case-specific summary, comparative evidence bars, interpretation, labelled archive/replay scope and links to existing on-page decision/access controls. Existing map geometries and engine data unchanged. No cross-case ranking and no new live computation.
