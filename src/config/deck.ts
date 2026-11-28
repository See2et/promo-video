import {endingCodes, exchangePhotos} from './assets';
import {festival, location, opening} from './copy';

export const deckMeta = {
  title: 'SVRCのここがすごい！！',
  speakers: ['See2et', 'nyamunya'] as const,
  affiliation: `${location.university} ${location.place}${location.facility} VRサークル`,
  clubFullName: opening.fullName,
} as const;

export const overviewSlide = {
  eyebrow: `${location.university} ${location.place}${location.facility}（SFC）`,
  heading: 'SVRCとは？',
  lead: '慶應義塾大学湘南藤沢キャンパス（SFC）に拠点を置くVRサークル',
  points: [
    'メタバース空間で集まって遊んだり、SFCの機材を活用してものを作ったり',
    'たまにVRコンテンツの制作 / 開発',
  ],
  mapLegend: [
    {token: 'keioRed' as const, label: '赤い建物：クラブハウス棟（Φ館に部室）', primary: true},
    {token: 'keioYellow' as const, label: '大学施設', primary: false},
  ],
} as const;

export const tanabataExpoSlide = {
  context: festival.context,
  heading: '七夕祭への出展',
  pillars: [
    {
      label: 'VR体験会',
      keyword: '無料VR体験 ／ 有料フルトラ体験',
    },
    {
      label: '会誌の刊行・頒布',
      keyword: '2026年初刊行・全24ページ',
    },
    {
      label: '技術・制作展示',
      keyword: 'ポスター・開発成果物・VRデバイス',
    },
  ],
} as const;

export const tanabataMetricsSlide = {
  context: festival.context,
  heading: '七夕祭の活動実績',
  metrics: [
    {label: '会誌販売', value: '29', unit: '部'},
    {label: '有料フルトラ体験', value: '35', unit: '件'},
    {label: '総売上', value: '23,400', unit: '円'},
    {label: '寄付金', value: '1,700', unit: '円'},
  ],
} as const;

export const exchangeIntroSlide = {
  kicker: '他大学との交流',
  heading: 'バーチャル早慶(+大和)戦！',
  groups: [
    {university: '慶應義塾大学', group: 'SVRC', accent: 'keioRed' as const},
    {university: '早稲田大学', group: '早稲田大学VTuber研究会XR部', accent: 'charcoal' as const},
    {university: '大和大学', group: '大和大学 VRチーム', accent: 'keioBlue' as const},
  ],
  yamatoThumbnail: {
    file: 'pictures/meetings/yamato-univ-thumbnail.jpg',
    alt: '大和大学公式YouTube動画サムネイル「東の早慶 西の大和 をめざします」',
    creditChannel: '出典：大和大学【公式】Yamato Univ.『西大和学園グループ「大和大学」』',
    creditUrl: 'https://youtu.be/xOat666hR10',
  },
  heroPhoto: {
    ...exchangePhotos.yamato.group,
    caption: '早慶・大和交流会の集合写真',
  },
} as const;

export const exchangeTeamsSlide = {
  kicker: '他大学との交流',
  heading: 'バーチャル早慶(+α)戦！',
  universities: [
    {id: 'keio' as const, name: '慶應', group: 'SVRC', accent: 'keioRed' as const},
    {id: 'waseda' as const, name: '早稲田', group: 'VTuber研究会XR部', accent: 'charcoal' as const},
    {id: 'yamato' as const, name: '大和', group: 'VRチーム', accent: 'keioBlue' as const},
  ],
  matches: [
    {
      round: '第1試合',
      split: {label: '大和', accent: 'keioBlue' as const},
      left: [
        {label: '慶應', accent: 'keioRed' as const},
        {label: '大和A', accent: 'keioBlue' as const, isSplit: true},
      ],
      right: [
        {label: '早稲田', accent: 'charcoal' as const},
        {label: '大和B', accent: 'keioBlue' as const, isSplit: true},
      ],
    },
    {
      round: '第2試合',
      split: {label: '慶應', accent: 'keioRed' as const},
      left: [
        {label: '早稲田', accent: 'charcoal' as const},
        {label: '慶應A', accent: 'keioRed' as const, isSplit: true},
      ],
      right: [
        {label: '大和', accent: 'keioBlue' as const},
        {label: '慶應B', accent: 'keioRed' as const, isSplit: true},
      ],
    },
    {
      round: '第3試合',
      split: {label: '早稲田', accent: 'charcoal' as const},
      left: [
        {label: '大和', accent: 'keioBlue' as const},
        {label: '早稲田A', accent: 'charcoal' as const, isSplit: true},
      ],
      right: [
        {label: '慶應', accent: 'keioRed' as const},
        {label: '早稲田B', accent: 'charcoal' as const, isSplit: true},
      ],
    },
  ],
  hooks: [
    '毎試合 1大学を A・B に分割',
    '2大学混成チームで対戦',
    '全3試合で全ペアを実現',
  ] as const,
} as const;

