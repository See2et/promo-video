import {useLayoutEffect, useRef} from 'react';
import buildings from '../config/maps/campus-lod1.json';
import {colors} from '../config/design';
import {campusProjection, mapView, outlineWidth, roofColor, type MapPoint} from '../config/map';

const sampling = 2;
const campusBuildings = buildings.filter(b => b.campusName);

export function CampusBuildings({zoom, yaw, pitch, focus, detail, center, width = mapView.width, backdrop = false}: {
  zoom: number; yaw: number; pitch: number; focus: MapPoint; detail: number; center: MapPoint; width?: number; backdrop?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    const {height} = mapView;
    ctx.setTransform(sampling, 0, 0, sampling, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const {project, depth, elevation} = campusProjection(zoom, yaw, pitch, focus, center);

    ctx.lineJoin = 'round';
    ctx.lineWidth = outlineWidth;
    ctx.strokeStyle = backdrop ? colors.gray : colors.ink;
    const ordered = [...(detail > 0 ? buildings : campusBuildings)].sort((a, b) => depth(a.x, a.y) - depth(b.x, b.y));
    for (const b of ordered) {
      const [centerX, centerY] = project(b.x, b.y);
      if (centerX < -200 || centerX > width + 200 || centerY < -200 || centerY > height + 200) continue;
      ctx.globalAlpha = b.campusName ? 1 : detail;
      const rise = b.height * elevation;
      const roof = new Path2D();
      const walls = new Path2D();
      for (const ring of b.rings) {
        const ground = ring.map(([x, y]) => project(x, y));
        ground.forEach(([x, y], i) => {
          if (i === 0) roof.moveTo(x, y - rise);
          else roof.lineTo(x, y - rise);
          if (rise === 0) return;
          const next = ground[(i + 1) % ground.length];
          // All strips have the same winding, so their union forms one flat
          // wall silhouette. Interior facet lines disappear under its fill.
          const [left, right] = x <= next[0] ? [[x, y], next] : [next, [x, y]];
          walls.moveTo(left[0], left[1]); walls.lineTo(right[0], right[1]);
          walls.lineTo(right[0], right[1] - rise); walls.lineTo(left[0], left[1] - rise);
          walls.closePath();
        });
        roof.closePath();
      }
      ctx.stroke(walls);
      ctx.fillStyle = backdrop ? colors.charcoal : colors.lightGray;
      ctx.fill(walls);
      ctx.fillStyle = backdrop ? colors.ink : roofColor(b.campusName);
      ctx.fill(roof, 'evenodd');
      ctx.stroke(roof);
    }
  }, [zoom, yaw, pitch, focus.x, focus.y, detail, center.x, center.y, width, backdrop]);

  return <canvas ref={ref} width={width * sampling} height={mapView.height * sampling}
    style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}/>;
}
