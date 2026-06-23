import gsap from 'gsap';
import { useEffect, useRef } from 'react';

export function useRowDrawerAnimation(isExpanded: boolean) {
    const drawerRef = useRef<HTMLDivElement>(null);
    const iconRef = useRef<HTMLDivElement>(null);
    const isFirstRender = useRef(true);

    useEffect(() => {
        const drawer = drawerRef.current;
        const icon = iconRef.current;
        if (!drawer) return;

        if (isFirstRender.current) {
            gsap.set(drawer, { height: 0, opacity: 0, overflow: 'hidden' });
            if (isExpanded) {
                gsap.set(drawer, { height: 'auto', opacity: 1 });
            }
            isFirstRender.current = false;
            return;
        }

        if (isExpanded) {
            gsap.fromTo(drawer,
                { height: 0, opacity: 0 },
                {
                    height: 'auto',
                    opacity: 1,
                    duration: 0.5,
                    ease: 'power3.out',
                    onStart: () => gsap.set(drawer, { overflow: 'hidden' }),
                    onComplete: () => gsap.set(drawer, { overflow: 'visible' })
                }
            );

            if (icon) gsap.to(icon, { rotate: 180, duration: 0.3, ease: 'power2.out' });
        } else {
            gsap.to(drawer, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: 'power3.inOut',
                onStart: () => gsap.set(drawer, { overflow: 'hidden' })
            });
            if (icon) gsap.to(icon, { rotate: 0, duration: 0.3, ease: 'power2.out' });
        }
    }, [isExpanded]);

    return { drawerRef, iconRef };
}