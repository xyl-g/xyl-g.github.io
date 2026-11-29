export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(2)} kg`;
  }
  return `${grams} g`;
}

export interface GearItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  scenarios: string[];
  weightG: number;
  status: string;
  note: string;
  tags: string[];
  image?: string;
}
