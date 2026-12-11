import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const siteTitle = 'Vue Learn';
export const siteDescription = 'Lộ trình học Vue 3 bằng tiếng Việt, từ ứng dụng đầu tiên đến production.';

export function baseOptions(): BaseLayoutProps {
  return { nav: { title: siteTitle, url: '/docs' } };
}
