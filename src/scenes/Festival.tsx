import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ScrollingPhotoGrid} from '../components/ScrollingPhotoGrid';
import {Bamboo} from '../components/Bamboo';
import {festivalPhotos} from '../config/assets';
import {copy, festival} from '../config/copy';
import {colors} from '../config/design';
import {ease, festivalWipeTop, timing} from '../config/motion';
import {scenes, type Scene} from '../config/timeline';

export type FestivalId = keyof typeof festivalPhotos;
export function isFestival(id: string): id is FestivalId {
  return Object.hasOwn(festivalPhotos, id);
}

// The two middle rows together match the proportions of the chapbook cover.
const rowHeights = [560, 246, 288, 388, 452];
const photos = Object.values(festivalPhotos).flat();
const chapters = scenes.filter((scene): scene is Scene & {id: FestivalId} => isFestival(scene.id));
export const festivalStart = chapters[0].from;
export const festivalDuration = chapters.reduce((sum, scene) => sum + scene.duration, 0);

export function FestivalGallery({frame, duration, loop}: {frame: number; duration: number; loop?: boolean}) {
  return <ScrollingPhotoGrid photos={photos} columns="1fr 380px" rows={rowHeights}
    areas='"experience experience" "welcome cover" "register cover" "posters posters" "devices devices"'
    {...{frame, duration, loop}}/>;
}

export function FestivalScene() {
  const introFrame = useCurrentFrame();
  const frame = introFrame - timing.festivalLead;
  const scene = chapters.find(s => frame + festivalStart < s.from + s.duration)!;
  const [subject, body] = copy[scene.id];
  return <AbsoluteFill style={{background: colors.ink, color: colors.paper, overflow: 'hidden',
    clipPath: `inset(${festivalWipeTop(introFrame)}px 0 0)`, opacity: ease(introFrame, 0, 8)}}>
    <AbsoluteFill style={{opacity: ease(introFrame, 22, 18)}}>
      <Bamboo/>
      <FestivalGallery frame={frame} duration={festivalDuration}/>
      <div style={{position: 'absolute', left: 1134, right: 78, top: 272}}>
        <div style={{fontSize: 42, fontWeight: 600}}>{festival.context}</div>
        <div style={{fontSize: 154, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.13}}>{festival.name}</div>
        <div style={{marginTop: 60, fontSize: 64, fontWeight: 800}}>{subject}</div>
        <div style={{marginTop: 16, whiteSpace: 'pre-line', fontSize: 42, lineHeight: 1.48, fontWeight: 500}}>{body}</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
}
