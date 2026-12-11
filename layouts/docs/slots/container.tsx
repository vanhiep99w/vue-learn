'use client';

import { cn } from '../../../lib/cn';
import type { CSSProperties, ComponentProps } from 'react';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';

export function Container(props: ComponentProps<'div'>) {
  const { slots } = useDocsLayout();
  const { collapsed } = slots.sidebar.useSidebar();

  return (
    <div
      id="nd-docs-layout"
      data-sidebar-collapsed={collapsed}
      {...props}
      style={
        {
          // The middle column takes all space not used by the sidebar and TOC.
          gridTemplate: `"sidebar header toc"
"sidebar toc-popover toc"
"sidebar tabs toc"
"sidebar main toc" 1fr / var(--fd-sidebar-col) minmax(0, 1fr) var(--fd-toc-width)`,
          '--fd-docs-row-1': 'var(--fd-banner-height, 0px)',
          '--fd-docs-row-2': 'calc(var(--fd-docs-row-1) + var(--fd-header-height))',
          '--fd-docs-row-3': 'calc(var(--fd-docs-row-2) + var(--fd-toc-popover-height))',
          '--fd-sidebar-col': collapsed ? '0px' : 'var(--fd-sidebar-width)',
          ...props.style,
        } as CSSProperties
      }
      className={cn(
        'grid w-full overflow-x-clip min-h-(--fd-docs-height) [--fd-docs-height:100dvh] [--fd-header-height:0px] [--fd-toc-popover-height:0px] [--fd-sidebar-width:0px] [--fd-toc-width:0px] transition-[--fd-sidebar-col]',
        props.className,
      )}
    >
      {props.children}
    </div>
  );
}
