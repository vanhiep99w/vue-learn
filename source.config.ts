import { defineConfig, defineDocs, frontmatterSchema } from 'fumadocs-mdx/config';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { remarkD2 } from '@vanhiep99w/docs-kit/d2';
import { z } from 'zod';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: { schema: frontmatterSchema.extend({ d2Layout: z.enum(['elk', 'dagre', 'tala']).optional() }) },
});

export default defineConfig({
  mdxOptions: { remarkPlugins: [remarkD2, remarkMdxMermaid] },
});
