import ltMedia from 'virtual:presentation-lt-media';

const mediaRoot = '../assets/media/';
const files = import.meta.glob<string>([
  '../assets/media/pictures/**/*.{jpeg,jpg,png}',
  '../assets/media/qr/*.{png,svg}',
  '../assets/media/brand/*.svg',
  '../assets/media/fonts/NotoSansJP.ttf',
  '../assets/media/videos/campus-intro.mp4',
  '../assets/media/videos/campus-loop.mp4',
], {eager: true, import: 'default', query: '?url'});

export function presentationMedia(path: string): string {
  const url = ltMedia.get(path) ?? files[mediaRoot + path];
  if (!url) throw new Error(`Presentation media missing: ${path}`);
  return url;
}
