'use client'

import { profileService } from '@/app/data/services/profile.service';
import { JenisKelamin, KycFormFields, ProfileApiErrorData, UpdateProfilePayload } from '@/app/data/types/profile.type';
import { useAlertStore } from '@/app/store/use-alert-store';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Loader2, Phone, ShieldCheck, Upload, User } from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';


interface AgenKycDataFromApi {
    no_whatsapp_darurat?: string;
    bank?: string;
    nama_di_rekening?: string;
    no_rekening?: string;
    foto_ktp?: string;
    foto_formal?: string;
    foto_kk?: string;
    nomor_ktp?: string;
    jenis_kelamin?: JenisKelamin;
    tempat_lahir?: string;
    tanggal_lahir?: string;
    sub_district_id?: number | string;
    rt?: string;
    rw?: string;
    alamat?: string;
}

export default function FormPengaturan() {
    const showAlert = useAlertStore((state) => state.showAlert);
    const isDataInitialized = useRef<boolean>(false);

    
    const { data: profileResponse, isLoading: isLoadingProfile } = useQuery({
        queryKey: ['profileData'],
        queryFn: () => profileService.getProfile(),
    });

    const profileData = profileResponse?.data;

    
    const dbAgenData = (profileData?.agen_data as AgenKycDataFromApi) || {};

    
    const hasExistingKyc = !!dbAgenData.nomor_ktp;

    
    const [customName, setCustomName] = useState<string | null>(null);
    const [customPhone, setCustomPhone] = useState<string | null>(null);

    
    const [kycForm, setKycForm] = useState<KycFormFields>({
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
        sub_district_id: '',
        rt: '',
        rw: '',
        alamat: ''
    });

   
    useEffect(() => {
        if (profileData?.agen_data && !isDataInitialized.current) {
            const apiData = profileData.agen_data as AgenKycDataFromApi;

            setKycForm({
                no_whatsapp_darurat: apiData.no_whatsapp_darurat || '',
                bank: apiData.bank || '',
                nama_di_rekening: apiData.nama_di_rekening || '',
                no_rekening: apiData.no_rekening || '',

                foto_ktp: null,
                foto_formal: null,
                foto_kk: null,

                nomor_ktp: apiData.nomor_ktp || '',
                jenis_kelamin: apiData.jenis_kelamin || "laki-laki",
                tempat_lahir: apiData.tempat_lahir || '',
                tanggal_lahir: apiData.tanggal_lahir || '',
                // PERBAIKAN: Memastikan nilai number dari API dikonversi menjadi string dengan aman untuk state form input
                sub_district_id: apiData.sub_district_id !== undefined && apiData.sub_district_id !== null
                    ? String(apiData.sub_district_id)
                    : '',
                rt: apiData.rt || '',
                rw: apiData.rw || '',
                alamat: apiData.alamat || ''
            });

            isDataInitialized.current = true;
        }
    }, [profileData]);

    const activeName = customName ?? profileData?.name ?? '';
    const activePhone = customPhone ?? profileData?.no_whatsapp ?? '';

    const updateProfileMutation = useMutation({
        mutationFn: (payload: UpdateProfilePayload) => profileService.updateProfile(payload),
        onSuccess: (res) => {
            showAlert('success', res.text || 'Profil berhasil diperbarui.', 'Success');
        },
        onError: (err: AxiosError<ProfileApiErrorData>) => {
            const errMsg = err.response?.data?.text || 'Gagal menyimpan pembaruan profil.';
            showAlert('error', errMsg, String(err.response?.status || '500'));
        }
    });

    const submitKycMutation = useMutation({
        mutationFn: (payload: KycFormFields) => profileService.submitKyc(payload),
        onSuccess: (res) => {
            showAlert('success', res.text || 'Dokumen Verifikasi KYC Berhasil diunggah.', 'Success');
        },
        onError: (err: AxiosError<ProfileApiErrorData>) => {
            const errMsg = err.response?.data?.text || 'Gagal memproses dokumen KYC.';
            showAlert('error', errMsg, String(err.response?.status || '500'));
        }
    });

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setKycForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>, fieldName: 'foto_ktp' | 'foto_formal' | 'foto_kk') => {
        if (e.target.files && e.target.files[0]) {
            const fileObj = e.target.files[0];
            setKycForm((prev) => ({ ...prev, [fieldName]: fileObj }));
        }
    };

    const handleProfileSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!activeName || !activePhone) {
            showAlert('error', 'Nama dan No Whatsapp tidak boleh kosong.', 'Validation');
            return;
        }
        updateProfileMutation.mutate({ name: activeName, no_whatsapp: activePhone });
    };

    const handleKycSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!hasExistingKyc && (!kycForm.foto_ktp || !kycForm.foto_formal)) {
            showAlert('error', 'Harap lampirkan Foto KTP dan Foto KTP Selfie Anda.', 'Validation');
            return;
        }

        submitKycMutation.mutate(kycForm);
    };

    if (isLoadingProfile) {
        return (
            <div className="w-full flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-red-500" />
                <span className="ml-2 text-xs font-bold text-gray-500">
                    Memuat data ...
                </span>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 p-1 text-xs text-gray-700">
            <div>
                <div className="flex items-center gap-2 pb-4 mb-4 border-b border-gray-100">
                    <span className="px-3 py-3 rounded-full border border-black/30 flex flex-col items-center justify-center">
                        <User className="w-4 h-4 text-gray-800 " />
                    </span>
                    <h3 className="text-sm font-bold text-gray-900">Ubah Data Akun Utama</h3>
                </div>
                <form onSubmit={handleProfileSubmit} className="space-y-4 rounded-lg p-6 shadow-sm bg-white border border-gray-200 ">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="font-semibold text-gray-400">Nama Lengkap</label>
                            <input
                                type="text"
                                value={activeName}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => setCustomName(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 transition-colors"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-semibold text-gray-400">No. WhatsApp</label>
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    value={activePhone}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setCustomPhone(e.target.value)}
                                    className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 transition-colors"
                                />
                                <Phone className="w-3.5 h-3.5 text-gray-400 absolute right-4 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={updateProfileMutation.isPending}
                            className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-md transition-all shadow-sm flex items-center gap-1.5 disabled:bg-gray-400 cursor-pointer"
                        >
                            {updateProfileMutation.isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            Simpan Perubahan Akun
                        </button>
                    </div>
                </form>
            </div>

            <div>
                <div className="flex items-center gap-2 pb-4 mb-4 border-b border-gray-100">
                    <span className="flex flex-col items-center p-3 rounded-full justify-center border border-black/30">
                        <ShieldCheck className="w-4 h-4 text-gray-600" />
                    </span>
                    <h3 className="text-sm font-bold text-gray-900">Formulir Kelengkapan Verifikasi Data (KYC)</h3>
                </div>

                <form onSubmit={handleKycSubmit} className="space-y-5 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">No. WA Darurat</label>
                            <input
                                type="text"
                                name="no_whatsapp_darurat"
                                disabled={hasExistingKyc}
                                value={kycForm.no_whatsapp_darurat}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">Nama Bank</label>
                            <input
                                type="text"
                                name="bank"
                                disabled={hasExistingKyc}
                                value={kycForm.bank}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">Nama di Rekening</label>
                            <input
                                type="text"
                                name="nama_di_rekening"
                                disabled={hasExistingKyc}
                                value={kycForm.nama_di_rekening}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">No. Rekening</label>
                            <input
                                type="text"
                                name="no_rekening"
                                disabled={hasExistingKyc}
                                value={kycForm.no_rekening}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">Nomor KTP (NIK)</label>
                            <input
                                type="text"
                                name="nomor_ktp"
                                disabled={hasExistingKyc}
                                value={kycForm.nomor_ktp}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">Jenis Kelamin</label>
                            <select
                                name="jenis_kelamin"
                                disabled={hasExistingKyc}
                                value={kycForm.jenis_kelamin}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-white font-bold text-gray-800 focus:outline-none focus:border-gray-400 appearance-none disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            >
                                <option value="laki-laki">Laki-Laki</option>
                                <option value="perempuan">Perempuan</option>
                            </select>
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">Sub District ID</label>
                            <input
                                type="text"
                                name="sub_district_id"
                                disabled={hasExistingKyc}
                                value={kycForm.sub_district_id}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div className="sm:col-span-2 space-y-1.5">
                            <label className="font-bold text-gray-400">Tempat Lahir</label>
                            <input
                                type="text"
                                name="tempat_lahir"
                                disabled={hasExistingKyc}
                                value={kycForm.tempat_lahir}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="font-bold text-gray-400">Tanggal Lahir</label>
                            <input
                                type="date"
                                name="tanggal_lahir"
                                disabled={hasExistingKyc}
                                value={kycForm.tanggal_lahir}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1.5">
                                <label className="font-bold text-gray-400">RT</label>
                                <input
                                    type="text"
                                    name="rt"
                                    disabled={hasExistingKyc}
                                    value={kycForm.rt}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 text-center focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="font-bold text-gray-400">RW</label>
                                <input
                                    type="text"
                                    name="rw"
                                    disabled={hasExistingKyc}
                                    value={kycForm.rw}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 text-center focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="font-bold text-gray-400">Alamat Tempat Tinggal</label>
                        <input
                            type="text"
                            name="alamat"
                            disabled={hasExistingKyc}
                            value={kycForm.alamat}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-bold text-gray-800 focus:outline-none focus:border-gray-400 disabled:bg-slate-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div className="border border-dashed border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                            <span className="font-bold text-gray-500">Lampiran Dokumen Foto KTP</span>
                            <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors">
                                <Upload className="w-3.5 h-3.5 text-gray-500" />
                                Pilih File KTP
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e, 'foto_ktp')}
                                />
                            </label>
                            <span className="text-[10px] font-semibold text-gray-400">
                                {kycForm.foto_ktp ? kycForm.foto_ktp.name : (dbAgenData.foto_ktp ? 'KTP_Terverifikasi.jpeg' : 'Belum ada file dipilih')}
                            </span>
                        </div>

                        <div className="border border-dashed border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                            <span className="font-bold text-gray-500">Lampiran Foto Formal</span>
                            <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors">
                                <Upload className="w-3.5 h-3.5 text-gray-500" />
                                Pilih File - Foto Formal
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e, 'foto_formal')}
                                />
                            </label>
                            <span className="text-[10px] font-semibold text-gray-400">
                                {kycForm.foto_formal ? kycForm.foto_formal.name : (dbAgenData.foto_formal ? 'Foto_Formal_Terverifikasi.jpeg' : 'Belum ada file dipilih')}
                            </span>
                        </div>

                        <div className="border border-dashed border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col items-center justify-center space-y-2">
                            <span className="font-bold text-gray-500">Lampiran Foto KK</span>
                            <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm text-[11px] font-bold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors">
                                <Upload className="w-3.5 h-3.5 text-gray-500" />
                                Pilih File - Foto KK
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleFileChange(e, 'foto_kk')}
                                />
                            </label>
                            <span className="text-[10px] font-semibold text-gray-400">
                                {kycForm.foto_kk ? kycForm.foto_kk.name : (dbAgenData.foto_kk ? 'KK_Terverifikasi.jpeg' : 'Belum ada file dipilih')}
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-end pt-3">
                        <button
                            type="submit"
                            disabled={submitKycMutation.isPending}
                            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-all shadow-sm flex items-center gap-1.5 disabled:bg-red-400 cursor-pointer"
                        >
                            {submitKycMutation.isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            {hasExistingKyc ? 'Perbarui Berkas Verifikasi KYC' : 'Kirim Berkas Verifikasi KYC'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}