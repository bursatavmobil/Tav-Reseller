"use client";

import { useAppStore } from "@/app/store/use-app-store";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function GoogleSignButton() {
    const router = useRouter();
    const params = useSearchParams();
    const setToken = useAppStore((s) => s.setToken);
    const initTokenFromStorage = useAppStore((s) => s.initTokenFromStorage);

    const [isRedirecting, setIsRedirecting] = useState(false);

    useEffect(() => {
        initTokenFromStorage();
    }, [initTokenFromStorage]);

    useEffect(() => {
        const token = params.get("token");
        if (!token) return;

        setToken(token);
        router.replace("/(dashboard)");
    }, [params, router, setToken]);

    const mutation = useMutation({
        mutationFn: async () => {
            return `${process.env.NEXT_PUBLIC_API_URL}/v1/agen/auth/google`;
        },
        onSuccess: (redirectUrl) => {
            setIsRedirecting(true); 
            window.location.href = redirectUrl;
        },
    });

    const isLoading = mutation.isPending || isRedirecting;

    return (
        <button
            type="button"
            onClick={() => mutation.mutate()}
            disabled={isLoading}
            className={`px-4 py-3 flex flex-row gap-2 justify-center items-center rounded bg-white border-black border text-black font-semibold transition-all ${isLoading ? "opacity-75 cursor-not-allowed" : "cursor-pointer hover:bg-slate-50"
                }`}
        >
            {isLoading ? (
                <div className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Memproses...</span>
                </div>
            ) : (
                <>
                    <svg width={20} viewBox="-3 0 262 262" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" fill="#000000">
                        <path d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" fill="#4285F4"></path>
                        <path d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 12.478-45.257 12.478-34.745 0-64.258-23.358-74.777-54.814l-1.554.132-40.309 31.18-.529 1.488C34.95 233.15 79.475 261.1 130.55 261.1" fill="#34A853"></path>
                        <path d="M55.773 155.229c-2.538-7.687-3.99-15.959-3.99-24.229 0-8.27 1.452-16.542 3.99-24.229l-.062-1.728-40.643-31.556-1.332.633C5.166 89.475 0 109.5 0 131s5.166 41.525 13.736 56.854l42.037-32.625" fill="#FBBC05"></path>
                        <path d="M130.55 51.522c24.514 0 41.05 10.59 50.48 19.439l36.56-35.836C195.42 13.056 165.798 0 130.55 0 79.475 0 34.95 27.95 13.736 65.146l42.03 32.618c10.526-31.456 40.039-54.242 74.784-54.242" fill="#EA4335"></path>
                    </svg>
                    <span>Masuk dengan Google</span>
                </>
            )}
        </button>
    );
}