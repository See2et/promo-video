import type {SceneId} from './timeline';

export const opening = {number: '60', phrase: '秒でわかる', club: 'SVRC', fullName: 'SFC Virtual Reality Club'};
export const festival = {name: '七夕祭', context: 'SFCの学園祭'};
export const location = {university: '慶應義塾大学', place: '湘南藤沢', facility: 'キャンパス'};
export const alliance = {name: '全日本大学メタバース連盟', abbreviation: 'NUMA'};

export const mapCredits = {
  map: '地図：Natural Earth・国土地理院ベクトルタイル提供実験（加工）',
  buildings: '建物：藤沢市 3D都市モデル（Project PLATEAU・2025年度）を加工',
};

export const copy: Record<SceneId, [string, string]> = {
  title: [opening.number + opening.phrase + opening.club, ''],
  location: [location.university + ' ' + location.place + location.facility, '2017年設立のVRサークル'],
  room: ['部室と\nVR機材', ''],
  experience: ['VR体験会', 'パーティクルライブ鑑賞と\nフルトラッキング体験。'],
  magazine: ['会誌の刊行', 'アバターから研究まで、\n全24ページ。'],
  exhibition: ['技術・制作展示', 'ポスター発表、\n開発成果物やVRデバイスの展示。'],
  meeting: ['定例集会', '隔週の「ゆるばた会」で、\n主にVRChatで交流。'],
  lt: ['LT会', 'ワールドやアバターの制作技術を\n会員同士で共有。'],
  works: ['VRコンテンツ\n制作', 'ワールドやアバターなどの\n制作・開発。'],
  numa: ['他大学との交流', '全国の大学のVR・メタバース系団体と交流。'],
  ending: ['SVRC', ''],
};
