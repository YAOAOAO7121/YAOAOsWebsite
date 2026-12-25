// 訪客在素描本上畫的那一筆：站起來、長出手腳，跟塗鴉小人打招呼，之後跟著他（SPEC 3.5）。
// 和小人（doodle.ts）一樣每秒重畫 12 次，線會抖。最多三個，第四個來了，最早的就跑走；不記住
import type { doodle } from './doodle';

export type Point = [x: number, y: number];

const FLOOR = 826; // 和小人同一條地板
const HIP = -24; // 身體最低的地方，下面是腳
const EYE = 5.5; // 兩顆眼睛各離中間多遠
const SLOTS = [-90, 90, -200]; // 站在小人的左邊、右邊、更左邊
const RISE = [88, 88, 88, 66, 40, 14, -9, 5, 0]; // 從躺著到站好，每兩格換一個角度

interface Friend {
  group: SVGGElement;
  body: Point[];
  foot: Point;
  left: Point;
  right: Point;
  /** 兩顆豆豆眼的中間 */
  face: Point;
  slot: number;
  x: number;
  age: number;
  wave: number;
  greeted: boolean;
  leaving: boolean;
}

/** 沿著線平均取 count 個點 */
function resample(points: Point[], count: number): Point[] {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  let i = 1;
  return Array.from({ length: count }, (_, n) => {
    const at = (lengths.at(-1)! * n) / (count - 1);
    while (i < points.length - 1 && lengths[i] < at) i++;
    const part = (at - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
    return [0, 1].map((k) => points[i - 1][k] + (points[i][k] - points[i - 1][k]) * part) as Point;
  });
}

/** 縮放到和小人差不多大，站在原點上 */
function fit(points: Point[]) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(86 / Math.max(x1 - x0, 1), 74 / Math.max(y1 - y0, 1));
  return points.map(([x, y]): Point => [(x - (x0 + x1) / 2) * scale, (y - y1) * scale + HIP]);
}

/** 眼睛長在哪裡：圖形裡面（上、左、右都有線圍著），離線越遠越好，偏上面和中間；沒有空位就浮在最高點上面 */
function findFace(body: Point[]): Point {
  const height = ([x, y]: Point) => y + Math.abs(x) * 0.15; // 差不多高時選靠中間的
  const top = body.reduce((a, b) => (height(b) < height(a) ? b : a));
  let face: Point = [top[0], top[1] - 11];
  let best = 3;
  for (let y = top[1] + 6; y < HIP - 6; y += 3) {
    for (let x = -40; x <= 40; x += 2) {
      const beside = body.filter(([, py]) => Math.abs(py - y) < 6);
      const inside =
        [-EYE, EYE].every((side) => body.some(([px, py]) => py < y && Math.abs(px - x - side) < 5)) &&
        beside.some(([px]) => px < x - EYE) &&
        beside.some(([px]) => px > x + EYE);
      if (!inside) continue;
      const room = Math.min(12, ...body.flatMap(([px, py]) => [-EYE, EYE].map((side) => Math.hypot(px - x - side, py - y))));
      const score = room - Math.abs(x) * 0.05 - (y - top[1]) * 0.03;
      if (score > best) [best, face] = [score, [x, y]];
    }
  }
  return face;
}

