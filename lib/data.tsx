import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGithubactions,
  SiMysql,
  SiJest,
  SiGit,
  SiBootstrap,
  SiTailwindcss,
  SiRedis,
  SiDocker,
  SiJsonwebtokens,
  SiGraphql,
  SiDiagramsdotnet,
  SiTypescript,
  SiJavascript,
  SiRedux,
} from 'react-icons/si';
import { TbApi, TbPlugConnected } from 'react-icons/tb';
import { FaAws } from 'react-icons/fa';

export const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: <SiReact /> },
      { name: 'TypeScript', icon: <SiTypescript /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Redux', icon: <SiRedux /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'Bootstrap', icon: <SiBootstrap /> },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'SQL', icon: <SiMysql /> },
      { name: 'REST APIs', icon: <TbApi /> },
      { name: 'GraphQL', icon: <SiGraphql /> },
      { name: 'JWT Authentication', icon: <SiJsonwebtokens /> },
    ],
  },
  {
    title: 'DevOps & Cloud',
    skills: [
      { name: 'AWS', icon: <FaAws /> },
      { name: 'Docker', icon: <SiDocker /> },
      { name: 'CI/CD', icon: <SiGithubactions /> },
      { name: 'Redis', icon: <SiRedis /> },
    ],
  },
  {
    title: 'Tools & Testing',
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'Jest', icon: <SiJest /> },
      { name: 'API Integration', icon: <TbPlugConnected /> },
      { name: 'System Design', icon: <SiDiagramsdotnet /> },
    ],
  },
];

export const projects = [
  {
    title: 'AI Newsletter Platform (AidaJet)',
    period: 'Dec 2024 – June 2025',
    description:
      'An AI-powered newsletter automation platform that generates, schedules, and delivers personalized email campaigns.',
    tags: [
      'MERN',
      'AWS',
      'SES',
      'Redis',
      'AI Automation',
      'Content Generation',
      'Scalable Architecture',
      'Background Jobs',
      'Zoho',
      'Mailchimp',
    ],
    image: '/marketing-automation-dashboard-ui.jpg',
  },
  {
    title: 'Lead Generation Software',
    period: 'Jul 2023 - Dec 2023',
    description:
      'Integrated Facebook, Instagram, and LinkedIn APIs for automation and analytics. Enabled social login, sharing, and real-time updates.',
    tags: ['Facebook API', 'Instagram API', 'LinkedIn API'],
    image: '/social-media-analytics-charts.jpg',
  },
  {
    title: 'Restaurant Website',
    period: 'Jun 2022 - Sep 2022',
    description:
      'Dynamic restaurant website with menu management, order tracking, and responsive design.',
    tags: ['MERN', 'Responsive', 'E-commerce'],
    image: '/restaurant-menu-web-app.jpg',
  },
];

export const experience = [
  {
    company: 'Adglobal360 India Pvt. Ltd',
    role: 'Delivery Engineer',
    period: 'JUL 2025 - Present',
    bullets: [
      'Built scalable REST APIs using Node.js and Express for Mint360 platform.',
      'Worked on microservices architecture for modular and maintainable backend systems.',
      'Deployed and managed applications on AWS (EC2, S3) with CI/CD pipelines.',
      'Optimized database queries and improved API performance.',
      'Implemented JWT-based authentication and integrated third-party APIs.',
    ],
  },
  {
    company: 'Camp Automation, Chennai',
    role: 'Product Developer',
    period: 'Nov 2022 - JUN 2025',
    bullets: [
      'Developed scalable MERN applications and improved user engagement by 30% via frontend revamp.',
      'Integrated Meta Ads and Google Ads APIs for campaign tracking.',
      'Implemented Jest and Mocha, reducing bugs by 40%.',
      'Optimized backend queries, reducing downtime by 40%.',
      'Best Performer Award; redesign increased retention by 25%.',
    ],
  },
  {
    company: 'Pom Tech, Chennai',
    role: 'Software Trainee',
    period: 'Jun 2022 - Nov 2022',
    bullets: [
      'Built frontend and backend features using MERN.',
      'Collaborated with designers to create responsive interfaces.',
      'Improved QA efficiency; cut bug resolution time by 40%.',
    ],
  },
];
