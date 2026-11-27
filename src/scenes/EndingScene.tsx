import {AbsoluteFill} from 'remotion';
import {BrandMark} from '../components/BrandMark';
import {CampusBuildings} from '../components/CampusBuildings';
import {Photo} from '../components/Photo';
import {bgm, endingCodes} from '../config/assets';
import {mapCredits} from '../config/copy';
import {colors, layout} from '../config/design';
import {campusFocus} from '../config/map';
import {video} from '../config/timeline';

export function EndingScene() {
  return <AbsoluteFill style={{background: colors.ink}}>
    <AbsoluteFill aria-hidden="true" style={{opacity: 0.42}}>
      <CampusBuildings width={video.width} backdrop zoom={19.05} yaw={-30} pitch={57}
        focus={campusFocus} center={{x: 820, y: 790}} detail={0}/>
    </AbsoluteFill>
    <BrandMark dark style={{position: 'absolute', left: layout.margin, top: 225, width: 570, height: 570}}/>
    <div style={{position: 'absolute', top: 246, right: layout.margin, display: 'flex', gap: 64}}>
      {endingCodes.map(code => <figure key={code.file} style={{margin: 0, textAlign: 'center'}}>
        <div style={{width: 504, height: 504}}><Photo {...code}/></div>
        <figcaption style={{marginTop: 22, fontSize: 54, fontWeight: 750}}>{code.label}</figcaption>
      </figure>)}
    </div>
    <div style={{position: 'absolute', left: layout.margin, right: layout.margin, bottom: 31,
      display: 'flex', justifyContent: 'space-between', fontSize: 19, color: colors.gray}}>
      <span style={{background: colors.ink}}>{mapCredits.buildings}</span>
      <span style={{background: colors.ink}}>{bgm.credit}</span>
    </div>
  </AbsoluteFill>;
}
