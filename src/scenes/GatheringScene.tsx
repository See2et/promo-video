import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ActivityBackdrop} from '../components/ActivityBackdrop';
import {Photo} from '../components/Photo';
import {meetingPhotos} from '../config/assets';
import {copy} from '../config/copy';
import {ease} from '../config/motion';
import {LtFootage} from './LtScene';

const mediaWidth = 1040;

function MeetingPhotos() {
  const frame = useCurrentFrame();
  return <div style={{width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4}}>
    {meetingPhotos.map((photo, i) => {
      const enter = ease(frame, i * 5, 15);
      return <div key={photo.file} style={{gridColumn: i === 0 ? 'span 2' : undefined, aspectRatio: '16/9',
        clipPath: `inset(${(1 - enter) * 100}% 0 0)`}}><Photo {...photo}/></div>;
    })}
  </div>;
}

export function GatheringScene({subject}: {subject: 'meeting' | 'lt'}) {
  const [title, body] = copy[subject];
  return <AbsoluteFill>
    <ActivityBackdrop subject={subject}/>
    <div style={{position: 'absolute', left: 44, top: 0, bottom: 0, width: mediaWidth,
      display: 'flex', alignItems: 'center'}}>
      {subject === 'meeting' ? <MeetingPhotos/> : <LtFootage width={mediaWidth}/>}
    </div>
    <div style={{position: 'absolute', left: 1134, right: 64, top: 368}}>
      <div style={{fontSize: 142, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1.15}}>{title}</div>
      <div style={{fontSize: 41, fontWeight: 500, lineHeight: 1.5, marginTop: 38, whiteSpace: 'pre-line'}}>{body}</div>
    </div>
  </AbsoluteFill>;
}
