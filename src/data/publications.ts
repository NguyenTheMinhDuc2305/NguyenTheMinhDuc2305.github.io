// Danh sách bài báo / công bố. Trang sẽ tự nhóm theo năm (mới nhất trước).
// Tên của bạn trong `authors` sẽ được tự in đậm (khớp với profile.authorName).
// TODO: thay dữ liệu mẫu bên dưới bằng dữ liệu thật.

export type PublicationType = 'Journal' | 'Conference' | 'Preprint' | 'Thesis';

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: PublicationType;
  abstract?: string;
  links?: {
    pdf?: string;
    doi?: string;
    arxiv?: string;
    code?: string;
  };
  /** Đánh dấu bài nổi bật */
  highlight?: boolean;
}

export const publications: Publication[] = [
  {
    title: 'An Example Paper Title About Something Interesting',
    authors: ['Nguyen The Minh Duc', 'Jane Doe', 'John Smith'],
    venue: 'Proceedings of the Example Conference (EXCONF 2024)',
    year: 2024,
    type: 'Conference',
    abstract:
      'Placeholder abstract – tóm tắt ngắn 2–3 câu về vấn đề, phương pháp và kết quả chính của bài báo.',
    links: { pdf: 'https://example.com', doi: 'https://doi.org/10.0000/example', code: 'https://github.com' },
    highlight: true,
  },
  {
    title: 'Another Example Study on a Related Topic',
    authors: ['Jane Doe', 'Nguyen The Minh Duc'],
    venue: 'Example Journal of Computer Science, Vol. 12',
    year: 2023,
    type: 'Journal',
    links: { doi: 'https://doi.org/10.0000/example2' },
  },
  {
    title: 'A Preliminary Exploration (Preprint)',
    authors: ['Nguyen The Minh Duc'],
    venue: 'arXiv preprint',
    year: 2023,
    type: 'Preprint',
    links: { arxiv: 'https://arxiv.org' },
  },
];
