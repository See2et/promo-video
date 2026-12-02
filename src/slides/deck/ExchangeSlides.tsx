import {Fragment} from 'react';
import {exchangeIntroSlide, exchangeVictorySlide} from '../../config/deck';
import {colors} from '../../config/design';
import type {SlideContentProps} from '../types';
import {SlideHeader, SlideImage} from './SlidePrimitives';

export function ExchangeIntroSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-exchange-intro">
    <SlideHeader
      kicker={exchangeIntroSlide.kicker}
      kickerColor="keioBlue"
      title={exchangeIntroSlide.heading}
    />
    <ul className="slide-exchange-intro__groups slide-enter slide-enter--delay-1" aria-label="参加団体">
      {exchangeIntroSlide.groups.map((item, index) => <Fragment key={item.name}>
        {index > 0 && <li className="slide-exchange-intro__cross" aria-hidden="true">×</li>}
        <li className="slide-exchange-intro__group">
          {item.name}
        </li>
      </Fragment>)}
    </ul>
    <div className="slide-exchange-intro__layout slide-enter slide-enter--delay-2">
      <figure className="slide-exchange-intro__lead-visual">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage
            file={exchangeIntroSlide.yamatoThumbnail.file}
            alt={exchangeIntroSlide.yamatoThumbnail.alt}
            className="slide-photo-frame__img"
          />
        </div>
        <figcaption className="slide-exchange-intro__credit">
          {exchangeIntroSlide.yamatoThumbnail.credit}
        </figcaption>
      </figure>
      <div className="slide-exchange-intro__stack">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage
            file={exchangeIntroSlide.groupPhoto.file}
            alt={exchangeIntroSlide.groupPhoto.alt}
            className="slide-photo-frame__img"
          />
        </div>
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage
            file={exchangeIntroSlide.yamatoTalk.file}
            alt={exchangeIntroSlide.yamatoTalk.alt}
            className="slide-photo-frame__img"
          />
        </div>
      </div>
    </div>
  </section>;
}

export function ExchangeVictorySlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-exchange-victory">
    <SlideHeader
      kicker={exchangeVictorySlide.kicker}
      kickerColor="keioBlue"
      title={<>
        <span style={{color: colors.keioRed}}>{exchangeVictorySlide.headingAccent}</span>
        {exchangeVictorySlide.headingSuffix}
      </>}
    />
    <figure className="slide-exchange-victory__hero slide-enter slide-enter--delay-1">
      <div className="slide-photo-frame slide-photo-frame--16-9 slide-exchange-victory__frame">
        <SlideImage
          file={exchangeVictorySlide.screenshot.file}
          alt={exchangeVictorySlide.screenshot.alt}
          className="slide-photo-frame__img"
        />
      </div>
    </figure>
  </section>;
}
