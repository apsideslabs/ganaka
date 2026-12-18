/**
 * Homepage copy.
 *
 * The old page described the engine in the third person: "Precision Sidereal
 * Ephemeris", "Deterministic astronomical kinematics", "Foundational
 * Calculation Architecture". Measured against a comparable site, it used the
 * word "you" once in 636 words. That register is the single largest reason the
 * page reads as machine-written — not the colours, not the spacing.
 *
 * Every string below is written in the second person and carries a number that
 * can be checked. Where a claim is not yet verified, the copy says so rather
 * than rounding up.
 */

export interface ProofPoint {
  value: string;
  unit?: string;
  label: string;
  /** Shown on hover or beneath, so the number is checkable rather than decorative. */
  detail: string;
}

/**
 * The numbers a visitor can act on. Each is a real measurement from the engine,
 * not a marketing figure.
 */
export const PROOF_POINTS: ProofPoint[] = [
  {
    value: '2.45',
    unit: '″',
    label: 'Planet accuracy',
    detail:
      'Largest deviation from Swiss Ephemeris across all nine grahas on the reference chart. The ascendant agrees to 4.44″.',
  },
  {
    value: '337',
    label: 'Aṣṭakavarga bindus',
    detail:
      'The seven bindu totals sum to exactly 337, the BPHS figure. A single wrong cell in the 337-cell table would break the sum.',
  },
  {
    value: '16',
    label: 'Divisional charts',
    detail:
      'D1 through D60, each computed from the exact degree inside the sign — so D9 and D60 move when the birth time moves.',
  },
  {
    value: '1,321',
    label: 'Checks in the suite',
    detail:
      'Every table, formula and boundary asserted on each build. The suite runs on GitHub Actions, not on your device.',
  },
];

export interface Benefit {
  title: string;
  /** What the visitor gets, in their words. */
  body: string;
  /** The concrete thing behind it. */
  detail: string;
}

export const BENEFITS: Benefit[] = [
  {
    title: 'See where every number comes from',
    body:
      'Open any value and the engine tells you which chapter of which treatise it follows — and whether that citation has been checked against the printed text or only against the chapter list.',
    detail: '82 rules across 7 texts · 5 verse-verified, 77 chapter-level, both labelled',
  },
  {
    title: 'Know how much your birth time matters',
    body:
      'Tell Gaṇaka how reliable your recorded time is. It then recomputes across that margin and shows you which readings hold and which change at which minute, instead of printing one verdict and hoping.',
    detail: 'AA / A / B / C grades · ±0 / ±5 / ±15 / ±30 minute bands',
  },
  {
    title: 'Read the chart you actually have',
    body:
      'Whole-sign houses from the ascendant, as Parāśara sets them out, with Ṣoḍaśavargas to D60, Ṣaḍbala in virūpas, and Sarvāṣṭakavarga. Switch any chart to Chandra lagna to see it from the Moon.',
    detail: '16 vargas · Ṣaḍbala in six components · SAV to 337',
  },
  {
    title: 'Match charts in either tradition',
    body:
      'The North Indian Aṣṭakūṭa scores out of 36 on graded points. The South Indian Daśakūṭa reads its ten poruthams as pass or fail, out of ten. Same two charts, both answers, no mixing.',
    detail: '8 kūṭas /36 · 10 poruthams /10 · Maṅgala doṣa from lagna, Moon and Venus',
  },
];

export interface Step {
  n: string;
  title: string;
  body: string;
}

export const STEPS: Step[] = [
  {
    n: '01',
    title: 'Enter the birth details',
    body:
      'Date, time and place. The place resolves to coordinates and the correct historical time zone for that date, so a 1971 Calcutta birth does not use today\u2019s offset.',
  },
  {
    n: '02',
    title: 'Say how sure you are of the time',
    body:
      'A birth certificate is not the same as a remembered time. Pick the grade and Gaṇaka searches that margin, reporting which readings survive it.',
  },
  {
    n: '03',
    title: 'Read, or export the whole chart',
    body:
      'Thirty-two workspace tabs, and a single export carrying every table the chart produced — no interpretations, no verses, just the data, for you or your astrologer to work from.',
  },
];

export interface HonestLimit {
  title: string;
  body: string;
}

/**
 * Stated on the homepage rather than buried in a repository. A page that claims
 * everything works invites distrust; a page that names its gaps earns the rest.
 */
export const LIMITS: HonestLimit[] = [
  {
    title: 'Most citations are chapter-level, not verse-level',
    body:
      '77 of 82 rules give the right chapter and that chapter\u2019s verse count, but the specific verse has not been opened and confirmed. Those are marked as unverified rather than presented as exact.',
  },
  {
    title: 'The KP layer is computed correctly and is not predictive',
    body:
      'Measured on real charts, its windows cover 93–373% of a lifetime, so any event falls inside one by construction. The arithmetic is right; the method does not discriminate. It is included with that caveat, not sold as a feature.',
  },
  {
    title: 'No prediction layer, by design',
    body:
      'Gaṇaka computes and cites. It does not tell you what will happen, and it will not dress a general statement up as a reading of your chart.',
  },
];

export const HERO = {
  eyebrow: 'Sidereal ephemeris · Parāśari · Jaimini',
  /**
   * Second person, one concrete promise, no adjective stack.
   */
  title: 'Your chart, computed to the arcsecond — and every number shows its source.',
  subtitle:
    'Enter a birth time and place. Gaṇaka returns sixteen divisional charts, Ṣaḍbala, Aṣṭakavarga and Vimśottarī timelines, each tied to the chapter it follows — then tells you which of those readings would change if your birth time were five minutes out.',
  ctaPrimary: 'Enter your birth details',
  ctaSecondary: 'See today\u2019s Pañcāṅga',
  ctaTertiary: 'How we calculate',
} as const;
