import type { MetadataRoute } from 'next'
import { SITE_URL, PAGES_PUBLIQUES } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES_PUBLIQUES.map((chemin) => ({
    url: chemin === '/' ? SITE_URL : `${SITE_URL}${chemin}`,
  }))
}
