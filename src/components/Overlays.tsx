import {useCurrentFrame} from 'remotion';
import {BrandMark} from './BrandMark';
import {colors, layout} from '../config/design';
import {durationInFrames, scenes, type Scene} from '../config/timeline';

export function Logo({tone, backing = false}: Pick<Scene, 'tone'> & {backing?: boolean}) {
  return <BrandMark dark={tone === 'dark'} style={{position: 'absolute', right: layout.margin,
    top: 60, width: layout.logo, height: layout.logo, background: backing ? colors.paper : undefined}}/>;
}

export function Progress({tone}: Pick<Scene, 'tone'>) {
  const elapsed = useCurrentFrame() * durationInFrames / (durationInFrames - 1);
  return <div style={{position: 'absolute', inset: '0 0 auto', height: layout.bar,
    background: tone === 'dark' ? colors.charcoal : colors.lightGray}}>
    {scenes.map(scene => <div key={scene.id} style={{position: 'absolute', height: '100%',
      left: `${100 * scene.from / durationInFrames}%`,
      width: `${100 * Math.min(scene.duration, Math.max(0, elapsed - scene.from)) / durationInFrames}%`,
      background: colors[scene.color]}}/>)}
  </div>;
}
