import { useCallback, useEffect, useRef, useState } from 'react';
import type { MutableRefObject, PointerEvent as ReactPointerEvent } from 'react';
import { Power, Settings2 } from 'lucide-react';
import { locations, WORLD } from '../config/world';
import type { Direction, Position, SectionId } from '../config/world';
import { keyDirections, movePlayer, nearestLocation } from './physics';
import PixelWorld, { PixelPerson } from '../components/PixelWorld';
import ConsoleShell from './ConsoleShell';

export default function Exploration({ paused, positionMemory, reducedMotion, onOpen, onMenu }: {
  paused: boolean;
  positionMemory: MutableRefObject<Position>;
  reducedMotion: boolean;
  onOpen: (section: SectionId, trigger: HTMLElement | null) => void;
  onMenu: (trigger: HTMLElement) => void;
}) {
  const [power, setPower] = useState<'off' | 'booting' | 'on'>('off');
  const [position, setPosition] = useState<Position>(positionMemory.current);
  const [pressed, setPressed] = useState<ReadonlySet<Direction>>(new Set());
  const [confirmPressed, setConfirmPressed] = useState(false);
  const [shellStatus, setShellStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [walking, setWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [facing, setFacing] = useState<Direction>('down');
  const [sceneVisible, setSceneVisible] = useState(() => !document.hidden);
  const inputs = useRef(new Map<string, Direction>());
  const frame = useRef(0);
  const lastTime = useRef(0);
  const walkTime = useRef(0);
  const focusArea = useRef<HTMLDivElement>(null);
  const controlsDisabled = paused || power !== 'on';
  const pausedRef = useRef(controlsDisabled);
  const confirmTimer = useRef(0);
  pausedRef.current = controlsDisabled;
  const near = nearestLocation(position);
  const canInspect = Boolean(near && !controlsDisabled);

  const stop = useCallback(() => {
    inputs.current.clear();cancelAnimationFrame(frame.current);frame.current = 0;
    lastTime.current = 0;walkTime.current = 0;setPressed(new Set());setWalking(false);setWalkFrame(0);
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
    setWalkFrame(moving ? Math.floor(walkTime.current * 8) % 4 : 0);
    positionMemory.current = next;setPosition(next);
    frame.current = requestAnimationFrame(animate);
  }, [positionMemory]);

  function press(source: string, direction: Direction) {
    if (pausedRef.current || document.hidden) return;
    inputs.current.set(source, direction);setFacing(direction);setPressed(new Set(inputs.current.values()));
    if (!frame.current) frame.current = requestAnimationFrame(animate);
  }
  const release = useCallback((source: string) => {
    inputs.current.delete(source);
    if (!inputs.current.size) stop();
    else { setPressed(new Set(inputs.current.values()));setFacing(Array.from(inputs.current.values()).at(-1)!); }
  }, [stop]);

  useEffect(() => { if (controlsDisabled) stop(); }, [controlsDisabled, stop]);
  useEffect(() => {
    if (power !== 'booting') return;
    const timer = window.setTimeout(() => setPower('on'), reducedMotion ? 450 : 2400);
    return () => window.clearTimeout(timer);
  }, [power, reducedMotion]);
  useEffect(() => {
    if (power === 'on') focusArea.current?.focus({ preventScroll: true });
  }, [power]);
  useEffect(() => {
    const keyup = (event: KeyboardEvent) => { if (inputs.current.has(`key:${event.code}`)) release(`key:${event.code}`); };
    const hide = () => { setSceneVisible(!document.hidden);if (document.hidden) stop(); };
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
    if (event.button !== 0) return;
    event.preventDefault();focusArea.current?.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    press(`pointer:${event.pointerId}`, direction);
  }
  function pointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) release(`pointer:${event.pointerId}`);
  }
  const shellChanged = useCallback((status: 'ready' | 'fallback') => setShellStatus(status), []);
  function reset() {
    if (pausedRef.current) return;
    stop();positionMemory.current = { ...WORLD.spawn };setPosition({ ...WORLD.spawn });setFacing('down');
    focusArea.current?.focus({ preventScroll: true });
  }
  function start() {
    if (paused || power === 'booting') return;
    if (power === 'off') setPower('booting');
    else focusArea.current?.focus({ preventScroll: true });
  }

  return <section className="exploration" aria-label="像素游戏机">
      <p id="game-instructions" className="visually-hidden">按 START 或点击屏幕开机。点击地点查看内容。W 向上、A 向左、S 向下、D 向右移动，Enter、空格或机身“查看”键打开附近地点，R 或机身“复位”键回到地图中央。SELECT 打开操作说明和设置。</p>
      <span className="visually-hidden" role="status" aria-live="polite">{power === 'off' ? '游戏机已息屏，按 START 开机' : power === 'booting' ? '正在开机' : '开机完成，可以开始探索'}</span>
      <div className={`explore-machine power-${power} shell-${reducedMotion ? 'fallback' : shellStatus}${canInspect ? ' interaction-ready' : ''}`}>
        <div className="machine-fallback" aria-hidden="true"><div className="fallback-bezel" /><div className="fallback-pad" /><i className="fallback-b" /><i className="fallback-a" /></div>
        {!reducedMotion && <ConsoleShell pressed={pressed} confirm={confirmPressed} available={canInspect} onStatus={shellChanged} />}
        <div className="machine-brand" aria-hidden="true"><span className="machine-wordmark"><i />PIXEL DESK</span><span>PERSONAL EDITION</span></div>
        <div className="machine-screen" ref={focusArea} tabIndex={power === 'on' ? 0 : -1} data-game-focus role="group" aria-label={power === 'on' ? '像素探索控制区域' : '游戏机屏幕'} aria-describedby="game-instructions" aria-busy={power === 'booting'} onBlur={stop}
          onKeyDown={event => {
            if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey || controlsDisabled) return;
            const direction = keyDirections[event.code];
            if (direction) { event.preventDefault();if (!event.repeat) press(`key:${event.code}`, direction); }
            else if (event.key === 'Enter' || event.key === ' ') { event.preventDefault();if (!event.repeat) confirm(); }
            else if (event.code === 'KeyR') { event.preventDefault();if (!event.repeat) reset(); }
          }} onClick={event => { if (event.target === event.currentTarget) focusArea.current?.focus(); }}>
          {power === 'off' && <button className="screen-power-button" aria-label="屏幕已关闭，点击开机" title="点击屏幕或按 START 开机" onClick={start} />}
          {power === 'booting' && <div className="boot-screen" aria-hidden="true"><div className="boot-logo"><span className="boot-emblem"><i /><i /><i /><i /></span><strong>PIXEL DESK</strong><span className="boot-subtitle">丁彭飞的像素世界</span></div><div className="boot-progress"><span /></div><span className="boot-signature">PERSONAL EDITION</span></div>}
          {power === 'on' && <>
          <div className="map-art" aria-hidden="true"><PixelWorld showPlayer={false} activeLocation={canInspect ? near!.id : null} animated={!reducedMotion && !paused && sceneVisible} /></div>
          <svg className="player-layer" viewBox="0 0 480 286" aria-hidden="true" shapeRendering="crispEdges"><ellipse cx={position.x} cy={position.y + 1} rx={10} ry={3} fill="#30492f55" /><PixelPerson x={position.x - 10} y={position.y - 32} facing={facing} walking={!reducedMotion && walking} frame={reducedMotion ? 0 : walkFrame} /></svg>
          {locations.map(location => <button key={location.id} className={`map-location ${canInspect && near?.id === location.id ? 'nearby' : ''}`} style={{ left: `${location.labelX / WORLD.width * 100}%`, top: `${location.labelY / WORLD.height * 100}%` }} onClick={event => { stop();onOpen(location.id, event.currentTarget); }} aria-label={`查看${location.label}：${location.subtitle}`}>{location.label}</button>)}
          <div className="map-bottom" role="status" aria-live="polite"><span>{paused ? '已暂停' : near ? `${near.label} · 按 Enter 或空格查看` : '点击地点 · 开始探索'}</span><span aria-hidden="true">{near ? '↵' : '✦'}</span></div>
          </>}
        </div>
        <div className="machine-dpad">{([{ direction: 'up', key: 'W' }, { direction: 'left', key: 'A' }, { direction: 'right', key: 'D' }, { direction: 'down', key: 'S' }] as const).map(control => <button key={control.direction} className={`move-button move-${control.direction} ${pressed.has(control.direction) ? 'is-pressed' : ''}`} aria-label={`${control.key}：向${({ up: '上', down: '下', left: '左', right: '右' })[control.direction]}移动`} aria-keyshortcuts={control.key} disabled={controlsDisabled} onPointerDown={event => pointerDown(event, control.direction)} onPointerMove={pointerMove} onPointerUp={event => release(`pointer:${event.pointerId}`)} onPointerLeave={event => release(`pointer:${event.pointerId}`)} onPointerCancel={stop} onLostPointerCapture={event => release(`pointer:${event.pointerId}`)} onClick={event => { if (event.detail === 0 && !controlsDisabled) { setFacing(control.direction);const next = movePlayer(positionMemory.current, new Set([control.direction]), .05);positionMemory.current = next;setPosition(next); } }}><span>{control.key}</span></button>)}</div>
        <button className={`machine-confirm ${confirmPressed ? 'is-pressed' : ''}`} aria-label={near ? `查看${near.label}` : '查看：靠近地点后可打开'} aria-keyshortcuts="Enter Space" title={near ? `查看${near.label} · Enter / 空格` : '靠近地点后可查看'} disabled={!near || controlsDisabled} onClick={confirm}><span>查看</span></button>
        <button className="machine-reset" aria-label="复位：角色回到地图中央" aria-keyshortcuts="R" title="复位 · R" disabled={controlsDisabled} onClick={reset}><span>复位</span></button>
        <div className="machine-system-controls"><button className="machine-system-button" aria-label="打开操作说明与设置" title="操作说明与设置" disabled={controlsDisabled} onClick={event => { stop();onMenu(event.currentTarget); }}><span className="machine-system-keycap" aria-hidden="true"><Settings2 size={15} /></span><span className="machine-system-label">设置<small>SELECT</small></span></button><button className="machine-system-button machine-start" aria-label={power === 'off' ? '开机' : power === 'booting' ? '正在开机' : '开始探索'} title={power === 'off' ? '开机 · START' : '开始探索'} disabled={paused || power === 'booting'} onClick={start}><span className="machine-system-keycap" aria-hidden="true"><Power size={16} /></span><span className="machine-system-label">{power === 'off' ? '开机' : power === 'booting' ? '开机中' : '开始'}<small>START</small></span></button></div>
        <div className="machine-nameplate" aria-hidden="true"><span>丁彭飞</span><span>PIXEL DESK</span></div>
      </div>
  </section>;
}
