import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Vite reads VITE_API_URL at build time. Keep the local proxy as the
// development fallback and use the current Render API as the production fallback.
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
export const API_URL = (
  configuredApiUrl ||
  (import.meta.env.PROD ? "https://portfolio-backend-main-1ebd.onrender.com" : "")
).replace(/\/+$/, "");
