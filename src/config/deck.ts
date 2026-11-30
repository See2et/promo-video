import {endingCodes, exchangePhotos, panelSlots} from './assets';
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
  photos: panelSlots.room,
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
    credit: '出典：大和大学【公式】Yamato Univ. (youtu.be/xOat666hR10)',
  },
  groupPhoto: {
    ...exchangePhotos.yamato.group,
    caption: '早慶・大和交流会の集合写真',
  },
  talks: [
    {file: exchangePhotos.waseda.talk.file, caption: '早稲田大学VTuber研究会XR部の発表'},
    {file: exchangePhotos.yamato.talk.file, caption: '大和大学 VRチームの発表'},
  ] as const,
} as const;

export const exchangeVictorySlide = {
  kicker: '他大学との交流：バーチャル早慶(+大和)戦！',
  headingPrefix: '優勝は……',
  headingAccent: '慶應義塾大学',
  headingSuffix: '！！',
  screenshot: {
    file: 'pictures/meetings/sokei-yamato-winner.jpg',
    alt: 'バーチャル早慶(+大和)戦の優勝発表画面「優勝は... 慶應義塾大学」',
  },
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
  codes: [
    {
      file: 'qr/qr_vkasai_press.png',
      label: 'プレス記事',
      sub: 'vr-lifemagazine.com/vkasai-2027',
      alt: 'V化祭2027 プレス記事（vr-lifemagazine.com/vkasai-2027/）のQRコード',
    },
    {
      file: 'qr/qr_vkasai_x.png',
      label: '公式X',
      sub: '@vkasai_official',
      alt: 'V化祭公式X（@vkasai_official）のQRコード',
    },
  ] as const,
} as const;

export const endingSlide = {
  closing: 'ご清聴ありがとうございました',
  codes: [
    {...endingCodes[0], url: 'sites.google.com/keio.jp/svrc'},
    {...endingCodes[1], url: 'x.com/sfcvr'},
  ],
} as const;
