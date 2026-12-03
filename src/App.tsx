import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from './content/profile';
import { WORLD } from './config/world';
import type { Position, SectionId } from './config/world';
import ProjectDialog from './components/ProjectDialog';
import SectionDialog from './components/SectionDialog';
import ConsoleMenu from './components/ConsoleMenu';
import Exploration from './scene/Exploration';
function readMotionPreference() {
  try { const saved = localStorage.getItem('pixel-desk-reduced-motion');if (saved !== null) return saved === 'true'; } catch { /* Optional storage. */ }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
export default function App() {
  const [reducedMotion, setReducedMotion] = useState(readMotionPreference);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<SectionId | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const projectTrigger = useRef<HTMLElement | null>(null);
  const panelTrigger = useRef<HTMLElement | null>(null);
  const menuTrigger = useRef<HTMLElement | null>(null);
  const positionMemory = useRef<Position>({ ...WORLD.spawn });
  useEffect(() => { document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';document.documentElement.dataset.mode = 'explore'; }, [reducedMotion]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changed = () => { try { if (localStorage.getItem('pixel-desk-reduced-motion') !== null) return; } catch {} setReducedMotion(media.matches); };
    media.addEventListener('change', changed);return () => media.removeEventListener('change', changed);
  }, []);
  const openSection = useCallback((section: SectionId, trigger: HTMLElement | null) => { panelTrigger.current = trigger;setPanel(section); }, []);
  const openMenu = useCallback((trigger: HTMLElement) => { menuTrigger.current = trigger;setMenuOpen(true); }, []);
  function openProject(next: Project, trigger: HTMLElement) { projectTrigger.current = trigger;setProject(next); }
  function changeMotion() { const next = !reducedMotion;setReducedMotion(next);try { localStorage.setItem('pixel-desk-reduced-motion', String(next)); } catch {} }
  return <>
    <a className="skip-link" href="#main">跳转到游戏机</a>
    <main id="main" className="console-stage"><h1 className="visually-hidden">丁彭飞的像素桌面</h1><Exploration paused={Boolean(panel || project || menuOpen)} positionMemory={positionMemory} reducedMotion={reducedMotion} onOpen={openSection} onMenu={openMenu} /></main>
    {menuOpen && <ConsoleMenu reducedMotion={reducedMotion} onMotionChange={changeMotion} returnFocus={menuTrigger.current} onClose={() => setMenuOpen(false)} />}
    {panel && <SectionDialog section={panel} returnFocus={panelTrigger.current} onClose={() => setPanel(null)} onProject={openProject} />}
    {project && <ProjectDialog project={project} returnFocus={projectTrigger.current} onClose={() => setProject(null)} />}
  </>;
}
