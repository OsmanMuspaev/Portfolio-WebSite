// Each project pairs a use case with an implementation detail in both languages.
function project(title, stack, repo, ru, en, extra = []) {
  const links = repo ? [{label: 'GitHub', url: 'https://github.com/' + repo, primary: true}, ...extra] : [];
  return {title, stack, links, ru, en};
}
const CASE_STUDIES = {
  hikari: project('Hikari', ['SwiftUI', 'AppKit', 'Metal', 'AVFoundation', 'WebKit'], null,
    ['В Hikari можно поставить на один монитор видео, а на другой — северное сияние, которое реагирует на движение курсора.',
      'Для анимаций я написал шейдеры на Metal. Если на нескольких экранах идёт одно и то же видео, Hikari воспроизводит его через общий плеер.'],
    ['Hikari lets you play a video on one display and put an aurora that follows the cursor on another.',
      'I wrote the animations as Metal shaders. When several displays show the same video, Hikari uses a single player for all of them.']),
  animeglass: project('AnimeGlass Wallpaper', ['SwiftUI', 'AppKit', 'AVFoundation'], null,
    ['В AnimeGlass можно собрать коллекцию видеообоев из своих роликов, добавить любимые в плейлист и менять фон из строки меню.',
      'Для библиотеки я сделал миниатюры, чтобы обои было проще выбирать. Видео воспроизводится за значками рабочего стола и останавливается, когда экран засыпает.'],
    ['AnimeGlass turns your videos into a wallpaper collection. Group favorites into playlists and switch wallpapers from the menu bar.',
      'I added thumbnail previews to the library. Videos play behind desktop icons and pause when the display sleeps.']),
  aelora: project('Aelora', ['Swift', 'SwiftUI', 'SQLite'], null,
    ['Aelora помогает учить японский без интернета. В одном приложении можно тренировать чтение, письмо и понимание речи на слух.',
      'Для упражнений с каной и кандзи я сделал проверку рукописных знаков. Приложение сравнивает штрихи с образцом и учитывает ошибки при планировании повторений.'],
    ['Aelora brings Japanese reading, handwriting and listening practice together in an offline app.',
      'I built a handwriting checker for kana and kanji. It compares each stroke with a reference, and the review schedule takes mistakes into account.']),
  callcraft: project('Callcraft', ['SwiftUI', 'ScreenCaptureKit', 'Vision', 'whisper.cpp', 'Ollama'], null,
    ['Во время звонка Callcraft показывает подсказки в отдельном окне. Из строки меню можно запустить расшифровку разговора или скопировать текст с экрана.',
      'Речь распознаёт whisper.cpp, текст на снимках — Vision. Для подсказок я подключил локальную модель через Ollama. Всё это работает на самом Mac.'],
    ['Callcraft displays prompts in a floating window during calls. The menu bar controls let you start transcription or copy text from the screen.',
      'I use whisper.cpp for speech recognition, Vision for text in screenshots and a local model through Ollama for prompts. All three run on the Mac.']),
  xraybar: project('XrayBar', ['Swift', 'SwiftUI', 'AppKit', 'Xray-core'], null,
    ['XrayBar позволяет переключать прокси из строки меню Mac. Для отдельных сайтов можно выбрать прямое соединение или маршрут через прокси.',
      'Я сделал импорт настроек сервера и редактор правил для доменов. Приложение собирает из них конфигурацию для Xray-core.'],
    ['XrayBar lets you switch proxy servers from the Mac menu bar and choose which sites use a proxy or a direct connection.',
      'I built the server importer and the domain rule editor. XrayBar combines those settings into an Xray-core configuration.']),
  aevix: project('Aevix', ['C++', 'LLVM', 'CMake', 'Go', 'VS Code'], 'AevixLang/AevixLanguage',
    ['Aevix — язык программирования, который я использую в своём игровом движке Thermik. Для него я написал компилятор, пакетный менеджер и расширение для VS Code.',
      'Основной компилятор написан на C++ и генерирует код через LLVM. Параллельно я экспериментирую с собственной генерацией машинного кода в Aevix-Forge на Go.'],
    ['Aevix is the language I use in my game engine, Thermik. I built its compiler, package manager and VS Code extension.',
      'The main compiler is written in C++ and uses LLVM for code generation. I’m also experimenting with generating machine code in Aevix-Forge, a separate backend written in Go.'],
    [{label:'Aevix-Forge', url:'https://github.com/AevixLang/Aevix-Forge'}, {label:'VS Code', url:'https://github.com/AevixLang/Aevix-VSCode'}]),
  testapp: project('TestApp', ['C++20', 'Crow', 'Go', 'Express', 'React', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker Compose'], 'OsmanMuspaev/TestApp',
    ['В TestApp преподаватель собирает курс, добавляет тесты и видит результаты каждой попытки. Ученик может войти по коду из Telegram и получать уведомления от бота.',
      'Я разработал платформу самостоятельно. За курсы и тесты отвечает API на C++, за вход — сервис на Go. Веб-интерфейс на React работает с обоими через Express.'],
    ['Instructors can build a course, add quizzes and review each attempt. Students can sign in with a Telegram code and get notifications from the bot.',
      'I built the platform myself. A C++ API handles courses and quizzes, a Go service handles sign-in, and the React client talks to both through Express.']),
  thermik: project('Thermik', ['Rust', 'Aevix', 'wgpu', 'WGSL', 'Rapier', 'glTF'], 'OsmanMuspaev/Thermik',
    ['Thermik — мой движок для 2D- и 3D-игр. Игровую логику можно писать на Rust или Aevix. За отрисовку и физику в обоих случаях отвечают одни и те же модули.',
      'На движке я собрал Ribbon Run. В этой игре управление персонажем, реакции на события анимации и меню написаны на Aevix.'],
    ['Thermik is my 2D and 3D game engine. Game logic written in Rust and Aevix shares the same rendering and physics systems.',
      'I built Ribbon Run with Thermik. Its character controller, animation event handlers and menus are written in Aevix.']),
  agentopolis: project('Agentopolis', ['Python', 'FastAPI', 'WebSockets', 'React', 'Phaser', 'Ollama'], 'OsmanMuspaev/Agentopolis',
    ['Agentopolis — город, в котором у каждого жителя есть свои цели и планы. Можно добавить событие и посмотреть, как жители на него отреагируют.',
      'Симуляция работает на сервере. Через WebSocket я передаю в браузер изменения в городе, диалоги и решения агентов. Для отрисовки использую Phaser.'],
    ['Agentopolis is a city where every resident has goals and plans. Introduce an event and watch how they respond.',
      'The simulation runs on the server. I stream world updates, conversations and agent decisions over WebSockets and render the city with Phaser.']),
  contextkey: project('ContextKey', ['SwiftUI', 'MCP', 'Rust', 'Tauri', 'React'], 'ContextKey/ContextKey',
    ['Я сделал ContextKey, чтобы при смене ИИ-агента не приходилось заново объяснять проект. Один агент может записать, что уже сделано, а другой — открыть задачу и продолжить работу.',
      'Задачи и заметки хранятся на компьютере. Агенты обращаются к ним через MCP. В самом приложении можно открыть карту проектов и посмотреть, как связаны записи.'],
    ['I built ContextKey so I could switch AI agents without explaining the project all over again. One agent can record its progress and another can pick up the task.',
      'Tasks and notes stay on the computer. Agents access them through MCP. The app includes a map of projects and their linked records.']),
  zenit: project('Zenit', ['Swift', 'SwiftUI', 'SwiftData', 'CryptoKit'], 'OsmanMuspaev/Zenit',
    ['Zenit — планировщик для iPhone и Mac. В сводке за день, неделю или месяц видны задачи, привычки, тренировки и расходы.',
      'Я сделал общий интерфейс на SwiftUI для обеих платформ. Для регулярных дел можно настроить расписание, а для привычек — отслеживать, сколько дней подряд получалось их выполнять.'],
    ['Zenit is a planner for iPhone and Mac. Daily, weekly and monthly views bring together tasks, habits, workouts and spending.',
      'I built a shared SwiftUI interface for both platforms. You can schedule recurring tasks and track streaks for each habit.']),
  codemorph: project('CodeMorph', ['Rust', 'Python', 'PyTorch'], 'CodeMorph-Project/CodeMorph-Product',
    ['В CodeMorph я экспериментирую с переводом небольших программ с C++ на Rust. Пока переводчик понимает только часть синтаксиса C++.',
      'Чтобы найти ошибки перевода, я компилирую обе версии и сравниваю их вывод на одинаковых входных данных. Совпадение на этих примерах не гарантирует, что программы всегда ведут себя одинаково.'],
    ['CodeMorph is my experiment in translating small C++ programs to Rust. It currently handles a subset of C++ syntax.',
      'To catch translation errors, I compile both versions and compare their output on the same inputs. Matching results on those examples can still miss differences elsewhere.']),
  codeflow: project('CodeFlow', ['Python', 'CLI', 'pytest'], 'OsmanMuspaev/CodeFlow',
    ['CodeFlow сохраняет ход работы ИИ-агента. Если сеанс прервался, в терминале можно посмотреть, какие шаги выполнены, и продолжить с последней контрольной точки.',
      'Для каждого шага я сохраняю принятые решения и результаты проверок. CodeFlow может запустить тесты самого проекта и записать их вывод.'],
    ['CodeFlow tracks the progress of a coding agent. After an interruption, you can review completed steps in the terminal and resume from a checkpoint.',
      'I record decisions and check results for each step. CodeFlow can run the project’s own tests and save the output.']),
  netguard: project('NetGuard', ['Swift', 'SwiftUI', 'Network Extension'], 'OsmanMuspaev/NetGuard',
    ['В NetGuard можно задать правила доступа к сети отдельно для каждого приложения на Mac. Например, одному разрешить прямое соединение, а другому — только через прокси.',
      'Если выбранный прокси недоступен, по правилам соединение должно блокироваться. Логику выбора маршрута я проверяю тестами. Работу системного расширения на реальном трафике ещё нужно проверить.'],
    ['NetGuard lets you set network rules for each Mac app. One app can connect directly while another must use a proxy.',
      'The routing logic is covered by tests. It returns a block decision when a required proxy is unavailable. I still need to verify how the system extension enforces that decision on live traffic.']),
  krystal: project('Krystal', ['Swift', 'Metal', 'macOS'], null,
    ['В Krystal можно собрать разные рабочие столы для учёбы и работы. Виджеты одного размера складываются в стопку, которую можно листать трекпадом.',
      'Для эффекта стекла я использую изображение обоев. Размытие и преломление настраиваются отдельно для каждого виджета. При повторном подключении монитора виджеты возвращаются на свои места.'],
    ['Krystal lets you save separate widget layouts for work and study. Stack widgets of the same size and swipe through them on the trackpad.',
      'I use the wallpaper to render the glass effect. Each widget has its own blur and refraction settings and returns to its position when you reconnect a display.']),
  quota: project('QuotaTray', ['Electron', 'JavaScript'], null,
    ['QuotaTray показывает в строке меню Mac, сколько осталось от пятичасового и недельного лимитов Codex и когда они обновятся.',
      'Я добавил локальный кеш. Если запрос не проходит, приложение показывает последние полученные данные вместо пустой панели.'],
    ['QuotaTray shows remaining usage for the five-hour and weekly Codex limits in the Mac menu bar, along with reset times.',
      'I added a local cache so the panel can display the last successful reading when the network is unavailable.']),
};
const root = document.documentElement;
const byId = id => document.getElementById(id);
const themeSwitch = document.querySelector('.theme');
const gallery = document.querySelector('.featured');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const topbar = document.querySelector('.topbar');
let lang = root.lang;

function save(key, value) {
  try { localStorage.setItem('osman_site_' + key, value); } catch { /* Private browsing. */ }
}

if (window.AppleButtons) {
  window.AppleButtons.grow = 5;
  window.AppleButtons.lean = 4;
}

// Capture the original labels before any library adds visual layers.
const strings = [...document.querySelectorAll('[data-en], [data-label]')].map(element => {
  const attribute = element.hasAttribute('data-label');
  const ru = attribute ? element.getAttribute('aria-label') : element.textContent;
  const en = attribute ? element.dataset.label : element.dataset.en;
  return { element, attribute, ru, en };
});
function translate(language) {
  lang = root.lang = language;
  for (const entry of strings) {
    if (entry.attribute) entry.element.setAttribute('aria-label', entry[lang]);
    else if (entry.element.parentElement.id === 'name') entry.element.firstChild.nodeValue = entry[lang];
    else entry.element.textContent = entry[lang];
  }
  document.title = lang === 'ru' ? 'Осман Муспаев — портфолио разработчика' : 'Osman Muspaev — Software developer';
}
// Keep each update atomic even when a second click arrives before the first snapshot.
let pendingSwitch;
function switchView(kind, update, fallback) {
  if (pendingSwitch) {
    pendingSwitch.transition.skipTransition();
    pendingSwitch.commit();
  }
  if (reducedMotion.matches || document.hidden || !document.startViewTransition) {
    update();
    if (!reducedMotion.matches && !document.hidden) fallback();
    return;
  }
  root.dataset.switching = kind;
  let applied = false;
  function commit() {
    if (applied) return;
    applied = true;
    update();
  }
  const transition = document.startViewTransition(commit);
  pendingSwitch = {transition, commit};
  // Cancelling before the first frame rejects ready, but the update still runs.
  transition.ready.catch(error => {
    if (error.name !== 'AbortError' && pendingSwitch?.transition === transition) fallback();
  });
  transition.finished.finally(() => {
    if (pendingSwitch?.transition !== transition) return;
    pendingSwitch = null;
    delete root.dataset.switching;
  });
}

translate(lang);
const language = byId('language');
language.addEventListener('click', () => {
  switchView('language', () => {
    translate(lang === 'ru' ? 'en' : 'ru');
    save('lang', lang);
    if (!reducedMotion.matches) {
      language.querySelector('.icon').animate(
        [{transform: 'rotateY(0)'}, {transform: 'rotateY(360deg)'}],
        {duration: 520, easing: 'cubic-bezier(.22,.68,.22,1)'}
      );
    }
  }, () => {
    for (const [i, el] of document.querySelectorAll('#name > span, .intro p, #language span').entries()) {
      el.animate([{opacity: 0, filter: 'blur(4px)'}, {opacity: 1, filter: 'none'}],
        {duration: 300, delay: i * 40, fill: 'backwards'});
    }
  });
});

function bindSwitch(group, currentValue, apply) {
  const choices = [...group.querySelectorAll('button[data-value]')];
  function select(choice, initial = false) {
    if (!choice || (!initial && choice.dataset.value === currentValue)) return;
    currentValue = choice.dataset.value;
    for (const button of choices) {
      button.classList.toggle('active', button === choice);
      button.setAttribute('aria-pressed', String(button === choice));
    }
    apply(currentValue, initial, choice);
  }
  select(choices.find(item => item.dataset.value === currentValue) || choices[0], true);
  // Native clicks also work with the glass script disabled. Dragging uses its change event.
  for (const button of choices) button.addEventListener('click', () => select(button));
  group.addEventListener('glass:change', event => select(choices[event.detail.index]));
}

bindSwitch(themeSwitch, root.dataset.theme, (theme, initial, choice) => {
  const light = theme === 'sakura';
  function applyTheme() {
    root.dataset.theme = theme;
    themeSwitch.dataset.glassSource = light ? '#sakura' : '#orbit';
    for (const word of byId('name').children) word.dataset.glassSource = themeSwitch.dataset.glassSource;
    document.querySelector('meta[name="theme-color"]').content = light ? '#faf8fc' : '#060709';
    if (!initial) save('theme', theme);
  }
  if (initial) return applyTheme();

  // A tab can be activated by finger, mouse, keyboard or the glass slider.
  const rect = choice.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty('--reveal-origin', `${x}px ${y}px`);
  root.style.setProperty('--reveal-radius', Math.ceil(radius) + 'px');
  switchView('theme', applyTheme, () => {
    document.querySelector('.sky').animate(
      [{clipPath: 'circle(0px at var(--reveal-origin))'},
       {clipPath: 'circle(var(--reveal-radius) at var(--reveal-origin))'}],
      {duration: 550, easing: 'cubic-bezier(.16,1,.3,1)'}
    );
  });
});
let layout = 'grid';
try { layout = localStorage.getItem('osman_site_layout') || layout; } catch { /* Default grid. */ }
bindSwitch(document.querySelector('.layout'), layout, (view, initial) => {
  gallery.dataset.view = view;
  if (!initial) save('layout', view);
});

// Navigation
const menu = byId('menu');
function setMenu(open) {
  topbar.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => {
  const open = !topbar.classList.contains('open');
  setMenu(open);
  if (open) byId('navigation').querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!topbar.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && topbar.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
const sky = document.querySelector('.sky');
// Keep the background and the glass lettering in the same coordinate system.
const links = [...topbar.querySelectorAll('a[href^="#"]')];
const anchors = links.map(link => byId(link.hash.slice(1)));
let thresholds = [];
let lastSection;
function updateHeader() {
  const offset = scrollY;
  topbar.classList.toggle('scrolled', offset > 24);
  const section = thresholds.findLastIndex(top => top <= offset);
  if (section === lastSection) return;
  links[lastSection]?.removeAttribute('aria-current');
  links[section]?.setAttribute('aria-current', 'location');
  lastSection = section;
}
function measureSections() {
  const line = innerHeight * .42;
  thresholds = anchors.map(el => el.getBoundingClientRect().top + scrollY - line);
  updateHeader();
}
new ResizeObserver(measureSections).observe(document.body);
window.addEventListener('resize', measureSections);
window.addEventListener('scroll', updateHeader, {passive: true});
measureSections();

for (let i = 0; i < 21; i++) {
  const petal = document.createElement('i');
  petal.className = 'petal';
  petal.style.left = (40 + (i * 43) % 87) + '%';
  petal.style.animationDelay = (-i * 3.71) + 's';
  petal.style.animationDuration = (10 + i % 8) + 's';
  petal.style.scale = .45 + i % 5 * .18;
  sky.append(petal);
}

// Project details
const dialog = byId('project-modal');
function showProject(button) {
  const id = button.dataset.project;
  const project = CASE_STUDIES[id];
  byId('art').replaceChildren(window.projectCover(id, 'dialog'));
  byId('modal-title').textContent = project.title;
  byId('summary').textContent = project[lang][0];
  function fill(container, tag, values) {
    byId(container).replaceChildren(...values.map(value => {
      const item = document.createElement(tag);
      item.textContent = value;
      return item;
    }));
  }
  byId('detail').textContent = project[lang][1];
  fill('stack', 'span', project.stack);
  const links = project.links.length ? project.links : [{
    label: lang === 'ru' ? 'Спросить в Telegram' : 'Ask on Telegram',
    url: 'https://t.me/Osman_Nuri_123',
  }];
  byId('links').replaceChildren(...links.map(({ url, label, primary }) => {
    const link = document.createElement('a');
    link.className = 'btn apple-button' + (primary ? ' primary' : '');
    link.draggable = false;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    link.append(document.querySelector('.compact .icon').cloneNode(true));
    return link;
  }));
  dialog.showModal();
  dialog.classList.add('in-view');
  dialog.scrollTop = 0;
}
const cards = [...gallery.querySelectorAll('[data-project]')];
const previews = new IntersectionObserver(entries => {
  for (const {target: cover, isIntersecting} of entries) {
    const card = cover.closest('[data-project]');
    if (isIntersecting && !cover.firstChild) {
      cover.append(window.projectCover(card.dataset.project, 'tile'));
    }
    card.classList.toggle('in-view', isIntersecting);
  }
});
for (const button of cards) {
  previews.observe(button.querySelector('.cover'));
  button.addEventListener('click', () => showProject(button));
}
bindSwitch(document.querySelector('.categories'), 'all', category => {
  for (const card of cards) card.hidden = category !== 'all' && card.dataset.category !== category;
});
dialog.addEventListener('close', () => {
  dialog.classList.remove('in-view');
  byId('art').replaceChildren();
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const copyButton = byId('copy-email');
const email = byId('email');
const copyLabel = copyButton.querySelector('span');
let resetLabel;
copyButton.addEventListener('click', async () => {
  clearTimeout(resetLabel);
  try {
    await navigator.clipboard.writeText(email.textContent);
    copyLabel.textContent = lang === 'ru' ? 'Скопировано' : 'Copied';
  } catch {
    email.classList.add('copy-fallback');
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyLabel.textContent = lang === 'ru' ? 'Адрес выделен' : 'Address selected';
  }
  resetLabel = setTimeout(() => {
    email.classList.remove('copy-fallback');
    copyLabel.textContent = lang === 'ru' ? 'Скопировать адрес' : 'Copy email address';
  }, 2200);
});

document.fonts.ready.then(() => {
  for (const word of byId('name').children) {
    if (reducedMotion.matches) return;
    word.dataset.glass = 'text';
  }
});
