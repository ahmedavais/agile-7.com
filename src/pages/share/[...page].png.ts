import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderShareCard, shareCardOf, SITE_CARD, type ShareCard } from '../../lib/share-card';

interface Props {
  card: ShareCard;
}

export const getStaticPaths = (async () => {
  const posts = await getCollection('writing');
  const stories = await getCollection('work');
  return [
    ...posts.map((post) => ({ params: { page: `writing/${post.id}` }, props: { card: shareCardOf('writing', post.data) } })),
    ...stories.map((story) => ({ params: { page: `work/${story.id}` }, props: { card: shareCardOf('work', story.data) } })),
    { params: { page: 'site' }, props: { card: SITE_CARD } },
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(await renderShareCard(props.card), { headers: { 'Content-Type': 'image/png' } });
