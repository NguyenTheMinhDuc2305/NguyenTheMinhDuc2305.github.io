// Danh sách bài báo / công bố. Trang sẽ tự nhóm theo năm (mới nhất trước).
// Tên của bạn trong `authors` sẽ được tự in đậm (khớp với profile.authorAliases).
// Hình minh hoạ: đặt file vào src/assets/publications/ rồi import như bên dưới.

import type { ImageMetadata } from 'astro';
import dualttaFig from '../assets/publications/dualtta.png';
import mmapFig from '../assets/publications/mmap.png';
import vimedPetFig from '../assets/publications/vimed-pet.png';

export type PublicationType = 'Journal' | 'Conference' | 'Preprint' | 'Thesis';

export interface Publication {
  /** Tên ngắn hiển thị trong mục lục bên trái, ví dụ 'MMAP' (cũng dùng làm anchor #id) */
  short: string;
  title: string;
  authors: string[];
  venue: string;
  /** Tên viết tắt của hội nghị/tạp chí, hiển thị dạng badge, ví dụ 'NeurIPS 2025' */
  venueShort?: string;
  year: number;
  type: PublicationType;
  abstract?: string;
  /** Giải thưởng của bài báo, ví dụ 'Best Paper Award' */
  award?: string;
  links?: {
    pdf?: string;
    doi?: string;
    arxiv?: string;
    code?: string;
  };
  /** Hình chính (method/overview) của paper */
  image?: {
    src: ImageMetadata;
    alt: string;
    caption?: string;
  };
  /** Đánh dấu bài nổi bật */
  highlight?: boolean;
}

export const publications: Publication[] = [
  {
    short: 'DualTTA',
    title: 'Dual Strategies for Test-Time Adaptation',
    authors: ['Nam Nguyen Phuong', 'Duc Nguyen The Minh', 'Phi Le Nguyen', 'Ehsan Abbasnejad', 'Minh Hoai'],
    venue: 'Findings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR Findings 2026)',
    venueShort: 'CVPR Findings 2026',
    year: 2026,
    type: 'Conference',
    abstract:
      'Conventional test-time adaptation (TTA) approaches typically adapt the model using only a small fraction of test samples, often those with low-entropy predictions, thereby failing to fully leverage the available information in the test distribution. This paper introduces DualTTA, a novel framework that improves performance under distribution shifts by utilizing a larger and more diverse set of test samples. DualTTA identifies two distinct groups: one where the model\'s predictions are likely consistent with the underlying semantics, and another where predictions are likely incorrect. For the first group, it minimizes prediction entropy to reinforce reliable decisions; for the second, it maximizes entropy to suppress overconfident errors and unlearn spurious behavior. These groups are adaptively selected using a new reliability criterion that measures prediction stability under both semantic-preserving and semantic-altering transformations.',
    image: {
      src: dualttaFig,
      alt: 'Overview of the DualTTA framework',
      caption:
        'Overview of DualTTA: semantic-altering and semantic-preserving transformations are used to select likely-correct and likely-incorrect samples, which are then adapted by entropy minimization and maximization respectively.',
    },
    links: {
      pdf: 'https://arxiv.org/pdf/2604.17542',
      arxiv: 'https://arxiv.org/abs/2604.17542',
    },
  },
  {
    short: 'MMAP',
    title: 'MMAP: A Multi-Magnification and Prototype-Aware Architecture for Predicting Spatial Gene Expression',
    authors: [
      'Hai Dang Nguyen',
      'Nguyen Dang Huy Pham',
      'The Minh Duc Nguyen',
      'Dac Thai Nguyen',
      'Hang Thi Nguyen',
      'Duong M. Nguyen',
    ],
    venue: 'Pacific Rim International Conference on Artificial Intelligence (PRICAI 2025)',
    venueShort: 'PRICAI 2025',
    year: 2025,
    type: 'Conference',
    award: 'Best Paper Award',
    highlight: true,
    abstract:
      'Spatial Transcriptomics (ST) enables the measurement of gene expression while preserving spatial information. Predicting spatial gene expression from H&E-stained whole-slide images remains challenging due to the modality gap between visual features and molecular signals, and existing methods suffer from insufficient granularity in local feature extraction and inadequate coverage of global spatial context. We propose MMAP (Multi-MAgnification and Prototype-enhanced architecture), which leverages multi-magnification patch representations to capture fine-grained histological details and learns latent prototype embeddings as compact representations of slide-level information. MMAP consistently outperforms existing state-of-the-art methods across MAE, MSE and PCC.',
    image: {
      src: mmapFig,
      alt: 'Overview of the MMAP architecture',
      caption:
        'Overview of MMAP: (1) multi-magnification local feature extraction, and (2) global-context feature enrichment via a prototype bank.',
    },
    links: {
      pdf: 'https://arxiv.org/pdf/2510.11344',
      doi: 'https://doi.org/10.1007/978-981-95-7084-3_24',
      arxiv: 'https://arxiv.org/abs/2510.11344',
    },
  },
  {
    short: 'ViMed-PET',
    title:
      'Toward a Vision-Language Foundation Model for Medical Data: Multimodal Dataset and Benchmarks for Vietnamese PET/CT Report Generation',
    authors: [
      'Huu Tien Nguyen',
      'Dac Thai Nguyen',
      'The Minh Duc Nguyen',
      'Trung Thanh Nguyen',
      'Thao Nguyen Truong',
      'Huy Hieu Pham',
      'Johan Barthelemy',
      'Minh Quan Tran',
      'Thanh Tam Nguyen',
      'Quoc Viet Hung Nguyen',
      'Quynh Anh Chau',
      'Hong Son Mai',
      'Thanh Trung Nguyen',
      'Phi Le Nguyen',
    ],
    venue: 'Conference on Neural Information Processing Systems (NeurIPS 2025), Datasets and Benchmarks Track',
    venueShort: 'NeurIPS 2025',
    year: 2025,
    type: 'Conference',
    highlight: true,
    abstract:
      'We introduce a novel Vietnamese-language multimodal medical dataset consisting of 2,757 whole-body PET/CT volumes from independent patients and their corresponding full-length clinical reports — the first dataset to provide comprehensive PET/CT-report pairs in Vietnamese. It addresses the lack of PET/CT data in existing VLM training corpora and the underrepresentation of low-resource languages in medical vision-language research. We further introduce a training framework with data augmentation and expert-validated test sets, and benchmark state-of-the-art VLMs on downstream tasks, showing that our dataset significantly improves their performance.',
    image: {
      src: vimedPetFig,
      alt: 'Overview of the PET/CT vision-language fine-tuning pipeline',
      caption:
        'Fine-tuning pipeline: (1) 3D vision encoder fine-tuning, (2) concept feature alignment, (3) instruction tuning with LoRA, then adaptation to report generation and VQA.',
    },
    links: {
      pdf: 'https://arxiv.org/pdf/2509.24739',
      arxiv: 'https://arxiv.org/abs/2509.24739',
      code: 'https://github.com/AIoT-Lab-BKAI/ViPET-ReportGen',
    },
  },
];
