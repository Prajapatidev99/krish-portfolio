
import { Project, SkillGroup } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Rock Paper Scissors',
    description: 'An interactive web-based Rock Paper Scissors game with a clean UI.',
    longDescription: 'A fun, interactive web-based game built using HTML, CSS, and JavaScript. Features include smooth animations, score tracking, and a responsive design that works seamlessly across devices. A great demonstration of front-end development fundamentals.',
    images: [],
    liveLink: '',
    githubLink: 'https://github.com/Krish-Patell/Rock-Paper-scissors',
    tags: ['HTML', 'CSS', 'JavaScript', 'Game'],
    type: 'web'
  },
  {
    id: '2',
    title: 'Python Notes & Codes',
    description: 'A comprehensive collection of Python notes and basic code examples.',
    longDescription: 'A well-organized repository containing Python programming notes, code snippets, and exercises. Covers fundamentals to intermediate topics including data structures, algorithms, and scripting. Ideal for learning and quick reference.',
    images: [],
    githubLink: 'https://github.com/Krish-Patell/python-codes',
    tags: ['Python', 'Learning', 'Notes'],
    type: 'automation'
  },
  {
    id: '3',
    title: 'Review System',
    description: 'A general review system website with sign-up and sign-in functionality.',
    longDescription: 'A full-featured web application that allows users to create accounts, sign in, and submit reviews. Features include authentication, user management, and a clean interface for managing reviews. Built with modern web technologies.',
    images: [],
    githubLink: 'https://github.com/Krish-Patell/ReviewSystem',
    tags: ['Web App', 'Authentication', 'Full Stack'],
    type: 'web'
  },
  {
    id: '4',
    title: 'DSA Problem Solutions',
    description: 'Data Structures and Algorithms problem solutions and practice.',
    longDescription: 'A growing collection of Data Structures and Algorithms problem solutions. Includes implementations of common algorithms, data structure operations, and competitive programming problems. Demonstrates strong problem-solving skills.',
    images: [],
    githubLink: 'https://github.com/Krish-Patell/DSA--Problem',
    tags: ['DSA', 'Algorithms', 'Problem Solving'],
    type: 'system'
  }
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    category: 'Backend',
    skills: ['Python', 'Node.js (Basic)']
  },
  {
    category: 'Data Science',
    skills: ['Machine Learning', 'Data Analytics', 'Data Visualization']
  },
  {
    category: 'Tools',
    skills: ['GitHub', 'VS Code', 'Selenium']
  }
];
