export type PhotoSlot = {label: string; file?: string; objectViewBox?: string; fit?: 'contain' | 'cover'};

// Files are relative to assets/media. Screening permissions are tracked in assets/inventory.csv.

export const panelSlots = {
  room: [
    {label: '部室の写真', file: 'pictures/room/room-back-panel.png'},
    {label: 'VRヘッドセット', file: 'pictures/room/headsets.jpg', objectViewBox: 'inset(97px 410px 0px 375px)', fit: 'cover'},
    {label: '部室のPC', file: 'pictures/room/room-pc.jpg', fit: 'cover'},
  ],
} as const satisfies Record<string, readonly PhotoSlot[]>;

export const projectPhotos = [
  {area: 'car', label: '車が写るワールドのタイトル画面', file: 'pictures/projects/world0.png'},
  {area: 'hall', label: 'ステージと客席があるワールド', file: 'pictures/projects/virtual-theta.png'},
  {area: 'camera', label: '線路を映すライブカメラの画面', file: 'pictures/projects/world1.png', position: '50% 44%'},
  {area: 'matrix', label: '行列の積を表示した制作画面', file: 'pictures/projects/world3.png'},
  {area: 'tool', label: 'ツールの設定画面', file: 'pictures/projects/tool-making.png'},
  {area: 'stars', label: '天の川星座巡りツアーの画面', file: 'pictures/projects/world2.png'},
  {area: 'accessory', label: 'SVRCのヘアアクセサリー', file: 'pictures/projects/accesory.png'},
] as const;

export const festivalPhotos = {
  experience: [
    {area: 'experience', label: 'VR体験', file: 'pictures/tanafes/full-tracking.jpg', position: '50% 55%'},
    {area: 'welcome', label: '歓迎ボード', file: 'pictures/tanafes/youkoso.jpg', position: '50% 42%'},
  ],
  magazine: [
    {area: 'register', label: '頒布卓', file: 'pictures/tanafes/register.jpg', position: '50% 62%'},
    {area: 'cover', label: '会誌の表紙', file: 'pictures/tanafes/book-cover.png', position: 'center'},
  ],
  exhibition: [
    {area: 'posters', label: '展示ポスター', file: 'pictures/tanafes/display2.jpg', position: '50% 16%'},
    {area: 'devices', label: '展示機材', file: 'pictures/tanafes/display-devices.jpg', position: '50% 58%'},
  ],
} as const;

export const meetingPhotos = [
  {label: '定例集会で集まったアバター', file: 'pictures/meetings/meegting3.png'},
  {label: '会話中のアバター', file: 'pictures/meetings/meeting4.png'},
  {label: 'ゲームの卓を囲む様子', file: 'pictures/meetings/meeting-puzzlegame.png'},
] as const;

export const exchangePhotos = {
  waseda: {
    label: '早慶交流会',
    group: {label: '早慶交流会の集合写真', file: 'pictures/meetings/sokei.png'},
    talk: {label: '早稲田大学の発表', file: 'pictures/meetings/waseda.png'},
  },
  yamato: {
    label: '早慶・大和交流会',
    group: {label: '早慶・大和交流会の集合写真', file: 'pictures/meetings/sokei-yamato.png'},
    talk: {label: '大和大学の発表', file: 'pictures/meetings/yamato.png'},
  },
  numa: {label: 'NUMAの集合写真', file: 'pictures/meetings/numa.png'},
} as const;

export const endingCodes = [
  {label: '公式サイト', file: 'qr/qr_web.png'},
  {label: 'X　@sfcvr', file: 'qr/qr_x.png'},
] as const;

export const bgm = {
  directory: 'music/',
  credit: '音楽：Aerial Vision (Ambient Minimal Techno) - 60 Seconds Edit / Musinova',
  filename: 'aerial-vision-ambient-minimal-techno-60-seconds-edit-324074.mp3',
  gain: 0.65,
  fadeInFrames: 6,
  fadeOutFrames: 45,
};

// Crop coordinates are in the 1920 × 1080 source recordings.
export const ltShots = [
  {label: 'フェイスガスケットの発表', file: 'videos/original/2026-11-13 22-05-38-00.20.38.212-00.20.50.574.mp4',
    startSeconds: 2, seconds: 4, cropX: 408, cropY: 225, cropWidth: 960, cropHeight: 720},
  {label: '発表とスライド', file: 'videos/original/2026-11-13 22-48-50-00.06.39.347-00.06.50.141-seg1.mp4',
    startSeconds: 4, seconds: 3, cropX: 96, cropY: 96, cropWidth: 1728, cropHeight: 972},
  {label: '上映会の発表', file: 'videos/original/2026-11-13 23-04-43-00.05.42.819-00.05.58.842.mp4',
    startSeconds: 6, seconds: 3, cropX: 360, cropY: 240, cropWidth: 1200, cropHeight: 675},
] as const;
