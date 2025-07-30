// components/elements/IncomeChartComponent.jsx
"use client";

import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/card";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export const IncomeChartComponent = () => {
  const chartOptions = {
    chart: { type: "bar", stacked: true, toolbar: { show: false } },
    plotOptions: {
      bar: { horizontal: false, borderRadius: 6, columnWidth: "50%" },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: [
        "4/23",
        "5/23",
        "6/23",
        "7/23",
        "8/23",
        "9/23",
        "10/23",
        "11/23",
        "12/23",
        "1/24",
        "2/24",
        "3/24",
      ],
      labels: { style: { colors: "#9CA3AF" } },
    },
    legend: {
      position: "top",
      horizontalAlign: "left",
      markers: { radius: 4 },
    },
    colors: ["#6EE7B7", "#34D399"],
    grid: { show: false },
  };

  const chartSeries = [
    {
      name: "Livestreams",
      data: [500, 600, 550, 600, 580, 570, 590, 560, 600, 580, 600, 620],
    },
    {
      name: "Other",
      data: [300, 280, 310, 330, 340, 350, 320, 310, 330, 340, 300, 270],
    },
  ];

  return (
    <Card className="col-span-2 border-none shadow-[1px_2px_16px_rgba(0,0,0,0.10)] bg-white rounded-[10px] max-h-[27rem] flex flex-col py-0">
      <CardContent className="p-6 flex-1 flex flex-col justify-between">
        <h2 className="text-base font-bold text-[#2D2D2D] mb-2">By Type</h2>
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="bar"
          height={300}
        />
      </CardContent>
    </Card>
  );
};
