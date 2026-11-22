/**
 * Birth-time accuracy grade, and the uncertainty band it implies.
 *
 * Every astrology platform takes a birth time and computes once, as though the
 * time were exact. It almost never is. The grade says how much the recorded
 * time can be trusted, and the band is what the engine then searches, so a
 * verdict is reported with its stability instead of as a point estimate.
 *
 * The four grades follow the Rodden convention, which is what astrologers
 * already use to describe a birth record:
 *
 *   AA  birth certificate or hospital record, to the minute   ±0  (taken exact)
 *   A   from a biography, autobiography, or a relative's note  ±5
 *   B   from memory, or a source of unknown reliability        ±15
 *   C   no reliable source, or conflicting times               ±30
 *
 * A grade is not a claim about the person. It is a claim about the paper the
 * time was written on, and it is the reader's to declare.
 */
export type BirthTimeGrade = 'AA' | 'A' | 'B' | 'C';

export interface GradeDefinition {
  grade: BirthTimeGrade;
  label: string;
  /** Half-width of the search band, in minutes. 0 means "taken as exact". */
  bandMinutes: number;
  description: string;
  /** What a reader should expect to see when this grade is applied. */
  effect: string;
}

export const BIRTH_TIME_GRADES: Record<BirthTimeGrade, GradeDefinition> = {
  AA: {
    grade: 'AA',
    label: 'AA — record',
    bandMinutes: 0,
    description:
      'The time comes from a birth certificate, a hospital record, or an official register, written at the time of birth to the minute.',
    effect:
      'Taken as exact. No band is searched, and the reading is reported as a single verdict.',
  },
  A: {
    grade: 'A',
    label: 'A — documented',
    bandMinutes: 5,
    description:
      'The time comes from a biography, an autobiography, a diary, or a note made by a parent or relative near the birth.',
    effect:
      'Searched across ±5 minutes. Each verdict reports how many of the eleven samples agree, and at which minute it changes.',
  },
  B: {
    grade: 'B',
    label: 'B — remembered',
    bandMinutes: 15,
    description:
      'The time comes from memory, often recalled long after the event, or from a source whose reliability is not stated.',
    effect:
      'Searched across ±15 minutes. Verdicts that flip inside the band are marked unstable.',
  },
  C: {
    grade: 'C',
    label: 'C — unreliable',
    bandMinutes: 30,
    description:
      'There is no reliable source, or two sources give times that disagree. A chart can still be cast, but the time is a guess.',
    effect:
      'Searched across ±30 minutes. Most time-sensitive readings will be unstable, and the report says so rather than picking one.',
  },
};

/** The minute offsets to sample for a grade. AA returns a single sample. */
export function sampleOffsets(grade: BirthTimeGrade): number[] {
  const band = BIRTH_TIME_GRADES[grade].bandMinutes;
  if (band === 0) return [0];
  // Every minute across the band, so the exact flip point is found rather than
  // approximated. ±5 is 11 samples, ±15 is 31, ±30 is 61.
  const out: number[] = [];
  for (let m = -band; m <= band; m++) out.push(m);
  return out;
}

/** Shift a birth time by a number of minutes, crossing hours and days safely. */
export function shiftBirthTime(
  input: { year: number; month: number; day: number; hour: number; minute: number; second: number },
  offsetMinutes: number
): { year: number; month: number; day: number; hour: number; minute: number; second: number } {
  const d = new Date(Date.UTC(input.year, input.month - 1, input.day, input.hour, input.minute, input.second));
  d.setUTCMinutes(d.getUTCMinutes() + offsetMinutes);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    second: d.getUTCSeconds(),
  };
}
