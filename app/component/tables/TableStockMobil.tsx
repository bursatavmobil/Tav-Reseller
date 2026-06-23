'use client'

import { StockMobilReseller } from "@/app/data/services/stockmobil.service";
import { SearchAlert } from "lucide-react";
import TableRowStockMobil from "./TableRowStockMobil";

interface TableViewProps {
    cars: StockMobilReseller[];
    indexOfFirstItem: number;
    formatRupiah: (value: number) => string;
}

export default function TableStockMobil({ cars, indexOfFirstItem, formatRupiah }: Readonly<TableViewProps>) {
    return (
        <div className="w-full bg-white rounded-2xl border border-black/10 shadow-sm overflow-hidden">
            <div className="w-full overflow-hidden">
                <table className="w-full border-collapse text-left text-sm table-fixed md:table-auto">
                    <thead>
                        <tr className="border-b border-slate-100 text-xs font-bold text-slate-800 bg-white select-none">
                            <th className="py-4 px-3 sm:px-4 w-11 sm:w-12 text-center">No</th>
                            <th className="py-4 px-3 sm:px-4">Deskripsi Unit</th>
                            <th className="py-4 px-4 hidden md:table-cell">Harga Cash</th>
                            <th className="py-4 px-4 hidden md:table-cell">Harga Kredit</th>
                            <th className="py-4 px-4 text-center hidden md:table-cell">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                        {cars.length > 0 ? (
                            cars.map((car, index) => (
                                <TableRowStockMobil
                                    key={car.id}
                                    car={car}
                                    globalIndex={indexOfFirstItem + index + 1}
                                    formatRupiah={formatRupiah}
                                />
                            ))
                        ) : (
                            <tr >

                                <td colSpan={5} className="w-full text-center text-slate-400 font-normal  items-center justify-center gap-4">
                                    <span className="flex flex-col py-3 items-center justify-center w-full ">
                                        <SearchAlert width={30}/>
                                        Tidak ada stock mobil yang cocok.
                                    </span>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}