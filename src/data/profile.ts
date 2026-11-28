// Thông tin cá nhân hiển thị trên toàn site.

export const profile = {
  name: 'Nguyen The Minh Duc',
  /** Các cách viết tên của bạn trong bài báo – sẽ được tự in đậm ở trang Publications */
  authorAliases: ['Nguyen The Minh Duc', 'The Minh Duc Nguyen', 'Duc Nguyen The Minh'],
  role: 'AI Engineer & AI Researcher',
  /** Giới thiệu ở phần About – mỗi phần tử là một đoạn văn */
  bio: [
    'As an AI Engineer, I build practical AI systems.',
    'As an AI Researcher, I explore how AI can perceive, understand and act in the world — from visual recognition and vision-language understanding to world models, decision making and test-time adaptation.',
    'A particular focus of my research is medical AI.',
  ],
  /** Hướng nghiên cứu – hiển thị dạng chip ở phần About */
  interests: ['Computer Vision', 'Vision-Language Models', 'World Models', 'Reinforcement Learning', 'Test-Time Adaptation', 'Medical AI'],
  email: 'nguyentheminhduc23052002@gmail.com',
  links: {
    github: 'https://github.com/NguyenTheMinhDuc2305',
    linkedin: '', // TODO: 'https://www.linkedin.com/in/...'
    scholar: '', // TODO: link Google Scholar (nếu có)
  },
};
