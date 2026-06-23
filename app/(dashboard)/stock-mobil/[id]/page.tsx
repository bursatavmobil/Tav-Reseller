'use client'

import { stockMobilServices } from "@/app/data/services/stockmobil.service";
import { useQuery } from "@tanstack/react-query";
import { use } from "react";
import CarDetailTabsMenu from "./CarDetailTabsMenu";
import CarGalleryAndMainInfo from "./CarGalleryAndMainInfo";
import CarPriceAndFeatures from "./CarPriceAndFeature";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function DetailStockMobilPage({ params }: Readonly<PageProps>) {
    const resolvedParams = use(params);
    const carId = resolvedParams.id;

    const { data: detailResponse, isLoading, isError, error } = useQuery({
        queryKey: ['stock-mobil', 'detail', carId],
        queryFn: () => stockMobilServices.getCarDetail(carId),
        enabled: !!carId,
    });

    const car = detailResponse?.data;

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value).replace(/\s/g, '');
    };

    if (isLoading) {
        return (
            <div className="w-full py-20 text-center text-sm font-semibold text-slate-400 bg-white rounded-3xl border border-black/10">
                Sedang memuat data unit mobil...
            </div>
        );
    }

    if (isError || !car) {
        return (
            <div className="w-full py-20 text-center text-sm font-semibold text-slate-400 bg-white rounded-3xl border border-black/10">
                {error instanceof Error ? error.message : "Detail data stock mobil tidak ditemukan atau telah dihapus."}
            </div>
        );
    }

    return (
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 w-full">
                <CarGalleryAndMainInfo key={car.id} car={car} />
                <CarDetailTabsMenu car={car} />
            </div>
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-5 w-full">
                <CarPriceAndFeatures car={car} formatRupiah={formatRupiah} />
            </div>
        </div>
    );
}