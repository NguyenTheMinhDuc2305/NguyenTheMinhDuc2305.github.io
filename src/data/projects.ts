// Danh sách dự án. Hiển thị theo đúng thứ tự trong mảng (đặt dự án nổi bật nhất lên đầu).
// Hình minh hoạ (tuỳ chọn): đặt file vào src/assets/projects/ rồi import như publications.ts.
//
// Mục có `draft: true` KHÔNG được hiển thị; chương Projects tự ẩn khi không còn mục nào.
// TODO: các mục bên dưới là DỮ LIỆU MẪU.

import type { ImageMetadata } from 'astro';

export interface Project {
  /** Bản nháp – không hiển thị trên trang */
  draft?: boolean;
  name: string;
  description: string;
  /** Năm hoặc khoảng thời gian, ví dụ '2025' hoặc '2024 – 2025' */
  period?: string;
  /** Vai trò của bạn, ví dụ 'Team lead', 'Solo project' */
  role?: string;
  tags?: string[];
  image?: { src: ImageMetadata; alt: string };
  links?: {
    code?: string;
    demo?: string;
    paper?: string;
  };
  /** Đánh dấu dự án nổi bật */
  highlight?: boolean;
}

export const projects: Project[] = [
  {
    draft: true,
    name: 'Project One (placeholder)',
    description:
      'Placeholder – mô tả ngắn 1–2 câu: dự án giải quyết vấn đề gì, dùng phương pháp gì, kết quả nổi bật.',
    period: '2025',
    role: 'Team lead',
    tags: ['PyTorch', 'Computer Vision'],
    links: { code: 'https://github.com/NguyenTheMinhDuc2305', demo: 'https://example.com' },
    highlight: true,
  },
  {
    draft: true,
    name: 'Project Two (placeholder)',
    description: 'Placeholder – mô tả ngắn về dự án thứ hai.',
    period: '2024',
    tags: ['VLM', 'FastAPI'],
    links: { code: 'https://github.com/NguyenTheMinhDuc2305' },
  },
];
