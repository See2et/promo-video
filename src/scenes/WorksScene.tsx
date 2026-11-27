import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ActivityBackdrop} from '../components/ActivityBackdrop';
import {ScrollingPhotoGrid} from '../components/ScrollingPhotoGrid';
import {projectPhotos} from '../config/assets';
import {copy} from '../config/copy';
import {scenes} from '../config/timeline';

const duration = scenes.find(scene => scene.id === 'works')!.duration;

export function WorksScene() {
  const frame = useCurrentFrame();
  return <AbsoluteFill style={{overflow: 'hidden'}}>
    <ActivityBackdrop subject="works"/>
    <ScrollingPhotoGrid photos={projectPhotos} columns="1fr 1fr" rows={[376, 480, 302, 364]}
      areas='"car hall" "camera camera" "matrix tool" "stars accessory"' frame={frame} duration={duration}/>
    <div style={{position: 'absolute', left: 1134, right: 78, top: '50%', transform: 'translateY(-50%)'}}>
      <div style={{fontSize: 108, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.14,
        whiteSpace: 'pre-line'}}>{copy.works[0]}</div>
      <div style={{marginTop: 54, fontSize: 42, fontWeight: 500, lineHeight: 1.48,
        whiteSpace: 'pre-line'}}>{copy.works[1]}</div>
    </div>
  </AbsoluteFill>;
}
