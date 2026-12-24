"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type SupportCredentials = {
  reference: string;
  token: string;
};

type SupportSessionContextValue = {
  credentials: SupportCredentials | null;
  setCredentials: (credentials: SupportCredentials | null) => void;
};

const SupportSessionContext = createContext<SupportSessionContextValue | undefined>(undefined);

export function SupportSessionProvider({ children }: { children: ReactNode }) {
  const [credentials, setCredentials] = useState<SupportCredentials | null>(null);

  return (
    <SupportSessionContext.Provider value={{ credentials, setCredentials }}>
      {children}
    </SupportSessionContext.Provider>
  );
}

export function useSupportSession() {
  const context = useContext(SupportSessionContext);
  if (!context) throw new Error("useSupportSession must be used within SupportSessionProvider");
  return context;
}
