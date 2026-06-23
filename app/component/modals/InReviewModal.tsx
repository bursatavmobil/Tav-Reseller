'use client'

import { ClipboardCheck } from 'lucide-react'

interface ReviewModalProps {
    isOpen: boolean
    onClose: () => void
}

export default function InReviewModal({ isOpen, onClose }: ReviewModalProps) {

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">

            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" />

            <div className="relative w-full max-w-md transform overflow-hidden rounded-xl bg-white p-6 text-center shadow-2xl transition-all border border-slate-100">


                <h3 className="text-xl font-bold text-slate-900">
                    Selamat, request anda berhasil di kirim, selanjutnya akan kami review kembali.
                </h3>

                <p className="mt-3 text-sm text-slate-500 ">
                    Akun reseller Anda saat ini sedang kami review, mohon tunggu maksimal 24 jam setelah mengisi data KYC.
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-red-700 transition-colors focus:outline-none cursor-pointer"
                    >
                        <ClipboardCheck className="w-4 h-4 stroke-[2.5]" />
                        Oke
                    </button>

                </div>
            </div>
        </div>
    )
}