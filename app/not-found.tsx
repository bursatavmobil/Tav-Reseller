'use client'

import gsap from "gsap";
import { SmileIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function NotFound() {
    // Menggunakan ref untuk menangkap area container dan elemen teks
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    const textString = "NOT FOUND";

    useEffect(() => {
        // Gunakan gsap.context untuk manajemen memori React yang bersih
        const ctx = gsap.context(() => {
            if (!containerRef.current || !textRef.current) return;

            const container = containerRef.current;
            const textElement = textRef.current;
            const chars = textElement.querySelectorAll(".char-item");

            // 1. Set keadaan awal (State Awal) huruf diacak sebelum di-hover
            gsap.set(chars, {
                yPercent: () => gsap.utils.random(-150, 150),
                rotation: () => gsap.utils.random(-30, 30),
                opacity: 0.2, // Redup saat tidak di-hover
                scale: 0.8
            });

            // 2. Fungsi Animasi Masuk (Saat Container di-Hover)
            const onMouseEnter = () => {
                gsap.to(chars, {
                    yPercent: 0,
                    rotation: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: "back.out(1.5)",
                    // Efek stagger membuat huruf beranimasi satu per satu secara berurutan
                    stagger: {
                        amount: 0.3,
                        from: "random" // Efek animasi muncul acak dari berbagai huruf
                    }
                });
            };

            // 3. Fungsi Animasi Keluar (Saat Kursor Meninggalkan Container)
            const onMouseLeave = () => {
                gsap.to(chars, {
                    yPercent: () => gsap.utils.random(-150, 150),
                    rotation: () => gsap.utils.random(-30, 30),
                    opacity: 0.2,
                    scale: 0.8,
                    duration: 0.6,
                    ease: "power2.inOut",
                    stagger: {
                        amount: 0.2
                    }
                });
            };

            // Pasang event listener pada area container utama
            container.addEventListener("mouseenter", onMouseEnter);
            container.addEventListener("mouseleave", onMouseLeave);

            // Bersihkan event listener jika komponen di-unmount
            return () => {
                container.removeEventListener("mouseenter", onMouseEnter);
                container.removeEventListener("mouseleave", onMouseLeave);
            };

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        /* Container Utama bertindak sebagai "Hover Area" */
        <div
            ref={containerRef}
            className="w-full h-screen bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer"
        >
            {/* Box pembungkus konten utama */}
            <div className="flex flex-col items-center gap-6">

                {/* Teks Animasi */}
                <h1
                    ref={textRef}
                    className="font-black text-[10vw] sm:text-[8vw] tracking-widest text-slate-900 whitespace-nowrap flex flex-row items-center gap-6 select-none"
                >
                    <span className="flex flex-row">
                        {textString.split("").map((char, index) => (
                            <span
                                key={index}
                                className="char-item inline-block origin-center whitespace-pre transition-colors duration-300 group-hover:text-red-600"
                            >
                                {char}
                            </span>
                        ))}
                    </span>

                    <div className="char-item inline-block origin-center">
                        <SmileIcon className="w-[8vw] h-[8vw] text-slate-400 group-hover:text-red-600 group-hover:scale-110 transition-all duration-300 stroke-[2.5]" />
                    </div>
                </h1>

                <p className="text-slate-400 text-xs sm:text-sm font-medium tracking-wide opacity-80 group-hover:opacity-100 group-hover:text-slate-600 transition-all duration-300">
                    Jangan terlalu di hover hoverkan yaa, yuk cari halaman yang ada
                </p>
                <Link
                    href={"/"}
                    className="font-bold text-xl hover:rotate-6 bg-linear-to-r px-5 py-2 rounded-full from-black/30  to-transparent"
                >
                    Go Back Home
                </Link>

            </div>
        </div>
    );
}