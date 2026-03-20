import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { VisitLog } from "@/lib/types";
import { formatDistanceToNow } from 'date-fns';

interface RecentVisitsProps {
  visits: VisitLog[];
}

export function RecentVisits({ visits }: RecentVisitsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Visits</CardTitle>
        <CardDescription>A log of the latest visitors to check in.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Visitor</TableHead>
              <TableHead>College/Office</TableHead>
              <TableHead>Purpose</TableHead>
              <TableHead className="text-right">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visits.map((visit) => (
              <TableRow key={visit.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                     <Avatar className="h-8 w-8">
                       <AvatarImage src={`https://picsum.photos/seed/${visit.userId}/200/200`} alt={visit.userName} />
                       <AvatarFallback>{visit.userName.charAt(0)}</AvatarFallback>
                     </Avatar>
                     <span className="font-medium">{visit.userName}</span>
                  </div>
                </TableCell>
                <TableCell>{visit.userCollege}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{visit.purpose}</Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {formatDistanceToNow(visit.timestamp, { addSuffix: true })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
