"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardContent } from "@/components/ui/card";
import { DatePickerWithRange } from "@/components/shared/DatePickerWithRange";
import {
  fetchCoinsAnalytics,
  clearCoinsAnalytics,
} from "@/components/redux/slices/dashboardSlice";
import Loader from "@/components/ui/loader";
import { mapAnalyticsToSeries, toISODate } from "@/utils/analytics";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export const IncomeChartComponent = () => {
  const dispatch = useDispatch();
  const agencyId = useSelector((s) => s.agency?.data?.agencyId);
  const {
    data: analytics,
    loading,
    error,
  } = useSelector((s) => s.dashboard?.coinsAnalytics) || {};

  const [range, setRange] = useState({ from: null, to: null });

  // Initial: current calendar year (only when no custom range)
  useEffect(() => {
    if (!agencyId || (range.from && range.to)) return;
    dispatch(clearCoinsAnalytics());
    dispatch(
      fetchCoinsAnalytics({
        agencyId,
        granularity: "month",
        year: new Date().getFullYear(),
      })
    );
  }, [agencyId, range.from, range.to, dispatch]);

  // Date range change -> refetch with from/to
  const handleRangeChange = useCallback(
    (val) => {
      const from = toISODate(val?.from);
      const to = toISODate(val?.to);
      setRange({ from, to });
      if (!agencyId || !from || !to) return;
      dispatch(clearCoinsAnalytics());
      dispatch(
        fetchCoinsAnalytics({
          agencyId,
          granularity: "month",
          from,
          to,
        })
      );
    },
    [agencyId, dispatch]
  );

  // Build categories + series
  const { categories, series } = useMemo(
    () => mapAnalyticsToSeries(analytics, range),
    [analytics, range]
  );

  // Horizontal scroll width (based on data points)
  const minInnerWidth = useMemo(() => {
    const perBar = 70;
    return Math.max((categories?.length || 0) * perBar, 900);
  }, [categories]);

  const chartOptions = {
    chart: { type: "bar", stacked: true, toolbar: { show: false } },
    plotOptions: {
      bar: { horizontal: false, borderRadius: 6, columnWidth: "52%" },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories,
      labels: { style: { colors: "#9CA3AF" }, rotate: -35 },
      axisBorder: { show: true, color: "#E5E7EB", height: 1 },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      labels: {
        style: { colors: "#9CA3AF" },
        formatter: (v) =>
          v >= 1e6
            ? `${(v / 1e6).toFixed(1)}M`
            : v >= 1e3
            ? `${(v / 1e3).toFixed(1)}k`
            : `${v}`,
      },
      axisBorder: { show: true, color: "#E5E7EB" },
    },
    legend: { show: false },
    colors: ["#34D399"],
    grid: { show: false },
    tooltip: { y: { formatter: (val) => Number(val).toLocaleString() } },
  };

  return (
    <Card className="col-span-2 border-none shadow-[1px_2px_16px_rgba(0,0,0,0.10)] bg-white rounded-[10px] max-h-[27rem] flex flex-col py-0">
      <CardContent className="p-6 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#2D2D2D] mb-2">By Type</h2>
          <DatePickerWithRange onChange={handleRangeChange} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-[300px]">
            <Loader size={28} />
          </div>
        ) : error ? (
          <div className="h-[300px] flex items-center justify-center text-sm text-red-600">
            {typeof error === "string" ? error : "Failed to load analytics."}
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <div style={{ minWidth: `${minInnerWidth}px` }}>
              <Chart
                options={chartOptions}
                series={series}
                type="bar"
                height={300}
                width="100%"
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
