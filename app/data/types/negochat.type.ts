export interface Negotiation {
    id: number;
    car_id: number;
    bidder: string;
    bidder_phone: string;
    starting_price: number;
    negotiated_price: number;
    status: string;
    payment_type: string;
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
}

export interface LogNegotiationChat {
    id: number;
    negotiation_chat_id: number;
    user_id: number;
    type_user: 'admin' | 'agen';
    is_read: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    name: string;
}

export interface ChatMessageItem {
    id: number;
    negotiation_id: number;
    user_id_pengirim: number;
    waktu: string;
    pesan: string | null;
    nominal: number;
    is_approve: boolean | null;
    approval_by: number | null;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    type_user: 'admin' | 'agen';
    approval_name: string | null;
    pengirim_name: string;
    pengirim_foto: string | null;
    negotiation: Negotiation;
    log_negotiation_chat: LogNegotiationChat[];
}

export interface SendChatPayload {
    pesan: string;
    nominal?: number;
}

export interface NegotiationChatListResponse {
    status: boolean;
    code: string;
    text: string;
    method: string;
    data: ChatMessageItem[];
    meta: null;
}

export interface SendChatResponse {
    status: boolean;
    code: string;
    text: string;
    method: string;
    data: ChatMessageItem | null;
    meta: null;
}

export interface SocketMessagePayload {
    negotiation_id: number;
}