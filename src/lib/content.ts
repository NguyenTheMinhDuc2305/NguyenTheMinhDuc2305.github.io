// Gom nhóm dữ liệu + sinh mục lục (TOC) – dùng chung cho sidebar và các section,
// để anchor trong mục lục luôn khớp với id trong nội dung.
// Mục `draft: true` bị loại ở đây, nên không bao giờ lên trang hay mục lục.
import { achievements } from '../data/achievements';
import { publications } from '../data/publications';
import { projects as allProjects } from '../data/projects';
import { workExperience, researchExperience, type Experience } from '../data/experience';

export const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const published = <T extends { draft?: boolean }>(items: T[]) => items.filter((item) => !item.draft);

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
export const achievementId = (title: string, date: string) => `award-${slug(title)}-${date}`;
export const publicationId = (short: string) => `pub-${slug(short)}`;

export const sortExperience = (items: Experience[]) =>
  [...items].sort((a, b) => (b.end ?? '9999').localeCompare(a.end ?? '9999') || b.start.localeCompare(a.start));

export const sortedWork = sortExperience(published(workExperience));
export const sortedResearch = sortExperience(published(researchExperience));
export const experienceId = (prefix: string, e: Experience) => `${prefix}-${slug(e.short ?? e.org)}-${e.start}`;

export const projects = published(allProjects);
export const projectId = (name: string) => `project-${slug(name)}`;

export interface TocItem {
  id: string;
  label: string;
  /** Nhãn ngắn dùng trên mobile */
  shortLabel?: string;
  children?: TocItem[];
}

/** Các chương theo thứ tự cố định; chương không có nội dung thì bị bỏ khỏi trang và mục lục. */
export const chapters = {
  // Luôn hiện; khi chưa có mục nào (hoặc toàn bản nháp) thì hiển thị "Coming soon."
  work: true,
  research: sortedResearch.length > 0,
  achievements: achievements.length > 0,
  publications: sortedPublications.length > 0,
  projects: projects.length > 0,
};

const allChapters: (TocItem & { show: boolean })[] = [
  { id: 'about', label: 'About', show: true },
  {
    id: 'work',
    label: 'Work Experience',
    shortLabel: 'Work',
    show: chapters.work,
    children: sortedWork.map((e) => ({ id: experienceId('work', e), label: e.short ?? e.org })),
  },
  {
    id: 'research',
    label: 'Research Experience',
    shortLabel: 'Research',
    show: chapters.research,
    children: sortedResearch.map((e) => ({ id: experienceId('research', e), label: e.short ?? e.org })),
  },
  {
    id: 'achievements',
    label: 'Achievements',
    shortLabel: 'Awards',
    show: chapters.achievements,
    children: achievementsByYear.map(([year]) => ({ id: achievementYearId(year), label: year })),
  },
  {
    id: 'publications',
    label: 'Publications',
    shortLabel: 'Papers',
    show: chapters.publications,
    children: sortedPublications.map((p) => ({ id: publicationId(p.short), label: p.short })),
  },
  {
    id: 'projects',
    label: 'Projects',
    show: chapters.projects,
    children: projects.map((p) => ({ id: projectId(p.name), label: p.name })),
  },
];

export const toc: TocItem[] = allChapters.filter((c) => c.show).map(({ show: _show, ...item }) => item);
