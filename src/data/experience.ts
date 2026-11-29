// Kinh nghiệm làm việc & nghiên cứu. Trang tự sắp xếp theo thời gian bắt đầu (mới nhất trước)
// và tự tính thời lượng (vd "1 yr 3 mos"). Bỏ trống `end` = đang làm (Present).
//
// Mục có `draft: true` KHÔNG được hiển thị (kể cả trong mục lục). Chương không còn mục nào
// sẽ tự ẩn. Khi điền thông tin thật, xoá dòng `draft: true`.
// TODO: các mục bên dưới là DỮ LIỆU MẪU.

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
    draft: true,
    role: 'AI Engineer',
    org: 'Company Name (placeholder)',
    short: 'Company A',
    orgUrl: 'https://example.com',
    location: 'Hanoi, Vietnam',
    type: 'Full-time',
    start: '2024-07',
    summary: 'Placeholder – mô tả ngắn về team / sản phẩm bạn làm.',
    highlights: [
      'Placeholder – thành tựu 1, nên có số liệu cụ thể (vd: giảm 30% latency của pipeline inference).',
      'Placeholder – thành tựu 2.',
    ],
    tags: ['PyTorch', 'Computer Vision', 'VLM'],
  },
  {
    draft: true,
    role: 'AI Engineer Intern',
    org: 'Another Company (placeholder)',
    short: 'Company B',
    location: 'Hanoi, Vietnam',
    type: 'Internship',
    start: '2023-06',
    end: '2024-06',
    highlights: ['Placeholder – công việc chính trong kỳ thực tập.'],
    tags: ['Python', 'OCR'],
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
