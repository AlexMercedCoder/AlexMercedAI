import type { Metadata } from 'next';
import Link from 'next/link';
import WebMCP from '../WebMCP';
import { kbManifest } from '../_data/kb-manifest';
import { SiteHeader } from '../_components/SiteHeader';
import { NewsletterBand, SiteFooter } from '../_components/SiteFooter';
import { essays } from './_content';

const BASE = 'https://alexmercedai.com';

export const metadata: Metadata = {
  title: 'Essays',
  description: 'Long-form essays by Alex Merced on AI, data infrastructure, music, and the costs a buildout leaves behind.',
  keywords: ['AI essays', 'Alex Merced essays', 'AI and water', 'AI music ethics', 'data center sustainability'],
  alternates: { canonical: '/essays' },
  openGraph: {
    title: 'Essays | Alex Merced AI',
    description: 'Long-form essays by Alex Merced on AI, data infrastructure, music, and the costs a buildout leaves behind.',
    url: `${BASE}/essays`,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Essays by Alex Merced' }],
  },
};

function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 250));
}

export default function EssayIndex() {
  return (
    <main>
      <WebMCP knowledgeBase={kbManifest} />
      <SiteHeader />

      <section className="shell essay-hero">
        <p className="section-kicker">ESSAYS / LONG FORM</p>
        <h1>Essays</h1>
        <p className="essay-hero-copy">
          Longer pieces on the parts of AI that the launch posts skip: the resources a buildout consumes, the
          numbers people quote about it, who gets to call themselves a musician when a model makes the sound, and
          what the evidence actually supports. Every claim is set against its scope, its place, and its date.
        </p>
      </section>

      <section className="shell">
        <ul className="essay-list">
          {essays.map((entry) => (
            <li className="essay-item" key={entry.slug}>
              <div className="essay-item-meta">
                <time dateTime={entry.published}>
                  {new Date(`${entry.published}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}
                </time>
                <span>{readingMinutes(entry.wordCount)} min read</span>
              </div>
              <div>
                <h2><Link href={`/essays/${entry.slug}`}>{entry.title}</Link></h2>
                <p>{entry.standfirst}</p>
                <Link className="essay-item-link" href={`/essays/${entry.slug}`}>Read the essay ↗</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <NewsletterBand />
      <SiteFooter />
    </main>
  );
}
