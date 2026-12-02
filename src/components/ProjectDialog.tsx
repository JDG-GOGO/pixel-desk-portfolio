import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { CalendarDays, FolderGit2, Globe, UserRound, X } from 'lucide-react';
import type { Project } from '../content/profile';
import ProjectArtwork from './ProjectArtwork';
import { restoreFocus } from '../scene/physics';

export default function ProjectDialog({ project, returnFocus, modeControl, onClose }: { project: Project; returnFocus: HTMLElement | null; modeControl?: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      restoreFocus(returnFocus);
    };
  }, [returnFocus]);

  return <dialog className="project-dialog" ref={ref} aria-labelledby="project-dialog-title" onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose(); } }}>
    <div className="dialog-header"><span>项目档案 <span className="pending-inline">资料待完善</span></span><div className="dialog-toolbar">{modeControl}<button className="icon-button" aria-label="关闭项目详情" autoFocus onClick={onClose}><X size={22} /></button></div></div>
    <div className="dialog-scroll">
      <p className="eyebrow">{project.category} / PROJECT</p><h2 id="project-dialog-title">{project.title}</h2><p className="dialog-summary">{project.summary}</p>
      <div className="project-meta"><span><CalendarDays size={17} />{project.date}</span><span><UserRound size={17} />{project.role}</span></div>
      <ProjectArtwork project={project} />
      <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      {([{ title: '项目背景', text: project.background }, { title: '个人贡献', text: project.contribution }, { title: '技术方案', text: project.solution }, { title: '成果与证据', text: project.result }]).map(item => <section className="detail-section" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></section>)}
      <div className="project-external">{project.repository ? <a className="button button-dark" href={project.repository} target="_blank" rel="noreferrer"><FolderGit2 size={18} />查看代码</a> : <span><FolderGit2 size={18} />代码仓库待补充</span>}{project.demo ? <a className="button button-light" href={project.demo} target="_blank" rel="noreferrer"><Globe size={18} />在线演示</a> : <span><Globe size={18} />在线演示待补充</span>}</div>
      <button className="button button-dark dialog-done" onClick={onClose}>返回项目列表</button>
    </div>
  </dialog>;
}
