'use client'

import { ClipboardCheck, LogOut, ShieldAlert } from 'lucide-react'

interface BannedModalProps {
    isOpen: boolean
    onConfirmLogout: () => void
    onOpenOnboarding: () => void
}

export default function BannedModal({ isOpen, onConfirmLogout, onOpenOnboarding }: BannedModalProps) {

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" />

            <div className="relative w-full max-w-md transform overflow-hidden rounded-xl bg-white p-6 text-center shadow-2xl transition-all border border-slate-100">

                <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-full  text-amber-500 mb-4 animate-pulse">
                    <ShieldAlert className="h-12 w-12 stroke-[2]" />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                    Akses Reseller Ditangguhkan
                </h3>


                <p className="mt-3 text-sm text-slate-500">
                    Akun reseller Anda saat ini ditangguhkan untuk jangka waktu yang belum ditentukan guna memastikan keamanan data dan pembaruan sistem kemitraan kami.
                </p>

                <div className="mt-4 p-4 bg-amber-50/60 rounded-xl text-xs text-left text-amber-800 border border-amber-100/70">
                    <p className="font-semibold mb-1">Ingin melanjutkan kemitraan?</p>
                    Jika Anda ingin melanjutkan status sebagai reseller resmi kami, silakan lengkapi dan kirim ulang formulir verifikasi identitas Anda.
                </div>


                <div className="mt-6 flex flex-col gap-2.5">

                    <button
                        type="button"
                        onClick={onOpenOnboarding}
                        className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-700 transition-colors focus:outline-none cursor-pointer"
                    >
                        <ClipboardCheck className="w-4 h-4 stroke-[2.5]" />
                        Isi Form KYC Kembali
                    </button>

                    <button
                        type="button"
                        onClick={onConfirmLogout}
                        className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors focus:outline-none cursor-pointer"
                    >
                        <LogOut className="w-3.5 h-3.5 stroke-[2.5]" />
                        Keluar Aplikasi
                    </button>
                </div>
            </div>
        </div>
    )
}