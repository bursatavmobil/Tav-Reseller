import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}