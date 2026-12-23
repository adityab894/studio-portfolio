import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import { pageFor, summary, siteName } from '@/lib/portfolio.mjs';
import StudioShell from './StudioShell';

export async function metadataFor(path) {
  const h = await headers();
  const origin = (h.get('x-forwarded-proto') || 'http') + '://' + h.get('host');
  const url = new URL(path, origin);
  const page = pageFor(url);
  const title = page.title + ' | ' + siteName;
  return {
    title: page.title, description: page.description || summary,
    alternates: { canonical: url.href },
    robots: page.noindex ? { index: false, follow: false } : undefined,
    openGraph: { type: 'website', title, description: page.description || summary, url: url.href,
      images: [new URL(page.image || '/assets/salon.webp', origin).href] },
    twitter: { card: 'summary_large_image' },
  };
}

export default function PortfolioPage({ path, query = {} }) {
  const url = new URL(path, 'https://studio.local');
  for (const [key, values] of Object.entries(query)) {
    for (const value of [].concat(values)) url.searchParams.append(key, value);
  }
  const page = pageFor(url);
  if (page.status === 404) notFound();
  const styled = ['catalog','intake','owner'].includes(page.category);
  return <StudioShell path={path}>
    {styled && <link rel="stylesheet" href={'/ui/' + page.category + '.css'} />}
    <main id="content" dangerouslySetInnerHTML={{ __html: page.body }} />
  </StudioShell>;
}
