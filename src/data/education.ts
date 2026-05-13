export interface EducationEntry {
  institution: string;
  years: string;
  description: string;
}

export const education: EducationEntry[] = [
  {
    institution: 'Scaler School of Technology',
    years: '2025 – 2029',
    description:
      'Four-year intensive program combining deep computer science fundamentals with real-world engineering practice. Building expertise across systems, AI, and full-stack development.',
  },
  {
    institution: 'Brahma Shakti School, Delhi',
    years: '2023 – 2025',
    description:
      'Senior secondary in Science stream, with JEE preparation sharpening analytical thinking and problem decomposition through physics, chemistry, and advanced mathematics.',
  },
  {
    institution: 'Neo Convent School, Delhi',
    years: '2020 – 2023',
    description:
      'Developed initial interest in coding through the school curriculum. Joined the UAE RoboClub — the first hands-on experience with technology that set the course for everything after.',
  },
  {
    institution: 'Happy School, Delhi',
    years: '2010 – 2019',
    description:
      'Nine years of foundational schooling. Built strong academic habits and social skills. Introduced to programming basics and developed the curiosity that eventually pulled me into tech.',
  },
];
