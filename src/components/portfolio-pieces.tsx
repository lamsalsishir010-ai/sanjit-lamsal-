import { Atom, Code2, GitBranch, MonitorSmartphone, PenTool, Github, Linkedin, Instagram, ArrowUpRight, ExternalLink, Sparkles, Sun, Cloud, Plus, Check, UserRound } from 'lucide-react';
import type { ReactNode } from 'react';
import { portfolio, safeExternalLink } from '@/lib/portfolio';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
export function SectionHeading({ number, eyebrow, title, accent, description }: { number: string; eyebrow: string; title: string; accent: string; description: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="section-number">{number}</span> {eyebrow}</span><h2>{title} <span className="gradient-text">{accent}</span></h2><p>{description}</p></div>;
}
export function SkillSymbol({ symbol }: { symbol: string }) {
  if (symbol === 'react') return <Atom size={25}/>;
  if (symbol === 'git') return <GitBranch size={24}/>;
  if (symbol === 'screen') return <MonitorSmartphone size={25}/>;
  if (symbol === 'design') return <PenTool size={24}/>;
  return <span>{symbol}</span>;
}
export function SocialLinks({ className = '' }: { className?: string }) {
  return <div className={`social-links ${className}`}>{([{ name: 'GitHub', key: 'github', Icon: Github }, { name: 'LinkedIn', key: 'linkedin', Icon: Linkedin }, { name: 'Instagram', key: 'instagram', Icon: Instagram }] as const).map(({ name, key, Icon }) => {
    const href = safeExternalLink(portfolio.social[key]);
    return href ? <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon size={18}/></a> : <span key={key} className="unconfigured-social" tabIndex={0} aria-label={`${name} link not added yet`} title={`${name} link not added yet`}><Icon size={18}/></span>;
  })}</div>;
}
export function ProfilePlaceholder({ compact = false }: { compact?: boolean }) {
  return <div className={`profile-placeholder ${compact ? 'compact' : ''}`}>{portfolio.profileImage ? <img src={portfolio.profileImage} width={440} height={480} loading="lazy" alt="Sanjit Lamsal"/> : <><div className="portrait-grid"/><div className="profile-monogram">SL<span>.</span></div><span className="portrait-caption"><UserRound size={13}/> Your portrait goes here</span></>}<span className="corner-code">&lt; developer /&gt;</span></div>;
}
export function ProjectMockup({ kind, large = false }: { kind: string; large?: boolean }) {
  return <div className={`project-art project-art-${kind} ${large ? 'large' : ''}`} aria-label={`${kind} project concept preview`} role="img"><div className="mock-browser"><div className="mock-bar"><div className="mock-dots"><i/><i/><i/></div><span>{kind === 'portfolio' ? 'portfolio.design' : kind === 'tasks' ? 'focus.app' : 'weather.app'}</span><ExternalLink size={7}/></div>
    {kind === 'portfolio' ? <div className="mock-portfolio"><div className="mock-nav"><b>SANJIT<span>.</span></b><span>Work　 About　 Contact</span></div><div className="mock-portfolio-content"><div><span className="mock-eyebrow">CREATIVE DEVELOPER</span><h4>Ideas.<br/>Made real<span>.</span></h4><p>Thoughtful digital experiences.</p><span className="mock-pill">Explore my work ↗</span></div><div className="mock-orb"><Code2/></div></div><div className="mock-bottom"><span>DESIGN</span><span>DEVELOP</span><span>CREATE</span></div></div> : kind === 'tasks' ? <div className="mock-tasks"><aside><b><Sparkles size={10}/> focus.</b><span>▦　Overview</span><span>☷　My tasks</span><span>◷　Calendar</span></aside><div className="mock-task-main"><div className="mock-task-title"><b>My workspace</b><span><Plus size={9}/> New task</span></div><p>A little progress, every day.</p><div className="mock-task-stats"><div>12<span>Total tasks</span></div><div>08<span>Completed</span></div><div>04<span>In progress</span></div></div>{['Design a landing page', 'Explore something new', 'Build the next big idea'].map((t, i) => <div className="mock-task-row" key={t}><span className={i === 1 ? 'checked' : ''}>{i === 1 && <Check size={8}/>}</span>{t}<i/></div>)}</div></div> : <div className="mock-weather"><div className="mock-weather-title"><span>☁ weatherly</span><span>Search a city ⌕</span></div><div className="mock-weather-main"><span>YOUR CITY</span><div><b>24°</b><Sun size={49}/></div><p>Mostly sunny</p><small>A beautiful day to explore.</small></div><div className="mock-forecast">{['MON', 'TUE', 'WED', 'THU', 'FRI'].map((d, i) => <div key={d}>{d}{i % 2 ? <Cloud size={14}/> : <Sun size={14}/>}<b>{24 + i}°</b></div>)}</div></div>}
  </div></div>;
}
export function ProjectAction({ url, children, title, kind, github = false }: { url: string; children: ReactNode; title: string; kind: string; github?: boolean }) {
  const href = safeExternalLink(url);
  if (href) return <a className="project-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <Dialog><DialogTrigger asChild><button className="project-link" type="button">{children}</button></DialogTrigger><DialogContent className="project-dialog"><DialogTitle>{github ? `${title} — source code` : `${title} — concept preview`}</DialogTitle><DialogDescription>{github ? 'This is an editable sample project. A GitHub repository has not been added yet.' : 'This is a sample design concept, not a published application. Add your project’s live URL to replace this preview.'}</DialogDescription>{!github && <ProjectMockup kind={kind} large/>}</DialogContent></Dialog>;
}
export function ProjectCards() {
  return <div className="project-grid">{portfolio.projects.map((project, i) => <article className="project-card glass-card reveal" key={project.title}><div className="project-visual">{project.image ? <img src={project.image} width={640} height={420} alt={`${project.title} screenshot`} loading="lazy"/> : <ProjectMockup kind={project.kind}/>}<span className="project-index">0{i + 1}</span></div><div className="project-copy"><span className="project-category">{project.category}<span>Sample concept</span></span><h3>{project.title}<ArrowUpRight size={20}/></h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><ProjectAction url={project.github} kind={project.kind} title={project.title} github><Github size={15}/> GitHub</ProjectAction><ProjectAction url={project.demo} kind={project.kind} title={project.title}>Live Demo <ArrowUpRight size={15}/></ProjectAction></div></div></article>)}</div>;
}
