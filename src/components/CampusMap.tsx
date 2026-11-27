import type {ReactNode} from 'react';
import {interpolate} from 'remotion';
import {TransportLine} from './TransportLine';
import {CampusBuildings} from './CampusBuildings';
import {colors} from '../config/design';
import {campusFocus, mapCenter, mapView, outlineWidth, wideZoom, type MapPoint} from '../config/map';
import japan from '../config/japan-paths.json';
import roads from '../config/maps/approach-roads.json';
import rail from '../config/maps/approach-rail.json';
import campus from '../config/maps/campus.json';
import pond from '../config/maps/kamo-pond.json';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const blend = (zoom: number, start: number, end: number) =>
  interpolate(zoom, [start, end], [0, 1], clamp);

export function CampusMap({zoom, locator = 1, yaw = 0, pitch = 0, detail = 0, streets = 0, focus = campusFocus, center = mapCenter, overlay, locatorOpacity = 1}: {
  overlay?: (origin: MapPoint) => ReactNode; locatorOpacity?: number;
  zoom: number; locator?: number; yaw?: number; pitch?: number; detail?: number; streets?: number; focus?: MapPoint; center?: MapPoint;
}) {
  const anchorX = center.x + interpolate(zoom, [wideZoom, 8.4, 11], [76, -40, 0], clamp);
  const anchorY = center.y + interpolate(zoom, [wideZoom, 8.4, 11], [40, 108, 0], clamp);
  const scale = 2 ** (zoom - 16);
  const approach = blend(zoom, 14, 16) * scale;
  const landmark = blend(zoom, 16, 17.25);
  const national = 1 - blend(zoom, 10.2, 11.8);
  const regionalScale = 2 ** (zoom - 11);
  const regional = blend(zoom, 10.25, 11.35);
  const roadCoverage = 1 - blend(zoom, 14.9, 16);
  const secondary = blend(zoom, 11.25, 12.45);
  const local = blend(zoom, 13.8, 16);
  const flatten = Math.cos(pitch * Math.PI / 180);

  return <div style={{position: 'absolute', left: mapView.left, top: 0,
    width: mapView.width, height: mapView.height, overflow: 'hidden', background: colors.paper}}>
    <svg width={mapView.width} height={mapView.height} fill="none" strokeWidth={outlineWidth} strokeLinejoin="round">
      <g transform={`translate(${anchorX} ${anchorY}) scale(1 ${flatten}) rotate(${yaw}) translate(${-focus.x * approach} ${-focus.y * approach})`}>
        {national > 0 && <g transform={`scale(${2 ** (zoom - 5)})`} opacity={national}>
          {japan.map(province => <path key={province.name} d={province.path}
            fill={colors.paper} stroke={colors.ink} vectorEffect="non-scaling-stroke"/>)}
        </g>}
        {regional > 0 && zoom < 16 && <g transform={`scale(${regionalScale})`} opacity={regional}>
          <g opacity={roadCoverage}>
            <TransportLine d={roads.primary} kind="road"/>
            {secondary > 0 && <g opacity={secondary}><TransportLine d={roads.prefectural} kind="road"/></g>}
            <TransportLine d={rail} kind="rail" scale={regionalScale}/>
          </g>
        </g>}
        <g transform={`scale(${scale})`}>
          {local > 0 && <path d={campus.artery} stroke={colors.gray} opacity={local} vectorEffect="non-scaling-stroke"/>}
          {streets > 0 && <path d={campus.street} opacity={streets} stroke={colors.lightGray} vectorEffect="non-scaling-stroke"/>}
          {detail > 0 && <path d={campus.water} opacity={detail} stroke={colors.ink} vectorEffect="non-scaling-stroke"/>}
          {landmark > 0 && <path d={pond} opacity={landmark} fill={colors.keioBlue} stroke={colors.ink}
            vectorEffect="non-scaling-stroke"/>}
        </g>
      </g>
    </svg>
    {landmark > 0 && <div style={{position: 'absolute', inset: 0, opacity: landmark}}>
      <CampusBuildings {...{zoom, yaw, pitch, focus, detail, center}}/>
    </div>}
    {overlay?.({x: anchorX, y: anchorY})}
    {landmark < 1 && <div style={{position: 'absolute', transform: `scale(${locator})`, opacity: (1 - landmark) * locatorOpacity,
      left: anchorX, top: anchorY}}>
      <svg style={{position: 'absolute', left: -17, top: -17}} width={34} height={34}>
        <circle cx="17" cy="17" r="13" fill={colors.keioRed} stroke={colors.paper} strokeWidth="5"/>
      </svg>
      <span style={{position: 'absolute', left: 22, top: -27, fontSize: 32, padding: '1px 12px 3px',
        fontWeight: 800, color: colors.paper, background: colors.ink}}>SFC</span>
    </div>}
  </div>;
}
