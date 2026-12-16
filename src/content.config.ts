import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { readFile } from 'node:fs/promises';

const files = glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' });

const blog = defineCollection({
	loader: {
		...files,
		load(context) {
			return files.load({
				...context,
				async parseData(entry) {
					const match = /^(design|engineering|dev|guide|journal)-(\d{13})$/.exec(entry.id);
					if (!match || !entry.filePath || entry.data.title) return context.parseData(entry);
					const source = (await readFile(entry.filePath, 'utf8')).trim();
					const [heading, ...lines] = source.split(/\r?\n/);
					const title = heading.replace(/^#\s+/, '').trim() || entry.id;
					const description = lines.join(' ').replace(/\s+/g, ' ').trim().slice(0, 150) || title;
					return context.parseData({
						...entry,
						data: { title, description, pubDate: new Date(Number(match[2])), category: match[1], quickPost: true },
					});
				},
			});
		},
	},
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			category: z.enum(['design', 'engineering', 'dev', 'guide', 'journal']).optional(),
			quickPost: z.boolean().optional(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			portfolio: z.object({
				build: z.string().regex(/^[a-z0-9-]+$/).optional(),
				poster: image(),
				category: z.string(),
			}).optional(),
			youtubeId: z.string().regex(/^[A-Za-z0-9_-]{11}$/).optional(),
		}),
});

export const collections = { blog };
