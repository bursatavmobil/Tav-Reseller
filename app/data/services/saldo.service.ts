import axios from 'axios';
import { PaginatedPenarikanResponse } from '../types/saldo.types';
import Config from './config';
import { getAuthHeaders } from './headers';

const BASE_URL = Config();


export interface KomisiItem {
    id: number;
    car_cover: string;
    name: string;
    order: {
        car: {
            car_cover: string,
            name: string
        }
        order_type: string
    };
    agen_id: string;
    nominal: number;
    updated_at?: string;
    created_at?: string;
    status?: 'success' | 'requested';
}

export interface KomisiApiResponse {
    status: boolean;
    code: string | number;
    text: string;
    data: {
        current_page: number;
        per_page: number;
        total_data: number;
        last_page: number;
        result: KomisiItem[];
    };
}



export interface PenarikanPayload {
    nominal: number;
}

export interface PenarikanResponse {
    status: boolean;
    code: string;
    text: string;
    method: string;
    data: {
        id: number;
        agen_id: number;
        status: string;
        nominal: number;
        bank: string;
        nama_di_rekening: string;
        no_rekening: string;
        updated_at: string;
        created_at: string;
    };
    meta: null;
}

export const saldoServices = {
    getRiwayatKomisi: async (page: number = 1, perPage: number = 10): Promise<KomisiApiResponse> => {
        const response = await axios.get<KomisiApiResponse>(
            `${BASE_URL}/v1/agen/saldo/riwayat-komisi`,
            {
                params: {
                    page,
                    perpage: perPage
                },
                headers: getAuthHeaders()
            }
        );
        return response.data;
    },
    getPenarikanHistory: async (page: number, perPage: number = 5): Promise<PaginatedPenarikanResponse> => {
        const response = await axios.get<PaginatedPenarikanResponse>(
            `${BASE_URL}/v1/agen/saldo/penarikan`,
            {
                headers: getAuthHeaders(),
                params: {
                    perpage: perPage,
                    page: page,
                    'filter_multiple_value[status][]': ['diajukan', 'sukses']
                }
            }
        );
        return response.data;
    },
    createPenarikan: async (payload: PenarikanPayload): Promise<PenarikanResponse> => {
        const response = await axios.post<PenarikanResponse>(
            `${BASE_URL}/v1/agen/saldo/penarikan`,
            payload,
            {
                headers: getAuthHeaders()
            }
        );
        return response.data;
    }

};