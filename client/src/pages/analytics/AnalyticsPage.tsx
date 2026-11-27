// import {
//   useAnalyticsQuery,
//   AreaChart,
//   LineChart,
//   RadarChart,
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   Skeleton,
//   Label,
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@databricks/appkit-ui/react';
// import { sql } from "@databricks/appkit-ui/js";
// import { useState } from 'react';

// export function AnalyticsPage() {
//   const { data, loading, error } = useAnalyticsQuery('hello_world', {
//     message: sql.string('Taxi - Explorer'),
//   });

//   const [maxMonthNum, setMaxMonthNum] = useState<number>(12);
//   const salesParameters = { max_month_num: sql.number(maxMonthNum) };

//   return (
//     <div className="space-y-6 w-full max-w-7xl mx-auto">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <Card className="shadow-lg">
//           <CardHeader>
//             <CardTitle>SQL Query Result</CardTitle>
//           </CardHeader>
//           <CardContent>
//             {loading && (
//               <div className="space-y-2">
//                 <Skeleton className="h-4 w-3/4" />
//                 <Skeleton className="h-8 w-1/2" />
//               </div>
//             )}
//             {error && <div className="text-destructive bg-destructive/10 p-3 rounded-md">Error: {error}</div>}
//             {data && data.length > 0 && (
//               <div className="space-y-2">
//                 <div className="text-sm text-muted-foreground">Query: SELECT :message AS value</div>
//                 <div className="text-2xl font-bold text-primary">{data[0].value}</div>
//               </div>
//             )}
//             {data && data.length === 0 && <div className="text-muted-foreground">No results</div>}
//           </CardContent>
//         </Card>

//         <Card className="shadow-lg md:col-span-2">
//           <CardHeader>
//             <CardTitle>Sales Data Filter</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="max-w-md">
//               <div className="space-y-2">
//                 <Label htmlFor="max-month">Show data up to month</Label>
//                 <Select value={maxMonthNum.toString()} onValueChange={(value) => setMaxMonthNum(parseInt(value))}>
//                   <SelectTrigger id="max-month">
//                     <SelectValue placeholder="All months" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {Array.from({ length: 12 }, (_, i) => (
//                       <SelectItem key={`month-${i + 1}`} value={(i + 1).toString()}>
//                         {i + 1 === 12 ? 'All months (12)' : `Month ${i + 1}`}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="shadow-lg flex min-w-0">
//           <CardHeader>
//             <CardTitle>Sales Trend Area Chart</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <AreaChart queryKey="mocked_sales" parameters={salesParameters} />
//           </CardContent>
//         </Card>
//         <Card className="shadow-lg flex min-w-0">
//           <CardHeader>
//             <CardTitle>Sales Trend Line Chart</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <LineChart queryKey="mocked_sales" parameters={salesParameters} />
//           </CardContent>
//         </Card>
//         <Card className="shadow-lg flex min-w-0">
//           <CardHeader>
//             <CardTitle>Sales Trend Radar Chart</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <RadarChart queryKey="mocked_sales" parameters={salesParameters} />
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

import {
  useAnalyticsQuery,
  BarChart,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Skeleton,
  Label,
} from "@databricks/appkit-ui/react";
import { sql } from "@databricks/appkit-ui/js";
import { useMemo, useState } from "react";

// NYC taxi sample data covers Jan-Feb 2016
const DEFAULT_START = "2016-01-01";
const DEFAULT_END = "2016-02-29";

export function AnalyticsPage() {
  const [startDate, setStartDate] = useState(DEFAULT_START);
  const [endDate, setEndDate] = useState(DEFAULT_END);

  // useMemo keeps the object stable, so the query only re-runs when a date changes
  const params = useMemo(
    () => ({ start_date: sql.date(startDate), end_date: sql.date(endDate) }),
    [startDate, endDate],
  );

  const { data, loading, error } = useAnalyticsQuery("taxi_summary", params);

  return (
    <div className="space-y-6 w-full max-w-7xl mx-auto">
      {/* Date range filter */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Date range</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-6">
          <div className="space-y-2">
            <Label htmlFor="start">From</Label>
            <input
              id="start"
              type="date"
              value={startDate}
              max={endDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="block rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="end">To</Label>
            <input
              id="end"
              type="date"
              value={endDate}
              min={startDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="block rounded-md border px-3 py-2 text-sm"
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary cards with loading, error and empty states */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Total trips</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <Skeleton className="h-8 w-1/2" />}
            {error && (
              <div className="text-destructive bg-destructive/10 p-3 rounded-md">
                Error: {error}
              </div>
            )}
            {!loading &&
              !error &&
              data &&
              data.length > 0 &&
              Number(data[0].total_trips) > 0 && (
                <div className="text-3xl font-bold text-primary">
                  {Number(data[0].total_trips).toLocaleString()}
                </div>
              )}
            {!loading &&
              !error &&
              data &&
              (data.length === 0 || Number(data[0].total_trips) === 0) && (
                <div className="text-muted-foreground">
                  No trips in this date range.
                </div>
              )}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Average fare</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <Skeleton className="h-8 w-1/2" />}
            {error && (
              <div className="text-destructive bg-destructive/10 p-3 rounded-md">
                Error: {error}
              </div>
            )}
            {!loading &&
              !error &&
              data &&
              data.length > 0 &&
              Number(data[0].total_trips) > 0 && (
                <div className="text-3xl font-bold text-primary">
                  {data[0].avg_fare == null
                    ? "n/a"
                    : `$${Number(data[0].avg_fare).toFixed(2)}`}
                </div>
              )}
            {!loading &&
              !error &&
              data &&
              (data.length === 0 || Number(data[0].total_trips) === 0) && (
                <div className="text-muted-foreground">
                  No trips in this date range.
                </div>
              )}
          </CardContent>
        </Card>
      </div>

      {/* Trips per day chart */}
      <Card className="shadow-lg min-w-0">
        <CardHeader>
          <CardTitle>Trips per day</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChart queryKey="taxi_trips_per_day" parameters={params} />
        </CardContent>
      </Card>
    </div>
  );
}
