import { getCollection } from 'astro:content';
import { groups, imageFor, projectFor, projects, repoFor, videoFor } from './portfolio';
import { gameFor, playPath, webGames } from './web-games';
import { pagePath, strings, type Locale } from './locale';
import { demoCopy } from './demo-translations';

type WorkEntry = {
  slug: string;
  category: 'commercial' | 'demo' | 'personal';
  title: string;
  group: keyof typeof groups;
  type: string;
  addedAt: string;
  summary: string;
  role?: string;
  stack: string[];
  cover: string;
  href: string;
  repo?: string;
  video?: string;
};

const portfolioEntries = (locale: Locale): WorkEntry[] => projects.map(project => projectFor(project, locale)).map(project => ({
  slug: project.slug,
  category: project.commercial ? 'commercial' : 'personal',
  title: project.title,
  group: project.group,
  type: project.type,
  addedAt: project.addedAt,
  summary: project.summary,
  role: project.role,
  stack: project.stack,
  cover: imageFor(project),
  href: pagePath('/work/' + project.slug + '/', locale),
  repo: repoFor(project),
  video: videoFor(project) ?? undefined,
}));

const arcadeEntries = (locale: Locale): WorkEntry[] => webGames
  .filter(game => !projects.some(entry => entry.slug === game.slug))
  .map(game => gameFor(game, locale))
  .map(game => ({
    slug: game.slug,
    category: 'personal',
    title: game.title,
    group: game.slug === 'ggmrestaurant' ? 'system' : 'game',
    type: game.genre,
    addedAt: game.addedAt,
    summary: game.description,
    stack: ['Unity'],
    cover: game.cover,
    href: pagePath(playPath(game), locale),
    video: game.video,
  }));

export const newestFirst = <T extends { addedAt: string }>(a: T, b: T) => b.addedAt.localeCompare(a.addedAt);

export async function getWorkEntries(locale: Locale = 'ko') {
  const t = strings(locale);
  const posts = await getCollection('blog');
  const portfolioPosts: WorkEntry[] = posts.flatMap(({ id, data }) => {
    const copy = demoCopy(id, locale);
    return data.portfolio ? [{
      slug: id,
      category: 'demo',
      title: copy?.title ?? data.title,
      group: 'system',
      type: t(data.portfolio.category, 'EPID Games portfolio', 'EPID Games向けポートフォリオ', 'EPID Games 作品集'),
      addedAt: data.pubDate.toISOString(),
      summary: copy?.description ?? data.description,
      stack: ['Unity', 'Spine', 'WebGL'],
      cover: data.portfolio.poster.src,
      href: pagePath('/blog/' + id + '/', locale),
    }] : [];
  });

  return [...portfolioEntries(locale), ...arcadeEntries(locale), ...portfolioPosts].sort(newestFirst);
}

export function groupsFor(locale: Locale) {
  const t = strings(locale);
  return {
    game: t('게임', 'Games', 'ゲーム', '游戏'),
    system: t('시스템', 'Systems', 'システム', '系统'),
    hardware: t('하드웨어', 'Hardware', 'ハードウェア', '硬件'),
  };
}
