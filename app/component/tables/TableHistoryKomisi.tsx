'use client'
import { saldoServices } from '@/app/data/services/saldo.service';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import TableRowHistoryKomisi from './TableRowHistoryKomisi';

export default function TableHistoryKomisi() {
    const [page, setPage] = useState<number>(1);
    const perPage = 10;

    const { data, isLoading, isError } = useQuery({
        queryKey: ['riwayatKomisi', page],
        queryFn: () => saldoServices.getRiwayatKomisi(page, perPage),
        placeholderData: (previousData) => previousData,
    });

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(value);
    };

    const komisiList = data?.data?.result ?? [];
    const totalData = data?.data?.total_data ?? 0;
    const totalPages = data?.data?.last_page ?? 1;

    return (
        <div className="w-full bg-white rounded-xl border border-gray-300  overflow-hidden flex flex-col relative pb-20">
            <div className="w-full max-h-[480px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">
                <header className='w-full px-4 py-2 border-b border-black/20 font-medium flex flex-row items-center justify-start text-black/80'>
                    Riwayat Komisi
                </header>
                <table className="w-full border-collapse text-left text-sm table-fixed md:table-auto">
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                        {isLoading ? (
                            <tr>
                                <td className="py-12 px-4 text-center text-gray-400 font-normal">
                                    <div className="flex items-center justify-center gap-2">
                                        <Loader2 className="w-5 h-5 animate-spin text-red-600" />
                                        <span>Memuat data komisi...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : isError ? (
                            <tr>
                                <td className="py-12 px-4 text-center text-red-500 font-normal">
                                    Gagal memuat data riwayat komisi.
                                </td>
                            </tr>
                        ) : komisiList.length > 0 ? (
                            komisiList.map((item) => (
                                <TableRowHistoryKomisi
                                    key={item.id}
                                    item={item}
                                    formatRupiah={formatRupiah}
                                />
                            ))
                        ) : (
                            <tr>
                                <td className="py-12 px-4 text-center text-gray-400 font-normal">
                                    Tidak ada riwayat komisi ditemukan
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {totalData > 0 && (
                <div className="absolute bottom-2 right-4 bg-white/90 border border-black/30 px-4 py-2 rounded-full  flex items-center gap-4 z-10 transition-all duration-200">
                    <button
                        type="button"
                        disabled={page === 1}
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <span className="text-xs font-bold flex flex-row items-center justify-center gap-2 select-none">
                        <p className='py-1 px-2 flex flex-col items-center bg-black/70 rounded-full text-white'>{page}</p> dari

                        <p className='py-1 px-2 flex flex-col items-center bg-black/10 rounded-full text-black/50'>{totalPages}</p>
                    </span>

                    <button
                        type="button"
                        disabled={page === totalPages}
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
}