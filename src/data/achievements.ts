// Danh sách thành tích. Thêm một object mới vào mảng là trang tự cập nhật.
// Thứ tự không quan trọng – trang sẽ tự sắp xếp theo ngày (mới nhất trước).

export type AchievementCategory = 'Award' | 'Competition' | 'Scholarship' | 'Certification';

export interface Achievement {
  title: string;
  issuer: string;
  /** Định dạng 'YYYY-MM' hoặc 'YYYY' */
  date: string;
  category: AchievementCategory;
  /** Thứ hạng / danh hiệu, hiển thị dạng badge vàng, ví dụ 'Champion', 'Top 7' */
  rank?: string;
  description?: string;
  link?: string;
}

export const achievements: Achievement[] = [
  {
    title: 'Best Paper Award – PRICAI 2025',
    issuer: 'Pacific Rim International Conference on Artificial Intelligence (PRICAI 2025)',
    date: '2025',
    category: 'Award',
    rank: 'Best Paper',
    description:
      'For the paper "MMAP: A Multi-Magnification and Prototype-Aware Architecture for Predicting Spatial Gene Expression".',
    link: 'https://doi.org/10.1007/978-981-95-7084-3_24',
  },
  {
    title: 'Champion – FPT AI Hackathon 2025',
    issuer: 'FPT',
    date: '2025',
    category: 'Competition',
    rank: 'Champion',
  },
  {
    title: 'Most Favourite Team – FTU Economy Hackathon',
    issuer: 'Foreign Trade University (FTU)',
    date: '2021',
    category: 'Competition',
    rank: 'Most Favourite Team',
  },
  {
    title: 'HUST Academic Excellence Scholarship',
    issuer: 'Hanoi University of Science and Technology (HUST)',
    date: '2023',
    category: 'Scholarship',
    rank: 'Top 4 GPA',
    description:
      'Hanoi University of Science and Technology Scholarship for top 4 students with highest GPA in semester.',
  },
  {
    title: 'HUST Academic Excellence Scholarship',
    issuer: 'Hanoi University of Science and Technology (HUST)',
    date: '2022',
    category: 'Scholarship',
    rank: 'Top 4 GPA',
    description:
      'Hanoi University of Science and Technology Scholarship for top 4 students with highest GPA in semester.',
  },
  {
    title: 'Top 7 – BKAI Hackathon 2024 (Track OCR)',
    issuer: 'BKAI – Hanoi University of Science and Technology',
    date: '2024',
    category: 'Competition',
    rank: 'Top 7',
  },
];
