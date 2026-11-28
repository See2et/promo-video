import {Player} from '@remotion/player';
import {useMemo, type ComponentType} from 'react';
import {video} from '../config/timeline';
import type {SlideVisualProps} from './visuals';

export type SlidePlayback = 'entrance' | 'loop';
export type SlidePreviewMode = false | 'live' | 'static';

export function SlidePlayer({component, frames, playback, preview}: {
  component: ComponentType<SlideVisualProps>;
  frames: number;
  playback: SlidePlayback;
  preview: SlidePreviewMode;
}) {
  const isStatic = preview === 'static';
  const loop = playback === 'loop';
  const autoPlay = !isStatic;
  const inputProps = useMemo(() => ({paused: isStatic}), [isStatic]);

  return <div className="slide-player" inert>
    <Player
      component={component}
      inputProps={inputProps}
      compositionWidth={video.width}
      compositionHeight={video.height}
      durationInFrames={frames}
      fps={video.fps}
      style={{width: '100%', height: '100%'}}
      controls={false}
      clickToPlay={false}
      allowFullscreen={false}
      doubleClickToFullscreen={false}
      spaceKeyToPlayOrPause={false}
      autoPlay={autoPlay}
      loop={loop && autoPlay}
      initialFrame={isStatic && !loop ? frames - 1 : 0}
      moveToBeginningWhenEnded={false}
      initiallyMuted
    />
  </div>;
}
