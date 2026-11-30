import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-xl font-semibold">404 — Halaman tidak ditemukan</h1>
        <Link href={ROUTES.home} className={buttonVariants({ variant: "outline" })}>
          Kembali ke beranda
        </Link>
      </main>
      <Footer />
    </>
  );
}
