import {OffthreadVideo, Series, useVideoConfig} from 'remotion';
import {useMediaSource} from '../components/MediaSource';
import {ltShots} from '../config/assets';

export function LtFootage({width}: {width: number}) {
  const {fps} = useVideoConfig();
  const mediaSource = useMediaSource();
  return <Series>
    {ltShots.map(shot => {
      const scale = width / shot.cropWidth;
      return <Series.Sequence key={shot.file} durationInFrames={shot.seconds * fps} name={shot.label}
        style={{alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'relative', width, height: shot.cropHeight * scale, overflow: 'hidden'}}>
          <OffthreadVideo src={mediaSource(shot.file)} trimBefore={shot.startSeconds * fps} muted
            style={{position: 'absolute', left: -shot.cropX * scale, top: -shot.cropY * scale,
              width: 1920 * scale, height: 1080 * scale, maxWidth: 'none'}}/>
        </div>
      </Series.Sequence>;
    })}
  </Series>;
}
