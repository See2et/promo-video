import {deckMeta, overviewSlide} from '../../config/deck';
import {colors} from '../../config/design';
import type {SlideContentProps} from '../types';

export function TitleSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-title">
    <div className="slide-title__inner slide-enter">
      <p className="slide-title__affiliation">{deckMeta.affiliation}</p>
      <div className="slide-title__rule" aria-hidden="true"/>
      <h1 className="slide-title__heading">
        <span className="slide-title__line"><span className="slide-title__brand">SVRC</span>の</span>
        <span className="slide-title__line">ここがすごい！！</span>
      </h1>
      <p className="slide-title__sub">{deckMeta.clubFullName}</p>
    </div>
    <footer className="slide-title__speakers slide-enter slide-enter--delay-1">
      {deckMeta.speakers.map(name => <span key={name} className="slide-title__speaker">{name}</span>)}
    </footer>
  </section>;
}

export function OverviewSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-overview">
    <div className="slide-overview__content slide-enter">
      <p className="slide-kicker slide-overview__eyebrow">{overviewSlide.eyebrow}</p>
      <h1 className="slide-overview__heading">{overviewSlide.heading}</h1>
      <p className="slide-overview__lead">{overviewSlide.lead}</p>
      <ul className="slide-overview__list">
        {overviewSlide.points.map(point => <li key={point} className="slide-overview__item">
          <p className="slide-overview__detail">{point}</p>
        </li>)}
      </ul>
      <div className="slide-overview__legend" aria-label="キャンパスマップ凡例">
        {overviewSlide.mapLegend.map(item => <span
          key={item.label}
          className={`slide-overview__legend-item${item.primary ? ' slide-overview__legend-item--primary' : ''}`}
        >
          <span className="slide-overview__swatch" style={{background: colors[item.token]}} aria-hidden="true"/>
          {item.label}
        </span>)}
      </div>
    </div>
  </section>;
}
