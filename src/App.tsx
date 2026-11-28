import {useCallback, useEffect, useRef, useState, type MouseEventHandler} from 'react';
import {SLIDE_COUNT, type SlideAction} from './engine/navigation';
import {audienceUrl, type PresentationMode, useSlideNavigation} from './engine/useSlideNavigation';
import {useSlideKeyboard} from './engine/useSlideKeyboard';
import {initialTimer, readTimer, type TimerAction, updateTimer} from './engine/timer';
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
  const seconds = overtimeMs > 0 ? Math.floor(overtimeMs / 1000) : Math.ceil(remainingMs / 1000);
  return <section className="presenter-timer" aria-label="発表タイマー">
    <div>
      <div>経過 {readClock(Math.floor(elapsedMs / 1000))}</div>
      <div className={overtimeMs > 0 ? 'timer-value timer-value--overtime' : 'timer-value'}>
        {overtimeMs > 0 ? '超過 +' : '残り '}
        {readClock(seconds)}
      </div>
    </div>
    <div className="slide-controls">
      <button type="button" disabled={running} onClickCapture={focusStageOnClick}
        onClick={() => dispatch('start')}>開始</button>
      <button type="button" disabled={!running} onClickCapture={focusStageOnClick}
        onClick={() => dispatch('pause')}>一時停止</button>
      <button type="button" onClickCapture={focusStageOnClick} onClick={() => dispatch('reset')}>リセット</button>
    </div>
  </section>;
}

function Navigation({slide, navigate, focusStageOnClick}: {
  slide: number;
  navigate: (action: SlideAction) => void;
  focusStageOnClick: FocusStageOnClick;
}) {
  return <nav className="slide-controls" aria-label="スライド操作">
    <button type="button" disabled={slide === 1} onClickCapture={focusStageOnClick}
      onClick={() => navigate({type: 'prev'})}>前へ</button>
    <output aria-label="現在のスライド">{slide} / {SLIDE_COUNT}</output>
    <button type="button" disabled={slide === SLIDE_COUNT} onClickCapture={focusStageOnClick}
      onClick={() => navigate({type: 'next'})}>次へ</button>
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
      <PresenterTimer focusStageOnClick={focusStageOnClick}/>
      <div className="presenter-previews">
        <section>
          <h2>現在</h2>
          <div ref={stage} className="presenter-current" tabIndex={-1}>
            <SlideStage slide={current} preview/>
          </div>
        </section>
        <section>
          <h2>次</h2>
          {next ? <SlideStage slide={next} preview/> : <p>次のスライドはありません</p>}
        </section>
      </div>
      <div className="slide-controls presenter-actions">
        <Navigation slide={slide} navigate={navigate} focusStageOnClick={focusStageOnClick}/>
        <button type="button" onClickCapture={focusStageOnClick} onClick={openAudience}>投影用ウィンドウを開く</button>
        {popupBlocked && <span role="status">ポップアップを許可して開いてください</span>}
      </div>
    </main>;
  }

  return <main className="audience">
    <div className="stage-fit" ref={stage} tabIndex={-1}>
      <SlideStage slide={current}/>
    </div>
    {mode.kind === 'standalone' && <div className="slide-controls audience-actions">
      <Navigation slide={slide} navigate={navigate} focusStageOnClick={focusStageOnClick}/>
      <button type="button" onClick={toggleFullscreen}>全画面</button>
    </div>}
  </main>;
}
