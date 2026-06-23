import { create } from 'zustand';

type AlertType = 'success' | 'error';

interface AlertState {
    isOpen: boolean;
    type: AlertType;
    code?: string | number | null;
    message: string;
    showAlert: (type: AlertType, message: string, code?: string | number | null) => void;
    hideAlert: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
    isOpen: false,
    type: 'success',
    code: null,
    message: '',
    showAlert: (type, message, code = null) => set({ isOpen: true, type, message, code }),
    hideAlert: () => set({ isOpen: false, code: null, message: '' }),
}));