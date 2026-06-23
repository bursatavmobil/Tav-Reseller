export const getAuthHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") ?? "" : "";
    return {
        Authorization: `Bearer ${token}`,
    };
};

export const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.tav.id";
