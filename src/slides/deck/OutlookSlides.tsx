import {BrandMark} from '../../components/BrandMark';
import {mapCredits} from '../../config/copy';
import {endingSlide, multilingualSlide, vkasai2026Slide, vkasaiSlide} from '../../config/deck';
import {colors} from '../../config/design';
import type {SlideContentProps} from '../types';
import {SlideHeader, SlideImage} from './SlidePrimitives';

export function MultilingualSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-multilingual">
    <SlideHeader title={multilingualSlide.heading}/>

    <div className="slide-multilingual__stage slide-enter slide-enter--delay-1">
      <article className="slide-multilingual__card slide-multilingual__card--conv" aria-label="多言語交流の様子">
        <div className="slide-multilingual__bubbles">
          {multilingualSlide.bubbles.map(b => <div
            key={b.lang}
            className={`slide-multilingual__bubble-row slide-multilingual__bubble-row--${b.side}`}
          >
            <div className="slide-multilingual__bubble" style={{borderColor: colors[b.accent]}}>
              <span className="slide-multilingual__tag" style={{background: colors[b.accent]}}>{b.lang}</span>
              <span className="slide-multilingual__bubble-role">{b.role}</span>
            </div>
          </div>)}
        </div>
      </article>
    </div>

    <aside className="slide-multilingual__outlook slide-enter slide-enter--delay-2" aria-label="今後の展望">
      <span className="slide-multilingual__outlook-label">{multilingualSlide.outlookLabel}</span>
      <svg viewBox="0 0 180 120" className="slide-multilingual__expand-svg" aria-hidden="true">
        <circle cx="24" cy="60" r="10" fill={colors.keioYellow}/>
        <path d="M40 60 L152 28" stroke={colors.keioYellow} strokeWidth="4" fill="none"/>
        <polygon points="164,25 144,21 149,38" fill={colors.keioYellow}/>
        <path d="M40 60 L152 92" stroke={colors.keioYellow} strokeWidth="4" fill="none"/>
        <polygon points="164,95 149,82 144,99" fill={colors.keioYellow}/>
        <path d="M52 34 A36 36 0 0 1 52 86" stroke={colors.gray} strokeWidth="2.5" fill="none" strokeDasharray="5 5"/>
        <path d="M74 20 A56 56 0 0 1 74 100" stroke={colors.gray} strokeWidth="2.5" fill="none" strokeDasharray="5 5"/>
      </svg>
      <ul className="slide-multilingual__outlook-targets">
        {multilingualSlide.outlookTargets.map(target => <li key={target} className="slide-multilingual__outlook-target">
          {target}
        </li>)}
      </ul>
    </aside>
  </section>;
}

const exhibitorRows = [
  vkasai2026Slide.exhibitors.slice(0, 10),
  vkasai2026Slide.exhibitors.slice(10),
];

export function Vkasai2026Slide(_props: SlideContentProps) {
  return <section className="slide-body slide-vkasai26">
    <div className="slide-vkasai26__photos" aria-label="V化祭2026 会場の写真">
      {/* The list is rendered twice so the -50% translation loops without a seam. */}
      <div className="slide-vkasai26__photo-track">
        {[0, 1].map(copy => vkasai2026Slide.photos.map(photo => <figure
          key={`${copy}-${photo.file}`}
          className="slide-vkasai26__photo"
          aria-hidden={copy === 1 || undefined}
        >
          <SlideImage file={photo.file} alt={copy === 0 ? photo.alt : ''} className="slide-vkasai26__photo-img"/>
        </figure>))}
      </div>
    </div>

    <div className="slide-vkasai26__info">
      <header className="slide-vkasai26__brand slide-enter">
        <p className="slide-vkasai26__kicker">{vkasai2026Slide.kicker}</p>
        <div className="slide-vkasai26__logo-box">
          <SlideImage file={vkasai2026Slide.logo.file} alt={vkasai2026Slide.logo.alt} className="slide-vkasai26__logo"/>
        </div>
      </header>

      <dl className="slide-vkasai26__metrics slide-enter slide-enter--delay-1">
        {vkasai2026Slide.metrics.map(metric => <div key={metric.label} className="slide-vkasai26__metric">
          <dt className="slide-vkasai26__metric-label">{metric.label}</dt>
          <dd className="slide-vkasai26__metric-value">
            {metric.value}<span className="slide-vkasai26__metric-unit">{metric.unit}</span>
          </dd>
        </div>)}
      </dl>

      <div className="slide-vkasai26__exhibitors slide-enter slide-enter--delay-2">
        <p className="slide-vkasai26__exhibitors-label">{vkasai2026Slide.exhibitorsLabel}</p>
        <ul className="slide-vkasai26__sr-list">
          {vkasai2026Slide.exhibitors.map(name => <li key={name}>{name}</li>)}
        </ul>
        {exhibitorRows.map((row, i) => <div key={i} className="slide-vkasai26__marquee" aria-hidden="true">
          <div className={`slide-vkasai26__marquee-track slide-vkasai26__marquee-track--${i === 0 ? 'left' : 'right'}`}>
            {[0, 1].map(copy => row.map(name => <span key={`${copy}-${name}`} className="slide-vkasai26__chip">
              {name}
            </span>))}
          </div>
        </div>)}
      </div>
    </div>
  </section>;
}

