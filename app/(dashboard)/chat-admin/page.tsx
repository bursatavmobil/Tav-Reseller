'use client'

import { negotiationChatService } from "@/app/data/services/chat.service";
import Config from "@/app/data/services/config";
import { ChatMessageItem } from "@/app/data/types/negochat.type";
import { useAlertStore } from "@/app/store/use-alert-store";
import { useNegotiationStore } from "@/app/store/use-negotiation-store";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { gsap } from "gsap";
import { ChevronDown, ChevronUp, Loader2, MessageSquarePlus, SendHorizonalIcon, Trash2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

const SOCKET_SERVER_URL = Config();

export default function ChatResellerPage() {
    const queryClient = useQueryClient();
    const showAlert = useAlertStore((state) => state.showAlert);

    const selectedCar = useNegotiationStore((state) => state.selectedCar);
    const selectedId = useNegotiationStore((state) => state.selectedId);

    const [typedMessage, setTypedMessage] = useState<string>('');
    const [customNominal, setCustomNominal] = useState<string>('');
    const [isInputVisible, setIsInputVisible] = useState<boolean>(true);

    const inputContainerRef = useRef<HTMLFormElement>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const socketRef = useRef<Socket | null>(null);
    
    const { data: chatResponse, isLoading: isLoadingChats } = useQuery({
        queryKey: ['chatHistory', selectedId],
        queryFn: () => negotiationChatService.getChats(Number(selectedId)),
        enabled: !!selectedId,
        refetchInterval: 4000,
        refetchIntervalInBackground: true
    });

    useEffect(() => {
        if (!selectedId) return;

        socketRef.current = io(SOCKET_SERVER_URL, {
            transports: ["websocket"],
            autoConnect: true
        });

        socketRef.current.emit("join_room", { negotiation_id: Number(selectedId) });

        socketRef.current.on("receive_message", (data: { negotiation_id: number }) => {
            if (Number(data.negotiation_id) === Number(selectedId)) {
                queryClient.invalidateQueries({ queryKey: ['chatHistory', selectedId] });
                queryClient.invalidateQueries({ queryKey: ['negotiationList'] });
            }
        });

        return () => {
            if (socketRef.current) {
                socketRef.current.emit("leave_room", { negotiation_id: Number(selectedId) });
                socketRef.current.disconnect();
            }
        };
    }, [selectedId, queryClient]);

    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatResponse]);

    useEffect(() => {
        if (inputContainerRef.current) {
            if (isInputVisible) {
                gsap.to(inputContainerRef.current, {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    ease: "bounce.out",
                });
            } else {
                gsap.to(inputContainerRef.current, {
                    y: 70,
                    opacity: 0.8,
                    duration: 0.4,
                    ease: "power2.in",
                });
            }
        }
    }, [isInputVisible]);

    const formatRupiah = (value: string): string => {
        const cleanNumber = value.replace(/\D/g, "");
        if (!cleanNumber) return "";
        return new Intl.NumberFormat("id-ID").format(Number(cleanNumber));
    };

    const handleNominalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCustomNominal(formatRupiah(e.target.value));
    };

    const sendMutation = useMutation({
        mutationFn: (payload: { pesan: string; nominal?: number }) =>
            negotiationChatService.sendChat(Number(selectedId), payload),
        onSuccess: () => {
            setTypedMessage('');
            setCustomNominal('');

            if (socketRef.current) {
                socketRef.current.emit("send_message", { negotiation_id: Number(selectedId) });
            }

            queryClient.invalidateQueries({ queryKey: ['chatHistory', selectedId] });
            queryClient.invalidateQueries({ queryKey: ['negotiationList'] });
        },
        onError: () => {
            showAlert('error', 'Gagal mengirimkan pesan balasan.', 500);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (chatId: number) =>
            negotiationChatService.deleteChat(Number(selectedId), chatId),
        onSuccess: () => {
            showAlert('success', 'Pesan berhasil dihapus.', 'SUCCESS');
            queryClient.invalidateQueries({ queryKey: ['chatHistory', selectedId] });
        },
        onError: () => {
            showAlert('error', 'Gagal menghapus pesan.', 500);
        }
    });

    if (!selectedCar || !selectedId) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-slate-400 p-6 select-none animate-pulse">
                <MessageSquarePlus className="w-10 h-10 stroke-[1.5] text-slate-300" />
                <p className="text-xs font-semibold text-center max-w-xs leading-relaxed">
                    Silakan pilih salah satu unit penawaran mobil di panel samping untuk memulai ruang diskusi harga resmi.
                </p>
            </div>
        );
    }

    const chatList = chatResponse?.data ?? [];

    const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!typedMessage.trim()) return;

        const rawNominal = customNominal.replace(/\./g, "");

        sendMutation.mutate({
            pesan: typedMessage,
            nominal: rawNominal ? Number(rawNominal) : undefined
        });
    };

    return (
        <div className="w-full h-full flex flex-col justify-between relative bg-transparent">

            <div className="w-full flex-1 overflow-y-auto px-4 pb-24 pt-4 flex flex-col gap-4">
                {isLoadingChats ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-xs text-slate-400 gap-2">
                        <Loader2 className="w-5 h-5 animate-spin text-red-600" />
                        Sinkronisasi riwayat obrolan negosiasi...
                    </div>
                ) : chatList.length > 0 ? (
                    chatList.map((chat: ChatMessageItem) => {
                        const isMe = chat.type_user === 'agen';

                        return (
                            <div
                                key={chat.id}
                                className={`w-full flex flex-col gap-1 max-w-[85%] ${isMe ? 'items-end self-end' : 'items-start self-start'}`}
                            >
                                <span className="text-[9px] text-gray-400 font-bold px-1 flex items-center gap-1.5 uppercase">
                                    <span>{chat.pengirim_name}</span>
                                    <span>•</span>
                                    <span>{chat.waktu}</span>
                                </span>

                                <div className="flex items-center gap-2 group">
                                    {isMe && (
                                        <button
                                            onClick={() => deleteMutation.mutate(chat.id)}
                                            disabled={deleteMutation.isPending}
                                            className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-600 transition-all cursor-pointer"
                                            title="Hapus pesan"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    )}

                                    <div className={`p-3 rounded-2xl shadow-sm border text-xs font-semibold flex flex-col gap-1.5 leading-relaxed relative ${isMe
                                        ? 'bg-slate-900 border-slate-900 text-white rounded-tr-none'
                                        : 'bg-white border-slate-200 text-slate-800 rounded-tl-none'
                                        }`}>
                                        {chat.nominal > 0 && (
                                            <div className={`p-2 rounded-lg text-[11px] font-black border flex flex-col gap-0.5 ${isMe ? 'bg-white/10 border-white/10 text-white' : ' border-red-100 text-red-600'
                                                }`}>
                                                <span className="text-[8px] font-bold opacity-70  ">Nominal yang diajukan</span>
                                                <span>Rp {chat.nominal.toLocaleString('id-ID')}</span>
                                            </div>
                                        )}

                                        {chat.pesan && <p className="whitespace-pre-wrap">{chat.pesan}</p>}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-xs">
                        Belum ada riwayat pesan di diskusi ini.
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <div className="absolute bottom-20 right-4 z-30 flex justify-end pointer-events-none">
                <button
                    type="button"
                    onClick={() => setIsInputVisible(!isInputVisible)}
                    className="pointer-events-auto bg-slate-900/95 backdrop-blur-md hover:bg-slate-800 text-white p-2 rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer border border-slate-700/50 flex items-center justify-center"
                >
                    {isInputVisible ? <ChevronDown className="w-3.5 h-3.5 mt-0.5" /> : <ChevronUp className="w-3.5 h-3.5 mt-0.5" />}
                </button>
            </div>
            <form
                onSubmit={handleSendMessage}
                ref={inputContainerRef}
                className="absolute bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xs border-t border-gray-200 flex flex-col gap-2 z-20 shadow-[0_-4px_12px_rgba(0,0,0,0.03)]"
            >
                <div className="flex flex-row gap-2 items-center w-full">
                    <div className="relative flex-shrink-0 flex items-center">
                        <span className="absolute left-2.5 text-[10px] font-bold text-gray-400 select-none">Rp</span>
                        <input
                            type="text"
                            placeholder="Nominal Nego - Opsional"
                            value={customNominal}
                            onChange={handleNominalChange}
                            className="w-[180px] pl-7 pr-2.5 py-2.5 border border-gray-200 bg-gray-50/50 rounded-xl text-[11px] font-bold outline-none focus:bg-white focus:border-red-500 transition-all text-gray-900"
                        />
                    </div>

                    <input
                        type="text"
                        required
                        placeholder={`Kirim pesan balasan untuk ${selectedCar.name}...`}
                        value={typedMessage}
                        onChange={(e) => setTypedMessage(e.target.value)}
                        className="flex-1 p-2.5 border border-gray-200 bg-gray-50/50 rounded-xl text-[11px] font-medium outline-none focus:bg-white focus:border-red-500 transition-all text-gray-900"
                    />

                    <button
                        type="submit"
                        disabled={sendMutation.isPending || !typedMessage.trim()}
                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-extrabold text-xs px-3 py-2.5 rounded-xl shadow-sm transition-colors cursor-pointer flex-shrink-0 flex items-center justify-center"
                    >
                        {sendMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <SendHorizonalIcon className="w-4 h-4" />}
                    </button>
                </div>
            </form>

        </div>
    );
}