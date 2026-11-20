"use client";

import { useId, useState, type PointerEvent, type ReactNode } from "react";
import { Button } from "@/components/button";
import { formatDuration, formatStatistic, reportDate, reportDateKey, type MetricFormat, type StatisticsPoint, type StatisticsSnapshot } from "@/lib/statistics";

const DAY_MS = 86_400_000;

// SVG supplies each chart while native range controls and HTML tables expose exact values.
export function StatisticsChart({ title, description, points, format = "count", bars = false, controls, latestNote, fitRange = false, maxGapDays = Infinity }: {
  title: string;
  description: string;
  points: readonly StatisticsPoint[];
  format?: MetricFormat;
  bars?: boolean;
  controls?: ReactNode;
  latestNote?: string;
  fitRange?: boolean;
  maxGapDays?: number;
}) {
  const id = useId();
  const [selection, setSelection] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const selected = points.length ? Math.min(selection ?? points.length - 1, points.length - 1) : 0;
  const point = points[selected];
  const maximum = Math.max(1, ...points.map(item => item.value));
  const minimum = fitRange && points.length ? Math.floor(Math.min(...points.map(item => item.value)) / 100) * 100 : 0;
  const upper = fitRange ? Math.max(minimum + 100, Math.ceil(maximum / 100) * 100) : maximum;
  const x = (index: number) => bars ? (index + .5) * 600 / points.length : points.length > 1 ? 16 + index / (points.length - 1) * 568 : 300;
  const y = (value: number) => 205 - (value - minimum) / (upper - minimum) * 180;
  const segments: string[] = [];
  let penDown = false;
  let previousDate = -Infinity;
  let hasGaps = false;
  for (const [index, item] of points.entries()) {
    const date = Date.parse(item.date);
    if (date - previousDate > maxGapDays * DAY_MS) {
      if (previousDate !== -Infinity) hasGaps = true;
      penDown = false;
    }
    segments.push((penDown ? "L" : "M") + x(index) + "," + y(item.value));
    penDown = true;
    previousDate = date;
  }
  const inspect = (event: PointerEvent<SVGSVGElement>) => {
    if (!points.length) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - bounds.left) / bounds.width;
    setSelection(Math.max(0, Math.min(points.length - 1, bars
      ? Math.floor(position * points.length)
      : Math.round((position * 600 - 16) / 568 * (points.length - 1)))));
  };
  const middle = points[Math.floor((points.length - 1) / 2)];
  const present = points.length > 0;

  return <section className="statistics-panel" aria-labelledby={id + "-heading"}>
    <div className="statistics-panel-heading"><div><h2 id={id + "-heading"}>{title}</h2><p>{description}</p></div>{controls}</div>
    {present && point ? <>
      <div className="statistics-chart-reading"><span>{reportDate(point.date, true)}{latestNote && selected === points.length - 1 && <small>{latestNote}</small>}</span><strong>{formatStatistic(point.value, format)}</strong></div>
      <div className="statistics-chart-frame">
        <div className="statistics-y-axis" aria-hidden="true"><span>{formatStatistic(upper, format, true)}</span><span>{formatStatistic((upper + minimum) / 2, format, true)}</span><span>{formatStatistic(minimum, format, true)}</span></div>
        <svg viewBox="0 0 600 224" preserveAspectRatio="none" role="img" aria-labelledby={id + "-chart-title"} onPointerMove={inspect} onPointerDown={inspect}>
          <title id={id + "-chart-title"}>{title + ". Use the date slider or data table to inspect exact values."}</title>
          {[25, 115, 205].map(level => <line key={level} x1="0" x2="600" y1={level} y2={level} className="statistics-grid-line" vectorEffect="non-scaling-stroke" />)}
          {bars ? points.map((item, index) => <rect key={item.date} x={x(index) - 568 / points.length * .3} y={y(item.value)} width={568 / points.length * .6} height={205 - y(item.value)} rx="2" className={index === selected ? "statistics-bar is-selected" : "statistics-bar"} />) : <>
            <path d={segments.join(" ")} fill="none" className="statistics-trend" vectorEffect="non-scaling-stroke" />
            {point && <><line x1={x(selected)} x2={x(selected)} y1="15" y2="205" className="statistics-cursor" vectorEffect="non-scaling-stroke" /><circle cx={x(selected)} cy={y(point.value)} r="5" className="statistics-selected-point" vectorEffect="non-scaling-stroke" /></>}
          </>}
        </svg>
      </div>
      <div className="statistics-x-axis" aria-hidden="true"><span>{reportDate(points[0].date)}</span><span>{reportDate(middle.date)}</span><span>{reportDate(points[points.length - 1].date)}</span></div>
      {hasGaps && <p className="statistics-coverage-note">Some dates have no reported value. Gaps are not counted as zero.</p>}
      <label className="statistics-explorer" htmlFor={id + "-range"}><span>Explore dates</span><input id={id + "-range"} type="range" min="0" max={points.length - 1} value={selected} onChange={event => setSelection(Number(event.target.value))} aria-valuetext={reportDate(point.date, true) + ", " + formatStatistic(point.value, format)} /></label>
    </> : <p className="statistics-empty">{points.length ? "No reporting data is available for this period." : "Live reporting data is currently unavailable."}</p>}
    <Button variant="text" size="small" className="statistics-table-toggle" aria-expanded={table} aria-controls={id + "-table"} onClick={() => setTable(!table)}>{table ? "Hide data table" : "View data table"}</Button>
    {table && <div id={id + "-table"} className="statistics-table-wrap"><table>
      <caption>{title}{format === "money" ? " · NGN" : ""}{latestNote ? " · Latest period: " + latestNote.toLowerCase() : ""}</caption>
      <thead><tr><th scope="col">{format === "money" ? "Week starting" : "Date"}</th><th scope="col">{format === "money" ? "Value (NGN)" : "Total"}</th></tr></thead>
      <tbody>{points.map(item => <tr key={item.date}><th scope="row">{reportDate(item.date, true)}</th><td>{formatStatistic(item.value, format)}</td></tr>)}</tbody>
    </table>{!points.length && <p className="statistics-empty">No rows to display.</p>}</div>}
  </section>;
}

