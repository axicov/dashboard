"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

interface ChartAreaGradientProps {
  data: number[];
}

export default function ChartData({ data }: ChartAreaGradientProps) {
  const chartData = data.map((value, index) => ({
    x: index,
    data: value,
  }));
  return (
    <Card className="w-50 !p-0 min-h-20 bg-transparent !shadow-none border-none">
      <CardContent className="h-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2EE3AC" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#103127" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="data"
              stroke="#2EE3AC"
              strokeWidth={2}
              fill="url(#areaGradient)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
