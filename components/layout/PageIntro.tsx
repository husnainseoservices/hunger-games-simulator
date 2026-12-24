import type { ReactNode } from 'react';
import { colors, fonts, radii, sx } from '@/lib/theme';
import { CtaRow } from '@/components/ui/Buttons';
import Faq, { type FaqItem } from '@/components/ui/Faq';
import Card from '@/components/ui/Card';
import { toolSchema, breadcrumbSchema } from '@/lib/seo';

export type { FaqItem };
export interface StepItem { icon: string; title: string; text: string }

interface PageIntroProps {
  kicker: string;
  title: string;
  paragraphs: string[];
  steps?: StepItem[];
  stepsTitle?: string;
  faqs?: FaqItem[];
  cta?: { href: string; label: string }[];
  /** The working tool. Rendered immediately under the compact header,
   *  above the fold — editorial prose, steps and FAQs go below it. */
  children?: ReactNode;
  /** Landing pages: keep the play CTA in the header, above the fold. */
  ctaInHeader?: boolean;
  /** Route path for WebApplication + Breadcrumb schema. */
  path?: string;
}

/** Tool-page layout: compact header (kicker, H1, one lead paragraph), then the
 *  working tool, then the editorial block (remaining prose, how-to steps,
 *  FAQs, CTAs) so interactive pages carry indexable content without burying
 *  the tool below it. Composed from shared primitives — see `@/components/ui`. */
export default function PageIntro({ kicker, title, paragraphs, steps, stepsTitle, faqs, cta, children, ctaInHeader, path }: PageIntroProps) {
  const [lead, ...rest] = paragraphs;
  return (
    <>
      {path && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema(title, paragraphs[0] || title, path)) }} />}
      {path && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: 'Home', path: '/' }, { name: title, path }])) }} />}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1rem 0.5rem' }}>
        <p style={{ ...sx.kicker, margin: '0 0 0.75rem' }}>{kicker}</p>
        <h1 style={{ ...sx.h1, fontSize: 'clamp(1.6rem,4vw,2.4rem)', margin: '0 0 1rem' }}>{title}</h1>
        {lead && (
          <div style={sx.bodyText}>
            <p style={{ marginBottom: '0.5rem' }}>{lead}</p>
          </div>
        )}
        {ctaInHeader && cta && <CtaRow items={cta.map((c, i) => ({ ...c, primary: i === 0 }))} />}
      </div>
      {children}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '1.5rem 1rem 2.5rem' }}>
        {rest.length > 0 && (
          <div style={{ ...sx.bodyText, maxWidth: '820px' }}>
            {rest.map((p, i) => <p key={i} style={{ marginBottom: '1.1rem' }}>{p}</p>)}
          </div>
        )}
        {steps && steps.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <h2 style={{ ...sx.h2, fontSize: 'clamp(1.2rem,3vw,1.6rem)', margin: '0 0 1.25rem', fontWeight: 900 }}>
              {stepsTitle || 'How It Works'}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '0.875rem' }}>
              {steps.map((s, i) => (
                <Card key={i} style={{ padding: '1.1rem', borderRadius: radii.xl }}>
                  <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{s.icon}</div>
                  <h3 style={{ fontSize: '0.9rem', fontFamily: fonts.heading, fontWeight: 700, color: colors.textPrimary, margin: '0 0 0.4rem' }}>{s.title}</h3>
                  <p style={{ fontSize: '0.78rem', color: colors.textSecondary, lineHeight: 1.7, margin: 0 }}>{s.text}</p>
                </Card>
              ))}
            </div>
          </div>
        )}
        {faqs && faqs.length > 0 && <Faq items={faqs} />}
        {!ctaInHeader && cta && <CtaRow items={cta.map((c, i) => ({ ...c, primary: i === 0 }))} />}
      </div>
    </>
  );
}
