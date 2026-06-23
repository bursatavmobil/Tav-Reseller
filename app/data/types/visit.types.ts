export interface StoreLocation {
    id: number;
    sub_district_id: number;
    district_id: number;
    city_id: number;
    province_id: number;
    address: string;
    name: string;
    opening_time: string;
    closing_time: string;
    phone: string;
    latitude: number;
    longitude: number;
    maps: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    working_day: string | null;
}

export interface CarDetail {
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
    factory_warranty: boolean;
    faktur: boolean;
    form_a_url: string | null;
    bpkb: boolean;
    bpkb_url: string | null;
    stnk: boolean;
    stnk_url: string | null;
    stnk_validity_period: string;
    car_year: number;
    current_mileage: number;
    nominal_pembelian: number;
    status: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    created_by: number;
    deleted_by: number | null;
    deposit_lelang: number | null;
    is_lelang: boolean;
    label: string | null;
    maksimal_nego_cash: number | null;
    maksimal_nego_credit: number | null;
    minimum_dp: number;
    mitra_id: number | null;
    mobil_titipan: boolean;
    nama_penerima_pembayaran: string | null;
    no_rekening_pembayaran: string | null;
    nomor_identifikasi_kendaraan_bermotor_url: string | null;
    nomor_mesin: string | null;
    nomor_rangka: string | null;
    pembelian: string | null;
    po_id: number | null;
    proof_of_payment_car: string | null;
    registration_date: string;
    registration_type: string | null;
    requisition_id: number | null;
    service_book: boolean;
    spare_key: boolean;
    status_approval: string | null;
    status_note: string | null;
    store_location: StoreLocation;
    surat_pelepasan_hak: string | null;
    bank_pembayaran: string | null;
}

export interface VisitScheduleItem {
    id: number;
    agen_id: number;
    car_id: number;
    status: 'aktif' | 'batal' | 'selesai' | string;
    tipe: string;
    nama_konsumen: string;
    catatan: string;
    tanggal: string;
    jam: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    car: CarDetail;
}

export interface VisitScheduleResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: {
        current_page: number;
        per_page: number;
        total_data: number;
        last_page: number;
        next_page_url: string | null;
        result: VisitScheduleItem[];
    };
    meta: null | Record<string, unknown>;
}

export interface CreateVisitPayload {
    tujuan: string;
    mobil_id: string;
    lokasi_id: string;
    nama_konsumen: string;
    tanggal: string;
    jam: string;
    catatan?: string;
}

export interface CreateVisitResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: Record<string, unknown> | null;
    meta: null | Record<string, unknown>;
}

export interface VisitCounterResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: {
        aktif: number;
        batal: number;
        selesai: number;
    };
    meta: null | Record<string, unknown>;
}