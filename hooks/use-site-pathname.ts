"use client";

import { usePathname } from "next/navigation";

/**
 * usePathname(), normalised. When Vercel pre-renders or regenerates the
 * homepage in the background, the server can report its path as "/index"
 * while the browser reports "/". Using the raw value then makes server and
 * browser render different markup (React hydration error #418).
 */
export function normalizePathname(pathname: string | null | undefined): string {
  if (!pathname) return "/";
  return pathname === "/index" ? "/" : pathname;
}

export function useSitePathname(): string {
  return normalizePathname(usePathname());
}
