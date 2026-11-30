# Next.js Boilerplate

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + ESLint + Prettier + Zod.
Sudah termasuk security headers, SEO (metadata, sitemap, robots, OG image), dan aturan urutan import.

## Mulai

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

Buka http://localhost:3000.

## Scripts

| Script           | Fungsi                          |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Dev server (Turbopack)          |
| `pnpm build`     | Build production                |
| `pnpm start`     | Jalankan hasil build            |
| `pnpm lint`      | ESLint (`lint:fix` untuk fix)   |
| `pnpm format`    | Prettier (`format:check` di CI) |
| `pnpm typecheck` | Cek tipe TypeScript             |

## Struktur

```
src/
├── app/                    # Routing (App Router)
│   ├── (marketing)/        # Route group: halaman publik (/)
│   ├── (auth)/             # Route group: login (/login)
│   ├── (dashboard)/        # Route group: area privat (/dashboard), dijaga AuthGuard
│   ├── api/health/         # Route handler: GET /api/health
│   ├── layout.tsx          # Root layout + metadata SEO (Open Graph, Twitter)
│   ├── loading.tsx         # Loading UI global
│   ├── error.tsx           # Error boundary global
│   ├── not-found.tsx       # Halaman 404
│   ├── robots.ts           # /robots.txt
│   ├── sitemap.ts          # /sitemap.xml
│   ├── manifest.ts         # /manifest.webmanifest
│   └── opengraph-image.tsx # Gambar OG otomatis (1200x630)
├── components/
│   ├── ui/                 # Komponen dasar reusable (Button, Card, ...)
│   ├── auth/               # AuthGuard
│   └── layout/             # Header, Footer, DashboardNav
├── config/                 # Konfigurasi aplikasi (siteConfig)
├── constants/              # Konstanta (routes, nav items)
├── hooks/                  # Custom React hooks
├── lib/
│   ├── api/                # core (shared), client (browser), server (server-only)
│   └── auth/               # getSession/requireSession, server actions (logout)
├── services/               # Pemanggilan API per domain
├── types/                  # Tipe TypeScript bersama
└── env/
    ├── client.ts           # Env NEXT_PUBLIC_* (aman untuk browser)
    └── server.ts           # Env rahasia (server-only)
```

### Konvensi

- Import pakai alias `@/` (contoh: `@/components/ui/button`).
- Nama file `kebab-case`, komponen `PascalCase`.
- Default ke Server Component; tambahkan `"use client"` hanya bila perlu state/efek/event browser.
- Route group `(nama)` mengelompokkan halaman dengan layout sendiri tanpa memengaruhi URL.
- Environment variable baru: tambahkan ke `src/env/client.ts` (publik) atau `src/env/server.ts` (rahasia), lalu ke `.env.example`.
- Urutan import dicek ESLint (`simple-import-sort`): side-effect → react/next → package → `@/` → relative → CSS. Jalankan `pnpm lint:fix` untuk merapikan otomatis.
- Security headers & CSP ada di `next.config.ts`. Tambahkan origin eksternal (API, CDN gambar, analytics) ke direktif CSP yang sesuai.
- Halaman publik baru: tambahkan ke `PUBLIC_ROUTES` di `src/app/sitemap.ts`. Halaman privat: tambahkan ke `disallow` di `src/app/robots.ts`.

### API client & auth

- **Browser** (Client Component): `import { api } from "@/lib/api/client"` — kirim cookie otomatis.
- **Server** (Server Component/Action): `import { serverApi } from "@/lib/api/server"` — meneruskan cookie user, base URL dari `API_URL`.
- Proteksi route dua lapis: `src/proxy.ts` (redirect cepat berdasar cookie) dan `requireSession()` / `<AuthGuard>` (validasi ke backend). Route privat baru: tambahkan ke `matcher` di `proxy.ts`.
- Yang masih TODO sesuai backend: nama cookie (`config/auth.ts`), endpoint `/auth/me` & `/auth/logout`, tipe `Session`, form & action `login`.

# nextjs-boilerplate
