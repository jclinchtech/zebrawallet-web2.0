# Statistics snapshot update - 2026-12-01

The site now displays a shared, validated snapshot rather than opening an upstream stream for each visitor. The historical material below describes the previous implementation and is superseded where it conflicts.

The scheduled-only Worker in `workers/statistics-refresh.ts` fetches and validates the provider snapshot, writes it to shared KV, and preserves the last valid snapshot if a refresh fails. The example schedule runs at 01:00 UTC on Monday and Thursday. The site reads the same KV binding, shows the provider timestamp in WAT, labels reporting periods by snapshot, and flags a delayed refresh or old source data. Until a valid shared snapshot exists, statistics display as unavailable. The former stream route returns 410 and does not call upstream.

## Activation prerequisites

1. Verify the configured backend snapshot endpoint returns the documented JSON contract. A read-only GET on 2026-12-01 returned HTTP 404 with HTML; a valid JSON response and real data remain unverified.
2. Provision or select a Cloudflare KV namespace and bind it as `STATISTICS_SNAPSHOT` in both the website Worker and the scheduled refresh Worker. Use the same actual namespace ID in both configurations. `workers/wrangler.statistics.example.jsonc` is a template, not a production configuration.
3. Deploy the scheduled Worker and its twice-weekly trigger, and deploy the updated website only with the required authorization. Confirm an initial successful refresh, inspect the stored timestamp, then verify both routes, failure behavior and upstream request counts. No live provisioning, deployment, or source verification is implied by local tests.
4. The local Next server without the Cloudflare binding intentionally reports statistics unavailable and makes no upstream calls.

---

# ZebraWallet public statistics

## Data source and current status

Home and `/statistics/` consume the API contract supplied in `api docs.pdf` and `payload_sample.js`. The server-side base URL is controlled by `STATISTICS_API_BASE_URL` (default: `https://web.zebrawallet.org/stats-api/`). The app requests `GET {base}/snapshot` for server-rendered initial data and relays `GET {base}/stream` through same-origin `GET /api/statistics/stream/` for browser updates. The base must be a clean HTTPS URL and is never exposed as a public browser setting.

The API is the sole source of displayed statistics. The supplied sample payload is retained verbatim only as a test fixture and never reaches page rendering. If the snapshot or stream is missing, invalid, stale, HTML, or unreachable, the UI shows unavailable/reconnecting status and retains only a previously validated live snapshot. There is no mock fallback. The API team clarified the upstream host as `https://web.zebrawallet.org`. Read-only probes on 2026-10-22 returned HTTP 404 for `/stats-api/`, `/stats-api/snapshot`, `/stats-api/stream`, and trailing-slash variants. The interface correctly remains unavailable until the upstream exposes the documented contract.

## Documented payload mapping

| Documented field | UI model | Treatment |
| --- | --- | --- |
| `scalars.no_tx_today` | Transactions today | Nonnegative safe integer |
| `scalars.tx_value_week` | Weekly transaction value | Decimal NGN converted exactly to integer kobo |
| `scalars.total_customers` | Customers onboarded | Cumulative nonnegative safe integer |
| `scalars.system_uptime_pct` | Uptime | Percentage from 0 through 100 |
| `scalars.system_downtime` | Downtime duration | Parsed to seconds and validated |
| `scalars.updated_at` | Snapshot freshness | RFC3339 timestamp; displayed in WAT |
| `scalars.days_tracked` | Availability reporting coverage | Integer from 1 through 30 |
| `series.daily_tx` | Daily activity | Date-only values interpreted at WAT midnight |
| `series.weekly_value` | Eight-week NGN activity | Date-only values interpreted at WAT midnight |
| `series.customer_growth` | Cumulative customer history | Sparse returned points preserved without filling gaps |
| `series.availability` | Uptime/downtime intervals | Sparse returned intervals preserved; no inferred records |

The adapter accepts fewer customer-growth and availability points than their maximum series lengths. Charts retain gaps as gaps, availability marks unreported intervals explicitly, and tables contain only records returned by the API. The daily 30-day control remains visible and disabled until 30 valid daily points arrive. Money is kept as integer kobo after decimal parsing; exponent notation and precision beyond two meaningful decimal places are rejected. WAT reporting boundaries are used for dates. Schema and window validation reject malformed, duplicate, unordered, future, or out-of-window points.

## Implementation boundaries

- `lib/statistics.ts` defines the normalized, public aggregate model, Zod validation, WAT date handling and display formatting.
- `lib/statistics-api.ts` fetches the configured upstream snapshot with a timeout, no caching, manual redirect handling, JSON content-type validation and a bounded body.
- `app/api/statistics/stream/route.ts` relays only the fixed SSE endpoint. It does not forward visitor cookies, authorization or other headers and returns generic errors.
- `lib/statistics-stream.ts` parses and validates SSE data, retries with bounded backoff and stops when aborted.
- `lib/statistics-controller.ts` starts only while the document and reporting section are visible, retains last-good data and cancels work on hide, scroll-out or unmount.
- `components/statistics.tsx` renders the shared homepage summary and detailed page; `components/statistics-charts.tsx` presents accessible SVG plots, range explorers and expandable tables.

The internal model contains aggregate data only. Provider-specific fields are mapped through an allowlist; extra raw fields are not passed into the interface. No credentials are used or exposed. If the source later requires authentication, the server boundary must be updated using an approved credential and the same aggregate-only response policy.

## Failure behavior and verification

The initial server request is attempted for each page render. Failure returns `null`, which renders unavailable metrics and empty chart shells; it never substitutes the test fixture. The browser stream marks live, invalid, reconnecting and last-received states. A malformed frame cannot replace the last valid snapshot. `Cache-Control: no-store` is applied to snapshot requests, the client stream and relay response.

Tests cover exact NGN-to-kobo conversion, timestamps and WAT dates, duration parsing, reporting windows, partial series, failed/HTML snapshot responses, no mock fallback, SSE frame validation/retry, last-good retention, visibility cancellation, and same-origin relay header isolation. The production API remains an external prerequisite: until it serves the documented JSON and SSE payloads, no real numbers or API freshness timestamp can be verified.

Final local gates on 2026-10-21: **52/52 tests**, strict `yarn typecheck`, separate `yarn lint`, and separate `yarn build` passed. At desktop/mobile/tablet measurements, Home and Statistics had no horizontal overflow at CSS widths 389, 768 and 1440; the browser tool's smallest effective width was 358, so an exact 320 CSS-pixel capture could not be asserted. The server-rendered Statistics route showed four unavailable metrics and empty chart panels; its 30-day control was disabled. The local SSE relay returned generic HTTP 502 when the upstream returned HTML. This feature revision was deployed to `https://zebra.jclinchtech.com` on 2026-10-21 as Worker version `8df94831-c66b-4431-bcc9-ab051bae3286`. Public verification confirmed the page still reports unavailable data because the documented upstream snapshot continues to serve HTML rather than JSON.

## Cloudflare publication - 2026-10-21

Worker `zebrawallet-web` version `8df94831-c66b-4431-bcc9-ab051bae3286` is live at `https://zebra.jclinchtech.com`. All seven public page routes and sitemap/robots returned HTTP 200. The current upstream snapshot still returns WordPress HTML; the published UI therefore shows unavailable values and the stream relay returns a generic 502. Do not treat the supplied fixture as production data.
