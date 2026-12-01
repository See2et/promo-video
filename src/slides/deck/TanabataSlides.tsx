import {tanabataBookSlide, tanabataExpoSlide} from '../../config/deck';
import type {SlideContentProps} from '../types';
import {SlideImage} from './SlidePrimitives';

export function TanabataExpoSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-split-right slide-tanabata">
    <div className="slide-split-right__content slide-enter">
      <p className="slide-kicker slide-tanabata__context">{tanabataExpoSlide.context}</p>
      <h1 className="slide-split-right__heading">{tanabataExpoSlide.heading}</h1>
      <ul className="slide-tanabata__pillars">
        {tanabataExpoSlide.pillars.map(pillar => <li key={pillar.label} className="slide-tanabata__pillar">
          <h2 className="slide-tanabata__pillar-title">{pillar.label}</h2>
          <p className="slide-tanabata__pillar-detail">{pillar.detail}</p>
          {'metric' in pillar && <div className="slide-tanabata__metric">
            <span className="slide-tanabata__metric-label">{pillar.metric.label}</span>
            <span className="slide-tanabata__metric-figure">
              <strong className="slide-tanabata__metric-value">{pillar.metric.value}</strong>
              <span className="slide-tanabata__metric-unit">{pillar.metric.unit}</span>
            </span>
          </div>}
        </li>)}
      </ul>
    </div>
  </section>;
}

export function TanabataBookSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-tanabata-book">
    <figure className="slide-tanabata-book__cover slide-enter">
      <SlideImage
        file={tanabataBookSlide.cover.file}
        alt={tanabataBookSlide.cover.alt}
        className="slide-tanabata-book__cover-img"
      />
    </figure>
    <div className="slide-tanabata-book__detail slide-enter slide-enter--delay-1">
      <header className="slide-tanabata-book__header">
        <p className="slide-kicker slide-tanabata__context">{tanabataBookSlide.context}</p>
        <h1 className="slide-tanabata-book__heading">{tanabataBookSlide.heading}</h1>
      </header>
      <ul className="slide-tanabata-book__stats">
        {tanabataBookSlide.stats.map(stat => <li key={stat.label} className="slide-tanabata-book__stat">
          <span className="slide-tanabata-book__stat-label">{stat.label}</span>
          <span className="slide-tanabata-book__stat-figure">
            <strong className="slide-tanabata-book__stat-value">{stat.value}</strong>
            <span className="slide-tanabata-book__stat-unit">{stat.unit}</span>
          </span>
        </li>)}
      </ul>
      <div className="slide-tanabata-book__contents">
        <p className="slide-tanabata-book__topics-label">{tanabataBookSlide.topicsLabel}</p>
        <ul className="slide-tanabata-book__topics">
          {tanabataBookSlide.topics.map(topic => <li key={topic} className="slide-tanabata-book__topic">
            {topic}
          </li>)}
        </ul>
      </div>
      <figure className="slide-photo-frame slide-tanabata-book__booth slide-enter slide-enter--delay-2">
        <SlideImage
          file={tanabataBookSlide.booth.file}
          alt={tanabataBookSlide.booth.alt}
          className="slide-photo-frame__img"
          style={{objectPosition: tanabataBookSlide.booth.position}}
        />
      </figure>
    </div>
  </section>;
}
