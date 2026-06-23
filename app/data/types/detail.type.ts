export interface CreatedBy {
    id: number;
    name: string;
}

export interface Inspection {
    id: number;
    car_id: number;
    inspection_id: number;
    status: "PASSED" | "FAILED" | string;
    image_url: string | null;
    note: string | null;
    inspection_sub_category_id: number;
    inspection_name: string;
}

export interface InspectionSubCategory {
    inspection_category_id: number;
    inspection_sub_category_name: string;
    total: number;
    inspection: Inspection[];
}

export interface CarInspection {
    inspection_category_name: string;
    inspection_category_icon: string;
    total: number;
    inspection_sub_category: InspectionSubCategory[];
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

export interface Brand {
    id: number;
    name: string;
    icon: string;
}

export interface CarType {
    id: number;
    name: string;
    icon: string;
}

export interface Transmission {
    id: number;
    name: string;
}

export interface CarColor {
    id: number;
    name: string;
    hex: string;
}

export interface CarModel {
    id: number;
    brand_id: number;
    name: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface Variation {
    id: number;
    car_model_id: number;
    name: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
}

export interface CarImage {
    id: number;
    car_id: number;
    image_category_id: number;
    image_url: string;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    name: "Cover" | "Eksterior" | "Interior" | string;
}

export interface CarDetailData {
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
    status: "BOOKING" | "AVAILABLE" | "SOLD" | string;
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
    created_by: CreatedBy;
    deleted_by: string | null;
    car_inspections: CarInspection[];
    car_cover: string;
    current_mileage_original: number;
    store_location: StoreLocation;
    brand: Brand;
    type: CarType;
    transmission: Transmission;
    color: CarColor;
    car_model: CarModel;
    variation: Variation;
    car_images: CarImage[];
}

export interface CarDetailResponse {
    status: boolean;
    code: string;
    text: string;
    method: string;
    data: CarDetailData;
}