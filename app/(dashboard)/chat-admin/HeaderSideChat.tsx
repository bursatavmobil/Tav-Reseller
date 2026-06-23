'use client'

import CreateNegotiationModal from '@/app/component/modals/CreateNegotiationModal';
import { negotiationService } from '@/app/data/services/negotiation.service';
import { useQuery } from '@tanstack/react-query';
import { Loader2, Plus } from "lucide-react";
import { useState } from 'react';

export default function HeaderSideChat() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data: negoResponse, isLoading } = useQuery({
        queryKey: ['negotiationList'],
        queryFn: () => negotiationService.getNegotiations(1, 20),
    });

    const activeCount = negoResponse?.data?.total_data ?? 0;

    return (
        <div className="w-full rounded-tl-md bg-white rounded-bl-md overflow-y-auto">
            <header className="sticky h-auto border-b border-gray-300 py-2 px-2 flex flex-row justify-between items-center">
                <span className="flex flex-col items-start justify-start">
                    <h3 className="font-semibold text-sm text-black">Diskusi Mobil</h3>
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                        {isLoading ? <Loader2 className="w-3 h-3 animate-spin text-red-600" /> : activeCount} Diskusi Aktif
                    </p>
                </span>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-white bg-red-700 hover:bg-red-800 px-2 py-1 rounded font-semibold flex flex-row items-center justify-center gap-1 text-xs cursor-pointer transition-colors"
                >
                    <Plus className="w-3 h-3" />
                    Baru
                </button>
            </header>

            {/* Modal Input Form Pembuatan Negosiasi */}
            <CreateNegotiationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}