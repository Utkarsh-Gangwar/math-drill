import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Practice } from '../practice/practice';
import { PracticeCard, PracticeConfig } from '../practice/practice.model';

/** Fraction to percentage, the instant-recall set. Percentages as commonly quoted. */
const FRACTION_ROWS: readonly { fraction: string; percent: number }[] = [
  { fraction: '1/2', percent: 50 },
  { fraction: '1/3', percent: 33.33 },
  { fraction: '2/3', percent: 66.67 },
  { fraction: '1/4', percent: 25 },
  { fraction: '3/4', percent: 75 },
  { fraction: '1/5', percent: 20 },
  { fraction: '1/6', percent: 16.67 },
  { fraction: '1/7', percent: 14.28 },
  { fraction: '1/8', percent: 12.5 },
  { fraction: '1/9', percent: 11.11 },
  { fraction: '1/10', percent: 10 },
  { fraction: '1/11', percent: 9.09 },
  { fraction: '1/12', percent: 8.33 },
  { fraction: '1/13', percent: 7.69 },
  { fraction: '1/14', percent: 7.14 },
  { fraction: '1/15', percent: 6.67 },
  { fraction: '1/16', percent: 6.25 },
  { fraction: '1/20', percent: 5 },
];

const FRACTION_CARDS: readonly PracticeCard[] = FRACTION_ROWS.map(
  ({ fraction, percent }): PracticeCard => ({
    id: fraction,
    term: fraction,
    display: `${percent}%`,
    prompt: `${fraction} =`,
    answer: percent,
    answerDisplay: `${percent}%`,
  }),
);

export const FRACTIONS_CONFIG: PracticeConfig = {
  heading: 'Fraction to percentage',
  blurb: 'Instant recall. Study the table, then take the quiz in random order.',
  noun: 'conversions',
  buildCards: () => [...FRACTION_CARDS],
  // The listed values are rounded, so accept either side of the rounding.
  tolerance: 0.01,
  answerUnit: '%',
  answerStep: 'any',
};

@Component({
  selector: 'app-fractions',
  imports: [Practice],
  template: '<app-practice [config]="config" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Fractions {
  protected readonly config = FRACTIONS_CONFIG;
}
