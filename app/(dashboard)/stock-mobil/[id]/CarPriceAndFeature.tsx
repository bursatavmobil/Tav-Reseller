'use client'

import { CarDetailData } from "@/app/data/types/detail.type";
import {
    Calendar,
    CheckCircle2,
    Cpu,
    Fuel,
    Gauge,
    Share2
} from "lucide-react";

interface ComponentProps {
    car: CarDetailData;
    formatRupiah: (value: number) => string;
}

export default function CarPriceAndFeatures({ car, formatRupiah }: Readonly<ComponentProps>) {

    const commissionValue = 3000000;

    return (
        <div className="w-full flex flex-col gap-5">
            <div className="w-full bg-white border border-black/10 rounded-xl p-6 shadow-sm flex flex-col">
                <div className="flex flex-row items-start justify-between w-full">
                    <div className="flex flex-col">
                        <span className="text-xs sm:text-sm font-medium text-gray-500 ">Credit</span>
                        <h2 className="text-2xl sm:text-3xl font-black text-gray-900  mt-1">
                            {formatRupiah(car.credit_price)}
                        </h2>
                    </div>
                    <button
                        type="button"
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
                        aria-label="Share Unit"
                    >
                        <Share2 className="w-5 h-5 stroke-[1.75]" />
                    </button>
                </div>

                <div className="flex flex-col mt-3">
                    <span className="text-xs sm:text-sm font-medium text-gray-500 ">Cash</span>
                    <p className="text-sm sm:text-base font-bold text-gray-800 mt-0.5">
                        {formatRupiah(car.cash_price)}
                    </p>
                </div>

                <hr className="border-gray-100 my-4 w-full" />

                {/* <div className="flex flex-col w-full">
                    <div className="flex flex-col gap-2 items-start">
                        <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-500 ">Komisi Kredit</span>
                            <h3 className="text-xl sm:text-2xl font-black text-red-700  mt-1">
                                +{formatRupiah(commissionValue)}
                            </h3>
                        </div>

                        <div>
                            <span className="text-xs sm:text-sm font-medium text-gray-500 ">Komisi Cash</span>
                            <h3 className="text-md sm:text-xs font-black text-red-700  mt-1">
                                +{formatRupiah(commissionValue)}
                            </h3>
                        </div>
                    </div>
                    <p className="text-[11px] sm:text-xs text-gray-600 font-medium mt-2 leading-relaxed">
                        Cair max <strong className="font-bold text-gray-900">3 hari kerja</strong> setelah serah terima BPKB
                    </p>
                </div> */}
            </div>

            <div className="w-full bg-white border border-black/10 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col">

                <h4 className="font-black text-sm sm:text-base text-gray-900  mb-4">
                    Spesifikasi
                </h4>

                <div className="grid grid-cols-2 gap-3 w-full mb-6">
                    {/* Item Kilometer */}
                    <div className="border border-gray-100 bg-white rounded-2xl p-3 flex flex-row items-center gap-3">
                        <Gauge className="w-5 h-5 text-gray-800 stroke-[1.5] shrink-0" />
                        <div className="flex flex-col min-w-0">
                            <span className="text-[10px] text-gray-400 font-medium leading-none mb-0.5">Kilometer</span>
                            <span className="text-xs font-black text-gray-800 truncate">{car.current_mileage}</span>
                        </div>
                    </div>

                    <div className="border border-gray-100 bg-white rounded-2xl p-3 flex flex-row items-center gap-3">
                        <Cpu className="w-5 h-5 text-gray-800 stroke-[1.5] shrink-0" />
                        <div className="flex flex-col min-w-0">
                            <span className="text-[10px] text-gray-400 font-medium leading-none mb-0.5">Transmisi</span>
                            <span className="text-xs font-black text-gray-800 truncate">{car.transmission.name}</span>
                        </div>
                    </div>

                    <div className="border border-gray-100 bg-white rounded-2xl p-3 flex flex-row items-center gap-3">
                        <Fuel className="w-5 h-5 text-gray-800 stroke-[1.5] shrink-0" />
                        <div className="flex flex-col min-w-0">
                            <span className="text-[10px] text-gray-400 font-medium leading-none mb-0.5">Bahan Bakar</span>
                            <span className="text-xs font-black text-gray-800 truncate">{car.fuel_type}</span>
                        </div>
                    </div>

                    <div className="border border-gray-100 bg-white rounded-2xl p-3 flex flex-row items-center gap-3">
                        <Calendar className="w-5 h-5 text-gray-800 stroke-[1.5] shrink-0" />
                        <div className="flex flex-col min-w-0">
                            <span className="text-[10px] text-gray-400 font-medium leading-none mb-0.5">Tahun Rakit</span>
                            <span className="text-xs font-black text-gray-800 truncate">{car.car_year}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-3 w-full text-xs sm:text-sm font-medium text-gray-600 mb-6">
                    <div className="flex items-center justify-between py-0.5">
                        <span>Merek</span>
                        <span className="font-bold text-gray-900">{car.brand.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Model</span>
                        <span className="font-bold text-gray-900">{car.car_model.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Variant</span>
                        <span className="font-bold text-gray-900">{car.variation.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Type</span>
                        <span className="font-bold text-gray-900">{car.type.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Warna</span>
                        <span className="font-bold text-gray-900">{car.color.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Plat</span>
                        <span className="font-bold text-gray-900">{car.no_plat}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Kilometer</span>
                        <span className="font-bold text-gray-900">{car.current_mileage}</span>
                    </div>
                    <div className="flex items-center justify-between py-0.5">
                        <span>Tahun STNK</span>
                        <span className="font-bold text-gray-900">{car.stnk_validity_period ? new Date(car.stnk_validity_period).getFullYear() : "-"}</span>
                    </div>
                </div>

                <h4 className="font-black text-sm sm:text-base text-gray-900  mb-4 pt-1 border-t border-gray-50">
                    Fitur
                </h4>

                <div className="flex flex-col gap-3.5 w-full text-xs sm:text-sm font-bold text-gray-900">
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Led Daytime Running Light</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Soket Listrik</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>ABS</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Kontrol Keseimbangan</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Kamera Mundur</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Bluetooth</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Keyless</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-green-400 stroke-white shrink-0" />
                        <span>Rem Parkir</span>
                    </div>
                </div>

            </div>

        </div>
    );
}