import {useId, type ReactNode} from 'react';
import {AbsoluteFill, Freeze, useCurrentFrame} from 'remotion';
import {MapScene} from './MapScene';
import {opening} from '../config/copy';
import {colors} from '../config/design';
import {ease, openingZoom} from '../config/motion';

const digitBaseline = 751;
const zeroCenter = {x: 626, y: digitBaseline - 193};

// Tabular numerals split the original 736 px title evenly. The visible zero
// and the wipe use the very same text element, including its font and fitting.
function TitleDigit({index, transform}: {index: 0 | 1; transform?: string}) {
  return <text transform={transform} x={74 + index * 368} y={digitBaseline} textLength={368} lengthAdjust="spacingAndGlyphs"
    style={{fontWeight: 900, fontSize: 518}}>{opening.number[index]}</text>;
}

export function Title() {
  const frame = useCurrentFrame();
  const enter = ease(frame, -6, 38);
  const words = ease(frame, 8, 38);
  return <AbsoluteFill style={{overflow: 'hidden',
    color: colors.paper, background: colors.ink}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute'}}>
      <g transform="translate(1430 604) rotate(-14)" fill="none" stroke={colors.charcoal}>
        <path d="M0 -414v-61 M-54 -480H54 M275 -316l39 -43" strokeWidth={40} strokeLinecap="round"/>
        <circle r={414} strokeWidth={32}/>
        {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -374v39" transform={`rotate(${30 * i})`} strokeWidth={14}/>)}
        <path d="M0 42V-282" transform={`rotate(${30 + frame / 10})`} strokeWidth={24} strokeLinecap="round"/>
        <circle r={23} fill={colors.charcoal}/>
      </g>
      <g transform={`translate(${-160 * (1 - enter)} 0)`} fill={colors.paper}>
        <TitleDigit index={0}/>
        <TitleDigit index={1}/>
      </g>
    </svg>
    <div style={{position: 'absolute', left: 875, top: 329, overflow: 'hidden'}}>
      <div style={{transform: `translateY(${(1 - words) * 100}%)`}}>
        <div style={{fontSize: 88, lineHeight: 1.23, letterSpacing: '-0.045em', fontWeight: 750}}>{opening.phrase}</div>
        <div style={{fontSize: 265, fontWeight: 900, lineHeight: 1.04,
          letterSpacing: '-0.06em'}}>{opening.club}</div>
        <div style={{fontSize: 52, fontWeight: 550, marginTop: 20}}>{opening.fullName}</div>
      </div>
    </div>
  </AbsoluteFill>;
}

export function TitleTransition({children}: {children: ReactNode}) {
  const id = useId();
  const {fill, scale, mapReveal} = openingZoom(useCurrentFrame());
  if (fill === 0) return null;
  // The ellipse stays inside the inked glyph. It only plugs the counter;
  // all of the growing outer edge comes from the typeset zero.
  const transform = `translate(${zeroCenter.x} ${zeroCenter.y}) scale(${scale}) translate(${-zeroCenter.x} ${-zeroCenter.y})`;
  return <>
    <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
      <defs><clipPath id={id} clipPathUnits="userSpaceOnUse">
        <TitleDigit index={1} transform={transform}/>
        <ellipse cx={zeroCenter.x} cy={zeroCenter.y} rx={84 * fill} ry={152 * fill} transform={transform}/>
      </clipPath></defs>
    </svg>
    <AbsoluteFill style={{background: colors.paper, clipPath: `url(#${id})`}}>
      {mapReveal > 0 && <AbsoluteFill style={{opacity: mapReveal, color: colors.ink}}>
        <Freeze frame={0}><MapScene/></Freeze>
      </AbsoluteFill>}
      {children}
    </AbsoluteFill>
  </>;
}
