export interface Clock {
  now(): Date;
  nowMs(): number;
  toIso(): string;
}

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }

  nowMs(): number {
    return Date.now();
  }

  toIso(): string {
    return new Date().toISOString();
  }
}

/**
 * Deterministic clock for unit and integration testing of time-sensitive
 * fermentation, proofing, baking, and timer-alert behaviors.
 */
export class ManualClock implements Clock {
  private currentMs: number;

  constructor(initialIsoOrMs: string | number = '2026-12-17T08:00:00.000Z') {
    this.currentMs =
      typeof initialIsoOrMs === 'number'
        ? initialIsoOrMs
        : Date.parse(initialIsoOrMs);
  }

  now(): Date {
    return new Date(this.currentMs);
  }

  nowMs(): number {
    return this.currentMs;
  }

  toIso(): string {
    return new Date(this.currentMs).toISOString();
  }

  setNow(isoOrMs: string | number): void {
    this.currentMs =
      typeof isoOrMs === 'number' ? isoOrMs : Date.parse(isoOrMs);
  }

  advanceSeconds(seconds: number): void {
    this.currentMs += seconds * 1000;
  }

  advanceMinutes(minutes: number): void {
    this.currentMs += minutes * 60 * 1000;
  }
}
