import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { isTemplatePost } from '../data/blog';

export async function GET(context) {
	const posts = await getCollection('blog');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.filter((post) => !isTemplatePost(post)).map((post) => ({
			...post.data,
			link: `/blog/${post.id}/`,
		})),
	});
}
