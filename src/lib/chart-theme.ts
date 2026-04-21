export const chartTheme = {
  color: [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ],
  textStyle: {
    fontFamily: "var(--font-sans)",
    color: "var(--text-default)",
  },
  title: {
    textStyle: {
      fontFamily: "var(--font-heading)",
      fontWeight: 600,
      color: "var(--text-strong)",
    },
  },
  tooltip: {
    backgroundColor: "var(--surface-card)",
    borderColor: "var(--line-soft)",
    textStyle: {
      color: "var(--text-default)",
    },
  },
  legend: {
    textStyle: {
      color: "var(--text-muted)",
    },
  },
  categoryAxis: {
    axisLine: { lineStyle: { color: "var(--line-soft)" } },
    axisTick: { lineStyle: { color: "var(--line-soft)" } },
    axisLabel: { color: "var(--text-muted)" },
    splitLine: { lineStyle: { color: "var(--line-soft)", type: "dashed" as const } },
  },
  valueAxis: {
    axisLine: { lineStyle: { color: "var(--line-soft)" } },
    axisTick: { lineStyle: { color: "var(--line-soft)" } },
    axisLabel: { color: "var(--text-muted)" },
    splitLine: { lineStyle: { color: "var(--line-soft)", type: "dashed" as const } },
  },
};
