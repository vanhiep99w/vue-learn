import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import { Container } from '@/layouts/docs/slots/container';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      {...baseOptions()}
      tree={source.getPageTree()}
      slots={{ container: Container }}
      containerProps={{ className: 'px-0' }}
    >
      {children}
    </DocsLayout>
  );
}
