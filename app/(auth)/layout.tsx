import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
    title: "Sign In Reseller",
};


export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <section className="w-full">
            {children}
        </section>
    )
}