export function VkasaiSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-vkasai">
    <figure className="slide-vkasai__poster slide-enter">
      <SlideImage
        file={vkasaiSlide.poster.file}
        alt={vkasaiSlide.poster.alt}
        className="slide-vkasai__poster-img"
      />
    </figure>
    <div className="slide-vkasai__companion slide-enter slide-enter--delay-1">
      <div className="slide-vkasai__accent-bar" aria-hidden="true"/>
      <h1 className="slide-vkasai__heading">{vkasaiSlide.heading}</h1>
      <aside className="slide-vkasai__cta slide-enter slide-enter--delay-2">
        <h2 className="slide-vkasai__cta-heading">{vkasaiSlide.callHeadline}</h2>
        <div className="slide-vkasai__cta-divider" aria-hidden="true"/>
        <p className="slide-vkasai__cta-date">{vkasaiSlide.recruitmentStart}</p>
        <p className="slide-vkasai__cta-deadline">{vkasaiSlide.deadline}</p>
      </aside>
      <div className="slide-vkasai__codes slide-enter slide-enter--delay-2">
        {vkasaiSlide.codes.map(code => <figure key={code.file} className="slide-vkasai__code">
          <div className="slide-vkasai__qr-box">
            <SlideImage file={code.file} alt={code.alt} className="slide-vkasai__qr-img"/>
          </div>
          <figcaption className="slide-vkasai__code-caption">
            <span className="slide-vkasai__code-label">{code.label}</span>
            <span className="slide-vkasai__code-sub">{code.sub}</span>
          </figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}

export function EndingSlide(_props: SlideContentProps) {
  const press = endingSlide.vkasaiCode;
  return <section className="slide-body slide-ending">
    <div className="slide-ending__left slide-enter">
      <BrandMark dark style={{width: 'calc(var(--u) * 400)', height: 'calc(var(--u) * 400)'}}/>
      <p className="slide-ending__closing">{endingSlide.closing}</p>
    </div>
    <div className="slide-ending__groups slide-enter slide-enter--delay-1">
      <div className="slide-ending__codes">
        {endingSlide.codes.map(code => <figure key={code.file} className="slide-ending__code">
          <div className="slide-ending__qr-box">
            <SlideImage file={code.file} alt={code.label} className="slide-ending__qr-img"/>
          </div>
          <figcaption className="slide-ending__caption">
            <span className="slide-ending__caption-label">{code.label}</span>
            <span className="slide-ending__caption-url">{code.url}</span>
          </figcaption>
        </figure>)}
      </div>
      <figure className="slide-ending__code slide-ending__code--vkasai">
        <div className="slide-ending__qr-box">
          <SlideImage file={press.file} alt={press.alt} className="slide-ending__qr-img"/>
        </div>
        <figcaption className="slide-ending__caption">
          <span className="slide-ending__caption-label slide-ending__caption-label--vkasai">{press.label}</span>
          <span className="slide-ending__caption-url">{press.url}</span>
          <span className="slide-ending__caption-note">{press.note}</span>
        </figcaption>
      </figure>
    </div>
    <p className="slide-ending__credit">{mapCredits.buildings}</p>
  </section>;
}
