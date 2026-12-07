const astroSamples: Record<string, string> = {
  'first-post': 'First post', 'second-post': 'Second post', 'third-post': 'Third post',
  'markdown-style-guide': 'Markdown Style Guide', 'using-mdx': 'Using MDX',
};
export const isTemplatePost = (post: { id: string; data: { title: string } }) => astroSamples[post.id] === post.data.title;
