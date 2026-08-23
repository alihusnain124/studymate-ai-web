"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { bootstrapAuth } from "@/features/auth/thunk";
import { SplashScreen } from "@/components/splash-screen";

function AuthBootstrap() {
  useEffect(() => {
    store.dispatch(bootstrapAuth());
  }, []);
  return null;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthBootstrap />
      <SplashScreen />
      {children}
    </Provider>
  );
}
