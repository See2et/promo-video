import type {SLIDE_COUNT} from '../engine/navigation';
import {ExchangeGallerySlide, ExchangeIntroSlide, ExchangeTeamsSlide} from './deck/ExchangeSlides';
import {OverviewSlide, TitleSlide} from './deck/OpeningSlides';
import {EndingSlide, MultilingualSlide, VkasaiSlide} from './deck/OutlookSlides';
import {ResearchLtSlide, ResearchVisionSlide} from './deck/ResearchSlides';
import {TanabataExpoSlide, TanabataMetricsSlide} from './deck/TanabataSlides';
import type {SlideDefinition} from './types';

export const slides = [
  {id: 1, title: 'SVRCのここがすごい！！', tone: 'dark', chapterColor: 'gray', Component: TitleSlide},
  {id: 2, title: 'SVRCとは？', tone: 'light', chapterColor: 'keioRed', visual: 'campus', Component: OverviewSlide},
  {id: 3, title: '七夕祭への出展', tone: 'dark', chapterColor: 'keioYellow', visual: 'tanabata', Component: TanabataExpoSlide},
  {id: 4, title: '七夕祭の活動実績', tone: 'dark', chapterColor: 'keioYellow', visual: 'tanabata', Component: TanabataMetricsSlide},
  {id: 5, title: '他大学との交流：バーチャル早慶(+大和)戦！', tone: 'light', chapterColor: 'keioBlue', Component: ExchangeIntroSlide},
  {id: 6, title: '他大学との交流：バーチャル早慶(+α)戦！', tone: 'light', chapterColor: 'keioBlue', Component: ExchangeTeamsSlide},
  {id: 7, title: '他大学との交流：バーチャル早慶(+α)戦！', tone: 'light', chapterColor: 'keioBlue', Component: ExchangeGallerySlide},
  {id: 8, title: '研究「も」できるコミュニティを目指して！', tone: 'light', chapterColor: 'keioRed', Component: ResearchVisionSlide},
  {id: 9, title: '研究「も」できるコミュニティを目指して！', tone: 'dark', chapterColor: 'keioRed', visual: 'lt', Component: ResearchLtSlide},
  {id: 10, title: '留学生の加入による多言語交流の広がり', tone: 'light', chapterColor: 'keioBlue', Component: MultilingualSlide},
  {id: 11, title: '「V化祭2027」に出展します！', tone: 'light', chapterColor: 'keioYellow', Component: VkasaiSlide},
  {id: 12, title: 'SVRC', tone: 'dark', chapterColor: 'gray', visual: 'ending', hideCornerLogo: true, Component: EndingSlide},
] as const satisfies readonly SlideDefinition[] & {length: typeof SLIDE_COUNT};
