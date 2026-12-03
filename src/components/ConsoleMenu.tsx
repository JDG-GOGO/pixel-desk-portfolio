import { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { restoreFocus } from '../scene/physics';
import ResumeButton from './ResumeButton';
import ConsoleDialogHeader from './ConsoleDialogHeader';

export default function ConsoleMenu({ reducedMotion, onMotionChange, returnFocus, onClose }: {
  reducedMotion: boolean;
  onMotionChange: () => void;
  returnFocus: HTMLElement | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    dialog.showModal();document.body.style.overflow = 'hidden';
    return () => { dialog.close();document.body.style.overflow = overflow;restoreFocus(returnFocus); };
  }, [returnFocus]);

  return <dialog className="console-menu" ref={ref} aria-labelledby="console-menu-title" onCancel={event => { event.preventDefault();onClose(); }}>
    <ConsoleDialogHeader title="控制台" subtitle="PIXEL DESK" kind="settings" titleId="console-menu-title" closeLabel="关闭控制台" onClose={onClose} />
    <div className="console-menu-content">
      <p>点击地图上的地点，打开我的个人档案。</p>
      <dl className="control-guide">
        <div><dt>W / A / S / D</dt><dd>上 / 左 / 下 / 右</dd></div>
        <div><dt>Enter / 空格 / 查看键</dt><dd>查看附近地点</dd></div>
        <div><dt>R / 复位键</dt><dd>回到地图中央</dd></div>
        <div><dt>START</dt><dd>开机 / 聚焦地图</dd></div>
        <div><dt>Esc</dt><dd>关闭面板</dd></div>
      </dl>
      <div className="console-preferences"><button className="motion-toggle" role="switch" aria-checked={reducedMotion} onClick={onMotionChange}><span className="switch-track"><span>{reducedMotion && <Check size={10} />}</span></span>减少动态效果</button><ResumeButton /></div>
      <button className="button button-dark" onClick={onClose}>继续探索</button>
    </div>
  </dialog>;
}
