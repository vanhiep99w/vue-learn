'use client';

import type { ComponentProps } from 'react';
import { useDocsPage } from 'fumadocs-ui/layouts/docs/page';
import { cn } from '../../../../lib/cn';

export function Container(props: ComponentProps<'article'>) {
  const { full } = useDocsPage();

  return (
    <main className="grid min-w-0 [grid-area:main]" data-layout-main="">
      <article
        data-layout-content=""
        data-full={full}
        {...props}
        id="nd-page"
        className={cn(
          'flex flex-col min-w-0 w-full max-w-none px-4 py-6 gap-4 md:px-6 md:pt-8 xl:pt-12',
          'md:in-data-[sidebar-collapsed=true]:pt-16',
          props.className,
        )}
      >
        {props.children}
      </article>
    </main>
  );
}
