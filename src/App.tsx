import { useEffect, useRef, useState } from 'react';
import { BookOpen, BriefcaseBusiness, Check, Download, Github, Mail, MapPin, Menu, MessageCircle, Monitor, Plus, Sparkles, X } from 'lucide-react';
import { profile } from './content/profile';
import type { Project } from './content/profile';
import GameConsole from './components/GameConsole';
import ProjectArtwork from './components/ProjectArtwork';
import ProjectDialog from './components/ProjectDialog';
import { PixelPerson } from './components/PixelWorld';

const navigation = [{ id: 'about', label: '关于我' }, { id: 'skills', label: '技能' }, { id: 'projects', label: '项目' }, { id: 'experience', label: '经历' }, { id: 'contact', label: '联系' }];

function readMotionPreference() {
  try { const saved = localStorage.getItem('pixel-desk-reduced-motion'); if (saved !== null) return saved === 'true'; } catch { /* Storage is optional. */ }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function ResumeButton({ light = false }: { light?: boolean }) {
  return profile.resumeUrl ? <a className={`button ${light ? 'button-light' : 'button-dark'}`} href={profile.resumeUrl} download><Download size={17} />下载简历</a> : <button className={`button ${light ? 'button-light' : 'button-dark'} resume-disabled`} disabled title="尚未提供真实 PDF 简历"><Download size={17} />简历待上传</button>;
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(readMotionPreference);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [project, setProject] = useState<Project | null>(null);
  const projectTrigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';
  }, [reducedMotion]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => { try { if (localStorage.getItem('pixel-desk-reduced-motion') !== null) return; } catch { /* Use the system preference. */ } setReducedMotion(media.matches); };
    media.addEventListener('change', changed);
    return () => media.removeEventListener('change', changed);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
    navigation.forEach(item => { const section = document.getElementById(item.id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  function changeMotion() {
    setReducedMotion(value => { try { localStorage.setItem('pixel-desk-reduced-motion', String(!value)); } catch { /* Reading remains available. */ } return !value; });
  }

  return <>
    <a className="skip-link" href="#main">跳转到主要内容</a>
    <header className="site-header"><div className="header-inner">
      <a href="#top" className="wordmark" aria-label="像素桌面，返回首页"><span className="brand-icon" aria-hidden="true"><i /><i /><i /><i /></span><span>PIXEL DESK<span className="brand-chinese">像素桌面</span></span></a>
      <nav className="desktop-nav" aria-label="内容目录">{navigation.map(item => <a href={`#${item.id}`} key={item.id} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}</nav>
      <div className="header-actions"><ResumeButton /><button className="icon-button mobile-menu-toggle" aria-label={menuOpen ? '关闭内容目录' : '打开内容目录'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
    </div>{menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="手机内容目录">{navigation.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}</nav>}</header>
    <main id="main">
      <section className="hero section-shell" id="top">
        <div className="hero-copy"><div className="hero-kicker"><span className="mini-tag">个人作品集</span><span>PERSONAL PORTFOLIO</span></div><div className="hero-identity"><span>{profile.name}</span><span className="identity-separator" />{profile.role}</div>
          <h1>用作品，<br />介绍<span className="hero-underlined">我自己<span aria-hidden="true">✦</span></span>。</h1>
          <p className="hero-description">欢迎来到我的像素桌面。<br />关于我、做过的事，以及还在生长的想法，<br className="desktop-break" />都从这里开始。</p>
          <div className="hero-buttons"><a className="button button-dark" href="#projects"><BriefcaseBusiness size={18} />查看我的项目</a><a className="button button-outline" href="#about"><BookOpen size={18} />开始认识我</a></div>
          <p className="draft-note"><span className="draft-mark" aria-hidden="true" />当前为演示版，个人资料待完善</p>
        </div><GameConsole />
        <div className="hero-bottom"><span>保持好奇，认真创造。</span><div className="reading-status"><BookOpen size={15} />当前为快速阅读页面</div><a href="#about" className="scroll-hint">向下了解更多<span aria-hidden="true">⌄</span></a></div>
      </section>

      <section id="about" className="about section-shell section-block"><div className="section-heading"><span className="eyebrow">ABOUT ME</span><h2>很高兴，在这里遇见你。</h2></div>
        <div className="about-grid"><div className="profile-card"><div className="avatar-pixel"><svg viewBox="0 0 84 84" role="img" aria-label="原创像素头像占位"><rect width="84" height="84" rx="8" fill="#dbe5ce" /><PixelPerson x={22} y={10} scale={2.1} /></svg><span className="avatar-star" aria-hidden="true">✦</span></div><div><h3>{profile.name}</h3><p>{profile.role}</p></div><span className="profile-card-label">PROFILE / 资料待填写</span></div>
          <div className="about-copy"><p>{profile.introduction}</p><div className="profile-facts"><span><MapPin size={17} />{profile.location}</span><span><BriefcaseBusiness size={17} />{profile.availability}</span></div><div className="about-footnote"><span aria-hidden="true">✳</span><p>真实的经历，比漂亮的标签更有说服力。<br /><span>个人资料补齐后，这里将呈现完整的自我介绍。</span></p></div></div></div>
      </section>

      <section id="skills" className="skills section-shell section-block"><div className="section-heading heading-with-aside"><div><span className="eyebrow">MY TOOLBOX</span><h2>把想法落地的工具箱。</h2></div><p>技能如何使用，比罗列名称更重要。<br />以下能力信息待补充。</p></div>
        <div className="skills-list">{profile.skills.map((skill, index) => <article className="skill-row" key={skill.category}><div className={`skill-icon skill-icon-${index}`} aria-hidden="true">{index === 0 ? <Monitor size={25} /> : index === 1 ? <Plus size={27} /> : <MessageCircle size={25} />}</div><div className="skill-name"><h3>{skill.category}</h3><span>{skill.subtitle}</span></div><p>{skill.description}</p><div className="tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section id="projects" className="projects section-shell section-block"><div className="section-heading heading-with-aside"><div><span className="eyebrow">SELECTED WORK</span><h2>一些想法，一些作品。</h2></div><p>从问题出发，让过程与结果说话。<br />点击卡片查看项目档案。</p></div><div className="projects-grid">{profile.projects.map(item => <article className="project-card" key={item.id}><button className="project-open" onClick={event => { projectTrigger.current = event.currentTarget; setProject(item); }} aria-label={`查看${item.title}详情`}><ProjectArtwork project={item} /><div className="project-card-content"><div className="project-category"><span>{item.category}</span><span>资料待补充</span></div><h3>{item.title}</h3><p>{item.summary}</p><div className="project-card-bottom"><div className="tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-plus" aria-hidden="true"><Plus size={21} /></span></div></div></button></article>)}</div>
      </section>

      <section id="experience" className="experience section-shell section-block"><div className="experience-layout"><div className="section-heading"><span className="eyebrow">THE JOURNEY</span><h2>每一段经历，<br />都留下点什么。</h2><p>教育、工作与实践，<br />串起不断成长的路径。</p></div><div className="timeline">{profile.experience.map(item => <article className="timeline-item" key={item.type}><div className="timeline-marker" aria-hidden="true" /><div className="timeline-meta"><span>{item.type}</span><span>{item.date}</span></div><h3>{item.organization}</h3><p className="timeline-role">{item.role}</p><p>{item.description}</p></article>)}</div></div></section>

      <section id="contact" className="contact section-shell"><div className="contact-inner"><div className="contact-copy"><span className="eyebrow">LET’S CONNECT</span><h2>下一段故事，<br />从一次交流开始。</h2><p>欢迎聊聊工作机会、项目合作，<br />或一个有意思的想法。</p><ResumeButton light /></div><div className="contact-channels">{profile.contacts.map((contact, index) => { const content = <><span className="contact-icon">{index === 0 ? <Mail size={20} /> : index === 1 ? <Github size={20} /> : <MessageCircle size={20} />}</span><span><strong>{contact.label}</strong><span>{contact.value}</span></span>{contact.href && <span className="contact-link-label">访问</span>}</>; return contact.href ? <a className="contact-channel" key={contact.label} href={contact.href} target="_blank" rel="noreferrer">{content}</a> : <div className="contact-channel" key={contact.label}>{content}</div>; })}<p className="contact-pending">联系方式补齐后，将在这里开放联系入口。</p></div></div></section>
    </main>
    <footer className="site-footer section-shell"><div><a className="footer-brand" href="#top">PIXEL DESK <Sparkles size={15} /></a><p>© 2026 个人作品集演示版 · 资料待完善</p></div><div className="footer-tools"><button className="motion-toggle" role="switch" aria-checked={reducedMotion} onClick={changeMotion}><span className="switch-track"><span>{reducedMotion && <Check size={10} />}</span></span>减少动态效果</button><span>更新于 {profile.lastUpdated}</span></div></footer>
    {project && <ProjectDialog project={project} returnFocus={projectTrigger.current} onClose={() => setProject(null)} />}
  </>;
}
