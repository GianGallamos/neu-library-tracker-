"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { addDays, format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from "date-fns"
import { DateRange } from "react-day-picker"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { VisitLog } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar as CalendarIcon } from "lucide-react"

interface VisitorChartProps {
  visits: VisitLog[];
}

export function VisitorChart({ visits }: VisitorChartProps) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: startOfWeek(new Date(), { weekStartsOn: 1 }),
    to: endOfWeek(new Date(), { weekStartsOn: 1 }),
  })
  
  const chartData = React.useMemo(() => {
    if (!date?.from || !date?.to) return []

    const dailyCounts: { [key: string]: number } = {}
    let currentDate = date.from
    while (currentDate <= date.to) {
      dailyCounts[format(currentDate, "yyyy-MM-dd")] = 0
      currentDate = addDays(currentDate, 1)
    }

    visits.forEach(visit => {
      if (visit.timestamp >= date.from! && visit.timestamp <= date.to!) {
        const day = format(visit.timestamp, "yyyy-MM-dd")
        if (dailyCounts[day] !== undefined) {
          dailyCounts[day]++
        }
      }
    })
    
    return Object.keys(dailyCounts).map(day => ({
      date: format(new Date(day), "MMM d"),
      visitors: dailyCounts[day] || 0,
    }))
  }, [visits, date])
  
  const chartConfig = {
      visitors: {
        label: "Visitors",
        color: "hsl(var(--primary))",
      },
  } satisfies React.ComponentProps<typeof ChartContainer>["config"]

  const setDateRange = (range: 'week' | 'month') => {
      const today = new Date();
      if(range === 'week') {
          setDate({ from: startOfWeek(today, { weekStartsOn: 1 }), to: endOfWeek(today, { weekStartsOn: 1 }) });
      } else {
          setDate({ from: startOfMonth(today), to: endOfMonth(today) });
      }
  }


  return (
    <Card>
      <CardHeader>
        <CardTitle>Visitor Analytics</CardTitle>
        <CardDescription>
          Showing visitor counts for the selected date range.
        </CardDescription>
        <div className="flex flex-wrap gap-2 pt-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className="w-[280px] justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, "LLL dd, y")} -{" "}
                        {format(date.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(date.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <Button variant="ghost" onClick={() => setDateRange('week')}>This Week</Button>
            <Button variant="ghost" onClick={() => setDateRange('month')}>This Month</Button>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="visitors" fill="var(--color-visitors)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
