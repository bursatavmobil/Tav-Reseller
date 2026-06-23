import { create } from 'zustand';
import { NegotiationItem } from '../data/types/negotiation.type';

interface NegotiationState {
    selectedId: number | null;
    selectedCar: NegotiationItem['car'] | null;
    activeNegotiation: NegotiationItem | null;
    setSelectedNegotiation: (id: number | null, car: NegotiationItem['car'] | null, fullItem?: NegotiationItem) => void;
}

export const useNegotiationStore = create<NegotiationState>((set) => ({
    selectedId: null,
    selectedCar: null,
    activeNegotiation: null,
    setSelectedNegotiation: (id, car, fullItem) => set({
        selectedId: id,
        selectedCar: car,
        activeNegotiation: fullItem ?? null
    }),
}));