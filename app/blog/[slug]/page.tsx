import type { Metadata } from 'next';
import { blogPosts, getPostBySlug } from '@/data/blog-posts';
import PostContent from './PostContent';

export function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: post.seo.metaTitle,
    description: post.seo.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.seo.metaTitle,
      description: post.seo.metaDescription,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author],
      images: [{ url: post.featuredImage, width: 1200, height: 630, alt: post.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: post.seo.metaTitle, description: post.seo.metaDescription, images: [post.featuredImage] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  const articleSchema = post ? {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    mainEntityOfPage: `https://hungergamessimulators.com/blog/${post.slug}`,
    author: { '@type': 'Organization', name: 'Hunger Games Simulator', url: 'https://hungergamessimulators.com/about' },
    publisher: { '@type': 'Organization', name: 'Hunger Games Simulator', logo: { '@type': 'ImageObject', url: 'https://hungergamessimulators.com/og-image.jpg' } },
    image: {
      '@type': 'ImageObject',
      url: `https://hungergamessimulators.com${post.featuredImage}`,
      width: 1200,
      height: 630,
      caption: post.imageAlt,
    },
  } : null;

  const breadcrumbSchema = post ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hungergamessimulators.com/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://hungergamessimulators.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://hungergamessimulators.com/blog/${post.slug}` },
    ],
  } : null;

  return (
    <>
      {articleSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />}
      {breadcrumbSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />}
      <PostContent params={params} />
    </>
  );
}
