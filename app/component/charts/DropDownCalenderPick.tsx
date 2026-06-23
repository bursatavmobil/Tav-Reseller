'use client'

import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface MonthPickerProps {
    selectedMonth: number; // 0 - 11
    selectedYear: number;
    onChange: (month: number, year: number) => void;
}

export default function DropdownMonthPicker({ selectedMonth, selectedYear, onChange }: Readonly<MonthPickerProps>) {
    const [isOpen, setIsOpen] = useState(false)

    // 1. Ganti inisialisasi state langsung mengikat ke selectedYear
    const [currentYearView, setCurrentYearView] = useState(selectedYear)

    // 2. SOLUSI: Mengatur state langsung saat rendering jika parent berubah (Aman & sesuai standar React)
    const [prevSelectedYear, setPrevSelectedYear] = useState(selectedYear)
    if (selectedYear !== prevSelectedYear) {
        setPrevSelectedYear(selectedYear)
        setCurrentYearView(selectedYear)
    }

    const dropdownRef = useRef<HTMLDivElement>(null)

    const namaBulanIndo = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ]

    // Menangani penutupan dropdown saat klik di luar komponen (Aman menggunakan Effect karena berinteraksi dengan DOM luar)
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleMonthSelect = (monthIndex: number) => {
        onChange(monthIndex, currentYearView)
        setIsOpen(false)
    }

    return (
        <div ref={dropdownRef} className="relative inline-block text-left">
            {/* Tombol Pemicu Dropdown */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-row items-center gap-2 border border-slate-100 bg-slate-50/50 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100/70 transition-colors active:scale-[0.98]"
            >
                <CalendarDays width={14} className="text-slate-400" />
                <span className="text-[11px] font-bold text-slate-700">
                    {namaBulanIndo[selectedMonth]} {selectedYear}
                </span>
            </button>

            {/* Panel Kalender Kustom */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-black/10 shadow-xl z-50 p-3 animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* Header Kalender: Kontrol Tahun */}
                    <div className="flex items-center justify-between border-b border-slate-50 pb-2 mb-2">
                        <button
                            type="button"
                            onClick={() => setCurrentYearView(prev => prev - 1)}
                            className="p-1 rounded-md hover:bg-slate-50 text-slate-500 active:scale-90 transition-transform"
                        >
                            <ChevronLeft width={16} height={16} />
                        </button>
                        <span className="text-xs font-extrabold text-slate-800">
                            {currentYearView}
                        </span>
                        <button
                            type="button"
                            onClick={() => setCurrentYearView(prev => prev + 1)}
                            className="p-1 rounded-md hover:bg-slate-50 text-slate-500 active:scale-90 transition-transform"
                        >
                            <ChevronRight width={16} height={16} />
                        </button>
                    </div>

                    {/* Grid Pilihan Bulan */}
                    <div className="grid grid-cols-3 gap-1.5">
                        {namaBulanIndo.map((bulan, index) => {
                            const isSelected = index === selectedMonth && currentYearView === selectedYear
                            return (
                                <button
                                    key={bulan}
                                    type="button"
                                    onClick={() => handleMonthSelect(index)}
                                    className={`py-2 text-[11px] font-bold rounded-lg transition-all text-center ${isSelected
                                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                            : 'text-slate-600 hover:bg-slate-50'
                                        }`}
                                >
                                    {bulan.substring(0, 3)}
                                </button>
                            )
                        })}
                    </div>
                </div>
            )}
        </div>
    )
}