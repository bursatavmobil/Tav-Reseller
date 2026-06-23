
import { create } from 'zustand';
export interface ListingPrice {
    id: number;
    nominal: number;
    metode: "CASH" | "KREDIT" | string;
}

export interface Customer {
    id_customer: number;
    name: string;
}

export interface Agen {
    id_agen: number;
    name: string;
}

export interface PenawaranItem {
    id: number;
    status: string;
    listing_price: ListingPrice;
    customer: Customer;
    agen: Agen;
}

export type PenawaranType = {
    data: PenawaranItem[];
};

export interface NegoCarItem {
    car_id: number;
    name: string;
    car_year: number;
    car_cover: string;
    cash_price: number;
    credit_price: number;
    penawaran: PenawaranItem[];
}

export type ListNegoCarType = {
    data: NegoCarItem[];
};

interface ChatState {
    selectedCar: NegoCarItem | null;
    setSelectedCar: (car: NegoCarItem | null) => void;
}

export const useChatStore = create<ChatState>((set) => ({
    selectedCar: null,
    setSelectedCar: (car) => set({ selectedCar: car }),
}));