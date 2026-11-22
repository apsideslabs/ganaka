/**
 * Stability Engine — run the reading across the birth-time band.
 *
 * The one question every platform hides: does this verdict survive the birth
 * time you typed in? A chart read at 19:15 and the same chart read at 19:10 can
 * disagree on every matter, and the reader is never told. This recomputes the
 * time-sensitive parts across the grade's band and reports agreement, so a
 * verdict arrives with its confidence rather than as a point estimate.
 *
 * What is sampled, and why:
 *
 *   lagna sign      moves ~1° per 4 minutes; the whole house reading rests on it
 *   Moon nakshatra  the Vimśottarī sequence is anchored to it
 *   Moon pada       the D-9 lagna follows it
 *
 * Anything that survives the whole band is stable and can be read normally.
 * Anything that flips is reported with the minute it flips, so the reader can
 * see whether their record is inside or outside the margin.
 */
import { calculateFullJyotishaChart } from './calculator';
import { BIRTH_TIME_GRADES, sampleOffsets, shiftBirthTime, type BirthTimeGrade } from './birth-time-grade';

export interface StabilitySample {
  offsetMinutes: number;
  lagnaRashi: number;
  lagnaRashiName: string;
  moonNakshatra: string;
  moonPada: number;
  /** The Moon's rāśi — the Vimśottarī lord follows from the nakṣatra, but the
   *  rāśi is what every kūṭa reading uses. */
  moonRashi: number;
}

export interface StabilityItem {
  label: string;
  /** How many of the samples agree with the modal value. */
  agree: number;
  total: number;
  /** The value at the recorded time. */
  atRecordedTime: string;
  /** The first offset at which the value differs, or null if it never does. */
  changesAtMinutes: number | null;
  stable: boolean;
}

export interface StabilityReport {
  grade: BirthTimeGrade;
  bandMinutes: number;
  samples: StabilitySample[];
  items: StabilityItem[];
  /** True when every sampled item held across the whole band. */
  allStable: boolean;
  /** A one-line statement a reader can act on. */
  verdict: string;
}

function modal(values: string[]): { value: string; count: number } {
  const tally = new Map<string, number>();
  for (const v of values) tally.set(v, (tally.get(v) ?? 0) + 1);
  let best = { value: '', count: 0 };
  for (const [v, c] of tally) if (c > best.count) best = { value: v, count: c };
  return best;
}

function buildItem(
  label: string,
  values: string[],
  offsets: number[]
): StabilityItem {
  const atZero = values[offsets.indexOf(0)] ?? values[0];
  const m = modal(values);
  const flip = offsets.find((o, i) => values[i] !== atZero);
  return {
    label,
    agree: m.count,
    total: values.length,
    atRecordedTime: atZero,
    changesAtMinutes: flip ?? null,
    stable: m.count === values.length,
  };
}

/**
 * Run the chart across the band implied by `grade` and report what holds.
 *
 * AA returns a single sample and everything is trivially stable — which is the
 * point: a record-grade time needs no band, and saying so is more useful than
 * searching a margin that does not exist.
 */
export function assessStability(
  birth: {
    year: number; month: number; day: number;
    hour: number; minute: number; second: number;
    latitude: number; longitude: number; timezoneOffsetHours: number;
    locationName?: string;
  },
  grade: BirthTimeGrade = 'A'
): StabilityReport {
  const band = BIRTH_TIME_GRADES[grade].bandMinutes;
  const offsets = sampleOffsets(grade);

  const samples: StabilitySample[] = offsets.map((off) => {
    const t = shiftBirthTime(birth, off);
    const chart: any = calculateFullJyotishaChart({ ...birth, ...t } as any);
    return {
      offsetMinutes: off,
      lagnaRashi: chart.lagna.rashiNumber,
      lagnaRashiName: chart.lagna.rashiName,
      moonNakshatra: chart.planets.moon.nakshatraName,
      moonPada: chart.planets.moon.pada,
      moonRashi: chart.planets.moon.rashiNumber,
    };
  });

  const items: StabilityItem[] = [
    buildItem('Lagna rāśi', samples.map((s) => s.lagnaRashiName), offsets),
    buildItem('Moon nakṣatra', samples.map((s) => s.moonNakshatra), offsets),
    buildItem('Moon pada', samples.map((s) => `${s.moonNakshatra} pada ${s.moonPada}`), offsets),
    buildItem('Moon rāśi', samples.map((s) => String(s.moonRashi)), offsets),
  ];

  const unstable = items.filter((i) => !i.stable);
  const allStable = unstable.length === 0;

  let verdict: string;
  if (band === 0) {
    verdict = 'Birth time taken as exact (grade AA). No band searched; the reading is a single verdict.';
  } else if (allStable) {
    verdict = `Every sampled value held across ±${band} minutes. The reading does not depend on the minute within your grade.`;
  } else {
    const first = unstable.reduce(
      (a, b) => (a.changesAtMinutes === null ? b : b.changesAtMinutes === null ? a :
        Math.abs(a.changesAtMinutes) <= Math.abs(b.changesAtMinutes) ? a : b)
    );
    verdict =
      `${unstable.length} of ${items.length} sampled values change within ±${band} minutes; ` +
      `the earliest is ${first.label} at ${first.changesAtMinutes! > 0 ? '+' : ''}${first.changesAtMinutes} min. ` +
      `Readings resting on it are not stable at your recorded precision.`;
  }

  return { grade, bandMinutes: band, samples, items, allStable, verdict };
}
