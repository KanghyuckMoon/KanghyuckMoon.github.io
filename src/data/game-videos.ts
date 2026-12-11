type GameVideo = { id: string; title: string; category: string; guide?: boolean; channel: 'BX23' | '두근두근 문예기 공식 유튜브' };
export const guidePlaylist = 'https://www.youtube.com/playlist?list=PLNMibFT-tj_9GUaL-UwY5tMmL6T2OWE26';
export const gameVideos: GameVideo[] = [
  {id:'0oOcQGAsrpc', title:'문방구 대난투', category:'모바일 디펜스 · 팀 프로젝트', channel:'두근두근 문예기 공식 유튜브'},
  {id:'Sk6NfcFM9gY', title:'GGMALLSTAR', category:'대전 격투 · 플레이', channel:'BX23'},
  {id:'nYu1aA5PYQE', title:'Galaga82', category:'2D 슈팅 · 플레이', channel:'BX23'},
  {id:'Baa60wF_uTc', title:'TASMaker 테스트 플레이', category:'게임 시스템 · 프로토타입', channel:'BX23'},
  {id:'QSX9bwubA2w', title:'DicePortal GMTK 2022', category:'게임잼 · 플레이', channel:'BX23'},
  {id:'Qr_M2K3im0g', title:'내가?!불꽃놀이 전문가', category:'Firework Expert Preview #4', channel:'BX23'},
  {id:'sEPf66XjkbU', title:'일론머스크 키우기', category:'모바일 클리커 · 플레이', channel:'BX23'},
  {id:'7n3X-Xqw-GQ', title:'미소녀연금술시뮬레이션', category:'Win32 게임 · 플레이', channel:'BX23'},
  {id:'tl-vAYc1PmQ', title:'알까기류 게임 아이디어 테스트', category:'플레이 규칙 · 실험', channel:'BX23'},
  {id:'wb9zN-fWaeA', title:'FPS 게임 아이디어 테스트', category:'1인칭 조작 · 실험', channel:'BX23'},
  {id:'9rPnhvpOmSw', title:'카즈야 특수 기믹', category:'슈퍼 스매시브라더스', channel:'BX23', guide:true},
  {id:'KjQmLgFJ7hI', title:'세피로스 특수 기믹', category:'슈퍼 스매시브라더스', channel:'BX23', guide:true},
  {id:'gpwY6StU5MY', title:'스티브 테크닉 · 팬텀 블록 캔슬', category:'슈퍼 스매시브라더스', channel:'BX23', guide:true},
];
import { strings, type Locale } from './locale';


export function videosFor(locale: Locale) {
  const t = strings(locale);
  const names: Record<string, string> = {
    '0oOcQGAsrpc': t('문방구 대난투', 'Stationery Showdown', '文房具大乱闘', '文具大乱斗'),
    'Baa60wF_uTc': t('TASMaker 테스트 플레이', 'TASMaker Playtest', 'TASMakerテストプレイ', 'TASMaker 试玩'),
    'Qr_M2K3im0g': t('내가?!불꽃놀이 전문가', 'Firework Expert', '花火職人プレビュー', '烟花专家预览'),
    'sEPf66XjkbU': t('일론머스크 키우기', 'Elon Musk Clicker', 'イーロン・マスク育成ゲーム', '埃隆·马斯克放置游戏'),
    '7n3X-Xqw-GQ': t('미소녀연금술시뮬레이션', 'Bishōjo Alchemy Simulation', '美少女錬金術シミュレーション', '美少女炼金术模拟'),
    'tl-vAYc1PmQ': t('알까기류 게임 아이디어 테스트', 'Disc-Flicking Game Concept Test', 'おはじきゲームのアイデア検証', '弹棋游戏创意测试'),
    'wb9zN-fWaeA': t('FPS 게임 아이디어 테스트', 'FPS Concept Test', 'FPSのアイデア検証', 'FPS 创意测试'),
    '9rPnhvpOmSw': t('카즈야 특수 기믹', 'Kazuya’s Unique Mechanics', 'カズヤの固有ギミック', '一八的独特机制'),
    'KjQmLgFJ7hI': t('세피로스 특수 기믹', 'Sephiroth’s Unique Mechanics', 'セフィロスの固有ギミック', '萨菲罗斯的独特机制'),
    'gpwY6StU5MY': t('스티브 테크닉 · 팬텀 블록 캔슬', 'Steve Technique · Phantom Block Cancel', 'スティーブのテクニック · ファントムブロックキャンセル', '史蒂夫技巧 · 幻影方块取消'),
  };
  const categories: Record<string, string> = {
    '모바일 디펜스 · 팀 프로젝트': t('모바일 디펜스 · 팀 프로젝트', 'Mobile defense · Team project', 'モバイルディフェンス · チーム制作', '移动端塔防 · 团队项目'),
    '대전 격투 · 플레이': t('대전 격투 · 플레이', 'Fighting · Gameplay', '対戦格闘 · プレイ', '格斗 · 实况'),
    '2D 슈팅 · 플레이': t('2D 슈팅 · 플레이', '2D shooter · Gameplay', '2Dシューティング · プレイ', '2D 射击 · 实况'),
    '게임 시스템 · 프로토타입': t('게임 시스템 · 프로토타입', 'Game system · Prototype', 'ゲームシステム · 試作', '游戏系统 · 原型'),
    '게임잼 · 플레이': t('게임잼 · 플레이', 'Game jam · Gameplay', 'ゲームジャム · プレイ', '游戏创作活动 · 实况'),
    '모바일 클리커 · 플레이': t('모바일 클리커 · 플레이', 'Mobile clicker · Gameplay', 'モバイルクリッカー · プレイ', '移动端点击游戏 · 实况'),
    'Win32 게임 · 플레이': t('Win32 게임 · 플레이', 'Win32 game · Gameplay', 'Win32ゲーム · プレイ', 'Win32 游戏 · 实况'),
    '플레이 규칙 · 실험': t('플레이 규칙 · 실험', 'Game rules · Experiment', 'ゲームルール · 実験', '玩法规则 · 实验'),
    '1인칭 조작 · 실험': t('1인칭 조작 · 실험', 'First-person controls · Experiment', '一人称操作 · 実験', '第一人称操作 · 实验'),
    '슈퍼 스매시브라더스': t('슈퍼 스매시브라더스', 'Super Smash Bros.', '大乱闘スマッシュブラザーズ', '任天堂明星大乱斗'),
  };
  return gameVideos.map(video => ({ ...video, title: names[video.id] ?? video.title, category: categories[video.category] ?? video.category }));
}
