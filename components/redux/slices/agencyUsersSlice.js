import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData, postData } from "@/api/apiConfig";

// ✅ Fetch agency users
export const fetchAgencyUsers = createAsyncThunk(
  "agencyUsers/fetch",
  async ({ agencyId, page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await getData(
        `/agency/${agencyId}/users?page=${page}&limit=${limit}`
      );
      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data || "Failed to fetch users");
    }
  }
);

// ✅ Fetch a specific user detail
export const fetchAgencyUserDetail = createAsyncThunk(
  "agencyUsers/fetchDetail",
  async ({ agencyId, targetUserId }, { rejectWithValue }) => {
    try {
      const response = await getData(
        `/agency/${agencyId}/user-details/${targetUserId}`
      );
      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to fetch user detail"
      );
    }
  }
);

// ✅ Fetch member revenue
export const fetchMemberRevenue = createAsyncThunk(
  "agencyUsers/fetchMemberRevenue",
  async ({ memberId, days = 365, groupBy = "month" }, { rejectWithValue }) => {
    try {
      const response = await getData(
        `/agency/members/${memberId}/revenue?days=${days}&groupBy=${groupBy}`
      );
      return response;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data || "Failed to fetch member revenue"
      );
    }
  }
);

// ✅ Update payout method
export const updateUserPayoutMethod = createAsyncThunk(
  "agencyUsers/updatePayoutMethod",
  async ({ userId, method }, { rejectWithValue }) => {
    try {
      const response = await postData(`/agency/users/${userId}/payout-method`, {
        method,
      });
      return { userId, method, data: response };
    } catch (error) {
      return rejectWithValue(
        error?.response || "Failed to update payout method"
      );
    }
  }
);

// ✅ End live stream
export const endUserLiveStream = createAsyncThunk(
  "agencyUsers/endLiveStream",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const response = await postData(`/agency/user/${userId}/end`);
      return { userId, data: response };
    } catch (error) {
      return rejectWithValue(error?.response || "Failed to end stream");
    }
  }
);

// ✅ Remove user from agency
export const removeUserFromAgency = createAsyncThunk(
  "agencyUsers/removeUser",
  async ({ agencyId, userId }, { rejectWithValue }) => {
    try {
      const response = await postData(
        `/agency/${agencyId}/users/${userId}/remove`
      );
      return { userId, data: response };
    } catch (error) {
      return rejectWithValue(error?.response || "Failed to remove user");
    }
  }
);

const agencyUsersSlice = createSlice({
  name: "agencyUsers",
  initialState: {
    users: { users: [], total: 0 },
    userDetail: null,
    memberRevenue: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearAgencyUsers: (state) => {
      state.users = { users: [], total: 0 };
      state.loading = false;
      state.error = null;
    },
    clearAgencyUserDetail: (state) => {
      state.userDetail = null;
    },
    clearMemberRevenue: (state) => {
      state.memberRevenue = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAgencyUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAgencyUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchAgencyUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchAgencyUserDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.userDetail = null;
      })
      .addCase(fetchAgencyUserDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.userDetail = action.payload;
      })
      .addCase(fetchAgencyUserDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.userDetail = null;
      })

      .addCase(fetchMemberRevenue.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.memberRevenue = null;
      })
      .addCase(fetchMemberRevenue.fulfilled, (state, action) => {
        state.loading = false;
        state.memberRevenue = action.payload;
      })
      .addCase(fetchMemberRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.memberRevenue = null;
      });
  },
});

export const { clearAgencyUsers, clearAgencyUserDetail, clearMemberRevenue } =
  agencyUsersSlice.actions;

export default agencyUsersSlice.reducer;
