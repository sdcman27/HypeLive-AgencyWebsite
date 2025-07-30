import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";

export async function middleware(req) {
  const res = NextResponse.next();

  const supabase = createMiddlewareClient({
    req,
    res,
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    options: {
      cookies: () => cookies(),
      headers: () => headers(),
    },
  });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const isLoginRoute = req.nextUrl.pathname === "/login";

  // If not logged in and trying to access protected page → redirect to /login
  if (!session && !isLoginRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // If logged in and visiting /login → redirect to /dashboard
  if (session && isLoginRoute) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/login"],
};
