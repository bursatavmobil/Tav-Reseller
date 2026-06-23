export interface UpdateProfilePayload {
    name: string;
    no_whatsapp: string;
}

export interface AgenData {
    id: number;
    agen_id: number;
    no_whatsapp_darurat: string;
    bank: string;
    nama_di_rekening: string;
    no_rekening: string;
    foto_ktp: string;
    foto_formal: string;
    nomor_ktp: string;
    jenis_kelamin: 'laki-laki' | 'perempuan' | string;
    tempat_lahir: string;
    tanggal_lahir: string;
    province_id: number;
    city_id: number;
    district_id: number;
    sub_district_id: number;
    rt: string;
    rw: string;
    alamat: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    foto_kk: string;
}

export interface ProfileData {
    id: number;
    gavatar: string;
    name: string;
    email: string;
    no_whatsapp: string;
    status: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    fcm_id: string | null;
    agen_data: AgenData | null;
}

export interface ProfileApiResponse {
    status: boolean;
    code: string | number;
    text: string;
    method: string;
    data: ProfileData;
    meta: null;
}

export type JenisKelamin = 'laki-laki' | 'perempuan';

export interface KycFormFields {
    no_whatsapp_darurat?: string;
    bank: string;
    nama_di_rekening: string;
    no_rekening: string;
    foto_ktp: File | null;
    foto_formal: File | null;
    foto_kk: File | null;
    nomor_ktp: string;
    jenis_kelamin: JenisKelamin;
    tempat_lahir: string;
    tanggal_lahir: string;
    sub_district_id: string | number;
    rt: string;
    rw: string;
    alamat: string;
}

export interface KycApiResponse {
    status: boolean;
    code: string | number;
    text: string;
    message?: string;
    data: {
        kyc_status: string;
        [key: string]: string | number | boolean | null;
    } | null;
}

export interface ProfileApiErrorData {
    status: boolean;
    code: string | number;
    text: string;
    message?: string;
}