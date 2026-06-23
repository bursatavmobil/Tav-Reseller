'use client'

import Config from '@/app/data/services/config';
import { CarPaginationData, StockMobilReseller, stockMobilServices } from '@/app/data/services/stockmobil.service';
import { useAlertStore } from '@/app/store/use-alert-store';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';
import { Calendar, ChevronDown, Clock, Loader2, Search, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';

export type TipeKunjungan = 'Transaksi Unit' | 'Test Drive' | 'Negosiasi' | 'Lainnya';

export interface CarOption {
    id: number;
    name: string;
}

export interface VisitDataEdit {
    id?: number;
    car_id?: number;
    mobil_name?: string;
    tipe: string;
    nama_konsumen: string;
    tanggal: string;
    jam: string;
    catatan?: string;
}

export interface VisitFormPayload {
    id?: number;
    car_id: number;
    tipe: TipeKunjungan;
    nama_konsumen: string;
    tanggal: string;
    jam: string;
    catatan: string | null;
}

interface FormModalKunjunganProps {
    isOpen: boolean;
    onClose: () => void;
    editData: VisitDataEdit | null;
}

export default function FormModalKunjungan({ isOpen, onClose, editData }: Readonly<FormModalKunjunganProps>) {
    // State Utama Form
    const [tipe, setTipe] = useState<TipeKunjungan>('Transaksi Unit');
    const [selectedCar, setSelectedCar] = useState<CarOption | null>(null);
    const [namaKonsumen, setNamaKonsumen] = useState<string>('');
    const [tanggal, setTanggal] = useState<string>('');
    const [jam, setJam] = useState<string>('');
    const [catatan, setCatatan] = useState<string>('');

    // State Pendukung Dropdown Mobil
    const [searchCarQuery, setSearchCarQuery] = useState<string>('');
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const queryClient = useQueryClient();
    const showAlert = useAlertStore((state) => state.showAlert);

    // SOLUSI UTLAK CASCADING RENDERS: Sinkronisasi data form saat fase render berjalan (Murni tanpa useEffect)
    const [prevIsOpen, setPrevIsOpen] = useState<boolean>(false);
    const [prevEditId, setPrevEditId] = useState<number | undefined>(undefined);

    if (isOpen !== prevIsOpen || editData?.id !== prevEditId) {
        setPrevIsOpen(isOpen);
        setPrevEditId(editData?.id);

        if (isOpen) {
            if (editData) {
                setTipe((editData.tipe as TipeKunjungan) || 'Transaksi Unit');
                setSelectedCar(editData.car_id ? { id: editData.car_id, name: editData.mobil_name || `Mobil ID: ${editData.car_id}` } : null);
                setNamaKonsumen(editData.nama_konsumen || '');
                setTanggal(editData.tanggal || '');
                setJam(editData.jam ? editData.jam.substring(0, 5) : '');
                setCatatan(editData.catatan || '');
            } else {
                // Reset Form jika membuka modal tambah baru
                setTipe('Transaksi Unit');
                setSelectedCar(null);
                setNamaKonsumen('');
                setTanggal('');
                setJam('');
                setCatatan('');
            }
            setSearchCarQuery('');
        }
    }

    // Fetch data opsi mobil menggunakan React Query (Aktif hanya jika modal terbuka)
    const { data: carData, isLoading: isLoadingCars } = useQuery<CarPaginationData | StockMobilReseller[] | null>({
        queryKey: ['carOptionsSearch', searchCarQuery],
        queryFn: () => stockMobilServices.getAllStock(1, 20, searchCarQuery, 'AVAILABLE'),
        enabled: isOpen,
    });

    // Mengurai hasil data mobil dari API secara aman
    const getCarOptions = (): CarOption[] => {
        if (!carData) return [];
        if (Array.isArray(carData)) {
            return carData.map(car => ({
                id: car.id,
                name: `${car.name} (${car.car_year || ''}) - ${car.no_plat}`
            }));
        }
        if ('result' in carData && Array.isArray(carData.result)) {
            return carData.result.map(car => ({
                id: car.id,
                name: `${car.name} (${car.car_year || ''}) - ${car.no_plat}`
            }));
        }
        return [];
    };

    const carOptions = getCarOptions();

    // Effect murni non-state update: Menutup dropdown saat klik di luar area komponen
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Mutation Handler menggunakan Axios untuk Create/Update data
    const mutation = useMutation({
        mutationFn: async (payload: VisitFormPayload) => {
            const BASE_URL = Config();
            if (payload.id) {
                return await axios.put(`${BASE_URL}/v1/agen/visit-schedule/update`, payload);
            } else {
                return await axios.post(`${BASE_URL}/v1/agen/visit-schedule/store`, payload);
            }
        },
        onSuccess: (response) => {
            if (response.data?.status) {
                showAlert('success', editData?.id ? 'Jadwal kunjungan berhasil diperbarui!' : 'Jadwal kunjungan berhasil diajukan!');
                queryClient.invalidateQueries({ queryKey: ['visitSchedules'] });
                onClose();
            } else {
                showAlert('error', response.data?.text || 'Terjadi kesalahan sistem.');
            }
        },
        onError: (error: AxiosError<{ text?: string }>) => {
            const errorMessage = error.response?.data?.text || 'Gagal memproses jadwal kunjungan.';
            showAlert('error', errorMessage);
        }
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (!selectedCar) {
            showAlert('error', 'Silakan pilih unit mobil terlebih dahulu.');
            return;
        }
        if (!namaKonsumen.trim()) {
            showAlert('error', 'Nama konsumen wajib diisi.');
            return;
        }
        if (!tanggal) {
            showAlert('error', 'Tanggal kunjungan wajib diisi.');
            return;
        }
        if (!jam) {
            showAlert('error', 'Jam kunjungan wajib diisi.');
            return;
        }

        const payload: VisitFormPayload = {
            car_id: selectedCar.id,
            tipe: tipe,
            nama_konsumen: namaKonsumen,
            tanggal: tanggal,
            jam: jam.includes(':') && jam.split(':').length === 2 ? `${jam}:00` : jam,
            catatan: catatan.trim() ? catatan : null
        };

        if (editData?.id) {
            payload.id = editData.id;
        }

        mutation.mutate(payload);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 select-none animate-fadeIn">
            <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-xl border border-gray-100 flex flex-col max-h-[90vh]">

                {/* Header Modal */}
                <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="text-base font-extrabold text-gray-900 tracking-tight">
                        {editData?.id ? 'Edit Jadwal Kunjungan' : 'Ajukan Jadwal Kunjungan'}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer p-1 rounded-lg hover:bg-gray-100"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 overflow-y-auto flex-1">

                    {/* Tipe Kunjungan */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-700">Tipe Kunjungan</label>
                        <div className="grid grid-cols-2 gap-2">
                            {(['Transaksi Unit', 'Test Drive', 'Negosiasi', 'Lainnya'] as TipeKunjungan[]).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setTipe(item)}
                                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${tipe === item
                                            ? 'bg-red-50 text-red-600 border-red-500 shadow-sm'
                                            : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Dropdown Mobil Pilihan */}
                    <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
                        <label className="text-xs font-bold text-gray-700">Pilih Unit Mobil</label>
                        <div
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-200 text-xs font-medium cursor-pointer hover:bg-gray-50/50 transition-colors bg-white"
                        >
                            <span className={selectedCar ? 'text-gray-900 font-semibold' : 'text-gray-400'}>
                                {selectedCar ? selectedCar.name : 'Cari dan pilih mobil...'}
                            </span>
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </div>

                        {isDropdownOpen && (
                            <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-[10000] overflow-hidden flex flex-col max-h-[220px]">
                                <div className="p-2 border-b border-gray-100 bg-gray-50/50 flex items-center gap-2">
                                    <Search className="w-3.5 h-3.5 text-gray-400 ml-1.5 flex-shrink-0" />
                                    <input
                                        type="text"
                                        placeholder="Ketik tipe / nama mobil..."
                                        value={searchCarQuery}
                                        onChange={(e) => setSearchCarQuery(e.target.value)}
                                        className="w-full bg-transparent text-xs border-none outline-none p-1 text-gray-800"
                                    />
                                    {searchCarQuery && (
                                        <X className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-pointer" onClick={() => setSearchCarQuery('')} />
                                    )}
                                </div>
                                <div className="overflow-y-auto flex-1 divide-y divide-gray-50">
                                    {isLoadingCars ? (
                                        <div className="p-4 text-center text-xs text-gray-400 flex items-center justify-center gap-1.5 font-medium">
                                            <Loader2 className="w-3.5 h-3.5 animate-spin text-gray-500" />
                                            Memuat Data Mobil...
                                        </div>
                                    ) : carOptions.length > 0 ? (
                                        carOptions.map((car) => (
                                            <div
                                                key={car.id}
                                                onClick={() => {
                                                    setSelectedCar(car);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className={`p-3 text-xs text-gray-700 hover:bg-red-50 hover:text-red-600 font-medium cursor-pointer transition-colors ${selectedCar?.id === car.id ? 'bg-red-50/40 text-red-600 font-bold' : ''}`}
                                            >
                                                {car.name}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-4 text-center text-xs text-gray-400 font-normal">
                                            Tidak ada unit mobil ditemukan.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Nama Konsumen */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-700">Nama Konsumen</label>
                        <input
                            type="text"
                            placeholder="Masukkan nama lengkap konsumen"
                            value={namaKonsumen}
                            onChange={(e) => setNamaKonsumen(e.target.value)}
                            className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/20 transition-all bg-white text-gray-900"
                        />
                    </div>

                    {/* Tanggal & Jam */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700">Tanggal Kunjungan</label>
                            <div className="relative">
                                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                <input
                                    type="date"
                                    value={tanggal}
                                    onChange={(e) => setTanggal(e.target.value)}
                                    className="w-full pl-10 pr-3 p-3 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/20 transition-all bg-white text-gray-900"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700">Jam Kunjungan</label>
                            <div className="relative">
                                <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                                <input
                                    type="time"
                                    value={jam}
                                    onChange={(e) => setJam(e.target.value)}
                                    className="w-full pl-10 pr-3 p-3 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/20 transition-all bg-white text-gray-900"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Catatan Kunjungan */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-700">Catatan (Opsional)</label>
                        <textarea
                            rows={3}
                            placeholder="Tambahkan detail atau kebutuhan khusus konsumen..."
                            value={catatan}
                            onChange={(e) => setCatatan(e.target.value)}
                            className="w-full p-3 rounded-xl border border-gray-200 text-xs font-medium outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500/20 transition-all bg-white text-gray-900 resize-none"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-2 mt-auto">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={mutation.isPending}
                            className="flex-1 py-3 border border-gray-300 hover:bg-gray-50 text-gray-800 font-extrabold rounded-lg transition-all cursor-pointer text-center text-xs disabled:opacity-50"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={mutation.isPending}
                            className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-lg transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer text-xs disabled:bg-red-400"
                        >
                            {mutation.isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Memproses...
                                </>
                            ) : (
                                editData?.id ? 'Simpan Perubahan' : 'Ajukan Jadwal'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}