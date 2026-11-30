import { clientEnv } from "@/env/client";

export const siteConfig = {
  name: "Next.js Boilerplate",
  description: "Boilerplate Next.js dengan App Router, TypeScript, dan Tailwind CSS.",
  url: clientEnv.NEXT_PUBLIC_APP_URL,
  locale: "id_ID",
  keywords: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
} as const;
