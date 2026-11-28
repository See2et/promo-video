import {researchLtSlide, researchVisionSlide} from '../../config/deck';
import {colors} from '../../config/design';
import type {SlideContentProps} from '../types';
import {SlideHeader} from './SlidePrimitives';

export function ResearchVisionSlide(_props: SlideContentProps) {
  const scatteredNodes = [
    {x: 112, y: 112}, {x: 204, y: 66}, {x: 86, y: 228}, {x: 202, y: 196},
    {x: 114, y: 344}, {x: 214, y: 318}, {x: 158, y: 420},
  ];
  return <section className="slide-body slide-standard slide-research-vision">
    <SlideHeader
      title={<>
        {researchVisionSlide.headingPrefix}
        <span style={{color: colors.keioRed}}>{researchVisionSlide.headingAccent}</span>
        {researchVisionSlide.headingSuffix}
      </>}
    />
    <div className="slide-research-vision__grid">
      <div className="slide-research-vision__problem slide-enter slide-enter--delay-1">
        <div className="slide-research-vision__stat">
          <span className="slide-research-vision__scope">{researchVisionSlide.scopeLabel}</span>
          <span className="slide-research-vision__number">{researchVisionSlide.labCount}</span>
          <span className="slide-research-vision__stat-label">{researchVisionSlide.labLabel}</span>
        </div>
        <div className="slide-research-vision__callout">
          <h2>
            {researchVisionSlide.gapHeadlineLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}
          </h2>
        </div>
      </div>

      <div className="slide-research-vision__solution slide-enter slide-enter--delay-2">
        <svg viewBox="0 0 820 460" className="slide-diagram-svg" aria-label="各研究室に散らばったXR研究の学生がSVRCに集まる構図">
          <text x={24} y={30} fontSize={23} fontWeight={700} fill={colors.charcoal}>各研究室のXR研究の学生</text>
          {scatteredNodes.map(node => <g key={`${node.x}-${node.y}`}>
            <line x1={node.x} y1={node.y} x2={492} y2={236} stroke={colors.lightGray} strokeWidth={3}/>
            <circle cx={node.x} cy={node.y} r={14} fill={colors.charcoal}/>
          </g>)}
          <line x1={264} y1={236} x2={472} y2={236} stroke={colors.keioRed} strokeWidth={6}/>
          <polygon points="490,236 462,220 462,252" fill={colors.keioRed}/>

          <rect x={504} y={124} width={276} height={224} fill={colors.ink} stroke={colors.keioRed} strokeWidth={6}/>
          <text x={642} y={240} textAnchor="middle" fontSize={64} fontWeight={900} fill={colors.paper}>SVRC</text>
          <text x={642} y={292} textAnchor="middle" fontSize={23} fontWeight={600} fill={colors.lightGray}>XR研究の学生が集まる場</text>
        </svg>
        <div className="slide-research-vision__summary">
          <h2>
            {researchVisionSlide.convergenceHeadlineLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}
          </h2>
          <p className="slide-research-vision__status">{researchVisionSlide.convergenceStatus}</p>
        </div>
      </div>
    </div>
  </section>;
}

export function ResearchLtSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-split-right slide-lt">
    <div className="slide-split-right__content slide-enter">
      <p className="slide-kicker slide-lt__kicker">{researchLtSlide.kicker}</p>
      <h1 className="slide-split-right__heading">{researchLtSlide.heading}</h1>
      <p className="slide-lt__lead">
        {researchLtSlide.leadLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}
      </p>
      <ul className="slide-lt__points">
        {researchLtSlide.points.map(point => <li key={point.label} className="slide-lt__point">
          <h2>{point.label}</h2>
          <p>{point.detailLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}
