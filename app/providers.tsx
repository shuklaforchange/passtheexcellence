"use client";

import { ThemeProvider } from "next-themes";

/**
 * The only client boundary wrapping the whole tree.
 *
 * Kept deliberately thin: Navbar and Footer are rendered as *children* from
 * the server layout, so passing them through here does not pull them into the
 * client bundle. Importing them inside this file would.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
