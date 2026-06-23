"use client";

import { useAppStore } from "@/app/store/use-app-store";
import Lottie from "lottie-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import loadingAnimation from "../../../../public/loadillustration.json";

export default function AuthCallback() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const setToken = useAppStore((s) => s.setToken);

    const token = searchParams.get("token");
    const email = searchParams.get("email");
    const userid = searchParams.get("user_id");
    const name = searchParams.get("name");

    useEffect(() => {
        if (token && email) {
            localStorage.setItem("token", token);
            localStorage.setItem("email", email);
            if (userid) localStorage.setItem("userid", userid);
            if (name) localStorage.setItem("name", name);
            document.cookie = `token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax;`;
            setToken(token);
            router.replace("/dashboard");
        } else {
            router.replace("/sign-in");
        }
    }, [token, email, userid, name, setToken, router]);

    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-slate-50">
            <div className="flex flex-col items-center gap-2">

                <div className="w-56 h-56">
                    <Lottie
                        animationData={loadingAnimation}
                        loop={true}
                        autoplay={true}
                    />
                </div>
                <p className="text-sm font-bold text-slate-500 animate-pulse">
                    Mempersiapkan Dashboard...
                </p>

            </div>
        </div>
    );
}
