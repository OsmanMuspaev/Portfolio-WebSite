import {useEffect, useRef, useState, type CSSProperties} from 'react';
import type {ParticleScene, Telemetry} from '../webgl/ParticleScene';
import {connections, diagramHeight, diagramWidth, stages} from '../webgl/diagrams';
import {defaultSettings} from '../webgl/settings';
import {DebugPanel} from './DebugPanel';

export function Diagram({stage}: {stage: number}) {
  const diagram = stages[stage];
  return <div className="diagram-graph" role="img" aria-label={
    `${diagram.name}: ${diagram.links.map(([from, to]) => `${diagram.nodes[from].label} → ${diagram.nodes[to].label}`).join(', ')}`
  }>
    {connections(diagram).map(([[ax, ay], [bx, by]], i) => {
      if (ax === bx && ay === by) return null;
      const left = Math.min(ax, bx), top = Math.min(ay, by);
      const style: CSSProperties = {
        left: `${left / diagramWidth * 100}%`,
        top: `${top / diagramHeight * 100}%`,
        width: ax === bx ? undefined : `${Math.abs(bx - ax) / diagramWidth * 100}%`,
        height: ay === by ? undefined : `${Math.abs(by - ay) / diagramHeight * 100}%`,
      };
      return <i key={i} className="diagram-line" style={style} aria-hidden="true" />;
    })}
    {diagram.nodes.map(({label, code, x, y, width}) =>
      <div key={`${label}-${x}-${y}`} className="diagram-node" style={{
        left: `${x / diagramWidth * 100}%`, top: `${y / diagramHeight * 100}%`,
        width: `${width / diagramWidth * 100}%`,
      }}>
        <strong>{label}</strong>{code && <small>{code}</small>}
      </div>,
    )}
  </div>;
}

export function SceneExplorer({phase}: {phase: number}) {
  const plot = useRef<HTMLDivElement>(null);
  const scene = useRef<ParticleScene | null>(null);
  const [available, setAvailable] = useState(false);
  const [settings, setSettings] = useState(defaultSettings);
  const [telemetry, setTelemetry] = useState<Telemetry | null>(null);
  const [debug, setDebug] = useState(false);
  const [settled, setSettled] = useState(0);
  const scrollStage = Math.round(phase);
  const [choice, setChoice] = useState<{stage: number; at: number}>();
  const progress = choice && choice.at === scrollStage ? choice.stage : phase;
  const stage = Math.round(progress);
  const current = useRef(progress);
  const currentSettings = useRef(settings);

  useEffect(() => {
    let disposed = false;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const surface = document.createElement('canvas');
    surface.setAttribute('aria-hidden', 'true');
    plot.current?.prepend(surface);
    void import('../webgl/ParticleScene').then(({ParticleScene}) => {
      if (disposed) return;
      scene.current = new ParticleScene(surface, reduced, setTelemetry, setAvailable);
      scene.current.setProgress(current.current);
      scene.current.setSettings(currentSettings.current);
      setAvailable(true);
    }).catch(() => {
      if (!disposed) setAvailable(false);
    });

    function shortcut(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (document.activeElement?.closest('#debug-panel')) {
          document.querySelector<HTMLButtonElement>('.debug-toggle')?.focus();
        }
        setDebug(false);
      }
      if (event.code !== 'KeyD' || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if ((event.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;
      setDebug(open => !open);
    }

    window.addEventListener('keydown', shortcut);
    return () => {
      disposed = true;
      window.removeEventListener('keydown', shortcut);
      scene.current?.dispose();
      scene.current = null;
      surface.remove();
    };
  }, []);

  useEffect(() => {
    current.current = progress;
    scene.current?.setProgress(progress);
    // Reveal crisp diagram labels once the point cloud reaches the new structure.
    const timeout = window.setTimeout(() => setSettled(stage), 230);
    return () => window.clearTimeout(timeout);
  }, [progress, stage]);

  useEffect(() => {
    currentSettings.current = settings;
    scene.current?.setSettings(settings);
  }, [settings]);

  useEffect(() => {
    setChoice(previous => previous?.at === scrollStage ? previous : undefined);
  }, [scrollStage]);

  const codeOverlay = stage === 0 || stage === 4;
  const graphVisible = !available || (settled === stage && Math.abs(progress - stage) < .21);
  const axis = (value: number | undefined) => value !== undefined && Math.abs(value) <= 1.02 ? value.toFixed(2) : '—';
  return <aside className="explorer" aria-label="Интерактивные схемы проектов">
    <div className="explorer-sticky">
      <div className="explorer-screen">
        <div className="explorer-top">
          <span><i className={available ? 'online' : ''} />{stages[stage].name}</span>
          <button type="button" className="debug-toggle" aria-expanded={debug} aria-controls="debug-panel" aria-keyshortcuts="D" onClick={() => setDebug(open => !open)}>Debug</button>
        </div>
        <div ref={plot} className={`plot ${graphVisible ? 'settled' : ''} ${codeOverlay ? 'plot-code' : ''}`}>
          {stage === 0 ? <div className="plot-source">
            <p>Псевдокод интегратора Лоренца</p>
            <pre><code><b>fn</b> step(state, dt) {'{'}{'\n'}  dx = σ * (y - x){'\n'}  dy = x * (ρ - z) - y{'\n'}  dz = x * y - β * z{'\n'}  <b>return</b> state + dt * [dx, dy, dz]{'\n'}{'}'}</code></pre>
          </div> : stage === 4 ? <div className="plot-source plot-terminal">
            <p>Контакты</p><pre><code>$ contact --list{'\n'}  GitHub    OsmanMuspaev{'\n'}  Telegram  @Osman_Nuri_123</code></pre>
          </div> : <Diagram stage={stage} />}
        </div>
        <div className="explorer-tabs" role="group" aria-label="Выбрать форму">
          {stages.map(({short, name}, index) =>
            <button type="button" key={short} title={name} aria-pressed={stage === index}
              onClick={() => setChoice({stage: index, at: scrollStage})}>{short}</button>,
          )}
        </div>
      </div>
      {debug && <div className="explorer-telemetry" aria-label="Телеметрия">
        <span>FPS {available ? telemetry?.fps ?? '—' : '—'}</span>
        <span>PTS {available ? telemetry?.count.toLocaleString('en-US') ?? '—' : '—'}</span>
        <span>X {axis(telemetry?.x)} Y {axis(telemetry?.y)}</span>
        <span>{String(stage).padStart(2, '0')} / {stages[stage].hud} · {(phase / 4).toFixed(2)}</span>
      </div>}
    </div>
    <DebugPanel open={debug} available={available} settings={settings} update={setSettings} close={() => {
      setDebug(false);
      document.querySelector<HTMLButtonElement>('.debug-toggle')?.focus();
    }} />
  </aside>;
}
