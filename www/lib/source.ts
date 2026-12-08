import { loader } from 'fumadocs-core/source'
import type { InferPageType } from 'fumadocs-core/source'
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons'
import { defineDocs } from 'fumadocs-mdx/macro'

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    lastModified: true,
  },
})

export const source = loader({
  baseUrl: '/docs',
  plugins: [lucideIconsPlugin()],
  source: docs.toFumadocsSource(),
})

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'image.webp']

  return {
    segments,
    url: `/og/docs/${segments.join('/')}`,
  }
}

/**
 * `getPageImage` URLs end with `image.webp`
 *  strip that for `source.getPage` to work
 */
export function pageSlugFromOgDocsPath(
  slug: string[] | undefined,
): string[] | undefined {
  if (!slug?.length) {
    return slug
  }
  if (slug.at(-1) !== 'image.webp') {
    return slug
  }
  const rest = slug.slice(0, -1)
  return rest.length ? rest : undefined
}
