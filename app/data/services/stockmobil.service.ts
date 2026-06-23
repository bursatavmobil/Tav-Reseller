import axios from 'axios';
import { CarDetailResponse } from '../types/detail.type';
import Config from './config';
import { getAuthHeaders } from './headers';

export interface CarColor {
    id: number;
    name: string;
    hex: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface StoreLocation {
    id: number;
    sub_district_id: number;
    district_id: number;
    city_id: number;
    province_id: number;
    name: string;
    address: string;
    maps: string;
    opening_time: string;
    closing_time: string;
    phone: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    latitude: number;
    longitude: number;
    working_day: string | null;
}

export interface StockMobilReseller {
    id: number;
    name: string;
    store_location_id: number;
    brand_id: number;
    type_id: number;
    transmission_id: number;
    color_id: number;
    car_model_id: number;
    variation_id: number;
    cash_price: number;
    credit_price: number;
    no_plat: string;
    fuel_type: string;
    number_of_seats: number;
    description: string;
    label: string | null;
    registration_type: string | null;
    spare_key: boolean;
    factory_warranty: boolean;
    registration_date: string;
    current_mileage: string;
    stnk_validity_period: string;
    status: string;
    inspection_document_url: string | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    mitra_id: number | null;
    minimum_dp: number;
    car_year: number;
    pembelian: string | null;
    po_id: number | null;
    requisition_id: number | null;
    status_approval: string | null;
    status_note: string | null;
    proof_of_payment_car: string | null;
    mobil_titipan: boolean;
    created_by: number;
    deleted_by: number | null;
    bank_pembayaran: string | null;
    no_rekening_pembayaran: string | null;
    nama_penerima_pembayaran: string | null;
    bpkb: boolean;
    stnk: boolean;
    faktur: boolean;
    service_book: boolean;
    nomor_mesin: string | null;
    nomor_rangka: string | null;
    is_lelang: boolean;
    deposit_lelang: number | null;
    nominal_pembelian: number;
    surat_pelepasan_hak: string | null;
    bpkb_url: string | null;
    stnk_url: string | null;
    form_a_url: string | null;
    nomor_identifikasi_kendaraan_bermotor_url: string | null;
    maksimal_nego_cash: number | null;
    maksimal_nego_credit: number | null;
    color: CarColor;
    store_location: StoreLocation;
    car_cover: string;
}

export interface CarPaginationData {
    total_data: number;
    per_page: number;
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    result: StockMobilReseller[];
}

export interface CarListApiResponse {
    status: boolean;
    code: string | number;
    text: string;
    method?: string;
    data: CarPaginationData | StockMobilReseller[] | null;
}




const BASE_URL = Config();

export const stockMobilServices = {
    getAllStock: async (
        page: number = 1,
        perPage: number = 10,
        searchCar: string = "",
        status: string = ""
    ): Promise<CarPaginationData> => {
        const params: Record<string, string | number> = {
            page: page,
            perpage: perPage,
        };

        if (searchCar) {
            params['search[name]'] = searchCar;
        }

        if (status) {
            params['filter_multiple_value[status][]'] = status;
        }

        const response = await axios.get<CarListApiResponse>(
            `${BASE_URL}/v1/agen/visit-schedule/car`,
            {
                params,
                headers: getAuthHeaders()
            }
        );

        const resBody = response.data;

        const defaultFallback: CarPaginationData = {
            total_data: 0,
            per_page: perPage,
            current_page: page,
            last_page: 1,
            next_page_url: null,
            result: []
        };

        if (resBody?.data) {
            const dataContent = resBody.data;

            if (typeof dataContent === 'object' && 'result' in dataContent && Array.isArray(dataContent.result)) {
                return dataContent as CarPaginationData;
            }

            if (Array.isArray(dataContent)) {
                return {
                    ...defaultFallback,
                    total_data: dataContent.length,
                    result: dataContent
                };
            }
        }

        return defaultFallback;
    },

    async getCarDetail(id: string | number): Promise<CarDetailResponse> {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/agen/visit-schedule/car/${id}`, {
            method: 'GET',
            headers: getAuthHeaders()
        });

        if (!response.ok) {
            throw new Error('Failed to fetch car detail data');
        }

        return response.json();
    }


};