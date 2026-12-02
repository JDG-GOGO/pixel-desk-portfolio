import type { Project } from '../content/profile';

export default function ProjectArtwork({ project }: { project: Project }) {
  if (project.image) return <div className={`project-art ${project.theme}`}><img src={project.image} alt={`${project.title}项目配图`} /></div>;
  return <div className={`project-art ${project.theme}`} aria-label="原创装饰图，真实项目配图待补充" role="img">
    <span className="art-label">{project.category.toUpperCase()} / PREVIEW</span>
    {project.theme === 'mint' ? <div className="art-window"><div className="art-window-bar"><i /><i /><i /></div><div className="art-window-content"><div className="art-pixel-flower"><i /><b /><span /></div><div className="art-lines"><i /><i /><i /></div></div><span className="art-window-tag">HELLO, IDEAS.</span></div>
      : project.theme === 'sand' ? <div className="art-layout"><div className="layout-sidebar"><i /><i /><i /></div><div className="layout-main"><i /><div className="layout-chart"><b /><b /><b /><b /><b /></div><div className="layout-bottom"><i /><i /></div></div></div>
      : <div className="art-cartridge"><div className="cartridge-top" /><div className="cartridge-sticker"><span>IDEA<br />IN PROGRESS</span><div className="cartridge-stars">✦ &nbsp; ✦</div></div><div className="cartridge-bottom" /></div>}
    <span className="art-placeholder">项目配图待补充</span>
  </div>;
}
