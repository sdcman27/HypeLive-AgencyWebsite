import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

import agencyReducer from "./slices/agencySlice";
import agencyUsersReducer from "./slices/agencyUsersSlice";
import agencyRequestsReducer from "./slices/agencyRequestsSlice"; // ✅ new

// Persist config for just agency
const persistConfig = {
  key: "agency",
  storage,
  whitelist: ["agency"], // ✅ optional: persist agency state
};

// Combine reducers (only one here)
const rootReducer = combineReducers({
  agency: agencyReducer,
  agencyUsers: agencyUsersReducer,
  agencyRequests: agencyRequestsReducer,
});

// Wrap reducer with persistence
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/FLUSH",
          "persist/PAUSE",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
});

// Export persistor
export const persistor = persistStore(store);
