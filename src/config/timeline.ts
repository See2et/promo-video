export const video = {width: 1920, height: 1080, fps: 60};
const definitions = [
  ['title', 4, 'dark', 'gray'],
  ['location', 7, 'light', 'keioRed'],
  ['room', 5, 'light', 'keioRed'],
  ['experience', 4, 'dark', 'keioYellow'],
  ['magazine', 3, 'dark', 'keioYellow'],
  ['exhibition', 4, 'dark', 'keioYellow'],
  ['meeting', 4, 'dark', 'keioYellow'],
  ['lt', 10, 'dark', 'keioYellow'],
  ['works', 4, 'dark', 'keioYellow'],
  ['numa', 9, 'light', 'keioBlue'],
  ['ending', 6, 'dark', 'gray'],
] as const;

export type SceneId = typeof definitions[number][0];
let nextFrame = 0;
export const scenes = definitions.map(([id, seconds, tone, color]) => {
  const from = nextFrame;
  const duration = seconds * video.fps;
  nextFrame += duration;
  return {id, from, duration, tone, color};
});
export type Scene = typeof scenes[number];
export const durationInFrames = nextFrame;
