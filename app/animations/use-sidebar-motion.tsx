import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

export function useSidebarAnimation(isOpen: boolean) {
    const sidebarRef = useRef<HTMLElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);

    const lineTopRef = useRef<HTMLSpanElement>(null);
    const lineMiddleRef = useRef<HTMLSpanElement>(null);
    const lineBottomRef = useRef<HTMLSpanElement>(null);

    const [isMobile, setIsMobile] = useState(false);
    const isFirstRender = useRef(true);

    useEffect(() => {
        const checkDevice = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkDevice();
        window.addEventListener('resize', checkDevice);
        return () => window.removeEventListener('resize', checkDevice);
    }, []);

    useEffect(() => {
        const sidebar = sidebarRef.current;
        const backdrop = backdropRef.current;
        const lineTop = lineTopRef.current;
        const lineMiddle = lineMiddleRef.current;
        const lineBottom = lineBottomRef.current;

        const ctx = gsap.context(() => {
            if (isMobile) {
                if (isOpen) {
                    gsap.to(backdrop, { opacity: 1, duration: 0.3, pointerEvents: 'auto', ease: 'power2.out' });
                    gsap.to(sidebar, { width: 256, duration: 1.2, transformOrigin: 'left center', ease: 'elastic.out(1, 0.5)' });
                    if (lineTop && lineMiddle && lineBottom) {
                        gsap.to(lineTop, { y: 6, rotate: 45, duration: 0.3, ease: 'power2.out' });
                        gsap.to(lineMiddle, { opacity: 0, scaleX: 0, duration: 0.2, ease: 'power2.out' });
                        gsap.to(lineBottom, { y: -6, rotate: -45, duration: 0.3, ease: 'power2.out' });
                    }
                } else {
                    gsap.to(backdrop, { opacity: 0, duration: 0.3, pointerEvents: 'none', ease: 'power2.in' });
                    gsap.to(sidebar, { width: 0, duration: 0.4, transformOrigin: 'left center', ease: 'power2.inOut' });
                    if (lineTop && lineMiddle && lineBottom) {
                        gsap.to(lineTop, { y: 0, rotate: 0, duration: 0.3, ease: 'power2.inOut' });
                        gsap.to(lineMiddle, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.inOut' });
                        gsap.to(lineBottom, { y: 0, rotate: 0, duration: 0.3, ease: 'power2.inOut' });
                    }
                }
            } else {
                gsap.set(backdrop, { opacity: 0, pointerEvents: 'none' });

                if (isOpen) {
                    gsap.to(sidebar, { width: 256, duration: 0.8, transformOrigin: 'left center', ease: 'elastic.out(1, 0.75)' });
                    if (lineTop && lineMiddle && lineBottom) {
                        gsap.to(lineTop, { y: 0, rotate: 0, duration: 0.3, ease: 'power2.inOut' });
                        gsap.to(lineMiddle, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.inOut' });
                        gsap.to(lineBottom, { y: 0, rotate: 0, duration: 0.3, ease: 'power2.inOut' });
                    }
                } else {
                    gsap.to(sidebar, { width: 80, duration: 0.5, transformOrigin: 'left center', ease: 'power3.out' });
                    if (lineTop && lineMiddle && lineBottom) {
                        gsap.to(lineTop, { y: 6, rotate: 45, duration: 0.3, ease: 'power2.out' });
                        gsap.to(lineMiddle, { opacity: 0, scaleX: 0, duration: 0.2, ease: 'power2.out' });
                        gsap.to(lineBottom, { y: -6, rotate: -45, duration: 0.3, ease: 'power2.out' });
                    }
                }
            }
        });

        return () => ctx.revert();
    }, [isOpen, isMobile]);

    const handleMouseEnter = () => {
        if (isMobile || isOpen) return;
        gsap.to(sidebarRef.current, {
            width: 256,
            duration: 0.8,
            transformOrigin: 'left center',
            ease: 'elastic.out(1, 0.65)'
        });
    };

    const handleMouseLeave = () => {
        if (isMobile || isOpen) return;
        gsap.to(sidebarRef.current, {
            width: 80,
            duration: 0.4,
            transformOrigin: 'left center',
            ease: 'power3.inOut'
        });
    };

    return { sidebarRef, backdropRef, lineTopRef, lineMiddleRef, lineBottomRef, isMobile, handleMouseEnter, handleMouseLeave };
}