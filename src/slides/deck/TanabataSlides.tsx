import {tanabataExpoSlide, tanabataMetricsSlide} from '../../config/deck';
import type {SlideContentProps} from '../types';

export function TanabataExpoSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-split-right slide-tanabata">
    <div className="slide-split-right__content slide-enter">
      <p className="slide-kicker slide-tanabata__context">{tanabataExpoSlide.context}</p>
      <h1 className="slide-split-right__heading">{tanabataExpoSlide.heading}</h1>
      <ul className="slide-tanabata__pillars">
        {tanabataExpoSlide.pillars.map(pillar => <li key={pillar.label} className="slide-tanabata__pillar">
          <h2 className="slide-tanabata__pillar-title">{pillar.label}</h2>
          <p className="slide-tanabata__pillar-detail">
            {pillar.detailLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}
          </p>
        </li>)}
      </ul>
    </div>
  </section>;
}

export function TanabataMetricsSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-split-right slide-tanabata">
    <div className="slide-split-right__content slide-enter">
      <p className="slide-kicker slide-tanabata__context">{tanabataMetricsSlide.context}</p>
      <h1 className="slide-split-right__heading">{tanabataMetricsSlide.heading}</h1>
      <dl className="slide-metrics">
        {tanabataMetricsSlide.metrics.map(metric => <div key={metric.label} className="slide-metric">
          <dt className="slide-metric__label">{metric.label}</dt>
          <dd className="slide-metric__value">
            <span className="slide-metric__number">{metric.value}</span>
            <span className="slide-metric__unit">{metric.unit}</span>
          </dd>
        </div>)}
      </dl>
    </div>
  </section>;
}
