import type {
  PersonalInfo,
  SkillCategory,
  Project,
  TimelineItem,
  Achievement,
  Testimonial,
  StatItem,
} from '../types';

export const personalInfo: PersonalInfo = {
  name: 'P. Udhaya Kumar',
  firstName: 'Udhaya',
  lastName: 'Kumar',
  roles: [
    'Full Stack Developer',
    'Java Developer',
    'Spring Boot Developer',
    'AI Enthusiast',
  ],
  tagline:
    'Building elegant digital experiences with clean code & creative thinking.',
  bio: `Hi, I'm P. Udhaya Kumar — a final-year Computer Science engineering student with a strong passion for software development and problem solving. I have hands-on experience in Java, MySQL, Data Structures & Algorithms, and full-stack web development. I've completed an internship where I worked on real-world projects, understanding how ideas transform into working software. Currently focused on preparing for placements, strengthening DSA concepts, and growing as a software & AI developer.`,
  aboutText: `My curiosity about how websites and apps work behind the screen pushed me into development. Since then, I've built real projects — an e-commerce platform, an AI-based parking system — and completed an internship where I saw how ideas become actual working software. I enjoy the process of debugging, learning new tools, and figuring out why something doesn't work until it finally does. I'm currently focused on growing as an AI & Full Stack Developer, one project and one problem at a time.`,
  email: 'udhayakumar8570@gmail.com',
  location: 'Coimbatore, India',
  resumeUrl: '/resume.pdf',
  profileImage: '/profile.jpeg',
  socialLinks: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/-udhayakumar-p',
      icon: 'linkedin',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/UdHaYaKuMaR8570',
      icon: 'github',
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/Udhay8570/',
      icon: 'code',
    },
    {
      name: 'Email',
      url: 'mailto:udhayakumar8570@gmail.com',
      icon: 'mail',
    },
  ],
};

