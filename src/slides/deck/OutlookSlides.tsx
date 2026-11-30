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
      {multilingualSlide.languages.map(lang => <span
        key={lang.label}
        className="slide-multilingual__lang"
        style={{background: colors[lang.accent]}}
      >{lang.label}</span>)}
    </div>

    <div className="slide-multilingual__spaces slide-enter slide-enter--delay-1">
      <article className="slide-multilingual__card slide-multilingual__card--conv" aria-label="対面・VRChatでの言語の使われ方">
        <header className="slide-multilingual__card-head">
          <h2>{multilingualSlide.conversation.name}</h2>
        </header>
        <div className="slide-multilingual__bubbles">
          {multilingualSlide.conversation.bubbles.map(b => <div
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

      <article className="slide-multilingual__card slide-multilingual__card--discord" aria-label="Discordでの言語の使われ方">
        <header className="slide-multilingual__card-head slide-multilingual__card-head--discord">
          <span className="slide-multilingual__hash" aria-hidden="true">#</span>
          <h2>{multilingualSlide.discord.name}</h2>
        </header>
        <div className="slide-multilingual__thread">
          {multilingualSlide.discord.posts.map((post, idx) => <div
            key={`${post.actor}-${idx}`}
            className={`slide-multilingual__post${post.isReply ? ' slide-multilingual__post--reply' : ''}`}
          >
            {post.isReply && <span className="slide-multilingual__reply-line" aria-hidden="true"/>}
            <span className="slide-multilingual__avatar" style={{background: colors[post.accent]}} aria-hidden="true"/>
            <div className="slide-multilingual__post-body">
              <div className="slide-multilingual__post-meta">
                <span className="slide-multilingual__post-actor">{post.actor}</span>
                <span className="slide-multilingual__tag slide-multilingual__tag--sm" style={{background: colors[post.accent]}}>
                  {post.lang}
                </span>
              </div>
              <p className="slide-multilingual__post-text">{post.text}</p>
            </div>
          </div>)}
        </div>
      </article>
    </div>

    <aside className="slide-multilingual__outlook slide-enter slide-enter--delay-2" aria-label="今後の展望">
      <div className="slide-multilingual__outlook-left">
        <span className="slide-multilingual__outlook-label">{multilingualSlide.outlookLabel}</span>
        <span className="slide-multilingual__outlook-hub">{multilingualSlide.outlookOrigin}</span>
      </div>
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
