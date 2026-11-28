// Danh sách thành tích. Thêm một object mới vào mảng là trang tự cập nhật.
// Thứ tự không quan trọng – trang sẽ tự sắp xếp theo ngày (mới nhất trước).
// TODO: thay dữ liệu mẫu bên dưới bằng dữ liệu thật.

export type AchievementCategory = 'Award' | 'Competition' | 'Scholarship' | 'Certification';

export interface Achievement {
  title: string;
  issuer: string;
  /** Định dạng 'YYYY-MM' hoặc 'YYYY' */
  date: string;
  category: AchievementCategory;
  description?: string;
  link?: string;
}

export const achievements: Achievement[] = [
  {
    title: 'Best Paper Award – PRICAI 2025',
    issuer: 'Pacific Rim International Conference on Artificial Intelligence (PRICAI 2025)',
    date: '2025-11',
    category: 'Award',
    description:
      'For the paper "MMAP: A Multi-Magnification and Prototype-Aware Architecture for Predicting Spatial Gene Expression".',
    link: 'https://doi.org/10.1007/978-981-95-7084-3_24',
  },
  // ---- Dữ liệu mẫu bên dưới – TODO: thay bằng thành tích thật hoặc xoá đi ----
  {
    title: 'First Prize – Example Programming Contest',
    issuer: 'Example University',
    date: '2024-11',
    category: 'Competition',
    description: 'Placeholder – mô tả ngắn về thành tích, vai trò của bạn và kết quả đạt được.',
    link: 'https://example.com',
  },
  {
    title: 'Academic Excellence Scholarship',
    issuer: 'Example University',
    date: '2023-09',
    category: 'Scholarship',
    description: 'Placeholder – awarded to top students of the academic year.',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2023-05',
    category: 'Certification',
    link: 'https://example.com',
  },
  {
    title: 'Best Paper Award',
    issuer: 'Example Conference 2022',
    date: '2022-12',
    category: 'Award',
    description: 'Placeholder – for the paper "An Example Title".',
  },
];
