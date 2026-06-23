'use client'

import gsap from 'gsap'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

interface ModalSuccessPenarikanProps {
    isOpen: boolean
    onClose: () => void
}

export default function ModalSuccessPenarikan({ isOpen, onClose }: Readonly<ModalSuccessPenarikanProps>) {
    const backdropRef = useRef<HTMLDivElement | null>(null)
    const modalRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (isOpen) {
            // Animasi masuk menggunakan GSAP (Fade-in backdrop & Bounce-in modal)
            gsap.fromTo(backdropRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.25, ease: 'power2.out' }
            )

            gsap.fromTo(modalRef.current,
                { scale: 0.4, opacity: 0, y: -40 },
                { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'bounce.out', delay: 0.05 }
            )
        }
    }, [isOpen])

    if (!isOpen) return null

    const handleCloseWithAnimation = (): void => {
        // Animasi keluar sebelum modal di-unmount
        gsap.to(modalRef.current, {
            scale: 0.8,
            opacity: 0,
            y: 20,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => {
                gsap.to(backdropRef.current, {
                    opacity: 0,
                    duration: 0.15,
                    onComplete: onClose
                })
            }
        })
    }

    return (
        <div
            ref={backdropRef}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        >
            <div
                ref={modalRef}
                className="w-full max-w-sm bg-white border border-black/5 rounded-2xl shadow-2xl p-6 flex flex-col items-center text-center gap-5"
            >
                {/* Gold Emblem Asset Logo */}
                <div className="relative w-32 h-32 select-none pointer-events-none mt-2">
                    <Image
                        src="/badge-emblem-check.webp"
                        alt="Success Badge Emblem"
                        fill
                        priority
                        sizes="(max-width: 384px) 100vw, 128px"
                        className="object-contain"
                    />
                </div>

                {/* Typography Information */}
                <div className="flex flex-col gap-1.5 px-2">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight">
                        Berhasil Request Penarikan Saldo
                    </h2>
                    <p className="text-xs font-normal text-slate-400">
                        Proses pencairan memakan waktu max 2x24 Jam
                    </p>
                </div>

                {/* Action Button Container */}
                <div className="w-full mt-2">
                    <button
                        type="button"
                        onClick={handleCloseWithAnimation}
                        className="w-full py-2.5 text-xs font-semibold bg-red-700 hover:bg-red-800 text-white rounded-xl transition-all active:scale-[0.99]"
                    >
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    )
}