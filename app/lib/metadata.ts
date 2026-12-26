import type { Metadata } from 'next';

/**
 * Page metadata with its own link preview. Next merges `openGraph` and
 * `twitter` shallowly, so a page that sets only `title` shares with the home
 * page's title, text and URL.
 */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = `${title} | Margadeshaka`;
  const image = '/images/og-margadeshaka.png';
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Margadeshaka',
      title: shareTitle,
      description,
      url: path,
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [image] },
  };
}
