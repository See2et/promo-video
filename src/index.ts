import {cancelRender, continueRender, delayRender, registerRoot, staticFile} from 'remotion';
import {Root} from './Root';
import {type} from './config/design';

if (typeof document !== 'undefined') {
  const ready = delayRender('Load Noto Sans JP');
  const font = new FontFace(type.family, `url("${staticFile('fonts/NotoSansJP.ttf')}")`, {weight: '100 900'});
  font.load().then(loaded => {
    document.fonts.add(loaded);
    continueRender(ready);
  }).catch(cancelRender);
}

registerRoot(Root);
