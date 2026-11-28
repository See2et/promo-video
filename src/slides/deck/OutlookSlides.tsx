import {BrandMark} from '../../components/BrandMark';
import {mapCredits} from '../../config/copy';
import {endingSlide, multilingualSlide, vkasaiSlide} from '../../config/deck';
import {colors} from '../../config/design';
import type {SlideContentProps} from '../types';
import {SlideHeader, SlideImage} from './SlidePrimitives';

export function MultilingualSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-multilingual">
    <SlideHeader title={multilingualSlide.heading}/>
    <div className="slide-multilingual__langs slide-enter slide-enter--delay-1" aria-label="使用言語">
      {multilingualSlide.languages.map(lang => <span key={lang} className="slide-multilingual__lang">{lang}</span>)}
    </div>
    <div className="slide-multilingual__channels slide-enter slide-enter--delay-1">
      {multilingualSlide.channels.map(channel => <article key={channel.name} className="slide-multilingual__column"
        style={{borderTopColor: colors[channel.accent]}}>
        <div className="slide-multilingual__col-head">
          <h2>{channel.name}</h2>
        </div>
        <ul className="slide-multilingual__list">
          {channel.points.map(text => <li key={text}>{text}</li>)}
        </ul>
      </article>)}
    </div>
    <aside className="slide-multilingual__outlook slide-enter slide-enter--delay-2">
      <span className="slide-multilingual__outlook-label">{multilingualSlide.outlookLabel}</span>
      <ul className="slide-multilingual__outlook-list">
        {multilingualSlide.outlookItems.map(item => <li key={item}>{item}</li>)}
      </ul>
    </aside>
  </section>;
}

export function VkasaiSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-standard slide-vkasai">
    <div className="slide-vkasai__top slide-enter">
      <div className="slide-vkasai__accent-bar" aria-hidden="true"/>
      <h1 className="slide-vkasai__heading">{vkasaiSlide.heading}</h1>
    </div>
    <div className="slide-vkasai__grid">
      <dl className="slide-vkasai__overview slide-enter slide-enter--delay-1">
        {vkasaiSlide.overview.map(item => <div key={item.label} className="slide-vkasai__row">
          <dt className="slide-vkasai__label">{item.label}</dt>
          <dd className="slide-vkasai__value">
            {item.valueLines.map(line => <span key={line} className="slide-line-block">{line}</span>)}
          </dd>
        </div>)}
      </dl>
      <aside className="slide-vkasai__cta slide-enter slide-enter--delay-2">
        <h2 className="slide-vkasai__cta-heading">{vkasaiSlide.callHeadline}</h2>
        <p className="slide-vkasai__cta-lead">{vkasaiSlide.recruitmentStart}</p>
        <p className="slide-vkasai__cta-meta">{vkasaiSlide.recruitmentSchedule}</p>
        <div className="slide-vkasai__cta-divider" aria-hidden="true"/>
        <p className="slide-vkasai__cta-formats">{vkasaiSlide.formats}</p>
        <p className="slide-vkasai__cta-note">{vkasaiSlide.templateNote}</p>
        <p className="slide-vkasai__cta-x">{vkasaiSlide.officialX}</p>
      </aside>
    </div>
  </section>;
}

export function EndingSlide(_props: SlideContentProps) {
  return <section className="slide-body slide-ending">
    <div className="slide-ending__left slide-enter">
      <BrandMark dark style={{width: 'calc(var(--u) * 540)', height: 'calc(var(--u) * 540)'}}/>
      <p className="slide-ending__closing">{endingSlide.closing}</p>
    </div>
    <div className="slide-ending__codes slide-enter slide-enter--delay-1">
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
    <p className="slide-ending__credit">{mapCredits.buildings}</p>
  </section>;
}
