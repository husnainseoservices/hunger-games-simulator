import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import BlogContent from './BlogContent';

export const metadata: Metadata = pageMetadata("Blog & Guides \u2014 Hunger Games Strategy & Analysis", "Hunger Games guides, tribute analysis, strategy breakdowns, and arena recaps. Deep dives into Katniss, the Careers, the Quarter Quell, and more.", "/blog");

export default function Page() {
  return <BlogContent />;
}
