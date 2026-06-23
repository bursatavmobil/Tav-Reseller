"use client"

import CardOverviewSaldo from "@/app/component/cards/CardOverviewSaldo";
import TableHistoryKomisi from "@/app/component/tables/TableHistoryKomisi";
import TableHistorySaldo from "@/app/component/tables/TableHistorySaldo";
import { useState } from "react";

export default function SaldoPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value).replace(/\s/g, '');
    };


    return (
        <section className="flex flex-col gap-4 items-center justify-center">
            <CardOverviewSaldo formatRupiah={formatRupiah} />
            <TableHistorySaldo />
            <TableHistoryKomisi />
        </section>
    )
}