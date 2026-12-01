import {endingCodes, exchangePhotos, festivalPhotos, meetingPhotos, panelSlots} from './assets';
import {festival, location, opening} from './copy';

export const deckMeta = {
  title: 'SVRCの今までとこれから',
  speakers: [
    {role: '環境情報学部 1年生', name: 'See2et / しーぜっと'},
    {role: '総合政策学部 1年生', name: 'nyamunya'},
  ] as const,
  affiliation: `${location.university} ${location.place}${location.facility} VRサークル`,
  clubFullName: opening.fullName,
} as const;

export const overviewSlide = {
  eyebrow: `${location.university} ${location.place}${location.facility}（SFC）`,
  heading: 'SVRCとは？',
  lead: '慶應義塾大学湘南藤沢キャンパス（SFC）に拠点を置くVRサークル',
  photos: [
    panelSlots.room[0],
    panelSlots.room[1],
    meetingPhotos[0],
  ] as const,
} as const;

export const tanabataExpoSlide = {
  context: festival.context,
  heading: '七夕祭への出展',
  pillars: [
    {
      label: 'VR体験会',
      detail: '無料VR体験',
      metric: {label: '有料フルトラ体験', value: '35', unit: '件'},
    },
    {
      label: '技術・制作展示',
      detail: 'ポスター・成果物・機材',
    },
  ],
} as const;

export const tanabataBookSlide = {
  context: festival.context,
  heading: '会誌を初刊行！',
  cover: {
    file: festivalPhotos.magazine[1].file,
    alt: 'SVRC会誌の表紙',
  },
  booth: {
    file: festivalPhotos.magazine[0].file,
    alt: '七夕祭での会誌頒布ブース',
    position: festivalPhotos.magazine[0].position,
  },
  stats: [
    {label: 'ページ数', value: '24', unit: 'ページ'},
    {label: '頒布数', value: '29', unit: '部'},
  ] as const,
  topicsLabel: '寄稿記事の例',
  topics: [
    '「VRに触覚を！VRハプティクスの最新研究動向」',
    '「自宅でいつでもビリヤード！VRで楽しむリアルな球撞き体験」',
  ] as const,
} as const;

export const exchangeIntroSlide = {
  kicker: '他大学との交流',
  heading: 'バーチャル早慶(+大和)戦！',
  groups: [
    {name: '慶應義塾大学 SVRC', accent: 'keioRed' as const},
    {name: '早稲田大学VTuber研究会XR部', accent: 'charcoal' as const},
    {name: '大和大学 VRチーム', accent: 'keioBlue' as const},
  ] as const,
  yamatoThumbnail: {
    file: 'pictures/meetings/yamato-univ-thumbnail.jpg',
    alt: '大和大学公式YouTube動画サムネイル「東の早慶 西の大和 をめざします」',
    credit: '出典：大和大学【公式】Yamato Univ. (youtu.be/xOat666hR10)',
  },
  groupPhoto: {
    file: exchangePhotos.yamato.group.file,
    alt: exchangePhotos.yamato.group.label,
  },
  yamatoTalk: {
    file: exchangePhotos.yamato.talk.file,
    alt: '大和大学 VRチームの発表',
  },
} as const;

export const exchangeVictorySlide = {
  kicker: exchangeIntroSlide.kicker,
  heading: exchangeIntroSlide.heading,
  screenshot: {
    file: 'pictures/meetings/sokei-yamato-winner.jpg',
    alt: 'バーチャル早慶(+大和)戦の優勝発表画面「優勝は... 慶應義塾大学」',
  },
} as const;

export const researchVisionSlide = {
  headingPrefix: '研究',
  headingAccent: '「も」',
  headingSuffix: 'できるコミュニティを目指して！',
  labCount: '150+',
  labLabel: '文理様々な「研究会」',
  labBadge: '1年生から所属OK',
  gapHeadlineLines: [
    'SFCには「XR／メタバース」を',
    '主軸にした研究会はない',
  ] as const,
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
  bubbles: [
    {lang: '日本語', accent: 'ink' as const, role: '基本の会話', side: 'left' as const},
    {lang: 'English', accent: 'keioBlue' as const, role: '必要に応じて補足・説明', side: 'right' as const},
    {lang: '中文', accent: 'keioRed' as const, role: '交流しながら学ぶ', side: 'left' as const},
  ] as const,
  outlookLabel: '今後の展望',
  outlookTargets: [
    '他の国・言語話者の会員を増やす',
    '中国・アメリカなどの海外大学との交流',
  ] as const,
} as const;

export const vkasai2026Slide = {
  kicker: '2026 開催実績',
  logo: {
    file: 'pictures/vkasai2026/vkasai-logo.png',
    alt: 'V化祭ロゴ',
  },
  photos: [1, 2, 3, 4, 5, 6, 7].map(n => ({
    file: `pictures/vkasai2026/photo-${n}.jpg`,
    alt: `V化祭2026 会場の様子（${n}/7）`,
  })),
  metrics: [
    {label: '出展団体', value: '20', unit: '団体'},
    {label: 'ユニーク来場者', value: '400+', unit: '人'},
  ] as const,
  exhibitorsLabel: '出展団体一覧',
  exhibitors: [
    '慶應義塾大学 SVRC',
    '東京大学 VRサークルUT-virtual',
    '京都大学 KU-virtual',
    '東北大学 メタバース研究会',
    '神奈川工科大学 KAITVR',
    '日本大学 Nu.メタ創',
    '東京造形大学 仮想空間研究会',
    '京都精華大学 VR部',
    '山形大学 VR部',
    'ZEN大学 ZENVR',
    'N高グループ VRChat同好会',
    '武蔵高等学校中学校',
    '勇志国際高等学校 メタバース生 対外交流委員会',
    '山口VRサークル Fulldive Universal Gateway Unit',
    '高校生集会',
    'KuronekoServer',
    'USLOG',
    'Harunami_0819',
    'Masterd',
    '琥珀',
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
  deadline: '応募締切：12月15日（火）',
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
  vkasaiCode: {
    file: 'qr/qr_vkasai_press.png',
    label: 'V化祭2027 プレス記事',
    url: 'vr-lifemagazine.com/vkasai-2027',
    note: '応募締切 12/15',
    alt: 'V化祭2027 プレス記事（vr-lifemagazine.com/vkasai-2027/）のQRコード',
  },
} as const;
