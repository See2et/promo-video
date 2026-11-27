import {Composition} from 'remotion';
import {video, durationInFrames} from './config/timeline';
import {Video} from './Video';

export function Root() {
  return <Composition id="SVRC" component={Video} {...video} durationInFrames={durationInFrames}/>;
}
