import {deckMeta, overviewSlide} from '../../config/deck';
import type {SlideContentProps} from '../types';
import {SlideImage} from './SlidePrimitives';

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
  const [roomBack, headsets, roomPc] = overviewSlide.photos;
  return <section className="slide-body slide-overview">
    <div className="slide-overview__content slide-enter">
      <p className="slide-kicker slide-overview__eyebrow">{overviewSlide.eyebrow}</p>
      <h1 className="slide-overview__heading">{overviewSlide.heading}</h1>
      <p className="slide-overview__lead">{overviewSlide.lead}</p>
      <div className="slide-overview__photos slide-enter slide-enter--delay-1" aria-label="部室と機材の写真">
        <div className="slide-photo-frame slide-overview__photo">
          <SlideImage file={roomBack.file} alt={roomBack.label} className="slide-photo-frame__img"/>
        </div>
        <div className="slide-photo-frame slide-overview__photo">
          <SlideImage file={roomPc.file} alt={roomPc.label} className="slide-photo-frame__img"/>
        </div>
        <div className="slide-photo-frame slide-overview__photo slide-overview__photo--wide">
          <SlideImage file={headsets.file} alt={headsets.label} className="slide-photo-frame__img"/>
        </div>
      </div>
    </div>
  </section>;
}
