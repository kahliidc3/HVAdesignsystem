"use client";

import dynamic from "next/dynamic";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false });

export function ChartCard({
  title,
  description,
  option,
  height = 280,
  className,
}: {
  title: string;
  description?: string;
  option: Record<string, unknown>;
  height?: number;
  className?: string;
}) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ReactECharts
          option={option}
          style={{ height }}
          opts={{ renderer: "svg" }}
        />
      </CardContent>
    </Card>
  );
}
