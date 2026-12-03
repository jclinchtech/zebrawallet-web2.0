import { z } from "zod";

// This normalized model contains public aggregates only, never raw provider records.
const nonnegativeInteger = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const normalizedPoint = z.object({
  date: z.iso.datetime(),
  label: z.string().trim().min(1).max(40),
  value: nonnegativeInteger,
});
const normalizedAvailability = z.object({
  date: z.iso.datetime(),
  label: z.string().trim().min(1).max(40),
  uptimePercent: z.number().min(0).max(100),
  downtimeSeconds: nonnegativeInteger,
  hasInterruption: z.boolean(),
});

export const statisticsSchema = z.object({
  source: z.literal("live"),
  asOf: z.iso.datetime(),
  metrics: z.object({
    transactions: nonnegativeInteger,
    valueKobo: nonnegativeInteger,
    customers: nonnegativeInteger,
    uptime: z.number().min(0).max(100),
  }),
  daily: z.array(normalizedPoint).max(30),
  weekly: z.array(normalizedPoint).max(8),
  customers: z.array(normalizedPoint).max(30),
  availability: z.array(normalizedAvailability).max(30),
  daysTracked: z.number().int().min(1).max(30),
  downtimeSeconds: nonnegativeInteger,
}).superRefine((snapshot, context) => {
  const checkOrdered = (points: readonly { date: string }[], label: string) => {
    let prior = "";
    for (const point of points) {
      if (point.date <= prior || Date.parse(point.date) > Date.parse(snapshot.asOf)) {
        context.addIssue({ code: "custom", message: label + " dates must be unique, ordered and no later than the snapshot" });
        break;
      }
      prior = point.date;
    }
  };
  checkOrdered(snapshot.daily, "Daily");
  checkOrdered(snapshot.weekly, "Weekly");
  checkOrdered(snapshot.customers, "Customer");
  checkOrdered(snapshot.availability, "Availability");

  const availabilityDates = new Set(snapshot.availability.map(item => item.date));
  if (availabilityDates.size !== snapshot.availability.length) {
    context.addIssue({ code: "custom", message: "Availability dates must be unique" });
  }
});

export type StatisticsSnapshot = z.infer<typeof statisticsSchema>;
export type StatisticsPoint = z.infer<typeof normalizedPoint>;
export type AvailabilityPoint = z.infer<typeof normalizedAvailability>;
export type MetricId = keyof StatisticsSnapshot["metrics"];
export type MetricFormat = "count" | "money" | "percent";

export const METRICS: ReadonlyArray<{ id: MetricId; label: string; period: string; format: MetricFormat }> = [
  { id: "transactions", label: "Transactions processed", period: "Reported day", format: "count" },
  { id: "valueKobo", label: "Transaction value", period: "Reported week · NGN", format: "money" },
  { id: "customers", label: "Customers onboarded", period: "Total to date", format: "count" },
  { id: "uptime", label: "System uptime", period: "Reporting window", format: "percent" },
];

const integer = new Intl.NumberFormat("en-NG");
const compact = new Intl.NumberFormat("en-NG", { notation: "compact", maximumFractionDigits: 1 });
const naira = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 2 });

export function formatStatistic(value: number | null, format: MetricFormat, shortened = false): string {
  if (value === null) return "Unavailable";
  if (format === "percent") return (Math.round((value + Number.EPSILON) * 100) / 100).toFixed(2) + "%";
  if (format === "money") {
    if (shortened) return "₦" + compact.format(value / 100);
    const kobo = BigInt(value);
    const whole = kobo / BigInt(100);
    const fraction = (kobo % BigInt(100)).toString().padStart(2, "0");
    return naira.formatToParts(whole).map(part => part.type === "fraction" ? fraction : part.value).join("");
  }
  return shortened ? compact.format(value) : integer.format(value);
}

export function formatDuration(seconds: number): string {
  const value = Math.max(0, Math.floor(seconds));
  const days = Math.floor(value / 86400);
  const hours = Math.floor(value % 86400 / 3600);
  const minutes = Math.floor(value % 3600 / 60);
  return [days ? days + "d" : "", hours ? hours + "h" : "", minutes ? minutes + "m" : "", !days && !hours && !minutes ? value % 60 + "s" : ""].filter(Boolean).join(" ");
}

export function reportDate(value: string, full = false): string {
  return new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    day: "numeric",
    month: "short",
    ...(full ? { year: "numeric" } : {}),
  }).format(new Date(value));
}

export function reportTime(value: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

export function reportDateKey(value: string): string {
  const shifted = new Date(Date.parse(value) + 3_600_000);
  return shifted.getUTCFullYear().toString().padStart(4, "0") + "-"
    + (shifted.getUTCMonth() + 1).toString().padStart(2, "0") + "-"
    + shifted.getUTCDate().toString().padStart(2, "0");
}

function ordinalForDateKey(value: string): number {
  return Date.parse(value + "T00:00:00Z") / 86_400_000;
}

function dateAtWATMidnight(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw new Error("Statistics date is invalid");
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new Error("Statistics date is invalid");
  }
  return new Date(Date.UTC(year, month - 1, day) - 3_600_000).toISOString();
}

