import "./styles.css";
import React from "react";
import { TRPCReactProvider } from "@/trpc/client";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <TRPCReactProvider>{children}</TRPCReactProvider>;
}
