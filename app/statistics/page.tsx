import { Statistics } from "@/components/statistics";
import { getInitialStatistics } from "@/lib/statistics-api";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Platform statistics | ZebraWallet", "View live aggregate transaction activity, customer growth and service availability from ZebraWallet.", "/statistics/");

export default async function StatisticsPage() {
  const initial = await getInitialStatistics();
  return <Statistics initial={initial} detailed />;
}