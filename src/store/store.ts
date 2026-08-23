import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/slice";
import catalogReducer from "@/features/catalog/slice";
import applicationsReducer from "@/features/applications/slice";
import documentsReducer from "@/features/documents/slice";
import chatReducer from "@/features/chat/slice";
import messagesReducer from "@/features/messages/slice";
import consultantsReducer from "@/features/consultants/slice";
import invitationsReducer from "@/features/invitations/slice";
import { logoutUser } from "@/features/auth/thunk";

const appReducer = combineReducers({
  auth: authReducer,
  catalog: catalogReducer,
  applications: applicationsReducer,
  documents: documentsReducer,
  chat: chatReducer,
  messages: messagesReducer,
  consultants: consultantsReducer,
  invitations: invitationsReducer,
});

type AppState = ReturnType<typeof appReducer>;
function rootReducer(
  state: AppState | undefined,
  action: Parameters<typeof appReducer>[1],
) {
  if (action.type === logoutUser.fulfilled.type) {
    state = state ? ({ auth: state.auth } as AppState) : undefined;
  }
  return appReducer(state, action);
}

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
