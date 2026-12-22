import type { Metadata } from "next";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Masuk",
  robots: { index: false },
};

// TODO: bila memakai param `next`, validasi harus diawali "/" dan bukan "//" (cegah open redirect).
// Redirect ke dashboard bila getSession() sudah valid.
export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 items-center px-4 py-16">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Masuk</CardTitle>
          <CardDescription>
            TODO: form login (Server Action) yang memanggil backend.
          </CardDescription>
        </CardHeader>
      </Card>
    </main>
  );
}
