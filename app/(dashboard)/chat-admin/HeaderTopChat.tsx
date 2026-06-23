'use client'

import { negotiationService } from "@/app/data/services/negotiation.service";
import { useNegotiationStore } from "@/app/store/use-negotiation-store";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";


export default function HeaderTopChat() {
    const { selectedId } = useNegotiationStore();

    const { data: detailResponse, isLoading } = useQuery({
        queryKey: ['negotiationDetail', selectedId],
        queryFn: () => negotiationService.getNegotiationDetail(selectedId!),
        enabled: !!selectedId,
    });

    if (!selectedId) return null;

    if (isLoading) {
        return (
            <header className="absolute rounded-tl-xl rounded-tr-xl top-0 left-0 right-0 h-[53px] bg-white border-b border-gray-200 px-3 flex flex-row items-center justify-center gap-2 z-10">
                <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                <span className="text-xs font-bold text-slate-400">Memuat detail kendaraan...</span>
            </header>
        );
    }

    const negoItem = detailResponse?.data;
    if (!negoItem) return null;

    return (
        <header className="absolute rounded-tl-xl rounded-tr-xl top-0 left-0 right-0 h-[53px] bg-white border-b border-gray-200 px-3 flex flex-row items-center justify-between z-10 shadow-xs">
            <div className="flex flex-row items-center gap-3 min-w-0">
                <div className="relative w-14 h-9 bg-gray-100 rounded-md overflow-hidden flex-shrink-0 border border-slate-200/40">
                    <Image
                        priority
                        alt={negoItem.car.name}
                        src={negoItem.car.car_cover}
                        fill
                        sizes="56px"
                        className="object-cover"
                    />
                </div>

                <span className="flex flex-col min-w-0">
                    <h2 className="text-sm text-black font-bold">
                        {negoItem.car.name}
                    </h2>
                    <p className="text-gray-500 font-bold text-[10px]">
                        Cash <b className="text-slate-800">Rp {negoItem.car.cash_price.toLocaleString('id-ID')}</b> | Kredit <b className="text-slate-800">Rp {negoItem.car.credit_price.toLocaleString('id-ID')}</b>
                    </p>
                </span>
            </div>

            <div className="flex flex-col items-end flex-shrink-0 px-2 py-1 rounded-md border border-red-200">
                <span className="text-[9px] font-black text-red-400 uppercase ">{negoItem.payment_type}</span>
                <span className="text-xs font-black text-red-600">
                    Rp {negoItem.negotiated_price.toLocaleString('id-ID')}
                </span>
            </div>
        </header>
    );
}