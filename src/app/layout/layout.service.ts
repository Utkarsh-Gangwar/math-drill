import { Injectable, effect, signal } from '@angular/core';

const STORAGE_KEY = 'math-practice.nav.collapsed';
/** Below this width the nav behaves as an overlay instead of a rail. */
const MOBILE_BREAKPOINT = 768;

/** Holds the side navigation state so the shell and the nav itself stay in sync. */
@Injectable({ providedIn: 'root' })
export class LayoutService {
  readonly collapsed = signal(readStored() ?? isNarrowScreen());

  constructor() {
    effect(() => {
      const value = this.collapsed();
      try {
        localStorage.setItem(STORAGE_KEY, String(value));
      } catch {
        // Storage can be unavailable (private mode); the nav still works.
      }
    });
  }

  toggle(): void {
    this.collapsed.update((value) => !value);
  }

  collapse(): void {
    this.collapsed.set(true);
  }

  /** On small screens the nav covers the content, so close it after navigating. */
  collapseIfNarrow(): void {
    if (isNarrowScreen()) {
      this.collapse();
    }
  }
}

function readStored(): boolean | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === null ? null : raw === 'true';
  } catch {
    return null;
  }
}

function isNarrowScreen(): boolean {
  return typeof window !== 'undefined' && window.innerWidth <= MOBILE_BREAKPOINT;
}
