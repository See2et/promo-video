import {useCallback, useEffect, useRef, useState, type MouseEventHandler} from 'react';
import {colors} from './config/design';
import {SLIDE_COUNT, type SlideAction} from './engine/navigation';
import {initialTimer, readTimer, TIMER_DURATION_MS, type TimerAction, updateTimer} from './engine/timer';
import {useSlideKeyboard} from './engine/useSlideKeyboard';
import {audienceUrl, type PresentationMode, useSlideNavigation} from './engine/useSlideNavigation';
import {slides} from './slides/registry';
import {SlideStage} from './slides/SlideStage';

function readClock(seconds: number): string {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
}

type FocusStageOnClick = MouseEventHandler<HTMLButtonElement>;

function PresenterTimer({focusStageOnClick}: {focusStageOnClick: FocusStageOnClick}) {
  const [timer, setTimer] = useState(initialTimer);
  const [now, setNow] = useState(0);
  const running = timer.startedAt !== null;

  useEffect(() => {
    if (!running) return;
    const tick = window.setInterval(() => setNow(performance.now()), 200);
    return () => window.clearInterval(tick);
  }, [running]);

  const dispatch = (action: TimerAction) => {
    const timestamp = performance.now();
    setTimer(current => updateTimer(current, action, timestamp));
    setNow(timestamp);
  };

  const {elapsedMs, remainingMs, overtimeMs} = readTimer(timer, now);
  const isOvertime = overtimeMs > 0;
  const isWarning = !isOvertime && remainingMs <= 60_000 && elapsedMs > 0;
  const displaySeconds = isOvertime ? Math.floor(overtimeMs / 1000) : Math.ceil(remainingMs / 1000);
  const progressPct = Math.min(100, (elapsedMs / TIMER_DURATION_MS) * 100);
  const stateClass = isOvertime
    ? 'presenter-timer--overtime'
    : isWarning
      ? 'presenter-timer--warning'
      : '';

  return <section className={`presenter-panel presenter-timer ${stateClass}`} aria-label="発表タイマー">
    <div className="presenter-panel__head">
      <h2>7分タイマー</h2>
      <span className="presenter-timer__status">
        {isOvertime ? '時間超過' : isWarning ? '残り1分以内' : running ? '計測中' : '待機中'}
      </span>
    </div>
    <div className="presenter-timer__readout">
      <div className={`timer-value ${isOvertime ? 'timer-value--overtime' : isWarning ? 'timer-value--warning' : ''}`}>
        <span className="timer-value__prefix">{isOvertime ? '超過 +' : '残り '}</span>
        {readClock(displaySeconds)}
      </div>
      <div className="presenter-timer__meta">
        <span>経過 {readClock(Math.floor(elapsedMs / 1000))}</span>
        <span>目標 07:00</span>
      </div>
      <div className="presenter-timer__track" aria-hidden="true">
        <div className="presenter-timer__fill" style={{width: `${progressPct}%`}}/>
      </div>
    </div>
    <div className="slide-controls presenter-timer__controls">
      <button type="button" className="ctrl-btn ctrl-btn--primary" disabled={running}
        onClickCapture={focusStageOnClick} onClick={() => dispatch('start')}>開始</button>
      <button type="button" className="ctrl-btn" disabled={!running}
        onClickCapture={focusStageOnClick} onClick={() => dispatch('pause')}>一時停止</button>
      <button type="button" className="ctrl-btn"
        onClickCapture={focusStageOnClick} onClick={() => dispatch('reset')}>リセット</button>
    </div>
  </section>;
}

function Navigation({slide, navigate, focusStageOnClick}: {
  slide: number;
  navigate: (action: SlideAction) => void;
  focusStageOnClick: FocusStageOnClick;
}) {
  return <nav className="slide-controls" aria-label="スライド操作">
    <button type="button" className="ctrl-btn" disabled={slide === 1}
      onClickCapture={focusStageOnClick} onClick={() => navigate({type: 'prev'})}>前へ</button>
    <output className="slide-counter" aria-label="現在のスライド">{slide} / {SLIDE_COUNT}</output>
    <button type="button" className="ctrl-btn" disabled={slide === SLIDE_COUNT}
      onClickCapture={focusStageOnClick} onClick={() => navigate({type: 'next'})}>次へ</button>
  </nav>;
}

