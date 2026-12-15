import type { SortOption } from './inventory.page';

export interface SortCase {
  option: SortOption;
  title: string;
  compare: (a: string, b: string) => number;
}

export const nameSortCases: SortCase[] = [
  { option: 'az', title: 'A to Z', compare: (a, b) => a.localeCompare(b) },
  { option: 'za', title: 'Z to A', compare: (a, b) => b.localeCompare(a) },
];

export const SLUGS = {
  backpack: 'sauce-labs-backpack',
  bikeLight: 'sauce-labs-bike-light',
} as const;
