/**
 * The birth-time grade is a property of the record, not of the chart, so it is
 * kept in local storage and read by every surface that needs it.
 */
import type { BirthTimeGrade } from './birth-time-grade';

const KEY = 'ganaka.birthTimeGrade';

export function getBirthTimeGrade(): BirthTimeGrade {
  if (typeof window === 'undefined') return 'A';
  const v = window.localStorage.getItem(KEY);
  return v === 'AA' || v === 'A' || v === 'B' || v === 'C' ? v : 'A';
}

export function setBirthTimeGrade(g: BirthTimeGrade): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, g);
}
