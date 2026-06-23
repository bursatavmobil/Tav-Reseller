'use client'


interface LogoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    fullName: string;
}

export default function LogoutModal({ isOpen, onClose, onConfirm, fullName }: Readonly<LogoutModalProps>) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl relative z-10 border border-slate-100 transform transition-all animate-in fade-in zoom-in-95 duration-200">
                <div className="flex flex-col items-center text-center">
                    <h3 className="text-xl font-bold text-slate-900">
                        Konfirmasi Keluar
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 ">
                        Apakah Anda yakin ingin keluar dari akun <span className="font-semibold text-slate-700">{fullName}</span>? Sesi akses Anda akan dihapus.
                    </p>
                </div>

                <div className="flex gap-3 mt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                    >
                        Batalkan
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm shadow-red-200 cursor-pointer"
                    >
                        Ya, Keluar
                    </button>
                </div>
            </div>
        </div>
    );
}