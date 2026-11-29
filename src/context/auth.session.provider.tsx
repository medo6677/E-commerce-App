"use client";
import { SessionProvider } from "next-auth/react";
import React from "react";

export default function AuthSessionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Share authentication session
  return <SessionProvider>{children}</SessionProvider>;
}
