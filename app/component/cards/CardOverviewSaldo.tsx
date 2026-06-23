"use client"

import { saldoServices } from "@/app/data/services/saldo.service";
import { useQuery } from "@tanstack/react-query";
import { InfoIcon, Loader2, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";
import ModalPenarikanSaldo from "../modals/PenarikanSaldoModal";

type PropsCardOverviewSaldo = {
    formatRupiah: (value: number) => string;
}

export default function CardOverviewSaldo({ formatRupiah }: Readonly<PropsCardOverviewSaldo>) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const itemCards = [
        { id: 1, name: "saldo keuntungan", icon: <InfoIcon width={20} /> },
        { id: 2, name: "pemasukan bulan ini", icon: <InfoIcon width={20} /> }
    ];

    // 1. Fetch seluruh data Komisi Pendapatan untuk kalkulasi total akumulasi
    const { data: komisiResponse, isLoading: isLoadingKomisi } = useQuery({
        queryKey: ["allRiwayatKomisi"],
        queryFn: () => saldoServices.getRiwayatKomisi(1, 1000), // mengambil porsi besar agar kalkulasi akurat
    });

    // 2. Fetch seluruh data Penarikan dengan status 'diajukan' & 'sukses'
    const { data: penarikanResponse, isLoading: isLoadingPenarikan } = useQuery({
        queryKey: ["allPenarikanHistory"],
        queryFn: () => saldoServices.getPenarikanHistory(1, 1000),
    });

    // --- LOGIKA KALKULASI SALDO ---
    const totalPendapatan = komisiResponse?.data?.result?.reduce((sum, item) => sum + item.nominal, 0) ?? 0;

    const totalPenarikan = penarikanResponse?.data?.result?.reduce((sum, item) => {
        // Hanya kurangi jika status diajukan atau sukses
        if (item.status === "diajukan" || item.status === "sukses") {
            return sum + item.nominal;
        }
        return sum;
    }, 0) ?? 0;

    // Saldo Keuntungan = Total Pendapatan - Total Penarikan (Sukses & Diajukan)
    const saldoKeuntungan = totalPendapatan - totalPenarikan;

    // Pemasukan bulan ini disesuaikan sementara dengan total akumulasi pendapatan
    const dataPemasukanBulanIni = {
        nominal: totalPendapatan,
        percentage: 6.5,
    };

    const checkKategoriData = (itemName: string) => {
        if (itemName === "saldo keuntungan") {
            return <p className="text-lg font-bold">{formatRupiah(saldoKeuntungan)}</p>;
        } else {
            return <p className="text-lg font-bold">{formatRupiah(dataPemasukanBulanIni.nominal)}</p>;
        }
    };

    const checkTrending = (nominal: number) => {
        if (nominal < 0) {
            return "bg-red-300 text-red-700";
        } else {
            return "bg-green-300 text-green-700";
        }
    };

    if (isLoadingKomisi || isLoadingPenarikan) {
        return (
            <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-5 select-none">
                {/* Properti colSpan telah dihapus dari div untuk memperbaiki error TypeScript */}
                <div className="p-6 bg-white border border-black/20 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-gray-400 col-span-1 md:col-span-2">
                    <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                    Mengkalkulasi saldo keuntungan secara realtime...
                </div>
            </div>
        );
    }

    return (
        <div className="w-full grid md:grid-cols-2 grid-cols-1 gap-5 select-none">
            {
                itemCards.map((item) => (
                    <div key={item.id} className="p-4 bg-white border border-black/20 rounded-xl flex flex-col justify-between gap-5 h-[120px]">
                        <div className="w-full flex flex-row items-center justify-between text-black/50 font-bold uppercase text-[10px]">
                            <p>{item.name}</p>
                            {item.icon}
                        </div>

                        <div className="w-full flex flex-row items-center justify-between">
                            {checkKategoriData(item.name)}

                            {item.name === "saldo keuntungan"
                                ?
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="bg-red-700 hover:bg-red-800 transition-colors px-3 py-1.5 text-white font-medium text-xs rounded-md flex items-center justify-center cursor-pointer">
                                    Tarik Saldo
                                </button>
                                :
                                <div className="text-xs flex flex-col items-center justify-center">
                                    <span id="percentage" className={`rounded-full px-3 py-1 ${checkTrending(dataPemasukanBulanIni.nominal)} text-[10px] flex flex-row items-center justify-center gap-2`}>
                                        {
                                            dataPemasukanBulanIni.percentage < 0
                                                ? <TrendingDown width={10} />
                                                : <TrendingUp width={10} />
                                        }
                                        <p className="font-extrabold">{dataPemasukanBulanIni.percentage}</p>
                                        %
                                    </span>
                                    <p className="text-black/60 font-medium text-[10px] mt-0.5">vs Last Month</p>
                                </div>}
                        </div>
                    </div>
                ))
            }



            <ModalPenarikanSaldo
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                maxSaldo={saldoKeuntungan}
                formatRupiah={formatRupiah}
            />
        </div>
    );
}