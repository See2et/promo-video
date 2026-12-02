import {useEffect, useRef, useState} from 'react';
import {BrandMark} from '../components/BrandMark';
import {colors} from '../config/design';
import {SLIDE_COUNT} from '../engine/navigation';
import {presentationMedia} from '../presentationMedia';
import {slides} from './registry';
import {SlidePlayer, type SlidePreviewMode} from './SlidePlayer';
import type {SlideDefinition} from './types';
import {slideVisuals} from './visuals';

const campusVideoStyle = {
  position: 'absolute',
  inset: 0,
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
} as const;

function hasDisplayableFrame(video: HTMLVideoElement | null): boolean {
  return Boolean(video && video.readyState >= 2 && video.videoWidth > 0);
}

function CampusStageVideo({preview}: {preview: SlidePreviewMode}) {
  const isStatic = preview === 'static';
  const [phase, setPhase] = useState<'intro' | 'handoff' | 'loop'>(isStatic ? 'loop' : 'intro');
  const introRef = useRef<HTMLVideoElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setPhase(isStatic ? 'loop' : 'intro');
  }, [isStatic]);

  const startLoopPlayback = () => {
    const loopVideo = loopRef.current;
    if (!loopVideo) return;
    if (loopVideo.readyState >= 1 && loopVideo.paused && loopVideo.currentTime !== 0) {
      loopVideo.currentTime = 0;
    }
    const playPromise = loopVideo.play();
    if (playPromise) {
      playPromise.catch(() => {});
    }
  };

  useEffect(() => {
    const loopVideo = loopRef.current;
    const introVideo = introRef.current;
    if (isStatic) {
      if (loopVideo) {
        loopVideo.pause();
        if (loopVideo.readyState >= 1) {
          loopVideo.currentTime = 0;
        }
      }
      return;
    }

    if (phase === 'intro') {
      if (loopVideo) {
        loopVideo.pause();
        if (loopVideo.readyState >= 1) {
          loopVideo.currentTime = 0;
        }
      }
      if (introVideo) {
        if (introVideo.readyState >= 1) {
          introVideo.currentTime = 0;
        }
        const playPromise = introVideo.play();
        if (playPromise) {
          playPromise.catch(() => {});
        }
      }
      return;
    }

    startLoopPlayback();

    if (phase === 'handoff' && hasDisplayableFrame(loopVideo)) {
      setPhase('loop');
    }
  }, [isStatic, phase]);

  const handleIntroEnded = () => {
    startLoopPlayback();
    setPhase(hasDisplayableFrame(loopRef.current) ? 'loop' : 'handoff');
  };

  const handleIntroError = () => {
    startLoopPlayback();
    setPhase('loop');
  };

  const handleLoopFrameReady = () => {
    if (!isStatic && phase === 'handoff' && hasDisplayableFrame(loopRef.current)) {
      startLoopPlayback();
      setPhase('loop');
    }
  };

  return <div className="slide-player" data-campus-phase={isStatic ? 'static' : phase} inert>
    <video
      ref={loopRef}
      data-campus-video="loop"
      src={presentationMedia('videos/campus-loop.mp4')}
      autoPlay={!isStatic && phase !== 'intro'}
      loop
      muted
      playsInline
      preload="auto"
      onLoadedMetadata={event => {
        if (isStatic || phase === 'intro') {
          event.currentTarget.pause();
          event.currentTarget.currentTime = 0;
        }
      }}
      onLoadedData={handleLoopFrameReady}
      onCanPlay={handleLoopFrameReady}
      onPlaying={handleLoopFrameReady}
      style={{...campusVideoStyle, opacity: !isStatic && phase === 'intro' ? 0 : 1}}
    />
    {!isStatic && phase !== 'loop' && <video
      ref={introRef}
      data-campus-video="intro"
      src={presentationMedia('videos/campus-intro.mp4')}
      autoPlay
      muted
      playsInline
      preload="auto"
      onEnded={handleIntroEnded}
      onError={handleIntroError}
      style={campusVideoStyle}
    />}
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
      <CampusStageVideo preview={previewMode}/>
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
