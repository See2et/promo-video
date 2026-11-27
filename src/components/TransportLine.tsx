import {colors} from '../config/design';
import {outlineWidth} from '../config/map';

type LineProps = {d: string} & ({kind: 'road'} | {kind: 'rail'; scale: number});

export function TransportLine(props: LineProps) {
  if (props.kind === 'road') {
    return <path d={props.d} stroke={colors.gray} strokeWidth={outlineWidth}
      strokeLinecap="round" vectorEffect="non-scaling-stroke"/>;
  }

  // Keep the white blocks anchored along the track as the map moves.
  const blockLength = 5 * props.scale;
  return <g>
    <path d={props.d} stroke={colors.ink} strokeWidth={6} vectorEffect="non-scaling-stroke"/>
    <path d={props.d} stroke={colors.paper} strokeWidth={3.5}
      strokeLinecap="butt" strokeDasharray={`${blockLength} ${blockLength}`} vectorEffect="non-scaling-stroke"/>
  </g>;
}
