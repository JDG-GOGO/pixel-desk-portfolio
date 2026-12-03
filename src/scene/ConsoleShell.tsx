import { useEffect, useRef } from 'react';
import type { Direction } from '../config/world';
import type { createConsole } from './createConsole';

export default function ConsoleShell({ pressed, confirm, available, onStatus }: { pressed: ReadonlySet<Direction>; confirm: boolean; available: boolean; onStatus: (status: 'ready' | 'fallback') => void }) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof createConsole> | null>(null);
  const currentKeys = useRef({ pressed, confirm, available });
  currentKeys.current = { pressed, confirm, available };
  useEffect(() => {
    let cancelled = false;
    const failure = () => { engine.current?.dispose();engine.current = null;if (!cancelled) onStatus('fallback'); };
    // Static shell and playable map are already visible while Three.js loads.
    const timeout = window.setTimeout(() => { cancelled = true;onStatus('fallback'); }, 8000);
    import('./createConsole').then(({ createConsole: create }) => {
      if (cancelled || !host.current) return;
      try { engine.current = create(host.current, failure);engine.current.press(currentKeys.current.pressed, currentKeys.current.confirm, currentKeys.current.available);onStatus('ready'); }
      catch { failure(); }
      finally { clearTimeout(timeout); }
    }).catch(() => { clearTimeout(timeout);failure(); });
    return () => { cancelled = true;clearTimeout(timeout);engine.current?.dispose();engine.current = null; };
  }, [onStatus]);
  useEffect(() => { engine.current?.press(pressed, confirm, available); }, [pressed, confirm, available]);
  return <div ref={host} className="three-console" aria-hidden="true" />;
}
