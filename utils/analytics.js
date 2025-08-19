// src/utils/analytics.js

// YYYY-MM-DD (local date) from Date or string
export const toISODate = (d) =>
  d ? new Date(d).toISOString().slice(0, 10) : null;

// parse "0030", "0401576", 123 → number
export const parseCoins = (v) =>
  typeof v === "number" ? v : parseInt(String(v || "0"), 10) || 0;

// sort by date ascending; supports "YYYY-MM-DD HH:mm"
export const sortByDateAsc = (arr, hasTime = false) =>
  [...arr].sort((a, b) => {
    const A = hasTime ? new Date(a.date.replace(" ", "T")) : new Date(a.date);
    const B = hasTime ? new Date(b.date.replace(" ", "T")) : new Date(b.date);
    return A - B;
  });

// labels for x-axis
export const formatLabel = (dateStr, mode) => {
  if (!dateStr) return "—";
  if (mode === "hour") return dateStr.slice(11, 16); // HH:MM
  if (mode === "year") {
    const [y, m] = dateStr.slice(0, 7).split("-");
    return `${parseInt(m, 10)}/${String(y).slice(2)}`; // M/YY
  }
  const [, m, d] = dateStr.split("-");
  return `${parseInt(m, 10)}/${parseInt(d, 10)}`; // M/D
};

// Choose the best block from API and map to { categories, series }
export const mapAnalyticsToSeries = (analytics, range) => {
  if (!analytics) {
    return { categories: [], series: [{ name: "Livestreams", data: [] }] };
  }

  const usingRange = !!(range?.from && range?.to);
  let mode = "month";
  let block =
    (Array.isArray(analytics.month) &&
      analytics.month.length &&
      sortByDateAsc(analytics.month)) ||
    (Array.isArray(analytics.week) &&
      analytics.week.length &&
      ((mode = "week"), sortByDateAsc(analytics.week))) ||
    (Array.isArray(analytics[usingRange ? "dailyByHour" : "year"]) &&
      analytics[usingRange ? "dailyByHour" : "year"].length &&
      ((mode = usingRange ? "hour" : "year"),
      sortByDateAsc(
        analytics[usingRange ? "dailyByHour" : "year"],
        usingRange
      ))) ||
    [];

  const categories = block.map((b) => formatLabel(b.date, mode));
  const series = [
    { name: "Livestreams", data: block.map((b) => parseCoins(b.totalCoins)) },
  ];

  return { categories, series };
};
