import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {normalizePath, type Plugin} from 'vite';
import {ltShots} from '../src/config/assets.ts';

const mediaRoot = new URL('../assets/media/', import.meta.url);
const pictures = normalizePath(fileURLToPath(new URL('pictures/', mediaRoot)));
const ltMediaId = 'virtual:presentation-lt-media';
const resolvedLtMediaId = '\0' + ltMediaId;

export function bundlePresentationMedia(singleFile: boolean): Plugin {
  return {
    name: 'presentation-media',
    enforce: 'pre',
    resolveId(id) {
      if (id === ltMediaId) return resolvedLtMediaId;
    },
    load(id) {
      if (id === resolvedLtMediaId) {
        const paths = [...new Set(ltShots.map(shot => shot.file))];
        const imports = paths.map((path, i) =>
          `import clip${i} from ${JSON.stringify('/assets/media/' + path + '?url')};`);
        const entries = paths.map((path, i) => `[${JSON.stringify(path)}, clip${i}]`);
        return `${imports.join('\n')}\nexport default new Map([${entries.join(', ')}]);`;
      }
      // Room photos retain source pixels for the existing object-view-box crops.
      if (!singleFile || !id.startsWith(pictures) || id.startsWith(pictures + 'room/')
        || !/\.(jpe?g|png)\?url$/.test(id)) return;
      const image = execFileSync('ffmpeg', [
        '-hide_banner', '-loglevel', 'error', '-i', id.slice(0, -4),
        '-vf', "scale=w='min(1600,iw)':h='min(1600,ih)':force_original_aspect_ratio=decrease",
        '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', '-f', 'webp', 'pipe:1',
      ], {maxBuffer: 10 * 1024 * 1024});
      return `export default "data:image/webp;base64,${image.toString('base64')}";`;
    },
    transformIndexHtml() {
      return [{
        tag: 'script',
        attrs: {type: 'text/plain', id: 'noto-sans-jp-license'},
        children: readFileSync(new URL('fonts/OFL.txt', mediaRoot), 'utf8'),
        injectTo: 'head',
      }];
    },
  };
}
