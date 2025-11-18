import type React from "react";
import { ToastProvider } from "@/components/ToastProvider";
import "./assessment-styles.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Check if the current route is an assessment page

  return <ToastProvider>{children}</ToastProvider>;
}
