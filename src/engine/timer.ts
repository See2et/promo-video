export const TIMER_DURATION_MS = 7 * 60 * 1000;

type TimerState = {elapsedMs: number; startedAt: number | null};
export type TimerAction = 'start' | 'pause' | 'reset';

export const initialTimer: TimerState = {elapsedMs: 0, startedAt: null};

export function readTimer(timer: TimerState, now: number) {
  const elapsedMs = timer.elapsedMs + (timer.startedAt === null ? 0 : Math.max(0, now - timer.startedAt));
  return {
    elapsedMs,
    remainingMs: Math.max(0, TIMER_DURATION_MS - elapsedMs),
    overtimeMs: Math.max(0, elapsedMs - TIMER_DURATION_MS),
  };
}

export function updateTimer(timer: TimerState, action: TimerAction, now: number): TimerState {
  if (action === 'reset') return initialTimer;
  if (action === 'start' && timer.startedAt === null) return {...timer, startedAt: now};
  if (action === 'pause' && timer.startedAt !== null) {
    return {elapsedMs: readTimer(timer, now).elapsedMs, startedAt: null};
  }
  return timer;
}
