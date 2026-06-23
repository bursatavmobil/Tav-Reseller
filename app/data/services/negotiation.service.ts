/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import {
    NegotiationDetailApiResponse,
    NegotiationListApiResponse,
    NegotiationPayload
} from '../types/negotiation.type';
import Config from './config';
import { getAuthHeaders } from './headers';

export const BASE_URL = Config();

export const negotiationService = {
    submitNegotiation: async (payload: NegotiationPayload): Promise<any> => {
        const response = await axios.post<any>(
            `${BASE_URL}/v1/agen/negotiation`,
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

    getNegotiations: async (page: number = 1, perPage: number = 10): Promise<NegotiationListApiResponse> => {
        const response = await axios.get<NegotiationListApiResponse>(
            `${BASE_URL}/v1/agen/negotiation`,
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

    getNegotiationDetail: async (id: number): Promise<NegotiationDetailApiResponse> => {
        const response = await axios.get<NegotiationDetailApiResponse>(
            `${BASE_URL}/v1/agen/negotiation/${id}`,
            {
                headers: getAuthHeaders()
            }
        );
        return response.data;
    }
};