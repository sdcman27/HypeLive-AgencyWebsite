import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData } from "@/api/apiConfig";

// ✅ Dashboard brief (paginated) — DO NOT store page/limit in Redux
export const fetchDashboardBrief = createAsyncThunk(
  "dashboard/fetchDashboardBrief",
  async ({ agencyId, page = 1, limit = 8 }, { rejectWithValue }) => {
    try {
      const res = await getData(
        `/agency/${agencyId}/users/brief?page=${page}&limit=${limit}`
      );
      return res?.data ?? res ?? null;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to load dashboard brief"
      );
    }
  }
);

// ✅ GET /agency/:agencyId/coins-analytics?granularity=month&...
export const fetchCoinsAnalytics = createAsyncThunk(
  "dashboard/fetchCoinsAnalytics",
  async (
    { agencyId, granularity = "month", year, from, to, end, months },
    { rejectWithValue }
  ) => {
    try {
      const params = new URLSearchParams();
      if (granularity) params.set("granularity", granularity);
      if (year != null) params.set("year", String(year)); // Calendar Year
      if (from) params.set("from", from); // Custom range
      if (to) params.set("to", to);
      if (end) params.set("end", end); // Rolling window
      if (months != null) params.set("months", String(months));

      const url = `/agency/${agencyId}/coins-analytics?${params.toString()}`;
      const res = await getData(url);
      return res?.data ?? res ?? null;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to load coins analytics"
      );
    }
  }
);

// ✅ NEW: GET /agency/upcoming (no params)
export const fetchUpcoming = createAsyncThunk(
  "dashboard/fetchUpcoming",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getData(`/agency/upcoming`);
      return res?.data ?? res ?? null;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to load upcoming data"
      );
    }
  }
);

// ✅ NEW: GET /agency/online (no params)
export const fetchOnline = createAsyncThunk(
  "dashboard/fetchOnline",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getData(`/agency/online`);
      return res;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to load online data"
      );
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    data: null, // brief
    loading: false,
    error: null,

    coinsAnalytics: {
      data: null,
      loading: false,
      error: null,
    },

    // ✅ upcoming state
    upcoming: {
      data: null,
      loading: false,
      error: null,
    },
    online: { data: null, loading: false, error: null },
  },
  reducers: {
    clearDashboard: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
    clearCoinsAnalytics: (state) => {
      state.coinsAnalytics.data = null;
      state.coinsAnalytics.loading = false;
      state.coinsAnalytics.error = null;
    },
    // ✅ clear upcoming
    clearUpcoming: (state) => {
      state.upcoming.data = null;
      state.upcoming.loading = false;
      state.upcoming.error = null;
    },
  },
  extraReducers: (builder) => {
    // ---- Brief ----
    builder
      .addCase(fetchDashboardBrief.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardBrief.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDashboardBrief.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.data = null;
      });

    // ---- Coins Analytics ----
    builder
      .addCase(fetchCoinsAnalytics.pending, (state) => {
        state.coinsAnalytics.loading = true;
        state.coinsAnalytics.error = null;
      })
      .addCase(fetchCoinsAnalytics.fulfilled, (state, action) => {
        state.coinsAnalytics.loading = false;
        state.coinsAnalytics.data = action.payload;
      })
      .addCase(fetchCoinsAnalytics.rejected, (state, action) => {
        state.coinsAnalytics.loading = false;
        state.coinsAnalytics.error = action.payload;
        state.coinsAnalytics.data = null;
      });

    // ---- Upcoming ----
    builder
      .addCase(fetchUpcoming.pending, (state) => {
        state.upcoming.loading = true;
        state.upcoming.error = null;
      })
      .addCase(fetchUpcoming.fulfilled, (state, action) => {
        state.upcoming.loading = false;
        state.upcoming.data = action.payload;
      })
      .addCase(fetchUpcoming.rejected, (state, action) => {
        state.upcoming.loading = false;
        state.upcoming.error = action.payload;
        state.upcoming.data = null;
      });
    // ✅ ---- Online ----
    builder
      .addCase(fetchOnline.pending, (s) => {
        s.online.loading = true;
        s.online.error = null;
      })
      .addCase(fetchOnline.fulfilled, (s, a) => {
        s.online.loading = false;
        s.online.data = a.payload;
      })
      .addCase(fetchOnline.rejected, (s, a) => {
        s.online.loading = false;
        s.online.error = a.payload;
        s.online.data = null;
      });
  },
});

export const { clearDashboard, clearCoinsAnalytics, clearUpcoming } =
  dashboardSlice.actions;
export default dashboardSlice.reducer;
