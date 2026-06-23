'use client'

import { useAlertStore } from '@/app/store/use-alert-store';
import { CheckCircle2, X, XCircle } from 'lucide-react';
import { useEffect } from 'react';

export default function CustomAlert() {
    const { isOpen, type, code, message, hideAlert } = useAlertStore();

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                hideAlert();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isOpen, hideAlert]);

    if (!isOpen) return null;

    return (
        <div className="fixed top-5 right-5 z-[99999] max-w-sm w-full bg-white rounded-2xl border p-4 shadow-xl flex items-start gap-3 animate-in slide-in-from-top-5 fade-in duration-300">
            {type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            ) : (
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            )}

            <div className="flex-1 min-w-0">
                <h5 className={`text-xs font-bold ${type === 'success' ? 'text-emerald-800' : 'text-red-800'}`}>
                    {type === 'success' ? 'Aksi Berhasil' : `Terjadi Kesalahan ${code ? `(${code})` : ''}`}
                </h5>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed font-medium">
                    {message}
                </p>
            </div>

            <button
                onClick={hideAlert}
                className="text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    )
}