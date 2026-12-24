import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blog-posts';
import { tributes } from '@/data/tributes';
import { districts } from '@/data/districts';

const BASE_URL = 'https://hungergamessimulators.com';
const UPDATED = '2026-12-24';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '', '/simulator', '/play', '/last-cannon', '/10th-hunger-games',
    '/74th-hunger-games', '/75th-hunger-games', '/50th-hunger-games',
    '/fight', '/odds', '/quiz', '/personality-quiz', '/leaderboard',
    '/tributes', '/districts', '/blog', '/simulation-lab', '/arena-builder',
    '/custom-tributes', '/best-hunger-games-simulators', '/about', '/contact',
  ];
  return [
    ...staticPaths.map((p) => ({ url: `${BASE_URL}${p}`, lastModified: UPDATED })),
    ...districts.map((d) => ({ url: `${BASE_URL}/districts/${d.id}`, lastModified: UPDATED })),
    ...tributes.map((t) => ({ url: `${BASE_URL}/tributes/${t.id}`, lastModified: UPDATED })),
    ...blogPosts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt,
    })),
  ];
}
