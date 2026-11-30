import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { AUTH_COOKIE_NAME } from "@/config/auth";
import { ROUTES } from "@/constants/routes";

/**
 * Redirect cepat ke login berdasarkan ADA/TIDAKNYA cookie session. Ini hanya optimasi UX,
 * BUKAN pengaman: validasi sesungguhnya ada di `requireSession()` (src/lib/auth/session.ts).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = request.cookies.has(AUTH_COOKIE_NAME);

  const isPrivate = pathname === ROUTES.dashboard || pathname.startsWith(`${ROUTES.dashboard}/`);

  if (isPrivate && !hasSession) {
    const url = new URL(ROUTES.login, request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  // Sengaja TIDAK redirect /login → /dashboard hanya karena ada cookie: cookie kedaluwarsa/invalid
  // akan membuat redirect loop dengan requireSession(). Lakukan di halaman login setelah getSession().

  return NextResponse.next();
}

// Tambahkan route privat baru ke sini (matcher harus konstanta).
export const config = {
  matcher: ["/dashboard/:path*"],
};