export function friends(layer: SVGGElement, man: ReturnType<typeof doodle>, calm: MediaQueryList) {
  let all: Friend[] = [];
  let time = 0;

  const shake = (n: number) => (n + (Math.random() - 0.5) * 2.6).toFixed(1);
  const line = (...points: Point[]) => `M${points.map(([x, y]) => `${shake(x)} ${shake(y)}`).join('L')}`;
  const goal = ({ slot, leaving }: Friend) => (leaving ? 1690 : Math.min(1560, Math.max(40, man.place() + SLOTS[slot])));

  function draw(friend: Friend) {
    const { group, body, foot, left, right, face, x, age, wave } = friend;
    const way = goal(friend) - x;
    const up = RISE[Math.min(age >> 1, RISE.length - 1)];
    const running = up === 0 && Math.abs(way) > 4;
    const step = Math.sin(time * 1.35);
    const facing = running ? Math.sign(way) : Math.sign(man.place() - x) || 1;

    const parts = [line(...body)];
    if (up < 60) {
      const legs: Point[][] = running
        ? [[[foot[0] + step * 12, -12], [foot[0] + step * 18 - 5 * facing, step > 0 ? -7 : 0]], [[foot[0] - step * 12, -12], [foot[0] - step * 18 - 5 * facing, step < 0 ? -7 : 0]]]
        : [[[foot[0] - 6, -12], [foot[0] - 9, 0]], [[foot[0] + 6, -12], [foot[0] + 9, 0]]];
      parts.push(...legs.map((leg) => line(foot, ...leg)));
      const swing = Math.sin(time * 0.9) * 8;
      const arm = ([ax, ay]: Point, side: number) =>
        wave && side === facing
          ? line([ax, ay], [ax + side * 11, ay - 10], [ax + side * 13 + swing, ay - 28])
          : line([ax, ay], [ax + side * 10, ay + 7], [ax + side * 12, ay + 19]);
      parts.push(arm(left, -1), arm(right, 1));
    }
    group.querySelector('path')!.setAttribute('d', parts.join(''));
    // 和小人一樣的豆豆眼，看著他要去的方向。底下墊一圈深色，疊到線或燈光也看得清楚
    const eyes = [-EYE, EYE].map((side) => `M${(face[0] + side + 1.5 * facing).toFixed(1)} ${(face[1] - 1.5).toFixed(1)}v3`).join('');
    group.querySelectorAll('.eyes').forEach((path) => path.setAttribute('d', eyes));
    const lift = running ? Math.abs(Math.cos(time * 1.35)) * 6 : 0;
    group.setAttribute('transform', `translate(${x.toFixed(1)} ${(FLOOR - lift).toFixed(1)}) rotate(${up})`);
  }

  function tick() {
    if (!all.length) return;
    time++;
    for (const friend of all) {
      const to = goal(friend);
      if (calm.matches) {
        // 減少動態：不走也不抖，直接站到那裡
        if (friend.x === to) continue;
        friend.x = to;
        friend.age = Infinity;
        draw(friend);
        continue;
      }
      friend.age++;
      const way = to - friend.x;
      if (friend.age >= RISE.length * 2) {
        if (Math.abs(way) > 4) friend.x += Math.sign(way) * Math.min(Math.abs(way), 28);
        else if (!friend.greeted) {
          friend.greeted = true;
          friend.wave = 30;
          man.greet(friend.x);
        }
      }
      if (friend.wave) friend.wave--;
      draw(friend);
    }
    for (const friend of all) if (friend.leaving && friend.x === goal(friend)) friend.group.remove();
    all = all.filter(({ group }) => group.isConnected);
  }
  setInterval(tick, 1000 / 12);

  /** 畫好的一筆，座標是紙上的 */
  return function add(points: Point[]) {
    const staying = all.filter(({ leaving }) => !leaving);
    if (staying.length >= SLOTS.length) staying.shift()!.leaving = true;
    const slot = SLOTS.findIndex((_, i) => !staying.some((friend) => friend.slot === i));

    const body = fit(resample(points, 56));
    const height = HIP - Math.min(...body.map(([, y]) => y));
    const middle = body.filter(([, y]) => y > HIP - height * 0.75 && y < HIP - height * 0.35);
    const most = (list: Point[], better: (a: Point, b: Point) => boolean) => list.reduce((a, b) => (better(b, a) ? b : a));
    const band = middle.length ? middle : body;

    layer.insertAdjacentHTML(
      'beforeend',
      `<g><path class="ln" stroke="var(--g)" stroke-width="5.4" /><path class="ln eyes" stroke="var(--n)" stroke-width="10" /><path class="ln eyes" stroke="var(--c)" stroke-width="5.6" /></g>`,
    );
    const friend: Friend = {
      group: layer.lastElementChild as SVGGElement,
      body,
      foot: most(body, (a, b) => a[1] - Math.abs(a[0]) * 0.15 > b[1] - Math.abs(b[0]) * 0.15), // 差不多低時選靠中間的
      left: most(band, (a, b) => a[0] < b[0]),
      right: most(band, (a, b) => a[0] > b[0]),
      face: findFace(body),
      slot,
      x: 0,
      age: 0,
      wave: 0,
      greeted: false,
      leaving: false,
    };
    friend.x = calm.matches ? goal(friend) : goal(friend) + Math.sign(SLOTS[slot]) * 90;
    if (calm.matches) Object.assign(friend, { age: Infinity, wave: 1 }); // 一直舉著手
    all.push(friend);
    draw(friend);
  };
}
