// 便條紙（SPEC 3.5）：「繪圖」的素描本。拿到眼前畫一筆，放開就站起來跟塗鴉小人打招呼。
// 按鈕在 components/room/toys/Sketchbook.astro，拿在手上的紙在 SketchbookInHand.astro
import type { ToyText } from '../i18n/ui';
import type { doodle } from './doodle';
import { friends, type Point } from './friends';
import { hand } from './hand';

/** 一圈一圈取點，做「隨便畫一筆」的圖 */
const trace = (count: number, at: (t: number) => Point) => Array.from({ length: count + 1 }, (_, i) => at(i / count));
const TAU = Math.PI * 2;
const ideas: Point[][] = [
  trace(60, (t) => [Math.cos(t * TAU * 2.6) * t, Math.sin(t * TAU * 2.6) * t]), // 蝸牛殼
  trace(5, (t) => [Math.sin(t * TAU * 2), -Math.cos(t * TAU * 2)]), // 星星
  trace(48, (t) => [Math.sin(t * TAU) ** 3, -(13 * Math.cos(t * TAU) - 5 * Math.cos(2 * t * TAU) - 2 * Math.cos(3 * t * TAU) - Math.cos(4 * t * TAU)) / 16]), // 愛心
  [[-0.3, -1], [0.45, -1], [0.1, -0.2], [0.6, -0.25], [-0.35, 1], [-0.05, 0.1], [-0.6, 0.15], [-0.3, -1]], // 閃電
  [[-0.8, 0.8], [-0.8, -0.3], [-0.7, -1], [-0.3, -0.45], [0.3, -0.45], [0.7, -1], [0.8, -0.3], [0.8, 0.8], [-0.8, 0.8]], // 貓
  [[-0.8, 1], [-0.8, -0.1], [-1, -0.1], [0, -1], [1, -0.1], [0.8, -0.1], [0.8, 1], [-0.8, 1]], // 房子
];

export function sketchbook(main: HTMLElement, man: ReturnType<typeof doodle>, words: ToyText, calm: MediaQueryList) {
  const opener = main.querySelector<HTMLButtonElement>('[data-toy="sketchbook"] button')!;
  const panel = main.querySelector<HTMLElement>('.pad')!;
  const sheet = panel.querySelector<SVGSVGElement>('.sheet')!;
  const ink = sheet.querySelector('path')!;
  const lucky = panel.querySelector('button')!;
  const news = main.querySelector('.news')!;
  const add = friends(main.querySelector('.friends')!, man, calm);
  const putBack = hand({ main, opener, panel, flag: 'sketching', first: lucky });

  let points: Point[] = [];
  let pointer: number | undefined; // 正在畫的那一根手指
  let drawing = 0; // 自動畫的計時器
  let next = Math.floor(Math.random() * ideas.length);

  function show() {
    ink.setAttribute('d', points.length ? `M${points.map((point) => point.map((n) => n.toFixed(1)).join(' ')).join('L')}` : '');
    panel.classList.toggle('started', points.length > 0);
  }
  function clear() {
    clearInterval(drawing);
    drawing = 0;
    pointer = undefined;
    points = [];
    show();
  }
  /** 放開了：把紙放回去，那一筆自己站起來 */
  function standUp() {
    const done = points;
    clear();
    putBack();
    opener.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
    add(done);
    news.textContent = '';
    setTimeout(() => (news.textContent = words.stoodUp), 100);
  }

  opener.addEventListener('click', clear);
  sheet.addEventListener('pointerdown', (event) => {
    if (event.button || drawing || pointer !== undefined) return;
    pointer = event.pointerId;
    sheet.setPointerCapture(pointer);
    const { left, top } = sheet.getBoundingClientRect();
    points = [[event.clientX - left, event.clientY - top]];
    show();
  });
  sheet.addEventListener('pointermove', (event) => {
    if (event.pointerId !== pointer) return;
    const { left, top } = sheet.getBoundingClientRect();
    // 畫很快時，瀏覽器會把好幾個點併成一次送來，拆開才不會變成直線
    for (const { clientX, clientY } of event.getCoalescedEvents?.() ?? [event]) {
      const [x, y] = points.at(-1)!;
      const at: Point = [clientX - left, clientY - top];
      if (Math.hypot(at[0] - x, at[1] - y) > 3) points.push(at);
    }
    show();
  });
  sheet.addEventListener('pointerup', (event) => {
    if (event.pointerId !== pointer) return;
    pointer = undefined;
    const length = points.reduce((sum, [x, y], i) => sum + (i ? Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) : 0), 0);
    if (length < 24) clear(); // 只是點一下，不算一筆
    else standUp();
  });
  sheet.addEventListener('pointercancel', clear);

  // 隨便畫一筆：鉛筆自己一段一段畫完
  lucky.addEventListener('click', () => {
    if (drawing) return;
    const { width, height } = sheet.getBoundingClientRect();
    const size = Math.min(width, height - 60) * 0.34;
    const idea = ideas[next++ % ideas.length].map(([x, y]): Point => [width / 2 + x * size, height / 2 - 14 + y * size]);
    if (calm.matches) {
      points = idea;
      standUp();
      return;
    }
    let part = 0;
    drawing = window.setInterval(() => {
      if (panel.hidden) return clear();
      part++;
      points = idea.slice(0, Math.ceil((Math.min(part, 9) / 9) * idea.length));
      if (part === 13) standUp();
      else show();
    }, 1000 / 12);
  });
}
