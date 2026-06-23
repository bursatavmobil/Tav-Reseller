'use client'

import { CarDetailData } from "@/app/data/types/detail.type";
import { Download } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

interface ComponentProps {
    car: CarDetailData;
}

export default function CarGalleryAndMainInfo({ car }: Readonly<ComponentProps>) {
    const [activePhotoUrl, setActivePhotoUrl] = useState<string>(
        car.car_images && car.car_images.length > 0
            ? car.car_images[0].image_url
            : "./placeholder-car.webp"
    );

    const [prevCarId, setPrevCarId] = useState<number>(car.id);
    if (car.id !== prevCarId) {
        setPrevCarId(car.id);
        setActivePhotoUrl(
            car.car_images && car.car_images.length > 0
                ? car.car_images[0].image_url
                : "./placeholder-car.webp"
        );
    }

    const sliderRef = useRef<HTMLDivElement>(null);
    const [isDown, setIsDown] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!sliderRef.current) return;
        setIsDown(true);
        setStartX(e.pageX - sliderRef.current.offsetLeft);
        setScrollLeft(sliderRef.current.scrollLeft);
    };

    const handleMouseLeaveOrUp = () => {
        setIsDown(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDown || !sliderRef.current) return;
        e.preventDefault();
        const x = e.pageX - sliderRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        sliderRef.current.scrollLeft = scrollLeft - walk;
    };

    return (
        <div className="w-full flex flex-col gap-4">

            <div className="w-full aspect-[16/10] sm:aspect-[16/9] bg-gray-500/10 rounded-3xl border border-black/10 overflow-hidden relative">
                <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none scale-105 blur-xl opacity-90 bg-gray-500">
                    {activePhotoUrl && (
                        <Image
                            src={activePhotoUrl}
                            alt="Backdrop Blur Effect"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 1200px"
                            className="object-cover transform"
                        />
                    )}
                </div>

                <div className="relative w-full h-full flex items-center justify-center z-10">
                    {activePhotoUrl && (
                        <Image
                            src={activePhotoUrl}
                            alt={car.name}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 1200px"
                            className="object-contain transition-all duration-300 p-1"
                        />
                    )}
                </div>
            </div>

            <div
                ref={sliderRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeaveOrUp}
                onMouseUp={handleMouseLeaveOrUp}
                onMouseMove={handleMouseMove}
                className={`flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none w-full select-none snap-x scroll-smooth cursor-grab ${isDown ? "cursor-grabbing" : ""
                    }`}
            >
                {car.car_images?.map((photo) => (
                    <button
                        key={photo.id}
                        type="button"
                        onClick={() => setActivePhotoUrl(photo.image_url)}
                        className={`relative shrink-0 w-24 sm:w-28 aspect-[4/3] rounded-xl overflow-hidden border-2 bg-gray-100 transition-all snap-center cursor-pointer ${activePhotoUrl === photo.image_url
                            ? "border-red-600 scale-95 z-10"
                            : "border-white/5 hover:border-gray-300"
                            }`}
                    >
                        <Image
                            src={photo.image_url}
                            alt={photo.name}
                            fill
                            sizes="112px"
                            className="object-cover pointer-events-none"
                        />
                    </button>
                ))}
            </div>

            <div className="w-full rounded-lg overflow-hidden relative border border-black/10 bg-white p-5 flex flex-row items-center justify-between gap-4">
                <div className="flex flex-col min-w-0 z-10 pl-1">
                    <h4 className="font-semibold text-sm sm:text-base text-black/80">
                        Paket Berkas Foto HD Lengkap
                    </h4>
                    <p className="text-[11px] sm:text-xs text-black/60 font-medium mt-0.5">
                        {car.car_images?.length || 0} Foto, resolusi tinggi, siap upload di marketplace
                    </p>
                </div>

                <button
                    type="button"
                    className="z-10 px-4 py-2.5 bg-red-700 text-white hover:bg-red-800 font-bold text-xs rounded-md flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap active:scale-95"
                >
                    <Download className="w-3.5 h-3.5 text-white stroke-[2.5]" />
                    <span>Download {car.car_images?.length || 0} Foto</span>
                </button>
            </div>

        </div>
    );
}