import type {SceneSettings} from '../webgl/settings';

type Props = {
  open: boolean; available: boolean; settings: SceneSettings;
  update: (settings: SceneSettings) => void; close: () => void;
};

const ranges = [
  {key: 'noise', label: 'Noise / Turbulence', max: 3, min: 0},
  {key: 'size', label: 'Point Size', max: 6, min: .8},
  {key: 'force', label: 'Mouse Force', max: 5, min: 0},
] as const;
const flags = [{key: 'heat', label: 'Velocity Heatmap'}, {key: 'rotate', label: 'Auto-Rotate'}] as const;

export function DebugPanel({open, available, settings, update, close}: Props) {
  return <aside className="debug-panel" id="debug-panel" hidden={!open} aria-labelledby="debug-title">
    <div className="debug-heading"><h2 id="debug-title">Настройки сцены</h2><button onClick={close} aria-label="Закрыть панель">×</button></div>
    {!available && <p>WebGL 2 недоступен.</p>}
    <fieldset disabled={!available}>
      <legend className="sr-only">Параметры частиц</legend>
      {ranges.map(({key, label, min, max}) =>
        <label key={key} className="slider"><span>{label} <b aria-hidden="true">{settings[key].toFixed(2)}</b></span>
          <input type="range" aria-label={label} min={min} max={max} step=".05" value={settings[key]} onChange={event => update({...settings, [key]: event.target.valueAsNumber})} />
        </label>
      )}
      {flags.map(({key, label}) =>
        <label className="flag" key={key}><input type="checkbox" checked={settings[key]} onChange={event => update({...settings, [key]: event.target.checked})} />{label}</label>
      )}
    </fieldset>
  </aside>;
}
