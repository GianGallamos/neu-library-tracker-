import { getAdminData } from "@/lib/actions";
import { StatCards } from "@/components/admin/stat-cards";
import { VisitorChart } from "@/components/admin/visitor-chart";
import { RecentVisits } from "@/components/admin/recent-visits";
import { AiInsights } from "@/components/admin/ai-insights";

export default async function DashboardPage() {
  const { visits, users } = await getAdminData();
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">An overview of library visitor statistics.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
            <VisitorChart visits={visits} />
            <RecentVisits visits={visits.slice(0,10)} />
        </div>
        <div className="xl:col-span-1 space-y-8">
            <StatCards visits={visits} />
            <AiInsights />
        </div>
      </div>
    </div>
  );
}
