import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData, postData, deleteData } from "@/api/apiConfig";

// GET toggles
export const fetchUserToggles = createAsyncThunk(
  "userToggles/fetchUserToggles",
  async ({ agencyId, userId }, { rejectWithValue }) => {
    try {
      const res = await getData(`/agency/${agencyId}/users/${userId}/toggles`);
      return res?.data ?? res ?? {};
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to load user toggles"
      );
    }
  }
);

// POST sponsorship (enable)
export const addSponsorship = createAsyncThunk(
  "userToggles/addSponsorship",
  async ({ agencyId, userId }, { rejectWithValue }) => {
    try {
      const res = await postData(
        `/agency/${agencyId}/users/${userId}/sponsorship`,
        {}
      );
      return res; // { message, state: {...} }
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to add sponsorship"
      );
    }
  }
);

// DELETE sponsorship (disable)
export const removeSponsorship = createAsyncThunk(
  "userToggles/removeSponsorship",
  async ({ agencyId, userId }, { rejectWithValue }) => {
    try {
      const res = await deleteData(
        `/agency/${agencyId}/users/${userId}/sponsorship`
      );
      return res;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to remove sponsorship"
      );
    }
  }
);

// ✅ POST payout method (fixed | commission) → /agency/user/:userId/payout-method
export const setPayoutMethod = createAsyncThunk(
  "userToggles/setPayoutMethod",
  async ({ userId, method }, { rejectWithValue }) => {
    try {
      // method: "fixed" | "commission"
      const res = await postData(`/agency/users/${userId}/payout-method`, {
        method,
      });
      return res; // { message, state: {...} }
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to update payout method"
      );
    }
  }
);

const userTogglesSlice = createSlice({
  name: "userToggles",
  initialState: {
    data: null, // toggles object { state: { isSponsored, withdrawalMethod, ... } }
    loading: false, // GET
    error: null,
    mutating: false, // POST/DELETE (sponsorship)
    mutateError: null,
    payoutMutating: false, // POST payout method
    payoutError: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // ---- GET ----
    builder
      .addCase(fetchUserToggles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserToggles.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUserToggles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.data = null;
      });

    // ---- Sponsorship ----
    builder
      .addCase(addSponsorship.pending, (state) => {
        state.mutating = true;
        state.mutateError = null;
      })
      .addCase(addSponsorship.fulfilled, (state, action) => {
        state.mutating = false;
        state.data = action.payload || state.data;
      })
      .addCase(addSponsorship.rejected, (state, action) => {
        state.mutating = false;
        state.mutateError = action.payload;
      })
      .addCase(removeSponsorship.pending, (state) => {
        state.mutating = true;
        state.mutateError = null;
      })
      .addCase(removeSponsorship.fulfilled, (state, action) => {
        state.mutating = false;
        state.data = action.payload || state.data;
      })
      .addCase(removeSponsorship.rejected, (state, action) => {
        state.mutating = false;
        state.mutateError = action.payload;
      });

    // ---- Payout method ----
    builder
      .addCase(setPayoutMethod.pending, (state) => {
        state.payoutMutating = true;
        state.payoutError = null;
      })
      .addCase(setPayoutMethod.fulfilled, (state, action) => {
        state.payoutMutating = false;
        // Trust server as source of truth
        state.data = action.payload || state.data;
      })
      .addCase(setPayoutMethod.rejected, (state, action) => {
        state.payoutMutating = false;
        state.payoutError = action.payload;
      });
  },
});

export default userTogglesSlice.reducer;
