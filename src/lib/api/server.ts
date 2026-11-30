import "server-only";

import { cookies } from "next/headers";

import { clientEnv } from "@/env/client";
import { serverEnv } from "@/env/server";

import { createHttpClient } from "./core";

/**
 * HTTP client untuk **server** (Server Component, Server Action, route handler).
 * - Base URL: `API_URL` (internal) bila di-set, jika tidak `NEXT_PUBLIC_API_URL`.
 * - Meneruskan cookie request user ke backend, jadi auth berbasis cookie berjalan.
 *   Bila backend memakai header `Authorization: Bearer`, ubah `getInit` di bawah.
 *
 * Memanggil `cookies()` membuat route menjadi dinamis; bungkus pemakainya dengan <Suspense>.
 */
export const serverApi = createHttpClient({
  baseUrl: serverEnv.API_URL ?? clientEnv.NEXT_PUBLIC_API_URL,
  getInit: async () => ({
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  }),
});