export const exchangeGallerySlide = {
  kicker: '他大学との交流',
  heading: 'バーチャル早慶(+α)戦！',
  anchor: {
    file: 'pictures/meetings/sokei-yamato-thumb.jpg',
    label: '早稲田 × 慶應 × 大和大学 VRChat交流会',
  },
  photos: [
    {file: 'pictures/meetings/sokei-yamato-game.png', label: '交流会のクイズ企画'},
    {file: exchangePhotos.waseda.talk.file, label: '早稲田大学VTuber研究会XR部の発表'},
    {file: exchangePhotos.yamato.talk.file, label: '大和大学 VRチームの発表'},
  ],
} as const;

export const researchVisionSlide = {
  headingPrefix: '研究',
  headingAccent: '「も」',
  headingSuffix: 'できるコミュニティを目指して！',
  scopeLabel: '慶應SFC（総合政策学部・環境情報学部）',
  labCount: '150+',
  labLabel: '文理様々な「研究会」',
  gapHeadlineLines: [
    'SFCには「XR／メタバース」を',
    '主軸にした研究会はない',
  ] as const,
  convergenceHeadlineLines: [
    '各研究室に散らばったXR研究の学生を',
    'SVRCに集めよう！',
  ] as const,
  convergenceStatus: '→ リストの作成・勧誘中...',
} as const;

export const researchLtSlide = {
  heading: 'できたよ報告LT会',
  keywords: [
    '制作・開発の進捗共有',
    'ワールド・アバター制作',
    'フェイスガスケット試作',
  ] as const,
} as const;

export const multilingualSlide = {
  heading: '留学生の加入による多言語交流の広がり',
  languages: [
    {label: '日本語', accent: 'ink' as const},
    {label: 'English', accent: 'keioBlue' as const},
    {label: '中文', accent: 'keioRed' as const},
  ] as const,
  conversation: {
    name: '対面・VRChat',
    bubbles: [
      {lang: '日本語', accent: 'ink' as const, role: '基本の会話', side: 'left' as const},
      {lang: 'English', accent: 'keioBlue' as const, role: '必要に応じて補足・説明', side: 'right' as const},
      {lang: '中文', accent: 'keioRed' as const, role: '交流しながら学ぶ', side: 'left' as const},
    ],
  },
  discord: {
    name: 'Discord',
    posts: [
      {lang: '日本語', accent: 'ink' as const, actor: '基本', text: '日本語でやりとり', isReply: false},
      {lang: 'English', accent: 'keioBlue' as const, actor: '留学生', text: '主に英語で投稿', isReply: false},
      {lang: 'English', accent: 'keioBlue' as const, actor: '他の部員', text: '英語で返信', isReply: true},
    ],
  },
  outlookLabel: '今後の展望',
  outlookOrigin: 'SVRC',
  outlookTargets: [
    '他の国・言語話者の会員を増やす',
    '中国など海外大学との交流',
  ] as const,
} as const;

export const vkasaiSlide = {
  heading: '「V化祭2027」に出展します！',
  poster: {
    file: 'pictures/vkasai-2027-poster.jpg',
    alt: 'V化祭2027 公式ポスター（2027年3月12日・13日開催、Back to the VR、NUMA・JVSL主催）',
  },
  callHeadline: 'みなさんも出展しませんか？',
  recruitmentStart: '2026年12月1日 募集開始',
  officialX: '@vkasai_official',
} as const;

export const endingSlide = {
  closing: 'ご清聴ありがとうございました',
  codes: [
    {...endingCodes[0], url: 'sites.google.com/keio.jp/svrc'},
    {...endingCodes[1], url: 'x.com/sfcvr'},
  ],
} as const;
