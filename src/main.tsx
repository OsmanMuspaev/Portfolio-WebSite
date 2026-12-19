import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource-variable/space-grotesk';
import {SceneExplorer} from './components/SceneExplorer';
import {stages} from './webgl/diagrams';
import './site.css';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {title: 'Код в движении', text: 'Начальная сцена показывает, как несколько строк псевдокода задают траекторию аттрактора Лоренца. Дальше те же частицы собираются в схемы трёх моих проектов.'},
  {title: 'Aevix', text: 'Парсер превращает исходник в дерево. Здесь видно, как объявление функции связывается с параметрами и выражением, которое она возвращает.', link: 'https://github.com/AevixLang/Aevix'},
  {title: 'CodeMorph', text: 'Исходник C++ проходит через правила или экспериментальный модельный путь. Кандидат на Rust компилируется, результаты сравниваются на тестовых входах.', link: 'https://github.com/CodeMorph-Project/CodeMorph-Product'},
  {title: 'Thermik', text: 'Ресурсы glTF и состояние физики сходятся в сцене. При подготовке кадра движок учитывает уровни детализации, отсечение и инстансинг.', link: 'https://github.com/OsmanMuspaev/Thermik'},
  {title: 'На связи', text: 'Вопросы про проекты можно задать в Telegram или по почте.', link: 'mailto:osman.muspaev@yandex.com'},
];

function Lab() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | undefined;
    const tick = (time: number) => lenis?.raf(time * 1000);
    function syncMotion() {
      lenis?.destroy();
      lenis = reduced.matches ? undefined : new Lenis({lerp: .12, syncTouch: false});
      lenis?.on('scroll', ScrollTrigger.update);
    }
    syncMotion();
    reduced.addEventListener('change', syncMotion);
    gsap.ticker.add(tick);

    const sections = stages.map(({id}) => document.getElementById(id)!);
    let offsets: number[] = [];
    function measure() {
      const limit = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      offsets = sections.map((section, index) => index === 0 ? 0 : gsap.utils.clamp(
        0, limit, section.getBoundingClientRect().top + window.scrollY - window.innerHeight * .37,
      ));
    }
    function update() {
      const y = window.scrollY;
      const next = offsets.findIndex(value => value > y + .5);
      if (next < 1) {
        setPhase(next < 0 ? stages.length - 1 : 0);
        return;
      }
      const t = (y - offsets[next - 1]) / (offsets[next] - offsets[next - 1]);
      setPhase(Math.round((next - 1 + gsap.utils.clamp(0, 1, (t - .24) / .61)) * 250) / 250);
    }
    measure();
    const trigger = ScrollTrigger.create({start: 0, end: 'max', onUpdate: update, onRefresh: () => {
      measure();
      update();
    }});
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
    update();

    return () => {
      trigger.kill();
      gsap.ticker.remove(tick);
      reduced.removeEventListener('change', syncMotion);
      lenis?.destroy();
    };
  }, []);

  return <main className="lab-story">
    <h1 className="lab-title">Интерактивные схемы</h1>
    <SceneExplorer phase={phase} />
    <div className="lab-chapters">
      {chapters.map(({title, text, link}, index) => <section className="lab-chapter" id={stages[index].id} key={title}>
        <h2>{title}</h2>
        <p>{text}</p>
        {link && (index < 4
          ? <a className="project-link" href={link}>Код на GitHub</a>
          : <div className="lab-contact">
            <a className="project-link" href={link}>Написать на почту</a>
            <a className="project-link" href="https://t.me/Osman_Nuri_123">Telegram</a>
          </div>)}
      </section>)}
    </div>
  </main>;
}

const root = createRoot(document.getElementById('lab-root')!);
root.render(<Lab />);
import.meta.hot?.dispose(() => root.unmount());
