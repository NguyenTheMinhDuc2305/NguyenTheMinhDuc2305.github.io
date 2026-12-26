// Kinh nghiệm làm việc & nghiên cứu. Trang tự sắp xếp theo thời gian bắt đầu (mới nhất trước)
// và tự tính thời lượng (vd "1 yr 3 mos"). Bỏ trống `end` = đang làm (Present).
//
// Mục có `draft: true` KHÔNG được hiển thị (kể cả trong mục lục). Chương không còn mục nào
// sẽ tự ẩn. Khi điền thông tin thật, xoá dòng `draft: true`.
// TODO: phần researchExperience bên dưới vẫn là DỮ LIỆU MẪU.

export interface Experience {
  /** Bản nháp – không hiển thị trên trang */
  draft?: boolean;
  role: string;
  org: string;
  /** Tên ngắn hiển thị trong mục lục bên trái (mặc định = org) */
  short?: string;
  orgUrl?: string;
  location?: string;
  /** 'Full-time' | 'Part-time' | 'Internship' | 'Research Assistant' | ... */
  type?: string;
  /** Định dạng 'YYYY-MM' */
  start: string;
  /** Định dạng 'YYYY-MM'; bỏ trống nếu đang làm */
  end?: string;
  summary?: string;
  highlights?: string[];
  tags?: string[];
}

export const workExperience: Experience[] = [
  {
    role: 'AI Engineer',
    org: 'Educa',
    start: '2025-04',
  },
  {
    role: 'Research Assistant',
    org: 'AI4LIFE',
    orgUrl: 'https://ai4life.hust.edu.vn/',
    start: '2024-10',
    end: '2025-04',
    summary: 'Institute for AI Innovation and Societal Impact, Hanoi University of Science and Technology.',
  },
  {
    role: 'AI Engineer Intern',
    org: 'Mascom',
    type: 'Internship',
    start: '2024-03',
    end: '2024-09',
    highlights: ['Built a fraud detection system for ID card images.'],
  },
];

export const researchExperience: Experience[] = [
  {
    draft: true,
    role: 'Research Assistant',
    org: 'Research Lab Name (placeholder)',
    short: 'Lab A',
    orgUrl: 'https://example.com',
    location: 'Hanoi, Vietnam',
    start: '2023-09',
    summary: 'Placeholder – hướng nghiên cứu của lab / nhóm và vai trò của bạn.',
    highlights: [
      'Placeholder – dự án nghiên cứu 1 (vd: test-time adaptation, dẫn tới paper CVPR Findings 2026).',
      'Placeholder – dự án nghiên cứu 2.',
    ],
    tags: ['Computer Vision', 'Test-Time Adaptation', 'Medical AI'],
  },
];
