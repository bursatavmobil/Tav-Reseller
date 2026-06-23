'use client'

import { useRowDrawerAnimation } from "@/app/animations/use-raw-drawer-motion";
import { KomisiItem } from "@/app/data/services/saldo.service";
import { ChevronDown } from "lucide-react";
import Image from 'next/image';
import { useState } from 'react';

interface TableRowProps {
    item: KomisiItem;
    formatRupiah: (value: number) => string;
}

export default function TableRowHistoryKomisi({ item, formatRupiah }: Readonly<TableRowProps>) {
    const [isExpanded, setIsExpanded] = useState(false);
    const fallbackImage = '/images/placeholder-car.png';
    const [imageSrc, setImageSrc] = useState(
        item.order.car.car_cover?.trim() ? item.order.car.car_cover : fallbackImage
    );
    const { drawerRef, iconRef } = useRowDrawerAnimation(isExpanded);

    return (
        <>
            <tr
                onClick={() => setIsExpanded(!isExpanded)}
                className="hover:bg-slate-50/70 border-b border-slate-100 transition-colors cursor-pointer"
            >
                <td className="py-4 px-4">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden relative flex-shrink-0 border border-slate-100">
                                <Image
                                    src={imageSrc}
                                    alt={item.order.car.name}
                                    fill
                                    sizes="48px"
                                    className="object-cover"
                                    priority
                                    onError={() => {
                                        if (imageSrc !== fallbackImage) {
                                            setImageSrc(fallbackImage);
                                        }
                                    }}
                                />
                            </div>
                            <div className="flex flex-col min-w-0 flex-1">
                                <h3 className="font-bold text-xs sm:text-sm text-slate-900 truncate ">
                                    {item.order.car.name}
                                </h3>
                                <span className="text-[11px] text-slate-400 font-medium mt-0.5 hidden md:inline">
                                    {item.updated_at || "Pencatatan Komisi"}
                                </span>
                            </div>
                        </div>

                        <div className="hidden md:flex items-center gap-8 text-right flex-shrink-0">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-400 font-bold   text-left">Konsumen</span>
                                <span className="font-semibold text-slate-800 text-xs text-left">
                                    {item.agen_id}
                                </span>
                            </div>
                            <div className="flex flex-col items-center">
                                <span className="text-[10px] text-slate-400 font-bold   mb-0.5">Metode</span>
                                <span className="px-2.5 py-0.5 bg-slate-100 rounded text-slate-700 font-bold text-[10px] ">
                                    {item.order.order_type}
                                </span>
                            </div>
                            <div className="flex flex-col text-right min-w-[120px]">
                                <span className="text-[10px] text-slate-400 font-bold   mb-0.5">Nominal Komisi</span>
                                <span className="font-bold text-red-600 text-sm">
                                    {formatRupiah(item.nominal)}
                                </span>
                            </div>
                        </div>

                        <div ref={iconRef} className="md:hidden text-slate-400 p-1 flex-shrink-0 transition-transform duration-200">
                            <ChevronDown className="w-4 h-4" />
                        </div>
                    </div>
                </td>
            </tr>

            <tr className="md:hidden bg-slate-50/50">
                <td className="p-0 border-none">
                    <div ref={drawerRef} className="w-full opacity-0 origin-top overflow-hidden">
                        <div className="px-4 pb-4 pt-2 grid grid-cols-2 gap-x-4 gap-y-4 text-xs border-b border-slate-100 items-end">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-slate-400 font-bold  ">Nama Konsumen</span>
                                <span className="font-bold text-slate-800 text-xs">
                                    {item.agen_id}
                                </span>
                            </div>

                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-slate-400 font-bold  ">Nominal Komisi</span>
                                <span className="font-bold text-red-600 text-xs">
                                    {formatRupiah(item.nominal)}
                                </span>
                            </div>

                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-slate-400 font-bold  ">Metode Pembayaran</span>
                                <span className="font-bold text-slate-800 text-xs ">
                                    {item.order.order_type}
                                </span>
                            </div>

                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-slate-400 font-bold  ">Tanggal</span>
                                <span className="font-bold text-slate-600 text-xs">
                                    {item.updated_at || "-"}
                                </span>
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        </>
    );
}