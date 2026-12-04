import { MetadataRoute } from 'next';
import { LANGS, localePath } from '@/lib/i18n';

/* Cada página pública sale dos veces: en español (sin prefijo) y en inglés (/en),
   y cada entrada declara su par en el otro idioma. */
const PAGES: { path: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/agenda', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/turbi', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/apps', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/politicas', changeFrequency: 'yearly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.turbobrandcol.com';
  const now = new Date();
  const abs = (path: string) => `${baseUrl}${path === '/' ? '' : path}`;

  return LANGS.flatMap((lang) =>
    PAGES.map((page) => ({
      url: abs(localePath(page.path, lang)),
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: {
          es: abs(localePath(page.path, 'es')),
          en: abs(localePath(page.path, 'en')),
        },
      },
    })),
  );
}
