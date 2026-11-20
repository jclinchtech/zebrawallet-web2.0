export const statisticsPayload = {
  scalars: {
    no_tx_today: 7980,
    tx_value_week: 193763988.35,
    total_customers: 201411,
    system_uptime_pct: 99.85,
    system_downtime: "1h 3m",
    updated_at: "2026-10-15T13:58:10+01:00",
    days_tracked: 30,
  },
  series: {
    daily_tx: [
      { date: "2026-10-09", label: "9 Oct", value: 15600 },
      { date: "2026-10-10", label: "10 Oct", value: 8420 },
      { date: "2026-10-11", label: "11 Oct", value: 8760 },
      { date: "2026-10-12", label: "12 Oct", value: 9010 },
      { date: "2026-10-13", label: "13 Oct", value: 9280 },
      { date: "2026-10-14", label: "14 Oct", value: 9460 },
      { date: "2026-10-15", label: "15 Oct", value: 7980 },
    ],
    weekly_value: [
      { date: "2026-08-24", label: "24 Aug", value: 395000000.00 },
      { date: "2026-08-31", label: "31 Aug", value: 398500000.00 },
      { date: "2026-09-07", label: "7 Sept", value: 412000000.00 },
      { date: "2026-09-14", label: "14 Sept", value: 405500000.00 },
      { date: "2026-09-21", label: "21 Sept", value: 399000000.00 },
      { date: "2026-09-28", label: "28 Sept", value: 402000000.00 },
      { date: "2026-10-05", label: "5 Oct", value: 405000000.00 },
      { date: "2026-10-12", label: "12 Oct", value: 193763988.35 },
    ],
    customer_growth: [
      { date: "2026-09-16", label: "16 Sept", value: 197200 },
      { date: "2026-09-17", label: "17 Sept", value: 197360 },
      { date: "2026-10-15", label: "15 Oct", value: 201411 },
    ],
    availability: [
      { date: "2026-09-16", label: "16 Sep", uptime_pct: 100, downtime_seconds: 0, has_interruption: false },
      { date: "2026-09-20", label: "20 Sep", uptime_pct: 98.68, downtime_seconds: 1140, has_interruption: true },
      { date: "2026-10-15", label: "15 Oct", uptime_pct: 100, downtime_seconds: 0, has_interruption: false },
    ],
  },
};
