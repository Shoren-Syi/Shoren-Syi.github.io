import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../../data/site';

export async function GET(context: { site?: URL }) {
  const posts = (
    await getCollection('posts', ({ data }) => data.lang === 'en' && !data.draft)
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: SITE.title.en,
    description: SITE.description.en,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.abstract,
      link: `/en/posts/${post.data.routeSlug}/`,
    })),
    customData: '<language>en</language>',
  });
}
