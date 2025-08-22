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

// shadcn Select
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Icons
import {
  CalendarDays,
  Calendar,
  CalendarRange,
  Clock3,
  Sparkles,
} from "lucide-react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export const IncomeChartComponent = () => {
  const dispatch = useDispatch();
  const agencyId = useSelector((s) => s.agency?.data?.agencyId);
  const {
    data: analytics,
    loading,
    error,
  } = useSelector((s) => s.dashboard?.coinsAnalytics) || {};

  // date range & preferred view
  const [range, setRange] = useState({ from: null, to: null });
  const [view, setView] = useState("view-all"); // 'auto' | 'week' | 'month' | 'year' | 'hour'
  const usingRange = !!(range.from && range.to);

  // ⛔️ Removed: the effect that forced "year" -> "month" when usingRange

  // Initial fetch — current calendar year, only when no custom range
  useEffect(() => {
    if (!agencyId || usingRange) return;
    dispatch(clearCoinsAnalytics());
    dispatch(
      fetchCoinsAnalytics({
        agencyId,
        granularity: "month",
        year: new Date().getFullYear(),
      })
    );
  }, [agencyId, usingRange, dispatch]);

  // Date range -> refetch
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

  // Build chart data
  const { categories, series } = useMemo(
    () => mapAnalyticsToSeries(analytics, range, view),
    [analytics, range, view]
  );

  // Horizontal scroll width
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
    grid: { show: false }, // no dashed background lines
    tooltip: { y: { formatter: (val) => Number(val).toLocaleString() } },
  };

  return (
    <Card className="col-span-2 border-none shadow-[1px_2px_16px_rgba(0,0,0,0.10)] bg-white rounded-[10px] max-h-[27rem] flex flex-col py-0">
      <CardContent className="p-6 flex-1 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-[#2D2D2D]">By Type</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              Livestreams
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View dropdown — design only */}
            <div className="relative z-10">
              <Select value={view} onValueChange={setView}>
                <SelectTrigger className="w-[180px] rounded-lg border border-gray-200 bg-white shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-emerald-200 data-[state=open]:shadow-md">
                  <SelectValue placeholder="View" />
                </SelectTrigger>

                {/* High z-index + nicer surface */}
                <SelectContent
                  className="z-[9999] rounded-xl border border-gray-200 bg-white/95 shadow-xl backdrop-blur-sm p-1"
                  position="popper"
                  sideOffset={8}
                >
                  <SelectItem
                    value="view-all"
                    className="rounded-md px-3 py-2 focus:bg-gray-100"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4" />
                      View all
                    </span>
                  </SelectItem>
                  <SelectItem
                    value="week"
                    className="rounded-md px-3 py-2 focus:bg-gray-100"
                  >
                    <span className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      Week
                    </span>
                  </SelectItem>
                  <SelectItem
                    value="month"
                    className="rounded-md px-3 py-2 focus:bg-gray-100"
                  >
                    <span className="flex items-center gap-2">
                      <CalendarRange className="h-4 w-4" />
                      Month
                    </span>
                  </SelectItem>
                  <SelectItem
                    value="year"
                    className="rounded-md px-3 py-2 focus:bg-gray-100"
                  >
                    <span className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Year
                    </span>
                  </SelectItem>
                  <SelectItem
                    value="hour"
                    className="rounded-md px-3 py-2 focus:bg-gray-100"
                  >
                    <span className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4" />
                      Today (by hour)
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Date range (unchanged) */}
            <DatePickerWithRange onChange={handleRangeChange} />
          </div>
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
          <div className="w-full overflow-x-auto mt-3">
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
