import {useEffect} from 'react';
import {SLIDE_COUNT, type SlideAction} from './navigation';

const actions: Record<string, SlideAction> = {
  ArrowRight: {type: 'next'},
  ArrowLeft: {type: 'prev'},
  ' ': {type: 'next'},
  PageDown: {type: 'next'},
  PageUp: {type: 'prev'},
  Home: {type: 'jump', slide: 1},
  End: {type: 'jump', slide: SLIDE_COUNT},
};

export function useSlideKeyboard(navigate: (action: SlideAction) => void, fullscreen: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement) {
        if (target.isContentEditable || target.closest('input, select, textarea')) return;
        if (event.key === ' ' && target.closest('button, a[href]')) return;
      }

      if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        if (!event.repeat) fullscreen();
      } else if (Object.hasOwn(actions, event.key)) {
        event.preventDefault();
        navigate(actions[event.key]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen, navigate]);
}
