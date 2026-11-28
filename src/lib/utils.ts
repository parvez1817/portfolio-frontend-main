import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// In development, use Vite's /api proxy so the browser stays on the frontend
// origin and avoids cross-origin preflight requests. Production uses the
// deployed Express API directly.
export const API_URL = import.meta.env.PROD
  ? "https://portfolio-backend-njrm.onrender.com"
  : "";
