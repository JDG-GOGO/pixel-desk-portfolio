import PixelWorld from './PixelWorld';

export default function GameConsole() {
  return <figure className="console-scene">
    <div className="scene-orbit" aria-hidden="true" />
    <span className="scene-note note-top" aria-hidden="true">A LITTLE WORLD,<br />A LOT TO DISCOVER.</span>
    <div className="console-body">
      <div className="console-brand" aria-hidden="true"><span>PIXEL DESK</span><span>PERSONAL EDITION</span></div>
      <div className="console-bezel">
        <div className="screen-top"><span className="power-light" /> MY LITTLE WORLD <span>静态预览</span></div>
        <div className="console-screen"><PixelWorld /><div className="screen-caption">欢迎来到我的像素桌面</div></div>
        <div className="screen-bottom" aria-hidden="true"><span>· DOT MATRIX DISPLAY ·</span><i /><i /><i /></div>
      </div>
      <div className="console-controls" aria-hidden="true">
        <div className="dpad"><i className="dpad-horizontal" /><i className="dpad-vertical" /><i className="dpad-center" /></div>
        <div className="mini-controls"><i /><i /><span>SELECT&nbsp; START</span></div>
        <div className="action-controls"><span className="action-b">B</span><span className="action-a">A</span></div>
      </div>
      <div className="console-bottom" aria-hidden="true"><span>MADE OF CURIOSITY</span><div className="speaker">{Array.from({ length: 5 }, (_, i) => <i key={i} />)}</div></div>
    </div>
    <figcaption className="scene-caption"><span className="tiny-cross" aria-hidden="true">✦</span> 一个关于我的小世界 · 静态场景预览</figcaption>
  </figure>;
}
