// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { getData, postData } from "@/api/apiConfig";

// // List: GET /agency/agency-request/?page=&limit=
// export const fetchAgencyRequests = createAsyncThunk(
//   "agencyRequests/fetch",
//   async ({ page = 1, limit = 20 }, { rejectWithValue }) => {
//     try {
//       const res = await getData(
//         `/agency/agency-request/?page=${page}&limit=${limit}`
//       );
//       return res;
//     } catch (error) {
//       return rejectWithValue(
//         error?.response?.data || "Failed to fetch agency requests"
//       );
//     }
//   }
// );

// // Single: GET /agency/agency-request/:requestId
// export const fetchAgencyRequestById = createAsyncThunk(
//   "agencyRequests/fetchById",
//   async (requestId, { rejectWithValue }) => {
//     try {
//       const res = await getData(`/agency/agency-request/${requestId}`);
//       return res;
//     } catch (error) {
//       return rejectWithValue(
//         error?.response?.data || "Failed to fetch agency request"
//       );
//     }
//   }
// );

// // Accept: POST /agency/agency-request/:requestId/accept
// export const acceptAgencyRequest = createAsyncThunk(
//   "agencyRequests/accept",
//   async (requestId, { rejectWithValue }) => {
//     try {
//       const res = await postData(`/agency/agency-request/${requestId}/accept`);
//       return { requestId, data: res };
//     } catch (error) {
//       return rejectWithValue(
//         error?.response?.data || "Failed to accept agency request"
//       );
//     }
//   }
// );

// const initialListState = { pendingRequests: [], total: 0 };
// const initialDetailState = { data: null, loading: false, error: null };
// const initialActionState = { loading: false, success: false, error: null };

// const agencyRequestsSlice = createSlice({
//   name: "agencyRequests",
//   initialState: {
//     requests: initialListState,
//     loading: false,
//     error: null,
//     userDetail: initialDetailState,
//     acceptAction: initialActionState,
//   },
//   reducers: {
//     clearAgencyRequests: (state) => {
//       state.requests = initialListState;
//       state.loading = false;
//       state.error = null;
//     },
//     clearUserDetail: (state) => {
//       state.userDetail = initialDetailState;
//     },
//     clearAcceptAction: (state) => {
//       state.acceptAction = initialActionState;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // ===== List =====
//       .addCase(fetchAgencyRequests.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchAgencyRequests.fulfilled, (state, action) => {
//         state.loading = false;
//         const payload = action.payload || {};
//         const pendingRequests =
//           payload.pendingRequests ?? payload.requests ?? [];
//         const total = payload.total ?? 0;
//         state.requests = { pendingRequests, total };
//       })
//       .addCase(fetchAgencyRequests.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // ===== Single =====
//       .addCase(fetchAgencyRequestById.pending, (state) => {
//         state.userDetail.loading = true;
//         state.userDetail.error = null;
//       })
//       .addCase(fetchAgencyRequestById.fulfilled, (state, action) => {
//         state.userDetail.loading = false;
//         state.userDetail.data = action.payload || null;
//       })
//       .addCase(fetchAgencyRequestById.rejected, (state, action) => {
//         state.userDetail.loading = false;
//         state.userDetail.error = action.payload;
//       })

//       // ===== Accept =====
//       .addCase(acceptAgencyRequest.pending, (state) => {
//         state.acceptAction.loading = true;
//         state.acceptAction.success = false;
//         state.acceptAction.error = null;
//       })
//       .addCase(acceptAgencyRequest.fulfilled, (state) => {
//         state.acceptAction.loading = false;
//         state.acceptAction.success = true;
//       })
//       .addCase(acceptAgencyRequest.rejected, (state, action) => {
//         state.acceptAction.loading = false;
//         state.acceptAction.error = action.payload;
//       });
//   },
// });

// export const { clearAgencyRequests, clearUserDetail, clearAcceptAction } =
//   agencyRequestsSlice.actions;
// export default agencyRequestsSlice.reducer;

// src/components/redux/slices/agencyRequestsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData, postData } from "@/api/apiConfig";

