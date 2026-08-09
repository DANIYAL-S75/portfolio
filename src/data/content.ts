import type { Education, Experience, Project, ProjectCategory, SkillGroup, SocialLink, Stat, TimelineEvent } from '../types'

export const profile = {
  name: 'Daniyal S',
  title: 'Software / Flutter Developer',
  shortTitle: 'Software & Flutter Developer',
  intro:
    'Computer Science Engineering student passionate about building mobile applications, web applications, AI-powered systems, and practical software solutions.',
  heroText:
    'Computer Science Engineering student building practical mobile, web, and AI-powered applications.',
  location: 'Tenkasi, Tamil Nadu, India',
  email: 'daniyal7566@gmail.com',
  phone: '8668178566',
  status: 'Open to Software & Flutter Opportunities',
  linkedin: 'https://linkedin.com/in/daniyal-s-b28125325',
  github: 'https://github.com/DANIYAL-S75',
  // Update this path when the final resume PDF is added to /public.
  resumeUrl: '/resume.pdf',
}

export const navLinks: { label: string; href: string }[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const aboutParagraphs: string[] = [
  'I am a Computer Science Engineering student at Einstein College of Engineering with hands-on experience building cross-platform mobile apps, responsive web applications, and AI-powered tools.',
  'My work centers on Flutter and Dart for mobile development, alongside Python, Java, and JavaScript for software and web projects. I enjoy turning practical problems into clean, working software — from expense trackers and smart systems to AI chatbots inside full-stack apps.',
  'With a strong foundation in Firebase, SQL, Git, and modern development practices, I am looking for opportunities where I can learn, contribute, and build meaningful products.',
]

export const aboutTools: string[] = [
  'Flutter',
  'Dart',
  'Python',
  'Java',
  'JavaScript',
  'Firebase',
  'SQL',
  'Git & GitHub',
]

export const softSkills: string[] = [
  'Problem-solving',
  'Teamwork',
  'Communication',
  'Quick Learner',
  'Adaptability',
  'Time Management',
]

export const stats: Stat[] = [
  { value: '2023–2027', label: 'B.E. Computer Science & Engineering' },
  { value: '5', label: 'Major Projects' },
  { value: '2', label: 'Internship Experiences' },
  { value: '1st', label: 'Hackathon Prize' },
]

export const skillGroups: SkillGroup[] = [
  { title: 'Programming Languages', skills: ['Python', 'Java', 'Dart'] },
  { title: 'Mobile Development', skills: ['Flutter'] },
  { title: 'Web Development', skills: ['HTML', 'CSS', 'JavaScript'] },
  { title: 'Database', skills: ['SQL', 'SQLite', 'Firebase Firestore'] },
  { title: 'Development Tools', skills: ['Git', 'GitHub', 'VS Code', 'Android Studio'] },
  { title: 'AI / API', skills: ['OpenRouter', 'Gemini API', 'AI chatbot integration'] },
]

export const projects: Project[] = [
  {
    id: 'campushub',
    title: 'CampusHub AI',
    tagline: 'Smart College Management System',
    description:
      'AI-powered college management application with role-based authentication and smart academic management features.',
    categories: ['flutter', 'ai'],
    stack: ['Flutter', 'Firebase Authentication', 'Firestore', 'OpenRouter / Gemini API'],
    features: [
      'Admin dashboard',
      'Faculty dashboard',
      'Student interface',
      'Role-based authentication',
      'AI chatbot',
      'Attendance management',
      'Notices',
      'Real-time Firebase synchronization',
    ],
    period: '2026',
    github: '',
    demo: '',
    visual: 'campus',
    featured: true,
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker App',
    description:
      'Flutter-based expense management application designed to help users track and analyze daily spending.',
    categories: ['flutter'],
    stack: ['Flutter', 'Dart', 'SQLite'],
    features: [
      'Add expenses',
      'Expense categories',
      'Search and filtering',
      'Calendar view',
      'Charts',
      'Notifications',
      'PDF export',
      'Excel export',
      'Local database',
    ],
    period: '09-06-2026 to 29-06-2026',
    github: '',
    demo: '',
    visual: 'expense',
  },
  {
    id: 'smart-bus',
    title: 'Smart Bus Tracking in Madurai',
    description:
      'Smart transportation system concept designed for tracking buses, managing routes, and improving passenger convenience.',
    categories: ['other'],
    stack: ['Concept', 'Route planning', 'Passenger tools'],
    features: [
      'Live bus tracking concept',
      'Route management',
      'Passenger convenience',
      'Transportation planning',
    ],
    period: 'BizNovexa 2026',
    github: '',
    demo: '',
    visual: 'bus',
  },
  {
    id: 'blog-site',
    title: 'Blog Site with Comment Section',
    description:
      'Responsive web application allowing users to read blogs and post comments.',
    categories: ['web'],
    stack: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    features: ['Responsive UI', 'Blog content', 'Comment section', 'Database integration'],
    period: '15-09-2025 to 09-10-2025',
    github: '',
    demo: '',
    visual: 'blog',
  },
  {
    id: 'weather-station',
    title: 'Weather Station',
    description:
      'Weather monitoring project displaying environmental information collected from sensors.',
    categories: ['iot'],
    stack: ['IoT', 'Sensors', 'Data display'],
    features: ['Sensor data collection', 'Environmental monitoring', 'Live data display'],
    period: '2024',
    github: '',
    demo: '',
    visual: 'weather',
  },
]

export const projectFilters: { label: string; value: 'all' | ProjectCategory }[] = [
  { label: 'All', value: 'all' },
  { label: 'Flutter', value: 'flutter' },
  { label: 'Web', value: 'web' },
  { label: 'AI', value: 'ai' },
  { label: 'IoT', value: 'iot' },
  { label: 'Other', value: 'other' },
]

export const experiences: Experience[] = [
  {
    company: 'Litz Tech',
    role: 'Mobile App Development Intern',
    period: '09-06-2026 to 29-06-2026',
    points: [
      'Developed cross-platform mobile applications using Flutter and Dart',
      'Integrated Firebase Authentication, Firestore, and REST APIs',
      'Built responsive UI and implemented CRUD functionality',
      'Performed testing, debugging, and performance optimization',
      'Collaborated using Git and Agile development practices',
    ],
  },
  {
    company: 'IBM SkillsBuild',
    role: 'IBM Cognos Analytics Virtual Intern',
    period: '29-12-2025 to 09-02-2026',
    points: [
      'Built interactive dashboards and business intelligence reports',
      'Performed data analysis and visualization using IBM Cognos Analytics',
      'Worked with KPIs, data modeling, and reporting techniques',
      'Extracted business insights to support informed decision-making',
      'Enhanced analytical and problem-solving skills',
    ],
  },
]

export const education: Education[] = [
  {
    school: 'Einstein College of Engineering, Tirunelveli',
    degree: 'B.E. Computer Science and Engineering',
    period: '2023 – 2027',
    detail: 'CGPA: 6.93',
  },
  {
    school: 'Government Higher Secondary School, Sambavarvadakarai',
    degree: 'HSC',
    period: '2021 – 2023',
    detail: 'Percentage: 53%',
  },
]

export const achievements = {
  primary: {
    title: '1st Prize – BizNovexa 2026 Hackathon',
    org: 'Ramco Institute of Technology',
    detail: 'Smart Bus Tracking in Madurai',
  },
  secondary: {
    title: 'Inter College Events Website Design and Quiz Competition',
    org: 'Inter-college event',
    detail: 'Website design and quiz competition',
  },
}

export const certifications: string[] = [
  'Microsoft Office',
  'Advanced Python Programming',
  'IBM Cognos Analytics',
  'Continuous Integration & Delivery (DevOps)',
  'Young Entrepreneur Empowered by AI',
]

export const journey: TimelineEvent[] = [
  {
    year: '2023',
    title: 'Started B.E. Computer Science & Engineering',
    description: 'Began my Computer Science Engineering degree at Einstein College of Engineering.',
  },
  {
    year: '2024',
    title: 'Weather Station project',
    description: 'Built a sensor-driven weather monitoring project.',
  },
  {
    year: '2025',
    title: 'Blog project + IBM Cognos internship',
    description: 'Built a blog site with comments and completed the IBM SkillsBuild virtual internship.',
  },
  {
    year: '2026',
    title: 'Internship, apps & 1st place at BizNovexa',
    description:
      'Expense Tracker, CampusHub AI and Smart Bus Tracking; Litz Tech internship; 1st Prize at BizNovexa 2026 Hackathon.',
  },
]

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/DANIYAL-S75', handle: 'DANIYAL-S75' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/daniyal-s-b28125325', handle: 'daniyal-s' },
  { label: 'Email', href: 'mailto:daniyal7566@gmail.com', handle: 'daniyal7566@gmail.com' },
]

export const developerMode = {
  mode: true,
  stack: 'Flutter + Firebase + AI',
  status: 'building...',
}
