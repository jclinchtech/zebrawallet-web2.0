import { Statistics } from "@/components/statistics";
import { getStoredStatistics } from "@/lib/statistics-server";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Platform statistics | ZebraWallet", "View periodically updated aggregate transaction activity, customer growth and service availability from ZebraWallet.", "/statistics/");
export const dynamic = "force-dynamic";

export default async function StatisticsPage() {
  const initial = await getStoredStatistics();
  return <Statistics initial={initial} detailed />;
}
