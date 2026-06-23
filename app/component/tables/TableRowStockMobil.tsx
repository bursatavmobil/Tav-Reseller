'use client'

import { useRowDrawerAnimation } from "@/app/animations/use-raw-drawer-motion";
import { StockMobilReseller } from "@/app/data/services/stockmobil.service";
import { ChevronDown, EyeIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface TableRowProps {
    car: StockMobilReseller;
    globalIndex: number;
    formatRupiah: (value: number) => string;
}

export default function TableRowStockMobil({ car, globalIndex, formatRupiah }: Readonly<TableRowProps>) {
    const [isExpanded, setIsExpanded] = useState(false);
    const { drawerRef, iconRef } = useRowDrawerAnimation(isExpanded);
    const router = useRouter();

    const handleMainRowClick = () => {
        if (window.innerWidth >= 768) {
            router.push(`/stock-mobil/${car.id}`);
        } else {
            setIsExpanded(!isExpanded);
        }
    };

    const handleDetailNavigation = (e: React.MouseEvent) => {
        e.stopPropagation();
        router.push(`/stock-mobil/${car.id}`);
    };

    const isBooking = car.status?.toUpperCase() === "BOOKING" || car.status?.toUpperCase() === "BOOKED";

    return (
        <>
            <tr
                onClick={handleMainRowClick}
                className={`group border-b border-slate-50 text-xs text-slate-600 hover:bg-slate-50/50 cursor-pointer transition-colors ${isExpanded ? "bg-slate-50/80" : ""
                    }`}
            >
                <td className="py-4 px-3 sm:px-4 text-center text-slate-400 font-normal">{globalIndex}</td>

                <td className="py-3 px-3 sm:px-4 col-span-2 md:col-span-1">
                    <div className="flex items-center justify-between gap-3 w-full min-w-0">
                        <div className="flex items-center gap-3 min-w-0 w-full">
                            <div className="relative w-14 h-11 bg-slate-100 rounded-lg overflow-hidden border border-black/5 flex-shrink-0">
                                <Image
                                    src={car.car_cover || "./placeholder-car.webp"}
                                    alt={car.name}
                                    fill
                                    sizes="56px"
                                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                                />
                            </div>
                            <div className="flex flex-col min-w-0 w-full ">
                                <span className="font-bold text-slate-900 truncate max-w-[150px] sm:max-w-xs md:max-w-sm">
                                    {car.name}
                                </span>
                                <span className="text-[10px] text-slate-400 mt-0.5 font-normal truncate">
                                    {car.car_year} • {car.no_plat} • {car.fuel_type}
                                </span>
                            </div>
                        </div>

                        <div className="md:hidden flex-shrink-0 pl-10">
                            <div ref={iconRef} className="transition-transform duration-200">
                                <ChevronDown className="w-4 h-4 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </td>

                <td className="py-4 px-4 hidden md:table-cell font-bold text-slate-900">
                    {formatRupiah(car.cash_price)}
                </td>

                <td className="py-4 px-4 hidden md:table-cell font-bold text-slate-900">
                    {formatRupiah(car.credit_price)}
                </td>

                <td className="py-4 px-4 text-center hidden md:table-cell">
                    <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${!isBooking
                        ? "bg-emerald-50 text-emerald-600 border-emerald-200/50"
                        : "bg-blue-50 text-blue-600 border-blue-200/50"
                        }`}>
                        {car.status || "AVAILABLE"}
                    </span>
                </td>
            </tr>

            <tr className="md:hidden">
                <td colSpan={5} className="p-0 border-none">
                    <div ref={drawerRef} className="overflow-hidden h-0 bg-slate-50/50 border-b border-slate-100/80">
                        <div className="p-4 grid grid-cols-2 gap-y-3 gap-x-4 text-xs text-slate-600 font-medium">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-gray-400 font-normal">Harga Cash</span>
                                <span className="text-slate-900 font-bold">{formatRupiah(car.cash_price)}</span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-gray-400 font-normal">Harga Kredit</span>
                                <span className="text-slate-900 font-bold">{formatRupiah(car.credit_price)}</span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-gray-400 font-normal">Lokasi Unit</span>
                                <span className="text-slate-700 font-semibold truncate">{car.store_location?.name || "-"}</span>
                            </div>
                            <div className="flex flex-col gap-1 items-start justify-center">
                                <span className="text-[10px] text-gray-400 font-normal">Status</span>
                                <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${!isBooking
                                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200/50"
                                    : "bg-blue-50 text-blue-600 border border-blue-200/50"
                                    }`}>
                                    {car.status || "AVAILABLE"}
                                </span>
                            </div>

                            <div className="col-span-2 pt-1">
                                <button
                                    onClick={handleDetailNavigation}
                                    className="w-full py-2.5 flex flex-row justify-center items-center gap-2 border border-x-0 border-black/10 bg-white text-gray-800 font-bold hover:bg-gray-50 transition-all text-xs cursor-pointer"
                                >
                                    <EyeIcon className="w-4 h-4 text-gray-500" />
                                    Lihat Detail Mobil
                                </button>
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        </>
    );
}