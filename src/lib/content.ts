// Gom nhóm dữ liệu + sinh mục lục (TOC) – dùng chung cho sidebar và các section,
// để anchor trong mục lục luôn khớp với id trong nội dung.
import { achievements } from '../data/achievements';
import { publications } from '../data/publications';

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const groupBy = <T, K>(items: T[], key: (item: T) => K) => {
  const map = new Map<K, T[]>();
  for (const item of items) map.set(key(item), [...(map.get(key(item)) ?? []), item]);
  return [...map];
};

export const achievementsByYear = groupBy(
  [...achievements].sort((a, b) => b.date.localeCompare(a.date)),
  (a) => a.date.slice(0, 4),
);

export const sortedPublications = [...publications].sort((a, b) => b.year - a.year);
export const publicationsByYear = groupBy(sortedPublications, (p) => p.year);

export const achievementYearId = (year: string) => `achievements-${year}`;
export const publicationId = (short: string) => `pub-${slug(short)}`;

export interface TocItem {
  id: string;
  label: string;
  children?: TocItem[];
}

export const toc: TocItem[] = [
  { id: 'about', label: 'About' },
  {
    id: 'achievements',
    label: 'Achievements',
    children: achievementsByYear.map(([year]) => ({ id: achievementYearId(year), label: year })),
  },
  {
    id: 'publications',
    label: 'Publications',
    children: sortedPublications.map((p) => ({ id: publicationId(p.short), label: p.short })),
  },
];
