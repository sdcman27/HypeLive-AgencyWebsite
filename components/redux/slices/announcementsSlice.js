import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getData, postData, deleteData } from "@/api/apiConfig";

// GET /bulletin/agency/announcements
export const listAnnouncements = createAsyncThunk(
  "announcements/list",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getData(`/bulletin/agency/announcements`);
      // Expecting { announcements: [...] }
      return res?.announcements ?? res ?? [];
    } catch (e) {
      return rejectWithValue(e?.response?.data || "Failed to load announcements");
    }
  }
);

// GET /bulletin/agency/announcements/:id (marks read)
export const getAnnouncementById = createAsyncThunk(
  "announcements/getById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await getData(`/bulletin/agency/announcements/${id}`);
      return res?.announcement ?? res ?? null;
    } catch (e) {
      return rejectWithValue(e?.response?.data || "Failed to load announcement");
    }
  }
);

// POST /bulletin/agency/announcements
export const createAnnouncement = createAsyncThunk(
  "announcements/create",
  async ({ title, description, expiresAt, ttlDays }, { rejectWithValue }) => {
    try {
      const body = { title, description };
      if (expiresAt) body.expiresAt = expiresAt;
      if (ttlDays != null) body.ttlDays = ttlDays;
      const res = await postData(`/bulletin/agency/announcements`, body);
      return res; // assume created announcement object
    } catch (e) {
      return rejectWithValue(e?.response?.data || "Failed to create announcement");
    }
  }
);

// DELETE /bulletin/agency/announcements/:id
export const deleteAnnouncement = createAsyncThunk(
  "announcements/delete",
  async (id, { rejectWithValue }) => {
    try {
      const res = await deleteData(`/bulletin/agency/announcements/${id}`);
      return { id, result: res };
    } catch (e) {
      return rejectWithValue(e?.response?.data || "Failed to delete announcement");
    }
  }
);

const announcementsSlice = createSlice({
  name: "announcements",
  initialState: {
    list: { items: [], loading: false, error: null },
    detail: { item: null, loading: false, error: null },
    creating: false,
    createError: null,
    deleting: false,
    deleteError: null,
    draft: null, // For new announcement being created
  },
  reducers: {
    createDraft: (state) => {
      const draftId = `draft_${Date.now()}`;
      state.draft = {
        id: draftId,
        title: '',
        description: '',
        ttlDays: 10,
        isDraft: true,
        createdAt: new Date().toISOString(),
      };
      // Add draft to items list at the beginning
      state.list.items = [state.draft, ...state.list.items];
    },
    updateDraftTitle: (state, action) => {
      if (state.draft) {
        state.draft.title = action.payload;
        // Update in items list too
        const index = state.list.items.findIndex(item => item.id === state.draft.id);
        if (index !== -1) {
          state.list.items[index].title = action.payload;
        }
      }
    },
    updateDraftDescription: (state, action) => {
      if (state.draft) {
        state.draft.description = action.payload;
      }
    },
    updateDraftTTL: (state, action) => {
      if (state.draft) {
        state.draft.ttlDays = action.payload;
      }
    },
    clearDraft: (state) => {
      if (!state.draft) return;
      
      // Remove draft from items list
      state.list.items = state.list.items.filter(item => item.id !== state.draft.id);
      state.draft = null;
    },
  },
  extraReducers: (builder) => {
    // List announcements
    builder
      .addCase(listAnnouncements.pending, (state) => {
        state.list.loading = true;
        state.list.error = null;
      })
      .addCase(listAnnouncements.fulfilled, (state, action) => {
        state.list.loading = false;
        state.list.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(listAnnouncements.rejected, (state, action) => {
        state.list.loading = false;
        state.list.error = action.payload;
      });

    // Get announcement by ID
    builder
      .addCase(getAnnouncementById.pending, (state) => {
        state.detail.loading = true;
        state.detail.error = null;
      })
      .addCase(getAnnouncementById.fulfilled, (state, action) => {
        state.detail.loading = false;
        state.detail.item = action.payload;
        
        // Update list isRead flag optimistically if IDs match
        const announcementId = action.payload?.id;
        if (announcementId) {
          state.list.items = state.list.items.map((item) =>
            item.id === announcementId ? { ...item, isRead: true } : item
          );
        }
      })
      .addCase(getAnnouncementById.rejected, (state, action) => {
        state.detail.loading = false;
        state.detail.error = action.payload;
        state.detail.item = null;
      });

    // Create announcement
    builder
      .addCase(createAnnouncement.pending, (state) => {
        state.creating = true;
        state.createError = null;
      })
      .addCase(createAnnouncement.fulfilled, (state, action) => {
        state.creating = false;
        const createdAnnouncement = action.payload;
        
        if (createdAnnouncement) {
          if (state.draft) {
            // Replace draft with created announcement
            state.list.items = state.list.items.map(item => 
              item.id === state.draft.id ? createdAnnouncement : item
            );
            state.draft = null;
            state.detail.item = createdAnnouncement; // Set as current selection
          } else {
            // Add to beginning of list
            state.list.items = [createdAnnouncement, ...state.list.items];
          }
        }
      })
      .addCase(createAnnouncement.rejected, (state, action) => {
        state.creating = false;
        state.createError = action.payload;
      });

    // Delete announcement
    builder
      .addCase(deleteAnnouncement.pending, (state) => {
        state.deleting = true;
        state.deleteError = null;
      })
      .addCase(deleteAnnouncement.fulfilled, (state, action) => {
        state.deleting = false;
        const deletedId = action.payload?.id;
        
        if (deletedId) {
          // Remove from list
          state.list.items = state.list.items.filter((item) => item.id !== deletedId);
          
          // Clear detail if it's the deleted item
          if (state.detail.item?.id === deletedId) {
            state.detail.item = null;
          }
        }
      })
      .addCase(deleteAnnouncement.rejected, (state, action) => {
        state.deleting = false;
        state.deleteError = action.payload;
      });
  },
});

export const { createDraft, updateDraftTitle, updateDraftDescription, updateDraftTTL, clearDraft } = announcementsSlice.actions;
export default announcementsSlice.reducer;

