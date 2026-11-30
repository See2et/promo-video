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
    <ul className="slide-exchange-intro__groups slide-enter slide-enter--delay-1">
      {exchangeIntroSlide.groups.map(item => <li key={item.university} className="slide-exchange-intro__group"
        style={{borderLeftColor: colors[item.accent]}}>
        <span className="slide-exchange-intro__uni">{item.university}</span>
        <span className="slide-exchange-intro__club">{item.group}</span>
      </li>)}
    </ul>
    <div className="slide-exchange-intro__grid slide-enter slide-enter--delay-2">
      <figure className="slide-exchange-intro__card">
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
      <figure className="slide-exchange-intro__card">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage
            file={exchangeIntroSlide.groupPhoto.file}
            alt={exchangeIntroSlide.groupPhoto.label}
            className="slide-photo-frame__img"
          />
        </div>
        <figcaption className="slide-photo-caption slide-photo-caption--compact">
          {exchangeIntroSlide.groupPhoto.caption}
        </figcaption>
      </figure>
      {exchangeIntroSlide.talks.map(talk => <figure key={talk.file} className="slide-exchange-intro__card">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage
            file={talk.file}
            alt={talk.caption}
            className="slide-photo-frame__img"
          />
        </div>
        <figcaption className="slide-photo-caption slide-photo-caption--compact">
          {talk.caption}
        </figcaption>
      </figure>)}
    </div>
  </section>;
}

export function ExchangeVictorySlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-exchange-victory">
    <SlideHeader
      kicker={exchangeVictorySlide.kicker}
      kickerColor="keioBlue"
      title={<>
        {exchangeVictorySlide.headingPrefix}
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
