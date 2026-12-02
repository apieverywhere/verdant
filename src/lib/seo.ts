/** Metadata and schema.org data shared by the game pages, so every game is described the same way. */
import type { Metadata } from 'next';
import type { Game } from './games';
import { OG_SIZE } from './ogImage';
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';

/**
 * Title, description, canonical and the matching link-preview tags for one page. Next merges metadata shallowly, so a
 * page that sets `openGraph` replaces the layout's whole block; this builds it complete.
 *
 * A route with its own `opengraph-image.tsx` (home, games) gets that image from Next. Pass `siteImage` on routes
 * without one: their own `openGraph` hides the inherited image, so they point at the home page's image instead.
 */
export function pageMetadata(path: string, title: string, description: string, { siteImage = false } = {}): Metadata {
  // Even `images: undefined` stops Next from adding the route's file image, so the key is only set when needed.
  const image = siteImage ? { images: [{ url: '/opengraph-image', ...OG_SIZE, alt: `${SITE_NAME}: ${SITE_TAGLINE}` }] } : {};
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', url: path, title, description, ...image },
    twitter: { card: 'summary_large_image', title, description, ...image },
  };
}

/** `<head>` metadata for a game page. */
export function gameMetadata(game: Game): Metadata {
  return pageMetadata(game.href, `${game.name} – ${game.kind}`, game.description);
}

/** schema.org `VideoGame` for a game page. */
export function gameJsonLd(game: Game) {
  const url = `${SITE_URL}${game.href}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.name,
    alternateName: `${game.name}: ${game.scene}`,
    description: game.description,
    url,
    image: `${url}/opengraph-image`,
    genre: game.genre,
    gamePlatform: 'Web browser',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    playMode: ['SinglePlayer', 'MultiPlayer'],
    numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2 },
    isAccessibleForFree: true,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
  };
}
