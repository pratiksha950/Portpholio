/**
 * All editable portfolio content lives here.
 * Values marked PLACEHOLDER are intentionally empty — fill them in with real links/details.
 * Anything left as an empty string is shown as "Coming soon" / hidden, never as a fake URL.
 */

export const profile = {
  fullName: 'Salunke Pratiksha Nanasaheb',
  displayFirst: 'Pratiksha',
  displayLast: 'Salunke',
  initials: 'PS',
  role: 'Full Stack Developer',
  location: 'India',
  photo: '/pratiksha.jpg',
  tagline: 'Turning ideas into interactive digital experiences.',
  intro:
    "I'm passionate about software development, web technologies, and creating useful digital solutions, one thoughtful detail at a time.",
  email: 'salunkepratiksha950@gmail.com',
  phone: '+91 7757058749',
  college: 'Pravara Rural Engineering College, Loni',
  github: 'https://github.com/pratiksha950',
  // PLACEHOLDER: add your LinkedIn profile URL, e.g. https://www.linkedin.com/in/your-handle
  linkedin: '',
}

export const navLinks = [
  { label: 'The Story', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Selected Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
]

export const about = {
  label: 'A little about me',
  title: 'The best ideas start with curiosity.',
  body: "I'm a software developer who loves exploring how technology can make everyday experiences more useful, thoughtful, and connected. My journey has taken me from learning programming fundamentals to exploring full-stack development and building projects around real-world needs. I enjoy working on both frontend and backend development, solving problems, and turning ideas into functional applications.",
  highlights: [
    {
      title: 'Curious Mind',
      text: 'Always asking how things work, and how they could work better.',
    },
    {
      title: 'Learning by Building',
      text: 'The fastest way to understand a technology is to make something with it.',
    },
    {
      title: 'Creating for People',
      text: 'Software matters most when it makes someone’s day a little easier.',
    },
  ],
}

export type SkillGroup = {
  name: string
  icon: 'frontend' | 'backend' | 'database' | 'programming' | 'tools'
  items: string[]
}

export const skills: SkillGroup[] = [
  { name: 'Frontend', icon: 'frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'] },
  { name: 'Backend', icon: 'backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { name: 'Database', icon: 'database', items: ['MongoDB'] },
  { name: 'Programming', icon: 'programming', items: ['Java'] },
  { name: 'Tools', icon: 'tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'AWS', 'Axios'] },
]

export type Project = {
  id: string
  name: string
  kind: string
  description: string
  tech: string[]
  mockup: 'alumni' | 'campus' | 'meet' | 'gift'
  // Real screenshot in /public; empty falls back to the designed mockup.
  image?: string
  // PLACEHOLDER: add real URLs. Empty strings render as disabled "Coming soon" buttons.
  liveUrl: string
  githubUrl: string
}

export const projects: Project[] = [
  {
    id: 'alumni-nexus',
    name: 'Alumni Nexus',
    kind: 'Community platform',
    description:
      'A platform connecting students and alumni for mentorship, networking, internships, jobs, referrals and career development.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    mockup: 'alumni',
    image: '/projects/alumni-nexus.png',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'smart-campus',
    name: 'Smart Campus',
    kind: 'Student utility',
    description:
      'Previous-year question papers, stationery shopping, attendance tracking and college resources in one place.',
    tech: ['React.js', 'JavaScript', 'CSS'],
    mockup: 'campus',
    image: '/projects/smart-campus.png',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'connectmeet',
    name: 'ConnectMeet',
    kind: 'Video conferencing',
    description: 'Video conferencing with video calls, real-time chat and meeting features.',
    // Tech stack intentionally left empty until provided.
    tech: [],
    mockup: 'meet',
    image: '/projects/connectmeet.png',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'gift-shop',
    name: 'Personalized Gift Shop',
    kind: 'MERN e-commerce',
    description:
      'A MERN store to browse and customize gifts, upload images, preview designs, manage a cart and place orders.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Axios', 'ImageKit'],
    mockup: 'gift',
    image: '/projects/gift-shop.png',
    liveUrl: '',
    githubUrl: '',
  },
]

export const journey = [
  {
    step: '01',
    title: 'Curiosity Became a Craft',
    text: 'It started with curiosity about how software works — what happens behind a click, a page, an app.',
  },
  {
    step: '02',
    title: 'Learning Across the Stack',
    text: 'Programming fundamentals, then frontend, backend and databases — learning how every layer fits together.',
  },
  {
    step: '03',
    title: 'Building for Real Needs',
    text: 'Turning that knowledge into practical projects that solve real problems for students, alumni and shoppers.',
  },
  {
    step: '04',
    title: 'Always in Progress',
    text: 'Exploring new technologies, cloud computing and sharper problem-solving — the learning never stops.',
  },
]

export const education = {
  institution: 'Pravara Rural Engineering College',
  place: 'Loni, Maharashtra, India',
  degree: 'Bachelor of Engineering (B.E.)',
  branch: 'Electronics and Computer',
  academicYear: '2027',
}

export const resume = {
  file: '/pratiksha-salunke-resume.pdf',
  downloadName: 'Pratiksha-Salunke-Resume.pdf',
  updated: 'October 2026',
  summary:
    'Electronics & Computer Engineering student with a 9.86/10 SGPA, skilled in Java, Data Structures & Algorithms and MERN Stack development, with hands-on AWS exposure.',
  experience: {
    role: 'MERN Stack Developer Intern',
    company: 'RoadToCode',
    period: '12/2025 – 05/2026',
  },
  stack: ['Java', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Socket.IO', 'AWS'],
  highlights: [
    '9.86 SGPA, ranked among top students',
    'Winner of a college-level hackathon',
    '22 Google Cloud Skill Badges',
    '150+ DSA problems solved on LeetCode',
  ],
}

export const contact = {
  title: "Have an idea? Let's build something together.",
  body: "I'd love to hear what you're thinking about. Tell me a little about your idea, and let's start a conversation.",
}
