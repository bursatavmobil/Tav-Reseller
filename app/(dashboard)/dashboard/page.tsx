'use client'

import CardHeader from '@/app/component/cards/CardHeader';
import CardListTerjual from '@/app/component/cards/CardListMobilTerjual';
import CardRekapBulanan from '@/app/component/cards/CardRekapBulanan'; // Import komponen baru
import ChartPenjualanBulanan from '@/app/component/charts/ChartPenjualanBulanan';
import { useAppStore } from '@/app/store/use-app-store';
import { useQuery } from '@tanstack/react-query';

export default function DashboardPage() {
    const { userSaldo, setSaldo } = useAppStore()

    const { data: stats, isLoading } = useQuery({
        queryKey: ['dashboard-stats'],
        queryFn: async () => {
            return { totalCars: 42, activeUsers: 5 }
        }
    })

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value).replace(/\s/g, '');
    };


    return (
        <div className="space-y-6">
            <section className="max-w-full flex flex-col justify-center items-center gap-5">
                <CardHeader formatRupiah={formatRupiah } />
                <ChartPenjualanBulanan />

                <div className="flex flex-col lg:flex-row gap-6 items-start justify-center w-full">
                    <div className="flex-1 w-full">
                        <CardListTerjual />
                    </div>

                    <div className="w-full lg:max-w-md flex-shrink-0">
                        <CardRekapBulanan />
                    </div>
                </div>

            </section>
        </div>
    )
}