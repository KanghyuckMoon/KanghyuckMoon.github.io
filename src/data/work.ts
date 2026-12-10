import { getCollection } from 'astro:content';
import { groups, imageFor, projects, repoFor, videoFor } from './portfolio';
import { playPath, webGames } from './web-games';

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

const portfolioEntries: WorkEntry[] = projects.map(project => ({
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
  href: '/work/' + project.slug + '/',
  repo: repoFor(project),
  video: videoFor(project) ?? undefined,
}));

const arcadeEntries: WorkEntry[] = webGames
  .filter(game => !portfolioEntries.some(entry => entry.slug === game.slug))
  .map(game => ({
    slug: game.slug,
    category: 'personal',
    title: game.title,
    group: game.genre === '웹 앱' ? 'system' : 'game',
    type: game.genre,
    addedAt: game.addedAt,
    summary: game.description,
    stack: ['Unity'],
    cover: game.cover,
    href: playPath(game),
    video: game.video,
  }));

export const newestFirst = <T extends { addedAt: string }>(a: T, b: T) => b.addedAt.localeCompare(a.addedAt);

export async function getWorkEntries() {
  const posts = await getCollection('blog');
  const portfolioPosts: WorkEntry[] = posts.flatMap(({ id, data }) => data.portfolio ? [{
    slug: id,
    category: 'demo',
    title: data.title,
    group: 'system',
    type: data.portfolio.category,
    addedAt: data.pubDate.toISOString(),
    summary: data.description,
    stack: ['Unity', 'Spine', 'WebGL'],
    cover: data.portfolio.poster.src,
    href: '/blog/' + id + '/',
  }] : []);

  return [...portfolioEntries, ...arcadeEntries, ...portfolioPosts].sort(newestFirst);
}
