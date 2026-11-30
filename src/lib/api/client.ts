import { clientEnv } from "@/env/client";

import { createHttpClient } from "./core";

/**
 * HTTP client untuk **browser** (Client Component, event handler, TanStack Query).
 * Memakai `NEXT_PUBLIC_API_URL` dan mengirim cookie (`credentials: "include"`)
 * supaya session cookie dari backend ikut terkirim.
 *
 * Di Server Component / Server Action, pakai `serverApi` dari `@/lib/api/server`.
 */
export const api = createHttpClient({
  baseUrl: clientEnv.NEXT_PUBLIC_API_URL,
  getInit: () => ({ credentials: "include" }),
});
