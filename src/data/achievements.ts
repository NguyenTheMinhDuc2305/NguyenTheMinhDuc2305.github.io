// Danh sách thành tích. Thêm một object mới vào mảng là trang tự cập nhật.
// Thứ tự không quan trọng – trang sẽ tự sắp xếp theo ngày (mới nhất trước).

import type { ImageMetadata } from 'astro';
import fptHackathon from '../assets/achievements/fpt-ai-open-hackathon-2025.jpg';
import zaloCeremony from '../assets/achievements/zalo-ai-2026-ceremony.jpg';
import zaloDatamate from '../assets/achievements/zalo-ai-2026-datamate.png';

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
  /** Link hiển thị ở cuối thẻ, ví dụ { label: 'Read the article on Znews', href: '…' } */
  link?: { label: string; href: string };
  /** Ảnh minh chứng, bấm để phóng to. Ảnh đầu tiên hiển thị lớn nhất. */
  images?: { src: ImageMetadata; alt: string; caption?: string }[];
}

export const achievements: Achievement[] = [
  {
    title: 'Runner-up – Zalo AI Challenge 2026 (DataMate)',
    issuer: 'Zalo',
    date: '2026',
    category: 'Competition',
    rank: 'Runner-up',
    description:
      'Second place in the DataMate track, competing solo as team DUCNTM. The task: build an AI agent that answers everyday Vietnamese questions over messy, real-world spreadsheets. The challenge drew more than 2,300 teams across its two tracks.',
    link: {
      label: 'Read the article on Znews (Vietnamese)',
      href: 'https://znews.vn/zalo-ai-summit-2026-viec-don-gian-de-ai-giai-quyet-theo-cach-don-gian-post1703000.html',
    },
    images: [
      {
        src: zaloCeremony,
        alt: 'Nguyen The Minh Duc on stage with the trophy and the Runner-up prize board at Zalo AI Challenge 2026',
        caption: 'Award ceremony at Zalo AI Summit 2026. Photo: Zalo Careers.',
      },
      {
        src: zaloDatamate,
        alt: 'Zalo AI Challenge 2026 DataMate results: Fuho in first place, DUCNTM (Nguyễn Thế Minh Đức) in second place',
        caption: 'Official DataMate results on challenge.zalo.ai.',
      },
    ],
  },
  {
    title: 'Best Paper Award – PRICAI 2025',
    issuer: 'Pacific Rim International Conference on Artificial Intelligence (PRICAI 2025)',
    date: '2025',
    category: 'Award',
    rank: 'Best Paper',
    description:
      'For the paper "MMAP: A Multi-Magnification and Prototype-Aware Architecture for Predicting Spatial Gene Expression".',
    link: { label: 'Read the paper', href: 'https://doi.org/10.1007/978-981-95-7084-3_24' },
  },
  {
    title: 'Champion – FPT AI Open Hackathon 2025',
    issuer: 'FPT & NVIDIA',
    date: '2025',
    category: 'Competition',
    rank: 'Champion',
    description:
      'First place with team AI4LIFE-ViMed-AI from Hanoi University of Science and Technology, for a medical imaging diagnostic model. Ten finalist teams presented at Demo Day after 72 hours of building.',
    images: [
      {
        src: fptHackathon,
        alt: 'Team AI4LIFE-ViMed-AI on stage holding the Champion board at FPT AI Open Hackathon 2025',
        caption: 'Award ceremony at FPT AI Open Hackathon 2025. Photo: FPT Cloud.',
      },
    ],
    link: {
      label: 'Read the announcement by FPT Cloud (Facebook)',
      href: 'https://www.facebook.com/fptsmartcloud/posts/1154965989983047/',
    },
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
      'Hanoi University of Science and Technology Scholarship for top 4 students with highest GPA.',
  },
  {
    title: 'HUST Academic Excellence Scholarship',
    issuer: 'Hanoi University of Science and Technology (HUST)',
    date: '2022',
    category: 'Scholarship',
    rank: 'Top 4 GPA',
    description:
      'Hanoi University of Science and Technology Scholarship for top 4 students with highest GPA.',
  },
  {
    title: 'Top 7 – BKAI Hackathon 2024 (Track OCR)',
    issuer: 'BKAI – Hanoi University of Science and Technology',
    date: '2024',
    category: 'Competition',
    rank: 'Top 7',
  },
];
