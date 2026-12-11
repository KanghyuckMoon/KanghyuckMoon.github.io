const itch = 'https://moonkanghyuck.itch.io/';
const builds = '/web-builds/';

type WebGame = {
  slug: string;
  addedAt: string;
  title: string;
  genre: string;
  description: string;
  controls: string;
  cover: string;
  source: string;
  sourceLabel: string;
  build?: string;
  video?: string;
};

export const webGames: WebGame[] = [
  {
    slug: 'galaga82',
    addedAt: '2021-06-24',
    title: 'Galaga82',
    genre: '2D 슈팅',
    description: '여러 대의 기체를 한꺼번에 조종하는 슈팅 게임.',
    controls: '게임 화면에서 모드와 스테이지를 선택하세요.',
    cover: 'https://i.ytimg.com/vi/nYu1aA5PYQE/mqdefault.jpg',
    build: builds + 'galaga82/index.html',
    source: 'https://github.com/KanghyuckMoon/Galaga82project',
    sourceLabel: 'GitHub에서 열기',
    video: 'https://www.youtube.com/watch?v=nYu1aA5PYQE',
  },
  {
    slug: 'diceportal',
    addedAt: '2022-07-16',
    title: 'DicePortal',
    genre: '퍼즐',
    description: '주사위를 움직이고 돌려서 포털을 통과한 총알이 깃발에 닿도록 만드는 게임잼 퍼즐.',
    controls: 'WASD로 이동, R로 회전 모드 전환, A·D로 회전, Space로 발사, Backspace로 초기화',
    cover: 'https://img.itch.zone/aW1nLzk1NDI3MjIucG5n/508x254%23b/Y92cPE.png',
    source: itch + 'diceportal',
    sourceLabel: 'itch.io에서 플레이',
    video: 'https://www.youtube.com/watch?v=QSX9bwubA2w',
  },
  {
    slug: 'bouncy-gum',
    addedAt: '2022-08-21',
    title: 'Bouncy Gum',
    genre: '플랫포머',
    description: '껌을 밟은 공을 움직여 마법의 얼음을 찾아가는 게임잼 플랫포머.',
    controls: '좌우 방향키로 이동, 화면 오른쪽 위 버튼으로 체크포인트에서 다시 시작',
    cover: 'https://img.itch.zone/aW1nLzYyMDA2MjkucG5n/508x254%23b/vL3MyL.png',
    build: builds + 'bouncy-gum/index.html',
    source: itch + 'bouncy-gum',
    sourceLabel: 'itch.io에서 열기',
  },
  {
    slug: 'ggmrestaurant',
    addedAt: '2021-12-15',
    title: '경기게임마이스터고 급식표',
    genre: '웹 앱',
    description: 'Unity에서 REST API를 사용해 학교 급식표를 조회하는 프로젝트.',
    controls: '화면의 메뉴를 클릭해 급식표를 확인하세요.',
    cover: 'https://img.itch.zone/aW1nLzc2MjU3MzIucG5n/508x254%23b/rKTIdx.png',
    build: builds + 'ggmrestaurant/index.html',
    source: itch + 'ggmrestaurant',
    sourceLabel: 'itch.io에서 열기',
  },
];

export const playPath = (game: typeof webGames[number]) => '/play/' + game.slug + '/';
import { strings, type Locale } from './locale';
import { projectCopy } from './project-translations';


export function gameFor(game: WebGame, locale: Locale) {
  const copy = projectCopy(game.slug, locale);
  if (!copy) return game;
  const t = strings(locale);
  return {
    ...game, title: copy.title, description: copy.summary, controls: copy.controls ?? game.controls,
    genre: copy.type.replace(/^[^·]+ · /, ''),
    sourceLabel: game.slug === 'galaga82' ? t('GitHub에서 열기', 'Open on GitHub', 'GitHubで開く', '在 GitHub 上打开')
      : t('itch.io에서 열기', 'Open on itch.io', 'itch.ioで開く', '在 itch.io 上打开'),
  };
}
