/**
 * Phases of a practice session.
 * `study` shows the values to learn, then the quiz loop mirrors sq.py.
 */
export type Phase = 'study' | 'round' | 'summary';

/** One-click range. */
export interface RangePreset {
  from: number;
  to: number;
}

export interface RangeValue {
  from: number;
  to: number;
}

/** Present when a mode builds its deck from a user-chosen number range. */
export interface RangeSettings {
  defaultFrom: number;
  defaultTo: number;
  minValue: number;
  maxValue: number;
  /** Cap on how many questions a single round may hold. */
  maxCount: number;
  presets: readonly RangePreset[];
}

/** One thing to learn and be quizzed on. */
export interface PracticeCard {
  /** Stable key for tracking. */
  id: string;
  /** Left side of the study row, e.g. "11²" or "1/7". */
  term: string;
  /** Right side of the study row, e.g. "121" or "14.28%". */
  display: string;
  /** Question shown in the quiz, e.g. "11 × 11 =" or "1/7 =". */
  prompt: string;
  /** The value the user has to type. */
  answer: number;
  /** The answer as it should read back, e.g. "14.28%". */
  answerDisplay: string;
  /** Optional aside on a wrong answer, e.g. "11 × 11". */
  note?: string;
}

/** Everything that makes one practice mode differ from another. */
export interface PracticeConfig {
  heading: string;
  blurb: string;
  /** Plural noun used in the study hint, e.g. "squares". */
  noun: string;
  /** Omit for a fixed deck; provide it to show the range form. */
  range?: RangeSettings;
  /** Builds the deck. `range` is null for fixed decks. */
  buildCards: (range: RangeValue | null) => PracticeCard[];
  /** How far off an answer may be, e.g. 0.01 for rounded percentages. */
  tolerance?: number;
  /** Suffix shown beside the answer box, e.g. "%". */
  answerUnit?: string;
  /** `any` lets the user type decimals. */
  answerStep?: number | 'any';
}

/** A single answered question. */
export interface Attempt {
  card: PracticeCard;
  /** What the user typed. */
  given: number;
  correct: boolean;
}

const SUPERSCRIPT_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];

/** 2 -> "²", 3 -> "³", 12 -> "¹²". */
export function superscript(exponent: number): string {
  return String(exponent)
    .split('')
    .map((digit) => SUPERSCRIPT_DIGITS[Number(digit)] ?? digit)
    .join('');
}
