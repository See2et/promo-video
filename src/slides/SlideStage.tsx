import {useEffect, useRef} from 'react';
import {BrandMark} from '../components/BrandMark';
import {colors} from '../config/design';
import {SLIDE_COUNT} from '../engine/navigation';
import {presentationMedia} from '../presentationMedia';
import {slides} from './registry';
import {SlidePlayer, type SlidePreviewMode} from './SlidePlayer';
import type {SlideDefinition} from './types';
import {slideVisuals} from './visuals';

function CampusLoopVideo({preview}: {preview: SlidePreviewMode}) {
  const isStatic = preview === 'static';
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (isStatic) {
      element.pause();
      if (element.readyState >= 1) {
        element.currentTime = 0;
      }
      return;
    }
    const playPromise = element.play();
    if (playPromise) {
      playPromise.catch(() => {});
    }
  }, [isStatic]);

  return <div className="slide-player" inert>
    <video
      ref={videoRef}
      src={presentationMedia('videos/campus-loop.mp4')}
      autoPlay={!isStatic}
      loop
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={isStatic ? event => {
        event.currentTarget.pause();
        event.currentTarget.currentTime = 0;
      } : undefined}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  </div>;
}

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
    {visual === 'campus' ? (
      <CampusLoopVideo preview={previewMode}/>
    ) : visual ? (
      <SlidePlayer key={visual} {...slideVisuals[visual]} preview={previewMode}/>
    ) : null}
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
