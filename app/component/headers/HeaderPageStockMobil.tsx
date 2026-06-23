import { LayoutGrid, List, Search } from "lucide-react";

interface FilterItem {
    id: number;
    name: string;
}

interface WrapItemProps {
    filter: FilterItem[];
}

type HeaderProps = {
    WrapItem: WrapItemProps;
    activeFilter: number | null;
    setActiveFilter: (id: number | null) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    viewMode: "list" | "card";
    setViewMode: (mode: "list" | "card") => void;
    totalItems: number;
    allCount: number;
}

export default function HeaderStockMobil({
    WrapItem,
    activeFilter,
    setActiveFilter,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    totalItems,
    allCount
}: Readonly<HeaderProps>) {
    return (
        <div className="w-full flex flex-col gap-4">
            <header className="w-full flex flex-col gap-4 border border-black/10 rounded-2xl bg-white px-4 py-4 shadow-sm">
                <div className="w-full flex md:flex-col flex-col gap-4">
                    <span className="relative justify-between rounded-lg text-gray-600 bg-black/5 border border-transparent focus-within:border-slate-200 focus-within:bg-white items-center flex flex-row gap-2 w-full transition-all">
                        <Search className="w-4 h-4 ml-3 text-slate-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Cari stock mobil agen..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent text-xs font-semibold py-3 pl-1 pr-4 outline-none text-slate-800"
                        />
                    </span>

                    <div className="flex flex-row gap-2 overflow-x-auto no-scrollbar py-0.5">
                        {WrapItem.filter.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveFilter(item.id)}
                                className={`px-4 py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer select-none whitespace-nowrap ${activeFilter === item.id
                                    ? "bg-red-600 text-white border-red-600 shadow-sm shadow-red-600/10"
                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                                    }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <div className="w-full flex flex-row items-center justify-between text-sm font-medium text-slate-600 px-1">
                <div>
                    Menampilkan <span className="font-bold text-slate-900">{totalItems}</span> dari {allCount} unit
                </div>

                <div className="flex items-center border border-slate-200 rounded-lg bg-white p-1 shadow-sm gap-0.5">
                    <button
                        onClick={() => setViewMode("list")}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${viewMode === "list"
                            ? "bg-slate-100 text-slate-900"
                            : "text-slate-400 hover:text-slate-600"
                            }`}
                    >
                        <List className="w-4 h-4" />
                        <span className="text-xs">List</span>
                    </button>
                    <button
                        onClick={() => setViewMode("card")}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${viewMode === "card"
                            ? "bg-slate-100 text-slate-900"
                            : "text-slate-400 hover:text-slate-600"
                            }`}
                    >
                        <LayoutGrid className="w-4 h-4" />
                        <span className="text-xs">Kartu</span>
                    </button>
                </div>
            </div>
        </div>
    );
}