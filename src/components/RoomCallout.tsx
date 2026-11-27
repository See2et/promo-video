import {Photo} from './Photo';
import {panelSlots} from '../config/assets';
import {colors, layout} from '../config/design';
import {ease} from '../config/motion';

const {roomMapBottom} = layout;
const photoTop = roomMapBottom + 30;
const gap = 12;
const photos = [
  {slot: panelSlots.room[1], width: 852, start: 100},
  {slot: panelSlots.room[0], width: 504, start: 66},
  {slot: panelSlots.room[2], width: 504, start: 124},
];
const stripWidth = photos.reduce((sum, photo) => sum + photo.width, 0) + (photos.length - 1) * gap;
const roomPhotoCenter = (1920 - stripWidth) / 2 + photos[0].width + gap + photos[1].width / 2;

export function RoomCallout({frame, x, y, pan}: {frame: number; x: number; y: number; pan: number}) {
  const draw = ease(frame, 30, 36);
  const boundary = 1080 - (1080 - roomMapBottom) * pan;
  return <>
    <div style={{position: 'absolute', inset: `${boundary}px 0 0`, background: colors.ink}}/>
    {draw > 0 && <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <path d={`M${x} ${y} L${roomPhotoCenter} ${y + 52} V${roomMapBottom}`} fill="none"
        stroke={colors.ink} strokeWidth={3} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw}/>
      <path d={`M${roomPhotoCenter} ${roomMapBottom} V${photoTop - 20}`} stroke={colors.paper} strokeWidth={3}
        pathLength={1} strokeDasharray="1" strokeDashoffset={1 - ease(frame, 58, 8)}/>
      <circle cx={x} cy={y} r={7} fill={colors.paper} stroke={colors.ink} strokeWidth={3}/>
    </svg>}
    {draw > 0 && <div style={{position: 'absolute', left: x + 22, top: y - 94, padding: '1px 12px 3px',
      fontSize: 40, fontWeight: 800, color: colors.paper, background: colors.ink, opacity: draw}}>Φ館</div>}
    <div style={{position: 'absolute', top: photoTop, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap}}>
      {photos.map(({slot, width, start}) => <div key={slot.file} style={{width, height: 480,
        opacity: ease(frame, start, 22)}}>
        <Photo {...slot}/>
      </div>)}
    </div>
  </>;
}
