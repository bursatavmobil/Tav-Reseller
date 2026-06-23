'use client'

import { saldoServices } from '@/app/data/services/saldo.service'
import { useQuery } from '@tanstack/react-query'
import gsap from 'gsap'
import { Loader2 } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts'
import type { TooltipContentProps } from 'recharts/types/component/Tooltip'
import DropdownMonthPicker from './DropDownCalenderPick'

interface ChartDataItem {
    name: string;
    Penjualan: number;
}

export default function ChartPenjualanBulanan() {
    const chartRef = useRef<HTMLDivElement>(null)
    const [filterBulan, setFilterBulan] = useState(() => new Date().getMonth())
    const [filterTahun, setFilterTahun] = useState(() => new Date().getFullYear())

    const { data: komisiResponse, isLoading } = useQuery({
        queryKey: ['chart-penjualan-bulanan'],
        queryFn: () => saldoServices.getRiwayatKomisi(1, 1000),
    })

    const chartData = useMemo(() => {
        const listKomisi = komisiResponse?.data?.result ?? []
        const jumlahHari = new Date(filterTahun, filterBulan + 1, 0).getDate()
        const dailyCounter = Array.from({ length: jumlahHari }, (_, i) => ({
            name: `${i + 1}`,
            Penjualan: 0
        }))

        listKomisi.forEach((item) => {
            if (item.updated_at) {
                const tanggal = new Date(item.updated_at)
                if (
                    !isNaN(tanggal.getTime()) &&
                    tanggal.getMonth() === filterBulan &&
                    tanggal.getFullYear() === filterTahun
                ) {
                    const tglIndex = tanggal.getDate() - 1
                    if (dailyCounter[tglIndex]) {
                        dailyCounter[tglIndex].Penjualan += 1
                    }
                }
            }
        })

        return dailyCounter
    }, [komisiResponse, filterBulan, filterTahun])

    useEffect(() => {
        if (!isLoading && chartRef.current) {
            gsap.fromTo(
                chartRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
            )
        }
    }, [isLoading, filterBulan, filterTahun])

    if (isLoading) {
        return (
            <div className="w-full bg-white border border-black/10 rounded-xl p-6 h-[340px] sm:h-[380px] flex flex-col items-center justify-center">
                <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
                <span className="text-xs text-slate-400 mt-2">Memuat grafik penjualan...</span>
            </div>
        )
    }

    return (
        <div
            ref={chartRef}
            className="w-full bg-white border border-black/10 rounded-xl p-4 sm:p-5"
        >
            <div className="flex flex-row items-center justify-between mb-5">
                <div className="flex flex-col">
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-700">
                        Grafik Penjualan
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-slate-400 font-normal">
                        Total unit terjual berdasarkan rentang waktu bulan pilihan
                    </p>
                </div>

                <DropdownMonthPicker
                    selectedMonth={filterBulan}
                    selectedYear={filterTahun}
                    onChange={(month, year) => {
                        setFilterBulan(month)
                        setFilterTahun(year)
                    }}
                />
            </div>

            <div className="w-full h-[220px] sm:h-[250px] -ml-6 sm:-ml-4">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={chartData}
                        margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
                    >
                        <CartesianGrid
                            strokeDasharray="4 4"
                            stroke="#F1F5F9"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="name"
                            stroke="#94A3B8"
                            fontSize={10}
                            fontWeight={500}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                            interval={Math.floor(chartData.length / 7)}
                        />
                        <YAxis
                            stroke="#94A3B8"
                            fontSize={10}
                            fontWeight={500}
                            tickLine={false}
                            axisLine={false}
                            dx={-5}
                            allowDecimals={false}
                        />

                        <Tooltip
                            content={CustomTooltip}
                            cursor={{ stroke: '#2563EB', strokeWidth: 1, strokeDasharray: '6 6' }}
                            wrapperStyle={{ outline: 'none' }}
                        />

                        <Line
                            type="monotone"
                            dataKey="Penjualan"
                            stroke="#2563EB"
                            strokeWidth={2}
                            dot={{ r: 1, fill: '#2563EB' }}
                            activeDot={{
                                r: 4,
                                stroke: '#2563EB',
                                strokeWidth: 1.5,
                                fill: 'white'
                            }}
                            isAnimationActive={true}
                            animationDuration={800}
                            animationEasing="ease-in-out"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            <div className="flex flex-row items-center gap-2 mt-3 text-xs font-medium text-slate-600 pl-4 sm:pl-6">
                <div className="w-3 h-[2px] bg-[#2563EB] rounded-full"></div>
                <span>Penjualan (Unit)</span>
            </div>
        </div>
    )
}

const CustomTooltip = ({ active, payload }: TooltipContentProps) => {
    if (active && payload && payload.length) {
        const currentItem = payload[0];
        const rawData = currentItem.payload as ChartDataItem;

        return (
            <div className="bg-slate-950/95 border border-slate-800 p-2 rounded-lg shadow-lg backdrop-blur-sm">
                <p className="text-[10px] font-normal text-slate-400 mb-0.5">
                    Tanggal {rawData?.name ?? ""}
                </p>
                <p className="text-xs font-semibold text-white flex flex-row items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#2563EB] rounded-full"></span>
                    Penjualan: <span className="text-blue-400">{currentItem.value} Unit</span>
                </p>
            </div>
        )
    }
    return null
}