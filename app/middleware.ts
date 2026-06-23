import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const token = request.cookies.get("token")?.value;

    if (pathname === "/") {
        if (token) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    if (pathname.startsWith("/dashboard")) {
        if (!token) {
            return NextResponse.redirect(new URL("/sign-in", request.url));
        }
    }

    if (pathname.startsWith("/sign-in")) {
        if (token) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
    }


    return NextResponse.next();
}

export const config = {
    matcher: [
        "/",
        "/dashboard/:path*",
        "/sign-in",
    ],
};