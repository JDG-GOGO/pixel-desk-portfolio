import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, BriefcaseBusiness, Check, Gamepad2, Menu, Sparkles, X } from 'lucide-react';
import { profile } from './content/profile';
import type { Project } from './content/profile';
import { locations, WORLD } from './config/world';
import type { Position, SectionId } from './config/world';
import GameConsole from './components/GameConsole';
import ProfileSections from './components/ProfileSections';
import ProjectDialog from './components/ProjectDialog';
import SectionDialog from './components/SectionDialog';
import ResumeButton from './components/ResumeButton';
import Exploration from './scene/Exploration';

type Mode = 'explore' | 'quick';
function readMotionPreference() {
  try { const saved = localStorage.getItem('pixel-desk-reduced-motion');if (saved !== null) return saved === 'true'; } catch { /* Optional storage. */ }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function initialMode(): Mode {
  try { const saved = localStorage.getItem('pixel-desk-mode');if (saved === 'explore' || saved === 'quick') return saved; } catch { /* Optional storage. */ }
  return readMotionPreference() ? 'quick' : 'explore';
}

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(readMotionPreference);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId>('about');
  const [panel, setPanel] = useState<SectionId | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const projectTrigger = useRef<HTMLElement | null>(null);
  const panelTrigger = useRef<HTMLElement | null>(null);
  const positionMemory = useRef<Position>({ ...WORLD.spawn });
  const pendingScroll = useRef<SectionId | null>(null);
  useEffect(() => { document.documentElement.dataset.motion = reducedMotion || mode === 'quick' ? 'reduced' : 'full';document.documentElement.dataset.mode = mode; }, [reducedMotion, mode]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => {
      try { if (localStorage.getItem('pixel-desk-reduced-motion') !== null) return; } catch { /* Follow system setting. */ }
      setReducedMotion(media.matches);
      try { if (localStorage.getItem('pixel-desk-mode') !== null) return; } catch { /* No explicit mode. */ }
      if (media.matches) setMode('quick');
    };
    media.addEventListener('change', changed);return () => media.removeEventListener('change', changed);
  }, []);
  useEffect(() => {
    if (mode !== 'quick') return;
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id as SectionId); }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
    locations.forEach(item => { const section = document.getElementById(item.id);if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, [mode]);
  useEffect(() => {
    if (panel || project || !pendingScroll.current) return;
    const section = pendingScroll.current;pendingScroll.current = null;
    const frame = requestAnimationFrame(() => {
      if (mode === 'quick') document.getElementById(section)?.scrollIntoView({ block: 'start', behavior: 'instant' });
      else { window.scrollTo({ top: 0, behavior: 'instant' });document.querySelector<HTMLElement>('[data-game-focus]')?.focus({ preventScroll: true }); }
    });
    return () => cancelAnimationFrame(frame);
  }, [mode, panel, project]);
  const openSection = useCallback((section: SectionId, trigger: HTMLElement | null) => {
    setActive(section);panelTrigger.current = trigger;setPanel(section);setMenuOpen(false);
  }, []);
  function openProject(next: Project, trigger: HTMLElement) { setActive('projects');projectTrigger.current = trigger;setProject(next); }
  function changeMode(next: Mode) {
    if (next === mode) return;
    pendingScroll.current = active;setMode(next);setMenuOpen(false);
    try { localStorage.setItem('pixel-desk-mode', next); } catch { /* Saving is optional. */ }
  }
  function changeMotion() {
    const next = !reducedMotion;setReducedMotion(next);
    try { localStorage.setItem('pixel-desk-reduced-motion', String(next)); } catch { /* Saving is optional. */ }
    if (next) changeMode('quick');
  }
  const modeControl = <div className="mode-toggle" role="group" aria-label="浏览模式"><button aria-pressed={mode === 'explore'} onClick={() => changeMode('explore')}><Gamepad2 size={16} />探索模式</button><button aria-pressed={mode === 'quick'} onClick={() => changeMode('quick')}><BookOpen size={16} />快速阅读</button></div>;
  return <>
    <a className="skip-link" href="#main">跳转到主要内容</a>
    <header className="site-header"><div className="header-inner">
      <a href="#main" className="wordmark" aria-label="像素桌面，返回首页"><span className="brand-icon" aria-hidden="true"><i /><i /><i /><i /></span><span>PIXEL DESK<span className="brand-chinese">像素桌面</span></span></a>
      <nav className="desktop-nav" aria-label="内容目录">{locations.map(item => <a href={`#${item.id}`} key={item.id} aria-current={active === item.id ? 'location' : undefined} onClick={event => { setActive(item.id);if (mode === 'explore') { event.preventDefault();openSection(item.id, event.currentTarget); } }}>{item.label}</a>)}</nav>
      <div className="header-actions">{modeControl}<ResumeButton /><button className="icon-button mobile-menu-toggle" aria-label={menuOpen ? '关闭内容目录' : '打开内容目录'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
    </div>{menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="内容目录">{locations.map(item => <a key={item.id} href={`#${item.id}`} onClick={event => { if (mode === 'explore') { event.preventDefault();openSection(item.id, event.currentTarget); } else setMenuOpen(false); }}>{item.label}</a>)}</nav>}</header>
    <main id="main">
      {mode === 'explore' && <Exploration paused={Boolean(panel || project)} positionMemory={positionMemory} selected={active} reducedMotion={reducedMotion} onOpen={openSection} onRead={() => changeMode('quick')} />}
      <div className="quick-content" hidden={mode !== 'quick'}>
        <section className="hero section-shell" id="top"><div className="hero-copy"><div className="hero-kicker"><span className="mini-tag">个人作品集</span><span>PERSONAL PORTFOLIO</span></div><div className="hero-identity"><span>{profile.name}</span><span className="identity-separator" />{profile.role}</div><h1>用作品，<br />介绍<span className="hero-underlined">我自己<span aria-hidden="true">✦</span></span>。</h1><p className="hero-description">欢迎来到我的像素桌面。<br />关于我、做过的事，以及还在生长的想法，<br className="desktop-break" />都从这里开始。</p><div className="hero-buttons"><a className="button button-dark" href="#projects"><BriefcaseBusiness size={18} />查看我的项目</a><a className="button button-outline" href="#about"><BookOpen size={18} />开始认识我</a></div><p className="draft-note"><span className="draft-mark" aria-hidden="true" />当前为演示版，个人资料待完善</p></div><GameConsole /><div className="hero-bottom"><span>保持好奇，认真创造。</span><div className="reading-status"><BookOpen size={15} />快速阅读 · 内容立即可读</div><a href="#about" className="scroll-hint">向下了解更多<span aria-hidden="true">⌄</span></a></div></section>
        <ProfileSections onProject={openProject} />
      </div>
    </main>
    <footer className="site-footer section-shell"><div><a className="footer-brand" href="#main">PIXEL DESK <Sparkles size={15} /></a><p>© 2026 个人作品集演示版 · 资料待完善</p></div><div className="footer-tools"><button className="motion-toggle" role="switch" aria-checked={reducedMotion} onClick={changeMotion}><span className="switch-track"><span>{reducedMotion && <Check size={10} />}</span></span>减少动态效果</button><span>更新于 {profile.lastUpdated}</span></div></footer>
    {panel && <SectionDialog section={panel} returnFocus={panelTrigger.current} modeControl={modeControl} onClose={() => setPanel(null)} onProject={openProject} />}
    {project && <ProjectDialog project={project} returnFocus={projectTrigger.current} modeControl={modeControl} onClose={() => setProject(null)} />}
  </>;
}
