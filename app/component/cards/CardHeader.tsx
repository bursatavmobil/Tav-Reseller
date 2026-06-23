'use client'

import { saldoServices } from "@/app/data/services/saldo.service";
import { useQuery } from "@tanstack/react-query";
import { InfoIcon, Loader2 } from "lucide-react";
import { useMemo } from "react";

interface ComponentProps {
    formatRupiah: (value: number) => string;
}

export default function CardHeader({ formatRupiah }: Readonly<ComponentProps>) {
    // 1. Fetch data komisi pendapatan (mengambil porsi besar agar kalkulasi akurat)
    const { data: komisiResponse, isLoading: isLoadingKomisi } = useQuery({
        queryKey: ["allRiwayatKomisiHeader"],
        queryFn: () => saldoServices.getRiwayatKomisi(1, 1000),
    });

    // 2. Fetch data penarikan history
    const { data: penarikanResponse, isLoading: isLoadingPenarikan } = useQuery({
        queryKey: ["allPenarikanHistoryHeader"],
        queryFn: () => saldoServices.getPenarikanHistory(1, 1000),
    });

    // 3. Gabungkan logika kalkulasi sesuai dengan CardOverviewSaldo.tsx
    const calculatedStats = useMemo(() => {
        const listKomisi = komisiResponse?.data?.result ?? [];
        const listPenarikan = penarikanResponse?.data?.result ?? [];

        const sekarang = new Date();
        const bulanIni = sekarang.getMonth();
        //  KODE YANG BENAR
        const tahunIni = sekarang.getFullYear();

        // A. Hitung Total Pendapatan & Pemasukan Bulan Ini (Status success)
        let totalPendapatan = 0;
        let totalPemasukanBulanIni = 0;
        let totalUnitTerjualCount = 0;

        listKomisi.forEach((item) => {
            const nominal = Number(item.nominal) || 0;
            totalPendapatan += nominal;
            totalUnitTerjualCount += 1;

            // Hitung akumulasi bulanan berjalan
            if (item.updated_at) {
                const tanggalItem = new Date(item.updated_at);
                if (
                    !isNaN(tanggalItem.getTime()) &&
                    tanggalItem.getMonth() === bulanIni &&
                    tanggalItem.getFullYear() === tahunIni
                ) {
                    totalPemasukanBulanIni += nominal;
                }
            }
        });

        // B. Hitung Total Penarikan (Sukses & Diajukan)
        const totalPenarikan = listPenarikan.reduce((sum, item) => {
            if (item.status === "diajukan" || item.status === "sukses") {
                return sum + (Number(item.nominal) || 0);
            }
            return sum;
        }, 0);

        // C. Sisa Saldo Keuntungan = Pendapatan - Penarikan
        const saldoKeuntungan = totalPendapatan - totalPenarikan;

        return {
            saldoKeuntungan,
            pemasukanBulanIni: totalPemasukanBulanIni,
            unitTerjualCount: totalUnitTerjualCount
        };
    }, [komisiResponse, penarikanResponse]);

    if (isLoadingKomisi || isLoadingPenarikan) {
        return (
            <div className="w-full flex items-center justify-center p-8 bg-white rounded-lg border border-black/10 min-h-[120px]">
                <Loader2 className="w-6 h-6 animate-spin text-red-700" />
                <span className="text-xs font-bold text-slate-400 ml-2">Mengkalkulasi saldo keuntungan...</span>
            </div>
        );
    }

    return (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {/* CARD 1: Saldo Keuntungan */}
            <div id="saldo-keuntungan" className="flex bg-white w-full p-4 flex-col justify-between rounded-lg border border-black/10 min-h-[110px] sm:min-h-[120px]">
                <div className="flex w-full flex-row justify-between items-center gap-2">
                    <span className="flex text-[12px] text-gray-500 flex-row items-center gap-1.5 min-w-0">
                        <h4 className="font-medium truncate">
                            Saldo Keuntungan
                        </h4>
                        <InfoIcon width={14} height={14} className="flex-shrink-0" />
                    </span>
                    <button className="text-gray-600 font-medium text-[12px] flex-shrink-0 hover:underline">
                        Lihat Detail
                    </button>
                </div>

                <div className="w-full flex flex-row justify-between items-center gap-3 mt-3">
                    <h3 className="text-lg xs:text-xl flex flex-row gap-1 items-baseline font-semibold text-start tracking-tight truncate">
                        {formatRupiah(calculatedStats.saldoKeuntungan)}
                    </h3>
                    <button className="text-xs font-semibold text-white bg-red-700 px-3 py-2 rounded-md hover:bg-red-800 active:scale-[0.98] transition-all flex-shrink-0">
                        Tarik Saldo
                    </button>
                </div>
            </div>

            {/* CARD 2: Pemasukan Bulan Ini */}
            <div id="pemasukan-bulan-ini" className="flex bg-white w-full p-4 flex-col justify-between rounded-lg border border-black/10 min-h-[110px] sm:min-h-[120px]">
                <div className="flex w-full flex-row justify-between items-center">
                    <span className="flex text-[12px] text-gray-500 flex-row items-center gap-1.5 min-w-0">
                        <h4 className="font-medium truncate">
                            Pemasukan Bulan Ini
                        </h4>
                        <InfoIcon width={14} height={14} className="flex-shrink-0" />
                    </span>
                </div>

                <div className="w-full flex flex-row justify-between items-center gap-3 mt-3">
                    <h3 className="text-lg xs:text-xl flex flex-row gap-1 items-baseline font-semibold text-start tracking-tight truncate">
                        {formatRupiah(calculatedStats.pemasukanBulanIni)}
                    </h3>

                    <div className="flex flex-col items-end gap-0.5 text-gray-500 flex-shrink-0">
                        <span className="flex flex-row items-center gap-1 bg-green-400/20 text-green-800 px-2 py-0.5 rounded-full text-[11px]">
                            <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M3 7l6 6l4 -4l8 8" />
                                <path d="M21 10l0 7l-7 0" />
                            </svg>
                            <span className="font-bold">6.5 %</span>
                        </span>
                        <p className="text-[10px] whitespace-nowrap text-right">vs Last Month</p>
                    </div>
                </div>
            </div>

            {/* CARD 3: Unit Terjual */}
            <div id="unit-terjual" className="flex bg-white w-full p-4 flex-col justify-between rounded-lg border border-black/10 min-h-[110px] sm:min-h-[120px] col-span-1 sm:col-span-2 lg:col-span-1">
                <div className="flex w-full flex-row justify-between items-center">
                    <span className="flex text-[12px] text-gray-500 flex-row items-center gap-1.5 min-w-0">
                        <h4 className="font-medium truncate">
                            Unit Terjual
                        </h4>
                        <InfoIcon width={14} height={14} className="flex-shrink-0" />
                    </span>
                </div>

                <div className="w-full flex flex-row justify-between items-center gap-3 mt-3">
                    <h3 className="text-lg xs:text-xl flex flex-row gap-1 items-baseline font-semibold text-start tracking-tight truncate">
                        {calculatedStats.unitTerjualCount} <span className="text-xs font-normal text-gray-400">Unit</span>
                    </h3>

                    <div className="flex flex-col items-end gap-0.5 text-gray-500 flex-shrink-0">
                        <span className="flex flex-row items-center gap-1 bg-green-400/20 text-green-800 px-2 py-0.5 rounded-full text-[11px]">
                            <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M3 17l6 -6l4 4l8 -8" />
                                <path d="M14 7l7 0l0 7" />
                            </svg>
                            <span className="font-bold">2.5 %</span>
                        </span>
                        <p className="text-[10px] whitespace-nowrap text-right">vs Last Month</p>
                    </div>
                </div>
            </div>

        </div>
    );
}