import {Img, interpolate, staticFile, useVideoConfig} from 'remotion';

type GridPhoto = {area: string; label: string; file: string; position?: string};

export function ScrollingPhotoGrid({photos, columns, areas, rows, frame, duration}: {
  photos: readonly GridPhoto[]; columns: string; areas: string; rows: readonly number[];
  frame: number; duration: number;
}) {
  const {height} = useVideoConfig();
  const gap = 4;
  const gridHeight = rows.reduce((sum, row) => sum + row, 0) + gap * (rows.length - 1);
  const offset = interpolate(frame, [0, duration - 1], [0, Math.min(0, height - gridHeight)], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <div style={{position: 'absolute', left: 44, top: 0, width: 1008, display: 'grid', gap,
    gridTemplateColumns: columns, gridTemplateRows: rows.map(h => h + 'px').join(' '),
    gridTemplateAreas: areas, transform: `translateY(${offset}px)`}}>
    {photos.map(photo => <Img key={photo.file} src={staticFile(photo.file)} alt={photo.label}
      style={{gridArea: photo.area, display: 'block', width: '100%', height: '100%', minWidth: 0,
        minHeight: 0, objectFit: 'cover', objectPosition: photo.position}}/>)}
  </div>;
}
