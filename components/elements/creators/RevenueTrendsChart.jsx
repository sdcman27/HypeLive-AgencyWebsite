"use client";

import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function RevenueTrendsChart() {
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
      categories: [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
      ],
      title: { text: "month" },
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

  const series = [
    {
      name: "Livestream",
      data: [
        0, 5000, 10000, 15000, 22000, 30000, 38000, 45000, 52000, 60000, 70000,
        85000,
      ],
    },
    {
      name: "Other",
      data: [
        0, 3000, 6000, 10000, 14000, 17000, 20000, 23000, 27000, 33000, 40000,
        50000,
      ],
    },
  ];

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
