import { Download } from 'lucide-react';
import { profile } from '../content/profile';

export default function ResumeButton({ light = false }: { light?: boolean }) {
  return profile.resumeUrl ? <a className={`button ${light ? 'button-light' : 'button-dark'}`} href={profile.resumeUrl} download><Download size={17} />下载简历</a> : <button className={`button ${light ? 'button-light' : 'button-dark'} resume-disabled`} disabled title="尚未提供真实 PDF 简历"><Download size={17} />简历待上传</button>;
}
