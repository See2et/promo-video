import {exchangeGallerySlide, exchangeIntroSlide, exchangeTeamsSlide} from '../../config/deck';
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
    <div className="slide-exchange-intro__visuals slide-enter slide-enter--delay-2">
      <figure className="slide-exchange-intro__thumb">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage
            file={exchangeIntroSlide.yamatoThumbnail.file}
            alt={exchangeIntroSlide.yamatoThumbnail.alt}
            className="slide-photo-frame__img"
          />
        </div>
        <figcaption className="slide-exchange-intro__credit">
          <span className="slide-line-block">{exchangeIntroSlide.yamatoThumbnail.creditChannel}</span>
          <span className="slide-exchange-intro__url">{exchangeIntroSlide.yamatoThumbnail.creditUrl}</span>
        </figcaption>
      </figure>
      <figure className="slide-exchange-intro__media">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage file={exchangeIntroSlide.heroPhoto.file} alt={exchangeIntroSlide.heroPhoto.label}
            className="slide-photo-frame__img"/>
        </div>
        <figcaption className="slide-photo-caption">{exchangeIntroSlide.heroPhoto.caption}</figcaption>
      </figure>
    </div>
  </section>;
}

export function ExchangeTeamsSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-exchange-teams">
    <SlideHeader
      kicker={exchangeTeamsSlide.kicker}
      kickerColor="keioBlue"
      title={exchangeTeamsSlide.heading}
    />
    <ul className="slide-exchange-teams__legend slide-enter slide-enter--delay-1" aria-label="参加大学">
      {exchangeTeamsSlide.universities.map(u => <li key={u.id} className="slide-exchange-teams__uni-chip">
        <span className="slide-exchange-teams__uni-swatch" style={{background: colors[u.accent]}} aria-hidden="true"/>
        <span className="slide-exchange-teams__uni-name">{u.name}</span>
        <span className="slide-exchange-teams__uni-group">{u.group}</span>
      </li>)}
    </ul>
    <ol className="slide-exchange-teams__rounds slide-enter slide-enter--delay-1" aria-label="3大学・全3試合の2大学混成チーム編成図">
      {exchangeTeamsSlide.matches.map(match => {
        const splitColor = colors[match.split.accent];
        return <li key={match.round} className="slide-exchange-teams__card" style={{borderTopColor: splitColor}}>
          <div className="slide-exchange-teams__card-head">
            <span className="slide-exchange-teams__round-num">{match.round}</span>
            <span className="slide-exchange-teams__split-tag" style={{color: splitColor}}>
              {match.split.label}を A・B に分割
            </span>
          </div>

          <div className="slide-exchange-teams__split-hub">
            <span className="slide-exchange-teams__source-badge" style={{background: splitColor}}>
              {match.split.label}
            </span>
            <svg viewBox="0 0 480 78" className="slide-exchange-teams__fork" aria-hidden="true">
              <path
                d="M240 2 L240 28 M240 28 L112 28 L112 66 M240 28 L368 28 L368 66"
                fill="none"
                stroke={splitColor}
                strokeWidth="5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <polygon points="112,76 101,58 123,58" fill={splitColor}/>
              <polygon points="368,76 357,58 379,58" fill={splitColor}/>
              <rect x="150" y="13" width="38" height="30" fill={colors.paper} stroke={splitColor} strokeWidth="3"/>
              <text x="169" y="36" textAnchor="middle" fontSize="22" fontWeight="900" fill={splitColor}>A</text>
              <rect x="292" y="13" width="38" height="30" fill={colors.paper} stroke={splitColor} strokeWidth="3"/>
              <text x="311" y="36" textAnchor="middle" fontSize="22" fontWeight="900" fill={splitColor}>B</text>
            </svg>
          </div>

          <div className="slide-exchange-teams__matchup">
            <div className="slide-exchange-teams__team">
              {match.left.map((member, idx) => <div key={member.label} className="slide-exchange-teams__slot">
                {idx > 0 && <span className="slide-exchange-teams__plus" aria-hidden="true">＋</span>}
                <span className="slide-exchange-teams__badge" style={{background: colors[member.accent]}}>
                  {member.label}
                </span>
              </div>)}
            </div>
            <span className="slide-exchange-teams__vs">VS</span>
            <div className="slide-exchange-teams__team">
              {match.right.map((member, idx) => <div key={member.label} className="slide-exchange-teams__slot">
                {idx > 0 && <span className="slide-exchange-teams__plus" aria-hidden="true">＋</span>}
                <span className="slide-exchange-teams__badge" style={{background: colors[member.accent]}}>
                  {member.label}
                </span>
              </div>)}
            </div>
          </div>
        </li>;
      })}
    </ol>
    <ul className="slide-exchange-teams__hooks slide-enter slide-enter--delay-2">
      {exchangeTeamsSlide.hooks.map(hook => <li key={hook} className="slide-exchange-teams__hook">{hook}</li>)}
    </ul>
  </section>;
}

export function ExchangeGallerySlide(_props: SlideContentProps) {
  const [featured, ...secondary] = exchangeGallerySlide.photos;
  return <section className="slide-body slide-standard slide-exchange-gallery">
    <SlideHeader
      kicker={exchangeGallerySlide.kicker}
      kickerColor="keioBlue"
      title={exchangeGallerySlide.heading}
    />
    <div className="slide-exchange-gallery__layout slide-enter slide-enter--delay-1">
      <figure className="slide-exchange-gallery__anchor">
        <div className="slide-photo-frame slide-photo-frame--16-9 slide-exchange-gallery__anchor-frame">
          <SlideImage
            file={exchangeGallerySlide.anchor.file}
            alt={exchangeGallerySlide.anchor.label}
            className="slide-photo-frame__img"
          />
        </div>
        <figcaption className="slide-photo-caption slide-exchange-gallery__anchor-caption">
          {exchangeGallerySlide.anchor.label}
        </figcaption>
      </figure>
      <div className="slide-exchange-gallery__photos">
        <figure className="slide-exchange-gallery__card slide-exchange-gallery__card--wide">
          <div className="slide-photo-frame slide-photo-frame--16-9">
            <SlideImage file={featured.file} alt={featured.label} className="slide-photo-frame__img"/>
          </div>
          <figcaption className="slide-photo-caption slide-photo-caption--compact">{featured.label}</figcaption>
        </figure>
        <div className="slide-exchange-gallery__sub-row">
          {secondary.map(photo => <figure key={photo.file} className="slide-exchange-gallery__card">
            <div className="slide-photo-frame slide-photo-frame--16-9">
              <SlideImage file={photo.file} alt={photo.label} className="slide-photo-frame__img"/>
            </div>
            <figcaption className="slide-photo-caption slide-exchange-gallery__sub-caption">{photo.label}</figcaption>
          </figure>)}
        </div>
      </div>
    </div>
  </section>;
}
