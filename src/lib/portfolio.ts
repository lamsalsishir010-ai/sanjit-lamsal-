// Edit all personal content here. Empty links stay visibly unconfigured.
export const portfolio = {
  name: 'Sanjit Lamsal',
  domain: 'sanjitlamsal.com.np',
  email: '',
  profileImage: '',
  tagline: 'Curiosity into code. Ideas into experiences.',
  description: 'I enjoy building modern digital experiences, exploring technology, and turning creative ideas into reality.',
  about: "I'm Sanjit, an aspiring developer with a curious mind and a love for creating things on the web. I’m drawn to the place where thoughtful design meets useful technology.",
  ambition: 'My journey is about learning by doing — exploring new tools, solving problems, and growing one project at a time. My goal is to create digital experiences that are as enjoyable to use as they are to build.',
  roles: ['Aspiring Developer', 'Creative Thinker', 'Technology Enthusiast'],
  social: { github: '', linkedin: '', instagram: '' },
  statistics: [
    { label: 'Projects Completed', value: null as number | null },
    { label: 'Technologies Learned', value: null as number | null },
    { label: 'Years of Learning', value: null as number | null },
  ],
  skills: [
    { name: 'HTML', detail: 'Structure & semantics', symbol: '</>', color: 'warm', level: null as number | null },
    { name: 'CSS', detail: 'Styling & layouts', symbol: '#', color: 'blue', level: null as number | null },
    { name: 'JavaScript', detail: 'Interactive experiences', symbol: 'JS', color: 'yellow', level: null as number | null },
    { name: 'React', detail: 'Component-based interfaces', symbol: 'react', color: 'cyan', level: null as number | null },
    { name: 'Tailwind CSS', detail: 'Utility-first styling', symbol: '≈', color: 'cyan', level: null as number | null },
    { name: 'Git & GitHub', detail: 'Version control & collaboration', symbol: 'git', color: 'warm', level: null as number | null },
    { name: 'Responsive Design', detail: 'Experiences for every screen', symbol: 'screen', color: 'violet', level: null as number | null },
    { name: 'UI/UX Fundamentals', detail: 'Design with people in mind', symbol: 'design', color: 'pink', level: null as number | null },
  ],
  projects: [
    { title: 'Personal Portfolio', category: 'WEB DEVELOPMENT', description: 'A personal space to share my journey, ideas, and work with the world.', tags: ['React', 'Tailwind CSS', 'TypeScript'], kind: 'portfolio', image: '', github: '', demo: '', sample: true },
    { title: 'Task Management App', category: 'WEB APPLICATION', description: 'A concept for a focused workspace to organize tasks and bring clarity to your day.', tags: ['React', 'JavaScript', 'CSS'], kind: 'tasks', image: '', github: '', demo: '', sample: true },
    { title: 'Weather Dashboard', category: 'INTERFACE DESIGN', description: 'A concept for a clean, at-a-glance weather experience with a thoughtful interface.', tags: ['JavaScript', 'API', 'CSS'], kind: 'weather', image: '', github: '', demo: '', sample: true },
  ],
  education: [
    { institution: 'Your educational institution', program: 'Degree or program', dates: 'Add academic dates', description: 'Add your field of study, interests, and a little about your educational journey.' },
    { institution: 'Your learning platform', program: 'Courses & self-directed learning', dates: 'Add learning dates', description: 'Share the courses, resources, or topics that are helping you grow.' },
  ],
};
export const sections = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'];
export function safeExternalLink(value: string): string | null {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : null; } catch { return null; }
}
