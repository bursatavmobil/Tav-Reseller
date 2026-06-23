import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Stock Mobil",
};

export default function StockMobilLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}