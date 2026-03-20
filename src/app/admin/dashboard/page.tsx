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

      <StatCards visits={visits} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <VisitorChart visits={visits} />
        </div>
        <div className="lg:col-span-1">
            <AiInsights />
        </div>
      </div>
      
      <RecentVisits visits={visits.slice(0,10)} />
    </div>
  );
}
