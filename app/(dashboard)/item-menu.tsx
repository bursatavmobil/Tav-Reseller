import { CalendarArrowUp, CarFront, LayoutDashboard, MessageSquareText, Settings, Wallet } from "lucide-react";

const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Stock Mobil', href: '/stock-mobil', icon: CarFront },
    { name: 'Saldo', href: '/saldo', icon: Wallet },
    { name: 'Jadwal Kunjungan', href: '/jadwal-kunjungan', icon: CalendarArrowUp },
    { name: 'Chat Admin', href: '/chat-admin', icon: MessageSquareText },
    { name: 'Pengaturan', href: '/pengaturan', icon: Settings },
]

export default menuItems;