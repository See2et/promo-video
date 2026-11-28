import type {SlideContentProps} from './types';

export function SlidePlaceholder({slide}: SlideContentProps) {
  return <div className={`slide-placeholder ${slide.visual ? `slide-placeholder--${slide.visual}` : ''}`}>
    <h1>{slide.title}</h1>
    <small>仮スライド</small>
  </div>;
}
