import {Photo} from './Photo';
import type {PhotoSlot} from '../config/assets';
import type {ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {colors, type} from '../config/design';
import {ease, timing} from '../config/motion';

export function Reveal({children}: {children: ReactNode}) {
  const progress = ease(useCurrentFrame(), 0, timing.reveal);
  return <div style={{overflow: 'hidden'}}><div style={{
    transform: `translateY(${100 * (1 - progress)}%)`,
  }}>{children}</div></div>;
}

export function PanelReflow({slots, dark}: {slots: readonly PhotoSlot[], dark: boolean}) {
  const progress = ease(useCurrentFrame(), 28, timing.reflow);
  const left = 60 - 22 * progress;
  return <div style={{height: '100%', display: 'grid', gap: 24,
    gridTemplateColumns: `${left}fr ${100 - left}fr`}}>
    {slots.map(slot => <div key={slot.label} style={{display: 'grid', placeItems: 'center',
      minHeight: 0, minWidth: 0, overflow: 'hidden', gridTemplate: 'minmax(0, 1fr) / minmax(0, 1fr)',
      fontSize: type.note, background: slot.file ? colors.paper : dark ? colors.charcoal : colors.lightGray}}>
      <Photo {...slot}/>
    </div>)}
  </div>;
}
