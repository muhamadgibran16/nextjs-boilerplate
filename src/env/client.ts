import { z } from "zod";

// Hanya variabel NEXT_PUBLIC_* — nilainya ikut ter-bundle ke browser.
const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
  NEXT_PUBLIC_API_URL: z.url().default("http://localhost:3000/api"),
});

// NEXT_PUBLIC_* must be referenced explicitly so Next.js can inline them in the client bundle.
export const clientEnv = clientSchema.parse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
