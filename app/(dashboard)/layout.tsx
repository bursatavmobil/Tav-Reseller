// Modifikasi porsi pemanggilan komponen modal di dalam (dashboard)/layout.tsx
'use client'

import { useQuery } from '@tanstack/react-query'
import { ChevronRight, LoaderCircle, LogOut, User } from 'lucide-react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { useSidebarAnimation } from '../animations/use-sidebar-motion'
import CustomAlert from '../component/alerts/CustomAlert'
import KycOnboardingModal from '../component/modals/KycOnboardingModal'; // Import Modal Baru
import LogoutModal from '../component/modals/LogoutModal'

import BannedModal from '../component/modals/BannedModal'
import InReviewModal from '../component/modals/InReviewModal'
import { profileService } from '../data/services/profile.service'
import { stockMobilServices } from '../data/services/stockmobil.service'
import menuItems from './item-menu'

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const pathname = usePathname()
    const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true)
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
    const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false)
    const [isBannedOpen, setIsBannedOpen] = useState<boolean>(false)
    const [isReviewOpen, setIsReviewOpen] = useState<boolean>(false)

    const paths = pathname.split('/').filter(p => p);
    const isStockMobilDetail = paths[0] === 'stock-mobil' && paths[1];
    const currentCarId = isStockMobilDetail ? paths[1] : null;

    const { data: layoutCarDetail } = useQuery({
        queryKey: ['stock-mobil', 'detail', currentCarId],
        queryFn: () => stockMobilServices.getCarDetail(currentCarId!),
        enabled: !!currentCarId,
    });

    const activeCarName = layoutCarDetail?.data?.name;
    const { data: profileResponse, isLoading: isLoadingProfile } = useQuery({
        queryKey: ['profileData'],
        queryFn: () => profileService.getProfile(),
    });

    const profileData = profileResponse?.data;

    useEffect(() => {
        if (!profileData) return;
        const timer = setTimeout(() => {

            if (profileData.status === 'suspended' || profileData.status === 'banned') {
                setIsBannedOpen(true);
                setIsOnboardingOpen(false);
            }

            else if (profileData.status === 'submission' || !profileData.agen_data?.foto_formal) {
                setIsOnboardingOpen(true);
                setIsBannedOpen(false);
            }
            else if (profileData.status === 'in_review') {
                setIsReviewOpen(true);
                setIsOnboardingOpen(false);

            }

            else {
                setIsOnboardingOpen(false);
                setIsReviewOpen(false);
                setIsBannedOpen(false);

            }
        }, 0);

        return () => clearTimeout(timer);
    }, [profileData]);

    const {
        sidebarRef,
        backdropRef,
        lineTopRef,
        lineMiddleRef,
        lineBottomRef,
        isMobile,
        handleMouseEnter,
        handleMouseLeave
    } = useSidebarAnimation(isSidebarOpen)

    const handleLogout = (): void => {
        localStorage.clear();
        document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
        window.location.href = "/sign-in";
    };

    const renderBreadcrumbs = () => {
        if (paths.length === 0) return <span className="text-slate-400 font-medium">Dashboard</span>;

        if (paths[0] === 'stock-mobil') {
            const pageName = "Stock Mobil";
            if (paths[1]) {
                const carName = activeCarName || `Detail Mobil #${paths[1]}`;

                return (
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                        <span className="text-slate-400 font-medium">{pageName}</span>
                        <ChevronRight className="w-3 h-3 text-slate-300" />
                        <span className="text-gray-600 text-lg font-bold max-w-[120px] sm:max-w-none truncate">
                            {carName}
                        </span>
                    </div>
                );
            }
            return (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <ChevronRight className="w-3 h-3 text-slate-300 hidden sm:block" />
                    <span className="text-gray-700 text-lg font-bold">{pageName}</span>
                </div>
            );
        }

        return (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <ChevronRight className="w-3 h-3 text-slate-300 hidden sm:block" />
                <span className="capitalize text-lg text-gray-700 font-bold">{paths[0].replace('-', ' ')}</span>
            </div>
        );
    };

    return (
        <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900 relative">

            <div
                ref={backdropRef}
                className="fixed inset-0 bg-black/50 z-40 md:hidden opacity-0 pointer-events-none"
                onClick={() => !isBannedOpen && setIsSidebarOpen(false)}
            />

            <aside
                ref={sidebarRef}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="fixed inset-y-0 left-0 z-50 md:relative md:flex flex-col bg-black/90 dark:bg-black/80 border-r border-slate-200 h-full w-0 md:w-64 overflow-hidden group/sidebar"
            >
                <div className="h-16 flex items-center px-6 border-b border-white/10 flex-shrink-0 w-64 justify-start">
                    <div className="flex items-center justify-start w-auto">
                        <Image
                            src="/tav-logo.webp"
                            alt="Logo Tav Mobil Indonesia"
                            width={114}
                            height={26}
                            priority
                            className={`object-contain w-auto h-auto transition-opacity duration-300 ${!isSidebarOpen ? 'md:opacity-0 md:group-hover/sidebar:opacity-100' : 'opacity-100'}`}
                        />
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto w-64 overflow-x-hidden">
                    {menuItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))

                        return (
                            <a
                                key={item.href}
                                href={isBannedOpen ? '#' : item.href}
                                onClick={(e) => {
                                    if (isBannedOpen) {
                                        e.preventDefault();
                                        return;
                                    }
                                    if (isMobile) setIsSidebarOpen(false);
                                }}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-[13px] font-medium transition-colors relative group/menu ${isActive
                                    ? 'bg-red-600 text-white'
                                    : 'text-[#A38F77] hover:bg-gray-800 hover:text-white'
                                    } ${isBannedOpen ? 'opacity-50 cursor-not-allowed hover:bg-transparent' : ''}`}
                            >
                                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#A38F77]'}`} />
                                <span className={`whitespace-nowrap transition-opacity duration-200 ${!isSidebarOpen ? 'md:opacity-0 md:group-hover/sidebar:opacity-100' : 'opacity-100'}`}>
                                    {item.name}
                                </span>

                                {!isSidebarOpen && !isBannedOpen && (
                                    <div className="absolute left-16 hidden md:group-hover/menu:block md:group-hover/sidebar:hidden bg-black text-white text-xs font-semibold px-2.5 py-1.5 rounded-md shadow-md whitespace-nowrap z-50 border border-white/10 pointer-events-none">
                                        {item.name}
                                    </div>
                                )}
                            </a>
                        )
                    })}
                </nav>

                <div className="border-t border-white/10 p-4 w-64 flex-shrink-0 flex items-center justify-between gap-2">
                    <span className={`text-[11px] text-slate-500 font-medium transition-opacity duration-300 ${!isSidebarOpen ? 'md:opacity-0 md:group-hover/sidebar:opacity-100' : 'opacity-100'}`}>
                        v1.0.0
                    </span>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="p-2 rounded-lg bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white transition-all cursor-pointer"
                        title="Keluar dari Aplikasi"
                    >
                        <LogOut className="w-4 h-4 stroke-[2.5]" />
                    </button>
                </div>
            </aside>

            <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 z-30 flex-shrink-0 gap-4">
                    <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
                        <button
                            onClick={() => !isBannedOpen && setIsSidebarOpen(!isSidebarOpen)}
                            disabled={isBannedOpen}
                            className="p-2 rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none flex flex-col justify-center items-center gap-1 w-10 h-10 flex-shrink-0 cursor-pointer disabled:opacity-50"
                            aria-label="Toggle Sidebar"
                        >
                            <span ref={lineTopRef} className="w-6 h-0.5 bg-slate-700 block rounded-full" />
                            <span ref={lineMiddleRef} className="w-6 h-0.5 bg-slate-700 block rounded-full" />
                            <span ref={lineBottomRef} className="w-6 h-0.5 bg-slate-700 block rounded-full" />
                        </button>

                        <div className="min-w-0 flex-1 sm:flex-initial">
                            {renderBreadcrumbs()}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4 flex-shrink-0 min-h-[40px]">
                        {isLoadingProfile ? (
                            <div className="flex items-center justify-center w-10 h-10">
                                <LoaderCircle className="w-6 h-6 text-red-600 animate-spin" />
                            </div>
                        ) : (
                            <>
                                <div className="text-right hidden sm:block max-w-[180px]">
                                    <p className="text-sm font-bold text-slate-700 leading-tight truncate">
                                        {profileData?.name || 'Agen'}
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                                        {profileData?.email || '-'}
                                    </p>
                                </div>
                                {profileData?.agen_data?.foto_formal ? (
                                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg overflow-hidden relative border border-slate-200 flex-shrink-0 shadow-sm">
                                        <Image
                                            src={profileData.gavatar || profileData.agen_data.foto_formal}
                                            alt="Foto Profile Agen"
                                            fill
                                            priority
                                            sizes="40px"
                                            className="object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200 flex-shrink-0 shadow-sm">
                                        <User className="w-5 h-5 text-gray-400" />
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-5 bg-slate-50">
                    <div className="max-w-full mx-auto w-full">
                        {isBannedOpen ? (
                            <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
                                <p className="text-gray-500 font-medium">Akses ditangguhkan. Silakan periksa status akun Anda.</p>
                            </div>
                        ) : children}
                    </div>
                </main>
            </div>

            <LogoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleLogout}
                fullName={String(profileData?.name || '')}
            />


            <BannedModal
                isOpen={isBannedOpen}
                onConfirmLogout={handleLogout}
                onOpenOnboarding={() => {
                    setIsBannedOpen(false);
                    setIsOnboardingOpen(true);
                }}
            />


            <KycOnboardingModal
                isOpen={isOnboardingOpen}
                onClose={() => {
                    setIsOnboardingOpen(false);
                    if (profileData?.agen_data?.agen_id !== null) {
                        setIsOnboardingOpen(false)
                    }
                    if (profileData?.status === 'suspended') {
                        setIsBannedOpen(true);
                    }
                }}
            />


            <InReviewModal
                isOpen={isReviewOpen}
                onClose={() => setIsReviewOpen(false)}
            />

            <CustomAlert />
        </div>
    )
}