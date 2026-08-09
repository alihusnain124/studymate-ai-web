import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/slice";
import catalogReducer from "@/features/catalog/slice";
import applicationsReducer from "@/features/applications/slice";
import consultantsReducer from "@/features/consultants/slice";
import invitationsReducer from "@/features/invitations/slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    catalog: catalogReducer,
    applications: applicationsReducer,
    consultants: consultantsReducer,
    invitations: invitationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
