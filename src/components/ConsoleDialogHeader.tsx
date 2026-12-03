import { Clock3, FolderOpen, Mail, Settings2, UserRound, Wrench, X } from 'lucide-react';
import type { SectionId } from '../config/world';

const symbols = { about: UserRound, skills: Wrench, projects: FolderOpen, experience: Clock3, contact: Mail, settings: Settings2 };

export default function ConsoleDialogHeader({ title, subtitle, kind, closeLabel, onClose, titleId, badge }: {
  title: string;
  subtitle: string;
  kind: SectionId | 'settings';
  closeLabel: string;
  onClose: () => void;
  titleId?: string;
  badge?: string;
}) {
  const Symbol = symbols[kind];
  return <div className="dialog-header console-dialog-header">
    <div className="archive-heading">
      <span className="archive-icon" aria-hidden="true"><Symbol size={21} strokeWidth={1.7} /></span>
      <div className="archive-heading-copy"><span className="archive-kicker">{subtitle}</span><strong id={titleId}>{title}</strong></div>
      {badge && <span className="archive-badge">{badge}</span>}
    </div>
    <button className="icon-button archive-close" aria-label={closeLabel} autoFocus onClick={onClose}><X size={22} /></button>
  </div>;
}
