import { PracticeCard, PracticeConfig, RangePreset, superscript } from './practice.model';
import { expandRange } from './practice.util';

export interface PowerConfigOptions {
  /** 2 = squares, 3 = cubes, and so on. */
  exponent: number;
  heading: string;
  noun: string;
  defaultFrom: number;
  defaultTo: number;
  maxValue: number;
  presets: readonly RangePreset[];
  minValue?: number;
  maxCount?: number;
}

/** Builds a range-based drill for x^n. */
export function powerConfig(options: PowerConfigOptions): PracticeConfig {
  const mark = superscript(options.exponent);

  return {
    heading: options.heading,
    blurb: 'Study the list, then take the quiz in random order.',
    noun: options.noun,
    range: {
      defaultFrom: options.defaultFrom,
      defaultTo: options.defaultTo,
      minValue: options.minValue ?? 1,
      maxValue: options.maxValue,
      maxCount: options.maxCount ?? 100,
      presets: options.presets,
    },
    buildCards: (range): PracticeCard[] => {
      if (!range) {
        return [];
      }
      return expandRange(range.from, range.to).map((value) => {
        const answer = value ** options.exponent;
        const factors = Array<number>(options.exponent).fill(value).join(' × ');
        return {
          id: String(value),
          term: `${value}${mark}`,
          display: String(answer),
          prompt: `${factors} =`,
          answer,
          answerDisplay: String(answer),
          note: factors,
        };
      });
    },
  };
}
