'use client'

import CardViewStockMobil from "@/app/component/cards/CardViewStockMobil";
import HeaderStockMobil from "@/app/component/headers/HeaderPageStockMobil";
import PaginateBar from "@/app/component/paginations/PaginateBar";
import TableStockMobil from "@/app/component/tables/TableStockMobil";
import { stockMobilServices } from "@/app/data/services/stockmobil.service";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

const FilterWrapper = {
    filter: [
        { id: 1, name: "Semua" },
        { id: 2, name: "Tersedia" },
        { id: 3, name: "Terpesan" }
    ]
};

export default function StockMobilPage() {
    const [activeFilter, setActiveFilter] = useState<number | null>(1);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");
    const [viewMode, setViewMode] = useState<"list" | "card">("list");

    const [currentPage, setCurrentPage] = useState<number>(1);

    const itemsPerPage = 10;

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery);
            setCurrentPage(1);
        }, 400);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    let statusFilterParam = "";
    if (activeFilter === 2) statusFilterParam = "AVAILABLE";
    if (activeFilter === 3) statusFilterParam = "BOOKING";

    const { data, isLoading, isError } = useQuery({
        queryKey: ['stockMobil', currentPage, itemsPerPage, debouncedSearch, statusFilterParam],
        queryFn: () => stockMobilServices.getAllStock(currentPage, itemsPerPage, debouncedSearch, statusFilterParam),
    });

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const cars = data?.result ?? [];
    const totalItems = data?.total_data ?? 0;
    const totalPages = data?.last_page ?? 1;

    const indexOfFirstItem = (currentPage - 1) * itemsPerPage;

    return (
        <div className="min-w-full flex flex-col gap-5 pb-10">
            <HeaderStockMobil
                WrapItem={FilterWrapper}
                activeFilter={activeFilter}
                setActiveFilter={(id: number | null) => {
                    setActiveFilter(id);
                }}
                searchQuery={searchQuery}
                setSearchQuery={(query: string) => {
                    setSearchQuery(query);
                    setCurrentPage(1);
                }}
                viewMode={viewMode}
                setViewMode={setViewMode}
                totalItems={totalItems}
                allCount={totalItems}
            />

            {isLoading ? (
                <div className="w-full py-20 flex flex-col items-center justify-center text-slate-400 gap-2 font-medium text-sm">
                    <Loader2 className="w-6 h-6 animate-spin text-red-600" />
                    Memuat data stock mobil...
                </div>
            ) : isError ? (
                <div className="w-full py-16 text-center text-red-500 font-medium text-sm">
                    Gagal mengambil data dari server. Silakan coba lagi nanti.
                </div>
            ) : viewMode === "list" ? (
                <TableStockMobil
                    cars={cars}
                    indexOfFirstItem={indexOfFirstItem}
                    formatRupiah={formatRupiah}
                />
            ) : (
                <CardViewStockMobil
                    cars={cars}
                    formatRupiah={formatRupiah}
                />
            )}

            {!isLoading && !isError && totalPages > 1 && (
                <PaginateBar
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            )}
        </div>
    );
}