'use client'

import { negotiationService } from '@/app/data/services/negotiation.service';
import { profileService } from '@/app/data/services/profile.service';
import { StockMobilReseller, stockMobilServices } from '@/app/data/services/stockmobil.service';
import { useAlertStore } from '@/app/store/use-alert-store';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ChevronDown, Loader2, Search, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface CreateNegotiationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface ApiErrorResponse {
    text?: string;
    message?: string;
}

export default function CreateNegotiationModal({ isOpen, onClose }: Readonly<CreateNegotiationModalProps>) {
    const queryClient = useQueryClient();
    const showAlert = useAlertStore((state) => state.showAlert);

    const { data: profileResponse } = useQuery({
        queryKey: ['profileData'],
        queryFn: () => profileService.getProfile(),
        enabled: isOpen,
    });

    const [searchCar, setSearchCar] = useState<string>('');
    const { data: carData, isLoading: isLoadingCars } = useQuery({
        queryKey: ['stockCarsDropdown', searchCar],
        queryFn: () => stockMobilServices.getAllStock(1, 20, searchCar),
        enabled: isOpen,
    });

    // Form States
    const [selectedCar, setSelectedCar] = useState<StockMobilReseller | null>(null);
    const [negotiatedPrice, setNegotiatedPrice] = useState<string>('');
    const [paymentType, setPaymentType] = useState<'CASH' | 'CREDIT'>('CASH');

    // UI Dropdown Custom State & Ref
    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Menangani Penutupan Dropdown saat Pengguna Klik di Luar Komponen (Outside Click)
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Mengubah Harga secara Sinkron Saat Metode Pembayaran Dipilih (Menghindari Cascading Render)
    const handlePaymentTypeChange = (type: 'CASH' | 'CREDIT') => {
        setPaymentType(type);
        if (selectedCar) {
            setNegotiatedPrice(
                type === 'CASH'
                    ? selectedCar.cash_price.toString()
                    : selectedCar.credit_price.toString()
            );
        }
    };

    // Mengubah Unit Kendaraan Terpilih Sekaligus Set Nilai Awal Harga (Menghindari Cascading Render)
    const handleSelectCar = (car: StockMobilReseller) => {
        setSelectedCar(car);
        setNegotiatedPrice(
            paymentType === 'CASH'
                ? car.cash_price.toString()
                : car.credit_price.toString()
        );
        setIsDropdownOpen(false);
    };

    // Mutation untuk Mengirimkan Data Negosiasi Baru (POST)
    const createMutation = useMutation({
        mutationFn: negotiationService.submitNegotiation,
        onSuccess: () => {
            showAlert('success', 'Pengajuan negosiasi harga berhasil dikirim.', 'SUCCESS');
            queryClient.invalidateQueries({ queryKey: ['negotiationList'] });
            setSelectedCar(null);
            setNegotiatedPrice('');
            onClose();
        },
        onError: (err: AxiosError<ApiErrorResponse>) => {
            const errorMessage = err.response?.data?.text || err.response?.data?.message || 'Gagal mengirim negosiasi.';
            showAlert('error', errorMessage, 500);
        }
    });

    if (!isOpen) return null;

    const profile = profileResponse?.data;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedCar) {
            showAlert('error', 'Silakan pilih unit kendaraan terlebih dahulu.', 'VALIDATION_ERROR');
            return;
        }
        if (!negotiatedPrice || Number(negotiatedPrice) <= 0) {
            showAlert('error', 'Masukkan nominal harga negosiasi yang valid.', 'VALIDATION_ERROR');
            return;
        }

        createMutation.mutate({
            car_id: selectedCar.id,
            bidder: profile?.name || '',
            bidder_phone: profile?.no_whatsapp || '',
            negotiated_price: Number(negotiatedPrice),
            payment_type: paymentType
        });
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 select-none">
            <div className="bg-white rounded-xl w-full max-w-md shadow-xl flex flex-col overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-slate-50">
                    <h3 className="text-xs font-semibold text-slate-800 ">Mulai Diskusi Negosiasi Unit</h3>
                    <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs font-medium">
                    <div className="grid grid-cols-2 gap-3 bg-slate-100/70 p-3 rounded-lg border border-slate-200/50">
                        <div>
                            <span className="block text-[10px] text-gray-400 font-semibold ">Nama Bidder (Agen)</span>
                            <span className="font-semibold text-gray-800 truncate block">{profile?.name || 'Memuat...'}</span>
                        </div>
                        <div>
                            <span className="block text-[10px] text-gray-400 font-semibold ">Whatsapp Agen</span>
                            <span className="font-semibold text-gray-800 truncate block">{profile?.no_whatsapp || 'Memuat...'}</span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
                        <label className="font-semibold text-slate-500">Pilih Unit Kendaraan Stok</label>
                        <div
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full px-3 py-2.5 border border-slate-200 rounded-lg bg-white flex items-center justify-between cursor-pointer font-semibold text-slate-800 min-h-[38px]"
                        >
                            <span className={selectedCar ? "text-slate-800" : "text-gray-400"}>
                                {selectedCar ? `${selectedCar.name} (${selectedCar.car_year})` : 'Cari & pilih unit mobil...'}
                            </span>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </div>


                        {isDropdownOpen && (
                            <div className="absolute top-[64px] left-0 right-0 bg-white border border-slate-200 rounded-lg shadow-xl z-20 flex flex-col max-h-56">
                                <div className="p-2 border-b border-slate-100 flex items-center gap-2 bg-slate-50">
                                    <Search className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                                    <input
                                        type="text"
                                        placeholder="Ketik nama atau tipe mobil..."
                                        value={searchCar}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchCar(e.target.value)}
                                        className="w-full bg-transparent outline-none py-0.5 font-semibold text-slate-800"
                                    />
                                </div>
                                <div className="overflow-y-auto flex-1">
                                    {isLoadingCars ? (
                                        <div className="p-3 text-center text-gray-400 flex justify-center items-center gap-1.5">
                                            <Loader2 className="w-3.5 h-3.5 animate-spin text-red-600" /> Mengambil data...
                                        </div>
                                    ) : carData?.result && carData.result.length > 0 ? (
                                        carData.result.map((car: StockMobilReseller) => (
                                            <div
                                                key={car.id}
                                                onClick={() => handleSelectCar(car)}
                                                className="px-3 py-2.5 hover:bg-slate-50 cursor-pointer font-semibold border-b border-slate-50 text-slate-700 flex flex-col gap-0.5"
                                            >
                                                <span>{car.name} ({car.car_year})</span>
                                                <span className="text-[10px] text-red-600 font-extrabold">
                                                    Cash: Rp {car.cash_price.toLocaleString('id-ID')} | Kredit: Rp {car.credit_price.toLocaleString('id-ID')}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-3 text-center text-gray-400">Unit tidak ditemukan</div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Skema Pilihan Metode Pembayaran */}
                    <div className="flex flex-col gap-1.5">
                        <label className="font-semibold text-slate-500">Metode Pembayaran</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => handlePaymentTypeChange('CASH')}
                                className={`py-2.5 font-semibold rounded-lg border transition-all cursor-pointer ${paymentType === 'CASH' ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'}`}
                            >
                                CASH
                            </button>
                            <button
                                type="button"
                                onClick={() => handlePaymentTypeChange('CREDIT')}
                                className={`py-2.5 font-semibold rounded-lg border transition-all cursor-pointer ${paymentType === 'CREDIT' ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50'}`}
                            >
                                KREDIT
                            </button>
                        </div>
                    </div>

                    {/* Input Angka Harga Pengajuan */}
                    <div className="flex flex-col gap-1.5">
                        <label className="font-semibold text-slate-500">Nominal Harga Pengajuan (Rp)</label>
                        <input
                            type="number"
                            required
                            value={negotiatedPrice}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNegotiatedPrice(e.target.value)}
                            placeholder="Masukkan nominal harga nego..."
                            className="w-full px-3 py-2.5 border border-slate-200 rounded-lg font-semibold text-slate-800 outline-none focus:border-red-600"
                        />
                        {selectedCar && (
                            <span className="text-[10px] text-gray-400 font-semibold block">
                                *Harga OTR Asli: Rp {(paymentType === 'CASH' ? selectedCar.cash_price : selectedCar.credit_price).toLocaleString('id-ID')}
                            </span>
                        )}
                    </div>

                    {/* Footer Aksi */}
                    <div className="pt-2 flex justify-end">
                        <button
                            type="submit"
                            disabled={createMutation.isPending}
                            className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer disabled:bg-red-400"
                        >
                            {createMutation.isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            Buka Diskusi Nego
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}