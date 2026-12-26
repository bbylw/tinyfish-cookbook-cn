import { site } from '../data/content';

export const nav = [
  { label: '食谱', href: '/recipes/' },
  { label: '手册', href: '/handbook/' },
  { label: '合集', href: '/collections/' },
];

export const externalNav = [
  { label: 'GitHub', href: site.github },
  { label: 'Discord', href: site.discord },
];

export function formatCount(n: number) {
  return String(n).padStart(2, '0');
}

export function recipeHref(path: string) {
  return `${site.github}/tree/main/${path.split('/').map(encodeURIComponent).join('/')}`;
}