import "server-only";

import { z } from "zod";

// Variabel rahasia (DATABASE_URL, API key, dll.). Import dari Client Component akan gagal saat build.
const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  // URL backend untuk panggilan server-side (mis. jaringan internal). Fallback: NEXT_PUBLIC_API_URL.
  API_URL: z.url().optional(),
  // DATABASE_URL: z.url(),
});

export const serverEnv = serverSchema.parse(process.env);
