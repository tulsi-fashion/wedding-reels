"use client";

import { createContext, useContext, useMemo, useState } from "react";

type EnquiryContextValue = { days: string; setDays: (days: string) => void };

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/** Holds the chosen package, shared by the package cards and the form. */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [days, setDays] = useState("");
  const value = useMemo(() => ({ days, setDays }), [days]);
  return <EnquiryContext value={value}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used in EnquiryProvider");
  return value;
}
