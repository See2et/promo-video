import type {CSSProperties, ReactNode} from 'react';
import {useMediaSource} from '../../components/MediaSource';
import {colors} from '../../config/design';

export function SlideImage({file, alt, className, style}: {
  file: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  const mediaSource = useMediaSource();
  return <img src={mediaSource(file)} alt={alt} className={className} style={style}/>;
}

export function SlideHeader({kicker, kickerColor, title, lead}: {
  kicker?: string;
  kickerColor?: keyof typeof colors;
  title: ReactNode;
  lead?: string;
}) {
  return <header className="slide-header slide-enter">
    {kicker && <p className="slide-kicker" style={kickerColor ? {color: colors[kickerColor]} : undefined}>
      {kicker}
    </p>}
    <h1 className="slide-heading">{title}</h1>
    {lead && <p className="slide-lead">{lead}</p>}
  </header>;
}
