import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Saldo",
};

export default function SaldoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}