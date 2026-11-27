const {execFileSync} = require('node:child_process');
const {mkdirSync, mkdtempSync, renameSync, rmSync} = require('node:fs');
const {join} = require('node:path');
const {durationInFrames, scenes, video} = require('../src/config/timeline.ts');

const master = 'out/svrc.mp4';
const directory = 'out/scenes';
const info = JSON.parse(execFileSync('ffprobe', [
  '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames,avg_frame_rate',
  '-of', 'json', master,
], {encoding: 'utf8'}));
const {nb_frames, avg_frame_rate} = info.streams[0];
const [rate, denominator] = avg_frame_rate.split('/').map(Number);
if (Number(nb_frames) !== durationInFrames || rate / denominator !== video.fps) {
  throw new Error('The full export does not match the timeline. Run pnpm render first.');
}

mkdirSync(directory, {recursive: true});
const staging = mkdtempSync(join(directory, '.export-'));
try {
  const names = scenes.map(({id, from, duration}, i) => {
    const filename = `${String(i + 1).padStart(2, '0')}-${id}.mp4`;
    console.log(filename);
    execFileSync('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-ss', String(from / video.fps), '-i', master,
      '-t', String(duration / video.fps), '-map', '0:v:0', '-map', '0:a:0?',
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', join(staging, filename),
    ], {stdio: 'inherit'});
    return filename;
  });
  for (const filename of names) renameSync(join(staging, filename), join(directory, filename));
} finally {
  rmSync(staging, {recursive: true, force: true});
}
