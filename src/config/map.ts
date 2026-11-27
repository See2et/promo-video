import buildings from './maps/campus-lod1.json';
import {colors} from './design';

// Web Mercator pixels at zoom 16, relative to the official SFC access map.
export const mapView = {left: 664, width: 1256, height: 1080, cx: 642, cy: 552};
export const mapCenter = {x: mapView.cx, y: mapView.cy};
export const campusFocus = {x: -18, y: -12};
export const wideZoom = 5.22;
export const campusZoom = 18.23;
export const outlineWidth = 2;
export const pixelsPerMetre = 256 * 2 ** 16 / (40075016.69 * Math.cos(35.3880131 * Math.PI / 180));
export type MapPoint = {x: number; y: number};
export const clubRoomBuilding = buildings.find(b => b.campusName === 'Φ館')!;

export function campusProjection(zoom: number, yaw: number, pitch: number, focus: MapPoint, center: MapPoint) {
  const scale = 2 ** (zoom - 16);
  const angle = yaw * Math.PI / 180, tilt = pitch * Math.PI / 180;
  const sin = Math.sin(angle), cos = Math.cos(angle), flatten = Math.cos(tilt);
  const depth = (x: number, y: number) => x * sin + y * cos;
  const elevation = pixelsPerMetre * scale * Math.sin(tilt);
  const project = (east: number, south: number, height = 0) => {
    const x = east - focus.x, y = south - focus.y;
    return [center.x + (x * cos - y * sin) * scale, center.y + depth(x, y) * scale * flatten - height * elevation];
  };
  return {project, depth, elevation};
}

export function roofColor(name?: string) {
  if (name === 'Φ館' || name === 'Ψ館') return colors.keioRed;
  return name ? colors.keioYellow : colors.paper;
}
