export interface PenarikanItem {
    id: number;
    agen_id: number;
    status: 'diajukan' | 'sukses' | string;
    nominal: number;
    bank: string;
    nama_di_rekening: string;
    no_rekening: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface PaginatedPenarikanData {
    total_data: number;
    per_page: number;
    current_page: number;
    last_page: number;
    next_page_url: string;
    result: PenarikanItem[];
}

export interface PaginatedPenarikanResponse {
    status: boolean;
    code: string;
    text: string;
    method: string;
    data: PaginatedPenarikanData;
    meta: null;
}