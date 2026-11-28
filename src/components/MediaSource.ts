import {createContext, useContext} from 'react';
import {staticFile} from 'remotion';

export const MediaSource = createContext<(path: string) => string>(staticFile);

export function useMediaSource() {
  return useContext(MediaSource);
}
