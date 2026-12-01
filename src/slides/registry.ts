import type {SLIDE_COUNT} from '../engine/navigation';
import {ExchangeIntroSlide, ExchangeVictorySlide} from './deck/ExchangeSlides';
import {OverviewSlide, TitleSlide} from './deck/OpeningSlides';
import {EndingSlide, MultilingualSlide, Vkasai2026Slide, VkasaiSlide} from './deck/OutlookSlides';
import {ResearchLtSlide, ResearchVisionSlide} from './deck/ResearchSlides';
import {TanabataBookSlide, TanabataExpoSlide} from './deck/TanabataSlides';
import type {SlideDefinition} from './types';

export const slides = [
  {id: 1, title: 'SVRCの今までとこれから', tone: 'dark', chapterColor: 'gray', Component: TitleSlide},
  {id: 2, title: 'SVRCとは？', tone: 'light', chapterColor: 'keioRed', visual: 'campus', Component: OverviewSlide},
  {id: 3, title: 'できたよ報告LT会', tone: 'dark', chapterColor: 'keioRed', visual: 'lt', Component: ResearchLtSlide},
  {id: 4, title: '研究「も」できるコミュニティを目指して！', tone: 'light', chapterColor: 'keioRed', Component: ResearchVisionSlide},
  {id: 5, title: '七夕祭への出展', tone: 'dark', chapterColor: 'keioYellow', visual: 'tanabata', Component: TanabataExpoSlide},
  {id: 6, title: '会誌を初刊行！', tone: 'dark', chapterColor: 'keioYellow', Component: TanabataBookSlide},
  {id: 7, title: '他大学との交流：バーチャル早慶(+大和)戦！', tone: 'light', chapterColor: 'keioBlue', Component: ExchangeIntroSlide},
  {id: 8, title: '他大学との交流：バーチャル早慶(+大和)戦！', tone: 'light', chapterColor: 'keioBlue', Component: ExchangeVictorySlide},
  {id: 9, title: '留学生の加入による多言語交流の広がり', tone: 'light', chapterColor: 'keioBlue', Component: MultilingualSlide},
  {id: 10, title: 'V化祭2026', tone: 'light', chapterColor: 'keioYellow', Component: Vkasai2026Slide},
  {id: 11, title: '「V化祭2027」に出展します！', tone: 'light', chapterColor: 'keioYellow', Component: VkasaiSlide},
  {id: 12, title: 'SVRC', tone: 'dark', chapterColor: 'gray', visual: 'ending', hideCornerLogo: true, Component: EndingSlide},
] as const satisfies readonly SlideDefinition[] & {length: typeof SLIDE_COUNT};
