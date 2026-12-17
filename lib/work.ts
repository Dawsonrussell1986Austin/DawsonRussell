export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  year: number;
  role: string;
  heroVideo: string;
  poster: string;
  posterTime?: number;
  excerpt: string;
  /** Mux playback ID — if set, used in the work grid instead of heroVideo. */
  muxPlaybackId?: string;
  /** If true, the grid card autoplays muted/looped instead of waiting for hover. */
  autoplay?: boolean;
  /** If true, the case study page shows a "Coming soon / In Production" state. */
  inProduction?: boolean;
  /** Short tag shown on the grid card (e.g. "Spec Ad — Coming Soon"). */
  badge?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'rego-brix',
    posterTime: 5,
    title: 'Live on it with Rego-Brix.',
    client: 'Boxabl',
    year: 2026,
    role: 'Creative Direction, Script, AI Video Production',
    heroVideo: '',
    poster: '',
    muxPlaybackId: 'TjJbteW7FaZxxNF8mDdCOBuX1gBIER1La6WuDqViyZ8',
    autoplay: true,
    excerpt:
      "A product-launch brand film for a fictional Boxabl moon division — Rego-Brix habitats, lunar ovens, and a round of golf on the surface.",
  },
  {
    slug: 'ufo',
    posterTime: 1,
    title: 'UFO',
    client: 'Boxabl',
    year: 2026,
    role: 'Creative Direction, Script, AI Video Production',
    heroVideo: '',
    poster: '',
    muxPlaybackId: 'leFe7nnnGnqlIFdAhqVLB02kIyXfZR01mimUnEw7kResU',
    autoplay: true,
    excerpt:
      'Unfolding Houses on the Moon — a tongue-in-cheek launch film for Boxabl.',
  },
  {
    slug: 'soccer-com',
    posterTime: 12,
    title: 'World Cup Soccer Ad',
    client: 'Spec project',
    year: 2026,
    role: 'Creative Direction, AI Video Production',
    heroVideo: '',
    poster: '',
    muxPlaybackId: 'A00areZUtRW018xc9Su5kBPVqpDnrSddglJwFsepAB4MQ',
    autoplay: true,
    excerpt:
      'A spec brand spot built around the World Cup — gear, culture, obsession.',
  },
  {
    slug: 'housing-market',
    posterTime: 3,
    title: 'The Housing Market is F*****',
    client: 'Boxabl',
    year: 2025,
    role: 'Creative Direction, Script, AI Video Production',
    heroVideo: '',
    poster: '',
    muxPlaybackId: 'XQWSNlmZCcmYx8sfdp9t3vVdhScJoyVHER8T36h6sQk',
    autoplay: true,
    excerpt:
      'A blunt cultural read on the housing crisis — and the case for Boxabl as the answer.',
  },
  {
    slug: 'whataburger',
    posterTime: 8,
    title: 'After A Rough Night',
    client: 'Whataburger',
    year: 2026,
    role: 'Creative Direction, Script, AI Video Production',
    heroVideo: '',
    poster: '',
    muxPlaybackId: 'K01uJTdNMktOPtx9B01S4iN3i02sn8yDlrchHMCHZTsMd00',
    autoplay: true,
    badge: 'Spec Ad',
    excerpt:
      'The Statue of Liberty walks into Whataburger after a rough night.',
  },
  {
    slug: 'the-herd',
    title: '#47291',
    client: '44 Farms',
    year: 2026,
    role: 'Creative Direction, Script, AI Video Production',
    heroVideo: '',
    poster: '',
    muxPlaybackId: 'UKMvYOYeiHH7b86CMUAMxJ9wcM7FLSjBvy5Ccx28CVM',
    autoplay: true,
    inProduction: true,
    badge: 'Spec Ad — Coming Soon',
    excerpt:
      'A Netflix-doc style interview. Except the subject is a cow. She made the cut, and she knows it.',
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  if (idx === -1) return null;
  return caseStudies[(idx + 1) % caseStudies.length];
}

// Use the same frame in the film archive and the full-size player.
export function filmPoster(film: CaseStudy, width = 1280) {
  if (film.poster || !film.muxPlaybackId || film.inProduction) return film.poster;
  return `https://image.mux.com/${film.muxPlaybackId}/thumbnail.webp?time=${film.posterTime ?? 3}&width=${width}`;
}
