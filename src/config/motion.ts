import {campusFocus, campusZoom, clubRoomBuilding, mapCenter, wideZoom} from './map';
import {layout} from './design';
import {Easing, interpolate} from 'remotion';

export const timing = {reveal: 24, reflow: 48, festivalLead: 40};
export const campusCameraEndFrame = 474;
export const ease = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic),
  });

// Interpolate the tile zoom (logarithmic scale) in a single move.
export function mapCamera(frame: number, outward: boolean) {
  if (outward) {
    // Keep the exchange map north-up as the view expands from Fujisawa to Japan.
    const zoom = interpolate(frame, [0, 435], [12.5, 5.88], {
      easing: Easing.bezier(0.10, 0, 0.16, 1), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    return {zoom, pitch: 0, yaw: 0, focus: campusFocus, center: mapCenter, detail: 0, streets: 0};
  }
  const travel = interpolate(frame, [0, 282], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    // Spend more of the uninterrupted move at the scales where the transport network is visible.
    easing: Easing.bezier(0.13, 0, 0.79, 1),
  });
  // Carry the orbit into one dolly and pan, using the same clock on either side of 11s.
  const focusMove = Easing.inOut(Easing.sin)(interpolate(frame, [320, campusCameraEndFrame], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }));
  const center = {x: mapCenter.x - 102 * focusMove, y: mapCenter.y - 254 * focusMove};
  const zoom = wideZoom + (campusZoom - wideZoom) * travel + 0.8 * focusMove;
  const focus = {
    x: campusFocus.x + (clubRoomBuilding.x - campusFocus.x) * focusMove,
    y: campusFocus.y + (clubRoomBuilding.y - campusFocus.y) * focusMove,
  };
  // Fine streets lead the surrounding buildings by half a second on the approach.
  const detail = ease(frame, 228, 24);
  const streets = ease(frame, 198, 24);
  const pitch = interpolate(frame, [204, 321], [0, 49], {
    easing: Easing.inOut(Easing.sin), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const yaw = interpolate(frame, [169, 447], [0, -45], {
    easing: Easing.inOut(Easing.sin), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return {zoom, pitch, yaw, focus, center, detail, streets};
}

export function openingZoom(frame: number) {
  const start = 190;
  const filled = 202;
  const fill = interpolate(frame, [start, filled], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const elapsed = Math.max(0, frame - filled);
  // Nonzero initial velocity carries the fill straight into enlargement.
  const scale = 1 + elapsed * 0.045 + elapsed * elapsed * 0.00875;
  return {fill, scale, mapReveal: ease(frame, filled + 4, 32)};
}

export function festivalWipeTop(introFrame: number) {
  return layout.roomMapBottom * (1 - ease(introFrame, 8, timing.festivalLead - 8));
}
