import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, Calendar, BarChart } from "lucide-react";
import type { VisitLog } from "@/lib/types";
import { isToday, isThisWeek } from "date-fns";

interface StatCardsProps {
  visits: VisitLog[];
}

export function StatCards({ visits }: StatCardsProps) {
  const todayVisits = visits.filter(v => isToday(v.timestamp)).length;
  const weekVisits = visits.filter(v => isThisWeek(v.timestamp, { weekStartsOn: 1 })).length;
  const totalVisits = visits.length;

  const stats = [
    { title: "Today's Visitors", value: todayVisits, icon: <Calendar className="h-6 w-6 text-muted-foreground" /> },
    { title: "This Week's Visitors", value: weekVisits, icon: <Users className="h-6 w-6 text-muted-foreground" /> },
    { title: "Total Visits (Last 90d)", value: totalVisits, icon: <BarChart className="h-6 w-6 text-muted-foreground" /> },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value.toLocaleString()}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
