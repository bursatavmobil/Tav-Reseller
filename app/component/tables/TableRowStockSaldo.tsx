'use client'

import { useRowDrawerAnimation } from "@/app/animations/use-raw-drawer-motion";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface SaldoItem {
    id: number | null;
    tanggal: string;
    nominal: number;
    bank_tujuan: string;
    status: 'success' | 'requested';
}

interface TableRowProps {
    saldo: SaldoItem;
    globalIndex: number;
    formatRupiah: (value: number) => string;
}

export default function TableRowStockSaldo({ saldo, globalIndex, formatRupiah }: Readonly<TableRowProps>) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showAccountNumber, setShowAccountNumber] = useState(false);
    const { drawerRef, iconRef } = useRowDrawerAnimation(isExpanded);

    const handleMainRowClick = () => {
        setIsExpanded(!isExpanded);
    };

    const toggleEye = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowAccountNumber(!showAccountNumber);
    };

    const formatBankTujuan = (text: string) => {
        if (!text) return "";

        const parts = text.split(" ");
        if (parts.length < 2) return text;

        const bankName = parts[0];
        const accountNumber = parts.slice(1).join(" ");

        if (showAccountNumber) {
            return `${bankName} ${accountNumber}`;
        }

        const maskedNumber = "***" + accountNumber.substring(5);
        return `${bankName} ${maskedNumber}`;
    };

    return (
        <>
            <tr
                onClick={handleMainRowClick}
                className="hover:bg-gray-50/70 border-b border-gray-100 transition-colors cursor-pointer"
            >

                <td className="py-4 px-4 text-xs">
                    <div className="flex items-center gap-3">
                        <div className="flex flex-col min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-bold text-xs sm:text-sm text-gray-900 truncate">
                                    {saldo.tanggal}
                                </h3>
                                <div ref={iconRef} className="md:hidden text-gray-400 p-1 flex-shrink-0 transition-transform duration-200">
                                    <ChevronDown className="w-4 h-4" />
                                </div>
                            </div>
                            <span className="md:hidden text-[11px] text-gray-500 font-bold mt-0.5">
                                {formatRupiah(saldo.nominal)}
                            </span>
                        </div>
                    </div>
                </td>

                <td className="py-4 px-4 text-center hidden md:table-cell font-bold text-gray-900">
                    {formatRupiah(saldo.nominal)}
                </td>

                <td className="py-4 px-4 hidden md:table-cell text-xs text-gray-600 font-semibold">
                    <div className="flex items-center justify-center gap-2">
                        <span>{formatBankTujuan(saldo.bank_tujuan)}</span>
                        <button
                            type="button"
                            onClick={toggleEye}
                            className="text-gray-400 hover:text-gray-600 p-1 rounded transition-colors cursor-pointer"
                        >
                            {showAccountNumber ? (
                                <EyeOff className="w-3.5 h-3.5" />
                            ) : (
                                <Eye className="w-3.5 h-3.5" />
                            )}
                        </button>
                    </div>
                </td>

                <td className="py-4 px-4 text-center">
                    <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${saldo.status === "success"
                        ? "text-green-600 border-green-300/80 bg-green-50/50"
                        : "text-blue-600 border-blue-300/80 bg-blue-50/50"
                        }`}>
                        {saldo.status === "requested" ? "Diproses" : "Selesai"}
                    </span>
                </td>
            </tr>

            <tr className="md:hidden bg-gray-50/50">
                <td colSpan={4} className="p-0 border-none">
                    <div ref={drawerRef} className="w-full opacity-0 origin-top overflow-hidden">
                        <div className="px-4 pb-4 pt-2 grid grid-cols-2 gap-x-4 gap-y-4 text-xs border-b border-gray-100 items-end">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-[10px] text-gray-400 font-medium ">Rekening Tujuan</span>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className="font-bold text-gray-800 text-xs">
                                        {formatBankTujuan(saldo.bank_tujuan)}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={toggleEye}
                                        className="text-gray-400 hover:text-gray-600 p-0.5 rounded transition-colors cursor-pointer"
                                    >
                                        {showAccountNumber ? (
                                            <EyeOff className="w-3.5 h-3.5" />
                                        ) : (
                                            <Eye className="w-3.5 h-3.5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1 items-start justify-center">
                                <span className="text-[10px] text-gray-400 font-medium">Status Transaksi</span>
                                <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${saldo.status === "success"
                                    ? "text-green-600 border-green-300/80 bg-green-50/50"
                                    : "text-blue-600 border-blue-300/80 bg-blue-50/50"
                                    }`}>
                                    {saldo.status === "requested" ? "Diproses" : "Selesai"}
                                </span>
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        </>
    );
}