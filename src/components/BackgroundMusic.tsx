import {getStaticFiles, Html5Audio, interpolate, staticFile, useVideoConfig} from 'remotion';
import {bgm} from '../config/assets';

export function BackgroundMusic() {
  const {durationInFrames} = useVideoConfig();
  const source = getStaticFiles().find(({name}) =>
    name.startsWith(bgm.directory) && name.endsWith(bgm.filename));
  if (!source) return null;

  return <Html5Audio src={staticFile(source.name)} name="Aerial Vision · Musinova"
    volume={frame => interpolate(frame,
      [0, bgm.fadeInFrames, durationInFrames - bgm.fadeOutFrames, durationInFrames - 1],
      [0, bgm.gain, bgm.gain, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}/>;
}
