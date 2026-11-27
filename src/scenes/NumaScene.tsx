import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {CampusMap} from '../components/CampusMap';
import {Photo} from '../components/Photo';
import {exchangePhotos, type PhotoSlot} from '../config/assets';
import {colors, layout} from '../config/design';
import {alliance, copy, mapCredits} from '../config/copy';
import {mapView, type MapPoint} from '../config/map';
import members from '../config/maps/numa-members.json';
import {ease, mapCamera} from '../config/motion';

const stops = [
  {university: '早稲田大学', line: 53, arrival: 83, caption: '早稲田大学との交流'},
  {university: '大和大学', line: 182, arrival: 216, caption: '大和大学との交流'},
];
const nationwide = 353;
const spreadFrames = 140;
const mercator = (lat: number) => Math.asinh(Math.tan(lat * Math.PI / 180));
const sites = members.map(site => ({
  ...site, x: (site.lon - 139.4272742) / 360,
  y: (mercator(35.3880131) - mercator(site.lat)) / (2 * Math.PI),
}));
const farthest = Math.max(...sites.map(site => Math.hypot(site.x, site.y)));

function Network({frame, zoom, origin}: {frame: number; zoom: number; origin: MapPoint}) {
  if (frame < stops[0].line) return null;
  const world = 256 * 2 ** zoom;
  const national = ease(frame, nationwide, 50);
  // A single moving front reaches each projected campus at the frame its dot appears.
  const spread = Math.max(0, Math.min(1, (frame - nationwide) / spreadFrames));
  const ringOpacity = 0.28 * national * (1 - ease(frame, nationwide + spreadFrames - 24, 24));
  return <svg style={{position: 'absolute', inset: 0}} width={mapView.width} height={mapView.height}>
    {ringOpacity > 0 && <circle cx={origin.x} cy={origin.y} r={spread ** 2 * farthest * world}
      fill="none" stroke={colors.keioBlue} strokeWidth={3} opacity={ringOpacity}/>}
    {sites.map(site => {
      const x = origin.x + site.x * world, y = origin.y + site.y * world;
      const stop = stops.find(s => s.university === site.university);
      if (stop) {
        const line = ease(frame, stop.line, stop.arrival - stop.line);
        if (!line) return null;
        const pin = ease(frame, stop.arrival, 12);
        const cx = (origin.x + x) / 2, cy = (origin.y + y) / 2 - Math.min(96, world * Math.abs(site.x) * 0.34);
        const path = `M${origin.x} ${origin.y} Q${cx} ${cy} ${x} ${y}`;
        const tag = pin * (1 - (stop === stops[0] ? ease(frame, stops[1].line, 28) : national));
        return <g key={site.university}>
          <path d={path} fill="none" stroke={colors.keioBlue} strokeWidth={6 - 3 * national}
            strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - line}/>
          {pin > 0 && <g transform={`translate(${x},${y - 18 * (1 - pin)}) scale(${pin * (1 - 0.66 * national)})`}>
            <path d="M0 0C-5-7-18-21-18-33a18 18 0 1 1 36 0C18-21 5-7 0 0Z" fill={colors.ink} stroke={colors.paper} strokeWidth={2}/>
            <circle cy={-33} r={6} fill={colors.paper}/>
          </g>}
          {tag > 0 && <g transform={`translate(${x + 12},${y - 112})`} opacity={tag}>
            <rect width={stop.university.length * 40 + 24} height={56} fill={colors.ink}/>
            <text x={12} y={42} fontSize={40} fontWeight={800} fill={colors.paper}>{stop.university}</text>
          </g>}
        </g>;
      }
      const distance = Math.hypot(site.x, site.y);
      const arrival = nationwide + spreadFrames * Math.sqrt(distance / farthest);
      const reveal = ease(frame, arrival, 15);
      if (!reveal) return null;
      return <circle key={site.university} cx={x} cy={y} r={9 * reveal}
        fill={colors.keioBlue} stroke={colors.paper} strokeWidth={2} opacity={reveal}/>;
    })}
  </svg>;
}

function ExchangePanel({label, group, talk, detail, opacity}: {
  label: string; group: PhotoSlot & {file: string}; talk?: PhotoSlot; detail?: string; opacity: number;
}) {
  return <figure style={{position: 'absolute', top: 220, left: layout.margin, width: 'max-content', maxWidth: 880, margin: 0,
    background: colors.paper, opacity}}>
    <div style={{height: 520, display: 'flex', alignItems: 'center'}}>
      <Img src={staticFile(group.file)} alt={group.label}
          style={{display: 'block', width: 'auto', height: 'auto', maxWidth: 880, maxHeight: 520}}/>
    </div>
    <figcaption style={{height: 234, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
      <div>
        <div style={{fontSize: 54, lineHeight: 1.25, fontWeight: 800}}>{label}</div>
        {detail && <div style={{fontSize: 32, fontWeight: 550, marginTop: 12}}>{detail}</div>}
      </div>
      {talk && <div style={{width: 360, aspectRatio: '16/9'}}><Photo {...talk}/></div>}
    </figcaption>
  </figure>;
}

export function NumaScene() {
  const frame = useCurrentFrame();
  const camera = mapCamera(frame, true);
  const yamato = ease(frame, stops[1].arrival, 16);
  const national = ease(frame, nationwide, 22);
  return <AbsoluteFill style={{background: colors.paper}}>
    <CampusMap {...camera} center={{...camera.center, x: camera.center.x + 115}}
      locatorOpacity={1 - ease(frame, nationwide, 35)}
      overlay={origin => <Network frame={frame} zoom={camera.zoom} origin={origin}/>}/>
    <AbsoluteFill style={{background: colors.paper, clipPath: 'polygon(0 0, 1020px 0, 980px 100%, 0 100%)'}}/>
    <div style={{position: 'absolute', left: layout.margin, top: 71, fontSize: 94, fontWeight: 900,
      letterSpacing: '-0.045em'}}>{copy.numa[0]}</div>
    <ExchangePanel {...exchangePhotos.waseda} opacity={1}/>
    <ExchangePanel {...exchangePhotos.yamato} opacity={yamato}/>
    <ExchangePanel label="全国の加盟団体へ" detail={`${alliance.name}（${alliance.abbreviation}）`}
      group={exchangePhotos.numa} opacity={national}/>
    <div style={{position: 'absolute', left: layout.margin, bottom: 31, fontSize: 19, color: colors.charcoal, opacity: 0.72}}>
      {mapCredits.map}
    </div>
  </AbsoluteFill>;
}
