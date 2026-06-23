'use client'

import { saldoServices } from "@/app/data/services/saldo.service";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useMemo } from "react";

interface MonthlySummary {
    bulan: string;
    unit: number;
    pendapatan: number;
    penarikan: number;
    saldo: number;
}

export default function CardRekapBulanan() {
    // Fetch Riwayat Komisi & Penarikan
    const { data: komisiResponse, isLoading: isLoadingKomisi } = useQuery({
        queryKey: ['saldo', 'riwayat-komisi', 'rekap-bulanan'],
        queryFn: () => saldoServices.getRiwayatKomisi(1, 50),
    });

    const { data: penarikanResponse, isLoading: isLoadingPenarikan } = useQuery({
        queryKey: ['saldo', 'penarikan-history', 'rekap-bulanan'],
        queryFn: () => saldoServices.getPenarikanHistory(1, 50),
    });

    const rekapData: MonthlySummary[] = useMemo(() => {
        const fallbackList: MonthlySummary[] = [
            { bulan: "Juni 2026", unit: 0, pendapatan: 0, penarikan: 0, saldo: 0 }
        ];

        if (!komisiResponse?.data?.result) return fallbackList;

        const summaryMap: Record<string, MonthlySummary> = {};

        const formatMonthYear = (dateStr?: string) => {
            if (!dateStr) return "Juni 2026";
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return "Juni 2026";
            return date.toLocaleDateString("id-ID", { month: "short", year: "numeric" }); // Diubah ke short agar pas di kolom kecil
        };

        komisiResponse.data.result.forEach((item) => {
            const bln = formatMonthYear(item.updated_at);
            if (!summaryMap[bln]) {
                summaryMap[bln] = { bulan: bln, unit: 0, pendapatan: 0, penarikan: 0, saldo: 0 };
            }
            summaryMap[bln].pendapatan += item.nominal;
            if (item.status === 'success') {
                summaryMap[bln].unit += 1;
            }
        });

        if (penarikanResponse?.data?.result) {
            penarikanResponse.data.result.forEach((item) => {
                const bln = formatMonthYear(item.updated_at);
                if (summaryMap[bln]) {
                    summaryMap[bln].penarikan += item.nominal;
                }
            });
        }

        Object.keys(summaryMap).forEach((key) => {
            summaryMap[key].saldo = summaryMap[key].pendapatan - summaryMap[key].penarikan;
        });

        const finalResult = Object.values(summaryMap);
        return finalResult.length > 0 ? finalResult.slice(0, 3) : fallbackList;
    }, [komisiResponse, penarikanResponse]);

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value).replace(/\s/g, '');
    };

    if (isLoadingKomisi || isLoadingPenarikan) {
        return (
            <div className="w-full bg-white border border-black/10 rounded-xl p-6 flex flex-col items-center justify-center min-h-[340px]">
                <Loader2 className="w-5 h-5 animate-spin text-red-600" />
                <span className="text-xs text-slate-400 mt-2">Menyinkronkan rekap saldo...</span>
            </div>
        );
    }

    return (
        <div className="w-full bg-white border border-black/10 rounded-xl p-4 flex flex-col gap-3 h-auto">
            {/* HEADER CARD */}
            <div className="flex flex-row items-center justify-between border-b border-slate-100 pb-2">
                <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
                    Rekap Bulanan
                </h3>
                <div className="text-[10px] font-semibold cursor-pointer text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    Lihat Detail
                </div>
            </div>

            {/* TABLE CONTAINER */}
            <div className="w-full flex flex-col gap-2 flex-1 justify-between overflow-hidden">
                {/* HEADERS KOLOM */}
                <div className="grid grid-cols-5 gap-1 px-1.5 text-[10px] font-semibold text-slate-400 uppercase">
                    <div>Bulan</div>
                    <div className="text-center">Unit</div>
                    <div className="text-right">In</div>
                    <div className="text-right">Out</div>
                    <div className="text-right">Saldo</div>
                </div>

                {/* ITEM ROWS */}
                <div className="flex flex-col gap-2 flex-1 justify-center">
                    {rekapData.map((item, index) => (
                        <div
                            key={index}
                            className="grid grid-cols-5 gap-1 items-center bg-slate-50/50 border border-slate-100 rounded-lg p-2 text-[11px] font-medium text-gray-900"
                        >
                            <div className="text-slate-600 font-medium truncate">{item.bulan}</div>
                            <div className="text-center text-slate-600 bg-slate-100 py-0.5 px-1 rounded mx-auto min-w-[24px] text-[10px]">
                                {item.unit}
                            </div>
                            <div className="text-right text-emerald-600 font-semibold truncate">
                                {formatRupiah(item.pendapatan)}
                            </div>
                            <div className="text-right text-red-500 font-semibold truncate">
                                {formatRupiah(item.penarikan)}
                            </div>
                            <div className="text-right text-slate-800 font-semibold truncate">
                                {formatRupiah(item.saldo)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}