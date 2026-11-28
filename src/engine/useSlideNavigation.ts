import {useCallback, useEffect, useRef, useState} from 'react';
import {formatSlideHash, getNextSlide, parseSlideHash, type SlideAction} from './navigation';
import {receiveSyncMessage, type SyncMessage, type SyncRole} from './sync';

export type PresentationMode =
  | {kind: 'standalone'}
  | {kind: SyncRole; session: string};

export function readPresentationMode(): PresentationMode {
  if (import.meta.env.MODE === 'single' || location.protocol === 'file:' || !('BroadcastChannel' in window)) {
    return {kind: 'standalone'};
  }
  const url = new URL(location.href);
  const audience = url.searchParams.get('audience');
  if (url.searchParams.get('presenter') === '1') {
    const existing = url.searchParams.get('session');
    const session = existing && /^[0-9a-f]{32}$/.test(existing)
      ? existing
      : Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
    url.searchParams.set('session', session);
    history.replaceState(null, '', url);
    return {kind: 'presenter', session};
  }
  if (audience && /^[0-9a-f]{32}$/.test(audience)) return {kind: 'audience', session: audience};
  return {kind: 'standalone'};
}

export function audienceUrl(session: string, slide: number): string {
  const url = new URL(location.href);
  url.searchParams.delete('presenter');
  url.searchParams.delete('session');
  url.searchParams.set('audience', session);
  url.hash = formatSlideHash(slide);
  return url.href;
}

function updateHash(slide: number, method: 'pushState' | 'replaceState') {
  const hash = formatSlideHash(slide);
  if (location.hash !== hash) history[method](null, '', hash);
}

export function useSlideNavigation(mode: PresentationMode) {
  const [slide, setSlide] = useState(() => parseSlideHash(location.hash) ?? 1);
  const current = useRef(slide);
  const channel = useRef<BroadcastChannel | null>(null);

  const commit = useCallback((value: number, method: 'pushState' | 'replaceState') => {
    current.current = value;
    setSlide(value);
    updateHash(value, method);
  }, []);

  const send = useCallback((message: SyncMessage) => channel.current?.postMessage(message), []);
  const announceSlide = useCallback((value: number) => {
    if (mode.kind === 'presenter') send({type: 'slide', slide: value});
    if (mode.kind === 'audience') send({type: 'request-slide', slide: value});
  }, [mode.kind, send]);

  const navigate = useCallback((action: SlideAction) => {
    const next = getNextSlide(current.current, action);
    if (next === current.current) return;
    commit(next, 'pushState');
    announceSlide(next);
  }, [announceSlide, commit]);

  useEffect(() => {
    updateHash(current.current, 'replaceState');
    const handleHash = () => {
      const next = parseSlideHash(location.hash) ?? 1;
      commit(next, 'replaceState');
      announceSlide(next);
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [announceSlide, commit]);

  useEffect(() => {
    if (mode.kind === 'standalone') return;
    const role = mode.kind;
    const connection = new BroadcastChannel(`svrc-presentation-v1:${mode.session}`);
    channel.current = connection;
    connection.onmessage = event => {
      const action = receiveSyncMessage(role, event.data);
      if (!action) return;
      if (action.type === 'send-current') send({type: 'slide', slide: current.current});
      if (action.type === 'follow') commit(action.slide, 'replaceState');
      if (action.type === 'navigate') {
        if (action.slide !== current.current) commit(action.slide, 'pushState');
        send({type: 'slide', slide: current.current});
      }
    };
    if (role === 'audience') send({type: 'ready'});
    else send({type: 'slide', slide: current.current});
    return () => {
      channel.current = null;
      connection.close();
    };
  }, [commit, mode, send]);

  return {slide, navigate};
}
