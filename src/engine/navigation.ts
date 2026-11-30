export const SLIDE_COUNT = 11;

export type SlideAction = {type: 'next' | 'prev'} | {type: 'jump'; slide: number};

export function isSlideNumber(slide: unknown): slide is number {
  return typeof slide === 'number' && Number.isInteger(slide) && slide >= 1 && slide <= SLIDE_COUNT;
}

export function getNextSlide(current: number, action: SlideAction): number {
  const target = action.type === 'jump' ? action.slide : current + (action.type === 'next' ? 1 : -1);
  const slide = Number.isNaN(target) ? current : Math.trunc(target);
  return Math.min(SLIDE_COUNT, Math.max(1, slide));
}

export function parseSlideHash(hash: string): number | null {
  if (!/^#[1-9]\d*$/.test(hash)) return null;
  const slide = Number(hash.slice(1));
  return isSlideNumber(slide) ? slide : null;
}

export function formatSlideHash(slide: number): string {
  return `#${getNextSlide(1, {type: 'jump', slide})}`;
}
