'use client'

import { negotiationChatService } from "@/app/data/services/chat.service";
import { negotiationService } from "@/app/data/services/negotiation.service";
import { NegotiationItem } from "@/app/data/types/negotiation.type";
import { useNegotiationStore } from "@/app/store/use-negotiation-store";
import { useQuery } from "@tanstack/react-query";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { ChevronDown, Loader2, Move } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import HeaderSideChat from "./HeaderSideChat";
import HeaderTopChat from "./HeaderTopChat";

if (typeof window !== "undefined") {
    gsap.registerPlugin(Draggable);
}

export default function ChatAdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const selectedId = useNegotiationStore((state) => state.selectedId);
    const setSelectedNegotiation = useNegotiationStore((state) => state.setSelectedNegotiation);

    const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

    const dragContainerRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const { data: negoResponse, isLoading } = useQuery({
        queryKey: ['negotiationList'],
        queryFn: () => negotiationService.getNegotiations(1, 25),
    });

    useEffect(() => {
        if (dragContainerRef.current) {
            Draggable.create(dragContainerRef.current, {
                type: "x,y",
                edgeResistance: 0.65,
                bounds: "body",
                trigger: ".drag-handle",
                inertia: true,
            });
        }
    }, []);

    useEffect(() => {
        if (dropdownRef.current) {
            if (isDropdownOpen) {
                gsap.fromTo(dropdownRef.current,
                    { opacity: 0, y: -20, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "bounce.out", display: "flex" }
                );
            } else {
                gsap.to(dropdownRef.current, {
                    opacity: 0, y: -10, scale: 0.95, duration: 0.15, ease: "power2.in",
                    onComplete: () => {
                        if (dropdownRef.current) dropdownRef.current.style.display = "none";
                    }
                });
            }
        }
    }, [isDropdownOpen]);

    const handleSelectCar = (item: NegotiationItem): void => {
        setSelectedNegotiation(item.id, item.car, item);
        setIsDropdownOpen(false);
    };

    const items = negoResponse?.data?.result ?? [];
    const activeNegotiation = items.find(i => i.id === selectedId);

    return (
        <section className="w-full bg-transparent flex flex-row gap-0 lg:gap-3 relative select-none h-[calc(100vh-7rem)] md:h-[calc(100vh-6rem)] overflow-hidden">
            <div className="hidden lg:flex flex-col w-[320px] flex-shrink-0 bg-white border border-slate-200 h-full rounded-xl shadow-sm overflow-hidden">
                <HeaderSideChat />
                <nav className="flex-1 overflow-y-auto p-2 flex flex-col gap-1">
                    {isLoading ? (
                        <div className="p-4 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-red-600" /> Memuat diskusi...
                        </div>
                    ) : items.length > 0 ? (
                        items.map((item: NegotiationItem) => (
                            <NavigationItemRow
                                key={item.id}
                                item={item}
                                selectedId={selectedId}
                                onSelect={() => setSelectedNegotiation(item.id, item.car, item)}
                            />
                        ))
                    ) : (
                        <div className="p-4 text-center text-xs text-slate-400">Tidak ada nego</div>
                    )}
                </nav>
            </div>

            <div
                ref={dragContainerRef}
                className="lg:hidden fixed top-20 left-6 z-50 w-[260px] xs:w-[280px] sm:w-[320px] touch-none"
            >
                <div className="w-full bg-white rounded-xl shadow-xl border border-slate-200 flex flex-row items-center p-1 gap-1">
                    <div className="drag-handle p-2 cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600 transition-colors flex items-center justify-center flex-shrink-0">
                        <Move className="w-4 h-4" />
                    </div>

                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex-1 text-slate-900 pr-3 py-2 flex flex-row items-center justify-between gap-2 overflow-hidden cursor-pointer bg-transparent border-none outline-none"
                    >
                        <div className="flex items-center gap-2 overflow-hidden text-left">
                            <span className="text-xs font-black text-slate-800 truncate">
                                {activeNegotiation ? activeNegotiation.car.name : "List Penawaran Mobil"}
                            </span>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
                    </button>
                </div>

                <div
                    ref={dropdownRef}
                    style={{ display: "none" }}
                    className="absolute top-[110%] left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-2xl flex flex-col gap-1 p-1.5 max-h-[220px] overflow-y-auto z-50"
                >
                    <div className="text-[10px] justify-between flex flex-row items-center font-black text-slate-400 px-2.5 py-1.5 capitalize border-b border-slate-100 mb-1">
                        Pilih Diskusi Aktif
                        <span className="bg-black rounded-full py-1 px-2 text-white">
                            {items.length}
                        </span>
                    </div>

                    {isLoading ? (
                        <div className="p-4 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-red-600" /> Memuat...
                        </div>
                    ) : items.length > 0 ? (
                        items.map((item: NegotiationItem) => (
                            <NavigationItemRow
                                key={item.id}
                                item={item}
                                selectedId={selectedId}
                                onSelect={() => handleSelectCar(item)}
                                isMobileDropdown
                            />
                        ))
                    ) : (
                        <div className="p-4 text-center text-xs text-slate-400">Tidak ada diskusi aktif</div>
                    )}
                </div>
            </div>
            <div className="flex-1 border border-slate-200 rounded-xl flex flex-col relative bg-white h-full overflow-hidden w-full shadow-sm">
                <HeaderTopChat />
                <div className="w-full flex-1 pt-[53px] overflow-y-auto bg-slate-50/50">
                    {children}
                </div>
            </div>

        </section>
    );
}

