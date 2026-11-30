import type { Metadata } from "next";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {["Users", "Orders", "Revenue"].map((label) => (
          <Card key={label}>
            <CardTitle>{label}</CardTitle>
            <CardDescription>—</CardDescription>
          </Card>
        ))}
      </div>
    </div>
  );
}
