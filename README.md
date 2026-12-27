# Urban Planning Copilot — Public showcase

Persian-language, read-only research showcase for the urban planning decision-support prototype. The public website illustrates archived evidence and conditional design alternatives; it does not run the private Python engine or offer live traffic predictions.

## Run locally

From the repository root, `python -m http.server 8768` and open `http://127.0.0.1:8768/` (`index.html`). The atlas is in `atlas-22.html`. The site uses embedded fonts and map geometries. No API keys and no private engine files are required.

## Scope and evidence

- 22 **display** district boundaries, 14 districts with research records, 30 archived records, 27 distinct mapped markers, six local map views. A record is not proof of full district coverage or field validation.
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
