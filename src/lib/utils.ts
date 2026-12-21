import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Padrão shadcn: junta classes e resolve conflitos do Tailwind (a última vence).
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