export const stats: StatItem[] = [
  { label: 'Projects Built', value: 8, suffix: '+' },
  { label: 'Technologies', value: 15, suffix: '+' },
  { label: 'Certifications', value: 2, suffix: '' },
  { label: 'Problems Solved', value: 400, suffix: '+' },
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    icon: 'monitor',
    skills: [
      { name: 'HTML5', icon: 'file-code', level: 90, color: '#E34F26' },
      { name: 'CSS3', icon: 'palette', level: 85, color: '#1572B6' },
      { name: 'JavaScript', icon: 'braces', level: 80, color: '#F7DF1E' },
      { name: 'React.js', icon: 'atom', level: 75, color: '#61DAFB' },
      { name: 'TypeScript', icon: 'file-type', level: 65, color: '#3178C6' },
    ],
  },
  {
    name: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Java', icon: 'coffee', level: 80, color: '#ED8B00' },
      { name: 'Spring Boot', icon: 'leaf', level: 70, color: '#6DB33F' },
      { name: 'Node.js', icon: 'hexagon', level: 70, color: '#339933' },
      { name: 'Express.js', icon: 'route', level: 68, color: '#ffffff' },
      { name: 'Python', icon: 'terminal', level: 65, color: '#3776AB' },
    ],
  },
  {
    name: 'Databases',
    icon: 'database',
    skills: [
      { name: 'MySQL', icon: 'database', level: 75, color: '#4479A1' },
      { name: 'MongoDB', icon: 'leaf', level: 70, color: '#47A248' },
      { name: 'PostgreSQL', icon: 'database', level: 65, color: '#336791' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    icon: 'cloud',
    skills: [
      { name: 'Git', icon: 'git-branch', level: 80, color: '#F05032' },
      { name: 'GitHub', icon: 'github', level: 80, color: '#ffffff' },
      { name: 'Docker', icon: 'container', level: 55, color: '#2496ED' },
      { name: 'Firebase', icon: 'flame', level: 60, color: '#FFCA28' },
    ],
  },
  {
    name: 'AI & Tools',
    icon: 'brain',
    skills: [
      { name: 'n8n Automation', icon: 'workflow', level: 65, color: '#EA4B71' },
      { name: 'OpenCV', icon: 'scan-eye', level: 60, color: '#5C3EE8' },
      { name: 'Machine Learning', icon: 'brain', level: 55, color: '#FF6F00' },
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'SafeWalk With AI',
    description:
      'An AI-powered women\'s safety and emergency assistance platform with one-tap SOS alerts, real-time GPS tracking, AI-based safe-route scoring, an encrypted evidence locker, community danger-pin reporting, and an AI FIR assistant.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Socket.io', 'AI'],
    liveUrl: 'https://github.com/UdHaYaKuMaR8570/SafeWalk-With-AI',
    githubUrl: 'https://github.com/UdHaYaKuMaR8570/SafeWalk-With-AI',
    featured: true,
  },
  {
    title: 'Slot Guard Parking',
    description:
      'An AI-powered parking assistance system that automates vehicle entry and slot allocation. It detects vehicles using number plate recognition, automatically assigns available parking slots, and provides an interface to track slot availability and vehicle details in real time.',
    tags: ['Python', 'Flask', 'OpenCV', 'ML', 'MongoDB'],
    liveUrl: 'https://github.com/UdHaYaKuMaR8570/SafeWalk-With-AI',
    githubUrl: 'https://github.com/UdHaYaKuMaR8570/SafeWalk-With-AI',
  },
  {
    title: 'Style Hub E-Commerce',
    description:
      'A full-stack e-commerce platform where users can browse products, add items to their cart, and manage purchases with ease. Built with a dynamic, user-friendly interface that handles real-time product updates and smooth navigation.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl:
      'https://htmlpreview.github.io/?https://raw.githubusercontent.com/UdHaYaKuMaR8570/landing-page/main/index.html',
    githubUrl: 'https://github.com/UdHaYaKuMaR8570/landing-page',
  },
];

export const timeline: TimelineItem[] = [
  {
    date: '2020 — 2024',
    title: "Bachelor's in Engineering",
    subtitle: 'Computer Science & Engineering',
    location: 'Dr. N.G.P Institute of Technology',
    description: 'CGPA: 8.00 — Focused on core CS fundamentals, DSA, and full-stack development.',
    icon: 'education',
    type: 'education',
  },
  {
    date: '2023 — 2024',
    title: 'MERN Stack Intern',
    subtitle: 'App Innovation Technologies Pvt Ltd',
    location: 'Coimbatore',
    description:
      'Worked on real-world problems, gained hands-on experience with modern frameworks, and contributed to production-level applications.',
    icon: 'work',
    type: 'experience',
  },
  {
    date: '2024',
    title: 'Build AI Agents with n8n',
    subtitle: 'LinkedIn Learning',
    location: 'Online Certification',
    description:
      'Certification covering AI workflow automation using n8n for building intelligent agent pipelines.',
    icon: 'certificate',
    type: 'certification',
    certificateImage: '/certificates/n8n-ai-agents.png',
  },
  {
    date: '2024',
    title: 'React Essential Training',
    subtitle: 'LinkedIn Learning',
    location: 'Online Certification',
    description:
      'Core React.js concepts, component architecture, hooks, and modern frontend development practices.',
    icon: 'certificate',
    type: 'certification',
    certificateImage: '/certificates/react-essential.png',
  },
];

export const achievements: Achievement[] = [
  {
    title: '400+ Problems Solved',
    description:
      'Solved 400+ problems on LeetCode, building strong fundamentals in Data Structures & Algorithms.',
    icon: 'code',
    link: 'https://leetcode.com/u/Udhay8570/',
    stat: '400+',
    type: 'leetcode',
  },
  {
    title: 'Short Film Winner',
    description:
      'Won the Best Short Film Award as a Director 2 times, with a cash prize of ₹2000.',
    icon: 'trophy',
    type: 'award',
  },
  {
    title: 'Carbon Capture Technology',
    description:
      'Presented a paper on Carbon Capture Technology at Coimbatore Institute of Technology (CIT).',
    icon: 'file-text',
    type: 'paper',
  },
  {
    title: 'Paper Presentation — KPR',
    description:
      'Presented a technical paper at KPR Institute of Engineering and Technology.',
    icon: 'file-text',
    type: 'paper',
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Kumar',
    role: 'Senior Developer, App Innovation Technologies',
    avatar: '',
    quote:
      'Udhaya is a quick learner with exceptional problem-solving skills. During his internship, he took ownership of complex features and delivered them with clean, maintainable code. A true team player.',
  },
  {
    name: 'Priya Sharma',
    role: 'Project Lead, SafeWalk',
    avatar: '',
    quote:
      'Working with Udhaya on the SafeWalk project was a great experience. His ability to integrate AI features with the full-stack architecture was impressive. He consistently exceeded expectations.',
  },
  {
    name: 'Dr. Karthik Rajan',
    role: 'Professor, Dr. N.G.P IT',
    avatar: '',
    quote:
      'Udhaya stands out for his dedication to continuous learning. His technical papers and project work demonstrate a deep understanding of both theoretical and practical aspects of computer science.',
  },
];
