import { Suspense } from "react";

import { AuthGuard } from "@/components/auth/auth-guard";
import { DashboardNav } from "@/components/layout/dashboard-nav";
import { Header } from "@/components/layout/header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-6 sm:flex-row sm:gap-8 sm:py-8">
        <DashboardNav />
        <main className="min-w-0 flex-1">
          <Suspense fallback={<p className="text-foreground/60 text-sm">Memuat…</p>}>
            <AuthGuard>{children}</AuthGuard>
          </Suspense>
        </main>
      </div>
    </>
  );
}
