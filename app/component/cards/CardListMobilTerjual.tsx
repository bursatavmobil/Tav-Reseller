'use client'

import { saldoServices } from "@/app/data/services/saldo.service";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";

export default function CardListTerjual() {
    const { data: komisiResponse, isLoading: isLoadingKomisi } = useQuery({
        queryKey: ['saldo', 'riwayat-komisi', 'list-terjual'],
        queryFn: () => saldoServices.getRiwayatKomisi(1, 50),
    });

    const transactions = useMemo(() => {
        if (!komisiResponse?.data?.result) return [];

        return komisiResponse.data.result.map((item) => {
            const carName = item.order?.car?.name || "Unit Transaksi";
            const carCover = item.order?.car?.car_cover || "/placeholder-car.webp";
            const orderType = item.order?.order_type || "CASH";

            const formatTanggal = (dateStr?: string) => {
                if (!dateStr) return "Baru saja";
                const date = new Date(dateStr);
                if (isNaN(date.getTime())) return dateStr;
                return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
            };

            const formatNominalRingkas = (val: number) => {
                if (val >= 1000000) {
                    const juta = val / 1000000;
                    return `+${juta % 1 === 0 ? juta : juta.toFixed(1)}Jt`;
                }
                if (val >= 1000) {
                    const ribu = val / 1000;
                    return `+${ribu % 1 === 0 ? ribu : ribu.toFixed(1)}Rb`;
                }
                return `+${val}`;
            };

            return {
                id: String(item.id),
                name: carName,
                car_cover: carCover,
                tanggal_tahun: formatTanggal(item.created_at || item.updated_at),
                tipe: orderType,
                keuntungan: formatNominalRingkas(item.nominal),
                status: item.status === 'success' ? 'Cair' : 'Proses'
            };
        });
    }, [komisiResponse]);

    if (isLoadingKomisi) {
        return (
            <section className="w-full bg-white border border-black/10 rounded-xl p-6 flex flex-col items-center justify-center min-h-[340px]">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                <span className="text-xs text-slate-400 mt-2">Memuat list mobil terjual...</span>
            </section>
        );
    }

    return (
        <section className="w-full bg-white border border-black/10 rounded-xl p-4 flex flex-col gap-3 h-auto">
            <div className="w-full flex flex-row items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex flex-col">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
                        Mobil Terjual
                    </h3>
                </div>
                <div className="text-[10px] cursor-pointer font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    Lihat Detail
                </div>
            </div>

            <div className="w-full flex flex-col gap-2 overflow-y-auto pr-0.5 flex-1 custom-scrollbar">
                {transactions.length === 0 ? (
                    <div className="w-full my-auto py-12 text-center text-xs text-slate-400 font-medium">
                        Belum ada riwayat transaksi unit.
                    </div>
                ) : (
                    transactions.map((car) => (
                        <div
                            key={car.id}
                            className="w-full flex flex-row items-center justify-between p-2 rounded-lg border border-slate-100 bg-slate-50/40 hover:bg-slate-50 transition-colors duration-150"
                        >
                            <div className="flex flex-row items-center gap-2.5 min-w-0 flex-1">
                                <div className="w-10 h-10 rounded bg-slate-100 border border-slate-200/60 overflow-hidden relative flex-shrink-0">
                                    <Image
                                        src={car.car_cover}
                                        alt={car.name}
                                        fill
                                        sizes="40px"
                                        className="object-cover"
                                        priority
                                    />
                                </div>

                                <div className="flex flex-col min-w-0 flex-1">
                                    <h4 className="text-[11px] sm:text-xs font-semibold text-gray-800 truncate">
                                        {car.name}
                                    </h4>
                                    <p className="text-[10px] sm:text-[11px] text-gray-400 font-normal mt-0.5 truncate flex items-center gap-1">
                                        <span>{car.tanggal_tahun}</span>
                                        <span className="text-slate-300">•</span>
                                        <span className="text-red-600/90 font-medium">{car.tipe}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-row items-center gap-2 sm:gap-4 flex-shrink-0 pl-1.5">
                                <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                                    {car.keuntungan}
                                </span>

                                <div className="w-[50px] sm:w-[58px] flex justify-end">
                                    <span className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full text-center w-full ${car.status === 'Cair'
                                            ? 'bg-green-100 text-green-600'
                                            : 'bg-yellow-100 text-yellow-600'
                                        }`}>
                                        {car.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}