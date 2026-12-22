import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";

const FEATURES = [
  { title: "App Router", description: "Route groups, layouts, loading & error boundaries." },
  { title: "TypeScript", description: "Strict mode dengan path alias @/*." },
  { title: "Tailwind CSS v4", description: "Plus cn() helper dan komponen berbasis cva." },
  { title: "Type-safe env", description: "Validasi environment variable dengan Zod." },
];

export default function HomePage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">{siteConfig.name}</h1>
      <p className="text-foreground/70 mt-4 max-w-2xl">{siteConfig.description}</p>
      <Link href={ROUTES.dashboard} className={buttonVariants({ size: "lg", className: "mt-8" })}>
        Buka Dashboard
      </Link>

      <div className="mt-16 grid gap-4 sm:grid-cols-2">
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
