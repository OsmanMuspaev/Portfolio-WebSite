import {connections, diagramHeight, diagramWidth, nodeHeight, stages, type Segment} from './diagrams';

export function makePositions(count: number) {
  let seed = 1729;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const spread = (range: number) => (random() - .5) * range;
  let x = .1, y = 0, z = 0;
  function lorenz(dt: number) {
    const dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - 8 / 3 * z;
    x += dx * dt; y += dy * dt; z += dz * dt;
  }
  for (let i = 0; i < 4000; i++) lorenz(.003);

  return stages.map((stage, index) => {
    const segments = connections(stage);
    for (const item of stage.nodes) {
      const l = item.x - item.width / 2, r = item.x + item.width / 2;
      const t = item.y - nodeHeight / 2, b = item.y + nodeHeight / 2;
      segments.push([[l, t], [r, t]], [[r, t], [r, b]], [[r, b], [l, b]], [[l, b], [l, t]]);
    }
    const lengths = segments.map(([[ax, ay], [bx, by]]) => Math.hypot(bx - ax, by - ay));
    const sum = lengths.reduce((a, b) => a + b, 0);
    const points = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      let px: number, py: number, pz: number;
      if (index === 0) {
        lorenz(.007);
        px = x * .115 + spread(.13);
        py = (z - 25) * .091 + spread(.095);
        pz = y * .082 + spread(.16);
      } else if (index === 4) {
        const cell = (i * 1217) % (160 * 220);
        const row = cell % 160;
        const column = Math.floor(cell / 160);
        px = (column / 219 - .5) * 13 + spread(.012);
        py = -.8 + row * .01;
        pz = 2.3 - row * .078;
      } else if (index === 2 && i % 3 === 0) {
        // Parallel candidate paths behind the logical migration graph.
        const from = Math.floor(random() * 6);
        const to = Math.floor(random() * 6);
        const along = random();
        px = (along - .5) * 4.6;
        py = ((from - 2.5) * (1 - along) + (to - 2.5) * along) * .53 + spread(.04);
        pz = Math.sin(along * Math.PI) * (to - from) * .29 - .9;
      } else if (index === 3 && i % 3 === 0) {
        // Sample the indexed triangle edges of a triangulated grid in perspective.
        const col = Math.floor(random() * 9);
        const row = Math.floor(random() * 9);
        const t = random();
        const edge = i % 5;
        px = (col - 4.5 + (edge !== 1 ? t : 0)) * .46;
        pz = (row - 4.5 + (edge !== 2 ? t : 0)) * .42 - .55;
        py = Math.cos(px * 1.8) * Math.sin(pz) * .42 - .55;
      } else {
        let cursor = random() * sum;
        let segment = 0;
        while (segment < segments.length - 1 && cursor >= lengths[segment]) {
          cursor -= lengths[segment];
          segment++;
        }
        const [[ax, ay], [bx, by]] = segments[segment] as Segment;
        const t = cursor / Math.max(1, lengths[segment]);
        const haze = i % 13 === 0 ? .21 : .038;
        px = (ax + (bx - ax) * t - diagramWidth / 2) / 105 + spread(haze);
        py = (diagramHeight / 2 - ay - (by - ay) * t) / 105 + spread(haze);
        pz = spread(haze * 4);
      }
      points[i * 3] = px;
      points[i * 3 + 1] = py;
      points[i * 3 + 2] = pz;
    }
    return points;
  });
}
