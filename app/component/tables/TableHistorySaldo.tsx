'use client'

import { saldoServices } from '@/app/data/services/saldo.service';
import { PenarikanItem } from '@/app/data/types/saldo.types';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';


interface TableRowStockSaldoProps {
    saldo: PenarikanItem;
    globalIndex: number;
    formatRupiah: (value: number) => string;
    formatDate: (isoString: string) => string;
}


function LocalTableRowStockSaldo({ saldo, globalIndex, formatRupiah, formatDate }: TableRowStockSaldoProps) {
    return (
        <tr className="hover:bg-gray-50 transition-colors border-b border-gray-100">
            <td className="py-3 px-4 text-center text-xs text-gray-500 font-medium">
                {formatDate(saldo.created_at)}
            </td>
            <td className="py-3 px-4 text-center font-bold text-xs text-slate-900">
                {formatRupiah(saldo.nominal)}
            </td>
            <td className="py-3 px-4 text-center text-xs text-gray-600">
                <span className="font-bold">{saldo.bank}</span> - {saldo.no_rekening} ({saldo.nama_di_rekening})
            </td>
            <td className="py-3 px-4 text-center text-xs">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${saldo.status === 'sukses'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-700'
                    }`}>
                    {saldo.status}
                </span>
            </td>
        </tr>
    );
}

export default function TableHistorySaldo() {
    const [currentPage, setCurrentPage] = useState<number>(1);
    const itemsPerPage = 5;

    const { data: serverResponse, isLoading, isError } = useQuery({
        queryKey: ['saldoPenarikanHistory', currentPage],
        queryFn: () => saldoServices.getPenarikanHistory(currentPage, itemsPerPage),
        placeholderData: (previousData) => previousData,
    });

    const formatRupiah = (value: number): string => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(value);
    };

    const formatDate = (isoString: string): string => {
        try {
            const date = new Date(isoString);
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            return `${day}:${month}:${year}`;
        } catch {
            return '--:--:----';
        }
    };

    const resultData = serverResponse?.data;
    const penarikanList = resultData?.result ?? [];
    const totalPages = resultData?.last_page ?? 1;

    const indexOfFirstItem = ((resultData?.current_page ?? 1) - 1) * itemsPerPage;

    return (
        <div className="w-full bg-white rounded-xl border border-black/30 overflow-hidden flex flex-col relative pb-16">
            <header className="w-full px-4 py-2 border-b border-black/20 font-medium flex flex-row items-center justify-start text-black/80 select-none">
                Riwayat Penarikan Saldo
            </header>

            <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm table-fixed md:table-auto">
                    <thead>
                        <tr className="border-b border-gray-300 text-sm font-bold text-black/90 bg-gray-50 select-none">
                            <th className="py-2 px-4 text-center md:w-auto w-full">Tanggal</th>
                            <th className="py-2 px-4 text-center">Nominal</th>
                            <th className="py-2 px-4 text-center">Bank Tujuan</th>
                            <th className="py-2 px-4 text-center md:w-auto w-full">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                        {isLoading ? (
                            <tr>
                                <td colSpan={4} className="py-12 px-4 text-center text-gray-400 font-normal">
                                    <div className="flex items-center justify-center gap-2 text-xs">
                                        <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                                        Memuat riwayat saldo agen...
                                    </div>
                                </td>
                            </tr>
                        ) : isError ? (
                            <tr>
                                <td colSpan={4} className="py-12 px-4 text-center text-red-500 text-xs font-semibold">
                                    Gagal memuat sinkronisasi riwayat transaksi dari server.
                                </td>
                            </tr>
                        ) : penarikanList.length > 0 ? (
                            penarikanList.map((item: PenarikanItem, index: number) => (
                                <LocalTableRowStockSaldo
                                    key={item.id}
                                    saldo={item}
                                    globalIndex={indexOfFirstItem + index + 1}
                                    formatRupiah={formatRupiah}
                                    formatDate={formatDate}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="py-12 px-4 text-center text-gray-400 font-normal text-xs">
                                    Tidak ada data riwayat penarikan terdaftar.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* FLOATING CONTROLLER PAGINATION */}
            <div className="absolute bottom-2 right-5 bg-white/90 border border-black/30 px-4 py-2 rounded-full flex items-center gap-4 z-10 transition-all duration-200">
                <button
                    type="button"
                    disabled={currentPage === 1 || isLoading}
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <span className="text-xs font-bold flex flex-row items-center justify-center gap-2 select-none">
                    <p className="py-1 px-2 flex flex-col items-center bg-black/70 rounded-full text-white">{currentPage}</p> dari
                    <p className="py-1 px-2 flex flex-col items-center bg-black/10 rounded-full text-black/50">{totalPages}</p>
                </span>

                <button
                    type="button"
                    disabled={currentPage === totalPages || isLoading}
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
}