"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// attribute="class" → menambah class `dark` di <html>, cocok dengan variant dark di globals.css.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
