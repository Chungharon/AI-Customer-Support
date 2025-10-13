import React from "react";
import { TRPCReactProvider } from "@/trpc/client";

export default function SeniorsLayout({ children }: { children: React.ReactNode }) {
  return <TRPCReactProvider>{children}</TRPCReactProvider>;
}
