import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Menu, Sparkles, X } from 'lucide-react';
import { profile } from './content/profile';
import type { Project } from './content/profile';
import { locations, WORLD } from './config/world';
import type { Position, SectionId } from './config/world';
import ProjectDialog from './components/ProjectDialog';
import SectionDialog from './components/SectionDialog';
import ResumeButton from './components/ResumeButton';
import Exploration from './scene/Exploration';
function readMotionPreference() {
  try { const saved = localStorage.getItem('pixel-desk-reduced-motion');if (saved !== null) return saved === 'true'; } catch { /* Optional storage. */ }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
export default function App() {
  const [reducedMotion, setReducedMotion] = useState(readMotionPreference);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId>('about');
  const [panel, setPanel] = useState<SectionId | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const projectTrigger = useRef<HTMLElement | null>(null);
  const panelTrigger = useRef<HTMLElement | null>(null);
  const positionMemory = useRef<Position>({ ...WORLD.spawn });
  useEffect(() => { document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';document.documentElement.dataset.mode = 'explore'; }, [reducedMotion]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => { try { if (localStorage.getItem('pixel-desk-reduced-motion') !== null) return; } catch {} setReducedMotion(media.matches); };
    media.addEventListener('change', changed);return () => media.removeEventListener('change', changed);
  }, []);
  const openSection = useCallback((section: SectionId, trigger: HTMLElement | null) => { setActive(section);panelTrigger.current = trigger;setPanel(section);setMenuOpen(false); }, []);
  function openProject(next: Project, trigger: HTMLElement) { setActive('projects');projectTrigger.current = trigger;setProject(next); }
  function changeMotion() { const next = !reducedMotion;setReducedMotion(next);try { localStorage.setItem('pixel-desk-reduced-motion', String(next)); } catch {} }
  return <>
    <a className="skip-link" href="#main">跳转到主要内容</a>
    <header className="site-header"><div className="header-inner">
      <a href="#main" className="wordmark" aria-label="像素桌面，返回首页"><span className="brand-icon" aria-hidden="true"><i /><i /><i /><i /></span><span>PIXEL DESK<span className="brand-chinese">像素桌面</span></span></a>
      <nav className="desktop-nav" aria-label="内容目录">{locations.map(item => <a href={`#${item.id}`} key={item.id} aria-current={active === item.id ? 'location' : undefined} onClick={event => { event.preventDefault();openSection(item.id, event.currentTarget); }}>{item.label}</a>)}</nav>
      <div className="header-actions"><ResumeButton /><button className="icon-button mobile-menu-toggle" aria-label={menuOpen ? '关闭内容目录' : '打开内容目录'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
    </div>{menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="内容目录">{locations.map(item => <a key={item.id} href={`#${item.id}`} onClick={event => { event.preventDefault();openSection(item.id, event.currentTarget); }}>{item.label}</a>)}</nav>}</header>
    <main id="main"><Exploration paused={Boolean(panel || project)} positionMemory={positionMemory} selected={active} reducedMotion={reducedMotion} onOpen={openSection} /></main>
    <footer className="site-footer section-shell"><div><a className="footer-brand" href="#main">PIXEL DESK <Sparkles size={15} /></a><p>© 2026 丁彭飞 · 个人作品集</p></div><div className="footer-tools"><button className="motion-toggle" role="switch" aria-checked={reducedMotion} onClick={changeMotion}><span className="switch-track"><span>{reducedMotion && <Check size={10} />}</span></span>减少动态效果</button><span>更新于 {profile.lastUpdated}</span></div></footer>
    {panel && <SectionDialog section={panel} returnFocus={panelTrigger.current} onClose={() => setPanel(null)} onProject={openProject} />}
    {project && <ProjectDialog project={project} returnFocus={projectTrigger.current} onClose={() => setProject(null)} />}
  </>;
}