interface RowProps {
    item: NegotiationItem;
    selectedId: number | null;
    onSelect: () => void;
    isMobileDropdown?: boolean;
}

function NavigationItemRow({ item, selectedId, onSelect, isMobileDropdown = false }: Readonly<RowProps>) {
    const isRoomActive = selectedId === item.id;
    
    const { data: chatResponse } = useQuery({
        queryKey: ['chatHistory', item.id],
        queryFn: () => negotiationChatService.getChats(item.id),
        refetchInterval: 4000,
        refetchIntervalInBackground: true
    });

    const chatList = chatResponse?.data ?? [];

    const unreadCount = chatList.filter(chat => {
        
        if (chat.type_user !== 'admin') return false;
        return chat.log_negotiation_chat?.some(log => log.type_user === 'admin' && !log.is_read) ?? true;
    
    }).length;

    const showNotificationBadge = !isRoomActive && unreadCount > 0;
    if (isMobileDropdown) {
        return (
            <div
                onClick={onSelect}
                className={`flex flex-row justify-between items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${isRoomActive ? "bg-red-50 text-red-700 font-semibold" : "hover:bg-slate-50 text-slate-900"
                    }`}
            >
                <div className="flex flex-row items-center gap-2 overflow-hidden">
                    <div className="relative w-9 h-7 bg-slate-100 rounded overflow-hidden flex-shrink-0">
                        <Image
                            priority
                            alt="car image"
                            src={item.car.car_cover}
                            fill
                            sizes="36px"
                            className="object-cover"
                        />
                    </div>
                    <span className="flex flex-col min-w-0">
                        <h2 className="text-[11px] font-bold line-clamp-1">{item.car.name}</h2>
                        <p className="text-red-600 text-[10px] line-clamp-1">
                            Rp {item.negotiated_price.toLocaleString('id-ID')}
                        </p>
                    </span>
                </div>

                {showNotificationBadge ? (
                    <span className="flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-red-600 text-white font-bold text-[9px] shadow-xs animate-pulse flex-shrink-0">
                        {unreadCount}
                    </span>
                ) : (
                    <p className="text-[9px] text-slate-400 flex-shrink-0 pr-1">{item.status}</p>
                )}
            </div>
        );
    }

    return (
        <div
            onClick={onSelect}
            className={`flex flex-row justify-between gap-2 p-2 rounded-xl cursor-pointer transition-all ${isRoomActive ? "bg-slate-100 shadow-sm" : "hover:bg-slate-50"
                }`}
        >
            <div className="flex flex-row items-center gap-2 overflow-hidden">
                <div className="relative w-12 h-9 bg-slate-100 rounded overflow-hidden flex-shrink-0">
                    <Image
                        priority
                        alt="car image"
                        src={item.car.car_cover}
                        fill
                        sizes="48px"
                        className="object-cover"
                    />
                </div>
                <span className="flex flex-col min-w-0">
                    <h2 className="text-xs text-slate-900 font-bold line-clamp-1">{item.car.name}</h2>
                    <p className="text-red-600 text-[11px] font-semibold line-clamp-1">
                        Rp {item.negotiated_price.toLocaleString('id-ID')}
                    </p>
                </span>
            </div>

            <div className="flex flex-col items-end justify-center flex-shrink-0 pt-0.5">
                {showNotificationBadge ? (
                    <span className="flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-red-600 text-white font-extrabold text-[10px] shadow-sm animate-bounce">
                        {unreadCount}
                    </span>
                ) : (
                    <p className="text-[10px] font-semibold text-slate-400">
                        {item.status}
                    </p>
                )}
            </div>
        </div>
    );
}