// list
export const fetchAgencyRequests = createAsyncThunk(
  "agencyRequests/fetch",
  async ({ page = 1, limit = 20 }, { rejectWithValue }) => {
    try {
      return await getData(
        `/agency/agency-request/?page=${page}&limit=${limit}`
      );
    } catch (e) {
      return rejectWithValue(
        e?.response?.data || "Failed to fetch agency requests"
      );
    }
  }
);

// single
export const fetchAgencyRequestById = createAsyncThunk(
  "agencyRequests/fetchById",
  async (requestId, { rejectWithValue }) => {
    try {
      return await getData(`/agency/agency-request/${requestId}`);
    } catch (e) {
      return rejectWithValue(
        e?.response?.data || "Failed to fetch agency request"
      );
    }
  }
);

// accept
export const acceptAgencyRequest = createAsyncThunk(
  "agencyRequests/accept",
  async (requestId, { rejectWithValue }) => {
    try {
      const res = await postData(`/agency/agency-request/${requestId}/accept`);
      return { requestId, data: res };
    } catch (e) {
      return rejectWithValue(
        e?.response?.data || "Failed to accept agency request"
      );
    }
  }
);

// deny
export const denyAgencyRequest = createAsyncThunk(
  "agencyRequests/deny",
  async (requestId, { rejectWithValue }) => {
    try {
      const res = await postData(`/agency/agency-request/${requestId}/deny`);
      return { requestId, data: res };
    } catch (e) {
      return rejectWithValue(
        e?.response?.data || "Failed to deny agency request"
      );
    }
  }
);

const initialList = { pendingRequests: [], total: 0 };
const initialDetail = { data: null, loading: false, error: null };
const actionState = { loading: false, success: false, error: null };

const agencyRequestsSlice = createSlice({
  name: "agencyRequests",
  initialState: {
    requests: initialList,
    loading: false,
    error: null,
    userDetail: initialDetail,
    acceptAction: actionState,
    denyAction: actionState,
  },
  reducers: {
    clearAgencyRequests: (s) => {
      s.requests = initialList;
      s.loading = false;
      s.error = null;
    },
    clearUserDetail: (s) => {
      s.userDetail = initialDetail;
    },
    clearAcceptAction: (s) => {
      s.acceptAction = actionState;
    },
    clearDenyAction: (s) => {
      s.denyAction = actionState;
    },
  },
  extraReducers: (b) => {
    // list
    b.addCase(fetchAgencyRequests.pending, (s) => {
      s.loading = true;
      s.error = null;
    })
      .addCase(fetchAgencyRequests.fulfilled, (s, a) => {
        s.loading = false;
        const p = a.payload || {};
        s.requests = {
          pendingRequests: p.pendingRequests ?? p.requests ?? [],
          total: p.total ?? 0,
        };
      })
      .addCase(fetchAgencyRequests.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });

    // single
    b.addCase(fetchAgencyRequestById.pending, (s) => {
      s.userDetail.loading = true;
      s.userDetail.error = null;
    })
      .addCase(fetchAgencyRequestById.fulfilled, (s, a) => {
        s.userDetail.loading = false;
        s.userDetail.data = a.payload || null;
      })
      .addCase(fetchAgencyRequestById.rejected, (s, a) => {
        s.userDetail.loading = false;
        s.userDetail.error = a.payload;
      });

    // accept
    b.addCase(acceptAgencyRequest.pending, (s) => {
      s.acceptAction = { loading: true, success: false, error: null };
    })
      .addCase(acceptAgencyRequest.fulfilled, (s, a) => {
        s.acceptAction = { loading: false, success: true, error: null };
      })
      .addCase(acceptAgencyRequest.rejected, (s, a) => {
        s.acceptAction = { loading: false, success: false, error: a.payload };
      });

    // deny
    b.addCase(denyAgencyRequest.pending, (s) => {
      s.denyAction = { loading: true, success: false, error: null };
    })
      .addCase(denyAgencyRequest.fulfilled, (s, a) => {
        s.denyAction = { loading: false, success: true, error: null };
      })
      .addCase(denyAgencyRequest.rejected, (s, a) => {
        s.denyAction = { loading: false, success: false, error: a.payload };
      });
  },
});

export const {
  clearAgencyRequests,
  clearUserDetail,
  clearAcceptAction,
  clearDenyAction,
} = agencyRequestsSlice.actions;
export default agencyRequestsSlice.reducer;
