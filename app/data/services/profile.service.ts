import axios from 'axios';
import {
    KycApiResponse,
    KycFormFields,
    ProfileApiResponse,
    UpdateProfilePayload
} from '../types/profile.type';
import Config from './config';
import { getAuthHeaders } from './headers';

export const BASE_URL = Config();

export const profileService = {
    getProfile: async (): Promise<ProfileApiResponse> => {
        const response = await axios.get<ProfileApiResponse>(
            `${BASE_URL}/v1/agen/profile`,
            {
                headers: getAuthHeaders()
            }
        );
        return response.data;
    },

    updateProfile: async (payload: UpdateProfilePayload): Promise<ProfileApiResponse> => {
        const response = await axios.put<ProfileApiResponse>(
            `${BASE_URL}/v1/agen/profile`,
            payload,
            {
                headers: {
                    ...getAuthHeaders(),
                    'Content-Type': 'application/json'
                }
            }
        );
        return response.data;
    },


    submitKyc: async (fields: KycFormFields): Promise<KycApiResponse> => {
        const formData = new FormData();

        Object.keys(fields).forEach((key) => {
            const value = fields[key as keyof KycFormFields];
            if (value !== null) {
                if (value instanceof File) {
                    formData.append(key, value);
                } else {
                    formData.append(key, String(value));
                }
            }
        });

        const response = await axios.post<KycApiResponse>(
            `${BASE_URL}/v1/agen/profile/kyc`,
            formData,
            {
                headers: {
                    ...getAuthHeaders(),
                    'Content-Type': 'multipart/form-data'
                }
            }
        );
        return response.data;
    },


    updateKyc: async (fields: KycFormFields): Promise<KycApiResponse> => {
        const formData = new FormData();

        Object.keys(fields).forEach((key) => {
            const value = fields[key as keyof KycFormFields];
            if (value !== null) {
                if (value instanceof File) {
                    formData.append(key, value);
                } else {
                    formData.append(key, String(value));
                }
            }
        });

        // Menggunakan PUT untuk skenario update data yang sudah ada
        const response = await axios.put<KycApiResponse>(
            `${BASE_URL}/v1/agen/profile/kyc`,
            formData,
            {
                headers: {
                    ...getAuthHeaders(),
                    'Content-Type': 'multipart/form-data'
                }
            }
        );
        return response.data;
    }
};