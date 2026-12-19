import {buildSolids} from './webgl/solids';
import {bindTheme} from '../js/theme.js';

const en = document.documentElement.lang === 'en';
const tr = (ru:string, english:string) => en ? english : ru;
const get = (id:string) => document.getElementById(id)!;
const canvas = get('model') as HTMLCanvasElement;
const orbit = get('flow').parentElement!;
const drag = get('drag');
const speed = get('speed') as HTMLInputElement;
const amount = get('amount') as HTMLInputElement;
const tabs = document.querySelector<HTMLElement>('.scene-tabs')!;
const buttons = [...tabs.querySelectorAll('button')];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = [
  {
    title:tr('Стеклянный узел','Glass knot'),
    caption:tr('Цветные каёмки на стекле появляются из-за дисперсии. Увеличьте её ползунком и поверните узел, чтобы увидеть, как меняются блики.',
      'Dispersion creates colored fringes on the glass. Increase it with the slider and turn the knot to see how the highlights change.'),
    parameter:tr('Дисперсия','Dispersion'), value:52,
  },
  {
    title:tr('Тессеракт','Tesseract'),
    caption:tr('Тессеракт — четырёхмерный куб. Здесь видна его проекция в трёх измерениях. Поставьте вращение на паузу и сдвиньте ползунок, чтобы поменять местами внутренний и внешний кубы.',
      'A tesseract is a four-dimensional cube. This is its 3D projection. Pause the rotation and move the slider to swap the inner and outer cubes.'),
    parameter:tr('Поворот в плоскости XW','XW rotation'), value:0,
  },
  {
    title:tr('Чёрная дыра','Black hole'),
    caption:tr('Эту сцену я сделал для главной страницы. Потяните за диск, чтобы изменить его наклон. Ползунками можно замедлить вращение и приглушить свечение.',
      'I made this scene for the home page. Drag the disk to tilt it, then use the sliders to slow it down or dim the glow.'),
    parameter:tr('Свечение','Glow'), value:50,
  },
];
if (en) {
  document.title = 'Lab — Osman Muspaev';
  document.querySelectorAll<HTMLElement>('[data-en]').forEach(el => el.textContent = el.dataset.en!);
  tabs.setAttribute('aria-label','Scene');
  document.querySelector('select')!.setAttribute('aria-label','Theme');
}
bindTheme();
const solids = canvas.getContext('webgl2',{alpha:true,antialias:true}) ? buildSolids(canvas) : null;
let index = 0, x = 0, y = 0, phase = 0, last = 0, frame = 0;
let paused = motion.matches;
let lost = false, onscreen = false;
function draw(now:number) {
  frame = 0;
  if (index === 2 || !solids || lost || document.hidden || !onscreen) return;
  if (!paused && speed.valueAsNumber) {
    frame = requestAnimationFrame(draw);
    phase += Math.min(60, now-last)*speed.valueAsNumber/100000;
  }
  last = now;
  solids.draw(index === 1,phase,x,y,amount.valueAsNumber/100);
}
function refresh(reset = false) {
  const disk = index === 2;
  const unavailable = disk ? get('flow').hidden : !solids || lost;
  get('knot-still').hidden = !unavailable || index !== 0;
  get('cube-still').hidden = !unavailable || index !== 1;
  get('warning').hidden = !unavailable;
  get('caption').hidden = unavailable;
  if (unavailable) get('warning').textContent = tr('Показано статичное изображение. Для вращения и настройки сцены нужен WebGL.',
    'Showing a still preview. Interactive controls require WebGL.');
  document.querySelector<HTMLElement>('.lab-panel')!.hidden = unavailable;
  drag.hidden = get('hint').hidden = unavailable;
  get('rate').textContent = (speed.valueAsNumber/100).toFixed(2) + '×';
  get('value').textContent = index === 1 ? Math.round(amount.valueAsNumber*3.6) + '°' : amount.value + '%';
  get('pause').querySelector('span')!.textContent = paused ? tr('Запустить','Play') : tr('Пауза','Pause');
  orbit.style.rotate = (x+y) + 'rad';
  orbit.dispatchEvent(new CustomEvent('orbit',{detail:{
    speed:speed.valueAsNumber/100, power:amount.valueAsNumber/50, stopped:paused || !disk || !speed.valueAsNumber, reset
  }}));
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(draw);
}
function reset() {
  phase = x = y = 0;
  speed.value = '100';
  amount.valueAsNumber = scenes[index].value;
  for (const control of [amount, speed]) control.dispatchEvent(new Event('input', {bubbles:true}));
  paused = motion.matches;
  refresh(true);
}
function select(next:number) {
  index = next;
  const scene = scenes[index];
  buttons.forEach((button,i) => {
    button.classList.toggle('active',i === index);
    button.setAttribute('aria-pressed',String(i === index));
  });
  get('scene-title').textContent = scene.title;
  get('caption').textContent = scene.caption;
  get('parameter').textContent = scene.parameter;
  drag.setAttribute('aria-label',scene.title);
  get('hint').textContent = tr('Вращение пальцем, мышью или стрелками','Drag or use the arrow keys to rotate');
  orbit.hidden = index !== 2;
  canvas.hidden = index === 2;
  solids?.resize();
  reset();
}
function navigate(i:number) {
  if (index === i) return;
  history.replaceState(null,'','#'+buttons[i].dataset.scene);
  select(i);
}
buttons.forEach((button,i) => button.addEventListener('click',()=>navigate(i)));
tabs.addEventListener('glass:change',event=>navigate((event as CustomEvent).detail.index));
const fromHash = () => select(Math.max(0,buttons.findIndex(b=>b.dataset.scene === location.hash.slice(1))));
window.addEventListener('hashchange',fromHash);
fromHash();

speed.oninput = () => {
  paused = !speed.valueAsNumber;
  refresh();
};
amount.oninput = () => refresh();
get('pause').onclick = () => {
  paused = !paused;
  if (!paused && !speed.valueAsNumber) {
    speed.value = '100';
    speed.dispatchEvent(new Event('input',{bubbles:true}));
  }
  refresh();
};
get('reset').onclick = reset;
motion.addEventListener('change',()=> { paused = motion.matches; refresh(); });
document.addEventListener('visibilitychange',()=>refresh());
// A paused scene needs a single redraw when its material palette changes.
new MutationObserver(()=>refresh()).observe(document.documentElement,{attributeFilter:['data-theme']});
new IntersectionObserver(([entry]) => {
  onscreen = entry.isIntersecting;
  refresh();
}).observe(canvas);
new ResizeObserver(()=> { solids?.resize(); refresh(); }).observe(drag.parentElement!);
get('flow').addEventListener('poster',()=>refresh());
canvas.addEventListener('webglcontextlost',()=> { lost = true; refresh(); });
canvas.addEventListener('webglcontextrestored',()=> { lost = false; refresh(); });
let px = 0, py = 0;
drag.onpointerdown = e => {
  drag.setPointerCapture(e.pointerId);
  px = e.clientX;
  py = e.clientY;
};
drag.onpointermove = e => {
  if (!drag.hasPointerCapture(e.pointerId)) return;
  x += (e.clientY-py)*.008;
  y += (e.clientX-px)*.008;
  px = e.clientX;
  py = e.clientY;
  refresh();
};
drag.onkeydown = e => {
  if (!e.key.startsWith('Arrow')) return;
  e.preventDefault();
  x += e.key === 'ArrowUp' ? -.12 : e.key === 'ArrowDown' ? .12 : 0;
  y += e.key === 'ArrowLeft' ? -.12 : e.key === 'ArrowRight' ? .12 : 0;
  refresh();
};
