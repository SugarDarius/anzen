import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins'
import { defineConfig } from 'fumadocs-mdx/config'

import { shikiTokenClassTransformer } from './lib/shiki'

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        dark: 'vesper',
        light: 'github-light',
      },
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        shikiTokenClassTransformer(),
      ],
    },
  },
})
