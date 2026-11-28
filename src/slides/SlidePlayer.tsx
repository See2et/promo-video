import {Player} from '@remotion/player';
import type {ComponentType} from 'react';
import {video} from '../config/timeline';

export type SlidePlayback = 'entrance' | 'loop';

export function SlidePlayer({component, frames, playback, preview}: {
  component: ComponentType;
  frames: number;
  playback: SlidePlayback;
  preview: boolean;
}) {
  const loop = playback === 'loop';
  return <div className="slide-player" inert>
    <Player
      component={component}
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
      autoPlay={!preview}
      loop={loop && !preview}
      initialFrame={preview && !loop ? frames - 1 : 0}
      moveToBeginningWhenEnded={false}
      initiallyMuted
    />
  </div>;
}
