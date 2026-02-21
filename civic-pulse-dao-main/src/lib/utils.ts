import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function apiBase() {
  // Return an empty string to force the frontend to use relative paths (e.g. /api/issues)
  // This ensures requests go through the Vite Dev Server proxy configured in `vite.config.ts`
  // and seamlessly bypass any browser CORS restrictions.
  return "";
}
