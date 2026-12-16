import { getCollection, type CollectionEntry } from 'astro:content';
import { isTemplatePost } from './blog';
import { getWorkEntries } from './work';
import { pagePath, type Locale } from './locale';

export async function getFeed(locale: Locale, posts?: CollectionEntry<'blog'>[]) {
  posts ??= await getCollection('blog');
  const articles = posts.filter(post => !isTemplatePost(post) && !post.data.portfolio).map(post => ({
    category: post.data.category ?? 'dev',
    title: post.data.title,
    cover: post.data.heroImage?.src,
    date: post.data.pubDate,
    description: post.data.description,
    href: pagePath('/blog/' + post.id + '/', locale),
  }));
  return [...articles, ...(await getWorkEntries(locale)).map(project => ({
    category: project.category,
    title: project.title,
    cover: project.cover,
    date: new Date(project.addedAt),
    description: project.summary,
    href: project.href,
  }))].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}
