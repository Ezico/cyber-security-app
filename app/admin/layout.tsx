import { Bricolage_Grotesque } from "next/font/google";
import AdminShell from "@/components/dashboard/AdminShell";
import "@/styles/dashboard.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-dash-display",
  display: "swap",
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={display.variable}>
      <AdminShell>{children}</AdminShell>
    </div>
  );
}
