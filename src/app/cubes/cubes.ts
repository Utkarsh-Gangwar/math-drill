import { ChangeDetectionStrategy, Component } from '@angular/core';
import { powerConfig } from '../practice/power-config';
import { Practice } from '../practice/practice';

/** Cubes drill. Smaller default range since the numbers grow fast. */
export const CUBES_CONFIG = powerConfig({
  exponent: 3,
  heading: 'Cubes',
  noun: 'cubes',
  defaultFrom: 1,
  defaultTo: 15,
  maxValue: 99,
  presets: [
    { from: 1, to: 15 },
    { from: 1, to: 20 },
    { from: 11, to: 20 },
  ],
});

@Component({
  selector: 'app-cubes',
  imports: [Practice],
  template: '<app-practice [config]="config" />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cubes {
  protected readonly config = CUBES_CONFIG;
}
