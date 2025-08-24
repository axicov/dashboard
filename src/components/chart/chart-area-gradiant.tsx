"use client"

import { TrendingUp } from "lucide-react"
import { Area, AreaChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "An area chart with gradient fill"

const chartConfig = {
  Data: {
    label: "Uptime",
    color: "#2EE3AC",
  },
} satisfies ChartConfig

interface ChartAreaGradientProps {
  data: number[]
}

export function ChartAreaGradient({ data }: ChartAreaGradientProps) {
  const chartData = data.map((value, index) => ({
    x: index,
    data: value
  }));
  return (
    <Card>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <defs>
              <linearGradient id="fillData" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="#2EE3AC"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="#2EE3AC"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="data"
              type="natural"
              fill="url(#fillData)"
              fillOpacity={0.4}
              stroke="#2EE3AC"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
