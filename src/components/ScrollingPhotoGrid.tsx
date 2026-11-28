import {Img, interpolate, useVideoConfig} from 'remotion';
import {useMediaSource} from './MediaSource';

type GridPhoto = {area: string; label: string; file: string; position?: string};

export function ScrollingPhotoGrid({photos, columns, areas, rows, frame, duration, loop = false}: {
  photos: readonly GridPhoto[]; columns: string; areas: string; rows: readonly number[];
  frame: number; duration: number; loop?: boolean;
}) {
  const {height} = useVideoConfig();
  const mediaSource = useMediaSource();
  const gap = 4;
  const gridHeight = rows.reduce((sum, row) => sum + row, 0) + gap * (rows.length - 1);
  const repeatDistance = gridHeight + gap;
  const offset = interpolate(frame, [0, loop ? duration : duration - 1],
    [0, loop ? -repeatDistance : Math.min(0, height - gridHeight)], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
  return <div style={{position: 'absolute', left: 44, top: 0, width: 1008, transform: `translateY(${offset}px)`}}>
    {(loop ? [0, repeatDistance] : [0]).map(top =>
      <div key={top} aria-hidden={top > 0 || undefined} style={{position: 'absolute', insetInline: 0, top,
        display: 'grid', gap, gridTemplateColumns: columns, gridTemplateRows: rows.map(h => h + 'px').join(' '),
        gridTemplateAreas: areas}}>
        {photos.map(photo => <Img key={photo.file} src={mediaSource(photo.file)} alt={photo.label}
          style={{gridArea: photo.area, display: 'block', width: '100%', height: '100%', minWidth: 0,
            minHeight: 0, objectFit: 'cover', objectPosition: photo.position}}/>)}
      </div>)}
  </div>;
}
