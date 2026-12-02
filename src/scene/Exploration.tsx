import { useCallback, useEffect, useRef, useState } from 'react';
import type { MutableRefObject, PointerEvent as ReactPointerEvent } from 'react';
import { BookOpen, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Gamepad2, MousePointer2, RotateCcw } from 'lucide-react';
import { profile } from '../content/profile';
import { locations, WORLD } from '../config/world';
import type { Direction, Position, SectionId } from '../config/world';
import { keyDirections, movePlayer, nearestLocation } from './physics';
import PixelWorld, { PixelPerson } from '../components/PixelWorld';
import ConsoleShell from './ConsoleShell';

export default function Exploration({ paused, positionMemory, selected, reducedMotion, onOpen, onRead }: {
  paused: boolean;
  positionMemory: MutableRefObject<Position>;
  selected: SectionId;
  reducedMotion: boolean;
  onOpen: (section: SectionId, trigger: HTMLElement | null) => void;
  onRead: () => void;
}) {
  const [position, setPosition] = useState<Position>(positionMemory.current);
  const [pressed, setPressed] = useState<ReadonlySet<Direction>>(new Set());
  const [confirmPressed, setConfirmPressed] = useState(false);
  const [shellStatus, setShellStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [walking, setWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const inputs = useRef(new Map<string, Direction>());
  const frame = useRef(0);
  const lastTime = useRef(0);
  const walkTime = useRef(0);
  const focusArea = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const confirmTimer = useRef(0);
  pausedRef.current = paused;
  const near = nearestLocation(position);

  const stop = useCallback(() => {
    inputs.current.clear();cancelAnimationFrame(frame.current);frame.current = 0;
    lastTime.current = 0;setPressed(new Set());setWalking(false);setWalkFrame(0);
  }, []);
  const animate = useCallback((time: number) => {
    if (pausedRef.current || document.hidden || !inputs.current.size) { frame.current = 0;return; }
    const elapsed = lastTime.current ? (time - lastTime.current) / 1000 : 1 / 60;
    lastTime.current = time;
    const directions = new Set(inputs.current.values());
    const before = positionMemory.current;
    const next = movePlayer(before, directions, elapsed);
    const moving = next.x !== before.x || next.y !== before.y;
    setWalking(moving);
    walkTime.current += Math.min(elapsed, .05);
    setWalkFrame(moving ? Math.floor(walkTime.current * 7) % 2 : 0);
    positionMemory.current = next;setPosition(next);
    frame.current = requestAnimationFrame(animate);
  }, [positionMemory]);

  function press(source: string, direction: Direction) {
    if (pausedRef.current || document.hidden) return;
    inputs.current.set(source, direction);setPressed(new Set(inputs.current.values()));
    if (!frame.current) frame.current = requestAnimationFrame(animate);
  }
  const release = useCallback((source: string) => {
    inputs.current.delete(source);
    if (!inputs.current.size) stop();
    else setPressed(new Set(inputs.current.values()));
  }, [stop]);

  useEffect(() => { if (paused) stop(); }, [paused, stop]);
  useEffect(() => {
    const keyup = (event: KeyboardEvent) => { if (inputs.current.has(`key:${event.code}`)) release(`key:${event.code}`); };
    const hide = () => { if (document.hidden) stop(); };
    window.addEventListener('keyup', keyup);window.addEventListener('blur', stop);document.addEventListener('visibilitychange', hide);
    return () => { stop();clearTimeout(confirmTimer.current);window.removeEventListener('keyup', keyup);window.removeEventListener('blur', stop);document.removeEventListener('visibilitychange', hide); };
  }, [release, stop]);

  function confirm() {
    const location = nearestLocation(positionMemory.current);
    if (!location || pausedRef.current) return;
    stop();setConfirmPressed(true);clearTimeout(confirmTimer.current);
    confirmTimer.current = window.setTimeout(() => setConfirmPressed(false), 150);
    onOpen(location.id, focusArea.current);
  }
  function pointerDown(event: ReactPointerEvent<HTMLButtonElement>, direction: Direction) {
    // Desktop scope: mouse/pen controls. Touch handling is intentionally deferred.
    if (event.pointerType === 'touch' || event.button !== 0) return;
    event.preventDefault();focusArea.current?.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    press(`pointer:${event.pointerId}`, direction);
  }
  function pointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) release(`pointer:${event.pointerId}`);
  }
  const shellChanged = useCallback((status: 'ready' | 'fallback') => setShellStatus(status), []);

  return <section className="exploration section-shell" aria-labelledby="exploration-title">
    <div className="explore-intro"><div><span className="eyebrow">A LITTLE WORLD OF MINE</span><h1 id="exploration-title">把好奇心，带进我的世界。</h1><p>{profile.name}<span> / </span>{profile.role}<span className="explore-draft">资料待完善</span></p></div><button className="button button-outline" onClick={onRead}><BookOpen size={17} />直接阅读全部资料</button></div>
    <div className="explore-layout"><div className="machine-column">
      <div className={`explore-machine shell-${reducedMotion ? 'fallback' : shellStatus}`}>
        <div className="machine-fallback" aria-hidden="true"><div className="fallback-bezel" /><div className="fallback-pad" /><i className="fallback-b" /><i className="fallback-a" /></div>
        {!reducedMotion && <ConsoleShell pressed={pressed} confirm={confirmPressed} onStatus={shellChanged} />}
        <div className="machine-brand" aria-hidden="true">PIXEL DESK <span>PERSONAL EDITION</span></div>
        <div className="machine-screen" ref={focusArea} tabIndex={0} data-game-focus role="group" aria-label="像素探索控制区域" aria-describedby="game-instructions" onBlur={stop}
          onKeyDown={event => {
            if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey || paused) return;
            const direction = keyDirections[event.key] ?? keyDirections[event.key.toLowerCase()];
            if (direction) { event.preventDefault();if (!event.repeat) press(`key:${event.code}`, direction); }
            else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault();if (!event.repeat) confirm(); }
          }} onClick={event => { if (event.target === event.currentTarget) focusArea.current?.focus(); }}>
          <div className="map-art" aria-hidden="true"><PixelWorld showPlayer={false} /></div>
          <svg className="player-layer" viewBox="0 0 480 286" aria-hidden="true" shapeRendering="crispEdges"><ellipse cx={position.x} cy={position.y + 1} rx={11} ry={3} fill="#30492f55" /><PixelPerson x={position.x - 10} y={position.y - 32 + (!reducedMotion && walking && walkFrame ? -1 : 0)} frame={reducedMotion ? 0 : walkFrame} /></svg>
          {locations.map(location => <button key={location.id} className={`map-location ${near?.id === location.id ? 'nearby' : ''}`} style={{ left: `${location.labelX / WORLD.width * 100}%`, top: `${location.labelY / WORLD.height * 100}%` }} onClick={event => { stop();onOpen(location.id, event.currentTarget); }} aria-label={`查看${location.label}：${location.subtitle}`}>{location.label}</button>)}
          <div className="map-bottom" aria-hidden="true"><span>{paused ? '阅读中 · 已暂停' : 'MY LITTLE WORLD'}</span><span>自由探索</span></div>
        </div>
        <div className="machine-dpad">{([{ direction: 'up', icon: <ChevronUp /> }, { direction: 'left', icon: <ChevronLeft /> }, { direction: 'right', icon: <ChevronRight /> }, { direction: 'down', icon: <ChevronDown /> }] as const).map(control => <button key={control.direction} className={`move-button move-${control.direction} ${pressed.has(control.direction) ? 'is-pressed' : ''}`} aria-label={`向${({ up: '上', down: '下', left: '左', right: '右' })[control.direction]}移动`} disabled={paused} onPointerDown={event => pointerDown(event, control.direction)} onPointerMove={pointerMove} onPointerUp={event => release(`pointer:${event.pointerId}`)} onPointerLeave={event => release(`pointer:${event.pointerId}`)} onPointerCancel={stop} onLostPointerCapture={event => release(`pointer:${event.pointerId}`)} onClick={event => { if (event.detail === 0 && !paused) { const next = movePlayer(positionMemory.current, new Set([control.direction]), .05);positionMemory.current = next;setPosition(next); } }}>{control.icon}</button>)}</div>
        <button className="machine-confirm" aria-label={near ? `确认查看${near.label}` : '靠近地点后可确认查看'} disabled={!near || paused} onClick={confirm}><span>A</span><small>确认</small></button>
        <div className="machine-b-label" aria-hidden="true">B</div><div className="machine-bottom-label" aria-hidden="true">MADE OF CURIOSITY<span>SELECT &nbsp; START</span></div>
      </div>
      <div className="nearby-prompt" role="status" aria-live="polite"><span className="nearby-mark"><Gamepad2 size={18} /></span>{near ? <p>已靠近 <strong>{near.label}</strong><span>按 Enter / 空格或点击 A 查看</span></p> : <p>从一小步，开始认识我<span>方向键 / WASD 移动，靠近地点后确认</span></p>}<button className="icon-button" aria-label="角色回到地图中央" title="回到地图中央" onClick={() => { stop();positionMemory.current = { ...WORLD.spawn };setPosition({ ...WORLD.spawn });focusArea.current?.focus({ preventScroll: true }); }}><RotateCcw size={17} /></button></div>
    </div><aside className="world-directory"><span className="eyebrow">WORLD DIRECTORY</span><h2>每个地点，<br />都是我的一面。</h2><p>随意逛逛，或选择一个地点，<br />直接打开你感兴趣的内容。</p><nav aria-label="探索地点目录">{locations.map(location => <button key={location.id} className={selected === location.id ? 'selected' : ''} onClick={event => { stop();onOpen(location.id, event.currentTarget); }}><span className={`place-symbol place-${location.id}`} aria-hidden="true" /><span><strong>{location.label}</strong><small>{location.subtitle}</small></span><span className="place-open" aria-hidden="true">+</span></button>)}</nav><div className="game-instructions" id="game-instructions"><MousePointer2 size={16} /><p>先点击地图空白处或用 Tab 聚焦地图，再用方向键 / WASD 移动。Enter / 空格确认；Esc 关闭面板。也可按住机身方向键。</p></div><span className="shell-status">{reducedMotion ? '减少动效 · 静态机身' : shellStatus === 'fallback' ? '3D 不可用 · 已使用静态机身' : shellStatus === 'ready' ? '3D 机身 · 原创像素世界' : '机身加载中 · 地图已可操作'}</span></aside></div>
  </section>;
}
