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
      detailLines: ['無料のVR体験、', '有料のフルトラ体験を実施'] as const,
    },
    {
      label: '会誌の刊行・頒布',
      detailLines: ['2026年に初刊行。', 'アバターから研究まで、全24ページ。'] as const,
    },
    {
      label: '技術・制作展示',
      detailLines: ['ポスター発表、', '開発成果物やVRデバイスの展示'] as const,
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
  lead: '早稲田大学・大和大学のVR団体と、VRChat上で合同交流会を開催。',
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
  lead: '3大学を試合ごとに組み替え、全3試合を2大学混成チームで実施。',
  universities: [
    {id: 'keio' as const, name: '慶應', group: 'SVRC', accent: 'keioRed' as const},
    {id: 'waseda' as const, name: '早稲田', group: 'VTuber研究会XR部', accent: 'charcoal' as const},
    {id: 'yamato' as const, name: '大和', group: 'VRチーム', accent: 'keioBlue' as const},
  ],
  matches: [
    {
      round: '第1試合',
      splitNote: '大和をA・Bに分割',
      left: [
        {label: '慶應', accent: 'keioRed' as const},
        {label: '大和A', accent: 'keioBlue' as const},
      ],
      right: [
        {label: '早稲田', accent: 'charcoal' as const},
        {label: '大和B', accent: 'keioBlue' as const},
      ],
    },
    {
      round: '第2試合',
      splitNote: '慶應をA・Bに分割',
      left: [
        {label: '早稲田', accent: 'charcoal' as const},
        {label: '慶應A', accent: 'keioRed' as const},
      ],
      right: [
        {label: '大和', accent: 'keioBlue' as const},
        {label: '慶應B', accent: 'keioRed' as const},
      ],
    },
    {
      round: '第3試合',
      splitNote: '早稲田をA・Bに分割',
      left: [
        {label: '大和', accent: 'keioBlue' as const},
        {label: '早稲田A', accent: 'charcoal' as const},
      ],
      right: [
        {label: '慶應', accent: 'keioRed' as const},
        {label: '早稲田B', accent: 'charcoal' as const},
      ],
    },
  ],
  points: [
    {
      label: '1大学をA・Bに分けて編成',
      detailLines: ['毎試合1大学をA・Bに分け、', '残り2大学と1組ずつ組み合わせる'] as const,
    },
    {
      label: '3試合ですべての組み合わせを実現',
      detailLines: ['A・Bに分かれる大学を試合ごとに交代し、', 'どの大学同士でも同じチームになれる'] as const,
    },
  ],
} as const;

export const exchangeGallerySlide = {
  kicker: '他大学との交流',
  heading: 'バーチャル早慶(+α)戦！',
  photos: [
    {file: 'pictures/meetings/sokei-yamato-game.png', label: '交流会のクイズ企画'},
    {file: exchangePhotos.waseda.group.file, label: '早慶交流会'},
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
  kicker: '研究「も」できるコミュニティを目指して！',
  heading: 'できたよ報告LT会',
  leadLines: [
    'ワールドやアバターなどの制作・開発の進捗を',
    '会員同士で共有する新しいLT会。',
  ] as const,
  points: [
    {
      label: '会員同士の技術共有',
      detailLines: [
        'フェイスガスケットの試作や',
        'ワールド・アバター制作などを持ち寄って発表',
      ] as const,
    },
  ],
} as const;

export const multilingualSlide = {
  heading: '留学生の加入による多言語交流の広がり',
  languages: ['日本語', 'English', '中文'] as const,
  channels: [
    {
      name: '対面・VRChat',
      accent: 'keioBlue' as const,
      points: [
        '基本は日本語',
        '必要に応じて英語で補足・説明',
        '中国語を交流しながら学ぶ',
      ],
    },
    {
      name: 'Discord',
      accent: 'charcoal' as const,
      points: [
        '基本は日本語',
        '留学生は主に英語で投稿し、他の部員も英語で返信',
      ],
    },
  ],
  outlookLabel: '今後の展望',
  outlookItems: [
    '他の国・言語話者の会員を増やす',
    '中国など海外大学との交流',
  ],
} as const;

export const vkasaiSlide = {
  heading: '「V化祭2027」に出展します！',
  overview: [
    {label: '開催日', valueLines: ['2027年3月12日（金）・13日（土）'] as const},
    {label: '会場', valueLines: ['VRChat（参加費無料）', '空港をモチーフにした会場'] as const},
    {label: 'テーマ', valueLines: ['「Back to the VR」'] as const},
    {label: '主催', valueLines: ['NUMA（全日本大学メタバース連盟）', 'JVSL（日本仮想学生連盟）'] as const},
  ],
  callHeadline: 'みなさんも出展しませんか？',
  recruitmentStart: '出展団体募集：2026年12月1日（火）開始',
  recruitmentSchedule: '1次募集 12/1–12/15　／　2次募集（抽選枠） 12/19–12/26',
  formats: '出展形式：免税店・神輿カート・ポスター／動画・LT',
  templateNote: '免税店・神輿カートはテンプレートを用意（学生中心の団体・個人対象）',
  officialX: '公式X：@vkasai_official',
} as const;

export const endingSlide = {
  closing: 'ご清聴ありがとうございました',
  codes: [
    {...endingCodes[0], url: 'sites.google.com/keio.jp/svrc'},
    {...endingCodes[1], url: 'x.com/sfcvr'},
  ],
} as const;
