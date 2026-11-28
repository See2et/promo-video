import {Img} from 'remotion';
import type {PhotoSlot} from '../config/assets';
import {useMediaSource} from './MediaSource';

export function Photo({file, label, objectViewBox, fit = 'contain'}: PhotoSlot) {
  const mediaSource = useMediaSource();
  return file
    ? <Img src={mediaSource(file)} alt={label} style={{display: 'block', width: '100%', height: '100%', objectFit: fit, objectViewBox}}/>
    : <span>仮素材　{label}</span>;
}
