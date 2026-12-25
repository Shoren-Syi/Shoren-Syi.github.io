import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: { site?: URL }) {
  const posts = (
    await getCollection('posts', ({ data }) => data.lang === 'zh' && !data.draft)
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: SITE.title.zh,
    description: SITE.description.zh,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.abstract,
      link: `/posts/${post.data.routeSlug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
