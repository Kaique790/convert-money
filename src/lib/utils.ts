import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina classes CSS de forma inteligente.
 * 1. clsx: permite condicionais como { 'bg-red-500': isError }
 * 2. twMerge: resolve conflitos de classes Tailwind (ex: 'p-2 p-4' vira apenas 'p-4')
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
