import { requireSession } from "@/lib/auth/session";

/**
 * Server Component penjaga: redirect ke /login bila belum login.
 * Membaca cookie (dinamis) → harus dibungkus <Suspense> oleh pemakainya (cacheComponents).
 */
export async function AuthGuard({ children }: { children: React.ReactNode }) {
  await requireSession();
  return children;
}
