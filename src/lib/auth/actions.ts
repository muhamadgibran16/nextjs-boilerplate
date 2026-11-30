"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { AUTH_COOKIE_NAME } from "@/config/auth";
import { ROUTES } from "@/constants/routes";
import { serverApi } from "@/lib/api/server";

// TODO: tambahkan `login(formData)` — validasi dengan Zod, panggil serverApi.post("/auth/login"),
// lalu set cookie bila backend mengembalikan token (bukan Set-Cookie langsung).

export async function logout() {
  // TODO: sesuaikan endpoint logout backend.
  await serverApi.post("/auth/logout").catch(() => undefined);
  (await cookies()).delete(AUTH_COOKIE_NAME);
  redirect(ROUTES.login);
}
