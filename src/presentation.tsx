import {createRoot} from 'react-dom/client';
import {App} from './App';
import {MediaSource} from './components/MediaSource';
import {colors, type as typography} from './config/design';
import {readPresentationMode} from './engine/useSlideNavigation';
import {presentationMedia} from './presentationMedia';
import './styles/presentation.css';

const root = document.documentElement;
root.style.setProperty('--ink', colors.ink);
root.style.setProperty('--paper', colors.paper);
root.style.setProperty('--light-gray', colors.lightGray);
root.style.setProperty('--red', colors.keioRed);
root.style.setProperty('--deck-font', `"${typography.family}"`);
const font = new FontFace(typography.family, `url("${presentationMedia('fonts/NotoSansJP.ttf')}")`, {
  weight: '100 900',
});
document.fonts.add(font);
void font.load().catch(error => console.error('Presentation font:', error));

const mode = readPresentationMode();
createRoot(document.getElementById('root')!).render(
  <MediaSource.Provider value={presentationMedia}>
    <App mode={mode}/>
  </MediaSource.Provider>,
);