function validTimestamp(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|[+-](\d{2}):(\d{2}))$/.exec(value);
  if (!match) throw new Error("Statistics timestamp must be RFC3339 with a timezone");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = Number(match[6]);
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  const offsetHour = Number(match[8] ?? 0);
  const offsetMinute = Number(match[9] ?? 0);
  if (!daysInMonth || day < 1 || day > daysInMonth || hour > 23 || minute > 59 || second > 59 || offsetHour > 23 || offsetMinute > 59 || !Number.isFinite(Date.parse(value))) {
    throw new Error("Statistics timestamp must include a valid timezone");
  }
  return new Date(value).toISOString();
}

// API amounts are decimal NGN numbers; convert their decimal representation directly to integer kobo.
export function nairaToKobo(value: number): number {
  if (!Number.isFinite(value) || value < 0) throw new Error("Transaction value is invalid");
  const decimal = value.toString();
  if (/[eE]/.test(decimal)) throw new Error("Transaction value precision is unsupported");
  const parts = decimal.split(".");
  const fraction = parts[1] ?? "";
  if (fraction.length > 2 && /[1-9]/.test(fraction.slice(2))) throw new Error("Transaction value has more than two decimal places");
  const kobo = BigInt(parts[0]) * BigInt(100) + BigInt((fraction + "00").slice(0, 2));
  if (kobo > BigInt(Number.MAX_SAFE_INTEGER)) throw new Error("Transaction value exceeds safe kobo precision");
  return Number(kobo);
}

function parseDowntime(value: string): number {
  const match = /^\s*(?:(\d+)\s*d)?\s*(?:(\d+)\s*h)?\s*(?:(\d+)\s*m)?\s*(?:(\d+)\s*s)?\s*$/.exec(value);
  if (!match || !match.slice(1).some(Boolean)) throw new Error("System downtime format is invalid");
  const seconds = Number(match[1] ?? 0) * 86400 + Number(match[2] ?? 0) * 3600 + Number(match[3] ?? 0) * 60 + Number(match[4] ?? 0);
  if (!Number.isSafeInteger(seconds)) throw new Error("System downtime exceeds safe precision");
  return seconds;
}

const rawPointSchema = z.object({
  date: z.string(),
  label: z.string().trim().min(1).max(40),
  value: z.number().finite().nonnegative(),
});
const rawAvailabilitySchema = z.object({
  date: z.string(),
  label: z.string().trim().min(1).max(40),
  uptime_pct: z.number().finite().min(0).max(100),
  downtime_seconds: nonnegativeInteger,
  has_interruption: z.boolean(),
});
const rawPayloadSchema = z.object({
  scalars: z.object({
    no_tx_today: nonnegativeInteger,
    tx_value_week: z.number().finite().nonnegative(),
    total_customers: nonnegativeInteger,
    system_uptime_pct: z.number().finite().min(0).max(100),
    system_downtime: z.string().min(1).max(80),
    updated_at: z.string().min(1).max(64),
    days_tracked: z.number().int().min(1).max(30),
  }),
  series: z.object({
    daily_tx: z.array(rawPointSchema).max(30),
    weekly_value: z.array(rawPointSchema).max(8),
    customer_growth: z.array(rawPointSchema).max(30),
    availability: z.array(rawAvailabilitySchema).max(30),
  }),
});

function point(value: z.infer<typeof rawPointSchema>, money = false): StatisticsPoint {
  const date = dateAtWATMidnight(value.date);
  const numeric = money ? nairaToKobo(value.value) : value.value;
  if (!Number.isSafeInteger(numeric)) throw new Error("Statistics series value exceeds safe precision");
  return { date, label: value.label, value: numeric };
}

// Keep provider-specific field names and units at this single normalization boundary.
export function parseStatisticsPayload(input: unknown): StatisticsSnapshot {
  const raw = rawPayloadSchema.parse(input);
  const asOf = validTimestamp(raw.scalars.updated_at);
  const snapshot = {
    source: "live" as const,
    asOf,
    metrics: {
      transactions: raw.scalars.no_tx_today,
      valueKobo: nairaToKobo(raw.scalars.tx_value_week),
      customers: raw.scalars.total_customers,
      uptime: raw.scalars.system_uptime_pct,
    },
    daily: raw.series.daily_tx.map(item => point(item)),
    weekly: raw.series.weekly_value.map(item => point(item, true)),
    customers: raw.series.customer_growth.map(item => point(item)),
    availability: raw.series.availability.map(item => ({
      date: dateAtWATMidnight(item.date),
      label: item.label,
      uptimePercent: item.uptime_pct,
      downtimeSeconds: item.downtime_seconds,
      hasInterruption: item.has_interruption,
    })),
    daysTracked: raw.scalars.days_tracked,
    downtimeSeconds: parseDowntime(raw.scalars.system_downtime),
  };
  const parsed = statisticsSchema.parse(snapshot);
  const today = reportDateKey(parsed.asOf);
  const lastDay = ordinalForDateKey(today);
  const firstDailyDay = lastDay - parsed.daysTracked + 1;
  const firstWeeklyDay = lastDay - 8 * 7 + 1;
  const validateWindow = (points: readonly { date: string }[], firstDay: number, name: string) => {
    if (points.some(item => {
      const day = ordinalForDateKey(reportDateKey(item.date));
      return day < firstDay || day > lastDay;
    })) throw new Error(name + " series contains a date outside the reporting window");
  };
  validateWindow(parsed.daily, firstDailyDay, "Daily transaction");
  validateWindow(parsed.customers, firstDailyDay, "Customer growth");
  validateWindow(parsed.weekly, firstWeeklyDay, "Weekly transaction value");
  validateWindow(parsed.availability, firstDailyDay, "Availability");
  return parsed;
}
