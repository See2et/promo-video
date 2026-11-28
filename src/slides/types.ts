import type {ComponentType} from 'react';
import type {colors} from '../config/design';

export type SlideTone = 'light' | 'dark';
export type SlideVisual = 'campus' | 'tanabata' | 'lt';

export type SlideContentProps = {slide: SlideDefinition};

export type SlideDefinition = {
  readonly id: number;
  readonly title: string;
  readonly tone: SlideTone;
  readonly chapterColor: keyof typeof colors;
  readonly visual?: SlideVisual;
  readonly Component: ComponentType<SlideContentProps>;
};
