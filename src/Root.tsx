import {Composition} from 'remotion';
import {video, durationInFrames} from './config/timeline';
import {CampusIntro, campusIntroFrames, CampusLoop, campusLoopFrames} from './slides/visuals';
import {Video} from './Video';

export function Root() {
  return <>
    <Composition id="SVRC" component={Video} {...video} durationInFrames={durationInFrames}/>
    <Composition id="CampusIntro" component={CampusIntro} {...video} durationInFrames={campusIntroFrames}/>
    <Composition id="CampusLoop" component={CampusLoop} {...video} durationInFrames={campusLoopFrames}/>
  </>;
}
