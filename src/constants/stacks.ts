import type { IconType } from 'react-icons';
import {
  DiLaravel,
  DiNodejs,
  DiReact,
  DiHtml5,
  DiCss3,
} from 'react-icons/di';
import {
  SiTypescript,
  SiMysql,
  SiNextdotjs,
  SiTailwindcss,
  SiJest,
  SiGit,
  SiDocker,
  SiCypress,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiServer } from 'react-icons/fi';

export interface Stack {
  stack: string;
  icone: IconType;
}

export const stacks: Stack[] = [
  { stack: 'React.js', icone: DiReact },
  { stack: 'Next.js', icone: SiNextdotjs },
  { stack: 'TypeScript', icone: SiTypescript },
  { stack: 'Node.js', icone: DiNodejs },
  { stack: 'PHP (Laravel)', icone: DiLaravel },
  { stack: 'Java', icone: FaJava },
  { stack: 'SQL (MySQL)', icone: SiMysql },
  { stack: 'REST APIs', icone: FiServer },
  { stack: 'HTML5', icone: DiHtml5 },
  { stack: 'CSS3', icone: DiCss3 },
  { stack: 'Tailwind CSS', icone: SiTailwindcss },
  { stack: 'Git', icone: SiGit },
  { stack: 'Docker', icone: SiDocker },
  { stack: 'Jest', icone: SiJest },
  { stack: 'Cypress', icone: SiCypress },
];
