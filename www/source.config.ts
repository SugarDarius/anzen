import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins'
import { defineConfig } from 'fumadocs-mdx/config'

import { shikiTokenClassTransformer } from './lib/shiki'

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      engine: 'oniguruma',
      includeExplanation: 'scopeName',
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
