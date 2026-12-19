export type Node = {label: string; code?: string; x: number; y: number; width: number};
type Point = readonly [number, number];
export type Segment = readonly [Point, Point];

const node = (label: string, x: number, y: number, width = 106, code?: string): Node =>
  ({label, code, x, y, width});

export const diagramWidth = 640;
export const diagramHeight = 490;
export const nodeHeight = 48;

export const stages = [
  {
    id: 'top', short: 'Код', name: 'Исходный код', hud: 'INIT', nodes: [],
    links: [],
  },
  {
    id: 'aevix', short: 'Aevix', name: 'Дерево разбора', hud: 'AEVIX',
    nodes: [
      node('Module', 342, 54, 130),
      node('Function', 220, 143, 183, 'sum(x, y)'),
      node('Function', 504, 143, 155, 'main()'),
      node('Param', 85, 233, 98, 'x: i32'),
      node('Param', 220, 233, 98, 'y: i32'),
      node('Return', 358, 233, 104),
      node('BinaryExpr', 358, 323, 139, 'x + y'),
      node('Ident', 284, 416, 96, 'x'),
      node('Ident', 438, 416, 96, 'y'),
    ],
    links: [[0, 1], [0, 2], [1, 3], [1, 4], [1, 5], [5, 6], [6, 7], [6, 8]],
  },
  {
    id: 'codemorph', short: 'CodeMorph', name: 'Конвейер миграции', hud: 'CODEMORPH',
    nodes: [
      node('C++', 320, 60, 108, 'исходник'),
      node('Rules', 170, 160, 137, 'правила'),
      node('ML', 466, 160, 137, 'кандидаты'),
      node('Rust', 320, 286, 135, 'результат'),
      node('Build', 175, 410, 137, 'компиляция'),
      node('Compare', 465, 410, 137, 'тестовые входы'),
    ],
    links: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]],
  },
  {
    id: 'thermik', short: 'Thermik', name: 'Подготовка кадра', hud: 'ENGINE',
    nodes: [
      node('glTF', 157, 64, 135, 'ресурсы'),
      node('Fixed step', 480, 64, 150, 'физика'),
      node('Scene', 318, 177, 142, 'трансформации'),
      node('LOD', 146, 291, 126),
      node('Culling', 490, 291, 126),
      node('Instances', 318, 413, 140, 'геометрия кадра'),
    ],
    links: [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]],
  },
  {
    id: 'contact', short: 'Связь', name: 'Контакты', hud: 'LINK', nodes: [],
    links: [],
  },
];

export function connections(stage: typeof stages[number]): Segment[] {
  return stage.links.flatMap(([from, to]): Segment[] => {
    const a = stage.nodes[from], b = stage.nodes[to];
    const top = a.y + nodeHeight / 2, bottom = b.y - nodeHeight / 2;
    const middle = (top + bottom) / 2;
    return [
      [[a.x, top], [a.x, middle]],
      [[a.x, middle], [b.x, middle]],
      [[b.x, middle], [b.x, bottom]],
    ];
  });
}
