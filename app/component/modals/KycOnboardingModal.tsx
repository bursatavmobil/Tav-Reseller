'use client'

import { profileService } from '@/app/data/services/profile.service';
import { KycApiResponse, KycFormFields, ProfileApiErrorData } from '@/app/data/types/profile.type';
import { useAlertStore } from '@/app/store/use-alert-store';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { CheckCircle2, ChevronLeft, ChevronRight, Loader2, ShieldCheck, Upload } from 'lucide-react';
import Image from 'next/image';
import { ChangeEvent, FormEvent, useRef, useState } from 'react';

interface KycOnboardingModalProps {
    isOpen: boolean;
    onClose: () => void;
    isUpdate?: boolean;
}

export default function KycOnboardingModal({ isOpen, onClose, isUpdate = false }: Readonly<KycOnboardingModalProps>) {
    const queryClient = useQueryClient();
    const showAlert = useAlertStore((state) => state.showAlert);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const formRef = useRef<HTMLFormElement>(null);

    const [form, setForm] = useState<KycFormFields>({
        no_whatsapp_darurat: '',
        bank: '',
        nama_di_rekening: '',
        no_rekening: '',
        foto_ktp: null,
        foto_formal: null,
        foto_kk: null,
        nomor_ktp: '',
        jenis_kelamin: "laki-laki",
        tempat_lahir: '',
        tanggal_lahir: '',
        sub_district_id: '1',
        rt: '',
        rw: '',
        alamat: ''
    });

    const submitKycMutation = useMutation<KycApiResponse, AxiosError<ProfileApiErrorData>, KycFormFields>({
        mutationFn: (payload: KycFormFields) => {
            if (isUpdate) {
                return profileService.updateKyc(payload);
            }
            return profileService.submitKyc(payload);
        },
        onSuccess: (res) => {
            const successMsg = res.message || res.text || (isUpdate
                ? 'Data perbaikan verifikasi KYC Anda berhasil diperbarui.'
                : 'Data KYC onboarding Anda berhasil disimpan.'
            );
            showAlert('success', successMsg, res.code);
            queryClient.invalidateQueries({ queryKey: ['profileData'] });
            onClose();
        },
        onError: (err) => {
            const errMsg = err.response?.data?.text || err.response?.data?.message || 'Terjadi kesalahan saat memproses data.';
            const errStatus = err.response?.data?.code || err.response?.status || 500;
            showAlert('error', errMsg, errStatus);
        }
    });

    if (!isOpen) return null;

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>): void => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>, field: 'foto_ktp' | 'foto_formal' | 'foto_kk'): void => {
        if (e.target.files && e.target.files.length > 0) {
            const selectedFile = e.target.files[0];
            setForm(prev => ({ ...prev, [field]: selectedFile }));
        }
    };

    const handleNextPage = (): void => {
        if (currentPage === 2) {
            if (!form.no_whatsapp_darurat || !form.bank || !form.nama_di_rekening || !form.no_rekening) {
                showAlert('error', 'Mohon lengkapi seluruh data kontak & perbankan terlebih dahulu.', 'VALIDATION_ERROR');
                return;
            }
        }

        if (currentPage === 3) {
            if (!form.nomor_ktp || !form.tempat_lahir || !form.tanggal_lahir || !form.alamat || !form.rt || !form.rw) {
                showAlert('error', 'Mohon lengkapi data identitas KTP & domisili secara valid.', 'VALIDATION_ERROR');
                return;
            }
        }

        setCurrentPage(prev => prev + 1);
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        if (currentPage !== 4) return;

        if (!isUpdate && (!form.foto_ktp || !form.foto_formal)) {
            showAlert('error', 'Harap lengkapi lampiran Foto KTP dan Foto Formal Anda.', 'VALIDATION_ERROR');
            return;
        }

        submitKycMutation.mutate(form);
    };

    const triggerFormSubmit = () => {
        if (formRef.current) {
            formRef.current.requestSubmit(); 
        }
    };

    const totalPages = 4;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 select-none">
            <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl flex flex-col overflow-hidden max-h-[90vh]">
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-red-600" />
                        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                            {isUpdate ? 'Perbaikan Data Verifikasi Akun' : 'Verifikasi Akun Reseller'} ({currentPage}/{totalPages})
                        </span>
                    </div>
                    <div className="flex gap-1.5">
                        {Array.from({ length: totalPages }).map((_, idx) => (
                            <div
                                key={idx + 1}
                                className={`h-2 rounded-full transition-all duration-300 ${currentPage === idx + 1 ? 'w-6 bg-red-600' : 'w-2 bg-slate-200'}`}
                            />
                        ))}
                    </div>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 flex flex-col text-xs">

                    {currentPage === 1 && (
                        <div className="flex flex-col items-center text-center my-auto py-6">
                            <div className="relative w-40 h-12 mb-6">
                                <Image src="/tav-logo.webp" alt="Tav Logo" fill className="object-contain" priority />
                            </div>
                            <CheckCircle2 className={`w-12 h-12 mb-3 ${isUpdate ? 'text-amber-500' : 'text-green-500'}`} />
                            <h2 className="text-base font-black text-slate-900 tracking-tight">
                                {isUpdate ? 'Formulir Peninjauan Kembali Akun' : 'Selamat Datang di Tav Mobil Indonesia!'}
                            </h2>
                            <p className="text-[11px] text-slate-500 max-w-sm mt-2 leading-relaxed">
                                {isUpdate ? (
                                    'Silakan perbarui atau lengkapi kembali berkas identitas kemitraan Anda secara valid untuk mempermudah tim verifikator kami meninjau ulang penangguhan akun Anda.'
                                ) : (
                                    'Akun Anda berhasil terdaftar. Untuk mulai mengakses fitur dashboard, melakukan penawaran, serta mencairkan komisi komparasi agen, mohon lengkapi data identitas KYC Anda terlebih dahulu.'
                                )}
                            </p>
                        </div>
                    )}

                    {currentPage === 2 && (
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-800 border-l-2 border-red-600 pl-2 mb-3">Part 1: Informasi Kontak & Perbankan</h3>
                            <div className="flex flex-col gap-1.5">
                                <label className="font-bold text-slate-400">No. WhatsApp Darurat</label>
                                <input type="text" required name="no_whatsapp_darurat" value={form.no_whatsapp_darurat} onChange={handleInputChange} placeholder="Contoh: 08123456789" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="font-bold text-slate-400">Nama Bank</label>
                                <input type="text" required name="bank" value={form.bank} onChange={handleInputChange} placeholder="Contoh: BCA / Mandiri / BRI" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">Nama Pemilik Rekening</label>
                                    <input type="text" required name="nama_di_rekening" value={form.nama_di_rekening} onChange={handleInputChange} placeholder="Sesuai buku tabungan" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">Nomor Rekening Bank</label>
                                    <input type="text" required name="no_rekening" value={form.no_rekening} onChange={handleInputChange} placeholder="Masukkan nomor rekening" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                                </div>
                            </div>
                        </div>
                    )}

                    {currentPage === 3 && (
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-800 border-l-2 border-red-600 pl-2 mb-3">Part 2: Data Identitas KTP & Domisili</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">Nomor KTP (NIK)</label>
                                    <input type="text" required maxLength={16} name="nomor_ktp" value={form.nomor_ktp} onChange={handleInputChange} placeholder="16 digit NIK" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">Jenis Kelamin</label>
                                    <select name="jenis_kelamin" value={form.jenis_kelamin} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none bg-white">
                                        <option value="laki-laki">Laki-Laki</option>
                                        <option value="perempuan">Perempuan</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">Tempat Lahir</label>
                                    <input type="text" required name="tempat_lahir" value={form.tempat_lahir} onChange={handleInputChange} placeholder="Kota lahir" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">Tanggal Lahir</label>
                                    <input type="date" required name="tanggal_lahir" value={form.tanggal_lahir} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                                </div>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="font-bold text-slate-400">Alamat Tempat Tinggal</label>
                                <input type="text" required name="alamat" value={form.alamat} onChange={handleInputChange} placeholder="Alamat lengkap sesuai KTP" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 focus:outline-none" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">RT</label>
                                    <input type="text" required name="rt" value={form.rt} onChange={handleInputChange} placeholder="001" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 text-center focus:outline-none" />
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <label className="font-bold text-slate-400">RW</label>
                                    <input type="text" required name="rw" value={form.rw} onChange={handleInputChange} placeholder="002" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg font-bold text-slate-800 text-center focus:outline-none" />
                                </div>
                            </div>
                        </div>
                    )}

                    {currentPage === 4 && (
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold text-slate-800 border-l-2 border-red-600 pl-2 mb-3">Part 3: Unggah Berkas & Dokumen</h3>
                            <div className="flex flex-col gap-1.5">
                                <label className="font-bold text-slate-500">Lampiran Dokumen Foto KTP</label>
                                <div className="border border-dashed border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                                    <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-gray-100">
                                        <Upload className="w-3.5 h-3.5 text-gray-500" /> Pilih File KTP
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'foto_ktp')} />
                                    </label>
                                    <span className="text-[10px] font-semibold text-gray-400 truncate max-w-xs">
                                        {form.foto_ktp ? form.foto_ktp.name : (isUpdate ? 'Gunakan berkas sebelumnya (Opsional)' : 'Belum ada file dipilih')}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="font-bold text-slate-500">Lampiran Foto Formal</label>
                                <div className="border border-dashed border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                                    <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-gray-100">
                                        <Upload className="w-3.5 h-3.5 text-gray-500" /> Pilih File - Foto Formal
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'foto_formal')} />
                                    </label>
                                    <span className="text-[10px] font-semibold text-gray-400 truncate max-w-xs">
                                        {form.foto_formal ? form.foto_formal.name : (isUpdate ? 'Gunakan berkas sebelumnya (Opsional)' : 'Belum ada file dipilih')}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="font-bold text-slate-500">Lampiran Foto KK</label>
                                <div className="border border-dashed border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                                    <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-gray-100">
                                        <Upload className="w-3.5 h-3.5 text-gray-500" /> Pilih File - Foto KK
                                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, 'foto_kk')} />
                                    </label>
                                    <span className="text-[10px] font-semibold text-gray-400 truncate max-w-xs">
                                        {form.foto_kk ? form.foto_kk.name : (isUpdate ? 'Gunakan berkas sebelumnya (Opsional)' : 'Belum ada file dipilih')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </form>

                <div className="flex items-center justify-between p-6 bg-white border-t border-slate-100">
                    <button
                        type="button"
                        disabled={currentPage === 1 || submitKycMutation.isPending}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                        className="flex items-center gap-1 px-4 py-2 font-bold text-slate-500 hover:text-slate-800 disabled:opacity-40 cursor-pointer"
                    >
                        <ChevronLeft className="w-4 h-4" /> Kembali
                    </button>

                    {currentPage < totalPages ? (
                        <button
                            type="button"
                            onClick={handleNextPage}
                            className="flex items-center gap-1 px-5 py-2.5 bg-gray-900 hover:bg-black text-white font-bold rounded-md transition-all shadow-sm cursor-pointer"
                        >
                            Lanjut <ChevronRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={triggerFormSubmit}
                            disabled={submitKycMutation.isPending}
                            className="flex items-center gap-1.5 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-md transition-all shadow-sm cursor-pointer disabled:bg-red-400"
                        >
                            {submitKycMutation.isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            {isUpdate ? 'Perbarui Berkas Verifikasi' : 'Kirim Berkas Verifikasi KYC'}
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
}