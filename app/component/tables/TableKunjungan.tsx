'use client'

import { visitService } from '@/app/data/services/visit.services';
import { useAlertStore } from '@/app/store/use-alert-store';
import { useQuery } from '@tanstack/react-query';
import { Loader2, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import FormModalKunjungan from '../forms/FormModalKunjungan';
type StatusKunjungan = 'Semua' | 'Aktif' | 'Batal Temu' | 'Selesai';

export interface VisitScheduleItem {
    id: number;
    agen_id: number;
    car_id: number;
    status: 'aktif' | 'batal temu' | 'selesai' | string;
    tipe: string;
    nama_konsumen: string;
    tanggal: string;
    jam: string;
    catatan: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    car?: {
        id: number;
        name: string;
        store_location_id?: number;
        brand_id?: number;
        type_id?: number;
        store_location: {
            name: string;
        }
    } | null;

}

export interface VisitSchedulesResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: {
        total_data: number;
        per_page: number;
        current_page: number;
        last_page: number;
        next_page_url: string;
        result: VisitScheduleItem[];
    };
}

export default function TableKunjungan() {
    const [activeTab, setActiveTab] = useState<StatusKunjungan>('Semua');
    const [page] = useState<number>(1);
    const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

    const showAlert = useAlertStore((state) => state.showAlert);

    const { data, isLoading, isError, error } = useQuery<VisitSchedulesResponse, Error>({
        queryKey: ['visitSchedules', page, activeTab],
        queryFn: () => visitService.getVisitSchedules(page, 10, activeTab) as unknown as Promise<VisitSchedulesResponse>,
        placeholderData: (previousData) => previousData,
    });

    useEffect(() => {
        if (isError && error) {
            showAlert('error', `Gagal memuat jadwal kunjungan: ${error.message}`);
        }
    }, [isError, error, showAlert]);

    const getStatusStyle = (status: string) => {
        const normalized = status.toLowerCase();
        switch (normalized) {
            case 'aktif':
                return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
            case 'batal temu':
                return 'bg-red-50 text-red-500 border border-red-100';
            case 'selesai':
                return 'bg-gray-100 text-gray-500 border border-gray-200';
            default:
                return 'bg-gray-100 text-gray-600 border border-gray-200';
        }
    };

    return (
        <div className="w-full bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex flex-wrap items-center gap-2">
                    {(['Semua', 'Aktif', 'Batal Temu', 'Selesai'] as StatusKunjungan[]).map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${activeTab === tab ? 'bg-gray-100 border-gray-300 text-gray-800 shadow-sm' : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={() => setIsFormOpen(true)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition-all shadow-sm cursor-pointer"
                >
                    Buat Jadwal Baru
                </button>
            </div>

            <div className="divide-y divide-gray-100 min-h-[120px] flex flex-col justify-center">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-12 text-gray-400 gap-2">
                        <Loader2 className="w-7 h-7 animate-spin text-red-500" />
                        <p className="text-xs font-medium">Memuat data jadwal...</p>
                    </div>
                ) : isError ? (
                    <div className="text-center py-10">
                        <p className="text-xs text-red-500 font-bold">Gagal memuat data jadwal kunjungan.</p>
                        <p className="text-[11px] text-gray-400 mt-1">Silahkan periksa koneksi internet Anda.</p>
                    </div>
                ) : data?.data?.result && data.data.result.length > 0 ? (
                    data.data.result.map((item: VisitScheduleItem) => (
                        <div key={item.id} className="py-5 flex items-start justify-between gap-4 first:pt-2 last:pb-2">
                            <div className="flex items-start gap-4 min-w-0">
                                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500 flex-shrink-0 border border-red-100/50 shadow-sm">
                                    <MapPin className="w-5 h-5 fill-red-500 text-white stroke-[1.5]" />
                                </div>
                                <div className="space-y-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h4 className="text-sm font-bold text-gray-900">{item.tipe}</h4>
                                        <span className="px-2 py-0.5 text-[10px] font-bold bg-red-50 text-red-500 rounded-md">
                                            {item.car?.name || `Mobil ID: ${item.car_id}`}
                                        </span>
                                    </div>
                                    <p className="text-[11px] font-semibold text-gray-400">
                                        {item.tanggal} <span className="mx-1">•</span> {item.jam.substring(0, 5)} <span className="mx-1">•</span> Konsumen: {item.nama_konsumen}
                                    </p>
                                    <p className="text-[11px] font-semibold text-gray-400">
                                        {item.car?.store_location.name}
                                    </p>
                                    {item.catatan && (
                                        <p className="text-xs text-gray-500 font-medium italic">{item.catatan}</p>
                                    )}
                                </div>
                            </div>
                            <div className="flex-shrink-0">
                                <span className={`px-3 py-1 text-[11px] font-bold rounded-full ${getStatusStyle(item.status)}`}>
                                    {item.status.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 text-gray-400 text-xs font-medium">
                        Tidak ada data jadwal kunjungan dengan status {activeTab}
                    </div>
                )}
            </div>

            <FormModalKunjungan isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                editData={null}
            />
        </div>
    );
}