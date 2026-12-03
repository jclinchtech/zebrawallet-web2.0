"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/button";
import { AvailabilityPanel, StatisticsChart } from "@/components/statistics-charts";
import { METRICS, formatDuration, formatStatistic, reportDate, reportTime } from "@/lib/statistics";
import type { StoredStatistics } from "@/lib/statistics-store";

export function Statistics({ initial, detailed = false }: { initial: StoredStatistics | null; detailed?: boolean }) {
  const [days, setDays] = useState<7 | 30>(7);
  const snapshot = initial?.snapshot ?? null;
  const activeDays = days === 30 && (snapshot?.daily.length ?? 0) < 30 ? 7 : days;
  const toolbar = <div className="statistics-toolbar">
    <p className="statistics-provenance">
      <span className="statistics-live-indicator">{snapshot ? "Figures as of" : "Statistics unavailable"}</span>
      {snapshot && <time dateTime={snapshot.asOf}>{reportDate(snapshot.asOf, true)} · {reportTime(snapshot.asOf)} WAT</time>}
    </p>
  </div>;
  const metrics = <dl className="statistics-metrics">{METRICS.map(metric => {
    const value = snapshot?.metrics[metric.id] ?? null;
    return <div key={metric.id} className="statistics-metric">
      <dt>{metric.label}<small>{metric.id === "transactions" ? (snapshot ? `On ${reportDate(snapshot.asOf, true)}` : "Reported day") : metric.id === "valueKobo" ? (snapshot ? `Week of snapshot · NGN` : "Reported week · NGN") : metric.period}</small></dt>
      <dd>
        <strong className={value === null ? "statistics-value is-unavailable" : "statistics-value"}>
          <span aria-hidden="true">{formatStatistic(value, metric.format, metric.format === "money")}</span>
          <span className="sr-only">{formatStatistic(value, metric.format)}</span>
        </strong>
        {metric.id === "uptime" && snapshot && <span className="statistics-metric-detail">{formatDuration(snapshot.downtimeSeconds)} downtime</span>}
      </dd>
    </div>;
  })}</dl>;

  const message = !snapshot ? "Statistics are temporarily unavailable."
    : initial?.delayed
      ? "The latest update is delayed. Showing the last verified figures."
      : null;

  const status = <>
    {message && <p className="statistics-status" role="status">{message}</p>}
  </>;

  if (!detailed) return <section className="statistics-preview" aria-labelledby="statistics-preview-title">
    <div className="wrap">
      <div className="statistics-preview-heading">
        <h2 id="statistics-preview-title">Everyday activity.<br /><span>At a glance.</span></h2>
        <div>
          <p>Periodically updated figures for transactions, customer growth and service availability.</p>
          <ButtonLink href="/statistics/" arrow>View more statistics</ButtonLink>
        </div>
      </div>
      {toolbar}{status}{metrics}
    </div>
  </section>;

  return <section className="statistics-page">
    <header className="statistics-intro dark"><div className="wrap">
      <nav aria-label="Breadcrumb" className="statistics-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Statistics</span></nav>
      <h1>ZebraWallet<br /><span>in numbers.</span></h1>
      <p>A clearer view of everyday activity, customer growth and service availability.</p>
      {toolbar}
    </div></header>
    <div className="wrap statistics-content">{status}{metrics}
      <div className="statistics-charts-grid">
        <StatisticsChart
          title="Daily transactions"
          description="Transactions processed each day · WAT"
          points={snapshot?.daily.slice(-activeDays) ?? []}
          bars
          latestNote="As of snapshot"
          controls={<div className="statistics-period" role="group" aria-label="Daily transaction reporting period">
            <Button size="small" variant={activeDays === 7 ? "primary" : "secondary"} aria-pressed={activeDays === 7} onClick={() => setDays(7)}>7 days</Button>
            <Button size="small" variant={activeDays === 30 ? "primary" : "secondary"} aria-pressed={activeDays === 30} disabled={(snapshot?.daily.length ?? 0) < 30} aria-describedby="statistics-30-day-note" onClick={() => setDays(30)}>30 days</Button>
            {(snapshot?.daily.length ?? 0) < 30 && <span className="sr-only" id="statistics-30-day-note">Thirty days is unavailable until the statistics service returns thirty valid daily points.</span>}
          </div>}
        />
        <StatisticsChart title="Weekly transaction value" description="Reported weeks · NGN" points={snapshot?.weekly ?? []} format="money" latestNote="As of snapshot" maxGapDays={8} />
        <StatisticsChart title="Customer growth" description="Total customers onboarded · Reported dates · Focused scale" points={snapshot?.customers ?? []} fitRange maxGapDays={1.5} />
        <AvailabilityPanel snapshot={snapshot} />
      </div>
      <p className="statistics-footnote">Figures are aggregate statistics supplied by ZebraWallet. Dates and update times use West Africa Time (WAT). Only reported history is plotted; gaps indicate intervals not returned by the statistics service.</p>
    </div>
  </section>;
}
