import { StockMobilReseller } from '../services/stockmobil.service';

export type PaymentType = 'CASH' | 'CREDIT';
export type NegotiationStatus = 'NEW' | 'PENDING' | 'APPROVED' | 'REJECTED';

export interface NegotiationPayload {
    id?: number;
    car_id: number;
    bidder: string;
    bidder_phone: string;
    negotiated_price: number;
    payment_type: PaymentType;
}

export interface NegotiationItem {
    id: number;
    car_id: number;
    bidder: string;
    bidder_phone: string;
    starting_price: number;
    negotiated_price: number;
    status: NegotiationStatus;
    payment_type: PaymentType;
    sales_id: number | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    status_note: string | null;
    order_id: number | null;
    suggest_price_coo: number | null;
    suggest_price_ceo: number | null;
    customer_id: number | null;
    agen_id: number;
    sales: null;
    car: StockMobilReseller;
    agen?: {
        id: number;
        gavatar: string;
        name: string;
        email: string;
        no_whatsapp: string;
        status: string;
    };
}

export interface NegotiationPaginationData {
    total_data: number;
    per_page: number;
    current_page: number;
    last_page: number;
    next_page_url: string | null;
    result: NegotiationItem[];
}

export interface NegotiationListApiResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: NegotiationPaginationData;
    meta: null;
}

export interface NegotiationDetailApiResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: NegotiationItem;
    meta: null;
}