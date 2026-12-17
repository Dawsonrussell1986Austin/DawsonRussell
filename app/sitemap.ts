import type { MetadataRoute } from 'next';
import { notes } from '@/lib/notes';
import { caseStudies } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.dawsonrussell.com';
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/about`, changeFrequency: 'monthly', priority: 0.8 },
    ...['studio','notes','privacy',...notes.map(n=>'notes/'+n.slug)].map(path=>({url: `${base}/${path}`})),
    ...caseStudies.map((c) => ({
      url: `${base}/work/${c.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
