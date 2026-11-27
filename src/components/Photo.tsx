import {Img, staticFile} from 'remotion';
import type {PhotoSlot} from '../config/assets';

export function Photo({file, label, objectViewBox, fit = 'contain'}: PhotoSlot) {
  return file
    ? <Img src={staticFile(file)} alt={label} style={{display: 'block', width: '100%', height: '100%', objectFit: fit, objectViewBox}}/>
    : <span>仮素材　{label}</span>;
}
