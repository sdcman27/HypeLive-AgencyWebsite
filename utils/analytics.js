const n = (v) =>
  typeof v === "number" ? v : parseInt(String(v || "0"), 10) || 0;

const sortAsc = (arr, hasTime = false) =>
  [...arr].sort((a, b) => {
    const A = hasTime ? new Date(a.date.replace(" ", "T")) : new Date(a.date);
    const B = hasTime ? new Date(b.date.replace(" ", "T")) : new Date(b.date);
    return A - B;
  });

const label = (dateStr, mode) => {
  if (!dateStr) return "—";
  if (mode === "hour") return dateStr.slice(11, 16); // HH:MM
  if (mode === "year") {
    const [y, m] = dateStr.slice(0, 7).split("-");
    return `${parseInt(m, 10)}/${String(y).slice(2)}`; // M/YY
  }
  // month/week -> M/D
  const [, m, d] = dateStr.split("-");
  return `${parseInt(m, 10)}/${parseInt(d, 10)}`;
};

export function mapAnalyticsToSeries(
  analytics,
  range = { from: null, to: null },
  preferredMode = "auto"
) {
  if (!analytics) {
    return { categories: [], series: [{ name: "Livestreams", data: [] }] };
  }

  const usingRange = !!(range.from && range.to);

  const pickBlock = (mode) => {
    if (
      mode === "month" &&
      Array.isArray(analytics.month) &&
      analytics.month.length
    ) {
      return { mode: "month", block: sortAsc(analytics.month) };
    }
    if (
      mode === "week" &&
      Array.isArray(analytics.week) &&
      analytics.week.length
    ) {
      return { mode: "week", block: sortAsc(analytics.week) };
    }
    if (
      mode === "year" &&
      Array.isArray(analytics.year) &&
      analytics.year.length
    ) {
      // ✅ Allow year even if usingRange (since your API already returns year buckets)
      return { mode: "year", block: sortAsc(analytics.year) };
    }
    if (
      mode === "hour" &&
      Array.isArray(analytics.dailyByHour) &&
      analytics.dailyByHour.length
    ) {
      return { mode: "hour", block: sortAsc(analytics.dailyByHour, true) };
    }
    return null;
  };

  let picked = null;

  // 1) Honor user’s preferred mode (week, month, year, hour)
  if (
    preferredMode &&
    preferredMode !== "auto" &&
    preferredMode !== "view-all"
  ) {
    picked = pickBlock(preferredMode);
  }

  // 2) Auto fallback (view-all)
  if (!picked) {
    picked = pickBlock("month") ||
      pickBlock("week") ||
      pickBlock("year") || // ✅ Now year will actually show when available
      pickBlock("hour") || { mode: "month", block: [] };
  }

  const { mode, block } = picked;

  return {
    categories: block.map((b) => label(b.date, mode)),
    series: [{ name: "Livestreams", data: block.map((b) => n(b.totalCoins)) }],
  };
}

/** Date -> 'YYYY-MM-DD' (inclusive days) */
export function toISODate(d) {
  if (!d) return null;
  const dt = new Date(d);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const day = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
