import type { Metadata } from 'next';
import Lobby from '@/components/Lobby';
import JsonLd from '@/components/JsonLd';
import { GAMES } from '@/lib/games';
import { pageMetadata } from '@/lib/seo';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site';

const HOME_TITLE = `${SITE_NAME} – ${SITE_TAGLINE}`;

// `absolute` keeps the layout's "· Verdant" template off the home title, which already starts with the name.
export const metadata: Metadata = { ...pageMetadata('/', HOME_TITLE, SITE_DESCRIPTION), title: { absolute: HOME_TITLE } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION, inLanguage: 'en' },
    {
      '@type': 'ItemList',
      name: `${SITE_NAME} games`,
      itemListElement: GAMES.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.name, url: `${SITE_URL}${g.href}` })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Lobby />
    </>
  );
}
