# Statistics spacing correction and publication - October15

User requested more space between the Statistics hero and summary metrics while the owner-authorized website publication was in progress. Corrected the desktop sibling selector accidentally joined during demo-badge CSS removal; top content padding is96px desktop and56px below768px. Other layout, charts/data and shared buttons unchanged.

Local rendered measurements:1440px viewport computed96px padding (95.989px geometric gap);389px viewport computed56px (55.993px gap). No horizontal overflow. Screenshots use clip coordinates accounting for the existing67% browser zoom; the nearest representable mobile width is389px. No image content generated/edited. Source change confined to app/statistics.css.

Full56/56 tests14.50s; strict TypeScript27.24s; separate lint33.98s/build54.74s passed. Mechanical detector returned[]. CSS removal introduced the desktop selector bug; corrected with explicit selector replacement and verified computed geometry. No new test mirroring CSS. In-thread review of desktop/mobile captures accepted the correction; no new independent-review claim for this narrow change. The earlier independent data/controller review remains applicable to unchanged code.

Final live measurements/screenshots and publication version are recorded alongside this file after the Cloudflare release. Actual OS/device/screen-reader/FPS tests and real statistics APIs remain outside this check. No Git commit/push or form/provider transmission.

Final release:dd7d9be7-804c-44f1-ad0b-fb5b76143abf. Live measured widths1440/390 at devicePixelRatio1: gap96/56px exactly, no horizontal overflow, removed badge/buttons absent. Live screenshot files supersede any unaccepted intermediate captures. Console returned no warnings/errors. Full Cloudflare build105.68s and final dry-run12.07s passed; direct deploy41.32s, gzip1312.24KiB, startup21ms. All seven final public route/canonical checks, ten assets, sitemap and404 passed at2026-10-15T13:39:14.422Z. See ../cloudflare-oct15/public-http.json.
