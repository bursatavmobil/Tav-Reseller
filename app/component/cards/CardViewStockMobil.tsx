'use client'

import { StockMobilReseller } from "@/app/data/services/stockmobil.service";
import Image from "next/image";
import Link from "next/link";

interface CardViewProps {
    cars: StockMobilReseller[];
    formatRupiah: (value: number) => string;
}

export default function CardViewStockMobil({ cars, formatRupiah }: Readonly<CardViewProps>) {
    if (cars.length === 0) {
        return (
            <div className="w-full py-12 text-center text-slate-400 font-normal bg-white rounded-2xl border border-black/10">
                Tidak ada stock mobil yang cocok.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 w-full">
            {cars.map((car) => {
                const isBooking = car.status?.toUpperCase() === "BOOKING" || car.status?.toUpperCase() === "BOOKED";

                return (
                    <Link
                        href={`/stock-mobil/${car.id}`}
                        key={car.id}
                        className="bg-white rounded-xl border border-black/10 overflow-hidden shadow-sm flex flex-col w-full hover:shadow-md transition-all duration-200 group select-none"
                    >

                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-black/[0.03]">
                            <Image
                                src={car.car_cover || "/images/car-fallback.jpg"}
                                alt={car.name}
                                fill
                                priority={false}
                                sizes="(max-w-768px) 100vw, 25vw"
                                className="object-cover group-hover:scale-[1.03] transition-all duration-300 ease-out"
                            />

                            <div className="absolute top-3 left-3 z-10">
                                <span className={`text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-sm backdrop-blur-md border ${!isBooking
                                    ? "bg-white/90 text-emerald-600 border-emerald-200"
                                    : "bg-blue-600 text-white border-blue-400"
                                    }`}>
                                    {car.status || "AVAILABLE"}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 p-2 pt-3 flex-1 justify-between">
                            <div className="flex px-2 flex-col gap-1 w-full">
                                <span className="text-[11px] font-bold text-red-600 ">
                                    {car.store_location?.name || "TAV MOBIL"}
                                </span>
                                <h4 className="text-[14px] font-bold text-slate-800  min-h-[40px] group-hover:text-red-600 transition-colors">
                                    {car.name}
                                </h4>
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-400 font-normal mt-1">
                                    <span>{car.car_year}</span>
                                    <span>•</span>
                                    <span>{car.transmission_id === 2 ? "AT" : "MT"}</span>
                                    <span>•</span>
                                    <span className="truncate max-w-[80px]">{car.current_mileage || "0 km"}</span>
                                    <span>•</span>
                                    <span className="text-slate-500 font-semibold">{car.no_plat}</span>
                                </div>
                            </div>

                            <div className="flex px-2 py-1 flex-col gap-2 pt-3 border-t border-slate-200 w-full">
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex flex-col">
                                        <span className="text-[11px] text-slate-400 font-normal leading-tight">Harga Cash</span>
                                        <span className="text-[15px] font-bold text-slate-900 mt-0.5">
                                            {formatRupiah(car.cash_price)}

                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between w-full">
                                    <div className="flex flex-col">
                                        <span className="text-[11px] text-slate-400 font-normal leading-tight">Harga Kredit</span>
                                        <span className="text-[15px] font-bold text-slate-900 mt-0.5">
                                            {formatRupiah(car.credit_price)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                );
            })}
        </div>
    );
}