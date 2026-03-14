import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export function formatCurrency(amount: number, currency: string = 'EUR', locale: string = 'ro-RO') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formatează o dată în format românesc
 */
export function formatDate(date: string | Date, includeTime: boolean = false) {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (includeTime) {
    return dateObj.toLocaleString('ro-RO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  
  return dateObj.toLocaleDateString('ro-RO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Calculează timpul trecut de la o dată
 */
export function getTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffMins < 1) return 'acum';
  if (diffMins === 1) return '1 minut în urmă';
  if (diffMins < 60) return `${diffMins} minute în urmă`;
  if (diffHours === 1) return '1 oră în urmă';
  if (diffHours < 24) return `${diffHours} ore în urmă`;
  if (diffDays === 1) return 'ieri';
  if (diffDays < 7) return `${diffDays} zile în urmă`;
  if (diffWeeks === 1) return '1 săptămână în urmă';
  if (diffWeeks < 4) return `${diffWeeks} săptămâni în urmă`;
  if (diffMonths === 1) return '1 lună în urmă';
  if (diffMonths < 12) return `${diffMonths} luni în urmă`;
  
  return date.toLocaleDateString('ro-RO');
}

/**
 * Generează un număr de ofertă unic
 */
export function generateOfferNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  return `OFF-${year}${month}-${random}`;
}

/**
 * Validează un email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Truncate text la un număr specificat de caractere
 */
export function truncateText(text: string, maxLength: number = 50): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Calculează puterea parolei
 */
export function getPasswordStrength(password: string): {
  strength: number;
  label: string;
  color: string;
} {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  
  const labels = ['Foarte slabă', 'Slabă', 'Medie', 'Bună', 'Excelentă'];
  const colors = ['text-destructive', 'text-orange-500', 'text-yellow-500', 'text-blue-500', 'text-success'];
  
  return {
    strength,
    label: labels[strength] || labels[0],
    color: colors[strength] || colors[0],
  };
}

/**
 * Debounce function pentru căutare
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Descarcă un blob ca fișier
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Copiază text în clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}