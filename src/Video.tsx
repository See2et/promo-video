import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {EndingScene} from './scenes/EndingScene';
import {BackgroundMusic} from './components/BackgroundMusic';
import {copy} from './config/copy';
import {colors, type} from './config/design';
import {festivalWipeTop, timing} from './config/motion';
import {scenes, type Scene, video} from './config/timeline';
import {Title, TitleTransition} from './scenes/Title';
import {GatheringScene} from './scenes/GatheringScene';
import {NumaScene} from './scenes/NumaScene';
import {WorksScene} from './scenes/WorksScene';
import {MapScene} from './scenes/MapScene';
import {FestivalScene, festivalStart, festivalDuration, isFestival, type FestivalId} from './scenes/Festival';
import {Logo, Progress} from './components/Overlays';

function SceneContent({id}: {id: Exclude<Scene['id'], FestivalId | 'location' | 'room'>}) {
  if (id === 'title') return <Title/>;
  if (id === 'meeting' || id === 'lt') return <GatheringScene subject={id}/>;
  if (id === 'numa') return <NumaScene/>;
  if (id === 'ending') return <EndingScene/>;
  return <WorksScene/>;
}

const locationStart = scenes.find(scene => scene.id === 'location')!.from;

export function Video() {
  const frame = useCurrentFrame();
  const active = scenes.find(s => frame < s.from + s.duration)!;
  const tone = active.tone;
  const festivalIntroStart = festivalStart - timing.festivalLead;
  const wiping = frame >= festivalIntroStart && frame < festivalStart;
  const wipeTop = festivalWipeTop(frame - festivalIntroStart);
  const dark = tone === 'dark';
  return <AbsoluteFill style={{background: dark ? colors.ink : colors.paper,
    color: dark ? colors.paper : colors.ink, fontFamily: type.family}}>
    <BackgroundMusic/>
    <Sequence from={locationStart} durationInFrames={festivalStart - locationStart} name="所在地・部室とVR機材">
      <MapScene/>
    </Sequence>
    {scenes.map(scene => isFestival(scene.id) || scene.id === 'location' || scene.id === 'room' ? null : <Sequence key={scene.id} name={copy[scene.id][0]} from={scene.from}
      durationInFrames={scene.duration}><SceneContent id={scene.id}/></Sequence>)}
    <Sequence from={festivalIntroStart} durationInFrames={timing.festivalLead + festivalDuration} name="七夕祭"><FestivalScene/></Sequence>
    {wiping ? <>
      <AbsoluteFill style={{clipPath: `inset(0 0 ${video.height - wipeTop}px)`}}><Logo tone="light" backing/></AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(${wipeTop}px 0 0)`}}><Logo tone="dark"/></AbsoluteFill>
    </> : active.id !== 'ending' && <Logo tone={tone} backing={active.id === 'location' || active.id === 'numa' || active.id === 'room'}/>}
    <Progress tone={tone}/>
    {active.id === 'title' && <TitleTransition>
      <Logo tone="light" backing/>
      <Progress tone="light"/>
    </TitleTransition>}
  </AbsoluteFill>;
}
