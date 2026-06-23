// chat.service.ts

import axios from 'axios';
import {
    NegotiationChatListResponse,
    SendChatPayload,
    SendChatResponse
} from '../types/negochat.type'; // Pastikan path ini mengarah ke file type kamu
import Config from './config';
import { getAuthHeaders } from './headers';

const BASE_URL = Config();

export const negotiationChatService = {
    getChats: async (negoId: number): Promise<NegotiationChatListResponse> => {
        const response = await axios.get<NegotiationChatListResponse>(
            `${BASE_URL}/v1/agen/negotiation/${negoId}/chat`,
            {
                headers: getAuthHeaders(),
            }
        );
        return response.data;
    },

    sendChat: async (negoId: number, payload: SendChatPayload): Promise<SendChatResponse> => {
        const response = await axios.post<SendChatResponse>(
            `${BASE_URL}/v1/agen/negotiation/${negoId}/chat`,
            payload,
            {
                headers: getAuthHeaders(),
            }
        );
        return response.data;
    },

    deleteChat: async (negoId: number, chatId: number): Promise<SendChatResponse> => {
        const response = await axios.delete<SendChatResponse>(
            `${BASE_URL}/v1/agen/negotiation/${negoId}/chat/${chatId}`,
            {
                headers: getAuthHeaders(),
            }
        );
        return response.data;
    },
};