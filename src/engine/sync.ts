import {isSlideNumber} from './navigation.ts';

export type SyncRole = 'presenter' | 'audience';
export type SyncMessage =
  | {type: 'ready'}
  | {type: 'request-slide'; slide: number}
  | {type: 'slide'; slide: number};

type SyncAction =
  | {type: 'send-current'}
  | {type: 'navigate'; slide: number}
  | {type: 'follow'; slide: number};

export function receiveSyncMessage(role: SyncRole, data: unknown): SyncAction | null {
  if (typeof data !== 'object' || data === null || !('type' in data)) return null;
  if (role === 'presenter' && data.type === 'ready') return {type: 'send-current'};
  if (!('slide' in data) || !isSlideNumber(data.slide)) return null;
  if (role === 'presenter' && data.type === 'request-slide') return {type: 'navigate', slide: data.slide};
  if (role === 'audience' && data.type === 'slide') return {type: 'follow', slide: data.slide};
  return null;
}
