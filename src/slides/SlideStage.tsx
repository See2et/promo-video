import {BrandMark} from '../components/BrandMark';
import {colors} from '../config/design';
import {SLIDE_COUNT} from '../engine/navigation';
import {slides} from './registry';
import {SlidePlayer, type SlidePreviewMode} from './SlidePlayer';
import type {SlideDefinition} from './types';
import {slideVisuals} from './visuals';

export function SlideStage({slide, preview = false}: {
  slide: SlideDefinition;
  preview?: boolean | SlidePreviewMode;
}) {
  const {Component, visual} = slide;
  const previewMode: SlidePreviewMode = preview === true ? 'static' : preview;
  const isPreview = previewMode !== false;

  return <div
    className={`slide-stage slide-stage--${slide.tone}${isPreview ? ' slide-stage--preview' : ''}`}
    data-slide={slide.id}
    data-preview={previewMode || undefined}
  >
    {/* The visual identity keeps the gallery player mounted between slides 3 and 4. */}
    {visual && <SlidePlayer key={visual} {...slideVisuals[visual]} preview={previewMode}/>}
    <Component key={slide.id} slide={slide}/>
    {!slide.hideCornerLogo && <BrandMark dark={slide.tone === 'dark'} style={{
      position: 'absolute',
      width: 'calc(var(--u) * 160)',
      height: 'calc(var(--u) * 160)',
      top: 'calc(var(--u) * 24)',
      right: 'calc(var(--u) * 96)',
      pointerEvents: 'none',
    }}/>}
    <div className="slide-progress" aria-hidden="true">
      {slides.map(segment => <div
        key={segment.id}
        className="slide-progress__segment"
        style={{
          left: `${(segment.id - 1) / SLIDE_COUNT * 100}%`,
          width: `${100 / SLIDE_COUNT}%`,
          background: segment.id <= slide.id ? colors[segment.chapterColor] : 'transparent',
        }}
      />)}
    </div>
  </div>;
}
