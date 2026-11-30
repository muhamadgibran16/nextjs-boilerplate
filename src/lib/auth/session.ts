import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { AUTH_COOKIE_NAME } from "@/config/auth";
import { ROUTES } from "@/constants/routes";
import { ApiError } from "@/lib/api/core";
import { serverApi } from "@/lib/api/server";
import type { Session } from "@/types";

/**
 * Ambil session user saat ini, atau `null` bila belum login / session tidak valid.
 * Dibungkus `cache()` supaya hanya 1x request ke backend per render.
 *
 * TODO: sesuaikan endpoint `/auth/me` dan bentuk response dengan backend.
 */
export const getSession = cache(async (): Promise<Session | null> => {
  const hasCookie = (await cookies()).has(AUTH_COOKIE_NAME);
  if (!hasCookie) return null;

  try {
    return await serverApi.get<Session>("/auth/me");
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 403)) return null;
    throw error;
  }
});

/** Dipakai di layout/halaman/Server Action privat. Redirect ke login bila belum login. */
export async function requireSession(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect(ROUTES.login);
  return session;
}