export function App({mode}: {mode: PresentationMode}) {
  const {slide, navigate} = useSlideNavigation(mode);
  const stage = useRef<HTMLDivElement>(null);
  const audience = useRef<Window | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const focusStageOnClick: FocusStageOnClick = event => {
    if (event.detail > 0) stage.current?.focus({preventScroll: true});
  };
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenEnabled) return;
    const change = document.fullscreenElement
      ? document.exitFullscreen()
      : stage.current?.requestFullscreen();
    void change?.catch(error => console.warn('Fullscreen:', error));
  }, []);
  useSlideKeyboard(navigate, toggleFullscreen);
  const current = slides[slide - 1];
  const next = slides[slide];

  if (mode.kind === 'presenter') {
    const openAudience = () => {
      if (!audience.current || audience.current.closed) {
        audience.current = window.open(
          audienceUrl(mode.session, slide), `svrc-audience-${mode.session}`, 'popup,width=1280,height=720',
        );
      }
      setPopupBlocked(!audience.current);
      audience.current?.focus();
    };

    return <main className="presenter">
      <header className="presenter-bar">
        <div className="presenter-bar__title">
          <span className="presenter-bar__badge">SVRC</span>
          <h1>{current.title}</h1>
        </div>
        <div className="presenter-bar__actions">
          <button type="button" className="ctrl-btn ctrl-btn--primary"
            onClickCapture={focusStageOnClick} onClick={openAudience}>投影用ウィンドウを開く</button>
          {popupBlocked && <span className="presenter-bar__warn" role="status">ポップアップを許可して開いてください</span>}
        </div>
      </header>

      <div className="presenter-grid">
        <section className="presenter-panel presenter-current-panel" aria-label="現在のスライド">
          <div className="presenter-panel__head">
            <h2>現在</h2>
            <span className="presenter-panel__counter">{slide} / {SLIDE_COUNT}</span>
          </div>
          <div ref={stage} className="presenter-current" tabIndex={-1}>
            <SlideStage slide={current} preview="live"/>
          </div>
          <div className="presenter-footer">
            <Navigation slide={slide} navigate={navigate} focusStageOnClick={focusStageOnClick}/>
            <div className="presenter-rail" role="navigation" aria-label="スライド一覧">
              {slides.map(item => <button
                key={item.id}
                type="button"
                className={`presenter-rail__dot ${item.id === slide ? 'presenter-rail__dot--active' : ''}`}
                style={{borderTopColor: colors[item.chapterColor]}}
                title={`${item.id}. ${item.title}`}
                aria-label={`スライド ${item.id}: ${item.title}`}
                aria-current={item.id === slide ? 'page' : undefined}
                onClickCapture={focusStageOnClick}
                onClick={() => navigate({type: 'jump', slide: item.id})}
              >
                {item.id}
              </button>)}
            </div>
          </div>
        </section>

        <div className="presenter-side">
          <PresenterTimer focusStageOnClick={focusStageOnClick}/>
          <section className="presenter-panel presenter-next-panel" aria-label="次のスライド">
            <div className="presenter-panel__head">
              <h2>次</h2>
              <span className="presenter-panel__sub">{next ? `${next.id} / ${SLIDE_COUNT}　${next.title}` : '終了'}</span>
            </div>
            {next
              ? <div className="presenter-next-frame"><SlideStage slide={next} preview="static"/></div>
              : <div className="presenter-next-empty"><p>次のスライドはありません</p></div>}
          </section>
        </div>
      </div>
    </main>;
  }

  return <main className={`audience audience--${mode.kind}`}>
    <div className="stage-fit" ref={stage} tabIndex={-1}>
      <SlideStage slide={current}/>
    </div>
    {mode.kind === 'standalone' && <footer className="slide-controls audience-actions">
      <Navigation slide={slide} navigate={navigate} focusStageOnClick={focusStageOnClick}/>
      <button type="button" className="ctrl-btn" onClick={toggleFullscreen}>全画面</button>
    </footer>}
  </main>;
}
