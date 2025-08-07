"use client";

import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function RevenueTrendsChart({ revenueData = [] }) {
  // ✅ Group totalCoins by month index
  const monthlyTotals = new Array(12).fill(0);

  revenueData.forEach((entry) => {
    const date = new Date(entry.date);
    const monthIndex = date.getMonth(); // 0 = Jan
    monthlyTotals[monthIndex] += entry.totalCoins;
  });

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const series = [
    {
      name: "Livestream",
      data: monthlyTotals,
    },
    {
      name: "Other",
      data: new Array(12).fill(0), // Placeholder
    },
  ];

  const chartOptions = {
    chart: {
      id: "revenue-trends",
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    xaxis: {
      categories: monthNames,
      title: { text: "Month" },
      labels: { style: { colors: "#888" } },
    },
    yaxis: {
      title: { text: "Revenue" },
      labels: { style: { colors: "#888" } },
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      markers: { radius: 12 },
    },
    colors: ["#247EFF", "#9DD560"],
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.3,
        opacityTo: 0,
        stops: [0, 90, 100],
      },
    },
  };

  return (
    <Card className="col-span-2 border-none shadow-[1px_2px_16px_rgba(0,0,0,0.10)] bg-white rounded-[10px] max-h-[27rem] flex flex-col py-0">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-[#0A1629]">
          Overall Revenue Trends
        </h3>
        <Chart
          options={chartOptions}
          series={series}
          type="area"
          height={320}
        />
      </CardContent>
    </Card>
  );
}
