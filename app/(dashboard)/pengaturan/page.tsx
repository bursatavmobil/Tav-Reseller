'use client'

import FormPengaturan from '@/app/component/forms/FormPengaturan';

export default function PengaturanPage() {
    return (
        <main className="min-h-screen bg-gray-50/50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto mb-6 px-3 border-l border-black/80">
                <h1 className="text-xl font-bold text-gray-900 ">
                    Pengaturan Akun
                </h1>
                <p className="text-xs font-semibold text-gray-400 mt-0.5">
                    Kelola informasi profil dasar utama agen dan lengkapi berkas verifikasi identitas KYC Anda.
                </p>
            </div>

            <FormPengaturan />
        </main>
    );
}