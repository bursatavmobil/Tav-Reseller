import axios from "axios";
import {
    CreateVisitPayload,
    CreateVisitResponse,


    VisitCounterResponse,
    VisitScheduleResponse
} from "../types/visit.types";
import Config from "./config";
import { getAuthHeaders } from "./headers";

const BASE_URL = Config();

export const visitService = {
    getVisitSchedules: async (page = 1, perPage = 10, status?: string): Promise<VisitScheduleResponse> => {
        const response = await axios.get<VisitScheduleResponse>(`${BASE_URL}/v1/agen/visit-schedule`, {
            params: {
                page,
                perpage: perPage,
                status: status && status !== "Semua" ? status : undefined
            },
            headers: getAuthHeaders()
        });
        return response.data;
    },

    createVisitSchedule: async (payload: CreateVisitPayload): Promise<CreateVisitResponse> => {
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : "";

        const response = await axios.post<CreateVisitResponse>(`${BASE_URL}/v1/agen/visit-schedule`, payload, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });
        return response.data;
    },

    getVisitCounter: async (): Promise<VisitCounterResponse> => {
        const response = await axios.get<VisitCounterResponse>(
            `${BASE_URL}/v1/agen/visit-schedule/counter-status-visit`,
            {
                headers: getAuthHeaders()
            }
        );
        return response.data;
    }
};