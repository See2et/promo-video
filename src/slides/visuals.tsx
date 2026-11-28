import type {ComponentType} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bamboo} from '../components/Bamboo';
import {CampusMap} from '../components/CampusMap';
import {ltShots} from '../config/assets';
import {mapCredits} from '../config/copy';
import {colors, layout} from '../config/design';
import {campusCameraEndFrame, mapCamera} from '../config/motion';
import {video} from '../config/timeline';
import {FestivalGallery} from '../scenes/Festival';
import {LtFootage} from '../scenes/LtScene';
import type {SlidePlayback} from './SlidePlayer';
import type {SlideVisual} from './types';

function CampusEntrance() {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <CampusMap {...mapCamera(frame, false)}/>
    <div style={{position: 'absolute', left: layout.margin, bottom: 38, fontSize: 21,
      color: colors.charcoal, background: colors.paper, paddingRight: 16}}>
      {mapCredits.map}<br/>{mapCredits.buildings}
    </div>
  </AbsoluteFill>;
}

function TanabataLoop() {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return <AbsoluteFill>
    <Bamboo/>
    <FestivalGallery frame={frame} duration={durationInFrames} loop/>
  </AbsoluteFill>;
}

function LtLoop() {
  return <AbsoluteFill style={{left: 44, width: 1008}}>
    <LtFootage width={1008}/>
  </AbsoluteFill>;
}

export const slideVisuals: Record<SlideVisual, {
  component: ComponentType;
  frames: number;
  playback: SlidePlayback;
}> = {
  campus: {component: CampusEntrance, frames: campusCameraEndFrame + 1, playback: 'entrance'},
  tanabata: {component: TanabataLoop, frames: 15 * video.fps, playback: 'loop'},
  lt: {component: LtLoop, frames: ltShots.reduce((sum, shot) => sum + shot.seconds, 0) * video.fps, playback: 'loop'},
};
