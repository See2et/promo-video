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
        <p className="slide-exchange-intro__note">
          <span className="slide-line-block">{exchangeIntroSlide.attributionChannel}</span>
          <span className="slide-line-block">
            {exchangeIntroSlide.attributionWork}{' '}
            <span className="slide-exchange-intro__url">{exchangeIntroSlide.attributionUrl}</span>
          </span>
        </p>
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
  const pairTokens = [
    {label: '慶', color: colors.keioRed},
    {label: '他', color: colors.keioBlue},
  ];
  return <section className="slide-body slide-standard slide-exchange-teams">
    <SlideHeader
      kicker={exchangeTeamsSlide.kicker}
      kickerColor="keioBlue"
      title={exchangeTeamsSlide.heading}
      lead={exchangeTeamsSlide.lead}
    />
    <div className="slide-exchange-teams__grid">
      <div className="slide-exchange-teams__diagram slide-enter slide-enter--delay-1" aria-label="2大学混成シャッフルチームの概念図">
        <svg viewBox="0 0 880 500" className="slide-diagram-svg">
          {exchangeTeamsSlide.universities.map((u, i) => {
            const y = 78 + i * 214;
            return <g key={u.name}>
              <rect x={16} y={y} width={264} height={130} fill={colors.paper} stroke={colors[u.accent]} strokeWidth={4}/>
              <rect x={16} y={y} width={14} height={130} fill={colors[u.accent]}/>
              <text x={50} y={y + 58} fontSize={30} fontWeight={800} fill={colors.ink}>{u.name}</text>
              <text x={50} y={y + 98} fontSize={22} fontWeight={500} fill={colors.charcoal}>{u.group}</text>
            </g>;
          })}

          <g fill="none" strokeWidth={4} strokeLinecap="round">
            <path d="M290 124 C390 124 432 138 548 138" stroke={colors.keioRed}/>
            <path d="M290 162 C398 162 422 350 548 350" stroke={colors.keioRed} strokeDasharray="10 8"/>
            <path d="M290 338 C398 338 422 182 548 182" stroke={colors.keioBlue}/>
            <path d="M290 376 C390 376 432 394 548 394" stroke={colors.keioBlue} strokeDasharray="10 8"/>
          </g>

          <rect x={330} y={224} width={174} height={52} fill={colors.ink}/>
          <text x={417} y={259} textAnchor="middle" fontSize={24} fontWeight={700} fill={colors.paper}>シャッフル</text>

          {[
            {label: '2大学混成チーム A', y: 62},
            {label: '2大学混成チーム B', y: 274},
          ].map(team => <g key={team.label}>
            <rect x={560} y={team.y} width={304} height={172} fill={colors.paper} stroke={colors.ink} strokeWidth={4}/>
            <rect x={560} y={team.y} width={304} height={50} fill={colors.ink}/>
            <text x={582} y={team.y + 33} fontSize={24} fontWeight={800} fill={colors.paper}>{team.label}</text>
            {pairTokens.map((token, idx) => <g key={token.label} transform={`translate(${602 + idx * 124}, ${team.y + 74})`}>
              <rect width={96} height={74} fill={token.color}/>
              <text x={48} y={48} textAnchor="middle" fontSize={28} fontWeight={800} fill={colors.paper}>
                {token.label}
              </text>
            </g>)}
          </g>)}
        </svg>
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
    <div className="slide-exchange-gallery__grid">
      <div className="slide-exchange-gallery__left slide-enter slide-enter--delay-1">
        <figure className="slide-exchange-gallery__hero">
          <div className="slide-photo-frame slide-photo-frame--16-9">
            <SlideImage file={exchangeGallerySlide.primary.file} alt={exchangeGallerySlide.primary.label}
              className="slide-photo-frame__img"/>
          </div>
          <figcaption className="slide-photo-caption">{exchangeGallerySlide.primary.label}</figcaption>
        </figure>
        <div className="slide-exchange-gallery__subrow">
          {exchangeGallerySlide.secondary.map(photo => <figure key={photo.file} className="slide-exchange-gallery__subcard">
            <div className="slide-photo-frame slide-photo-frame--sub">
              <SlideImage file={photo.file} alt={photo.label} className="slide-photo-frame__img"/>
            </div>
            <figcaption className="slide-photo-caption slide-photo-caption--compact">{photo.label}</figcaption>
          </figure>)}
        </div>
      </div>
      <div className="slide-exchange-gallery__right slide-enter slide-enter--delay-2">
        {exchangeGallerySlide.talks.map(photo => <figure key={photo.file} className="slide-exchange-gallery__talk">
          <div className="slide-photo-frame slide-photo-frame--16-9">
            <SlideImage file={photo.file} alt={photo.label} className="slide-photo-frame__img"/>
          </div>
          <figcaption className="slide-photo-caption">{photo.label}</figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}
