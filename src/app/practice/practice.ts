import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Attempt,
  Phase,
  PracticeCard,
  PracticeConfig,
  RangePreset,
  RangeValue,
} from './practice.model';
import { shuffle } from './practice.util';

/** A number input bound with ngModel yields a number, or null once cleared. */
type NumberInput = number | string | null;

/**
 * Study-then-quiz drill. Everything mode specific comes from `config`,
 * so a new mode is a `PracticeConfig` and nothing else.
 */
@Component({
  selector: 'app-practice',
  imports: [FormsModule],
  templateUrl: './practice.html',
  styleUrl: './practice.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Practice {
  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');

  readonly config = input.required<PracticeConfig>();

  // Reset when the mode changes, so switching tabs starts fresh.
  protected readonly phase = linkedSignal<PracticeConfig, Phase>({
    source: this.config,
    computation: () => 'study',
  });
  protected readonly from = linkedSignal<NumberInput>(() => this.config().range?.defaultFrom ?? 0);
  protected readonly to = linkedSignal<NumberInput>(() => this.config().range?.defaultTo ?? 0);

  protected readonly cards = signal<PracticeCard[]>([]);
  protected readonly index = signal(0);
  protected readonly attempts = signal<Attempt[]>([]);
  protected readonly answer = signal<NumberInput>('');
  /** Result of the question just answered, shown until the next answer. */
  protected readonly lastAttempt = signal<Attempt | null>(null);

  private readonly fromValue = computed(() => toNumber(this.from(), true));
  private readonly toValue = computed(() => toNumber(this.to(), true));

  /** Why the range can't be used, or null when it's good to go. */
  protected readonly rangeError = computed<string | null>(() => {
    const settings = this.config().range;
    if (!settings) {
      return null;
    }
    const from = this.fromValue();
    const to = this.toValue();
    if (from === null || to === null) {
      return 'Enter a start and an end number.';
    }
    if (from < settings.minValue || to < settings.minValue) {
      return `Numbers must be ${settings.minValue} or higher.`;
    }
    if (from > settings.maxValue || to > settings.maxValue) {
      return `Numbers must be ${settings.maxValue} or lower.`;
    }
    if (to < from) {
      return 'The end number must be at least the start number.';
    }
    if (to - from + 1 > settings.maxCount) {
      return `That's more than ${settings.maxCount} questions. Narrow the range.`;
    }
    return null;
  });

  protected readonly canStart = computed(() => this.rangeError() === null && this.studyCards().length > 0);

  /** The deck to study before the quiz starts. */
  protected readonly studyCards = computed(() => {
    const config = this.config();
    if (!config.range) {
      return config.buildCards(null);
    }
    if (this.rangeError() !== null) {
      return [];
    }
    const range: RangeValue = { from: this.fromValue()!, to: this.toValue()! };
    return config.buildCards(range);
  });

  protected readonly current = computed<PracticeCard | null>(
    () => this.cards()[this.index()] ?? null,
  );
  protected readonly total = computed(() => this.cards().length);
  protected readonly answered = computed(() => this.attempts().length);
  protected readonly correctCount = computed(() => this.attempts().filter((a) => a.correct).length);
  protected readonly mistakes = computed(() => this.attempts().filter((a) => !a.correct));
  protected readonly progress = computed(() =>
    this.total() ? Math.round((this.answered() / this.total()) * 100) : 0,
  );

  constructor() {
    // Keep the answer box focused as the user moves through the round.
    effect(() => {
      if (this.phase() !== 'round') {
        return;
      }
      this.index();
      this.answerInput()?.nativeElement.focus();
    });
  }

  protected isPresetActive(preset: RangePreset): boolean {
    return this.fromValue() === preset.from && this.toValue() === preset.to;
  }

  protected applyPreset(preset: RangePreset): void {
    this.from.set(preset.from);
    this.to.set(preset.to);
  }

  /** Formats a typed answer for read-back, e.g. "14.3%". */
  protected withUnit(value: number): string {
    return `${value}${this.config().answerUnit ?? ''}`;
  }

  /** Starts a fresh round with a newly shuffled deck. */
  protected startQuiz(): void {
    if (!this.canStart()) {
      return;
    }
    this.cards.set(shuffle(this.studyCards()));
    this.index.set(0);
    this.attempts.set([]);
    this.lastAttempt.set(null);
    this.answer.set('');
    this.phase.set('round');
  }

  protected submit(): void {
    const card = this.current();
    const given = toNumber(this.answer(), false);
    if (card === null || given === null) {
      return;
    }

    const tolerance = this.config().tolerance ?? 0;
    const correct = Math.abs(given - card.answer) <= tolerance;
    const attempt: Attempt = { card, given, correct };

    this.attempts.update((list) => [...list, attempt]);
    this.lastAttempt.set(attempt);
    this.answer.set('');

    const next = this.index() + 1;
    this.index.set(next);
    if (next >= this.total()) {
      this.phase.set('summary');
    }
  }

  /** "do you want to restart" -> yes: reshuffle the same deck and go again. */
  protected restart(): void {
    this.startQuiz();
  }

  /** Back to the study table, keeping the current range. */
  protected backToStudy(): void {
    this.phase.set('study');
  }
}

/** Coerces whatever a number input hands back into a number, or null. */
function toNumber(raw: NumberInput, whole: boolean): number | null {
  if (raw === null || raw === '') {
    return null;
  }
  const parsed = typeof raw === 'number' ? raw : Number(raw.trim());
  if (!Number.isFinite(parsed)) {
    return null;
  }
  return whole ? Math.trunc(parsed) : parsed;
}
