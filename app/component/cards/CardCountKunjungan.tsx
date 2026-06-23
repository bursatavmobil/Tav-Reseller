'use client'

import { visitService } from "@/app/data/services/visit.services";
import { useQuery } from "@tanstack/react-query";
import { InfoIcon, Loader2 } from "lucide-react";

interface CardItemType {
    id: number;
    name: string;
    sumActive: number;
}

export default function CardCountAnalytics() {
    const { data: counterResponse, isLoading, isError } = useQuery({
        queryKey: ["visitStatusCounter"],
        queryFn: () => visitService.getVisitCounter(),
        refetchInterval: 10000,
    });

    const counterData = counterResponse?.data;

    const ItemCard: CardItemType[] = [
        { id: 1, name: "Aktif", sumActive: counterData?.aktif ?? 0 },
        { id: 2, name: "Batal Temu", sumActive: counterData?.batal ?? 0 },
        { id: 3, name: "Selesai", sumActive: counterData?.selesai ?? 0 }
    ];

    if (isLoading) {
        return (
            <div id="card-analytics" className="flex md:flex-row p-2 w-full flex-col border border-black/20 rounded-lg gap-5 items-center justify-center w-full min-h-[100px] bg-white select-none">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                    <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                    Memuat data analisis kunjungan...
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div id="card-analytics" className="flex md:flex-row p-2 w-full flex-col border border-black/20 rounded-lg gap-5 items-center justify-center w-full min-h-[100px] bg-white text-center select-none">
                <span className="text-xs font-semibold text-red-500">
                    Gagal memuat data hitung status kunjungan dari API.
                </span>
            </div>
        );
    }

    return (
        <div id="card-analytics" className="flex md:flex-row p-2 w-full flex-col border border-black/20 rounded-lg gap-5 items-center justify-start w-full md:h-auto select-none">
            {ItemCard.map((item: CardItemType) => (
                <div key={item.id} className="flex flex-col justify-between w-full h-full px-4 py-2 bg-white rounded-lg border border-black/20 gap-2">
                    <span className="flex flex-row gap-2 items-center justify-start text-gray-600 font-medium text-sm">
                        {item.name}
                        <InfoIcon className="text-gray-400 w-4 h-4" />
                    </span>
                    <span className="text-2xl font-bold text-black/90 flex flex-row items-center justify-end">
                        {item.sumActive}
                    </span>
                </div>
            ))}
        </div>
    );
}