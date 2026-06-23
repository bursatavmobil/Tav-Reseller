'use client'

import { profileService } from '@/app/data/services/profile.service'
import { saldoServices } from '@/app/data/services/saldo.service'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Loader2, Wallet, X } from 'lucide-react'
import { useState } from 'react'
import ModalSuccessPenarikan from '../alerts/CustomSuccessPenarikan'

interface ModalPenarikanProps {
    isOpen: boolean
    onClose: () => void
    maxSaldo: number
    formatRupiah: (value: number) => string
}

export default function ModalPenarikanSaldo({ isOpen, onClose, maxSaldo, formatRupiah }: Readonly<ModalPenarikanProps>) {
    const queryClient = useQueryClient()
    const [nominal, setNominal] = useState<string>('')
    const [errorMsg, setErrorMsg] = useState<string>('')
    const [isUbahRekeningOpen, setIsUbahRekeningOpen] = useState<boolean>(false)
    const [isSuccessOpen, setIsSuccessOpen] = useState<boolean>(false)
    const recommendationAmounts: number[] = [1000000, 2000000, 5000000]

    const { data: profileResponse, isLoading: isLoadingProfile } = useQuery({
        queryKey: ['profile-rekening'],
        queryFn: () => profileService.getProfile(),
        enabled: isOpen,
    })

    const mutation = useMutation({
        mutationFn: (amount: number) => saldoServices.createPenarikan({ nominal: amount }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['allRiwayatKomisi'] })
            queryClient.invalidateQueries({ queryKey: ['allPenarikanHistory'] })
            queryClient.invalidateQueries({ queryKey: ['allRiwayatKomisiHeader'] })
            queryClient.invalidateQueries({ queryKey: ['allPenarikanHistoryHeader'] })

            // Panggil state sukses dan reset form utama
            setIsSuccessOpen(true)
            setNominal('')
            setErrorMsg('')
            setIsUbahRekeningOpen(false)
            // Jangan panggil onClose() langsung di sini agar modal utama bisa diganti posisinya oleh modal success
        },
        onError: () => {
            setErrorMsg('Gagal memproses penarikan saldo. Silakan coba lagi.')
        }
    })

    // Fungsi pembungkus untuk mereset seluruh state secara aman saat modal ditutup
    const handleClose = (): void => {
        setNominal('')
        setErrorMsg('')
        setIsUbahRekeningOpen(false)
        onClose()
    }

    if (!isOpen) return null

    const handleInputChange = (val: string): void => {
        const cleanValue = val.replace(/\D/g, '')
        setNominal(cleanValue)
        setErrorMsg('')
    }

    const handleRecommendationClick = (amount: number): void => {
        if (amount > maxSaldo) {
            setErrorMsg('Nominal melebihi batas saldo keuntungan Anda')
            return
        }
        setNominal(String(amount))
        setErrorMsg('')
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault()
        const amount = parseInt(nominal, 10)

        if (!amount || amount <= 0) {
            setErrorMsg('Masukkan nominal penarikan yang valid')
            return
        }
        if (amount > maxSaldo) {
            setErrorMsg('Nominal melebihi batas saldo keuntungan Anda')
            return
        }

        mutation.mutate(amount)
    }

    const agenData = profileResponse?.data?.agen_data
    const currentBank = agenData?.bank?.toUpperCase() ?? 'BNI'
    const noRekening = agenData?.no_rekening ?? '6969696969696969'
    const namaDiRekening = agenData?.nama_di_rekening ?? 'Yanti'

    const getBankLogoText = (bankName: string): { text: string; bg: string; textCol: string } => {
        switch (bankName) {
            case 'BCA': return { text: 'BCA', bg: 'bg-blue-900', textCol: 'text-white font-bold' }
            case 'MANDIRI': return { text: 'mandırı', bg: 'bg-blue-500', textCol: 'text-yellow-400 font-serif font-bold' }
            case 'BRI': return { text: 'BRI', bg: 'bg-blue-600', textCol: 'text-white font-black' }
            case 'BNI': default: return { text: 'BNI', bg: 'bg-teal-600', textCol: 'text-orange-400 font-bold' }
        }
    }

    const bankStyle = getBankLogoText(currentBank)

    return (
        <div>
            {isOpen && !isSuccessOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="w-full max-w-md bg-white border border-black/10 rounded-xl shadow-2xl p-5 flex flex-col gap-4 animate-in zoom-in-95 duration-200 relative">

                        <div className="flex flex-row items-center justify-between border-b border-slate-100 pb-2">
                            <div className="flex flex-col">
                                <h3 className="text-sm font-semibold text-gray-800">
                                    Tarik Saldo Keuntungan
                                </h3>

                            </div>
                            <button
                                type="button"
                                onClick={handleClose}
                                className="p-1 rounded-md hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                            {/* Field 1: Saldo Tersisa */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold text-slate-500">
                                    Saldo Tersisa
                                </label>
                                <div className="relative flex items-center">
                                    <input
                                        type="text"
                                        value={formatRupiah(maxSaldo)}
                                        disabled
                                        className="w-full pl-3 pr-9 py-2 text-xs font-semibold border border-slate-200 rounded-lg bg-slate-50 text-slate-600 cursor-not-allowed"
                                    />
                                    <Wallet className="absolute right-3 w-4 h-4 text-slate-400" />
                                </div>
                            </div>

                            {/* Field 2: Nominal Pencairan */}
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="nominalPenarikan" className="text-[11px] font-semibold text-slate-600">
                                    Nominal Pencairan
                                </label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-3 text-xs font-semibold text-slate-400">Rp</span>
                                    <input
                                        id="nominalPenarikan"
                                        type="text"
                                        value={nominal ? new Intl.NumberFormat('id-ID').format(parseInt(nominal, 10)) : ''}
                                        onChange={(e) => handleInputChange(e.target.value)}
                                        placeholder="0"
                                        disabled={mutation.isPending}
                                        className="w-full pl-9 pr-3 py-2 text-xs font-medium border border-slate-200 rounded-lg bg-white placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:bg-slate-50"
                                    />
                                </div>

                                {/* Rekomendasi Nominal */}
                                <div className="flex flex-row flex-wrap gap-1.5 mt-1">
                                    {recommendationAmounts.map((amount) => (
                                        <button
                                            key={amount}
                                            type="button"
                                            onClick={() => handleRecommendationClick(amount)}
                                            disabled={mutation.isPending}
                                            className="px-2 py-1 text-[10px] font-medium border border-slate-200 hover:border-slate-300 text-slate-600 bg-slate-50 rounded-md hover:bg-slate-100/80 transition-colors"
                                        >
                                            +{amount >= 1000000 ? `${amount / 1000000}Jt` : `${amount / 1000}Rb`}
                                        </button>
                                    ))}
                                </div>
                                {errorMsg && (
                                    <p className="text-[10px] text-red-600 font-medium mt-0.5">{errorMsg}</p>
                                )}
                            </div>

                            {/* Field 3: Rekening Tujuan */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-[11px] font-semibold text-slate-600">
                                    Rekening Tujuan
                                </label>
                                {isLoadingProfile ? (
                                    <div className="w-full py-3 border border-slate-100 rounded-lg flex items-center justify-center bg-slate-50/50">
                                        <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                                    </div>
                                ) : (
                                    <div className="w-full border border-slate-200 rounded-lg p-2.5 flex flex-row items-center justify-between bg-white">
                                        <div className="flex flex-row items-center gap-3 min-w-0 flex-1">
                                            <div className={`w-11 h-7 ${bankStyle.bg} rounded flex items-center justify-center p-1 flex-shrink-0 shadow-sm border border-black/5`}>
                                                <span className={`text-[10px] uppercase  ${bankStyle.textCol}`}>
                                                    {bankStyle.text}
                                                </span>
                                            </div>

                                            <div className="flex flex-col min-w-0 flex-1">
                                                <span className="text-[11px] font-semibold text-slate-800 truncate">
                                                    {noRekening}
                                                </span>
                                                <span className="text-[10px] font-normal text-slate-400 truncate capitalize">
                                                    {namaDiRekening}
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setIsUbahRekeningOpen(!isUbahRekeningOpen)}
                                            className="text-[10px] cursor-pointer font-semibold text-gray-600 hover:text-gray-700  px-2.5 py-1 rounded transition-colors ml-2"
                                        >
                                            Ubah
                                        </button>
                                    </div>
                                )}

                                {/* Dropdown Drawer */}
                                {isUbahRekeningOpen && (
                                    <div className="w-full border border-slate-200 bg-slate-50/70 rounded-lg p-2 flex flex-col gap-1.5 mt-0.5 animate-in slide-in-from-top-1 duration-150">
                                        <div className="flex flex-row items-center justify-between px-1 py-0.5 border-b border-slate-200/60">
                                            <span className="text-[9px] font-semibold text-slate-400 ">Rekening Terdaftar</span>
                                            <span className="text-[9px] font-medium text-emerald-600 bg-emerald-50 px-1 rounded flex items-center gap-0.5"><Check className="w-2.5 h-2.5" /> Utama</span>
                                        </div>
                                        <div className="w-full flex flex-row items-center justify-between p-1.5 bg-white border border-slate-200 rounded-md">
                                            <div className="flex flex-row items-center gap-2">
                                                <div className={`w-8 h-5 ${bankStyle.bg} rounded flex items-center justify-center text-[8px] ${bankStyle.textCol} uppercase`}>
                                                    {bankStyle.text}
                                                </div>
                                                <div className="flex flex-col text-[10px]">
                                                    <span className="font-medium text-slate-800">{noRekening}</span>
                                                </div>
                                            </div>
                                            <span className="text-[9px] font-medium text-slate-400 italic">Terpilih</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <p className="text-[10px] sm:text-[11px] font-medium text-amber-700">
                                Estimasi cair maks 2 hari kerja
                            </p>


                            {/* Footer Buttons */}
                            <div className="flex flex-row gap-2 mt-2 border-t border-slate-100 pt-3">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={mutation.isPending}
                                    className="flex-1 py-2 text-xs font-semibold border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={mutation.isPending || !nominal}
                                    className="flex-1 py-2 text-xs font-semibold bg-red-700 hover:bg-red-800 text-white rounded-lg transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                                >
                                    {mutation.isPending ? (
                                        <>
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                            <span>Memproses...</span>
                                        </>
                                    ) : (
                                        <span>Lanjutkan</span>
                                    )}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

            <ModalSuccessPenarikan
                isOpen={isSuccessOpen}
                onClose={() => {
                    setIsSuccessOpen(false)
                    onClose() // Menutup modal penarikan utama secara menyeluruh setelah sukses ditutup
                }}
            />
        </div>
    )
}