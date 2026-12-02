import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import type { SectionId } from '../config/world';
import type { Project } from '../content/profile';
import { locations } from '../config/world';
import { restoreFocus } from '../scene/physics';
import ProfileSections from './ProfileSections';

export default function SectionDialog({ section, returnFocus, modeControl, onClose, onProject }: { section: SectionId; returnFocus: HTMLElement | null; modeControl: ReactNode; onClose: () => void; onProject: (project: Project, trigger: HTMLElement) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const location = locations.find(item => item.id === section)!;
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    dialog.showModal();document.body.style.overflow = 'hidden';
    return () => { dialog.close();document.body.style.overflow = overflow;restoreFocus(returnFocus); };
  }, [returnFocus]);
  return <dialog className="section-dialog" ref={ref} aria-label={`${location.label}内容面板`} onCancel={event => { event.preventDefault();onClose(); }}>
    <div className="dialog-header"><span>{location.subtitle}</span><div className="dialog-toolbar">{modeControl}<button className="icon-button" aria-label="关闭内容面板" autoFocus onClick={onClose}><X size={22} /></button></div></div>
    <div className="section-dialog-scroll"><ProfileSections section={section} onProject={onProject} /></div>
    <div className="section-dialog-footer"><span>Esc 关闭，返回上一个位置</span><button className="button button-dark" onClick={onClose}>关闭并返回</button></div>
  </dialog>;
}
