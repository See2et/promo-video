import {defineConfig} from 'vite';
import {viteSingleFile} from 'vite-plugin-singlefile';
import {bundlePresentationMedia} from './scripts/presentation-media.ts';

export default defineConfig(({mode}) => {
  const singleFile = mode === 'single';
  return {
    base: './',
    publicDir: false,
    plugins: [bundlePresentationMedia(singleFile), ...(singleFile ? [viteSingleFile()] : [])],
    build: {outDir: singleFile ? 'dist-single' : 'dist'},
  };
});
