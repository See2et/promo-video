import type {SLIDE_COUNT} from '../engine/navigation';
import {SlidePlaceholder} from './SlidePlaceholder';
import type {SlideDefinition} from './types';

export const slides = [
  {id: 1, title: 'SVRCのここがすごい！！', tone: 'dark', chapterColor: 'gray', Component: SlidePlaceholder},
  {id: 2, title: 'SVRCとは？', tone: 'light', chapterColor: 'keioRed', visual: 'campus', Component: SlidePlaceholder},
  {id: 3, title: '七夕祭への出展', tone: 'dark', chapterColor: 'keioYellow', visual: 'tanabata', Component: SlidePlaceholder},
  {id: 4, title: '七夕祭の活動実績', tone: 'dark', chapterColor: 'keioYellow', visual: 'tanabata', Component: SlidePlaceholder},
  {id: 5, title: '他大学との交流：バーチャル早慶(+大和)戦！', tone: 'light', chapterColor: 'keioBlue', Component: SlidePlaceholder},
  {id: 6, title: '他大学との交流：バーチャル早慶(+α)戦！', tone: 'light', chapterColor: 'keioBlue', Component: SlidePlaceholder},
  {id: 7, title: '他大学との交流：バーチャル早慶(+α)戦！', tone: 'light', chapterColor: 'keioBlue', Component: SlidePlaceholder},
  {id: 8, title: '研究「も」できるコミュニティを目指して！', tone: 'light', chapterColor: 'keioRed', Component: SlidePlaceholder},
  {id: 9, title: '研究「も」できるコミュニティを目指して！', tone: 'dark', chapterColor: 'keioRed', visual: 'lt', Component: SlidePlaceholder},
  {id: 10, title: '留学生の加入による多言語交流の広がり', tone: 'light', chapterColor: 'keioBlue', Component: SlidePlaceholder},
  {id: 11, title: '「V化祭2027」に出展します！', tone: 'light', chapterColor: 'keioYellow', Component: SlidePlaceholder},
  {id: 12, title: 'SVRC', tone: 'dark', chapterColor: 'gray', Component: SlidePlaceholder},
] as const satisfies readonly SlideDefinition[] & {length: typeof SLIDE_COUNT};
