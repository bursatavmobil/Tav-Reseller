'use client'

import { CarDetailData } from "@/app/data/types/detail.type";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface ComponentProps {
    car: CarDetailData;
}

export default function CarDetailTabsMenu({ car }: Readonly<ComponentProps>) {
    const [activeTab, setActiveTab] = useState<"marketplace" | "wa_ig">("marketplace");
    const [isCopied, setIsCopied] = useState(false);
    
    const cleanDescription = car.description
        ? car.description
            .replace(/<\/p>/g, '\n')
            .replace(/<\/li>/g, '\n')
            .replace(/<[^>]*>/g, '')
            .trim()
        : "";

    const marketplaceText = cleanDescription ||
        `Spesifikasi Lengkap Unit:\n` +
        `• Merek & Tipe: ${car.name}\n` +
        `• Tahun: ${car.car_year}\n` +
        `• Transmisi: ${car.transmission.name}\n` +
        `• Jarak Tempuh: ${car.current_mileage}\n` +
        `• Plat Nomor: ${car.no_plat}\n` +
        `• Lokasi: ${car.store_location?.name || "Pusat"}\n\n` +
        `Kondisi mobil dijamin istimewa, interior rapi, surat-surat aman dan dokumen lengkap legalitasnya. Siap pakai untuk perjalanan jauh.`;

    const waIgText =
        `🔥 *DIJUAL CEPAT: ${car.name.toUpperCase()} (${car.car_year})* 🔥\n\n` +
        `Halo bosku! Masuk unit segar dengan kondisi super terawat, siap nongkrong dan siap pakai harian! 😎\n\n` +
        `✨ *Spesifikasi Unit:* ✨\n` +
        `👉 *Transmisi:* ${car.transmission.name}\n` +
        `👉 *Kilometer:* ${car.current_mileage}\n` +
        `👉 *Plat Nomor:* ${car.no_plat}\n` +
        `👉 *Lokasi Unit:* ${car.store_location?.name || "Pusat"}\n\n` +
        `✅ Mesin sehat walafiat & bertenaga\n` +
        `✅ Kaki-kaki empuk tidak glodakan\n` +
        `✅ Dokumen & Surat-surat *LENGKAP DAN READY*\n\n` +
        `Minat serius atau mau nego tipis? Langsung hubungi via DM atau Klik link di Bio ya bos! 📲\n\n` +
        `#JualMobilBekas #MobilBekasBerkualitas #${car.name.replace(/\s+/g, '')} #MobilBekas${car.store_location?.name.replace(/\s+/g, '') || "Pusat"}`;

    const handleCopyText = async () => {
        const textToCopy = activeTab === "marketplace" ? marketplaceText : waIgText;
        try {
            await navigator.clipboard.writeText(textToCopy);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error("Gagal menyalin teks: ", err);
        }
    };

    return (
        <div className="w-full flex flex-col gap-5 mt-2">
            <div className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-6 text-[13px] font-semibold">
                    <button
                        onClick={() => {
                            setActiveTab("marketplace");
                            setIsCopied(false);
                        }}
                        className={` transition-all relative cursor-pointer ${activeTab === "marketplace" ? "text-red-700" : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        Deskripsi Marketplace
                        {activeTab === "marketplace" && (
                            <div className="absolute bottom-[-11px] left-0 right-0 h-[3px] bg-red-700 rounded-full" />
                        )}
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab("wa_ig");
                            setIsCopied(false);
                        }}
                        className={` transition-all relative cursor-pointer ${activeTab === "wa_ig" ? "text-red-700" : "text-gray-400 hover:text-gray-600"
                            }`}
                    >
                        Versi WA / IG
                        {activeTab === "wa_ig" && (
                            <div className="absolute bottom-[-11px] left-0 right-0 h-[3px] bg-red-700 rounded-full" />
                        )}
                    </button>
                </div>
                <button
                    onClick={handleCopyText}
                    className={`flex flex-col items-center text-[12px] justify-center px-3 py-1 rounded-md border transition-all cursor-pointer ${isCopied
                        ? " border-green-200 text-green-600"
                        : "bg-red-700 border-gray-200 text-white hover:bg-red-500 hover:font-semibold hover:text-white"
                        }`}
                    title={isCopied ? "Tersalin!" : "Salin ke Clipboard"}
                >
                    {isCopied ? (
                        <span className="flex flex-row items-center justify-center gap-2">
                            <Check className="w-3 h-3 text-green-600 animate-in fade-in zoom-in duration-200" />
                            <p>Copied</p>
                        </span>
                    ) : (
                        <span className="flex flex-row gap-2 items-center justify-center">
                            <Copy className="w-3 h-3 items-center justify-center" />
                            <p>Copy</p>
                        </span>

                    )}
                </button>
            </div>
            <div className="lg:col-span-12 bg-white border border-black/10 rounded-xl p-5  w-full">


                <div className="pt-5">
                    {activeTab === "marketplace" && (
                        <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 whitespace-pre-line font-mono text-xs text-gray-700 tracking-tight leading-relaxed">
                            {marketplaceText}
                        </div>
                    )}

                    {activeTab === "wa_ig" && (
                        <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 whitespace-pre-line font-mono text-xs text-gray-700 tracking-tight leading-relaxed">
                            {waIgText}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}