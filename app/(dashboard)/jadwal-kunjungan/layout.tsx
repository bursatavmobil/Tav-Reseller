import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Jadwal Kunjungan",
};

export default function KunjunganLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}