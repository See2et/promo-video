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
    <div className="slide-exchange-intro__grid">
      <div className="slide-exchange-intro__copy slide-enter slide-enter--delay-1">
        <p className="slide-exchange-intro__lead">{exchangeIntroSlide.lead}</p>
        <ul className="slide-exchange-intro__groups">
          {exchangeIntroSlide.groups.map(item => <li key={item.university} className="slide-exchange-intro__group"
            style={{borderLeftColor: colors[item.accent]}}>
            <span className="slide-exchange-intro__uni">{item.university}</span>
            <span className="slide-exchange-intro__club">{item.group}</span>
          </li>)}
        </ul>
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
      </div>
      <figure className="slide-exchange-intro__media slide-enter slide-enter--delay-2">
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
      lead={exchangeTeamsSlide.lead}
    />
    <div className="slide-exchange-teams__grid">
      <div className="slide-exchange-teams__diagram slide-enter slide-enter--delay-1" aria-label="3大学・全3試合の2大学混成チーム編成表">
        <ul className="slide-exchange-teams__legend" aria-label="参加大学">
          {exchangeTeamsSlide.universities.map(u => <li key={u.id} className="slide-exchange-teams__uni-chip">
            <span className="slide-exchange-teams__uni-swatch" style={{background: colors[u.accent]}} aria-hidden="true"/>
            <span className="slide-exchange-teams__uni-name">{u.name}</span>
            <span className="slide-exchange-teams__uni-group">{u.group}</span>
          </li>)}
        </ul>
        <ol className="slide-exchange-teams__matches">
          {exchangeTeamsSlide.matches.map(match => <li key={match.round} className="slide-exchange-teams__match">
            <div className="slide-exchange-teams__round">
              <span className="slide-exchange-teams__round-num">{match.round}</span>
              <span className="slide-exchange-teams__round-note">{match.splitNote}</span>
            </div>
            <div className="slide-exchange-teams__matchup">
              <div className="slide-exchange-teams__team">
                {match.left.map((member, idx) => <span key={member.label} className="slide-exchange-teams__member-wrap">
                  {idx > 0 && <span className="slide-exchange-teams__plus" aria-hidden="true">＋</span>}
                  <span className="slide-exchange-teams__badge" style={{background: colors[member.accent]}}>
                    {member.label}
                  </span>
                </span>)}
              </div>
              <span className="slide-exchange-teams__vs">VS</span>
              <div className="slide-exchange-teams__team">
                {match.right.map((member, idx) => <span key={member.label} className="slide-exchange-teams__member-wrap">
                  {idx > 0 && <span className="slide-exchange-teams__plus" aria-hidden="true">＋</span>}
                  <span className="slide-exchange-teams__badge" style={{background: colors[member.accent]}}>
                    {member.label}
                  </span>
                </span>)}
              </div>
            </div>
          </li>)}
        </ol>
      </div>
      <ul className="slide-exchange-teams__points slide-enter slide-enter--delay-2">
        {exchangeTeamsSlide.points.map(point => <li key={point.label} className="slide-exchange-teams__point">
          <h2>{point.label}</h2>
          <p>{point.detailLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}

export function ExchangeGallerySlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-exchange-gallery">
    <SlideHeader
      kicker={exchangeGallerySlide.kicker}
      kickerColor="keioBlue"
      title={exchangeGallerySlide.heading}
    />
    <div className="slide-exchange-gallery__grid slide-enter slide-enter--delay-1">
      {exchangeGallerySlide.photos.map(photo => <figure key={photo.file} className="slide-exchange-gallery__card">
        <div className="slide-photo-frame slide-photo-frame--16-9">
          <SlideImage file={photo.file} alt={photo.label} className="slide-photo-frame__img"/>
        </div>
        <figcaption className="slide-photo-caption">{photo.label}</figcaption>
      </figure>)}
    </div>
  </section>;
}
