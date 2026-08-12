"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Thin wrapper around `next-themes` that:
 *  - sets `data-theme` on <html> (so our CSS variables flip cleanly)
 *  - defaults to the OS preference on first visit
 *  - persists the user's choice in localStorage
 *  - disables the color/background transition on the very first paint
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="theme"
    >
      {children}
    </NextThemesProvider>
  );
}