function dayOrdinal(dateKey: string): number {
  return Date.parse(dateKey + "T00:00:00Z") / DAY_MS;
}

export function AvailabilityPanel({ snapshot }: { snapshot: StatisticsSnapshot | null }) {
  const id = useId();
  const [selection, setSelection] = useState<number | null>(null);
  const [table, setTable] = useState(false);
  const rows = snapshot?.availability ?? [];
  const selected = rows.length ? Math.min(selection ?? rows.length - 1, rows.length - 1) : 0;
  const row = rows[selected];
  const latestOrdinal = snapshot ? dayOrdinal(reportDateKey(snapshot.asOf)) : 0;
  const daysTracked = snapshot?.daysTracked ?? 0;
  const firstOrdinal = latestOrdinal - daysTracked + 1;
  const entries = new Map(rows.map((item, index) => [dayOrdinal(reportDateKey(item.date)), { item, index }]));
  const slots = Array.from({ length: daysTracked }, (_, index) => entries.get(firstOrdinal + index));
  const gaps = daysTracked - rows.length;

  return <section className="statistics-panel statistics-availability" aria-labelledby={id + "-heading"}>
    <div className="statistics-panel-heading"><div><h2 id={id + "-heading"}>Service availability</h2><p>{snapshot ? "API reports " + snapshot.daysTracked + " days tracked; " + rows.length + " daily intervals returned." : "Reported uptime and downtime intervals."}</p></div></div>
    {snapshot && <dl className="statistics-durations">
      <div><dt>Reported uptime</dt><dd>{formatStatistic(snapshot.metrics.uptime, "percent")}</dd></div>
      <div><dt>Total reported downtime</dt><dd>{formatDuration(snapshot.downtimeSeconds)}</dd></div>
    </dl>}
    {rows.length ? <>
      <div className="statistics-availability-strip" style={{ gridTemplateColumns: "repeat(" + daysTracked + ", minmax(0, 1fr))" }} role="img" aria-label={rows.length + " of " + daysTracked + " daily intervals returned. Empty slots mean no data was reported, not zero uptime."}>
        {slots.map((entry, index) => <span key={index} className={!entry ? "is-unreported" : entry.item.hasInterruption ? "has-interruption" : "is-available"} />)}
      </div>
      <div className="statistics-availability-legend"><span><i className="is-available" />Available</span><span><i className="has-interruption" />Interruption reported</span><span><i className="is-unreported" />No report</span></div>
      {row && <>
        <div className="statistics-chart-reading"><span>{reportDate(row.date, true)}</span><strong>{formatStatistic(row.uptimePercent, "percent")}</strong></div>
        <p className="statistics-interval-detail">{formatDuration(row.downtimeSeconds)} downtime in the reported daily interval.</p>
        <label className="statistics-explorer" htmlFor={id + "-range"}><span>Explore reported intervals</span><input id={id + "-range"} type="range" min="0" max={rows.length - 1} value={selected} onChange={event => setSelection(Number(event.target.value))} aria-valuetext={reportDate(row.date, true) + ", " + formatStatistic(row.uptimePercent, "percent") + " uptime, " + formatDuration(row.downtimeSeconds) + " downtime"} /></label>
      </>}
      {gaps > 0 && <p className="statistics-coverage-note">{gaps} of {snapshot?.daysTracked} intervals were not returned and are left unreported.</p>}
      <div className="statistics-incidents"><h3>Reported interruptions</h3>{rows.some(item => item.hasInterruption)
        ? <ul>{rows.filter(item => item.hasInterruption).map(item => <li key={item.date}><span>{reportDate(item.date, true)}<small>Interruption flagged in the API summary</small></span><strong>{formatDuration(item.downtimeSeconds)}</strong></li>)}</ul>
        : <p>No interruption was flagged in the returned intervals.</p>}</div>
    </> : <p className="statistics-empty">{snapshot ? "No availability intervals have been returned." : "Live availability data is currently unavailable."}</p>}
    <Button variant="text" size="small" aria-expanded={table} aria-controls={id + "-table"} onClick={() => setTable(!table)}>{table ? "Hide availability table" : "View availability table"}</Button>
    {table && <div id={id + "-table"} className="statistics-table-wrap"><table>
      <caption>Only API-reported availability intervals · WAT</caption>
      <thead><tr><th scope="col">Date</th><th scope="col">Uptime</th><th scope="col">Downtime</th><th scope="col">Interruption</th></tr></thead>
      <tbody>{rows.map(item => <tr key={item.date}><th scope="row">{reportDate(item.date, true)}</th><td>{formatStatistic(item.uptimePercent, "percent")}</td><td>{formatDuration(item.downtimeSeconds)}</td><td>{item.hasInterruption ? "Reported" : "None reported"}</td></tr>)}</tbody>
    </table></div>}
  </section>;
}
