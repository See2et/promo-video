import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {RoomCallout} from '../components/RoomCallout';
import {scenes} from '../config/timeline';
import {CampusMap} from '../components/CampusMap';
import {copy, location, mapCredits} from '../config/copy';
import {layout, colors} from '../config/design';
import {mapCamera, ease} from '../config/motion';
import {campusProjection, clubRoomBuilding, mapView} from '../config/map';

const locationDuration = scenes.find(scene => scene.id === 'location')!.duration;

export function MapScene() {
  const mapFrame = useCurrentFrame();
  const roomFrame = mapFrame - locationDuration;
  const room = roomFrame >= 0;
  const camera = mapCamera(mapFrame, false);
  const {zoom, center} = camera;
  const pan = interpolate(roomFrame, [0, 60], [0, 1], {
    easing: Easing.inOut(Easing.sin), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const locationTitle = 1 - ease(mapFrame, locationDuration - 18, 18);
  const [roofX, roofY] = campusProjection(zoom, camera.yaw, camera.pitch, camera.focus, center)
    .project(clubRoomBuilding.x, clubRoomBuilding.y, clubRoomBuilding.height);
  const [, body] = copy.location;
  const place = zoom < 7.2 ? '日本列島' : zoom < 9.9 ? '関東地方' : zoom < 13.5 ? '神奈川県 藤沢市' : '藤沢市 遠藤';
  const enter = ease(mapFrame, 0, 36);
  const roomTitle = room ? ease(roomFrame, 0, 24) : 0;
  return <AbsoluteFill style={{background: colors.paper}}>
    <CampusMap {...camera}/>
    <AbsoluteFill style={{background: colors.paper,
      clipPath: `polygon(0 0, ${856 - 38 * enter}px 0, ${763 - 38 * enter}px 100%, 0 100%)`}}/>
    {!room && <div style={{position: 'absolute', left: layout.margin, top: 108, display: 'flex',
      opacity: locationTitle,
      alignItems: 'center', gap: 18, fontWeight: 650, fontSize: 40}}>
      <svg aria-hidden="true" width={36} height={44} viewBox="0 0 36 44">
        <path fill={colors.keioRed} fillRule="evenodd"
          d="M18 1A16 16 0 0 0 2 17C2 27 13 38 18 43C23 38 34 27 34 17A16 16 0 0 0 18 1ZM18 10A7 7 0 1 1 18 24A7 7 0 0 1 18 10Z"/>
      </svg>
      {place}
    </div>}
    <div style={{position: 'absolute', left: layout.margin, top: 285, maxWidth: 710, opacity: locationTitle,
      clipPath: `inset(0 ${(1 - enter) * 100}% 0 0)`, transform: `translateX(${(1 - enter) * -95}px)`}}>
        <div style={{fontSize: 54, fontWeight: 650, marginBottom: 16}}>{location.university}</div>
        <div style={{fontSize: 128, fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.06em'}}>
          {location.place}<br/>{location.facility}
        </div>
      <div style={{fontSize: 46, fontWeight: 500, marginTop: 46, lineHeight: 1.42,
        maxWidth: 710}}>{body}</div>
    </div>
    {room && <div style={{position: 'absolute', left: layout.margin, top: 80, width: 710, opacity: roomTitle,
        transform: `translateY(${24 * (1 - roomTitle)}px)`}}>
        {/* Give the two heavy lines in the room heading a little extra leading. */}
        <div style={{fontSize: 128, fontWeight: 900, lineHeight: 1.2, letterSpacing: '-0.045em', whiteSpace: 'pre-line'}}>{copy.room[0]}</div>
      </div>}
    {mapFrame >= 120 && <RoomCallout pan={pan} frame={roomFrame} x={mapView.left + roofX} y={roofY}/>}
    <div style={{position: 'absolute', bottom: 38 + 536 * pan, left: layout.margin, fontSize: 21, color: colors.charcoal, background: colors.paper, paddingRight: 16}}>
      <span style={{opacity: 0.7}}>{mapCredits.map}<br/>{mapCredits.buildings}</span>
    </div>
  </AbsoluteFill>;
}
