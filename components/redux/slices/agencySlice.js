import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData } from "@/api/apiConfig";

// Async thunk to fetch agency data
export const fetchAgency = createAsyncThunk(
  "agency/fetchAgency",
  async (_, { rejectWithValue }) => {
    try {
      const agency = await getData("/agency/me");
      return agency;
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to load agency");
    }
  }
);

const agencySlice = createSlice({
  name: "agency",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearAgency: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAgency.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAgency.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAgency.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearAgency } = agencySlice.actions;
export default agencySlice.reducer;
