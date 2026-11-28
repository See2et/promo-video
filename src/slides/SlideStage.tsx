import {BrandMark} from '../components/BrandMark';
import {colors} from '../config/design';
import {SLIDE_COUNT} from '../engine/navigation';
import {SlidePlayer} from './SlidePlayer';
import type {SlideDefinition} from './types';
import {slideVisuals} from './visuals';

export function SlideStage({slide, preview = false}: {slide: SlideDefinition; preview?: boolean}) {
  const {Component, visual} = slide;
  return <div className={`slide-stage slide-stage--${slide.tone}`} data-slide={slide.id}>
    {/* The visual identity keeps the gallery player mounted between slides 3 and 4. */}
    {visual && <SlidePlayer key={visual} {...slideVisuals[visual]} preview={preview}/>}
    <Component key={slide.id} slide={slide}/>
    <BrandMark dark={slide.tone === 'dark'} style={{position: 'absolute', width: '8.33%', top: '2%', right: '3.5%'}}/>
    <div className="slide-progress" aria-hidden="true" style={{
      background: colors[slide.chapterColor],
      width: `${slide.id / SLIDE_COUNT * 100}%`,
    }}/>
  </div>;
}
