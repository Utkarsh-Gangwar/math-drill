import { ChangeDetectionStrategy, Component } from '@angular/core';
import { powerConfig } from '../practice/power-config';
import { Practice } from '../practice/practice';

/** Squares drill. Defaults and presets match sq.py. */
export const SQUARES_CONFIG = powerConfig({
  exponent: 2,
  heading: 'Squares',
  noun: 'squares',
  defaultFrom: 11,
  defaultTo: 20,
  maxValue: 999,
  presets: [
    { from: 11, to: 20 },
    { from: 11, to: 30 },
  ],
});

@Component({
  selector: 'app-squares',
  imports: [Practice],
  template: '<app-practice [config]="config" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Squares {
  protected readonly config = SQUARES_CONFIG;
}
